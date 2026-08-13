/* ==========================================
   MEDISDENT - CPANEL & ADMIN CONFIGURATION MODULE
   ========================================== */

const DEFAULT_CONFIG = {
  clinic: {
    name: "Medisdent",
    logoType: "icon",
    logoIcon: "ri-heart-pulse-line",
    logoImage: "",
    whatsapp: "5215512345678",
    phone: "(55) 5555-8888",
    emergencyPhone: "(55) 9999-7777",
    email: "contacto@medisdent.com",
    address: "Av. Paseo de la Reforma 222, Piso 4, Juárez, CDMX",
    hours: "Lunes a Sábado: 08:00 AM - 08:00 PM | Domingos: 09:00 AM - 02:00 PM"
  },
  hero: [
    {
      id: "slide-1",
      tag: "Odontología Digital 3D",
      title: "Tu Sonrisa Perfecta Comienza Con <span class='gradient-text'>Expertos</span>",
      desc: "Tecnología de vanguardia, tratamientos sin dolor y atención personalizada de alto nivel para toda la familia.",
      image: "assets/images/hero_slide_1.jpg"
    },
    {
      id: "slide-2",
      tag: "Ortodoncia & Estética",
      title: "Diseño de Sonrisa <span class='gradient-text'>Sin Dolor</span>",
      desc: "Recupera la confianza y la estética dental con alineadores invisibles y blanqueamiento LED avanzado.",
      image: "assets/images/hero_slide_2.jpg"
    },
    {
      id: "slide-3",
      tag: "Urgencias 24/7",
      title: "Atención Prioritaria <span class='gradient-text'>Garantizada</span>",
      desc: "Cuidamos tu salud bucal cuando más lo necesitas. Instalaciones esterilizadas y confort absoluto.",
      image: "assets/images/hero_slide_1.jpg"
    }
  ],
  services: [
    { id: 'limpieza', name: 'Limpieza Dental Ultrasonido', category: 'general', duration: '45 min', icon: 'ri-sparkles-line', desc: 'Eliminación profunda de sarro y pulido dental profiláctico.' },
    { id: 'blanqueamiento', name: 'Blanqueamiento LED Avanzado', category: 'estetica', duration: '60 min', icon: 'ri-sun-line', desc: 'Aclara hasta 6 tonos en una sola sesión con tecnología fría sin sensibilidad.' },
    { id: 'ortodoncia', name: 'Alineadores Invisibles', category: 'ortodoncia', duration: '60 min', icon: 'ri-shape-line', desc: 'Ortodoncia transparente sin brákets metálicos con escaneo 3D.' },
    { id: 'implante', name: 'Implantes de Titanio', category: 'implantes', duration: '90 min', icon: 'ri-shield-star-line', desc: 'Reemplazo fijo permanente con corona de circonio biocompatible.' },
    { id: 'endodoncia', name: 'Endodoncia Rotatoria', category: 'general', duration: '60 min', icon: 'ri-pulse-line', desc: 'Tratamiento de conductos radiculares de alta precisión e indoloro.' },
    { id: 'pediatria', name: 'Odontopediatría Integral', category: 'pediatria', duration: '45 min', icon: 'ri-heart-pulse-line', desc: 'Atención amigable y divertida adaptada para niños.' }
  ],
  doctors: [
    { id: 'doc-1', name: 'Dr. Alejandro Ramos', spec: 'Especialista en Ortodoncia & Estética', image: 'assets/images/doctor_1.jpg', exp: '12 Años de Exp.', schedule: 'Lun - Vie (09:00 - 18:00)', bio: 'Egresado con honores. Especializado en Invisalign y Smile Design digital.', education: 'Maestría en Ortodoncia. Invisalign Diamond Provider.' },
    { id: 'doc-2', name: 'Dra. Elena Mendoza', spec: 'Cirujana Implantóloga & Rehabilitadora', image: 'assets/images/doctor_2.jpg', exp: '10 Años de Exp.', schedule: 'Mar - Sáb (10:00 - 19:00)', bio: 'Líder en implantes dentales inmediatos y reconstrucción ósea avanzada.', education: 'Especialista en Cirugía Maxilofacial e Implantología.' },
    { id: 'doc-3', name: 'Dr. Carlos Restrepo', spec: 'Endodoncista & Odontología General', image: 'assets/images/doctor_1.jpg', exp: '8 Años de Exp.', schedule: 'Lun - Sáb (08:00 - 16:00)', bio: 'Especialista en salvamento dental y procedimientos microscópicos indoloros.', education: 'Postgrado en Endodoncia Microscópica Avanzada.' },
    { id: 'doc-4', name: 'Dra. Lucía Morales', spec: 'Odontopediatra & Prevención', image: 'assets/images/doctor_2.jpg', exp: '9 Años de Exp.', schedule: 'Mié - Dom (09:00 - 17:00)', bio: 'Experta en lograr visitas al dentista sin miedo y divertidas para niños.', education: 'Especialidad en Odontopediatría Integral.' }
  ]
};

