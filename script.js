// Associação Maranathá · 2026 · Desenvolvedor: Dorimar Tirre
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const siteHeader = document.querySelector('.site-header');

function closeMenu() {
  if (menuToggle) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }
  if (siteNav) siteNav.classList.remove('is-open');
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menu' : 'Fechar menu');
    siteNav.classList.toggle('is-open', !isExpanded);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
}

if (siteHeader) {
  let lastScrollY = window.scrollY;

  if (lastScrollY > 24) siteHeader.classList.add('is-compact');

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 24) {
      siteHeader.classList.remove('is-compact');
      closeMenu();
    } else if (currentScrollY > lastScrollY + 3) {
      siteHeader.classList.add('is-compact');
      closeMenu();
    } else if (currentScrollY < lastScrollY - 3) {
      siteHeader.classList.remove('is-compact');
      closeMenu();
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

const freemindDialog = document.querySelector('#freemind-announcement');
const freemindOpenLinks = document.querySelectorAll('[data-open-freemind-dialog]');

if (freemindDialog) {
  const freemindSeenKey = 'maranatha_freemind_2026_seen';
  const originalBodyOverflow = document.body.style.overflow;
  const closeFreemindControls = freemindDialog.querySelectorAll('[data-close-freemind-dialog]');
  const freemindCloseButton = freemindDialog.querySelector('.freemind-dialog-close');
  let freemindReturnFocus = null;
  let freemindWasSeen = false;

  try {
    freemindWasSeen = window.localStorage.getItem(freemindSeenKey) === 'true';
  } catch (error) {
    // Keep the dialog available when browser storage is disabled.
  }

  function openFreemindDialog(trigger) {
    if (freemindDialog.open) return;
    freemindReturnFocus = trigger || document.activeElement;
    document.body.style.overflow = 'hidden';
    freemindDialog.showModal();
    if (freemindCloseButton) freemindCloseButton.focus();
  }

  function closeFreemindDialog() {
    if (!freemindDialog.open) return;
    freemindDialog.close();
    document.body.style.overflow = originalBodyOverflow;
    try {
      window.localStorage.setItem(freemindSeenKey, 'true');
    } catch (error) {
      // The dialog still closes normally when browser storage is disabled.
    }
    if (freemindReturnFocus && freemindReturnFocus.isConnected) freemindReturnFocus.focus();
  }

  closeFreemindControls.forEach((control) => {
    control.addEventListener('click', (event) => {
      if (control.tagName === 'A') event.preventDefault();
      closeFreemindDialog();
      if (control.tagName === 'A') {
        const homeTarget = document.querySelector(control.getAttribute('href'));
        if (homeTarget) homeTarget.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  freemindDialog.addEventListener('click', (event) => {
    if (event.target === freemindDialog) closeFreemindDialog();
  });

  freemindDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeFreemindDialog();
  });

  freemindDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeFreemindDialog();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusableElements = Array.from(freemindDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((element) => element.getClientRects().length > 0);
    if (!focusableElements.length) {
      event.preventDefault();
      freemindDialog.focus();
      return;
    }
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });

  freemindOpenLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openFreemindDialog(link);
    });
  });

  if (window.location.hash === '#freemind-announcement') {
    window.setTimeout(() => openFreemindDialog(), 0);
  } else if (!freemindWasSeen) {
    window.setTimeout(() => openFreemindDialog(), 800);
  }
}

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();

const siteFooter = document.querySelector('.site-footer');
const floatingActions = document.querySelector('.floating-actions');
if (siteFooter && floatingActions && 'IntersectionObserver' in window) {
  const footerVisibilityObserver = new IntersectionObserver(([entry]) => {
    floatingActions.classList.toggle('is-over-footer', entry.isIntersecting);
  });
  footerVisibilityObserver.observe(siteFooter);
}

