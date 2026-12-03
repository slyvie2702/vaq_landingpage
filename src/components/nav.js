export function initNav() {
  const btnMenu = document.getElementById('mobile-btn-menu');
  const btnContact = document.getElementById('mobile-btn-contact');
  const headerBottom = document.getElementById('header-bottom');
  const contactDrop = document.getElementById('mobile-contact-dropdown');
  const header = document.querySelector('.site-header');

  function closeMenu() {
    if (headerBottom) headerBottom.classList.remove('active');
    if (btnMenu) btnMenu.setAttribute('aria-expanded', 'false');
  }

  function closeContact() {
    if (contactDrop) {
      contactDrop.classList.remove('active');
      contactDrop.setAttribute('hidden', '');
    }
    if (btnContact) btnContact.setAttribute('aria-expanded', 'false');
  }

  if (btnMenu && headerBottom) {
    btnMenu.addEventListener('click', () => {
      const opening = !headerBottom.classList.contains('active');
      closeContact();
      headerBottom.classList.toggle('active', opening);
      btnMenu.setAttribute('aria-expanded', String(opening));
    });
  }

  if (btnContact && contactDrop) {
    btnContact.addEventListener('click', () => {
      const opening = !contactDrop.classList.contains('active');
      closeMenu();
      contactDrop.classList.toggle('active', opening);
      if (opening) {
        contactDrop.removeAttribute('hidden');
      } else {
        contactDrop.setAttribute('hidden', '');
      }
      btnContact.setAttribute('aria-expanded', String(opening));
    });
  }

  // Mobile submenu accordion inside menu drawer
  document.querySelectorAll('.mobile-submenu-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const targetId = toggle.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('open', !expanded);
    });
  });

  // Escape closes drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeContact();
    }
  });

  // Outside click closes drawers
  document.addEventListener('click', (e) => {
    if (header && !header.contains(e.target)) {
      closeMenu();
      closeContact();
    }
  });
}
