const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(opened));
  menuBtn.innerHTML = opened ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

// Animate content when it enters the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

// Front-end contact form: open an email draft in the visitor's email application.
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const recipientEmail = 'hello@example.com'; // Replace with your own email address.

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const interest = data.get('interest');
  const message = data.get('message').trim();

  const subject = encodeURIComponent(`${interest} — enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
  formNote.textContent = 'Opening your email application…';
  window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();
