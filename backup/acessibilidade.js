// Módulo de movimento e acessibilidade: sincroniza preferências, revelações e luz reativa.
(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionControls = Array.from(document.querySelectorAll("[data-force-motion]"));
  const motionStatus = document.querySelector("[data-motion-status]");
  const motionDemoIndicator = document.querySelector("[data-motion-demo-indicator]");
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const hero = document.querySelector(".accessibility-hero");
  const statusFont = document.querySelector("[data-status-font]");
  const statusContrast = document.querySelector("[data-status-contrast]");
  const statusMotion = document.querySelector("[data-status-motion]");
  const signal = document.querySelector(".hero-signal");
  let lastDemoReduced = null;

  root.classList.add("motion-ready");

  // Movimento visual: aplica entradas em cascata pelo momento em que entram na tela.
  function revealElement(element) {
    element.classList.add("active");
  }

  function shouldReduceMotion() {
    return root.classList.contains("reduced-motion")
      || (reducedMotion.matches
        && !root.classList.contains("motion-preference-overridden")
        && !root.classList.contains("force-motion"));
  }

  // Demonstração local: respeita tanto o controle do portal quanto a preferência do sistema.
  function shouldReduceDemoMotion() {
    return root.classList.contains("reduced-motion") || reducedMotion.matches;
  }

  // Preferências: mantém o indicador estático ao reduzir movimento e sincroniza os estados da Hero.
  function syncMotionControls() {
    const reducedForDemo = shouldReduceDemoMotion();
    const motionTrack = motionDemoIndicator ? motionDemoIndicator.closest(".motion-demo-track") : null;
    if (motionDemoIndicator && motionTrack) {
      if (reducedForDemo) {
        motionDemoIndicator.classList.remove("is-playing");
        motionTrack.classList.add("is-reduced");
      } else {
        motionTrack.classList.remove("is-reduced");
      }
    }
    if (motionStatus && lastDemoReduced !== reducedForDemo) {
      motionStatus.textContent = reducedForDemo
        ? "Redução de movimento ativa; a demonstração será estática e instantânea. Nenhuma informação depende da animação."
        : "Movimento natural ativo; nenhuma informação depende da animação.";
    }
    lastDemoReduced = reducedForDemo;
    if (statusMotion) statusMotion.textContent = shouldReduceMotion() ? "Reduzido" : "Natural";
    if (statusContrast) statusContrast.textContent = root.classList.contains("high-contrast") ? "Alto" : "Padrão";
    if (statusFont) {
      const fontLevel = root.dataset.fontSize || "normal";
      statusFont.textContent = fontLevel === "large" ? "Grande" : (fontLevel === "medium" ? "Média" : "Normal");
    }
  }

  // Estado de acessibilidade: acompanha mudanças de preferências e mantém as revelações seguras.
  if ("MutationObserver" in window) {
    const preferenceObserver = new MutationObserver(() => {
      syncMotionControls();
      if (root.classList.contains("reduced-motion")) {
        if (observer) observer.disconnect();
        reveals.forEach(revealElement);
      }
    });
    preferenceObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-font-size"]
    });
  }

  // Entrada em cena: revela os blocos quando alcançam a área central de leitura.
  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement ? entry.target.parentElement.children : [])
          .filter((item) => item.matches(".reveal"));
        const position = Math.max(0, siblings.indexOf(entry.target));
        // Cadência dos grupos: combina o passo de 180 ms com a abertura coreografada da Hero.
        const staggerDelay = Math.min(position * 180, 900);
        const heroDelay = entry.target.matches(".accessibility-hero-copy")
          ? 140
          : (entry.target.matches(".hero-signal") ? 360 : 0);
        entry.target.style.transitionDelay = `${Math.max(staggerDelay, heroDelay)}ms`;
        revealElement(entry.target);
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -12% 0px" });
  }

  if (shouldReduceMotion() || !observer) {
    reveals.forEach(revealElement);
  } else {
    reveals.forEach((element) => observer.observe(element));
  }

  // Demonstração: repete o deslocamento natural ou mostra um estado estático sem movimento.
  if (motionDemoIndicator) {
    motionDemoIndicator.addEventListener("animationend", (event) => {
      if (event.animationName === "demoSlidePulse") {
        motionDemoIndicator.classList.remove("is-playing");
      }
    });
  }

  motionControls.forEach((control) => {
    if (!control) return;
    control.addEventListener("click", () => {
      const reducedForDemo = shouldReduceDemoMotion();
      const motionTrack = motionDemoIndicator ? motionDemoIndicator.closest(".motion-demo-track") : null;
      if (motionDemoIndicator && motionTrack) {
        motionDemoIndicator.classList.remove("is-playing");
        motionTrack.classList.toggle("is-reduced", reducedForDemo);
        if (!reducedForDemo) {
          void motionDemoIndicator.offsetWidth;
          motionDemoIndicator.classList.add("is-playing");
        }
      }
      if (motionStatus) {
        motionStatus.textContent = reducedForDemo
          ? "Demonstração instantânea: movimento reduzido ativo. Nenhuma informação depende da animação."
          : "Demonstração natural executada: o indicador se desloca e pulsa. Nenhuma informação depende da animação.";
      }
    });
  });

  const updateSystemMotion = () => {
    if (shouldReduceMotion()) {
      reveals.forEach(revealElement);
    }
    syncMotionControls();
  };

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", updateSystemMotion);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(updateSystemMotion);
  }

  syncMotionControls();

  // Luz interativa: posiciona a iluminação sem substituí-la por conteúdo essencial.
  if (hero) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      hero.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
      if (signal) {
        const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;
        signal.style.setProperty("--signal-x", `${positionX * 8}px`);
        signal.style.setProperty("--signal-y", `${positionY * 6}px`);
      }
    });
    hero.addEventListener("pointerleave", () => {
      if (signal) {
        signal.style.setProperty("--signal-x", "0");
        signal.style.setProperty("--signal-y", "0");
      }
    });
  }

  document.querySelectorAll(".flashlight-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    });
  });
})();
