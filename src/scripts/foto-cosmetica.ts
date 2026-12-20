const foto = document.querySelector('[data-foto-cosmetica]');
const seccion = document.querySelector('#preparados');

type Conexion = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (tipo: string, listener: () => void) => void;
};

function conexionActual(): Conexion | undefined {
  return (navigator as Navigator & { connection?: Conexion }).connection;
}

function conexionBuena() {
  const conexion = conexionActual();
  if (conexion?.saveData) return false;
  if (conexion?.effectiveType && conexion.effectiveType !== '4g') return false;
  return true;
}

function cargarCompleta() {
  if (!(foto instanceof HTMLImageElement) || foto.dataset.calidad === 'completa') return;
  if (!conexionBuena()) return;
  const src = foto.dataset.nitidaSrc;
  if (!src) return;
  foto.dataset.calidad = 'completa';
  foto.removeAttribute('srcset');
  foto.src = src;
}

function seccionCerca() {
  if (!seccion) return false;
  const caja = seccion.getBoundingClientRect();
  return caja.top < window.innerHeight + 240 && caja.bottom > -240;
}

if (foto && seccion) {
  const observador = new IntersectionObserver((entradas) => {
    if (!entradas.some((entrada) => entrada.isIntersecting)) return;
    cargarCompleta();
    observador.disconnect();
  }, { rootMargin: '240px 0px' });
  observador.observe(seccion);
  conexionActual()?.addEventListener?.('change', () => {
    if (seccionCerca()) cargarCompleta();
  });
}
