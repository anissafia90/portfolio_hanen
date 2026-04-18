/* ============================================
   PORTFOLIO JAVASCRIPT
   Language Toggle, Theme Toggle, Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ===================== DOM ELEMENTS =====================
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const contactForm = document.getElementById('contactForm');
  const themeIconLight = document.getElementById('themeIconLight');
  const themeIconDark = document.getElementById('themeIconDark');

  // ===================== CURRENT STATE =====================
  let currentLang = localStorage.getItem('portfolio-lang') || 'de';
  let currentTheme = localStorage.getItem('portfolio-theme') || 'light';

  // ===================== INITIALIZATION =====================
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initScrollReveal();
  initSkillBars();

  // ===================== NAVBAR SCROLL =====================
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Add scrolled class for shadow
    if (scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlighting
    updateActiveNavLink();

    lastScroll = scrollY;
  }, { passive: true });

  // ===================== ACTIVE NAV LINK =====================
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  // ===================== HAMBURGER MENU =====================
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===================== THEME TOGGLE =====================
  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(currentTheme);
    localStorage.setItem('portfolio-theme', currentTheme);
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    if (theme === 'dark') {
      themeIconLight.style.display = 'none';
      themeIconDark.style.display = 'inline';
    } else {
      themeIconLight.style.display = 'inline';
      themeIconDark.style.display = 'none';
    }
  }

  // ===================== LANGUAGE TOGGLE =====================
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'de' ? 'en' : 'de';
    applyLanguage(currentLang);
    localStorage.setItem('portfolio-lang', currentLang);
  });

  function applyLanguage(lang) {
    // Update html lang
    document.documentElement.setAttribute('lang', lang);

    // Update toggle button visual
    document.querySelectorAll('.lang-option').forEach(option => {
      if (option.dataset.lang === lang) {
        option.classList.add('active');
      } else {
        option.classList.remove('active');
      }
    });

    // Update all translatable elements
    const translatableElements = document.querySelectorAll('[data-de][data-en]');
    translatableElements.forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        // Check if element has child nodes (like icons)
        const icon = el.querySelector('i');
        if (icon) {
          el.innerHTML = '';
          el.appendChild(icon);
          el.append(' ' + text);
        } else {
          el.textContent = text;
        }
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-de][data-placeholder-en]').forEach(input => {
      input.placeholder = input.getAttribute(`data-placeholder-${lang}`);
    });
  }

  // ===================== SCROLL REVEAL =====================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger children reveals
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach((el, index) => {
      // Add stagger delay for grid items
      const parent = el.parentElement;
      if (parent) {
        const siblings = parent.querySelectorAll('.reveal');
        if (siblings.length > 1) {
          const siblingIndex = Array.from(siblings).indexOf(el);
          el.dataset.delay = siblingIndex * 100;
        }
      }
      observer.observe(el);
    });
  }

  // ===================== SKILL BARS ANIMATION =====================
  function initSkillBars() {
    const skillFills = document.querySelectorAll('.skill-fill');

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.dataset.width;
          entry.target.style.width = width + '%';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    skillFills.forEach(fill => observer.observe(fill));
  }

  // ===================== CONTACT FORM =====================
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Simple feedback
    if (currentLang === 'de') {
      submitBtn.innerHTML = '<i class="ph ph-check-circle"></i> Nachricht gesendet!';
    } else {
      submitBtn.innerHTML = '<i class="ph ph-check-circle"></i> Message sent!';
    }
    submitBtn.style.background = 'var(--c-green)';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
      submitBtn.disabled = false;
      contactForm.reset();
    }, 3000);
  });

  // ===================== SMOOTH SCROLL FOR CTA =====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offsetTop = target.offsetTop - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
});
