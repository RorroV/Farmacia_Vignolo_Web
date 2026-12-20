import { urlConsultaPreparado } from '../lib/whatsapp';

type ProductoModal = {
  id: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  activos: string;
  presentacion: string;
  badge: string;
  badgeEstilo: string;
  imagenFichaSrc: string;
};

type DatosModal = {
  whatsappNumero: string;
  productos: ProductoModal[];
};

const modalEl = document.getElementById('modalVerMas');
const datosEl = document.getElementById('datos-modal-preparados');

if (modalEl && datosEl?.textContent) {
  const datos = JSON.parse(datosEl.textContent) as DatosModal;
  const modalTitle = document.getElementById('modalVerMasTitle');
  const modalSubtitle = document.getElementById('modalVerMasSubtitle');
  const modalDesc = document.getElementById('modalVerMasDesc');
  const modalActives = document.getElementById('modalVerMasActives');
  const modalPresentation = document.getElementById('modalVerMasPresentation');
  const modalBadge = document.getElementById('modalVerMasBadge');
  const modalImg = document.getElementById('modalVerMasImg') as HTMLImageElement | null;
  const modalWaBtn = document.getElementById('modalVerMasWaBtn') as HTMLAnchorElement | null;
  const modalSlideCol = document.getElementById('modalSlideCol');
  const porId = new Map(datos.productos.map((producto) => [producto.id, producto]));
  // Las tarjetas que se suman al bajar llegan con sus datos.
  document.addEventListener('catalogo:resto', (event) => {
    for (const producto of (event as CustomEvent<ProductoModal[]>).detail) porId.set(producto.id, producto);
  });

  let isBackTriggered = false;
  let focoPrevio: HTMLElement | null = null;
  const modalCerrar = modalEl.querySelector<HTMLButtonElement>('.modal-cerrar');

  const focusables = () =>
    [...modalEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.hasAttribute('hidden') && el.getClientRects().length > 0);

  const setFondoInerte = (inerte: boolean) => {
    [...document.body.children].forEach((nodo) => {
      if (!(nodo instanceof HTMLElement) || nodo === modalEl || nodo.contains(modalEl)) return;
      if (inerte) nodo.setAttribute('inert', '');
      else nodo.removeAttribute('inert');
    });
  };

  const abrir = () => {
    focoPrevio = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalEl.hidden = false;
    modalEl.classList.add('is-open');
    modalEl.removeAttribute('aria-hidden');
    setFondoInerte(true);
    isBackTriggered = false;
    modalCerrar?.focus();
    try {
      history.pushState({ modalOpen: true }, '');
    } catch {
      /* history puede fallar en contextos restringidos */
    }
  };

  const cerrar = (desdePop: boolean) => {
    modalEl.classList.remove('is-open');
    modalEl.hidden = true;
    modalEl.setAttribute('aria-hidden', 'true');
    setFondoInerte(false);
    focoPrevio?.focus();
    focoPrevio = null;
    if (!desdePop && !isBackTriggered && history.state && history.state.modalOpen) {
      try {
        history.back();
      } catch {
        /* history puede fallar en contextos restringidos */
      }
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const btn = target?.closest('.btn-ver-mas');
    if (btn) {
      event.preventDefault();
      const id = btn.getAttribute('data-id');
      const product = id ? porId.get(id) : undefined;
      if (!product) return;

      if (modalTitle) modalTitle.textContent = product.titulo;
      if (modalSubtitle) modalSubtitle.textContent = product.subtitulo || '';
      if (modalDesc) modalDesc.textContent = product.descripcion || 'Consulte por indicaciones específicas y posología personalizada con nuestro equipo farmacéutico.';
      if (modalActives) modalActives.textContent = product.activos || 'Fórmula magistral de laboratorio';
      if (modalPresentation) modalPresentation.textContent = product.presentacion || 'Frasco / Envase oficial';
      if (modalBadge) modalBadge.textContent = product.badge || 'Catálogo';
      if (modalImg && product.imagenFichaSrc) {
        modalImg.src = product.imagenFichaSrc;
        modalImg.alt = product.titulo;
        if (modalSlideCol) modalSlideCol.style.display = '';
      }
      if (modalWaBtn) {
        modalWaBtn.href = urlConsultaPreparado(datos.whatsappNumero, product.titulo, product.badge || 'Catálogo');
        modalWaBtn.target = '_blank';
        modalWaBtn.rel = 'noopener noreferrer';
      }
      abrir();
      return;
    }

    if (target?.closest('[data-cerrar-modal]') || target === modalEl) {
      cerrar(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!modalEl.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      cerrar(false);
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusables();
    if (items.length === 0) return;
    const primero = items[0];
    const ultimo = items[items.length - 1];
    const activo = document.activeElement;
    if (!modalEl.contains(activo)) {
      event.preventDefault();
      primero.focus();
      return;
    }
    if (event.shiftKey && activo === primero) {
      event.preventDefault();
      ultimo.focus();
    } else if (!event.shiftKey && activo === ultimo) {
      event.preventDefault();
      primero.focus();
    }
  });

  window.addEventListener('popstate', () => {
    if (modalEl.classList.contains('is-open')) {
      isBackTriggered = true;
      cerrar(true);
    }
  });
}