class AdminManager {
  constructor() {
    this.config = this.loadConfig();
    this.init();
  }

  loadConfig() {
    const saved = localStorage.getItem('medisdent_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.clinic) parsed.clinic.name = "Medisdent";
        return parsed;
      } catch (e) {
        console.error('Error al cargar la configuración:', e);
      }
    }
    return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  }

  saveConfig(newConfig) {
    this.config = newConfig;
    localStorage.setItem('medisdent_config', JSON.stringify(this.config));
    this.applyConfigToDOM();
    if (window.showToast) window.showToast('¡Configuración del CPanel guardada con éxito!', 'success');
  }

  resetDefaultConfig() {
    if (confirm('¿Estás seguro de restablecer toda la configuración por defecto?')) {
      localStorage.removeItem('medisdent_config');
      this.config = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      this.applyConfigToDOM();
      if (window.showToast) window.showToast('Configuración restablecida por defecto', 'info');
      const modal = document.getElementById('cpanelModal');
      if (modal) modal.remove();
    }
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      this.applyConfigToDOM();
      this.bindAdminButtons();
    });
  }

  bindAdminButtons() {
    // CPanel is hidden from public. Access via secret keyboard shortcut: Ctrl+Shift+A
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        this.openCPanelModal();
      }
    });
  }

  applyConfigToDOM() {
    const c = this.config;

    // 1. Datos de Clínica (WhatsApp Links, Télefonos, Dirección)
    // Logo: support icon or custom image
    document.querySelectorAll('.logo').forEach(logo => {
      let logoHtml = '';
      if (c.clinic.logoType === 'image' && c.clinic.logoImage) {
        logoHtml = `<img src="${c.clinic.logoImage}" alt="${c.clinic.name}" class="logo-custom-img">`;
      } else {
        logoHtml = `<div class="logo-icon"><i class="${c.clinic.logoIcon || 'ri-heart-pulse-line'}"></i></div>`;
      }
      logo.innerHTML = logoHtml + c.clinic.name;
    });

    // Favicon: update if custom logo image
    if (c.clinic.logoType === 'image' && c.clinic.logoImage) {
      let favicon = document.querySelector('link[rel="icon"]');
      if (!favicon) { favicon = document.createElement('link'); favicon.rel = 'icon'; document.head.appendChild(favicon); }
      favicon.href = c.clinic.logoImage;
    }

    const waLinks = document.querySelectorAll('a[href*="wa.me"]');
    waLinks.forEach(link => {
      const currentHref = link.getAttribute('href');
      const msgMatch = currentHref.match(/\?text=(.*)/);
      const textParam = msgMatch ? msgMatch[1] : '';
      link.setAttribute('href', `https://wa.me/${c.clinic.whatsapp}${textParam ? '?text=' + textParam : ''}`);
    });

    // 2. Carrusel Hero Images & Text
    const slides = document.querySelectorAll('.carousel-slide');
    slides.forEach((slide, idx) => {
      if (c.hero[idx]) {
        const bgImg = slide.querySelector('.slide-bg');
        if (bgImg) bgImg.src = c.hero[idx].image;

        const tag = slide.querySelector('.slide-tag');
        if (tag) tag.innerHTML = `<i class="ri-sparkles-line"></i> ${c.hero[idx].tag}`;

        const title = slide.querySelector('.slide-title');
        if (title) title.innerHTML = c.hero[idx].title;

        const desc = slide.querySelector('.slide-description');
        if (desc) desc.textContent = c.hero[idx].desc;
      }
    });

    // 3. Servicios Dentales
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid && c.services) {
      servicesGrid.innerHTML = c.services.map(svc => `
        <div class="service-card" data-category="${svc.category}">
          <div class="service-icon"><i class="${svc.icon}"></i></div>
          <h3 class="service-title">${svc.name}</h3>
          <p class="service-desc">${svc.desc}</p>
          <div class="service-meta">
            <span class="service-badge"><i class="ri-time-line"></i> Duración: ${svc.duration}</span>
            <span class="service-badge-subtle"><i class="ri-shield-check-line"></i> Evaluación Personal</span>
          </div>
          <a href="#citas" class="btn btn-secondary" style="width: 100%;"><i class="ri-calendar-event-line"></i> Reservar Servicio</a>
        </div>
      `).join('');
    }

    // 4. Staff de Médicos
    const doctorsGrid = document.querySelector('.doctors-grid');
    if (doctorsGrid && c.doctors) {
      doctorsGrid.innerHTML = c.doctors.map(doc => `
        <div class="doctor-card">
          <div class="doctor-img-box">
            <img src="${doc.image}" alt="${doc.name}">
            <span class="doctor-badge">${doc.spec.split(' ')[0]}</span>
          </div>
          <div class="doctor-info">
            <h3 class="doctor-name">${doc.name}</h3>
            <p class="doctor-spec">${doc.spec}</p>
            <div class="doctor-meta">
              <span><i class="ri-award-line"></i> ${doc.exp}</span>
              <span><i class="ri-time-line"></i> ${doc.schedule}</span>
            </div>
            <div class="doctor-actions">
              <button class="btn btn-secondary btn-view-doctor" data-doctor="${doc.id}">Perfil Bio</button>
              <button class="btn btn-primary" onclick="bookWithDoctor('${doc.id}')">Agendar Cita</button>
            </div>
          </div>
        </div>
      `).join('');
      
      if (window.initDoctorModals) window.initDoctorModals();
    }

    if (window.SERVICES_DATA) {
      window.SERVICES_DATA = c.services;
    }
    if (window.DOCTORS_DATA) {
      window.DOCTORS_DATA = c.doctors;
    }
    if (window.CLINIC_WHATSAPP_NUMBER) {
      window.CLINIC_WHATSAPP_NUMBER = c.clinic.whatsapp;
    }
  }

  openCPanelModal() {
    const existing = document.getElementById('cpanelModal');
    if (existing) existing.remove();

    const c = this.config;

    const modalHtml = `
      <div class="modal-overlay active" id="cpanelModal">
        <div class="modal-card cpanel-modal-card">
          <button class="modal-close" onclick="document.getElementById('cpanelModal').remove()"><i class="ri-close-line"></i></button>
          <div class="modal-body cpanel-body">
            <div class="cpanel-header">
              <h3><i class="ri-settings-4-line" style="color: var(--primary);"></i> CPanel - Panel de Control & Gestión</h3>
              <p>Cambia imágenes, textos, servicios, médicos y datos de contacto en tiempo real.</p>
            </div>

            <div class="cpanel-tabs">
              <button class="cpanel-tab active" data-tab="tab-clinica"><i class="ri-hospital-line"></i> Datos Clínica</button>
              <button class="cpanel-tab" data-tab="tab-marca"><i class="ri-palette-line"></i> Marca & Logo</button>
              <button class="cpanel-tab" data-tab="tab-fotos"><i class="ri-image-edit-line"></i> Gestor de Fotos</button>
              <button class="cpanel-tab" data-tab="tab-carrusel"><i class="ri-slideshow-3-line"></i> Carrusel Hero</button>
              <button class="cpanel-tab" data-tab="tab-servicios"><i class="ri-stethoscope-line"></i> Servicios</button>
              <button class="cpanel-tab" data-tab="tab-doctores"><i class="ri-team-line"></i> Médicos Staff</button>
            </div>

            <form id="cpanelForm" class="cpanel-form-container">
              <!-- TAB 1: DATOS CLÍNICA -->
              <div class="cpanel-tab-content active" id="tab-clinica">
                <div class="cpanel-grid-2">
                  <div class="form-group">
                    <label class="form-label">Nombre de la Clínica:</label>
                    <input type="text" class="form-control" name="clinic_name" value="${c.clinic.name}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">WhatsApp Principal (con código de país, ej: 5215512345678):</label>
                    <input type="text" class="form-control" name="clinic_whatsapp" value="${c.clinic.whatsapp}">
                  </div>
                </div>
                <div class="cpanel-grid-2">
                  <div class="form-group">
                    <label class="form-label">Teléfono Fijo:</label>
                    <input type="text" class="form-control" name="clinic_phone" value="${c.clinic.phone}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Teléfono Urgencias:</label>
                    <input type="text" class="form-control" name="clinic_emergency" value="${c.clinic.emergencyPhone}">
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Dirección Completa:</label>
                  <input type="text" class="form-control" name="clinic_address" value="${c.clinic.address}">
                </div>
                <div class="form-group">
                  <label class="form-label">Horarios de Atención:</label>
                  <input type="text" class="form-control" name="clinic_hours" value="${c.clinic.hours}">
                </div>
              </div>

              <!-- TAB 2: MARCA & LOGO -->
              <div class="cpanel-tab-content" id="tab-marca">
                <div class="cpanel-card-box">
                  <h4 style="color: var(--primary); margin-bottom: 1rem;"><i class="ri-palette-line"></i> Identidad Visual de la Clínica</h4>
                  <p style="color: var(--text-secondary); margin-bottom: 1.5rem; font-size: 0.9rem;">Configura el nombre, icono o imagen del logo que aparece en el navbar y el footer de la web.</p>

                  <div class="form-group">
                    <label class="form-label">Nombre de la Clínica (texto del logo):</label>
                    <input type="text" class="form-control" id="brand_name" value="${c.clinic.name}" style="font-size: 1.1rem; font-weight: bold;">
                  </div>

                  <div class="form-group" style="margin-top: 1.2rem;">
                    <label class="form-label">Tipo de Logo:</label>
                    <div style="display: flex; gap: 1rem; margin-top: 0.5rem;">
                      <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; padding: 0.6rem 1rem; border-radius: 8px; border: 2px solid ${c.clinic.logoType === 'icon' ? 'var(--primary)' : 'var(--border-color)'}; background: ${c.clinic.logoType === 'icon' ? 'var(--primary-alpha)' : 'transparent'}; color: var(--text-primary); transition: all 0.3s;">
                        <input type="radio" name="logo_type" value="icon" ${c.clinic.logoType === 'icon' ? 'checked' : ''} style="accent-color: var(--primary);">
                        <i class="ri-remixicon-line"></i> Icono (Remix Icon)
                      </label>
                      <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; padding: 0.6rem 1rem; border-radius: 8px; border: 2px solid ${c.clinic.logoType === 'image' ? 'var(--primary)' : 'var(--border-color)'}; background: ${c.clinic.logoType === 'image' ? 'var(--primary-alpha)' : 'transparent'}; color: var(--text-primary); transition: all 0.3s;">
                        <input type="radio" name="logo_type" value="image" ${c.clinic.logoType === 'image' ? 'checked' : ''} style="accent-color: var(--primary);">
                        <i class="ri-image-line"></i> Imagen Personalizada
                      </label>
                    </div>
                  </div>

                  <!-- OPCION ICONO -->
                  <div id="logo_icon_section" style="margin-top: 1.2rem; display: ${c.clinic.logoType === 'icon' ? 'block' : 'none'};">
                    <div class="form-group">
                      <label class="form-label">Clase del Icono (Remix Icon):</label>
                      <input type="text" class="form-control" id="brand_icon" value="${c.clinic.logoIcon || 'ri-heart-pulse-line'}" placeholder="ej: ri-heart-pulse-line">
                      <small style="color: var(--text-secondary); margin-top: 0.4rem; display: block;">Consulta iconos en <a href="https://remixicon.com" target="_blank" style="color: var(--primary);">remixicon.com</a>. Ejemplo: ri-tooth-line, ri-heart-pulse-line, ri-stethoscope-line</small>
                    </div>
                    <div style="margin-top: 0.8rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 10px; display: flex; align-items: center; gap: 1rem; border: 1px solid var(--border-color);">
                      <div class="logo-icon" style="width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem;"><i id="icon_live_preview" class="${c.clinic.logoIcon || 'ri-heart-pulse-line'}"></i></div>
                      <span style="font-weight: 700; font-size: 1.2rem; color: var(--text-primary);" id="name_live_preview">${c.clinic.name}</span>
                    </div>
                  </div>

                  <!-- OPCION IMAGEN -->
                  <div id="logo_image_section" style="margin-top: 1.2rem; display: ${c.clinic.logoType === 'image' ? 'block' : 'none'};">
                    <div class="form-group">
                      <label class="form-label">URL de la Imagen del Logo:</label>
                      <input type="text" class="form-control" id="brand_logo_url" value="${c.clinic.logoImage || ''}" placeholder="https://... o subir archivo">
                    </div>
                    <div style="margin-top: 0.5rem;">
                      <label class="btn btn-secondary" style="padding: 0.45rem 1rem; font-size: 0.85rem; cursor: pointer;">
                        <i class="ri-upload-2-line"></i> Subir Imagen del Logo
                        <input type="file" accept="image/*" id="brand_logo_upload" style="display:none;">
                      </label>
                    </div>
                    <div style="margin-top: 1rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 10px; display: flex; align-items: center; gap: 1rem; border: 1px solid var(--border-color);">
                      <img id="logo_img_preview" src="${c.clinic.logoImage || ''}" alt="Logo Preview" style="width: 45px; height: 45px; border-radius: 10px; object-fit: contain; background: var(--bg-secondary); ${c.clinic.logoImage ? '' : 'display:none;'}">
                      <span style="font-weight: 700; font-size: 1.2rem; color: var(--text-primary);" id="name_live_preview_img">${c.clinic.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- TAB 3: GESTOR DE FOTOS E IMÁGENES -->
              <div class="cpanel-tab-content" id="tab-fotos">
                <h4 class="cpanel-section-title"><i class="ri-image-line"></i> Cambiar Fotos del Carrusel Principal</h4>
                ${c.hero.map((slide, idx) => `
                  <div class="image-edit-box">
                    <img src="${slide.image}" class="img-preview" id="preview_hero_${idx}">
                    <div style="flex-grow: 1;">
                      <label class="form-label">Slide ${idx + 1} - URL de Imagen:</label>
                      <input type="text" class="form-control cpanel-hero-img" data-idx="${idx}" value="${slide.image}">
                      <div style="margin-top: 0.5rem;">
                        <label class="btn btn-secondary" style="padding: 0.35rem 0.8rem; font-size: 0.8rem; cursor: pointer;">
                          <i class="ri-upload-2-line"></i> Subir Foto desde Archivo
                          <input type="file" accept="image/*" class="cpanel-file-upload" data-target="hero_${idx}" style="display:none;">
                        </label>
                      </div>
                    </div>
                  </div>
                `).join('')}

                <h4 class="cpanel-section-title" style="margin-top: 2rem;"><i class="ri-user-shared-line"></i> Cambiar Fotos del Staff de Médicos</h4>
                ${c.doctors.map((doc, idx) => `
                  <div class="image-edit-box">
                    <img src="${doc.image}" class="img-preview" id="preview_doc_${idx}">
                    <div style="flex-grow: 1;">
                      <label class="form-label">${doc.name} - URL Foto:</label>
                      <input type="text" class="form-control cpanel-doc-img" data-idx="${idx}" value="${doc.image}">
                      <div style="margin-top: 0.5rem;">
                        <label class="btn btn-secondary" style="padding: 0.35rem 0.8rem; font-size: 0.8rem; cursor: pointer;">
                          <i class="ri-upload-2-line"></i> Subir Foto desde Archivo
                          <input type="file" accept="image/*" class="cpanel-file-upload" data-target="doc_${idx}" style="display:none;">
                        </label>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- TAB 3: CARRUSEL HERO TEXTOS -->
              <div class="cpanel-tab-content" id="tab-carrusel">
                ${c.hero.map((slide, idx) => `
                  <div class="cpanel-card-box">
                    <h4>Slide ${idx + 1}</h4>
                    <div class="form-group">
                      <label class="form-label">Etiqueta Superior Badge:</label>
                      <input type="text" class="form-control hero-tag-input" data-idx="${idx}" value="${slide.tag}">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Título Principal (HTML soportado):</label>
                      <input type="text" class="form-control hero-title-input" data-idx="${idx}" value="${slide.title}">
                    </div>
                    <div class="form-group">
                      <label class="form-label">Descripción Subtítulo:</label>
                      <textarea class="form-control hero-desc-input" data-idx="${idx}" rows="2">${slide.desc}</textarea>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- TAB 4: SERVICIOS -->
              <div class="cpanel-tab-content" id="tab-servicios">
                ${c.services.map((svc, idx) => `
                  <div class="cpanel-card-box">
                    <div class="cpanel-grid-2">
                      <div class="form-group">
                        <label class="form-label">Nombre del Servicio:</label>
                        <input type="text" class="form-control svc-name-input" data-idx="${idx}" value="${svc.name}">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Duración:</label>
                        <input type="text" class="form-control svc-dur-input" data-idx="${idx}" value="${svc.duration}">
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Descripción:</label>
                      <textarea class="form-control svc-desc-input" data-idx="${idx}" rows="2">${svc.desc}</textarea>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- TAB 5: DOCTORES STAFF -->
              <div class="cpanel-tab-content" id="tab-doctores">
                ${c.doctors.map((doc, idx) => `
                  <div class="cpanel-card-box">
                    <div class="cpanel-grid-2">
                      <div class="form-group">
                        <label class="form-label">Nombre del Doctor:</label>
                        <input type="text" class="form-control doc-name-input" data-idx="${idx}" value="${doc.name}">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Especialidad:</label>
                        <input type="text" class="form-control doc-spec-input" data-idx="${idx}" value="${doc.spec}">
                      </div>
                    </div>
                    <div class="cpanel-grid-2">
                      <div class="form-group">
                        <label class="form-label">Experiencia:</label>
                        <input type="text" class="form-control doc-exp-input" data-idx="${idx}" value="${doc.exp}">
                      </div>
                      <div class="form-group">
                        <label class="form-label">Horario:</label>
                        <input type="text" class="form-control doc-sch-input" data-idx="${idx}" value="${doc.schedule}">
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>



              <!-- BOTONERA DE ACCIÓN CPANEL -->
              <div class="cpanel-actions">
                <button type="button" class="btn btn-secondary" onclick="adminManager.resetDefaultConfig()">
                  <i class="ri-refresh-line"></i> Restablecer por Defecto
                </button>
                <button type="submit" class="btn btn-primary">
                  <i class="ri-save-3-line"></i> Guardar Cambios en CPanel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    this.bindCPanelEvents();
  }

  bindCPanelEvents() {
    const modal = document.getElementById('cpanelModal');
    if (!modal) return;

    const tabs = modal.querySelectorAll('.cpanel-tab');
    const contents = modal.querySelectorAll('.cpanel-tab-content');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(targetId).classList.add('active');
      });
    });

    modal.querySelectorAll('.cpanel-file-upload').forEach(input => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const target = e.target.getAttribute('data-target');
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const dataUrl = event.target.result;
            const preview = document.getElementById(`preview_${target}`);
            if (preview) preview.src = dataUrl;

            if (target.startsWith('hero_')) {
              const idx = target.split('_')[1];
              const urlInput = modal.querySelector(`.cpanel-hero-img[data-idx="${idx}"]`);
              if (urlInput) urlInput.value = dataUrl;
            } else if (target.startsWith('doc_')) {
              const idx = target.split('_')[1];
              const urlInput = modal.querySelector(`.cpanel-doc-img[data-idx="${idx}"]`);
              if (urlInput) urlInput.value = dataUrl;
            }
          };
          reader.readAsDataURL(file);
        }
      });
    });

    // ========== MARCA & LOGO EVENTS ==========
    // Toggle icon/image sections
    modal.querySelectorAll('input[name="logo_type"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const iconSec = modal.querySelector('#logo_icon_section');
        const imgSec = modal.querySelector('#logo_image_section');
        if (e.target.value === 'icon') {
          if (iconSec) iconSec.style.display = 'block';
          if (imgSec) imgSec.style.display = 'none';
        } else {
          if (iconSec) iconSec.style.display = 'none';
          if (imgSec) imgSec.style.display = 'block';
        }
        // Update radio label styles
        modal.querySelectorAll('input[name="logo_type"]').forEach(r => {
          const label = r.closest('label');
          if (r.checked) {
            label.style.borderColor = 'var(--primary)';
            label.style.background = 'var(--primary-alpha)';
          } else {
            label.style.borderColor = 'var(--border-color)';
            label.style.background = 'transparent';
          }
        });
      });
    });

    // Live preview for icon
    const iconInput = modal.querySelector('#brand_icon');
    const nameInput = modal.querySelector('#brand_name');
    if (iconInput) {
      iconInput.addEventListener('input', () => {
        const preview = modal.querySelector('#icon_live_preview');
        if (preview) preview.className = iconInput.value || 'ri-heart-pulse-line';
      });
    }
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        const p1 = modal.querySelector('#name_live_preview');
        const p2 = modal.querySelector('#name_live_preview_img');
        if (p1) p1.textContent = nameInput.value;
        if (p2) p2.textContent = nameInput.value;
      });
    }

    // Logo image file upload
    const logoUpload = modal.querySelector('#brand_logo_upload');
    if (logoUpload) {
      logoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const dataUrl = ev.target.result;
            const urlInput = modal.querySelector('#brand_logo_url');
            const imgPreview = modal.querySelector('#logo_img_preview');
            if (urlInput) urlInput.value = dataUrl;
            if (imgPreview) { imgPreview.src = dataUrl; imgPreview.style.display = 'block'; }
          };
          reader.readAsDataURL(file);
        }
      });
    }

    const form = document.getElementById('cpanelForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const newConfig = JSON.parse(JSON.stringify(this.config));

      newConfig.clinic.name = form.elements['clinic_name'].value.trim();
      newConfig.clinic.whatsapp = form.elements['clinic_whatsapp'].value.trim();
      newConfig.clinic.phone = form.elements['clinic_phone'].value.trim();
      newConfig.clinic.emergencyPhone = form.elements['clinic_emergency'].value.trim();
      newConfig.clinic.address = form.elements['clinic_address'].value.trim();
      newConfig.clinic.hours = form.elements['clinic_hours'].value.trim();

      // Save Logo/Brand config
      const brandName = modal.querySelector('#brand_name');
      if (brandName) newConfig.clinic.name = brandName.value.trim();
      const logoType = modal.querySelector('input[name="logo_type"]:checked');
      if (logoType) newConfig.clinic.logoType = logoType.value;
      const brandIcon = modal.querySelector('#brand_icon');
      if (brandIcon) newConfig.clinic.logoIcon = brandIcon.value.trim();
      const brandLogoUrl = modal.querySelector('#brand_logo_url');
      if (brandLogoUrl) newConfig.clinic.logoImage = brandLogoUrl.value.trim();

      modal.querySelectorAll('.cpanel-hero-img').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.hero[idx]) newConfig.hero[idx].image = input.value;
      });
      modal.querySelectorAll('.cpanel-doc-img').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.doctors[idx]) newConfig.doctors[idx].image = input.value;
      });

      modal.querySelectorAll('.hero-tag-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.hero[idx]) newConfig.hero[idx].tag = input.value;
      });
      modal.querySelectorAll('.hero-title-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.hero[idx]) newConfig.hero[idx].title = input.value;
      });
      modal.querySelectorAll('.hero-desc-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.hero[idx]) newConfig.hero[idx].desc = input.value;
      });

      modal.querySelectorAll('.svc-name-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.services[idx]) newConfig.services[idx].name = input.value;
      });
      modal.querySelectorAll('.svc-dur-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.services[idx]) newConfig.services[idx].duration = input.value;
      });
      modal.querySelectorAll('.svc-desc-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.services[idx]) newConfig.services[idx].desc = input.value;
      });

      modal.querySelectorAll('.doc-name-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.doctors[idx]) newConfig.doctors[idx].name = input.value;
      });
      modal.querySelectorAll('.doc-spec-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.doctors[idx]) newConfig.doctors[idx].spec = input.value;
      });
      modal.querySelectorAll('.doc-exp-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.doctors[idx]) newConfig.doctors[idx].exp = input.value;
      });
      modal.querySelectorAll('.doc-sch-input').forEach(input => {
        const idx = input.getAttribute('data-idx');
        if (newConfig.doctors[idx]) newConfig.doctors[idx].schedule = input.value;
      });

      this.saveConfig(newConfig);
      modal.remove();
    });
  }
}

window.adminManager = new AdminManager();
