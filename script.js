// script.js — simple interactions for the portfolio

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('main-nav');
navToggle?.addEventListener('click', () => {
  if (!mainNav) return;
  const visible = mainNav.style.display === 'flex';
  mainNav.style.display = visible ? 'none' : 'flex';
});

// Close mobile nav when a link is clicked (improves UX)
mainNav?.addEventListener('click', (e) => {
  const target = e.target;
  if (target && target.tagName === 'A' && window.innerWidth <= 900) {
    mainNav.style.display = 'none';
  }
});

// Contact form handler: builds a mailto link to open user's email client
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const message = document.getElementById('message')?.value.trim();

  // Simple client-side validation
  if (!name || !email || !message) {
    alert('Please fill all fields before sending.');
    return;
  }

  // Construct mailto — keep content URL-encoded
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const mailto = `mailto:anandabhinav171@gmail.com?subject=${subject}&body=${body}`;

  // Open mail client
  window.location.href = mailto;
});

// Optional: smooth scroll offset fix for sticky header anchors
// When an in-page link is clicked, scroll a little extra to account for sticky header.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const el = document.querySelector(href);
    if (!el) return;
    // Prevent default then smooth scroll taking header into account
    e.preventDefault();
    const headerOffset = 72; // approximate header height
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  });
});
