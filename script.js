/* ============================
   VISIÓN Portfolio - script.js
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  // ================================
  // NAVBAR: scroll + mobile burger
  // ================================
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('active');
    const spans = burger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });


  // ================================
  // HERO: rotating background images
  // ================================
  const heroImgs = document.querySelectorAll('.hero-img');
  let currentImg = 0;

  function nextHeroImg() {
    heroImgs[currentImg].classList.remove('active');
    currentImg = (currentImg + 1) % heroImgs.length;
    heroImgs[currentImg].classList.add('active');
  }

  if (heroImgs.length > 0) {
    heroImgs[0].classList.add('active');
    setInterval(nextHeroImg, 4500);
  }


  // ================================
  // COUNTER ANIMATION
  // ================================
  const counters = document.querySelectorAll('.counter-item');
  let countersStarted = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target, 10);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const tick = () => {
        current = Math.min(current + step, target);
        counter.textContent = Math.floor(current) + (target >= 100 ? '+' : '');
        if (current < target) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Trigger counters when hero is in view
  const heroSection = document.getElementById('hero');
  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      setTimeout(animateCounters, 1800);
    }
  }, { threshold: 0.3 });
  if (heroSection) heroObserver.observe(heroSection);


  // ================================
  // SCROLL REVEAL
  // ================================
  const reveals = document.querySelectorAll(
    '.servicio-card, .resultado-card, .dif-item, .faq-item, .sobre-text, .sobre-images, .testi-card'
  );

  reveals.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * [...reveals].indexOf(entry.target) % 5);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // Section headers
  document.querySelectorAll('.section-header, .contacto-left, .dif-left').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });


  // ================================
  // PORTFOLIO FILTER
  // ================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      portfolioItems.forEach((item, i) => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.style.display = '';
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, i * 50);
        } else {
          item.style.transition = 'opacity 0.25s ease';
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 250);
        }
      });
    });
  });


  // ================================
  // TESTIMONIOS SLIDER
  // ================================
  const track = document.getElementById('testi-track');
  const dotsContainer = document.getElementById('testi-dots');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (track) {
    const cards = track.querySelectorAll('.testi-card');
    const total = cards.length;
    let current = 0;
    let isDragging = false;
    let startX = 0;
    let dragDelta = 0;

    // Build dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('testi-dot');
      dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    function getVisibleCount() {
      return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    }

    function goTo(index) {
      const vis = getVisibleCount();
      const maxIndex = Math.max(0, total - vis);
      current = Math.max(0, Math.min(index, maxIndex));

      const cardWidth = cards[0].offsetWidth;
      const gap = 32;
      const offset = current * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Drag support
    track.addEventListener('mousedown', e => {
      isDragging = true;
      startX = e.clientX;
      track.style.transition = 'none';
    });

    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      dragDelta = e.clientX - startX;
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = '';
      if (Math.abs(dragDelta) > 60) {
        goTo(dragDelta < 0 ? current + 1 : current - 1);
      } else {
        goTo(current);
      }
      dragDelta = 0;
    });

    // Touch
    track.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      const delta = e.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 60) goTo(delta < 0 ? current + 1 : current - 1);
    }, { passive: true });

    // Auto-advance
    let autoplay = setInterval(() => goTo(current + 1 > total - getVisibleCount() ? 0 : current + 1), 6000);
    track.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo(current + 1 > total - getVisibleCount() ? 0 : current + 1), 6000);
    });

    window.addEventListener('resize', () => goTo(0));
  }


  // ================================
  // FAQ ACCORDION
  // ================================
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });


  // ================================
  // CONTACT FORM
  // ================================
  const form = document.getElementById('contacto-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Enviando...';
      btn.disabled = true;

      // Simulate send (replace with actual backend)
      setTimeout(() => {
        form.style.opacity = '0';
        form.style.transition = 'opacity 0.4s';
        setTimeout(() => {
          form.style.display = 'none';
          success.classList.add('visible');
        }, 400);
      }, 1200);
    });
  }


  // ================================
  // SMOOTH SCROLL for anchor links
  // ================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 70;
        const targetY = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });


  // ================================
  // PARALLAX on hero image (subtle)
  // ================================
  const heroEl = document.getElementById('hero');
  window.addEventListener('scroll', () => {
    if (!heroEl) return;
    const scrolled = window.scrollY;
    const activeImg = heroEl.querySelector('.hero-img.active');
    if (activeImg && scrolled < window.innerHeight) {
      activeImg.style.transform = `translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });


  // ================================
  // ACTIVE NAV LINK on scroll
  // ================================
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--accent)'
            : '';
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));

});
