/* ==========================================
   MEDISDENT - APPOINTMENT BOOKING & WHATSAPP
   ========================================== */

let CLINIC_WHATSAPP_NUMBER = "5215512345678";

// Base de Datos de Servicios (Sin Precios)
let SERVICES_DATA = [
  { id: 'limpieza', name: 'Limpieza Dental Ultrasonido', category: 'general', duration: '45 min', icon: 'ri-sparkles-line', desc: 'Eliminación profunda de sarro y pulido dental profiláctico.' },
  { id: 'blanqueamiento', name: 'Blanqueamiento LED Avanzado', category: 'estetica', duration: '60 min', icon: 'ri-sun-line', desc: 'Aclara hasta 6 tonos en una sola sesión con tecnología fría sin sensibilidad.' },
  { id: 'ortodoncia', name: 'Alineadores Invisibles', category: 'ortodoncia', duration: '60 min', icon: 'ri-shape-line', desc: 'Evaluación y escaneo 3D para alineación perfecta sin brackets metálicos.' },
  { id: 'implante', name: 'Implantes de Titanio', category: 'implantes', duration: '90 min', icon: 'ri-shield-star-line', desc: 'Reemplazo fijo permanente con corona de circonio biocompatible.' },
  { id: 'endodoncia', name: 'Endodoncia Rotatoria', category: 'general', duration: '60 min', icon: 'ri-pulse-line', desc: 'Tratamiento de conducto indoloro con micro-instrumentación rápida.' },
  { id: 'pediatria', name: 'Odontopediatría Integral', category: 'pediatria', duration: '45 min', icon: 'ri-heart-pulse-line', desc: 'Atención adaptada y amigable con fluorización para los más pequeños.' }
];

let DOCTORS_DATA = [
  { id: 'doc-1', name: 'Dr. Alejandro Ramos', spec: 'Especialista en Ortodoncia & Estética', image: 'assets/images/doctor_1.jpg', exp: '12 años de exp.', schedule: 'Lun - Vie (09:00 - 18:00)' },
  { id: 'doc-2', name: 'Dra. Elena Mendoza', spec: 'Cirujana Implantóloga & Rehabilitadora', image: 'assets/images/doctor_2.jpg', exp: '10 años de exp.', schedule: 'Mar - Sáb (10:00 - 19:00)' },
  { id: 'doc-3', name: 'Dr. Carlos Restrepo', spec: 'Endodoncista & Odontología General', image: 'assets/images/doctor_1.jpg', exp: '8 años de exp.', schedule: 'Lun - Sáb (08:00 - 16:00)' },
  { id: 'doc-4', name: 'Dra. Lucía Morales', spec: 'Odontopediatra & Prevención', image: 'assets/images/doctor_2.jpg', exp: '9 años de exp.', schedule: 'Mié - Dom (09:00 - 17:00)' }
];

class BookingManager {
  constructor() {
    this.currentStep = 1;
    this.bookingState = {
      service: SERVICES_DATA[0],
      doctor: DOCTORS_DATA[0],
      date: '',
      time: '',
      patientName: '',
      patientPhone: '',
      patientEmail: '',
      notes: ''
    };

    this.initElements();
    this.bindEvents();
    this.renderServicesOptions();
    this.renderDoctorsOptions();
    this.setMinDate();
    this.updateSummary();
  }

  initElements() {
    this.steps = document.querySelectorAll('.form-step');
    this.indicators = document.querySelectorAll('.step-indicator');
    this.btnPrev = document.getElementById('bookingPrevBtn');
    this.btnNext = document.getElementById('bookingNextBtn');
    this.btnSubmit = document.getElementById('bookingSubmitBtn');

    this.servicesContainer = document.getElementById('bookingServicesGrid');
    this.doctorsContainer = document.getElementById('bookingDoctorsGrid');
    this.dateInput = document.getElementById('bookingDate');
    this.slotsContainer = document.getElementById('bookingTimeSlots');
    
    // Summary elements
    this.summaryService = document.getElementById('summaryService');
    this.summaryDoctor = document.getElementById('summaryDoctor');
    this.summaryDateTime = document.getElementById('summaryDateTime');
    this.summaryPrice = document.getElementById('summaryPrice');
  }

