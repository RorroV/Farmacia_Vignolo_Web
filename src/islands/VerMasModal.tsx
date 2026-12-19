import { useEffect } from 'react';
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

type Props = {
  productos: ProductoModal[];
  whatsappNumero: string;
};

export default function VerMasModal({ productos, whatsappNumero }: Props) {
  useEffect(() => {
    const modalEl = document.getElementById('modalVerMas');
    if (!modalEl) return;

    const modalTitle = document.getElementById('modalVerMasTitle');
    const modalSubtitle = document.getElementById('modalVerMasSubtitle');
    const modalDesc = document.getElementById('modalVerMasDesc');
    const modalActives = document.getElementById('modalVerMasActives');
    const modalPresentation = document.getElementById('modalVerMasPresentation');
    const modalBadge = document.getElementById('modalVerMasBadge');
    const modalImg = document.getElementById('modalVerMasImg') as HTMLImageElement | null;
    const modalWaBtn = document.getElementById('modalVerMasWaBtn') as HTMLAnchorElement | null;
    const modalSlideCol = document.getElementById('modalSlideCol');
    const porId = new Map(productos.map((producto) => [producto.id, producto]));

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

    const onClick = (event: Event) => {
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
        if (modalBadge) {
          modalBadge.textContent = product.badge || 'Catálogo';
        }
        if (modalImg && product.imagenFichaSrc) {
          modalImg.src = product.imagenFichaSrc;
          modalImg.alt = product.titulo;
          if (modalSlideCol) modalSlideCol.style.display = '';
        }
        if (modalWaBtn) {
          modalWaBtn.href = urlConsultaPreparado(whatsappNumero, product.titulo, product.badge || 'Catálogo');
          modalWaBtn.target = '_blank';
          modalWaBtn.rel = 'noopener noreferrer';
        }
        abrir();
        return;
      }

      if (target?.closest('[data-cerrar-modal]') || target === modalEl) {
        cerrar(false);
      }
    };

    const onKey = (event: KeyboardEvent) => {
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
    };

    const onPop = () => {
      if (modalEl.classList.contains('is-open')) {
        isBackTriggered = true;
        cerrar(true);
      }
    };

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('popstate', onPop);

    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onPop);
    };
  }, [productos, whatsappNumero]);

  return null;
}
