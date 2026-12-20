const piezas = document.querySelectorAll<HTMLElement>('[data-aparecer]');
const media = window.matchMedia('(prefers-reduced-motion: reduce)');

function mostrar(pieza: HTMLElement) {
  pieza.classList.add('is-visible');
}

function mostrarTodas() {
  piezas.forEach(mostrar);
}

function enPantalla(pieza: HTMLElement) {
  if (pieza.getClientRects().length === 0) return false;
  const caja = pieza.getBoundingClientRect();
  return caja.bottom > 0 && caja.top < window.innerHeight * 0.92;
}

function detenerAnimacion() {
  document.documentElement.classList.remove('js-aparecer');
  mostrarTodas();
}

function iniciarAnimacion() {
  if (media.matches || piezas.length === 0) {
    detenerAnimacion();
    return;
  }

  document.documentElement.classList.add('js-aparecer');

  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      const pieza = entrada.target as HTMLElement;
      mostrar(pieza);
      observador.unobserve(pieza);
    }
  }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

  piezas.forEach((pieza) => observador.observe(pieza));

  const revisarVisibles = () => {
    if (media.matches) return;
    piezas.forEach((pieza) => {
      if (pieza.classList.contains('is-visible')) return;
      if (!enPantalla(pieza)) return;
      mostrar(pieza);
      observador.unobserve(pieza);
    });
  };

  window.addEventListener('resize', revisarVisibles);
  window.addEventListener('scroll', revisarVisibles, { passive: true, capture: true });
}

iniciarAnimacion();
media.addEventListener('change', () => {
  if (media.matches) detenerAnimacion();
});
