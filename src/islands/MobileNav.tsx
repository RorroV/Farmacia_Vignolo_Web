import { useEffect } from 'react';

export default function MobileNav() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('.nav-sitio');
    const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
    if (!nav || !toggle) return;

    const setOpen = (open: boolean) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    const onToggle = () => setOpen(!nav.classList.contains('is-open'));
    const onClick = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a')) setOpen(false);
    };

    toggle.addEventListener('click', onToggle);
    nav.addEventListener('click', onClick);
    return () => {
      toggle.removeEventListener('click', onToggle);
      nav.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