const newsletterForm = document.querySelector('[data-newsletter-form]');
if (newsletterForm) {
  const newsletterStatus = newsletterForm.querySelector('[data-newsletter-status]');

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    newsletterForm.reset();
    if (newsletterStatus) {
      newsletterStatus.textContent = 'Obrigado pelo interesse! A inscrição ainda não está disponível. Nenhum dado foi enviado ou armazenado.';
    }
  });
}

const fontSizeControls = document.querySelectorAll('[data-font-size]');
const legacyFontToggle = document.querySelector('[data-font-toggle]');
if (fontSizeControls.length || legacyFontToggle) {
  const fontSizeStorageKey = 'maranatha-font-size';
  const fontSizeLevels = ['normal', 'medium', 'large'];
  let fontSizeLevel = 'normal';

  try {
    const storedLevel = window.localStorage.getItem(fontSizeStorageKey);
    if (fontSizeLevels.includes(storedLevel)) fontSizeLevel = storedLevel;
  } catch (error) {
    // The control remains usable when browser storage is unavailable.
  }

  function updateFontSize() {
    document.documentElement.dataset.fontSize = fontSizeLevel;
    document.documentElement.style.fontSize = ({
      normal: '100%',
      medium: '106.25%',
      large: '112.5%'
    })[fontSizeLevel];
    if (legacyFontToggle) {
      const enlarged = fontSizeLevel !== 'normal';
      legacyFontToggle.setAttribute('aria-pressed', String(enlarged));
      legacyFontToggle.setAttribute('aria-label', enlarged ? 'Restaurar tamanho normal do texto' : 'Ampliar tamanho do texto');
      legacyFontToggle.setAttribute('title', enlarged ? 'Restaurar tamanho normal do texto' : 'Ampliar tamanho do texto');
    }
  }

  function saveFontSize() {
    updateFontSize();
    try {
      window.localStorage.setItem(fontSizeStorageKey, fontSizeLevel);
    } catch (error) {
      // The selected size still applies for the current page view.
    }
  }

  fontSizeControls.forEach((control) => {
    control.addEventListener('click', () => {
      const currentIndex = fontSizeLevels.indexOf(fontSizeLevel);
      const nextIndex = control.dataset.fontSize === 'increase'
        ? Math.min(currentIndex + 1, fontSizeLevels.length - 1)
        : Math.max(currentIndex - 1, 0);
      fontSizeLevel = fontSizeLevels[nextIndex];
      saveFontSize();
    });
  });

  if (legacyFontToggle) {
    legacyFontToggle.addEventListener('click', () => {
      fontSizeLevel = fontSizeLevel === 'normal' ? 'large' : 'normal';
      saveFontSize();
    });
  }

  updateFontSize();
}

const heroCarousel = document.querySelector('.hero-carousel');

