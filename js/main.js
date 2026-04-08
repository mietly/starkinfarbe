/* ============================================================
   STARK IN FARBE — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Mobile Navigation Toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMain = document.querySelector('.nav-main');

  if (navToggle && navMain) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMain.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      // Update icon
      const icon = navToggle.querySelector('svg use');
      if (icon) {
        icon.setAttribute('href', isOpen ? '#icon-close' : '#icon-menu');
      }
    });

    // Close nav when clicking a link (mobile)
    navMain.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 900) {
          navMain.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // --- Header scroll effect ---
  const header = document.querySelector('.site-header');
  if (header) {
    function onScroll() {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // --- Contact form handling ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const required = contactForm.querySelectorAll('[required]');
      let valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      const consent = contactForm.querySelector('#consent');
      if (consent && !consent.checked) {
        valid = false;
        consent.parentElement.style.color = '#c0392b';
      }

      if (valid) {
        // In production, this would submit to a server endpoint
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Wird gesendet...';
        submitBtn.disabled = true;

        // Simulate send (replace with actual form submission)
        setTimeout(function () {
          submitBtn.textContent = 'Nachricht gesendet!';
          submitBtn.style.backgroundColor = '#2e7d4f';
          contactForm.reset();

          setTimeout(function () {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 1000);
      }
    });
  }

  // --- Active navigation state ---
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-main a').forEach(function (link) {
    const linkPath = link.getAttribute('href').replace(/\/$/, '').replace(/\.html$/, '') || '/';
    const currentClean = currentPath.replace(/\.html$/, '');
    if (linkPath === currentClean ||
        (currentClean.includes(linkPath) && linkPath !== '/' && linkPath !== '/index')) {
      link.classList.add('active');
    }
  });

});
