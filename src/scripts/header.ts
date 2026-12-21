/**
 * Header behaviour: desktop dropdowns + phone menu.
 * Bundled once by Astro from <Header>.
 */

function initDropdowns(header: HTMLElement) {
  const items = Array.from(header.querySelectorAll<HTMLElement>('[data-dropdown]'));

  const close = (item: HTMLElement, focusToggle = false) => {
    const btn = item.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');
    if (!btn) return;
    btn.setAttribute('aria-expanded', 'false');
    if (focusToggle) {
      btn.focus();
      // While the pointer is still over the item, keep the :hover menu shut
      // until it leaves, so Escape visibly closes it.
      item.setAttribute('data-hover-suppressed', '');
    }
  };
  const open = (item: HTMLElement) => {
    items.forEach((other) => other !== item && close(other));
    item.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'true');
  };
  const isOpen = (item: HTMLElement) =>
    item.querySelector('[data-dropdown-toggle]')?.getAttribute('aria-expanded') === 'true';

  items.forEach((item) => {
    const btn = item.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');
    const links = () => Array.from(item.querySelectorAll<HTMLAnchorElement>('.dropdown a'));
    if (!btn) return;

    btn.addEventListener('click', () => (isOpen(item) ? close(item) : open(item)));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open(item);
        links()[0]?.focus();
      }
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (isOpen(item) || item.matches(':hover'))) {
        e.preventDefault();
        close(item, true);
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target instanceof HTMLAnchorElement) {
        e.preventDefault();
        const list = links();
        const i = list.indexOf(e.target);
        const next = e.key === 'ArrowDown' ? list[(i + 1) % list.length] : list[(i - 1 + list.length) % list.length];
        next?.focus();
      }
    });
    item.addEventListener('focusout', (e) => {
      const to = e.relatedTarget as Node | null;
      if (!to || !item.contains(to)) close(item);
    });
    item.addEventListener('mouseleave', () => {
      item.removeAttribute('data-hover-suppressed');
      // A menu opened by click closes when the pointer leaves (like Framer's hover menu).
      if (isOpen(item) && !item.contains(document.activeElement)) close(item);
    });
  });

  document.addEventListener('click', (e) => {
    items.forEach((item) => {
      if (!item.contains(e.target as Node)) close(item);
    });
  });
}

function initMobileMenu(header: HTMLElement) {
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = header.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const focusables = () =>
    [toggle, ...Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))].filter(
      (el) => el.offsetParent !== null || el === toggle,
    );

  const setOpen = (open: boolean, returnFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '');
    menu.hidden = !open;
    document.documentElement.classList.toggle('menu-open', open);
    if (!open && returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  document.addEventListener('keydown', (e) => {
    if (menu.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false, true);
    } else if (e.key === 'Tab') {
      // keep focus inside the toggle + menu while open
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Close after choosing a link (same-page anchors) and when growing past phone width.
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

document.querySelectorAll<HTMLElement>('[data-site-header]').forEach((header) => {
  initDropdowns(header);
  initMobileMenu(header);
});
