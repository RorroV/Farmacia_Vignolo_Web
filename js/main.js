/**
 * Farmacia Vignolo - JavaScript Principal (Landing Page)
 * Conexión de bubbles con catálogo dinámico, carruseles, Instagram real y WhatsApp directo
 */

// Indicador de JavaScript activo para Progressive Enhancement
document.documentElement.classList.add('js-ready');

document.addEventListener('DOMContentLoaded', () => {
  initBubbleCategoryLinks();
  initCatalogFilters();
  initRealInstagramFeed();
  initCarousels();
  initConsultarBotones();
  initVideoPlayer();
  initVerMasModal();
  initMetricCounters();
  initScrollReveal();
});

/**
 * 1. Conexión de Story Bubbles al Catálogo y Filtrado Directo
 */
function initBubbleCategoryLinks() {
  const bubbles = document.querySelectorAll('.story-bubble');
  const catalogoSection = document.getElementById('catalogo');

  bubbles.forEach(bubble => {
    bubble.addEventListener('click', (e) => {
      const targetCategory = bubble.getAttribute('data-category-target');
      
      // Si la sección catálogo está en la página actual, hacer scroll y filtrar
      if (catalogoSection) {
        e.preventDefault();
        
        // Scroll suave con compensación por la barra superior fija (40px)
        const yOffset = -55;
        const y = catalogoSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });

        if (targetCategory) {
          const filterBtn = document.querySelector(`.filter-btn[data-filter="${targetCategory}"]`);
          if (filterBtn) {
            setTimeout(() => {
              filterBtn.click();
            }, 180);
          }
        }
      }
    });
  });
}

/**
 * 2. Filtros & Buscador en Vivo del Catálogo de Preparados
 * Soporta index.html (.catalog-item-card-wrap) y Preparados.html (.preparado-item)
 */
function initCatalogFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.catalog-item-card-wrap, .preparado-item');
  const catalogoGrid = document.getElementById('catalogoGrid');
  const searchInput = document.getElementById('searchPreparados');
  const noResultsMsg = document.getElementById('noResultsMsg');

  if (cards.length === 0) return;

  let currentCategory = 'all';
  let searchQuery = '';

  function applyFilters() {
    let visibleCount = 0;
    const term = searchQuery.trim().toLowerCase();

    cards.forEach(card => {
      const cardCategory = card.getAttribute('data-category') || '';
      const matchCategory = (currentCategory === 'all' || cardCategory === currentCategory);

      let matchSearch = true;
      if (term !== '') {
        const textContent = (card.textContent || '').toLowerCase();
        matchSearch = textContent.includes(term);
      }

      if (matchCategory && matchSearch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Reiniciar posición del carrusel de catálogo al cambiar de filtro
    if (catalogoGrid) {
      catalogoGrid.scrollTo({ left: 0, behavior: 'smooth' });
    }

    if (noResultsMsg) {
      if (visibleCount === 0) {
        noResultsMsg.classList.remove('d-none');
      } else {
        noResultsMsg.classList.add('d-none');
      }
    }
  }

  // Filtro por categoría (botones compactos)
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilters();
    });
  });

  // Buscador en vivo (en Preparados.html)
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  // Chequear parámetro en URL si se accede externamente (ej: ?cat=fitoterapia)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    if (catParam) {
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${catParam}"]`);
      if (targetBtn) {
        targetBtn.click();
      }
    }
  } catch (err) {
    console.debug('URL params not present', err);
  }
}

/**
 * 3. Feed Real y Dinámico de Instagram (@farmaciavignolo)
 * Desacoplado del HTML estático. Carga posts reales del feed con fotos auténticas y deep-links.
 */