if (heroCarousel) {
  const heroSection = heroCarousel.closest('.hero');
  const slides = Array.from(heroCarousel.querySelectorAll('.hero-slide'));
  const indicators = Array.from(document.querySelectorAll('.slide-indicator'));
  const currentSlide = document.querySelector('[data-current-slide]');
  const pauseButton = document.querySelector('[data-slide-toggle]');
  const heroContent = document.querySelector('.hero-content');
  const eyebrow = document.querySelector('[data-slide-eyebrow]');
  const title = document.querySelector('[data-slide-title]');
  const emphasis = document.querySelector('[data-slide-emphasis]');
  const description = document.querySelector('[data-slide-copy]');
  const slideMessages = [
    {
      eyebrow: 'ACOLHIMENTO PARA PESSOAS E FAMÍLIAS',
      title: 'Acolher',
      emphasis: 'faz diferença.',
      description: 'Um espaço de escuta e respeito pode ajudar a enxergar possibilidades, um passo de cada vez.'
    },
    {
      eyebrow: 'PRESENÇA TAMBÉM É CUIDADO',
      title: 'Família e afeto.',
      emphasis: 'Laços que apoiam.',
      description: 'Quem acompanha alguém em recuperação também merece ser ouvido, orientado e acolhido.'
    },
    {
      eyebrow: 'CADA HISTÓRIA TEM SEU TEMPO',
      title: 'Cada passo',
      emphasis: 'tem seu tempo.',
      description: 'O caminho de recuperação é único. Respeitar o ritmo de cada pessoa também é cuidado.'
    },
    {
      eyebrow: 'ESCUTA SEM JULGAMENTO',
      title: 'A escuta abre',
      emphasis: 'novos caminhos.',
      description: 'Conversas respeitosas podem abrir espaço para pedir ajuda e construir apoio.'
    },
    {
      eyebrow: 'VÍNCULOS DE CONFIANÇA',
      title: 'Juntos,',
      emphasis: 'há mais apoio.',
      description: 'Presença e vínculos de confiança fazem parte de uma rede de apoio para seguir em frente.'
    }
  ];
  let activeIndex = 0;
  let isPaused = false;
  let autoplayId;
  let touchStartX;
  let touchStartY;

  function updateSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    indicators.forEach((indicator, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      indicator.classList.toggle('is-active', isActive);
      indicator.setAttribute('aria-pressed', String(isActive));
    });
    if (currentSlide) currentSlide.textContent = String(activeIndex + 1).padStart(2, '0');
    if (eyebrow) eyebrow.textContent = slideMessages[activeIndex].eyebrow;
    if (title) title.textContent = slideMessages[activeIndex].title;
    if (emphasis) emphasis.textContent = slideMessages[activeIndex].emphasis;
    if (description) description.textContent = slideMessages[activeIndex].description;
    if (heroContent) {
      heroContent.classList.remove('is-changing');
      void heroContent.offsetWidth;
      heroContent.classList.add('is-changing');
    }
  }

  function stopAutoplay() {
    window.clearInterval(autoplayId);
    autoplayId = undefined;
  }

  function startAutoplay() {
    stopAutoplay();
    if (slides.length && !isPaused && document.visibilityState === 'visible') {
      autoplayId = window.setInterval(() => updateSlide(activeIndex + 1), 3500);
    }
  }

  function updatePauseButton() {
    if (!pauseButton) return;
    pauseButton.setAttribute('aria-pressed', String(isPaused));
    pauseButton.setAttribute('aria-label', isPaused ? 'Retomar troca automática' : 'Pausar troca automática');
    const pauseIcon = pauseButton.querySelector('span');
    if (pauseIcon) pauseIcon.textContent = isPaused ? '▶' : 'Ⅱ';
  }

  document.querySelectorAll('[data-slide-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      updateSlide(activeIndex + (button.dataset.slideDirection === 'next' ? 1 : -1));
      startAutoplay();
    });
  });

  indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
      updateSlide(Number(indicator.dataset.slideTo));
      startAutoplay();
    });
  });

  if (pauseButton) {
    pauseButton.addEventListener('click', () => {
      isPaused = !isPaused;
      updatePauseButton();
      startAutoplay();
    });
  }

  if (heroSection) {
    heroSection.addEventListener('pointerenter', stopAutoplay);
    heroSection.addEventListener('pointerleave', startAutoplay);
    heroSection.addEventListener('focusin', stopAutoplay);
    heroSection.addEventListener('focusout', (event) => {
      if (!heroSection.contains(event.relatedTarget)) startAutoplay();
    });
  }

  heroCarousel.addEventListener('touchstart', (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });
  heroCarousel.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0];
    if (!touch || touchStartX === undefined || touchStartY === undefined) return;
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    touchStartX = undefined;
    touchStartY = undefined;

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    updateSlide(activeIndex + (deltaX < 0 ? 1 : -1));
    startAutoplay();
  }, { passive: true });
  document.addEventListener('visibilitychange', startAutoplay);
  updatePauseButton();
  startAutoplay();
}

const blogFilters = document.querySelectorAll('[data-blog-filter]');
const blogArticles = document.querySelectorAll('.blog-topic-card[data-blog-category]');
const blogFilterCount = document.querySelector('[data-blog-filter-count]');

