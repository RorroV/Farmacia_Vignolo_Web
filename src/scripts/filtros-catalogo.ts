import { TANDA } from '../lib/catalogo-tanda';

const STOPWORDS = new Set(['de', 'la', 'el', 'los', 'las', 'un', 'una', 'y', 'en', 'del', 'al', 'para', 'con', 'por']);

function normalizar(valor: string) {
  return valor.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

function coincideBusqueda(texto: string, consulta: string) {
  const haystack = normalizar(texto);
  const termino = normalizar(consulta.trim());
  if (!termino) return true;
  const tokens = termino.split(/[^a-z0-9]+/).filter((token) => token && !STOPWORDS.has(token));
  if (tokens.length === 0) return haystack.includes(termino);
  return tokens.every((token) => haystack.includes(token));
}

const filterBtns = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
const searchInput = document.getElementById('searchPreparados') as HTMLInputElement | null;
const noResultsMsg = document.getElementById('noResultsMsg');
const estado = document.getElementById('catalogoEstado');
const barra = document.querySelector<HTMLElement>('.catalogo-barra');
const grilla = document.getElementById('preparadosGrid');
const botonMas = document.getElementById('catalogoMas');

const CLAVE_VISTA = 'catalogo-vista';
type Vista = { categoria: string; busqueda: string; visibles: number; y: number };

if (grilla && botonMas) {
  const tarjetas = [...grilla.querySelectorAll<HTMLElement>('.preparado-item')];
  const total = Number(grilla.dataset.total);
  let currentCategory = 'all';
  let searchQuery = '';
  let visibles = TANDA;
  let carga: Promise<void> | null = null;
  let fallo = false;

  const completo = () => tarjetas.length >= total;
  const hayFiltro = () => currentCategory !== 'all' || searchQuery.trim() !== '';

  // Trae una sola vez las tarjetas que no vinieron con la página.
  const cargarResto = () => {
    if (completo()) return Promise.resolve();
    carga ??= fetch('/preparados/resto/')
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(String(respuesta.status));
        return respuesta.text();
      })
      .then((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const datos = JSON.parse(doc.getElementById('datos-modal-resto')?.textContent ?? '[]');
        tarjetas.push(...doc.querySelectorAll<HTMLElement>('.preparado-item'));
        document.dispatchEvent(new CustomEvent('catalogo:resto', { detail: datos }));
        fallo = false;
      })
      .catch(() => {
        carga = null;
        fallo = true;
      });
    return carga;
  };

  const coincidencias = () =>
    tarjetas.filter((tarjeta) =>
      (currentCategory === 'all' || tarjeta.dataset.category === currentCategory)
      && coincideBusqueda(tarjeta.dataset.busqueda ?? '', searchQuery));

  const observador = new IntersectionObserver((entradas) => {
    if (entradas.some((entrada) => entrada.isIntersecting) && !fallo) void mostrarMas();
  }, { rootMargin: '600px 0px' });

  const pintar = (desdeCero: boolean) => {
    const lista = coincidencias();
    const aMostrar = lista.slice(0, visibles);
    if (desdeCero) grilla.replaceChildren(...aMostrar);
    else grilla.append(...aMostrar.slice(grilla.children.length));

    // Con un filtro activo, la cantidad recién se sabe cuando están todas las tarjetas.
    const seSabe = completo() || !hayFiltro();
    const cantidad = completo() ? lista.length : total;
    if (estado) {
      if (!seSabe) estado.textContent = fallo ? 'Sin conexión' : 'Buscando…';
      else estado.textContent = cantidad === 1 ? '1 preparado' : `${cantidad} preparados`;
    }
    if (noResultsMsg) {
      const vacio = completo() && lista.length === 0;
      noResultsMsg.classList.toggle('is-hidden', !vacio);
      noResultsMsg.hidden = !vacio;
    }
    botonMas.hidden = completo() && aMostrar.length === lista.length;
    botonMas.textContent = fallo ? 'No se pudo cargar. Reintentar' : 'Ver más preparados';
    // Volver a observar avisa otra vez si el botón sigue cerca después de sumar tarjetas.
    observador.unobserve(botonMas);
    if (!botonMas.hidden) observador.observe(botonMas);
  };

  const mostrarMas = async () => {
    const pedidas = grilla.children.length + TANDA;
    if (!completo()) await cargarResto();
    if (!fallo) visibles = Math.max(visibles, pedidas);
    pintar(false);
  };

  const applyFilters = async () => {
    visibles = TANDA;
    if (!completo() && hayFiltro()) {
      pintar(true);
      await cargarResto();
    }
    pintar(true);
  };

  // Con la barra fija, un filtro o una búsqueda se aplican lejos del comienzo del listado.
  const volverAlInicio = () => {
    if (!barra) return;
    if (grilla.getBoundingClientRect().top < barra.getBoundingClientRect().bottom) grilla.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  const marcarFiltro = (activo: HTMLButtonElement) => {
    filterBtns.forEach((btn) => {
      const seleccionado = btn === activo;
      btn.classList.toggle('active', seleccionado);
      btn.setAttribute('aria-pressed', seleccionado ? 'true' : 'false');
      if (seleccionado && btn.parentElement) btn.parentElement.scrollLeft = btn.offsetLeft - 24;
    });
  };

  const elegirCategoria = (categoria: string) => {
    const boton = [...filterBtns].find((btn) => btn.dataset.filter === categoria);
    if (!boton) return;
    marcarFiltro(boton);
    currentCategory = categoria;
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      elegirCategoria(btn.dataset.filter ?? 'all');
      void applyFilters();
      volverAlInicio();
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    void applyFilters();
    volverAlInicio();
  });

  // Al tocar la barra se adelanta el pedido, para que el filtro responda enseguida.
  const adelantar = () => void cargarResto().then(() => {
    if (fallo) pintar(false);
  });
  barra?.addEventListener('pointerenter', adelantar, { once: true });
  barra?.addEventListener('focusin', adelantar, { once: true });

  botonMas.addEventListener('click', () => {
    fallo = false;
    void mostrarMas();
  });

  const params = new URLSearchParams(window.location.search);
  elegirCategoria(params.get('cat') ?? 'all');
  searchQuery = params.get('q') ?? '';

  // Al volver desde una ficha, el listado queda como estaba.
  window.addEventListener('pagehide', () => {
    const vista: Vista = { categoria: currentCategory, busqueda: searchQuery, visibles: grilla.children.length, y: window.scrollY };
    try {
      sessionStorage.setItem(CLAVE_VISTA, JSON.stringify(vista));
    } catch {
      /* sin almacenamiento, se vuelve al comienzo */
    }
  });

  const leerVista = (): Vista | null => {
    const [navegacion] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (navegacion?.type !== 'back_forward') return null;
    try {
      return JSON.parse(sessionStorage.getItem(CLAVE_VISTA) ?? 'null') as Vista | null;
    } catch {
      return null;
    }
  };

  const vista = leerVista();
  if (vista) {
    elegirCategoria(vista.categoria);
    searchQuery = vista.busqueda;
  }
  if (searchInput) searchInput.value = searchQuery;

  void applyFilters().then(async () => {
    if (!vista) return;
    if (vista.visibles > TANDA) {
      await cargarResto();
      visibles = vista.visibles;
      pintar(false);
    }
    window.scrollTo({ top: vista.y, behavior: 'instant' });
  });
}
