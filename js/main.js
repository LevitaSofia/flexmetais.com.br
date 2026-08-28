/**
 * Flex Comércio de Metais — Script Principal
 * Identidade Visual Premium, Integração de Catálogo e WhatsApp
 */

const SITE_CONFIG = {
  companyName: "Flex Comércio de Metais",
  contactName: "Flex Comércio de Metais",
  whatsappNumber: "5516997981491",
  phoneDisplay: "(16) 99798-1491",
  email: "contato@flexmetais.com.br",
  hours: "Segunda a Sexta: 07h30 às 17h30 · Atendimento Rápido",
  address: "Ribeirão Preto e Região · Envios para todo o Brasil",
  region: "Atendimento a Indústrias, Usinagens, Ferramentarias, Serralherias e Manutenção Industrial",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  linkedin: "https://linkedin.com/",
  defaultWhatsappMessage:
    "Olá, vim pelo site da Flex Comércio de Metais e gostaria de solicitar um orçamento de materiais e cortes sob medida.",
};

/**
 * Constrói o link oficial do WhatsApp com mensagem codificada
 */
function buildWhatsappLink(message) {
  const text = message && message.trim() ? message : SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inicializa links de WhatsApp em todos os elementos com a classe .js-whatsapp
  document.querySelectorAll(".js-whatsapp").forEach((el) => {
    const msg = el.getAttribute("data-message");
    el.setAttribute("href", buildWhatsappLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 2. Preenche automaticamente campos dinâmicos no site
  document.querySelectorAll("[data-fill]").forEach((el) => {
    const key = el.getAttribute("data-fill");
    if (SITE_CONFIG[key] !== undefined) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-fill-email]").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll("[data-fill-social]").forEach((el) => {
    const key = el.getAttribute("data-fill-social");
    if (SITE_CONFIG[key]) {
      el.setAttribute("href", SITE_CONFIG[key]);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  // 3. Menu Mobile Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-open", isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Abas da página de materiais
  const tabButtons = document.querySelectorAll(".materials-tabs .tab-btn");
  const tabPanels = document.querySelectorAll(".materials-tabs .tab-panel");
  if (tabButtons.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        tabPanels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const target = document.getElementById(btn.getAttribute("data-tab"));
        if (target) target.classList.add("active");
      });
    });

    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const matchingBtn = document.querySelector(`.tab-btn[data-tab="${hash}"]`);
      if (matchingBtn) matchingBtn.click();
    }
  }

  // 5. Ano atual no rodapé
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 6. Formulário de orçamento (se presente na página)
  const quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    const params = new URLSearchParams(window.location.search);
    const materialParam = params.get("material");
    if (materialParam) {
      const materialSelect = document.getElementById("material");
      if (materialSelect) {
        const optionExists = Array.from(materialSelect.options).some(
          (o) => o.value === materialParam
        );
        if (optionExists) materialSelect.value = materialParam;
      }
    }

    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(quoteForm);
      const lines = [
        "👋 Olá, vim pelo site da Flex Comércio de Metais e gostaria de solicitar um orçamento:",
        `• Nome: ${data.get("nome") || "-"}`,
        `• Empresa: ${data.get("empresa") || "-"}`,
        `• Telefone: ${data.get("telefone") || "-"}`,
        `• E-mail: ${data.get("email") || "-"}`,
        `• Material: ${data.get("material") || "-"}`,
        `• Medidas / Quantidade: ${data.get("medidas") || "-"} | ${data.get("quantidade") || "-"}`,
        `• Detalhes do Projeto: ${data.get("descricao") || "-"}`,
      ];
      window.open(buildWhatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }

  // 7. Lightbox Modal para o Catálogo Institucional (Imagem 2)
  const lightboxTriggers = document.querySelectorAll("[data-lightbox-target]");
  const lightboxModal = document.getElementById("catalog-lightbox");

  if (lightboxModal) {
    const closeBtn = lightboxModal.querySelector(".lightbox-close");
    const backdrop = lightboxModal.querySelector(".lightbox-backdrop");
    const zoomInBtn = lightboxModal.querySelector(".lightbox-zoom-in");
    const zoomOutBtn = lightboxModal.querySelector(".lightbox-zoom-out");
    const lightboxImg = lightboxModal.querySelector(".lightbox-image");

    let currentScale = 1;

    function openLightbox(src) {
      if (src && lightboxImg) {
        lightboxImg.src = src;
      }
      currentScale = 1;
      if (lightboxImg) lightboxImg.style.transform = `scale(1)`;
      lightboxModal.classList.add("is-active");
      lightboxModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightboxModal.classList.remove("is-active");
      lightboxModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      currentScale = 1;
      if (lightboxImg) lightboxImg.style.transform = `scale(1)`;
    }

    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const imgSrc = trigger.getAttribute("data-lightbox-target") || trigger.getAttribute("src") || trigger.getAttribute("href");
        openLightbox(imgSrc);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);

    if (zoomInBtn && lightboxImg) {
      zoomInBtn.addEventListener("click", () => {
        if (currentScale < 2.5) {
          currentScale += 0.25;
          lightboxImg.style.transform = `scale(${currentScale})`;
        }
      });
    }

    if (zoomOutBtn && lightboxImg) {
      zoomOutBtn.addEventListener("click", () => {
        if (currentScale > 0.75) {
          currentScale -= 0.25;
          lightboxImg.style.transform = `scale(${currentScale})`;
        }
      });
    }

    // Tecla ESC fecha o lightbox
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxModal.classList.contains("is-active")) {
        closeLightbox();
      }
    });
  }

  // 8. Cabeçalho compacto ao rolar a página
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    const SCROLL_THRESHOLD = 40;
    let ticking = false;
    const updateHeaderState = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
      ticking = false;
    };
    updateHeaderState();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateHeaderState);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 9. Revelação suave de seções ao entrar na tela (respeita prefers-reduced-motion via CSS)
  const revealTargets = document.querySelectorAll(".reveal");
  if (revealTargets.length) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }
});
