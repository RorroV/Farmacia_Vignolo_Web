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

    if (cards.length === 0) return;

    let currentCategory = 'all';
    let searchQuery = '';

    const applyFilters = () => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category') || '';
        const matchCategory = currentCategory === 'all' || cardCategory === currentCategory;
        const matchSearch = coincideBusqueda(card.textContent || '', searchQuery);

        if (matchCategory && matchSearch) {
          card.classList.remove('is-hidden');
          visibleCount += 1;
        } else {
          card.classList.add('is-hidden');
        }
      });

      if (noResultsMsg) {
        noResultsMsg.classList.toggle('is-hidden', visibleCount !== 0);
      }
    };

    const onFilterClick = (event: Event) => {
      const btn = event.currentTarget as HTMLButtonElement;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilters();
    };

    filterBtns.forEach((btn) => btn.addEventListener('click', onFilterClick));

    const onSearch = (event: Event) => {
      searchQuery = (event.target as HTMLInputElement).value;
      applyFilters();
    };
    searchInput?.addEventListener('input', onSearch);

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam) {
      const targetBtn = document.querySelector<HTMLButtonElement>(`.filter-btn[data-filter="${CSS.escape(catParam)}"]`);
      targetBtn?.click();
    }
    const qParam = params.get('q');
    if (qParam && searchInput) {
      searchInput.value = qParam;
      searchQuery = qParam;
      applyFilters();
    }

    return () => {
      filterBtns.forEach((btn) => btn.removeEventListener('click', onFilterClick));
      searchInput?.removeEventListener('input', onSearch);
    };
  }, []);

  return null;
}
