export function initCarousel() {
  const hero = document.querySelector('.hero');
  const slides = document.querySelectorAll('.carousel-slide');
  if (!hero || !slides.length) return;

  const dots = document.querySelectorAll('.carousel-indicators .dot');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const pauseBtn = document.querySelector('.carousel-pause');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isEn = document.documentElement.lang === 'en';

  let currentSlide = 0;
  let slideInterval = null;
  let userPaused = prefersReducedMotion;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    slides[currentSlide].setAttribute('aria-hidden', 'true');
    if (dots[currentSlide]) {
      dots[currentSlide].classList.remove('active');
      dots[currentSlide].setAttribute('aria-pressed', 'false');
    }

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    slides[currentSlide].setAttribute('aria-hidden', 'false');
    if (dots[currentSlide]) {
      dots[currentSlide].classList.add('active');
      dots[currentSlide].setAttribute('aria-pressed', 'true');
    }
  }

  function stopAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (userPaused) return;
    slideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5500);
  }

  function updatePauseButton() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', String(userPaused));
    if (isEn) {
      pauseBtn.textContent = userPaused ? 'Play' : 'Pause';
    } else {
      pauseBtn.textContent = userPaused ? 'Phát' : 'Tạm dừng';
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      startAutoPlay();
    });
  });

  if (pauseBtn) {
    updatePauseButton();
    pauseBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      updatePauseButton();
      if (userPaused) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });
  }

  hero.addEventListener('mouseenter', stopAutoPlay);
  hero.addEventListener('mouseleave', startAutoPlay);
  hero.addEventListener('focusin', stopAutoPlay);
  hero.addEventListener('focusout', (e) => {
    if (!hero.contains(e.relatedTarget)) {
      startAutoPlay();
    }
  });

  startAutoPlay();
}
