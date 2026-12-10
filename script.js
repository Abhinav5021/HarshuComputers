// ==========================================================================
// HARSHU COMPUTERS (YEOLA) — DYNAMIC LANDING PAGE INTERACTIVITY
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Set current copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Live Store Open/Closed Indicator (IST: 9:00 AM - 9:00 PM)
  const statusPill = document.getElementById('storeStatusPill');
  if (statusPill) {
    const now = new Date();
    const istHour = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getHours();
    if (istHour >= 9 && istHour < 21) {
      statusPill.textContent = '● Open Now in Yeola (Till 9:00 PM)';
      statusPill.classList.remove('closed');
    } else {
      statusPill.textContent = '● Store Closed (Opens 9:00 AM)';
      statusPill.classList.add('closed');
    }
  }

  // 3. Sticky Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });
  }

  // 4. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 5. Smooth Scroll Reveal for Sections & Cards
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, Math.min(idx * 60, 240));
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // 6. Subtle Pointer Tilt on Hero Card (Desktop)
  const tiltCard = document.getElementById('tiltCard');
  if (tiltCard && window.matchMedia('(pointer: fine)').matches) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = '';
    });
  }

  // 7. Enquiry / Quote Modal Controls
  const modal = document.getElementById('enquiryModal');
  const openBtn = document.getElementById('openEnquiryBtn');
  const closeBtn = document.getElementById('closeModalBtn');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // 8. Forward Enquiry Form Directly to Harshu Computers WhatsApp
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const service = document.getElementById('serviceType').value;
      const notes = document.getElementById('custNotes').value.trim();

      const message =
        `Hello Harshu Computers (Yeola),%0A` +
        `*Website Enquiry (harshucomputers.co.in)*%0A` +
        `• *Name:* ${encodeURIComponent(name)}%0A` +
        `• *Mobile:* ${encodeURIComponent(phone)}%0A` +
        `• *Requirement:* ${encodeURIComponent(service)}%0A` +
        (notes ? `• *Details:* ${encodeURIComponent(notes)}` : '');

      window.open(`https://wa.me/919322003958?text=${message}`, '_blank', 'noopener');
      closeModal();
      enquiryForm.reset();
    });
  }
});

function openModalWithService(serviceName) {
  const modal = document.getElementById('enquiryModal');
  const select = document.getElementById('serviceType');
  if (select) select.value = serviceName;
  if (modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function closeModal() {
  const modal = document.getElementById('enquiryModal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }
}