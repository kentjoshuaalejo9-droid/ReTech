// ===================== PAGE NAVIGATION =====================
function showPage(id) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');
  // Update nav active state
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active-link', a.dataset.page === id);
  });
  // Close mobile menu
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Trigger fade-ins for new page
  setTimeout(triggerFadeIns, 100);
}

// ===================== MOBILE MENU =====================
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  if (!navbar.contains(e.target) && !hamburger.contains(e.target)) {
    document.getElementById('navLinks').classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ===================== SCROLL EFFECTS =====================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===================== ADD FADE-IN TO CARDS =====================
function addFadeIns() {
  const selectors = [
    '.step-card', '.mission-card', '.value-card', '.team-card',
    '.tip-card', '.item-card', '.center-card', '.recycle-step',
    '.stats-bar .stat', '.section-header', '.cta-content'
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('fade-in');
      el.style.transitionDelay = `${(i % 4) * 0.12}s`;
      observer.observe(el);
    });
  });
}

// ===================== RECYCLING CENTERS FILTER =====================
function filterCenters() {
  const searchVal = document.getElementById('centerSearch').value.toLowerCase();
  const regionVal = document.getElementById('regionFilter').value;
  const cards = document.querySelectorAll('.center-card');

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const region = card.dataset.region || '';
    const matchText = !searchVal || text.includes(searchVal);
    const matchRegion = !regionVal || region === regionVal;
    card.style.display = (matchText && matchRegion) ? '' : 'none';
  });
}

// ===================== CONTACT FORM =====================
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const successEl = document.getElementById('formSuccess');
  const btn = form.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = 'Sending...';

  fetch('backend/contact_handler.php', {
    method: 'POST',
    body: new FormData(form)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      form.style.display = 'none';
      successEl.classList.add('show');
      setTimeout(() => {
        form.reset();
        form.style.display = 'flex';
        successEl.classList.remove('show');
      }, 4000);
    } else {
      alert(data.message);
    }
  })
  .catch(() => alert('Something went wrong. Please try again.'))
  .finally(() => {
    btn.disabled = false;
    btn.textContent = 'Send Message';
  });
}

// ===================== NEWSLETTER FORM =====================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-primary') && e.target.closest('.newsletter-form')) {
    const btn   = e.target;
    const input = btn.previousElementSibling;
    if (!input || !input.value.trim()) return;

    const email = input.value.trim();
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Subscribing...';

    const formData = new FormData();
    formData.append('email', email);

    fetch('backend/newsletter_handler.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        btn.textContent = 'Subscribed!';
        btn.style.background = 'var(--green-accent)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      } else {
        alert(data.message);
        btn.textContent = originalText;
        btn.disabled = false;
      }
    })
    .catch(() => {
      alert('Subscription failed. Please try again.');
      btn.textContent = originalText;
      btn.disabled = false;
    });
  }
});

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  addFadeIns();
});