if (blogFilters.length && blogArticles.length) {
  blogFilters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selectedCategory = filter.dataset.blogFilter;
      let visibleArticles = 0;

      blogFilters.forEach((button) => {
        button.setAttribute('aria-pressed', String(button === filter));
      });

      blogArticles.forEach((article) => {
        const isVisible = selectedCategory === 'all' || article.dataset.blogCategory === selectedCategory;
        article.hidden = !isVisible;
        if (isVisible) visibleArticles += 1;
      });

      if (blogFilterCount) {
        blogFilterCount.textContent = `${visibleArticles} ${visibleArticles === 1 ? 'pauta disponível' : 'pautas disponíveis'}`;
      }
    });
  });
}

const unitDirectoryData = [
  { id: 'lins', name: 'Unidade Lins', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Norte', bgColor: '#e6f3ee', borderColor: '#c6dfd5', accentColor: '#397b68', address: 'Rua Ernestina, 57 - Lins de Vasconcelos - Rio de Janeiro, CEP: 20710-000' },
  { id: 'madureira', name: 'Unidade Madureira', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Norte', bgColor: '#e7f0f8', borderColor: '#cadbe9', accentColor: '#47759a' },
  { id: 'bangu-madre-teresa', name: 'Unidade Bangu – Madre Teresa', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste', bgColor: '#f6efe4', borderColor: '#e5d7c3', accentColor: '#987349' },
  { id: 'bangu-sao-francisco', name: 'Unidade Bangu – São Francisco', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste', bgColor: '#e4f2eb', borderColor: '#c5dfd1', accentColor: '#4d8065' },
  { id: 'praca-seca', name: 'Unidade Praça Seca', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste', bgColor: '#eeecf8', borderColor: '#d8d3ec', accentColor: '#746c9d' },
  { id: 'valqueire', name: 'Unidade Valqueire', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste', bgColor: '#f8ece6', borderColor: '#e9d2c5', accentColor: '#a66f54' },
  { id: 'caxias', name: 'Unidade Caxias', municipality: 'Duque de Caxias', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Baixada Fluminense', bgColor: '#e5f3f7', borderColor: '#c6e0e8', accentColor: '#468093' },
  { id: 'nova-iguacu', name: 'Unidade Nova Iguaçu', municipality: 'Nova Iguaçu', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Baixada Fluminense', bgColor: '#edf3e4', borderColor: '#d5e1c4', accentColor: '#718448' },
  { id: 'padre-miguel', name: 'Unidade Padre Miguel', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste', bgColor: '#f9efe8', borderColor: '#ead8c9', accentColor: '#a67558' },
  { id: 'cosme-velho', name: 'Unidade Cosme Velho', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Sul', bgColor: '#e3f1ec', borderColor: '#c4ded4', accentColor: '#417967' },
  { id: 'bras-de-pina', name: 'Unidade Brás de Pina', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Norte', bgColor: '#e8eef5', borderColor: '#cfd9e5', accentColor: '#5d7189' },
  { id: 'sepetiba', name: 'Unidade Sepetiba', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Oeste · Litoral', bgColor: '#e3f4f3', borderColor: '#c2e1de', accentColor: '#3d837d' },
  { id: 'sao-pedro-da-aldeia', name: 'Unidade São Pedro da Aldeia', municipality: 'São Pedro da Aldeia', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Região dos Lagos', bgColor: '#e4eff8', borderColor: '#c9dcec', accentColor: '#4b769a' },
  { id: 'engenho-de-dentro', name: 'Unidade Engenho de Dentro', municipality: 'Rio de Janeiro', state: 'rj', stateName: 'Rio de Janeiro', stateCode: 'RJ', regionTag: 'Zona Norte', bgColor: '#f4f2e6', borderColor: '#e1ddc7', accentColor: '#878050' },
  { id: 'uba', name: 'Unidade Ubá', municipality: 'Ubá', state: 'mg', stateName: 'Minas Gerais', stateCode: 'MG', regionTag: 'Zona da Mata Mineira', bgColor: '#e5f2e8', borderColor: '#c8dfcd', accentColor: '#4f8060' },
  { id: 'maranhao', name: 'Unidade Maranhão', municipality: 'Maranhão', state: 'ma', stateName: 'Maranhão', stateCode: 'MA', regionTag: 'Unidade Estadual', bgColor: '#f7f0e2', borderColor: '#e6d9bb', accentColor: '#987a43' }
].map((unit) => ({
  ...unit,
  profile: unit.profile || 'Acolhimento voluntário · perfil de atendimento a confirmar',
  focus: unit.focus || 'Escuta, convivência e apoio à reinserção social.',
  capacity: unit.capacity || 'A confirmar',
  monthlyTurnover: unit.monthlyTurnover || 'A apurar',
  programDuration: unit.programDuration || 'A confirmar',
  partnerships: unit.partnerships || 'A confirmar',
  address: unit.address || 'Endereço completo a confirmar',
  visits: unit.visits || 'Dias e horários a confirmar com a equipe',
  youtubeId: unit.youtubeId || '',
  activities: unit.activities || [
    'Escuta psicológica e atendimento social',
    'Grupos operativos e de partilha',
    'Oficinas produtivas e laborterapia',
    'Atividades físicas e de autocuidado',
    'Apoio à reinserção familiar'
  ],
  team: unit.team || [
    { role: 'Coordenação Técnica', credential: 'A confirmar' },
    { role: 'Psicologia', credential: 'CRP a confirmar' },
    { role: 'Serviço Social', credential: 'CRESS a confirmar' },
    { role: 'Apoio em Saúde / Enfermagem', credential: 'COREN a confirmar' },
    { role: 'Monitores Terapêuticos', credential: 'Equipe a confirmar' }
  ],
  photos: unit.photos || [
    { src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80', alt: 'Área verde ilustrativa', caption: 'Áreas verdes · imagem ilustrativa' },
    { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80', alt: 'Espaço de convivência ilustrativo', caption: 'Convivência · imagem ilustrativa' },
    { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80', alt: 'Atividade de oficina ilustrativa', caption: 'Oficinas · imagem ilustrativa' }
  ]
}));

function escapeUnitHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function normalizeUnitSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

const unitFilters = document.querySelectorAll('[data-unit-filter]');
const unitSearch = document.querySelector('[data-unit-search]');
const unitList = document.querySelector('[data-unit-list]');
const unitFilterCount = document.querySelector('[data-unit-filter-count]');
const unitNoResults = document.querySelector('[data-unit-no-results]');
const unitDetailModal = document.querySelector('#unit-detail-modal');

if (unitFilters.length && unitList && unitFilterCount && unitNoResults) {
  let selectedUnitState = 'all';
  const stateOrder = ['rj', 'mg', 'ma'];
  const stateFilterLabels = {
    all: 'Todas',
    rj: 'Rio de Janeiro',
    mg: 'Minas Gerais',
    ma: 'Maranhão'
  };
  const stateAnchors = unitList.closest('.units-directory')?.querySelectorAll('.unit-region-index a') || [];

  function renderUnitCards() {
    const searchTerm = normalizeUnitSearch(unitSearch ? unitSearch.value : '');
    const matchingUnits = unitDirectoryData.filter((unit) => {
      const stateMatches = selectedUnitState === 'all' || unit.state === selectedUnitState;
      const searchableText = normalizeUnitSearch(`${unit.name} ${unit.municipality} ${unit.stateName} ${unit.stateCode}`);
      return stateMatches && searchableText.includes(searchTerm);
    });

    unitFilters.forEach((button) => {
      const state = button.dataset.unitFilter;
      const count = state === 'all'
        ? unitDirectoryData.length
        : unitDirectoryData.filter((unit) => unit.state === state).length;
      button.textContent = `${stateFilterLabels[state]} (${count})`;
      button.setAttribute('aria-pressed', String(state === selectedUnitState));
    });

    unitFilterCount.textContent = `Mostrando ${matchingUnits.length} de ${unitDirectoryData.length} unidades`;
    unitNoResults.hidden = matchingUnits.length > 0;

    unitList.innerHTML = stateOrder.map((state) => {
      const stateUnits = matchingUnits.filter((unit) => unit.state === state);
      if (!stateUnits.length) return '';
      const stateName = stateUnits[0].stateName;
      const stateCode = stateUnits[0].stateCode;
      return `<section class="unit-state-group" id="unit-state-${state}" aria-labelledby="unit-state-heading-${state}">
        <div class="unit-state-heading"><h3 id="unit-state-heading-${state}">${escapeUnitHtml(stateName)}</h3><span>${stateUnits.length} ${stateUnits.length === 1 ? 'unidade' : 'unidades'}</span></div>
        <div class="units-grid">${stateUnits.map((unit) => `<article class="unit-summary-card" data-state="${unit.state}" style="--unit-bg:${unit.bgColor};--unit-border:${unit.borderColor};--unit-accent:${unit.accentColor}">
          <div class="unit-summary-top"><span class="unit-summary-state">${escapeUnitHtml(stateCode)} · ${escapeUnitHtml(unit.regionTag)}</span><span class="unit-summary-mark" aria-hidden="true"></span></div>
          <h4>${escapeUnitHtml(unit.name)}</h4>
          <p class="unit-summary-location"><span aria-hidden="true">⌖</span> ${escapeUnitHtml(unit.municipality)} - ${escapeUnitHtml(stateCode)}</p>
          <p class="unit-summary-profile">${escapeUnitHtml(unit.focus)}</p>
          <div class="unit-summary-metrics">
            <div><span>Capacidade</span><strong>${escapeUnitHtml(unit.capacity)}</strong></div>
            <div><span>Rotatividade Mensal</span><strong>${escapeUnitHtml(unit.monthlyTurnover)}</strong></div>
          </div>
          <button type="button" class="unit-summary-action" data-unit-open="${unit.id}">Conhecer estrutura, fotos e equipe <span aria-hidden="true">→</span></button>
        </article>`).join('')}</div>
      </section>`;
    }).join('');

    unitList.querySelectorAll('[data-unit-open]').forEach((button) => {
      button.addEventListener('click', () => {
        const selectedUnit = unitDirectoryData.find((unit) => unit.id === button.dataset.unitOpen);
        if (selectedUnit) openUnitDetails(selectedUnit, button);
      });
    });
  }

  unitFilters.forEach((button) => {
    button.addEventListener('click', () => {
      selectedUnitState = button.dataset.unitFilter;
      renderUnitCards();
    });
  });

  if (unitSearch) unitSearch.addEventListener('input', renderUnitCards);

  stateAnchors.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const state = anchor.hash.replace('#unit-state-', '');
      if (!stateOrder.includes(state)) return;
      event.preventDefault();
      selectedUnitState = state;
      if (unitSearch) unitSearch.value = '';
      renderUnitCards();
      const target = document.getElementById(`unit-state-${state}`);
      if (target) {
        history.replaceState(null, '', `#unit-state-${state}`);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  function openUnitDetails(unit, trigger) {
    if (!unitDetailModal) return;
    const modalContent = unitDetailModal.querySelector('[data-unit-modal-content]');
    if (!modalContent) return;

    const photoMarkup = unit.photos.map((photo) => `<figure>
      <img src="${escapeUnitHtml(photo.src)}" alt="${escapeUnitHtml(photo.alt)}" loading="lazy">
      <figcaption>${escapeUnitHtml(photo.caption)}</figcaption>
    </figure>`).join('');
    const activityMarkup = unit.activities.map((activity) => `<li>${escapeUnitHtml(activity)}</li>`).join('');
    const teamMarkup = unit.team.map((member) => `<li><span>${escapeUnitHtml(member.role)}</span><strong>${escapeUnitHtml(member.credential)}</strong></li>`).join('');
    const mapMarkup = unit.address !== 'Endereço completo a confirmar'
      ? (() => {
        const encodedAddress = encodeURIComponent(unit.address);
        const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}&travelmode=driving`;
        return `<div class="unit-modal-map-preview">
          <iframe src="${escapeUnitHtml(mapEmbedUrl)}" title="Prévia do mapa para ${escapeUnitHtml(unit.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" aria-hidden="true" tabindex="-1"></iframe>
          <a class="unit-modal-map-link" href="${escapeUnitHtml(directionsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir rota para ${escapeUnitHtml(unit.name)} no Google Maps, em nova aba">
            <span class="unit-modal-map-pin" aria-hidden="true">⌖</span>
            <strong>Ver rota com GPS</strong>
            <span>Abrir no Google Maps ↗</span>
          </a>
        </div>
        <p class="unit-modal-map-note">O Google Maps pode solicitar autorização para usar a localização do seu aparelho e orientar o trajeto.</p>`;
      })()
      : '<div class="unit-modal-map-unavailable">O endereço desta unidade ainda não foi confirmado para exibir uma rota.</div>';
    const videoMarkup = /^[\w-]{11}$/.test(unit.youtubeId)
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${escapeUnitHtml(unit.youtubeId)}" title="Vídeo institucional de ${escapeUnitHtml(unit.name)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
      : `<div class="unit-modal-video-placeholder"><span aria-hidden="true">▶</span><p>Vídeo institucional ou tour virtual ainda não disponibilizado.</p></div>`;

    unitDetailModal.style.setProperty('--unit-bg', unit.bgColor);
    unitDetailModal.style.setProperty('--unit-border', unit.borderColor);
    unitDetailModal.style.setProperty('--unit-accent', unit.accentColor);
    modalContent.innerHTML = `<header class="unit-modal-theme">
    <div class="unit-modal-heading">
      <span class="unit-summary-state">${escapeUnitHtml(unit.stateName)} · ${escapeUnitHtml(unit.stateCode)}</span>
      <h2 id="unit-modal-title">${escapeUnitHtml(unit.name)}</h2>
      <p id="unit-modal-description">${escapeUnitHtml(unit.municipality)} - ${escapeUnitHtml(unit.stateCode)} · ${escapeUnitHtml(unit.profile)}</p>
    </div>
    </header>
    <div class="unit-modal-body">
    <p class="unit-modal-validation">Informações operacionais e cadastrais em validação. Confirme os dados com a Associação antes de encaminhamentos.</p>
    <section class="unit-modal-section" aria-labelledby="unit-modal-metrics-title">
      <h3 id="unit-modal-metrics-title">Resumo operacional</h3>
      <div class="unit-modal-metrics">
        <div><span>Capacidade de Acolhimento</span><strong>${escapeUnitHtml(unit.capacity)}</strong></div>
        <div><span>Rotatividade Mensal Média</span><strong>${escapeUnitHtml(unit.monthlyTurnover)}</strong></div>
        <div><span>Tempo Médio do Programa</span><strong>${escapeUnitHtml(unit.programDuration)}</strong></div>
        <div><span>Articulação / Convênios</span><strong>${escapeUnitHtml(unit.partnerships)}</strong></div>
      </div>
    </section>
    <div class="unit-modal-detail-grid">
      <section class="unit-modal-section"><h3>Pilares do trabalho desenvolvido</h3><ul class="unit-modal-activities">${activityMarkup}</ul></section>
      <section class="unit-modal-section"><h3>Equipe técnica e profissional</h3><ul class="unit-modal-team">${teamMarkup}</ul></section>
    </div>
    <section class="unit-modal-section"><h3>Galeria da unidade</h3><p class="unit-modal-muted">Imagens ilustrativas temporárias; substituir por fotos autorizadas da unidade.</p><div class="unit-modal-gallery">${photoMarkup}</div></section>
    <section class="unit-modal-section"><h3>Vídeo institucional / tour virtual</h3><div class="unit-modal-video">${videoMarkup}</div></section>
    <section class="unit-modal-section" aria-labelledby="unit-modal-directions-title">
      <h3 id="unit-modal-directions-title">Como chegar</h3>
      <p class="unit-modal-map-address">${escapeUnitHtml(unit.address)}</p>
      ${mapMarkup}
    </section>
    <footer class="unit-modal-footer">
      <p><strong>Endereço:</strong> ${escapeUnitHtml(unit.address)}<br><strong>Visitas familiares:</strong> ${escapeUnitHtml(unit.visits)}</p>
      <a class="unit-modal-contact" href="index.html#contato">Solicitar orientação para esta unidade <span aria-hidden="true">↗</span></a>
    </footer>
    </div>`;

    unitDetailModal.dataset.returnFocus = trigger ? trigger.dataset.unitOpen : '';
    document.body.dataset.unitModalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    unitDetailModal.showModal();
    const closeButton = unitDetailModal.querySelector('[data-close-unit-modal]');
    if (closeButton) closeButton.focus();
  }

  unitDetailModal?.querySelector('[data-close-unit-modal]')?.addEventListener('click', () => {
    if (unitDetailModal.open) unitDetailModal.close();
  });

  unitDetailModal?.addEventListener('click', (event) => {
    if (event.target === unitDetailModal) unitDetailModal.close();
  });

  unitDetailModal?.addEventListener('close', () => {
    document.body.style.overflow = document.body.dataset.unitModalOverflow || '';
    delete document.body.dataset.unitModalOverflow;
    const returnFocusId = unitDetailModal.dataset.returnFocus;
    if (returnFocusId) unitList.querySelector(`[data-unit-open="${returnFocusId}"]`)?.focus();
    delete unitDetailModal.dataset.returnFocus;
  });

  unitDetailModal?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      unitDetailModal.close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusableElements = Array.from(unitDetailModal.querySelectorAll('button:not([disabled]), a[href], iframe'))
      .filter((element) => element.getClientRects().length > 0);
    if (!focusableElements.length) {
      event.preventDefault();
      return;
    }
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });

  renderUnitCards();
}

const pixButton = document.querySelector('[data-copy-pix]');

if (pixButton) {
  const pixKey = pixButton.dataset.pixKey ? pixButton.dataset.pixKey.trim() : '';
  const pixFeedback = document.querySelector('[data-pix-feedback]');
  const pixDisplay = document.querySelector('[data-pix-display]');

  if (pixKey) {
    pixButton.disabled = false;
    if (pixDisplay) pixDisplay.textContent = pixKey;

    pixButton.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(pixKey);
          } catch (error) {
            copyPixWithSelection(pixKey);
          }
        } else {
          copyPixWithSelection(pixKey);
        }
        pixButton.textContent = 'Chave PIX copiada!';
        pixButton.classList.add('is-copied');
        if (pixFeedback) pixFeedback.textContent = 'Chave PIX copiada!';
        window.setTimeout(() => {
          pixButton.textContent = 'Copiar chave PIX';
          pixButton.classList.remove('is-copied');
        }, 2400);
      } catch (error) {
        if (pixFeedback) pixFeedback.textContent = 'Não foi possível copiar automaticamente. Selecione e copie a chave PIX manualmente.';
      }
    });
  } else if (pixFeedback) {
    pixFeedback.textContent = 'A chave PIX oficial ainda não foi cadastrada. O botão será ativado quando os dados forem confirmados.';
  }
}

function copyPixWithSelection(value) {
  const temporaryInput = document.createElement('textarea');
  temporaryInput.value = value;
  temporaryInput.setAttribute('readonly', '');
  temporaryInput.style.position = 'fixed';
  temporaryInput.style.opacity = '0';
  document.body.appendChild(temporaryInput);

  try {
    temporaryInput.select();
    if (!document.execCommand('copy')) throw new Error('Clipboard copy command was rejected.');
  } finally {
    temporaryInput.remove();
  }
}
