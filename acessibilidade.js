// Módulo de movimento: controla revelações, luz reativa e demonstração manual.
(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionControls = Array.from(document.querySelectorAll("[data-force-motion]"));
  const motionStatus = document.querySelector("[data-motion-status]");
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const hero = document.querySelector(".accessibility-hero");
  const statusFont = document.querySelector("[data-status-font]");
  const statusContrast = document.querySelector("[data-status-contrast]");
  const statusMotion = document.querySelector("[data-status-motion]");
  const signal = document.querySelector(".hero-signal");

  root.classList.add("motion-ready");

  // Movimento visual: aplica entradas em cascata pelo momento em que entram na tela.
  function revealElement(element) {
    element.classList.add("active");
  }

  function shouldReduceMotion() {
    return reducedMotion.matches && !root.classList.contains("force-motion");
  }

  function syncMotionControls() {
    const forced = root.classList.contains("force-motion");
    motionControls.forEach((control) => {
      control.setAttribute("aria-pressed", String(forced));
      control.setAttribute(
        "aria-label",
        forced ? "Desativar demonstração de movimento" : "Ativar demonstração de movimento"
      );
      if (control.tagName === "BUTTON" && control.querySelector("span")) {
        control.querySelector("span").textContent = forced ? "Demo ativa" : "Demo de movimento";
      } else if (control.tagName === "BUTTON" && !control.querySelector("span")) {
        control.textContent = forced ? "Movimento ativo" : "Movimento";
      }
    });
    if (motionStatus) {
      if (forced) {
        motionStatus.textContent = "Demonstração ativa. O movimento pode ser desativado a qualquer momento.";
      } else if (reducedMotion.matches) {
        motionStatus.textContent = "Preferência de movimento reduzido respeitada.";
      } else {
        motionStatus.textContent = "Movimento natural ativo; nenhuma informação depende da animação.";
      }
      if (statusMotion) statusMotion.textContent = forced ? "Ativo" : (reducedMotion.matches ? "Reduzido" : "Natural");
      if (statusContrast) statusContrast.textContent = root.classList.contains("high-contrast") ? "Alto" : "Padrão";
      if (statusFont) {
        const fontLevel = root.dataset.fontSize || "normal";
        statusFont.textContent = fontLevel === "large" ? "Grande" : (fontLevel === "medium" ? "Média" : "Normal");
      }
    }
  }

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement ? entry.target.parentElement.children : [])
          .filter((item) => item.matches(".reveal"));
        const position = Math.max(0, siblings.indexOf(entry.target));
        entry.target.style.transitionDelay = `${Math.min(position * 80, 560)}ms`;
        revealElement(entry.target);
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
  }

  if (shouldReduceMotion() || !observer) {
    reveals.forEach(revealElement);
  } else {
    reveals.forEach((element) => observer.observe(element));
  }

  // Movimento sensorial: cada controle alterna demonstração sem alterar o conteúdo.
  motionControls.forEach((control) => {
    control.addEventListener("click", () => {
      const forced = root.classList.toggle("force-motion");
      if (forced) {
        reveals.forEach((element) => {
          element.classList.remove("active");
          element.style.removeProperty("transition-delay");
          if (observer) observer.observe(element);
        });
      } else if (shouldReduceMotion()) {
        reveals.forEach(revealElement);
      }
      syncMotionControls();

      // Estado vivo: mantém o painel do hero alinhado aos controles persistentes da barra.
      if ("MutationObserver" in window) {
        const preferenceObserver = new MutationObserver(() => syncMotionControls());
        preferenceObserver.observe(root, {
          attributes: true,
          attributeFilter: ["class", "data-font-size"]
        });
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
