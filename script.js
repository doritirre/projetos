// Associação Maranathá · 2026 · Desenvolvido por Dorimar Cardoso Tirre
// Renderização estruturada: clones templates preservam classes e acessibilidade da marcação original.
if (window.PortalData) {
  const partnerGrid = document.querySelector('[data-partners-grid]');
  const partnerTemplate = document.querySelector('#partner-card-template');
  if (partnerGrid && partnerTemplate) {
    window.PortalData.partners.forEach((partner) => {
      const card = partnerTemplate.content.cloneNode(true);
      card.querySelector('[data-field="index"]').textContent = partner.index;
      card.querySelector('[data-field="description"]').textContent = partner.description;

      const logoLink = card.querySelector('[data-field="logo-link"]');
      logoLink.href = partner.url;
      logoLink.setAttribute('aria-label', partner.label);
      const visitLink = card.querySelector('[data-field="visit"]');
      visitLink.href = partner.url;

      const logoSlot = card.querySelector('[data-field="logo"]');
      logoSlot.replaceChildren();

      let logoContainer = logoSlot;
      if (partner.logoFrame) {
        logoContainer = document.createElement('span');
        logoContainer.className = `partner-logo-frame ${partner.logoFrame}`;
      } else if (partner.logoBackdrop) {
        logoContainer = document.createElement('span');
        logoContainer.className = 'partner-logo-backdrop';
      }

      const image = document.createElement('img');
      image.className = 'partner-logo';
      if (partner.logoClass) partner.logoClass.split(' ').forEach((className) => image.classList.add(className));
      image.src = partner.logo;
      image.alt = partner.alt;
      logoContainer.append(image);
      if (logoContainer !== logoSlot) logoSlot.append(logoContainer);

      if (partner.affiliation) {
        const affiliation = document.createElement('span');
        affiliation.className = 'partner-affiliation';
        affiliation.textContent = partner.affiliation;
        if (partner.affiliationSub) {
          const sub = document.createElement('span');
          sub.className = 'partner-affiliation-sub';
          sub.textContent = partner.affiliationSub;
          affiliation.append(sub);
        }
        logoSlot.append(affiliation);
      }

      partnerGrid.append(card);
    });
  }

  const referenceTemplate = document.querySelector('#partnership-reference-template');
  if (referenceTemplate) {
    document.querySelectorAll('[data-partnership-references]').forEach((grid) => {
      const references = window.PortalData.partnershipReferences[grid.dataset.partnershipReferences] || [];
      references.forEach((reference) => {
        const card = referenceTemplate.content.cloneNode(true);
        if (reference.dark) card.querySelector('[data-field="card"]').classList.add('partnership-logo-card-dark');
        const image = card.querySelector('[data-field="logo"]');
        image.src = reference.logo;
        image.alt = reference.alt;
        card.querySelector('[data-field="title"]').textContent = reference.title;
        card.querySelector('[data-field="description"]').textContent = reference.description;
        grid.append(card);
      });
    });
  }

  const unitsGrid = document.querySelector('[data-units-overview]');
  const unitsTemplate = document.querySelector('#units-overview-template');
  if (unitsGrid && unitsTemplate) {
    window.PortalData.unitsOverview.forEach((item) => {
      const card = unitsTemplate.content.cloneNode(true);
      card.querySelector('[data-field="icon"]').textContent = item.icon;
      card.querySelector('[data-field="title"]').textContent = item.title;
      card.querySelector('[data-field="description"]').textContent = item.description;
      unitsGrid.append(card);
    });
  }

  const indicatorsGrid = document.querySelector('[data-institutional-indicators]');
  const indicatorTemplate = document.querySelector('#institutional-indicator-template');
  if (indicatorsGrid && indicatorTemplate) {
    window.PortalData.institutionalIndicators.forEach((item) => {
      const card = indicatorTemplate.content.cloneNode(true);
      card.querySelector('[data-field="index"]').textContent = item.index;
      card.querySelector('[data-field="value"]').textContent = item.value;
      card.querySelector('[data-field="title"]').textContent = item.title;
      card.querySelector('[data-field="description"]').textContent = item.description;
      indicatorsGrid.append(card);
    });
  }

  // Transparência: renderiza os documentos em listas por categoria e prepara links oficiais quando houver PDF.
  const transparencyTemplate = document.querySelector('#transparency-document-template');
  if (transparencyTemplate) {
    document.querySelectorAll('[data-transparency-list]').forEach((list) => {
      const category = list.dataset.transparencyList;
      window.PortalData.transparencyDocuments
        .filter((document) => document.category === category)
        .forEach((document) => {
          const card = transparencyTemplate.content.cloneNode(true);
          const article = card.querySelector('.portal-document');
          article.dataset.documentCategory = document.category;
          card.querySelector('[data-field="title"]').textContent = document.title;
          card.querySelector('[data-field="description"]').textContent = document.description;
          card.querySelector('[data-field="legalBasis"]').textContent = document.legalBasis;
          card.querySelector('[data-field="validity"]').textContent = document.validity;
          card.querySelector('[data-field="status"]').textContent = document.status;

          const action = card.querySelector('[data-field="action"]');
          if (document.url) {
            action.href = document.url;
            action.textContent = 'Abrir documento';
            action.target = '_blank';
            action.rel = 'noopener noreferrer';
            action.setAttribute('aria-label', `Abrir ${document.title} em nova aba`);
          } else {
            action.href = 'index.html#contato';
            action.textContent = 'Solicitar informação';
          }
          list.append(card);
        });
    });
  }
}

