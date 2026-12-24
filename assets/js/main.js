const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('[data-menu-open]');
const drawer = document.getElementById('mobile-drawer');
const menuClose = document.querySelector('[data-menu-close]');

if (header) {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

if (menuToggle && drawer && menuClose) {
  let releaseFocus = null;

  const getFocusable = () =>
    drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');

  const closeDrawer = () => {
    drawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (releaseFocus) {
      releaseFocus();
      releaseFocus = null;
    }
    menuToggle.focus();
  };

  const openDrawer = () => {
    drawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    const focusables = getFocusable();
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    const onKeydown = (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (event.key !== 'Tab' || focusables.length === 0) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    drawer.addEventListener('keydown', onKeydown);
    releaseFocus = () => drawer.removeEventListener('keydown', onKeydown);
    menuClose.focus();
  };

  menuToggle.addEventListener('click', openDrawer);
  menuClose.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!drawer.hidden) closeDrawer();
    });
  });
}
