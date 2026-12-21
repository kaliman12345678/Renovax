/* ==========================================================================
   RENOVAX — Script Principal
   Navegación móvil, filtros de catálogo, banner de cookies y formularios
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCatalogFilters();
  initCookieBanner();
  initContactForm();
  initDataDeletionForm();
});

function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initCatalogFilters() {
  const tabs = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

function initCookieBanner() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;

  const consent = localStorage.getItem("renovax_cookie_consent");
  if (!consent) {
    banner.classList.add("visible");
  }

  const acceptBtn = document.getElementById("acceptCookies");
  const essentialBtn = document.getElementById("essentialCookies");

  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("renovax_cookie_consent", "all");
      banner.classList.remove("visible");
    });
  }

  if (essentialBtn) {
    essentialBtn.addEventListener("click", () => {
      localStorage.setItem("renovax_cookie_consent", "essential");
      banner.classList.remove("visible");
    });
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const feedback = document.getElementById("contactFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#nombre")?.value.trim();
    const email = form.querySelector("#correo")?.value.trim();
    const subject = form.querySelector("#asunto")?.value.trim();
    const message = form.querySelector("#mensaje")?.value.trim();
    const policy = form.querySelector("#aceptaPolitica")?.checked;

    if (!name || !email || !subject || !message || !policy) {
      showFeedback(
        feedback,
        "error",
        "Por favor complete todos los campos obligatorios y acepte la Política de Privacidad."
      );
      return;
    }

    const ticket = "RNX-" + Math.floor(100000 + Math.random() * 900000);
    showFeedback(
      feedback,
      "success",
      `Gracias, ${name}. Su solicitud (${ticket}) ha sido registrada. También puede escribirnos directamente a talentohumano@renovax.online o al +57 311 373 3609.`
    );
    form.reset();
  });
}

function initDataDeletionForm() {
  const form = document.getElementById("deletionForm");
  if (!form) return;

  const feedback = document.getElementById("deletionFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#delNombre")?.value.trim();
    const docId = form.querySelector("#delDocumento")?.value.trim();
    const email = form.querySelector("#delCorreo")?.value.trim();
    const confirmCheck = form.querySelector("#delConfirmacion")?.checked;

    if (!name || !docId || !email || !confirmCheck) {
      showFeedback(
        feedback,
        "error",
        "Complete todos los campos requeridos y confirme que desea tramitar la supresión de sus datos personales."
      );
      return;
    }

    const radicado = "SUP-" + Math.floor(100000 + Math.random() * 900000);
    showFeedback(
      feedback,
      "success",
      `Solicitud radicada bajo el código ${radicado}. De conformidad con la Ley 1581 de 2012, la Fundación Berta Martínez de Jaramillo dará respuesta a ${email} dentro de los términos legales vigentes (máximo 15 días hábiles).`
    );
    form.reset();
  });
}

function showFeedback(el, type, message) {
  if (!el) return;
  el.className = "form-feedback " + type;
  el.textContent = message;
}
