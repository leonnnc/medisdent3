/* ==========================================
   MEDISDENT - MAIN APPLICATION LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initServicesFilter();
  initDoctorModals();
  initMyAppointmentsModal();
  initWhatsAppWidget();
});

/* ------------------------------------------
   1. Toast Notification System
   ------------------------------------------ */
window.showToast = function(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconClass = 'ri-information-line';
  if (type === 'success') iconClass = 'ri-checkbox-circle-line';
  if (type === 'warning') iconClass = 'ri-error-warning-line';

  toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
};

/* ------------------------------------------
   2. Dark / Light Theme Switcher
   ------------------------------------------ */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;
  const currentTheme = localStorage.getItem('medisdent_theme') || 'light';

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.className = 'ri-sun-line';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('medisdent_theme', newTheme);

      if (themeIcon) {
        themeIcon.className = newTheme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
      }

      window.showToast(`Modo ${newTheme === 'dark' ? 'Oscuro' : 'Claro'} activado`, 'info');
    });
  }
}

/* ------------------------------------------
   3. Mobile Navigation Menu
   ------------------------------------------ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

/* ------------------------------------------
   4. Services Category Filtering
   ------------------------------------------ */
function initServicesFilter() {
  const tabs = document.querySelectorAll('.services-tabs .tab-btn');
  const cards = document.querySelectorAll('.services-grid .service-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-category');

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || category === cardCat) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ------------------------------------------
   5. Doctor Profile Modal
   ------------------------------------------ */
