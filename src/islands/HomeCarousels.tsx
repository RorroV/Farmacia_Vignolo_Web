import { useEffect } from 'react';

export default function HomeCarousels() {
  useEffect(() => {
    const storiesWrapper = document.getElementById('storiesScrollWrapper');
    const storiesPrev = document.getElementById('storiesPrevBtn');
    const storiesNext = document.getElementById('storiesNextBtn');

    const updateStoryArrows = () => {
      if (!storiesWrapper || !storiesPrev || !storiesNext) return;
      const canScroll = storiesWrapper.scrollWidth > storiesWrapper.clientWidth + 5;
      if (!canScroll) {
        storiesPrev.style.display = 'none';
        storiesNext.style.display = 'none';
        return;
      }
      storiesPrev.style.display = storiesWrapper.scrollLeft > 10 ? 'inline-flex' : 'none';
      const maxScroll = storiesWrapper.scrollWidth - storiesWrapper.clientWidth - 10;
      storiesNext.style.display = storiesWrapper.scrollLeft < maxScroll ? 'inline-flex' : 'none';
    };

    const onStoriesPrev = () => storiesWrapper?.scrollBy({ left: -260, behavior: 'smooth' });
    const onStoriesNext = () => storiesWrapper?.scrollBy({ left: 260, behavior: 'smooth' });

    if (storiesWrapper && storiesPrev && storiesNext) {
      storiesPrev.addEventListener('click', onStoriesPrev);
      storiesNext.addEventListener('click', onStoriesNext);
      storiesWrapper.addEventListener('scroll', updateStoryArrows, { passive: true });
      window.addEventListener('resize', updateStoryArrows);
      window.setTimeout(updateStoryArrows, 150);
    }

    const catalogWrapper = document.getElementById('catalogoGrid');
    const catalogPrev = document.getElementById('catalogPrevBtn');
    const catalogNext = document.getElementById('catalogNextBtn');

    const updateCatalogArrows = () => {
      if (!catalogWrapper || !catalogPrev || !catalogNext) return;
      const canScroll = catalogWrapper.scrollWidth > catalogWrapper.clientWidth + 5;
      if (!canScroll) {
        catalogPrev.style.display = 'none';
        catalogNext.style.display = 'none';
        return;
      }
      catalogPrev.style.display = catalogWrapper.scrollLeft > 10 ? 'inline-flex' : 'none';
      const maxScroll = catalogWrapper.scrollWidth - catalogWrapper.clientWidth - 10;
      catalogNext.style.display = catalogWrapper.scrollLeft < maxScroll ? 'inline-flex' : 'none';
    };

    const onCatalogPrev = () => catalogWrapper?.scrollBy({ left: -340, behavior: 'smooth' });
    const onCatalogNext = () => catalogWrapper?.scrollBy({ left: 340, behavior: 'smooth' });

    if (catalogWrapper && catalogPrev && catalogNext) {
      catalogPrev.addEventListener('click', onCatalogPrev);
      catalogNext.addEventListener('click', onCatalogNext);
      catalogWrapper.addEventListener('scroll', updateCatalogArrows, { passive: true });
      window.addEventListener('resize', updateCatalogArrows);
      window.setTimeout(updateCatalogArrows, 200);
    }

    return () => {
      storiesPrev?.removeEventListener('click', onStoriesPrev);
      storiesNext?.removeEventListener('click', onStoriesNext);
      storiesWrapper?.removeEventListener('scroll', updateStoryArrows);
      window.removeEventListener('resize', updateStoryArrows);
      catalogPrev?.removeEventListener('click', onCatalogPrev);
      catalogNext?.removeEventListener('click', onCatalogNext);
      catalogWrapper?.removeEventListener('scroll', updateCatalogArrows);
      window.removeEventListener('resize', updateCatalogArrows);
    };
  }, []);

  return null;
}
