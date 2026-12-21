/* ==========================================================================
   CLARA | FISIOTERAPIA DOMICILIAR
   Configuração Centralizada dos Dados Reais da Profissional
   --------------------------------------------------------------------------
   ANTES DA PUBLICAÇÃO COMERCIAL:
   Preencha abaixo o sobrenome, o número exato do CREFITO-3, a instituição de
   formação e os canais oficiais (WhatsApp, e-mail e Instagram).
   Todos os elementos com atributos data-clara-* são atualizados
   automaticamente em todas as páginas do site.
   ========================================================================== */

window.CLARA_CONFIG = {
  brandName: "CLARA | Fisioterapia Domiciliar",
  professionalName: "Clara",                                // Ex.: "Clara Mendes"
  crefito: "CREFITO-3 · São Paulo",                         // Ex.: "CREFITO-3/123456-F"
  education: "Bacharelado em Fisioterapia",                 // Ex.: "Fisioterapia — Universidade de São Paulo"
  experience: "Atendimento particular em fisioterapia ortopédica e geriátrica domiciliar",
  whatsappNumber: "5511999990000",                          // Somente números com DDI + DDD
  whatsappDisplay: "(11) 99999-0000",
  instagramHandle: "@clara.fisiodomiciliar",
  instagramUrl: "https://instagram.com/clara.fisiodomiciliar",
  email: "contato@clarafisioterapia.com.br",
  regions: "Jardins, Vila Nova Conceição, Moema, Higienópolis e Morumbi",
};

function toggleMenu(btn) {
  const drawer = document.getElementById("mobileDrawer");
  if (!drawer) return;
  const isOpen = drawer.classList.toggle("open");
  if (btn) btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
  const drawer = document.getElementById("mobileDrawer");
  const btn = document.querySelector(".menu-toggle");
  if (drawer) drawer.classList.remove("open");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function presetArea(val) {
  const select = document.getElementById("area");
  if (select) select.value = val;
}

function pickNeighborhood(btn, inputId) {
  const input = document.getElementById(inputId || "bairro");
  if (!input || !btn) return;
  input.value = btn.textContent.trim();
  const group = btn.closest(".quick-chips");
  if (group) {
    group.querySelectorAll(".quick-chip").forEach((c) => {
      c.classList.toggle("is-active", c === btn);
    });
  }
  input.focus();
}

function buildWhatsAppUrl(message) {
  const num = (window.CLARA_CONFIG && window.CLARA_CONFIG.whatsappNumber) || "5511999990000";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

function sendWhatsApp(e) {
  e.preventDefault();
  const form = e.target;
  const nome = (form.querySelector('[name="nome"]')?.value || "").trim();
  const bairro = (form.querySelector('[name="bairro"]')?.value || "").trim();
  const area = form.querySelector('[name="area"]')?.value || "Fisioterapia domiciliar";
  const periodo = form.querySelector('[name="periodo"]')?.value || "Flexível";
  const detalhes = (form.querySelector('[name="detalhes"]')?.value || "").trim();
  const origem = form.dataset.origin || "";

  let msg = `Olá, Clara! Meu nome é ${nome}.\n`;
  if (origem === "medico") {
    msg += `Entro em contato sobre acompanhamento domiciliar em ${bairro} (${area}).\n`;
  } else {
    msg += `Gostaria de saber sobre disponibilidade para fisioterapia domiciliar em ${bairro}.\n`;
    msg += `• Área: ${area}\n`;
  }
  msg += `• Período preferido: ${periodo}`;
  if (detalhes) {
    msg += `\n• Detalhes: ${detalhes}`;
  }

  window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CLARA_CONFIG;
  if (cfg) {
    const map = [
      ["[data-clara-name]", cfg.professionalName],
      ["[data-clara-crefito]", cfg.crefito],
      ["[data-clara-education]", cfg.education],
      ["[data-clara-experience]", cfg.experience],
      ["[data-clara-phone]", cfg.whatsappDisplay],
      ["[data-clara-email]", cfg.email],
      ["[data-clara-instagram]", cfg.instagramHandle],
    ];

    map.forEach(([sel, val]) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.textContent = val;
      });
    });

    document.querySelectorAll("[data-clara-email-link]").forEach((el) => {
      el.setAttribute("href", `mailto:${cfg.email}`);
    });

    document.querySelectorAll("[data-clara-instagram-link]").forEach((el) => {
      el.setAttribute("href", cfg.instagramUrl || `https://instagram.com/${cfg.instagramHandle.replace(/^@/, "")}`);
    });

    document.querySelectorAll("[data-wa-message]").forEach((el) => {
      el.setAttribute("href", buildWhatsAppUrl(el.getAttribute("data-wa-message")));
    });
  }

  // Close mobile drawer on Escape
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeMenu();
  });

  // Sync neighborhood chip active state on manual input
  document.querySelectorAll(".quick-chips").forEach((group) => {
    const targetId = group.getAttribute("data-target-input") || "bairro";
    const input = document.getElementById(targetId);
    if (!input) return;
    input.addEventListener("input", () => {
      const val = input.value.trim().toLowerCase();
      group.querySelectorAll(".quick-chip").forEach((c) => {
        c.classList.toggle("is-active", c.textContent.trim().toLowerCase() === val);
      });
    });
  });

  // Subtle header elevation + discreet floating WhatsApp CTA on scroll
  const header = document.querySelector(".site-header");
  const waFloat = document.querySelector(".wa-float");
  const updateScrollUI = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (waFloat) waFloat.classList.toggle("is-visible", y > 460);
  };
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  // Active navigation scroll-spy for single-page anchor nav (index.html)
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]')).filter(
    (a) => !a.classList.contains("nav-cta")
  );
  if (navAnchors.length > 0 && "IntersectionObserver" in window) {
    const pairs = navAnchors
      .map((a) => ({ link: a, target: document.querySelector(a.getAttribute("href")) }))
      .filter((p) => p.target);

    const observer = new IntersectionObserver(
      (entries) => {
        if ((window.scrollY || window.pageYOffset || 0) <= 120) {
          pairs.forEach((p) => p.link.classList.remove("active"));
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            pairs.forEach((p) => p.link.classList.toggle("active", p.target === entry.target));
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );
    pairs.forEach((p) => observer.observe(p.target));

    window.addEventListener(
      "scroll",
      () => {
        if ((window.scrollY || window.pageYOffset || 0) <= 120) {
          pairs.forEach((p) => p.link.classList.remove("active"));
        }
      },
      { passive: true }
    );
  }
});