  bindEvents() {
    if (this.btnNext) {
      this.btnNext.addEventListener('click', () => this.nextStep());
    }

    if (this.btnPrev) {
      this.btnPrev.addEventListener('click', () => this.prevStep());
    }

    if (this.dateInput) {
      this.dateInput.addEventListener('change', (e) => {
        this.bookingState.date = e.target.value;
        this.renderTimeSlots();
        this.updateSummary();
      });
    }

    ['patientName', 'patientPhone', 'patientEmail', 'notes'].forEach(fieldId => {
      const el = document.getElementById(fieldId);
      if (el) {
        el.addEventListener('input', (e) => {
          this.bookingState[fieldId] = e.target.value.trim();
        });
      }
    });

    if (this.btnSubmit) {
      this.btnSubmit.addEventListener('click', (e) => {
        e.preventDefault();
        this.completeBooking();
      });
    }
  }

  setMinDate() {
    if (!this.dateInput) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    this.dateInput.min = `${yyyy}-${mm}-${dd}`;
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tYyyy = tomorrow.getFullYear();
    const tMm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const tDd = String(tomorrow.getDate()).padStart(2, '0');
    this.dateInput.value = `${tYyyy}-${tMm}-${tDd}`;
    this.bookingState.date = `${tYyyy}-${tMm}-${tDd}`;
    this.renderTimeSlots();
  }

  renderServicesOptions() {
    if (!this.servicesContainer) return;
    this.servicesContainer.innerHTML = '';

    const list = window.SERVICES_DATA || SERVICES_DATA;
    
    list.forEach(svc => {
      const card = document.createElement('div');
      card.className = `option-card ${svc.id === this.bookingState.service.id ? 'selected' : ''}`;
      card.innerHTML = `
        <i class="${svc.icon || 'ri-stethoscope-line'}"></i>
        <div class="option-details">
          <h4>${svc.name}</h4>
          <p><i class="ri-time-line"></i> ${svc.duration} • Evaluación Clínica</p>
        </div>
      `;
      card.addEventListener('click', () => {
        this.bookingState.service = svc;
        document.querySelectorAll('#bookingServicesGrid .option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.updateSummary();
      });
      this.servicesContainer.appendChild(card);
    });
  }

  renderDoctorsOptions() {
    if (!this.doctorsContainer) return;
    this.doctorsContainer.innerHTML = '';

    const list = window.DOCTORS_DATA || DOCTORS_DATA;

    list.forEach(doc => {
      const card = document.createElement('div');
      card.className = `option-card ${doc.id === this.bookingState.doctor.id ? 'selected' : ''}`;
      card.innerHTML = `
        <i class="ri-user-star-line"></i>
        <div class="option-details">
          <h4>${doc.name}</h4>
          <p>${doc.spec}</p>
        </div>
      `;
      card.addEventListener('click', () => {
        this.bookingState.doctor = doc;
        document.querySelectorAll('#bookingDoctorsGrid .option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.updateSummary();
      });
      this.doctorsContainer.appendChild(card);
    });
  }

  renderTimeSlots() {
    if (!this.slotsContainer) return;
    this.slotsContainer.innerHTML = '';

    const availableSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '03:00 PM', '04:30 PM', '06:00 PM'];
    
    if (!this.bookingState.time) {
      this.bookingState.time = availableSlots[0];
    }

    availableSlots.forEach(slot => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `slot-btn ${slot === this.bookingState.time ? 'selected' : ''}`;
      btn.textContent = slot;
      btn.addEventListener('click', () => {
        this.bookingState.time = slot;
        document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.updateSummary();
      });
      this.slotsContainer.appendChild(btn);
    });
  }

