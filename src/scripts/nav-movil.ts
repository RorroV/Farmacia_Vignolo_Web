const nav = document.querySelector<HTMLElement>('.nav-sitio');
const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const panel = document.getElementById('navPanel');

if (nav && toggle) {
  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (panel) panel.hidden = window.matchMedia('(max-width: 820px)').matches && !open;
  };

  const onToggle = () => {
    const abrir = !nav.classList.contains('is-open');
    setOpen(abrir);
    if (abrir) panel?.querySelector<HTMLElement>('a')?.focus();
  };

  setOpen(false);
  toggle.addEventListener('click', onToggle);
  nav.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 820px)').matches) {
      setOpen(false);
      if (panel) panel.hidden = false;
    } else if (panel) {
      panel.hidden = !nav.classList.contains('is-open');
    }
  });
}
