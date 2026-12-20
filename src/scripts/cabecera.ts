const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const hueco = document.querySelector<HTMLElement>('[data-cabecera-hueco]');
const hero = document.querySelector<HTMLElement>('.hero-d');
const oscuros = document.querySelectorAll<HTMLElement>('.historia-d, .footer-d');
const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (cabecera && hueco) {
  let compacta = false;
  let altoReposo = 0;
  let vuelo: HTMLElement | null = null;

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

  const limpiarVuelo = () => {
    vuelo?.remove();
    vuelo = null;
    cabecera.classList.remove('is-logo-viajando');
  };

  const volarLogo = (haciaHeader: boolean) => {
    if (reducir) return;
    const origen = document.querySelector<HTMLElement>('.hero-logo');
    const destino = cabecera.querySelector<HTMLElement>('.nav-logo-claro')?.offsetParent
      ? cabecera.querySelector<HTMLElement>('.nav-logo-claro')
      : cabecera.querySelector<HTMLElement>('.nav-logo-color');
    if (!origen || !destino) return;

    const desde = (haciaHeader ? origen : destino).getBoundingClientRect();
    const hacia = (haciaHeader ? destino : origen).getBoundingClientRect();
    if (desde.width < 8 || hacia.width < 8) return;
    const logoHero = origen.getBoundingClientRect();
    if (logoHero.bottom < 0 || logoHero.top > window.innerHeight) return;

    limpiarVuelo();
    const fantasma = origen.cloneNode(true) as HTMLElement;
    fantasma.classList.add('logo-vuelo');
    fantasma.setAttribute('aria-hidden', 'true');
    Object.assign(fantasma.style, {
      position: 'fixed',
      left: `${desde.left}px`,
      top: `${desde.top}px`,
      width: `${desde.width}px`,
      height: `${desde.height}px`,
      zIndex: '70',
      pointerEvents: 'none',
      margin: '0',
      transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s ease',
    });
    document.body.appendChild(fantasma);
    vuelo = fantasma;
    if (haciaHeader) cabecera.classList.add('is-logo-viajando');

    const dx = hacia.left - desde.left;
    const dy = hacia.top - desde.top;
    const escala = hacia.width / desde.width;
    requestAnimationFrame(() => {
      fantasma.style.transform = `translate(${dx}px, ${dy}px) scale(${escala})`;
      fantasma.style.opacity = haciaHeader ? '0.2' : '1';
    });

    const cerrar = () => limpiarVuelo();
    fantasma.addEventListener('transitionend', cerrar, { once: true });
    window.setTimeout(cerrar, 860);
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
      volarLogo(true);
      return;
    }

    limpiarVuelo();
    cabecera.classList.remove('is-compacta', 'is-logo-viajando');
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