  updateSummary() {
    if (this.summaryService) this.summaryService.textContent = this.bookingState.service.name;
    if (this.summaryDoctor) this.summaryDoctor.textContent = this.bookingState.doctor.name;
    if (this.summaryDateTime) {
      const formattedDate = this.bookingState.date ? new Date(this.bookingState.date + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'short', month: 'short', day: 'numeric' }) : 'Por seleccionar';
      this.summaryDateTime.textContent = `${formattedDate} @ ${this.bookingState.time || '--'}`;
    }
    if (this.summaryPrice) this.summaryPrice.textContent = 'Evaluación Personalizada';
  }

  validateCurrentStep() {
    if (this.currentStep === 1) {
      if (!this.bookingState.service) {
        window.showToast('Por favor selecciona un servicio dental', 'warning');
        return false;
      }
    }
    if (this.currentStep === 2) {
      if (!this.bookingState.doctor) {
        window.showToast('Por favor selecciona un especialista', 'warning');
        return false;
      }
    }
    if (this.currentStep === 3) {
      if (!this.bookingState.date || !this.bookingState.time) {
        window.showToast('Por favor selecciona la fecha y hora de tu cita', 'warning');
        return false;
      }
    }
    return true;
  }

  goToStep(stepNumber) {
    this.currentStep = stepNumber;
    
    this.steps.forEach((step, idx) => {
      step.classList.toggle('active', idx + 1 === this.currentStep);
    });

    this.indicators.forEach((ind, idx) => {
      ind.classList.toggle('active', idx + 1 === this.currentStep);
      ind.classList.toggle('completed', idx + 1 < this.currentStep);
    });

    if (this.btnPrev) this.btnPrev.style.display = this.currentStep === 1 ? 'none' : 'inline-flex';
    if (this.btnNext) this.btnNext.style.display = this.currentStep === 4 ? 'none' : 'inline-flex';
    if (this.btnSubmit) this.btnSubmit.style.display = this.currentStep === 4 ? 'inline-flex' : 'none';
  }

  nextStep() {
    if (this.validateCurrentStep()) {
      if (this.currentStep < 4) {
        this.goToStep(this.currentStep + 1);
      }
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.goToStep(this.currentStep - 1);
    }
  }

  completeBooking() {
    const name = document.getElementById('patientName')?.value.trim();
    const phone = document.getElementById('patientPhone')?.value.trim();
    const email = document.getElementById('patientEmail')?.value.trim();

    if (!name || !phone) {
      window.showToast('Por favor completa tu Nombre y Teléfono', 'warning');
      return;
    }

    this.bookingState.patientName = name;
    this.bookingState.patientPhone = phone;
    this.bookingState.patientEmail = email;

    const refCode = 'MED-' + Math.floor(10000 + Math.random() * 90000);
    
    const appointmentRecord = {
      code: refCode,
      service: this.bookingState.service.name,
      doctor: this.bookingState.doctor.name,
      date: this.bookingState.date,
      time: this.bookingState.time,
      patientName: name,
      patientPhone: phone,
      createdAt: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem('medisdent_appointments') || '[]');
    saved.unshift(appointmentRecord);
    localStorage.setItem('medisdent_appointments', JSON.stringify(saved));

    const targetWaNumber = window.CLINIC_WHATSAPP_NUMBER || CLINIC_WHATSAPP_NUMBER;

    const whatsappMsg = `*¡Hola Medisdent! Me gustaría agendar la siguiente cita dental:*
📌 *Código:* ${refCode}
🦷 *Servicio:* ${appointmentRecord.service}
👨‍⚕️ *Especialista:* ${appointmentRecord.doctor}
📅 *Fecha:* ${appointmentRecord.date}
⏰ *Hora:* ${appointmentRecord.time}
👤 *Paciente:* ${appointmentRecord.patientName}
📱 *Teléfono:* ${appointmentRecord.patientPhone}`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const waUrl = `https://wa.me/${targetWaNumber}?text=${encodedMsg}`;

    this.showConfirmationModal(appointmentRecord, waUrl);
  }

  showConfirmationModal(record, waUrl) {
    const modalHtml = `
      <div class="modal-overlay active" id="confirmationModal">
        <div class="modal-card" style="text-align: center;">
          <button class="modal-close" onclick="document.getElementById('confirmationModal').remove()"><i class="ri-close-line"></i></button>
          <div class="modal-body">
            <div style="width: 70px; height: 70px; border-radius: 50%; background: #dcfce7; color: #16a34a; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 1.5rem auto;">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;">¡Cita Reservada con Éxito!</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Tu código de reserva es: <strong style="color: var(--primary); font-size: 1.1rem;">${record.code}</strong></p>
            
            <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); text-align: left; margin-bottom: 2rem; font-size: 0.95rem;">
              <p><strong>Servicio:</strong> ${record.service}</p>
              <p><strong>Doctor:</strong> ${record.doctor}</p>
              <p><strong>Fecha y Hora:</strong> ${record.date} a las ${record.time}</p>
              <p><strong>Paciente:</strong> ${record.patientName}</p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.8rem;">
              <a href="${waUrl}" target="_blank" class="btn btn-whatsapp" style="width: 100%; text-decoration: none;">
                <i class="ri-whatsapp-line"></i> Confirmar Cita por WhatsApp
              </a>
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('confirmationModal').remove(); location.reload();">
                Aceptar y Finalizar
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    window.showToast('¡Reserva creada exitosamente!', 'success');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.bookingManager = new BookingManager();
});
