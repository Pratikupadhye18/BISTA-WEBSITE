/* ===========================================================
   BISTA GROUP — MAIN JAVASCRIPT
   =========================================================== */

// Mobile menu toggle
function toggleMobileMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('mobile-open');
}

// Generic toast
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// Contact form submit (used across pages)
function submitContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  const name = form.querySelector('[name="name"]');
  const phone = form.querySelector('[name="phone"]');
  if (name && !name.value.trim()) { alert('Please enter your name.'); return; }
  if (phone && !phone.value.trim()) { alert('Please enter your phone number.'); return; }
  showToast('✅ Message sent! Our team will contact you within 2 business hours.');
  form.reset();
}

// Product / property category filter
function filterByCategory(cat, el, cardSelector) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll(cardSelector).forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Smooth scroll for in-page anchors
document.addEventListener('click', function (e) {
  const target = e.target.closest('a[href^="#"]');
  if (target && target.getAttribute('href').length > 1) {
    const el = document.querySelector(target.getAttribute('href'));
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
});
