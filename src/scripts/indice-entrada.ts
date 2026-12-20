const indice = document.querySelector<HTMLElement>('.entrada-indice');
const enlaces = indice ? [...indice.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')] : [];
const partes = enlaces.flatMap((enlace) => {
  const parte = document.getElementById(enlace.hash.slice(1));
  return parte ? [{ enlace, parte }] : [];
});

if (indice && partes.length > 0) {
  const desplegable = indice.querySelector('details');
  const angosta = window.matchMedia('(max-width: 820px)');
  const ajustar = () => {
    if (desplegable) desplegable.open = !angosta.matches;
  };
  ajustar();
  angosta.addEventListener('change', ajustar);

  const marcar = () => {
    const actual = partes.findLast(({ parte }) => parte.getBoundingClientRect().top < 180) ?? partes[0];
    for (const { enlace } of partes) {
      if (enlace === actual.enlace) enlace.setAttribute('aria-current', 'true');
      else enlace.removeAttribute('aria-current');
    }
  };

  let pendiente = 0;
  window.addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = requestAnimationFrame(() => {
      pendiente = 0;
      marcar();
    });
  }, { passive: true });
  marcar();
}
