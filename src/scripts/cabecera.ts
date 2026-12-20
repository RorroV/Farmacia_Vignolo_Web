const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const hueco = document.querySelector<HTMLElement>('[data-cabecera-hueco]');
const oscuros = document.querySelectorAll<HTMLElement>('.historia-d, .footer-d');

if (cabecera && hueco) {
  let compacta = false;
  let altoReposo = 0;

  const debeCompactar = () => window.scrollY > 56;

  const sobreOscuro = () => {
    const caja = cabecera.getBoundingClientRect();
    const sonda = document.elementFromPoint(Math.round(window.innerWidth / 2), Math.min(Math.round(caja.bottom + 6), window.innerHeight - 1));
    if (sonda?.closest('.historia-d, .footer-d')) return true;
    const borde = caja.bottom;
    return [...oscuros].some((bloque) => {
      const rect = bloque.getBoundingClientRect();
      return rect.top < borde && rect.bottom > 8;
    });
  };

  const aplicar = () => {
    const siguiente = debeCompactar();
    cabecera.classList.toggle('is-sobre-oscuro', siguiente && sobreOscuro());

    if (siguiente === compacta) return;

    if (siguiente) {
      altoReposo = Math.max(cabecera.offsetHeight, cabecera.getBoundingClientRect().height);
      hueco.hidden = false;
      hueco.style.height = `${altoReposo}px`;
      cabecera.classList.add('is-compacta');
      compacta = true;
      return;
    }

    cabecera.classList.remove('is-compacta');
    hueco.hidden = true;
    hueco.style.height = '0px';
    compacta = false;
  };

  let pendiente = 0;
  const pedirAplicar = () => {
    if (pendiente) return;
    pendiente = window.requestAnimationFrame(() => {
      pendiente = 0;
      aplicar();
    });
  };

  aplicar();
  window.addEventListener('scroll', pedirAplicar, { passive: true });
  window.addEventListener('scrollend', aplicar);
  window.addEventListener('resize', () => {
    if (!compacta) altoReposo = cabecera.offsetHeight;
    else hueco.style.height = `${altoReposo}px`;
    aplicar();
  });
}
