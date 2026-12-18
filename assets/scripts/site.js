/* ==========================================================================
   CLARA | FISIOTERAPIA DOMICILIAR
   Configuração Centralizada & Interações do Site
   --------------------------------------------------------------------------
   Para atualizar WhatsApp, CREFITO, Instagram ou e-mail em TODO o site,
   basta alterar o objeto CLARA_CONFIG abaixo.
   ========================================================================== */

window.CLARA_CONFIG = {
  brandName: "CLARA | Fisioterapia Domiciliar",
  whatsappNumber: "5511999990000",
  whatsappDisplay: "(11) 99999-0000",
  instagramHandle: "@clara.fisiodomiciliar",
  email: "contato@clarafisioterapia.com.br",
  crefito: "CREFITO-3/000000-F",
  regions: "Jardins · Vila Nova Conceição · Moema · Higienópolis · Morumbi",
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
  const area = form.querySelector('[name="area"]')?.value || "Fisioterapia Domiciliar";
  const periodo = form.querySelector('[name="periodo"]')?.value || "Flexível";
  const detalhes = (form.querySelector('[name="detalhes"]')?.value || "").trim();
  const origem = form.dataset.origin || "";

  let msg = `Olá! Meu nome é ${nome}.\n`;
  if (origem === "medico") {
    msg += `Sou médico(a) / representante clínico e gostaria de encaminhar ou alinhar um acompanhamento domiciliar particular em *${bairro}*.\n`;
  } else if (origem === "condominio") {
    msg += `Entro em contato pelo condomínio em *${bairro}* sobre atendimento domiciliar particular.\n`;
  } else {
    msg += `Gostaria de informações sobre atendimento domiciliar particular da CLARA Fisioterapia em *${bairro}*.\n`;
  }
  msg += `• Interesse: ${area}\n`;
  msg += `• Período preferido: ${periodo}`;
  if (detalhes) {
    msg += `\n• Observações: ${detalhes}`;
  }

  window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CLARA_CONFIG;
  if (!cfg) return;

  document.querySelectorAll("[data-clara-phone]").forEach((el) => {
    el.textContent = cfg.whatsappDisplay;
  });
  document.querySelectorAll("[data-clara-email]").forEach((el) => {
    el.textContent = cfg.email;
  });
  document.querySelectorAll("[data-clara-instagram]").forEach((el) => {
    el.textContent = cfg.instagramHandle;
  });
  document.querySelectorAll("[data-clara-crefito]").forEach((el) => {
    el.textContent = cfg.crefito;
  });
  document.querySelectorAll("[data-wa-message]").forEach((el) => {
    el.setAttribute("href", buildWhatsAppUrl(el.getAttribute("data-wa-message")));
  });
});
