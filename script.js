// Mobile navigation
const menuButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#navigation');
if (menuButton && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
}

// Filter academic projects by relevant subject.
const filters = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach(card => {
    card.hidden = selected !== 'all' && !card.dataset.categories.split(' ').includes(selected);
  });
}));

// Copy professional email; mailto is also available without JavaScript.
const sendEmailLink = document.querySelector('.contact-actions a[href^="mailto:"]');
if (sendEmailLink) {
  sendEmailLink.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=sn.bashir.work%40gmail.com';
  sendEmailLink.target = '_blank';
  sendEmailLink.rel = 'noopener noreferrer';
}

const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const email = 'sn.bashir.work@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyButton.textContent = 'Email copied!';
      copyStatus.textContent = 'Email address copied to clipboard.';
      window.setTimeout(() => {
        copyButton.textContent = 'Copy email address';
        copyStatus.textContent = '';
      }, 2500);
    } catch {
      copyButton.textContent = email;
      copyStatus.textContent = 'Copy this email address manually.';
    }
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// The navigation becomes a floating glass capsule on scroll.
const header = document.querySelector('.header');
const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();
