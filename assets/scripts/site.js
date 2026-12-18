/* ==========================================================================
   CLARA | FISIOTERAPIA DOMICILIAR
   Configuração Centralizada dos Dados Reais da Profissional
   --------------------------------------------------------------------------
   IMPORTANTE ANTES DA PUBLICAÇÃO COMERCIAL:
   Substitua os valores de demonstração abaixo pelos dados reais da Clara.
   Todos os elementos marcados com data-clara-* no site são atualizados
   automaticamente a partir deste arquivo.
   ========================================================================== */

window.CLARA_CONFIG = {
  brandName: "CLARA | Fisioterapia Domiciliar",
  professionalName: "Clara [Sobrenome]",
  crefito: "CREFITO-3/[inserir número]",
  education: "Fisioterapia — [Instituição de formação]",
  experience: "Atuação em fisioterapia ortopédica e geriátrica domiciliar particular",
  whatsappNumber: "5511999990000",
  whatsappDisplay: "(11) 99999-0000",
  instagramHandle: "@clara.fisiodomiciliar",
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
  if (drawer) drawer.classList.remove("open");
}

function presetArea(val) {
  const select = document.getElementById("area");
  if (select) select.value = val;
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
  if (!cfg) return;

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

  document.querySelectorAll("[data-wa-message]").forEach((el) => {
    el.setAttribute("href", buildWhatsAppUrl(el.getAttribute("data-wa-message")));
  });
});
