import { useEffect } from 'react';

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

export default function CatalogFilters() {
  useEffect(() => {
    const filterBtns = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
    const cards = document.querySelectorAll<HTMLElement>('.preparado-item');
    const searchInput = document.getElementById('searchPreparados') as HTMLInputElement | null;
    const noResultsMsg = document.getElementById('noResultsMsg');
    const estado = document.getElementById('catalogoEstado');

    if (cards.length === 0) return;

    let currentCategory = 'all';
    let searchQuery = '';

    const applyFilters = () => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category') || '';
        const texto = card.getAttribute('data-busqueda') || card.textContent || '';
        const matchCategory = currentCategory === 'all' || cardCategory === currentCategory;
        const matchSearch = coincideBusqueda(texto, searchQuery);

        if (matchCategory && matchSearch) {
          card.classList.remove('is-hidden');
          card.hidden = false;
          visibleCount += 1;
        } else {
          card.classList.add('is-hidden');
          card.hidden = true;
        }
      });

      if (noResultsMsg) {
        const vacio = visibleCount === 0;
        noResultsMsg.classList.toggle('is-hidden', !vacio);
        noResultsMsg.hidden = !vacio;
      }
      if (estado) {
        estado.textContent = visibleCount === 1 ? '1 preparado encontrado' : `${visibleCount} preparados encontrados`;
      }
    };

    const marcarFiltro = (activo: HTMLButtonElement) => {
      filterBtns.forEach((btn) => {
        const seleccionado = btn === activo;
        btn.classList.toggle('active', seleccionado);
        btn.setAttribute('aria-pressed', seleccionado ? 'true' : 'false');
      });
    };

    const onFilterClick = (event: Event) => {
      const btn = event.currentTarget as HTMLButtonElement;
      marcarFiltro(btn);
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilters();
    };

    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
      btn.addEventListener('click', onFilterClick);
    });

    const onSearch = (event: Event) => {
      searchQuery = (event.target as HTMLInputElement).value;
      applyFilters();
    };
    searchInput?.addEventListener('input', onSearch);

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam) {
      const targetBtn = document.querySelector<HTMLButtonElement>(`.filter-btn[data-filter="${CSS.escape(catParam)}"]`);
      if (targetBtn) {
        marcarFiltro(targetBtn);
        currentCategory = catParam;
      }
    }
    const qParam = params.get('q');
    if (qParam && searchInput) {
      searchInput.value = qParam;
      searchQuery = qParam;
    }
    applyFilters();

    return () => {
      filterBtns.forEach((btn) => btn.removeEventListener('click', onFilterClick));
      searchInput?.removeEventListener('input', onSearch);
    };
  }, []);

  return null;
}