// Módulo da transparência: filtra documentos por categoria e prepara a impressão do resumo institucional.
const documentFilterButtons = document.querySelectorAll('[data-document-filter]');
const documentCount = document.querySelector('[data-document-count]');
const printSummaryButton = document.querySelector('[data-print-summary]');

if (documentFilterButtons.length && documentCount) {
  documentFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.documentFilter;
      let visibleCount = 0;

      documentFilterButtons.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });

      document.querySelectorAll('.portal-document[data-document-category]').forEach((item) => {
        const isVisible = category === 'all' || item.dataset.documentCategory === category;
        item.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      document.querySelectorAll('.portal-group[data-document-category]').forEach((group) => {
        group.hidden = category !== 'all' && group.dataset.documentCategory !== category;
      });

      documentCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'documento listado' : 'documentos listados'}`;
    });
  });
}

if (printSummaryButton) {
  printSummaryButton.addEventListener('click', () => window.print());
}

// Módulo do cabeçalho: mantém o menu acessível e recolhe a navegação durante a rolagem.
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const siteHeader = document.querySelector('.site-header');

// Menu do cabeçalho: fecha o painel e mantém o estado acessível do botão.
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

    if (!isExpanded) {
      const firstMenuItem = siteNav.querySelector('a, button');
      if (firstMenuItem) firstMenuItem.focus();
    }
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    const desktopBreakpoint = 64 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    if (window.innerWidth > desktopBreakpoint) closeMenu();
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

// Módulo Freemind: abre o comunicado na página inicial por chamada explícita, link direto ou primeira visita.
const freemindDialog = document.querySelector('#freemind-announcement');
const isHomePage = window.location.pathname.endsWith('/') || window.location.pathname.endsWith('/index.html');

if (freemindDialog && isHomePage) {
  const freemindSeenKey = 'maranatha_freemind_seen_v1';
  const legacyFreemindSeenKey = 'maranatha_freemind_2026_seen';
  const freemindOpenLinks = document.querySelectorAll('[data-open-freemind-dialog]');
  const originalBodyOverflow = document.body.style.overflow;
  const closeFreemindControls = freemindDialog.querySelectorAll('[data-close-freemind-dialog]');
  const freemindCloseButton = freemindDialog.querySelector('.freemind-dialog-close');
  let freemindReturnFocus = null;
  let freemindWasSeen = false;

  try {
    freemindWasSeen = window.localStorage.getItem(freemindSeenKey) === 'true'
      || window.localStorage.getItem(legacyFreemindSeenKey) === 'true';
  } catch (error) {
    // Sem armazenamento, a janela continua disponível nesta visita.
  }

  // Comunicado Freemind: registra a visualização para evitar nova abertura automática.
  function markFreemindAsSeen() {
    freemindWasSeen = true;
    try {
      window.localStorage.setItem(freemindSeenKey, 'true');
    } catch (error) {
      // A janela continua disponível mesmo sem persistência no navegador.
    }
  }

  // Comunicado Freemind: abre o diálogo somente quando ele existe e mantém o foco acessível.
  function openFreemindDialog(trigger) {
    if (!freemindDialog || freemindDialog.open) return;
    freemindReturnFocus = trigger || document.activeElement;
    document.body.style.overflow = 'hidden';
    freemindDialog.showModal();
    markFreemindAsSeen();
    if (freemindCloseButton) freemindCloseButton.focus();
  }

  // Comunicado Freemind: ao fechar, restaura a rolagem e devolve o foco ao ponto de abertura.
  function closeFreemindDialog() {
    if (!freemindDialog.open) return;
    freemindDialog.close();
    document.body.style.overflow = originalBodyOverflow;
    markFreemindAsSeen();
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
    openFreemindDialog(document.querySelector('.site-header .brand'));
  }

  // A abertura automática ocorre uma vez; nas visitas seguintes, só os gatilhos explícitos abrem o diálogo.
  if (!freemindWasSeen) {
    window.setTimeout(() => {
      if (!freemindWasSeen) openFreemindDialog();
    }, 800);
  }
}

// Módulo do rodapé: atualiza o ano e recolhe as ações rápidas quando o rodapé aparece.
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

// Movimento reduzido: sincroniza os controles, a preferência do sistema e a escolha persistida.
const reducedMotionControls = document.querySelectorAll('[data-reduced-motion]');
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const reducedMotionStorageKey = '@maranatha:reducedMotion';
let reducedMotionEnabled = reducedMotionPreference.matches;
let hasStoredReducedMotionPreference = false;

try {
  const storedReducedMotion = window.localStorage.getItem(reducedMotionStorageKey);
  if (storedReducedMotion === 'true' || storedReducedMotion === 'false') {
    reducedMotionEnabled = storedReducedMotion === 'true';
    hasStoredReducedMotionPreference = true;
  }
} catch (error) {
  // Sem armazenamento, a preferência permanece ativa durante esta visita.
}

function applyReducedMotion(enabled) {
  reducedMotionEnabled = enabled;
  const root = document.documentElement;
  root.classList.toggle('reduced-motion', enabled);
  root.classList.toggle('motion-preference-overridden', hasStoredReducedMotionPreference);
  reducedMotionControls.forEach((control) => {
    control.setAttribute('aria-pressed', String(enabled));
    control.setAttribute('aria-label', enabled ? 'Desativar redução de movimento' : 'Reduzir movimento');
    control.setAttribute('title', enabled ? 'Desativar redução de movimento' : 'Reduzir movimento');
    control.classList.toggle('is-active', enabled);
  });
  document.dispatchEvent(new CustomEvent('reducedmotionchange', { detail: { enabled } }));
}

reducedMotionControls.forEach((control) => {
  control.addEventListener('click', () => {
    hasStoredReducedMotionPreference = true;
    applyReducedMotion(!reducedMotionEnabled);
    try {
      window.localStorage.setItem(reducedMotionStorageKey, String(reducedMotionEnabled));
    } catch (error) {
      // A escolha continua aplicada nesta página sem armazenamento.
    }
  });
});

const syncSystemReducedMotion = (event) => {
  if (!hasStoredReducedMotionPreference) applyReducedMotion(event.matches);
};
if (typeof reducedMotionPreference.addEventListener === 'function') {
  reducedMotionPreference.addEventListener('change', syncSystemReducedMotion);
} else if (typeof reducedMotionPreference.addListener === 'function') {
  reducedMotionPreference.addListener(syncSystemReducedMotion);
}
applyReducedMotion(reducedMotionEnabled);

// Módulo da newsletter: valida e informa de forma acessível que o formulário é demonstrativo.
document.querySelectorAll('[data-newsletter-form]').forEach((newsletterForm) => {
  newsletterForm.noValidate = true;

  const emailInput = newsletterForm.querySelector('[name="email"]');
  const consentInput = newsletterForm.querySelector('[name="consent"]');
  const emailError = newsletterForm.querySelector('[id$="email-error"]');
  const consentError = newsletterForm.querySelector('[id$="consent-error"]');
  const newsletterStatus = newsletterForm.querySelector('[data-newsletter-status]');
  const submitButton = newsletterForm.querySelector('button[type="submit"]');

  const setFieldError = (field, errorElement, hasError) => {
    if (!field || !errorElement) return;
    field.setAttribute('aria-invalid', String(hasError));
    errorElement.hidden = !hasError;
  };

  const validateEmail = () => {
    const isValid = Boolean(emailInput && emailInput.value.trim() && emailInput.validity.valid);
    setFieldError(emailInput, emailError, !isValid);
    return isValid;
  };

  const validateConsent = () => {
    const isValid = Boolean(consentInput && consentInput.checked);
    setFieldError(consentInput, consentError, !isValid);
    return isValid;
  };

  emailInput?.addEventListener('input', () => {
    if (emailInput.getAttribute('aria-invalid') === 'true') validateEmail();
  });
  consentInput?.addEventListener('change', () => {
    if (consentInput.getAttribute('aria-invalid') === 'true') validateConsent();
  });

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailValid = validateEmail();
    const consentValid = validateConsent();
    if (!emailValid) {
      emailInput?.focus();
      return;
    }
    if (!consentValid) {
      consentInput?.focus();
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.textContent = 'Processando...';
    }
    newsletterForm.setAttribute('aria-busy', 'true');

    window.setTimeout(() => {
      newsletterForm.reset();
      setFieldError(emailInput, emailError, false);
      setFieldError(consentInput, consentError, false);
      newsletterForm.removeAttribute('aria-busy');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.setAttribute('aria-busy', 'false');
        submitButton.textContent = 'Quero receber →';
      }
      if (newsletterStatus) {
        newsletterStatus.textContent = 'Obrigado pelo interesse! A inscrição ainda não está disponível. Nenhum dado foi enviado ou armazenado.';
      }
    }, 500);
  });
});

// Módulo de acessibilidade: mantém a escala de texto e o alto contraste entre as páginas.
const fontSizeControls = document.querySelectorAll('[data-font-size]');
const legacyFontToggle = document.querySelector('[data-font-toggle]');
const contrastControls = document.querySelectorAll('[data-high-contrast]');
if (fontSizeControls.length || legacyFontToggle || contrastControls.length) {
  const fontSizeStorageKey = 'maranatha-font-size';
  const contrastStorageKey = 'maranatha-high-contrast';
  const fontSizeLevels = ['normal', 'medium', 'large'];
  let fontSizeLevel = 'normal';
  let highContrastEnabled = false;

  try {
    const storedLevel = window.localStorage.getItem(fontSizeStorageKey);
    if (fontSizeLevels.includes(storedLevel)) fontSizeLevel = storedLevel;
  } catch (error) {
    // Sem armazenamento, o controle funciona durante esta visita.
  }

  try {
    highContrastEnabled = window.localStorage.getItem(contrastStorageKey) === 'true';
  } catch (error) {
    // O contraste continua disponível durante esta visita sem armazenamento.
  }

  // Fonte acessível: aplica o nível selecionado aos estilos e rótulos do controle legado.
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

  // Fonte acessível: atualiza a página e persiste a escolha quando o navegador permite.
  function saveFontSize() {
    updateFontSize();
    try {
      window.localStorage.setItem(fontSizeStorageKey, fontSizeLevel);
    } catch (error) {
      // A alteração vale nesta página, mesmo sem persistência.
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

  // Alto contraste: sincroniza o estado visual com os botões da barra compartilhada.
  function updateHighContrast() {
    document.documentElement.classList.toggle('high-contrast', highContrastEnabled);
    contrastControls.forEach((control) => {
      control.setAttribute('aria-pressed', String(highContrastEnabled));
      control.setAttribute('aria-label', highContrastEnabled
        ? 'Desativar alto contraste'
        : 'Ativar alto contraste');
    });
  }

  contrastControls.forEach((control) => {
    control.addEventListener('click', () => {
      highContrastEnabled = !highContrastEnabled;
      updateHighContrast();
      try {
        window.localStorage.setItem(contrastStorageKey, String(highContrastEnabled));
      } catch (error) {
        // A alteração visual permanece ativa nesta página sem armazenamento.
      }
    });
  });

  if (legacyFontToggle) {
    legacyFontToggle.addEventListener('click', () => {
      fontSizeLevel = fontSizeLevel === 'normal' ? 'large' : 'normal';
      saveFontSize();
    });
  }

  updateFontSize();
  updateHighContrast();
}

// Módulo do carrossel: apresenta o acolhimento terapêutico exclusivo para adultos e a orientação familiar.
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
      eyebrow: 'ACOLHIMENTO TERAPÊUTICO VOLUNTÁRIO · ADULTOS',
      title: 'Acolher',
      emphasis: 'faz diferença.',
      description: 'Oferecemos acolhimento terapêutico voluntário a adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas. Familiares recebem orientação, escuta e informação.'
    },
    {
      eyebrow: 'ORIENTAÇÃO PARA FAMILIARES',
      title: 'Família e afeto.',
      emphasis: 'Laços que apoiam.',
      description: 'Familiares e pessoas próximas recebem escuta, orientação e informação para apoiar quem está em tratamento. O acolhimento terapêutico voluntário é destinado exclusivamente a adultos.'
    },
    {
      eyebrow: 'CADA HISTÓRIA TEM SEU TEMPO',
      title: 'Cada passo',
      emphasis: 'tem seu tempo.',
      description: 'O acolhimento terapêutico voluntário é exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas.'
    },
    {
      eyebrow: 'ESCUTA SEM JULGAMENTO',
      title: 'A escuta abre',
      emphasis: 'novos caminhos.',
      description: 'O acolhimento terapêutico voluntário é exclusivo para adultos. Familiares e pessoas próximas recebem orientação, escuta e informação.'
    },
    {
      eyebrow: 'VÍNCULOS DE CONFIANÇA',
      title: 'Juntos,',
      emphasis: 'há mais apoio.',
      description: 'A rede de apoio fortalece adultos em tratamento; o acolhimento terapêutico voluntário é exclusivo para adultos.'
    }
  ];
  let activeIndex = 0;
  let isPaused = document.documentElement.classList.contains('reduced-motion');
  let isPausedByUser = false;
  let autoplayId;
  let touchStartX;
  let touchStartY;

  // Carrossel: sincroniza o slide visível, os controles e o texto anunciado.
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
      if (isActive) indicator.setAttribute('aria-current', 'true');
      else indicator.removeAttribute('aria-current');
    });
    if (currentSlide) currentSlide.textContent = String(activeIndex + 1).padStart(2, '0');
    if (eyebrow) eyebrow.textContent = slideMessages[activeIndex].eyebrow;
    // O título principal da página permanece estável; o carrossel altera apenas chamadas auxiliares.
    if (description) description.textContent = slideMessages[activeIndex].description;
    if (heroContent) {
      heroContent.classList.remove('is-changing');
      if (!document.documentElement.classList.contains('reduced-motion')) {
        void heroContent.offsetWidth;
        heroContent.classList.add('is-changing');
      }
    }
  }

  // Carrossel: pausa a troca automática durante interação ou navegação fora da página.
  function stopAutoplay() {
    window.clearInterval(autoplayId);
    autoplayId = undefined;
  }

  // Carrossel: retoma a rotação apenas quando há slides e a página está visível.
  function startAutoplay() {
    stopAutoplay();
    if (slides.length && !isPaused && !document.documentElement.classList.contains('reduced-motion')
      && document.visibilityState === 'visible') {
      autoplayId = window.setInterval(() => updateSlide(activeIndex + 1), 3500);
    }
  }

  // Carrossel: atualiza o estado acessível e o ícone do controle de pausa.
  function updatePauseButton() {
    if (!pauseButton) return;
    pauseButton.setAttribute('aria-pressed', String(isPaused));
    const motionReduced = document.documentElement.classList.contains('reduced-motion');
    pauseButton.disabled = motionReduced;
    pauseButton.setAttribute('aria-label', motionReduced
      ? 'Troca automática suspensa pela redução de movimento'
      : (isPaused ? 'Retomar troca automática' : 'Pausar troca automática'));
    const pauseIcon = pauseButton.querySelector('span');
    if (pauseIcon) pauseIcon.textContent = isPaused ? '▶' : 'Ⅱ';
  }

  heroCarousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      updateSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
      startAutoplay();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      updateSlide(event.key === 'Home' ? 0 : slides.length - 1);
      startAutoplay();
    }
  });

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
      isPausedByUser = !isPausedByUser;
      isPaused = isPausedByUser;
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
  document.addEventListener('reducedmotionchange', (event) => {
    isPaused = event.detail.enabled || isPausedByUser;
    stopAutoplay();
    updatePauseButton();
    if (!event.detail.enabled) startAutoplay();
  });
  updatePauseButton();
  startAutoplay();
}

// Módulo do blog: renderiza pautas dos dados e mantém filtros, estados e contador sincronizados.
const blogTopicGrid = document.querySelector('.blog-topic-grid');
const blogTopicTemplate = document.querySelector('#blog-topic-template');

if (window.PortalData && Array.isArray(window.PortalData.blogTopics) && blogTopicGrid && blogTopicTemplate) {
  window.PortalData.blogTopics.forEach((topic) => {
    const card = blogTopicTemplate.content.cloneNode(true);
    const article = card.querySelector('.blog-topic-card');
    const categoryTag = card.querySelector('[data-field="categoryTag"]');
    const readingTime = card.querySelector('[data-field="readingTime"]');
    const number = card.querySelector('[data-field="number"]');
    const title = card.querySelector('[data-field="title"]');
    const summary = card.querySelector('[data-field="summary"]');
    const status = card.querySelector('[data-field="status"]');

    if (!article || !categoryTag || !readingTime || !number || !title || !summary || !status) {
      console.error('O template das pautas do blog não contém todos os campos esperados.');
      return;
    }

    article.dataset.blogCategory = topic.category;
    categoryTag.textContent = topic.categoryLabel;
    if (topic.categoryClass) categoryTag.classList.add(topic.categoryClass);
    readingTime.textContent = topic.readingTime;
    number.textContent = topic.number;
    title.textContent = topic.title;
    summary.textContent = topic.summary;
    status.textContent = topic.status;
    blogTopicGrid.append(card);
  });
}

const blogFilters = document.querySelectorAll('[data-blog-filter]');
const blogArticles = document.querySelectorAll('.blog-topic-card[data-blog-category]');
const blogFilterCount = document.querySelector('[data-blog-filter-count]');

if (blogFilterCount) {
  blogFilterCount.textContent = `${blogArticles.length} ${blogArticles.length === 1 ? 'pauta disponível' : 'pautas disponíveis'}`;
}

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

// Módulo de unidades: mantém clara a modalidade terapêutica adulta e distingue dados operacionais não publicados.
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
  profile: unit.profile || 'Acolhimento terapêutico voluntário exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas.',
  focus: unit.focus || 'Escuta, convivência e apoio à reinserção social.',
  capacity: unit.capacity || 'Informação não publicada',
  monthlyTurnover: unit.monthlyTurnover || 'Informação não publicada',
  programDuration: unit.programDuration || 'Informação não publicada',
  partnerships: unit.partnerships || 'Informação não publicada',
  address: unit.address || 'Endereço não publicado',
  visits: unit.visits || 'Segunda a sexta, das 8h às 17h',
  youtubeId: unit.youtubeId || '',
  activities: unit.activities || [
    'Escuta psicológica e atendimento social',
    'Grupos operativos e de partilha',
    'Oficinas produtivas e laborterapia',
    'Atividades físicas e de autocuidado',
    'Apoio à reinserção familiar da pessoa adulta acolhida'
  ],
  team: unit.team || [
    { role: 'Coordenação Técnica', credential: 'Informação não publicada' },
    { role: 'Psicologia', credential: 'CRP não publicado' },
    { role: 'Serviço Social', credential: 'CRESS não publicado' },
    { role: 'Apoio em Saúde / Enfermagem', credential: 'COREN não publicado' },
    { role: 'Monitores Terapêuticos', credential: 'Informação não publicada' }
  ],
  photos: unit.photos || [
    { src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80',     alt: '', caption: 'Áreas verdes · imagem ilustrativa' },
    { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',     alt: '', caption: 'Convivência · imagem ilustrativa' },
    { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',     alt: '', caption: 'Oficinas · imagem ilustrativa' }
  ]
}));

// Módulo de unidades: protege valores dinâmicos e normaliza termos de busca.
function escapeUnitHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

// Busca de unidades: remove diferenças de acento e caixa antes de comparar os termos.
function normalizeUnitSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

// Módulo de unidades: filtra o diretório, atualiza os cartões e abre os detalhes acessíveis.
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

  // Diretório de unidades: filtra registros e reconstrói os grupos por estado.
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

  // Detalhes da unidade: reafirma a modalidade terapêutica adulta e preserva o retorno de foco ao fechar.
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
    const mapMarkup = unit.address !== 'Endereço não publicado'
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
      : '<div class="unit-modal-map-unavailable">O endereço desta unidade não está publicado para exibir uma rota.</div>';
    const videoMarkup = /^[\w-]{11}$/.test(unit.youtubeId)
      ? `<div class="unit-modal-video-player">
          <iframe src="https://www.youtube-nocookie.com/embed/${escapeUnitHtml(unit.youtubeId)}?cc_load_policy=1&amp;cc_lang_pref=pt" title="Vídeo institucional de ${escapeUnitHtml(unit.name)}, com legendas em português" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          <details class="unit-modal-transcript">
            <summary>Descrição e transcrição textual do vídeo</summary>
            <div id="unit-modal-video-transcript">
              <h3>Descrição</h3>
              <p>Vídeo institucional da ${escapeUnitHtml(unit.name)}. Para o conteúdo audiovisual completo, utilize as legendas disponíveis no player.</p>
              <h3>Transcrição textual</h3>
              <p>Transcrição completa em preparação. Use o botão de legendas do player enquanto ela é publicada.</p>
            </div>
          </details>
        </div>`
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
    <p class="unit-modal-validation">O acolhimento terapêutico voluntário é exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas. Para dados operacionais e cadastrais, consulte a Associação.</p>
    <section class="unit-modal-section" aria-labelledby="unit-modal-metrics-title">
      <h3 id="unit-modal-metrics-title">Resumo operacional</h3>
      <div class="unit-modal-metrics">
        <div><span>Capacidade de acolhimento</span><strong>${escapeUnitHtml(unit.capacity)}</strong></div>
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
      <p><strong>Endereço:</strong> ${escapeUnitHtml(unit.address)}<br><strong>Visitas de familiares:</strong> ${escapeUnitHtml(unit.visits)}</p>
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

  // Diálogo da unidade: mantém fechamento, foco e rolagem sob controle do navegador.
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

// Módulo PIX: só habilita a cópia quando há uma chave oficial cadastrada.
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

// Cópia PIX: alternativa para navegadores sem acesso à API moderna da área de transferência.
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