const REAL_INSTAGRAM_POSTS = [
  {
    id: 'post-1',
    image: 'img/instagram/post-1-primavera.jpg',
    tag: 'Salud Estacional',
    badgeClass: 'pill-sage-glass',
    title: '¿Por qué algunas personas esperan la primavera y otras le temen?',
    desc: 'Llegó la primavera y con ella las rinitis estacionales y alergias al polen. En nuestro laboratorio formulamos gotas y jarabes naturales personalizados para prevenir y aliviar sin causar somnolencia.',
    note: '<strong>Tomá nota:</strong> Iniciar la prevención antes del pico de polinización fortalece tus defensas mucosas de manera natural.',
    likes: 48,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Vi su publicación de Instagram sobre Alergias y Primavera, quisiera hacerles una consulta.'
  },
  {
    id: 'post-2',
    image: 'img/instagram/post-2-bichitos.jpg',
    tag: 'Herboristería',
    badgeClass: 'pill-terracotta-glass',
    title: 'Para vos seguramente también eran "bichitos"',
    desc: 'El saber botánico transmitido por generaciones. Hierbas medicinales seleccionadas en hoja, flor y corteza para infusiones terapéuticas puras, tinturas madres y mezclas digestivas.',
    note: '<strong>Tomá nota:</strong> Cada planta medicinal posee principios activos únicos. Consultanos por la combinación indicada para tu bienestar digestivo y descanso.',
    likes: 56,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Vi su publicación sobre Herboristería y plantas medicinales, me gustaría consultarles.'
  },
  {
    id: 'post-3',
    image: 'img/instagram/post-3-skincare.jpg',
    tag: 'Dermocosmética',
    badgeClass: 'pill-mustard-glass',
    title: 'Cuidar tu piel no tiene por qué ser complicado',
    desc: 'Rutina facial minimalista: limpieza respetuosa con el manto hidrolipídico, sérum de hidratación profunda y emulsión protectora según tu tipo de piel. Menos pasos, mayor eficacia.',
    note: '<strong>Tomá nota:</strong> Adaptamos el vehículo (gel, crema, loción) según tu biotipo cutáneo y la temporada climática de Santa Fe.',
    likes: 63,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Quisiera asesoramiento sobre la rutina de cuidado de la piel y dermocosmética a medida.'
  },
  {
    id: 'post-4',
    image: 'img/instagram/post-4-magistral.jpg',
    tag: 'Magistral',
    badgeClass: 'pill-gold-glass',
    title: '¿Tu médico te recetó una fórmula magistral?',
    desc: 'Tu médico prescribe la dosis exacta y nosotros la elaboramos en nuestro laboratorio propio habilitado: cápsulas, soluciones orales, cremas dermatológicas y óvulos con pureza analítica certificada.',
    note: '<strong>Tomá nota:</strong> Envianos una foto nítida de tu prescripción médica por WhatsApp para cotizarla y coordinar su preparación.',
    likes: 71,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Tengo una receta magistral para preparar, ¿cómo puedo enviársela?'
  },
  {
    id: 'post-5',
    image: 'img/instagram/post-5-hialuronico.jpg',
    tag: 'Dermoactivos',
    badgeClass: 'pill-aqua-glass',
    title: '¿Por qué tu piel necesita ácido hialurónico?',
    desc: 'Retiene hasta 1000 veces su peso molecular en agua. Formulado en combinación de alto y bajo peso molecular para hidratar tanto las capas superficiales como las más profundas de la dermis.',
    note: '<strong>Tomá nota:</strong> Se aplican 3 a 4 gotas sobre el rostro ligeramente húmedo antes de tu crema habitual para sellar la hidratación.',
    likes: 82,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Me interesa consultar sobre el Sérum de Ácido Hialurónico elaborado en su laboratorio.'
  },
  {
    id: 'post-6',
    image: 'img/instagram/post-6-capacitacion.jpg',
    tag: 'Profesional',
    badgeClass: 'pill-lilac-glass',
    title: 'Capacitación y Formación Continua del Equipo',
    desc: 'La ciencia médica y farmacéutica evoluciona constantemente. En Farmacia Vignolo nos capacitamos de forma ininterrumpida en jornadas y congresos para brindarte siempre el consejo más certero.',
    note: '<strong>Tomá nota:</strong> Tres generaciones de profesionales farmacéuticos matriculados al cuidado de tu salud en barrio Sargento Cabral.',
    likes: 54,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Quisiera realizar una consulta con sus profesionales farmacéuticos.'
  },
  {
    id: 'post-7',
    image: 'img/instagram/post-7-equipo.jpg',
    tag: 'Identidad',
    badgeClass: 'pill-terracotta-glass',
    title: 'Tres Generaciones en la Misma Esquina de Barrio',
    desc: 'Desde 1951 compartiendo historias, mate y consejos de salud en General Paz y Torrent. Más que una farmacia, un punto de encuentro familiar que acompaña a toda la comunidad santafesina.',
    note: '<strong>Tomá nota:</strong> La farmacia de barrio es el primer eslabón del sistema de salud ante cualquier inquietud. Siempre cerca tuyo.',
    likes: 95,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Me gustaría conocer sus horarios de atención en la farmacia.'
  },
  {
    id: 'post-8',
    image: 'img/instagram/post-8-laboratorio.jpg',
    tag: 'Laboratorio',
    badgeClass: 'pill-gold-glass',
    title: 'Tecnología y Rigor en Nuestro Laboratorio Propio',
    desc: 'Balanza de precisión milimétrica, campana de flujo laminar y materias primas analizadas con certificado de calidad garantizado bajo normas GMP de formulación farmacéutica.',
    note: '<strong>Tomá nota:</strong> Elaboramos fórmulas personalizadas para pediatría, dermatología, medicina interna, veterinaria y odontología.',
    likes: 67,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Quisiera consultar sobre la elaboración de una fórmula en su laboratorio.'
  },
  {
    id: 'post-9-sueno',
    image: 'img/instagram/post-9-sueno.jpg',
    tag: 'Fitoterapia',
    badgeClass: 'pill-sage-glass',
    title: 'Descanso Reparador: Tinturas Madres para el Buen Dormir',
    desc: 'El ritmo cotidiano y las pantallas alteran los ciclos naturales del sueño. La sinergia botánica de Valeriana, Pasiflora y Melisa ayuda a calmar la mente y conciliar un sueño reparador.',
    note: '<strong>Tomá nota:</strong> Las tinturas madres de extractos botánicos puros actúan respetando tu fisiología sin provocar somnolencia residual matinal.',
    likes: 73,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Quisiera consultar sobre preparados naturales para el descanso y el buen dormir.'
  },
  {
    id: 'post-10',
    image: 'img/instagram/post-10-vitaminac.jpg',
    tag: 'Antioxidantes',
    badgeClass: 'pill-mustard-glass',
    title: 'Vitamina C Pura: Luminosidad y Defensa Celular',
    desc: 'Potente antioxidante magistral que combate los radicales libres, unifica el tono de la piel y estimula la síntesis de colágeno natural protegiendo del fotoenvejecimiento.',
    note: '<strong>Tomá nota:</strong> Al formularse fresca en nuestro laboratorio preserva su máxima potencia bioactiva sin oxidarse antes de tiempo.',
    likes: 60,
    url: 'https://www.instagram.com/farmaciavignolo/',
    whatsappText: 'Hola Farmacia Vignolo! Quisiera consultar sobre la formulación magistral de Vitamina C y antioxidantes.'
  }
];

