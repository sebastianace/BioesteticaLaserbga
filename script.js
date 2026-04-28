/* ══════════════════════════════════════
   BIOESTÉTICA LASER BGA — script.js
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAV — scroll effect ── */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });


  /* ── 2. HAMBURGER — mobile menu ── */
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');
  let menuOpen     = false;

  function openMenu() {
    menuOpen = true;
    hamburger.classList.add('active');
    navLinks.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenuFn() {
    menuOpen = false;
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Expose to inline onclick
  window.closeMenu = closeMenuFn;

  hamburger.addEventListener('click', () => {
    menuOpen ? closeMenuFn() : openMenu();
  });

  // Close on backdrop click
  document.addEventListener('click', (e) => {
    if (menuOpen && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenuFn();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) closeMenuFn();
  });


  /* ── 3. FAQ — accordion ── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });


  /* ── 4. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback for old browsers
    revealEls.forEach(el => el.classList.add('visible'));
  }


  /* ── 5. SMOOTH scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ── 6. ACTIVE nav link highlight on scroll ── */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
