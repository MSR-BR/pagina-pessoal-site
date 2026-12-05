(() => {
const header = document.querySelector("[data-site-header]");
const nav = document.querySelector(".primary-nav");
const toggle = document.querySelector(".menu-toggle");
const menus = [...document.querySelectorAll(".menu-group")];
const progress = document.querySelector(".page-progress span");
const pageParams = new URLSearchParams(window.location.search);
const theme = pageParams.get("theme") || "oxide-monograph";
const navVariant = pageParams.get("nav") || "original-cascade";
const hasThemeOverride = pageParams.has("theme");
const hasNavOverride = pageParams.has("nav");

document.documentElement.dataset.theme = theme;
document.documentElement.dataset.nav = navVariant;

function closeMenus(except) {
  menus.forEach((menu) => {
    if (menu !== except && !menu.contains(except) && !except?.contains(menu)) menu.open = false;
  });
}

menus.forEach((menu) => {
  menu.addEventListener("toggle", () => {
    if (menu.open) closeMenus(menu);
  });
});

toggle?.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  toggle.setAttribute("aria-expanded", String(open));
  if (!open) closeMenus();
});

document.addEventListener("click", (event) => {
  if (!nav?.contains(event.target) && !toggle?.contains(event.target)) {
    closeMenus();
    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeMenus();
  document.body.classList.remove("nav-open");
  toggle?.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-nav-link]").forEach((link) => {
  const target = new URL(link.href, window.location.href);
  const current = window.location.pathname.replace(/index\.html$/, "");
  if (target.pathname === current) link.setAttribute("aria-current", "page");
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");
    closeMenus();
  });
});

document.querySelectorAll("a[href]").forEach((link) => {
  const target = new URL(link.href, window.location.href);
  if (target.origin === window.location.origin && !["/pagina-pessoal-site/templates/", "/pagina-pessoal-site/menus/"].includes(target.pathname)) {
    if (hasThemeOverride) target.searchParams.set("theme", theme);
    if (hasNavOverride) target.searchParams.set("nav", navVariant);
    link.href = `${target.pathname}${target.search}${target.hash}`;
  }
  if (link.protocol === "http:" || link.protocol === "https:") {
    if (link.hostname !== window.location.hostname) {
      link.target = link.target || "_blank";
      link.rel = `${link.rel || ""} noopener`.trim();
    }
  }
});

document.querySelectorAll("[data-profile-expand]").forEach((button) => {
  const profile = button.previousElementSibling;
  if (!profile?.classList.contains("wp-block-media-text")) return;
  button.addEventListener("click", () => {
    const expanded = profile.classList.toggle("is-expanded");
    button.classList.toggle("is-expanded", expanded);
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-label", expanded ? "Collapse profile text" : "Expand profile text");
  });
});

function updateScrollState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
}

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });
})();

