/**
 * Injects shared layout and wires navigation UI.
 */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (header && window.SiteLayout) {
    header.innerHTML = SiteLayout.renderNav();
    initNav(header);
  }

  if (footer && window.SiteLayout) {
    footer.innerHTML = SiteLayout.renderFooter();
  }
});

function initNav(header) {
  const toggle = header.querySelector(".nav-toggle");
  const nav = header.querySelector(".site-nav");
  if (!toggle || !nav) return;

  const mq = window.matchMedia("(max-width: 767px)");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("nav-open", open);
    document.documentElement.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function closeNav() {
    setOpen(false);
  }

  toggle.addEventListener("click", () => {
    const next = !nav.classList.contains("is-open");
    setOpen(next);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mq.matches) closeNav();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
      toggle.focus();
    }
  });

  mq.addEventListener("change", (e) => {
    if (!e.matches) closeNav();
  });
}
