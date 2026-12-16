(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const newsletter = document.querySelector(".footer-newsletter__form");

  if (newsletter) {
    newsletter.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }

  if (!header || !toggle || !nav) return;

  const setOpen = (open) => {
    header.classList.toggle("is-nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    setOpen(!header.classList.contains("is-nav-open"));
  });

  nav.querySelectorAll(".has-submenu > a").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (window.matchMedia("(min-width: 1100px)").matches) return;
      const parent = link.parentElement;
      if (!parent) return;
      // Allow real destination links to navigate on second tap if already open
      if (!parent.classList.contains("is-open")) {
        event.preventDefault();
        parent.classList.add("is-open");
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();