function initDoctorModals() {
  const detailButtons = document.querySelectorAll('.btn-view-doctor');
  
  const doctorBios = {
    'doc-1': {
      name: 'Dr. Alejandro Ramos',
      spec: 'Especialista en Ortodoncia & Estética Dental',
      image: 'assets/images/doctor_1.jpg',
      bio: 'Egresado con honores de la Universidad Nacional. Cuenta con más de 12 años de experiencia clínica especializada en sistemas invisibles como Invisalign y Smile Design digital.',
      education: 'Maestría en Ortodoncia por la Universidad de Barcelona. Certificación Internacional Invisalign Diamond Provider.',
      schedule: 'Lunes a Viernes: 09:00 AM - 06:00 PM'
    },
    'doc-2': {
      name: 'Dra. Elena Mendoza',
      spec: 'Cirujana Implantóloga & Rehabilitadora Oral',
      image: 'assets/images/doctor_2.jpg',
      bio: 'Líder en implantes dentales inmediatos y reconstrucción ósea avanzada. Apasionada por devolver la sonrisa y confianza a pacientes con pérdida dental compleja.',
      education: 'Especialidad en Cirugía Maxilofacial e Implantología Oral. Miembro Activo de la ITI (International Team for Implantology).',
      schedule: 'Martes a Sábado: 10:00 AM - 07:00 PM'
    },
    'doc-3': {
      name: 'Dr. Carlos Restrepo',
      spec: 'Endodoncista & Odontología General',
      image: 'assets/images/doctor_1.jpg',
      bio: 'Especialista en salvamento dental y procedimientos microscópicos indoloros. Dedicado a resolver urgencias dentales con la máxima delicadeza y empatía.',
      education: 'Postgrado en Endodoncia Microscópica Avanzada.',
      schedule: 'Lunes a Sábado: 08:00 AM - 04:00 PM'
    },
    'doc-4': {
      name: 'Dra. Lucía Morales',
      spec: 'Odontopediatra & Prevención Infantil',
      image: 'assets/images/doctor_2.jpg',
      bio: 'Experta en hacer que la visita al dentista sea una experiencia divertida y libre de miedo para los niños. Enfoque preventivo y técnicas de manejo conductual amoroso.',
      education: 'Especialista en Odontopediatría Integral y Pacientes Especiales.',
      schedule: 'Miércoles a Domingo: 09:00 AM - 05:00 PM'
    }
  };

  detailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const docId = btn.getAttribute('data-doctor');
      const doc = doctorBios[docId] || doctorBios['doc-1'];

      const modalHtml = `
        <div class="modal-overlay active" id="doctorBioModal">
          <div class="modal-card">
            <button class="modal-close" onclick="document.getElementById('doctorBioModal').remove()"><i class="ri-close-line"></i></button>
            <div class="modal-body">
              <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; align-items: center; margin-bottom: 1.5rem;">
                <img src="${doc.image}" alt="${doc.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary);">
                <div>
                  <h3 style="font-size: 1.5rem; margin-bottom: 0.2rem;">${doc.name}</h3>
                  <p style="color: var(--primary); font-weight: 600;">${doc.spec}</p>
                  <p style="font-size: 0.85rem; color: var(--text-muted);"><i class="ri-time-line"></i> ${doc.schedule}</p>
                </div>
              </div>
              <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
                <h4 style="font-size: 1rem; margin-bottom: 0.5rem;"><i class="ri-user-smile-line"></i> Biografía Profesional</h4>
                <p style="font-size: 0.9rem; margin-bottom: 1rem;">${doc.bio}</p>
                <h4 style="font-size: 1rem; margin-bottom: 0.5rem;"><i class="ri-award-line"></i> Formación y Especializaciones</h4>
                <p style="font-size: 0.9rem;">${doc.education}</p>
              </div>
              <button type="button" class="btn btn-primary" style="width: 100%;" onclick="bookWithDoctor('${docId}')">
                <i class="ri-calendar-check-line"></i> Agendar Cita con ${doc.name.split(' ')[1]}
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);
    });
  });
}

// Global handler to jump to booking with pre-selected doctor
window.bookWithDoctor = function(docId) {
  const modal = document.getElementById('doctorBioModal');
  if (modal) modal.remove();

  // Scroll smoothly to booking section
  const bookingEl = document.getElementById('citas');
  if (bookingEl) {
    bookingEl.scrollIntoView({ behavior: 'smooth' });
  }

  // Pre-select doctor if bookingManager is ready
  if (window.bookingManager) {
    const docObj = DOCTORS_DATA.find(d => d.id === docId);
    if (docObj) {
      window.bookingManager.bookingState.doctor = docObj;
      window.bookingManager.renderDoctorsOptions();
      window.bookingManager.updateSummary();
    }
  }
};

/* ------------------------------------------
   6. "Mis Citas" Modal Manager
   ------------------------------------------ */
function initMyAppointmentsModal() {
  const btn = document.getElementById('myAppointmentsBtn');
  if (btn) {
    btn.addEventListener('click', () => openMyAppointmentsModal());
  }
}

function openMyAppointmentsModal() {
  const saved = JSON.parse(localStorage.getItem('medisdent_appointments') || '[]');

  let listHtml = '';
  if (saved.length === 0) {
    listHtml = `
      <div style="text-align: center; padding: 2rem 0; color: var(--text-muted);">
        <i class="ri-calendar-event-line" style="font-size: 3rem; color: var(--border-color);"></i>
        <p style="margin-top: 1rem;">No tienes citas registradas actualmente.</p>
      </div>
    `;
  } else {
    listHtml = saved.map((apt, index) => `
      <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); margin-bottom: 1rem; border-left: 4px solid var(--primary); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <span style="font-size: 0.75rem; font-weight: 700; background: var(--primary-light); color: var(--primary); padding: 0.2rem 0.6rem; border-radius: var(--radius-full);">${apt.code}</span>
          <h4 style="font-size: 1.1rem; margin: 0.4rem 0 0.2rem 0;">${apt.service}</h4>
          <p style="font-size: 0.88rem; color: var(--text-muted);"><i class="ri-user-md-line"></i> ${apt.doctor}</p>
          <p style="font-size: 0.88rem; color: var(--text-muted);"><i class="ri-calendar-line"></i> ${apt.date} a las ${apt.time}</p>
        </div>
        <button class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; color: #ef4444;" onclick="cancelAppointment(${index})">
          <i class="ri-delete-bin-line"></i> Cancelar
        </button>
      </div>
    `).join('');
  }

  const modalHtml = `
    <div class="modal-overlay active" id="myAppointmentsModal">
      <div class="modal-card">
        <button class="modal-close" onclick="document.getElementById('myAppointmentsModal').remove()"><i class="ri-close-line"></i></button>
        <div class="modal-body">
          <h3 style="font-size: 1.6rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i class="ri-calendar-check-line" style="color: var(--primary);"></i> Mis Citas Reservadas
          </h3>
          <div style="max-height: 400px; overflow-y: auto;">
            ${listHtml}
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
}

window.cancelAppointment = function(index) {
  let saved = JSON.parse(localStorage.getItem('medisdent_appointments') || '[]');
  saved.splice(index, 1);
  localStorage.setItem('medisdent_appointments', JSON.stringify(saved));
  
  const modal = document.getElementById('myAppointmentsModal');
  if (modal) modal.remove();

  window.showToast('Cita cancelada correctamente', 'warning');
  openMyAppointmentsModal();
};

/* ------------------------------------------
   7. Floating WhatsApp Widget Handler
   ------------------------------------------ */
function initWhatsAppWidget() {
  const toggleBtn = document.getElementById('waWidgetBtn');
  const popup = document.getElementById('waWidgetPopup');

  if (toggleBtn && popup) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popup.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!popup.contains(e.target) && !toggleBtn.contains(e.target)) {
        popup.classList.remove('active');
      }
    });
  }
}