function initRealInstagramFeed() {
  const igWrapper = document.getElementById('igCarouselWrapper');
  if (!igWrapper) return;

  // Soporte para Widget Oficial Externo (Behold, Elfsight o Meta Graph API)
  if (window.INSTAGRAM_WIDGET_CONFIG && window.INSTAGRAM_WIDGET_CONFIG.feedUrl) {
    fetch(window.INSTAGRAM_WIDGET_CONFIG.feedUrl)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          renderInstagramItems(data, igWrapper);
          return;
        }
        renderDefaultInstagramFeed(igWrapper);
      })
      .catch(err => {
        console.warn('Fallback a feed local de alta fidelidad:', err);
        renderDefaultInstagramFeed(igWrapper);
      });
  } else {
    // Carga de feed real local de alta fidelidad
    renderDefaultInstagramFeed(igWrapper);
  }
}

function renderDefaultInstagramFeed(container) {
  const cardsHtml = REAL_INSTAGRAM_POSTS.map(post => {
    const encodedWa = encodeURIComponent(post.whatsappText);
    return `
      <div class="ig-carousel-item" id="${post.id}">
        <article class="ig-feed-card">
          <div class="ig-card-header">
            <img src="img/logo.png" alt="Farmacia Vignolo" class="ig-card-avatar">
            <div class="ig-card-user">
              <span class="ig-username">farmaciavignolo</span>
              <span class="ig-location">Santa Fe, Argentina</span>
            </div>
            <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="ig-card-app-icon" title="Ver en Instagram">
              <i class="fa-brands fa-instagram"></i>
            </a>
          </div>

          <div class="ig-img-wrapper">
            <img src="${post.image}" alt="${post.title}" class="ig-post-img" loading="lazy">
            <span class="ig-glass-badge ${post.badgeClass}">${post.tag}</span>
          </div>

          <div class="ig-card-actions">
            <div class="ig-action-left">
              <i class="fa-regular fa-heart ig-like-trigger" data-liked="false" data-likes="${post.likes}" title="Me gusta"></i>
              <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="text-reset" title="Comentar en Instagram">
                <i class="fa-regular fa-comment"></i>
              </a>
              <a href="https://wa.me/5493424432055?text=${encodedWa}" target="_blank" rel="noopener noreferrer" class="text-reset" title="Compartir / Consultar">
                <i class="fa-regular fa-paper-plane"></i>
              </a>
            </div>
            <div class="ig-action-right">
              <span class="ig-likes-count"><span class="likes-number">${post.likes}</span> likes</span>
              <i class="fa-regular fa-bookmark ig-save-trigger ms-2" title="Guardar"></i>
            </div>
          </div>

          <div class="ig-card-content">
            <h3 class="ig-post-title">${post.title}</h3>
            <p class="ig-post-desc">${post.desc}</p>
            <div class="ig-post-note">
              ${post.note}
            </div>
          </div>

          <div class="ig-card-footer">
            <div class="d-flex gap-2">
              <a href="https://wa.me/5493424432055?text=${encodedWa}" target="_blank" rel="noopener noreferrer" class="ig-btn-whatsapp flex-grow-1">
                <i class="fa-brands fa-whatsapp"></i>
                <span>Consultar por este consejo</span>
              </a>
              <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="ig-btn-view" title="Ver en Instagram">
                <i class="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join('');

  container.innerHTML = cardsHtml;
  bindInstagramCardInteractions(container);
}

function bindInstagramCardInteractions(container) {
  // Likes interactivos
  const likeTriggers = container.querySelectorAll('.ig-like-trigger');
  likeTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const isLiked = btn.getAttribute('data-liked') === 'true';
      const likesSpan = btn.closest('.ig-card-actions').querySelector('.likes-number');
      let currentLikes = parseInt(btn.getAttribute('data-likes'), 10) || 0;

      if (!isLiked) {
        btn.setAttribute('data-liked', 'true');
        btn.classList.remove('fa-regular');
        btn.classList.add('fa-solid', 'liked');
        currentLikes += 1;
      } else {
        btn.setAttribute('data-liked', 'false');
        btn.classList.remove('fa-solid', 'liked');
        btn.classList.add('fa-regular');
        currentLikes -= 1;
      }

      btn.setAttribute('data-likes', currentLikes);
      if (likesSpan) likesSpan.textContent = currentLikes;
    });
  });

  // Guardados interactivos
  const saveTriggers = container.querySelectorAll('.ig-save-trigger');
  saveTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const isSaved = btn.classList.contains('saved');
      if (!isSaved) {
        btn.classList.remove('fa-regular');
        btn.classList.add('fa-solid', 'saved');
      } else {
        btn.classList.remove('fa-solid', 'saved');
        btn.classList.add('fa-regular');
      }
    });
  });
}

/**
 * 4. Controles Interactivos de Navegación de Carruseles
 * Con visibilidad condicional según scroll y anchura
 */
function initCarousels() {
  // Carrusel 1: Stories Bubbles (Especialidades)
  const storiesWrapper = document.getElementById('storiesScrollWrapper');
  const storiesPrev = document.getElementById('storiesPrevBtn');
  const storiesNext = document.getElementById('storiesNextBtn');

  function updateStoryArrows() {
    if (!storiesWrapper || !storiesPrev || !storiesNext) return;
    const canScroll = storiesWrapper.scrollWidth > storiesWrapper.clientWidth + 5;
    if (!canScroll) {
      storiesPrev.style.display = 'none';
      storiesNext.style.display = 'none';
      return;
    }
    // Aparecen solo si hay más elementos hacia ese lado
    storiesPrev.style.display = storiesWrapper.scrollLeft > 10 ? 'inline-flex' : 'none';
    const maxScroll = storiesWrapper.scrollWidth - storiesWrapper.clientWidth - 10;
    storiesNext.style.display = storiesWrapper.scrollLeft < maxScroll ? 'inline-flex' : 'none';
  }

  if (storiesWrapper && storiesPrev && storiesNext) {
    storiesPrev.addEventListener('click', () => {
      storiesWrapper.scrollBy({ left: -260, behavior: 'smooth' });
    });
    storiesNext.addEventListener('click', () => {
      storiesWrapper.scrollBy({ left: 260, behavior: 'smooth' });
    });
    storiesWrapper.addEventListener('scroll', updateStoryArrows, { passive: true });
    window.addEventListener('resize', updateStoryArrows);
    setTimeout(updateStoryArrows, 150);
  }

  // Carrusel 2: Publicaciones Instagram
  const igWrapper = document.getElementById('igCarouselWrapper');
  const igPrev = document.getElementById('igPrevBtn');
  const igNext = document.getElementById('igNextBtn');

  function updateIgArrows() {
    if (!igWrapper || !igPrev || !igNext) return;
    const canScroll = igWrapper.scrollWidth > igWrapper.clientWidth + 5;
    if (!canScroll) {
      igPrev.style.display = 'none';
      igNext.style.display = 'none';
      return;
    }
    igPrev.style.display = igWrapper.scrollLeft > 10 ? 'inline-flex' : 'none';
    const maxScroll = igWrapper.scrollWidth - igWrapper.clientWidth - 10;
    igNext.style.display = igWrapper.scrollLeft < maxScroll ? 'inline-flex' : 'none';
  }

  if (igWrapper && igPrev && igNext) {
    igPrev.addEventListener('click', () => {
      igWrapper.scrollBy({ left: -340, behavior: 'smooth' });
    });
    igNext.addEventListener('click', () => {
      igWrapper.scrollBy({ left: 340, behavior: 'smooth' });
    });
    igWrapper.addEventListener('scroll', updateIgArrows, { passive: true });
    window.addEventListener('resize', updateIgArrows);
    setTimeout(updateIgArrows, 200);
  }

  // Carrusel 3: Catálogo de Preparados
  const catalogWrapper = document.getElementById('catalogoGrid');
  const catalogPrev = document.getElementById('catalogPrevBtn');
  const catalogNext = document.getElementById('catalogNextBtn');

  function updateCatalogArrows() {
    if (!catalogWrapper || !catalogPrev || !catalogNext) return;
    const canScroll = catalogWrapper.scrollWidth > catalogWrapper.clientWidth + 5;
    if (!canScroll) {
      if (catalogPrev) catalogPrev.style.display = 'none';
      if (catalogNext) catalogNext.style.display = 'none';
      return;
    }
    if (catalogPrev) catalogPrev.style.display = catalogWrapper.scrollLeft > 10 ? 'inline-flex' : 'none';
    const maxScroll = catalogWrapper.scrollWidth - catalogWrapper.clientWidth - 10;
    if (catalogNext) catalogNext.style.display = catalogWrapper.scrollLeft < maxScroll ? 'inline-flex' : 'none';
  }

  if (catalogWrapper && catalogPrev && catalogNext) {
    catalogPrev.addEventListener('click', () => {
      catalogWrapper.scrollBy({ left: -340, behavior: 'smooth' });
    });
    catalogNext.addEventListener('click', () => {
      catalogWrapper.scrollBy({ left: 340, behavior: 'smooth' });
    });
    catalogWrapper.addEventListener('scroll', updateCatalogArrows, { passive: true });
    window.addEventListener('resize', updateCatalogArrows);
    setTimeout(updateCatalogArrows, 200);
  }
}

/**
 * 5. Botones "Consultar por este preparado" directos a WhatsApp
 */
function initConsultarBotones() {
  const btns = document.querySelectorAll('.btn-consultar-preparado');
  const numeroWhatsApp = '5493424432055';

  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const nombre = btn.getAttribute('data-nombre') || 'un preparado magistral';
      const categoria = btn.getAttribute('data-categoria') || 'General';

      const texto = `Hola Farmacia Vignolo! Quisiera consultar sobre el preparado: *${nombre}* (${categoria}). ¿Podrían brindarme información y disponibilidad?`;
      const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank');
    });
  });
}

/**
 * 6. Manejo del Reproductor de Video Histórico & Detección de Entorno
 * Si se abre mediante protocolo local file:// (doble clic), YouTube restringe
 * los referrers y genera el error 153. Se informa amigablemente con enlace directo.
 */
function initVideoPlayer() {
  const localNotice = document.getElementById('videoLocalNotice');
  if (window.location.protocol === 'file:') {
    if (localNotice) {
      localNotice.classList.remove('d-none');
    }
  }
}

/**
 * 7. Modal "Ver más" de Ficha Oficial de Laboratorio & Navegación Móvil
 */
function initVerMasModal() {
  const modalEl = document.getElementById('modalVerMas');
  if (!modalEl) return;

  const modalTitle = document.getElementById('modalVerMasTitle');
  const modalSubtitle = document.getElementById('modalVerMasSubtitle');
  const modalDesc = document.getElementById('modalVerMasDesc');
  const modalActives = document.getElementById('modalVerMasActives');
  const modalPresentation = document.getElementById('modalVerMasPresentation');
  const modalBadge = document.getElementById('modalVerMasBadge');
  const modalImg = document.getElementById('modalVerMasImg');
  const modalWaBtn = document.getElementById('modalVerMasWaBtn');
  const modalSlideCol = document.getElementById('modalSlideCol');

  let bsModal = null;
  if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
    bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  }

  // Delegación de eventos para capturar botones "Ver más"
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-ver-mas');
    if (!btn) return;

    e.preventDefault();
    const id = btn.getAttribute('data-id');
    const slideAttr = btn.getAttribute('data-slide');

    // Buscar en window.CATALOGO_DATA
    let product = null;
    if (window.CATALOGO_DATA && Array.isArray(window.CATALOGO_DATA)) {
      product = window.CATALOGO_DATA.find(p => p.id === id);
    }

    if (!product) {
      // Fallback si no está en la base de datos: obtener de la tarjeta contenedora
      const card = btn.closest('.arch-card, .catalog-item-card');
      if (card) {
        product = {
          title: card.querySelector('.arch-card-title, .catalog-item-title')?.textContent?.trim() || 'Preparado Farmacia Vignolo',
          subtitle: card.querySelector('.arch-card-subtitle, .catalog-item-subtitle')?.textContent?.trim() || '',
          desc: card.querySelector('.arch-card-desc, .catalog-item-desc')?.textContent?.trim() || '',
          actives: '',
          presentation: '',
          badge: card.querySelector('.feed-pill, .card-badge-cat')?.textContent?.trim() || 'Preparado',
          badge_class: 'pill-sage',
          slide: slideAttr || ''
        };
      }
    }

    if (product) {
      if (modalTitle) modalTitle.textContent = product.title;
      if (modalSubtitle) modalSubtitle.textContent = product.subtitle || '';
      if (modalDesc) modalDesc.textContent = product.desc || 'Consulte por indicaciones específicas y posología personalizada con nuestro equipo farmacéutico.';
      if (modalActives) modalActives.textContent = product.actives || 'Fórmula magistral de laboratorio';
      if (modalPresentation) modalPresentation.textContent = product.presentation || 'Frasco / Envase oficial';

      if (modalBadge) {
        modalBadge.textContent = product.badge || 'Catálogo';
        modalBadge.className = 'badge rounded-pill ' + (product.badge_class || 'pill-sage');
      }

      const slideSrc = product.slide || slideAttr || product.image;
      if (modalImg && slideSrc) {
        modalImg.src = slideSrc;
        modalImg.alt = product.title;
        if (modalSlideCol) modalSlideCol.style.display = '';
      }

      if (modalWaBtn) {
        const numeroWhatsApp = '5493424432055';
        const msg = `Hola Farmacia Vignolo! Quisiera consultar sobre el preparado: *${product.title}* (${product.badge || 'Catálogo'}). ¿Podrían brindarme información y disponibilidad?`;
        modalWaBtn.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(msg)}`;
      }

      if (bsModal) {
        bsModal.show();
      }
    }
  });

  // Manejo de navegación móvil para que el botón "Atrás" del teléfono o deslizamiento cierre el modal
  let isBackTriggered = false;

  modalEl.addEventListener('show.bs.modal', () => {
    isBackTriggered = false;
    try {
      history.pushState({ modalOpen: true }, '');
    } catch (_) {}
  });

  modalEl.addEventListener('hidden.bs.modal', () => {
    if (!isBackTriggered && history.state && history.state.modalOpen) {
      try {
        history.back();
      } catch (_) {}
    }
  });

  window.addEventListener('popstate', () => {
    if (modalEl.classList.contains('show')) {
      isBackTriggered = true;
      if (bsModal) {
        bsModal.hide();
      }
    }
  });
}

