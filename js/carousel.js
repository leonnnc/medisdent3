/* ==========================================
   MEDISDENT - HERO CAROUSEL MODULE
   ========================================== */

class HeroCarousel {
  constructor() {
    this.track = document.querySelector('.carousel-track');
    this.slides = Array.from(document.querySelectorAll('.carousel-slide'));
    this.nextBtn = document.querySelector('.carousel-btn.next');
    this.prevBtn = document.querySelector('.carousel-btn.prev');
    this.dotsNav = document.querySelector('.carousel-dots');
    
    if (!this.track || this.slides.length === 0) return;

    this.currentIndex = 0;
    this.autoplayTimer = null;
    this.intervalTime = 5000;
    
    this.init();
  }

  init() {
    // Create dots dynamically
    this.dotsNav.innerHTML = '';
    this.slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Ir a slide ${idx + 1}`);
      dot.addEventListener('click', () => this.goToSlide(idx));
      this.dotsNav.appendChild(dot);
    });

    this.dots = Array.from(this.dotsNav.children);

    // Event listeners for controls
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.resetAutoplay();
      });
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.resetAutoplay();
      });
    }

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    this.track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe(touchStartX, touchEndX);
    }, { passive: true });

    // Pause autoplay on mouse enter
    const container = document.querySelector('.carousel-container');
    if (container) {
      container.addEventListener('mouseenter', () => this.stopAutoplay());
      container.addEventListener('mouseleave', () => this.startAutoplay());
    }

    this.startAutoplay();
  }

  goToSlide(index) {
    this.currentIndex = index;
    if (this.currentIndex >= this.slides.length) this.currentIndex = 0;
    if (this.currentIndex < 0) this.currentIndex = this.slides.length - 1;

    this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;

    // Update active dot
    this.dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === this.currentIndex);
    });
  }

  nextSlide() {
    this.goToSlide(this.currentIndex + 1);
  }

  prevSlide() {
    this.goToSlide(this.currentIndex - 1);
  }

  handleSwipe(startX, endX) {
    const diff = startX - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
      this.resetAutoplay();
    }
  }

  startAutoplay() {
    this.stopAutoplay();
    this.autoplayTimer = setInterval(() => {
      this.nextSlide();
    }, this.intervalTime);
  }

  stopAutoplay() {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  resetAutoplay() {
    this.stopAutoplay();
    this.startAutoplay();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new HeroCarousel();
});