/**
 * 8. Animación de Contador Dinámico para Métricas de Autoridad
 */
function initMetricCounters() {
  const metricsSection = document.querySelector('.metrics-strip');
  const metricNumbers = document.querySelectorAll('.metric-number[data-target]');
  if (!metricsSection || metricNumbers.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    metricNumbers.forEach(el => {
      const target = el.getAttribute('data-target');
      if (target) {
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        el.textContent = prefix + target + suffix;
      }
    });
    return;
  }

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        observer.unobserve(entry.target);

        metricNumbers.forEach((el, index) => {
          const rawTarget = el.getAttribute('data-target');
          if (!rawTarget) return;

          const target = parseInt(rawTarget, 10);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800; // ms (ritmo calmado y de precisión de boticario)
          const startDelay = index * 90; // Escalonamiento elegante
          let startTime = null;

          // Iniciar en 0 para arrancar el conteo
          el.textContent = prefix + '0' + suffix;

          function step(timestamp) {
            if (!startTime) startTime = timestamp + startDelay;

            if (timestamp < startTime) {
              requestAnimationFrame(step);
              return;
            }

            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing cúbico (easeOutCubic): inicio enérgico y desaceleración serena
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easedProgress * target);

            el.textContent = prefix + currentVal.toLocaleString('es-AR') + suffix;

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = prefix + target.toLocaleString('es-AR') + suffix;
            }
          }

          requestAnimationFrame(step);
        });
      }
    });
  }, {
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.25
  });

  observer.observe(metricsSection);
}

/**
 * 9. Scroll Reveal Sobrio (Apariciones Graduales Elegantes)
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  if (elements.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    elements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.12
  });

  elements.forEach(el => observer.observe(el));
}

