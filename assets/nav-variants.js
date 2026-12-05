(() => {
const params = new URLSearchParams(window.location.search);
const navId = params.get("nav") || "original-cascade";
document.documentElement.dataset.nav = navId;

const link = (label, href) => ({ label, href });
const group = (label, children) => ({ label, children });

const profile = [
  link("About", "/pagina-pessoal-site/about/"),
  link("Team", "/pagina-pessoal-site/team/"),
  link("Full CV", "/pagina-pessoal-site/cv/"),
];

const research = [
  link("Research overview", "/pagina-pessoal-site/research-lines/"),
  link("Magnetocaloric Effect", "/pagina-pessoal-site/magnetocaloric-effect/"),
  link("Metal Complexes", "/pagina-pessoal-site/molecular-magnetism/"),
  link("Research Projects", "/pagina-pessoal-site/projects/"),
  link("Group Meeting", "/pagina-pessoal-site/group-meeting/"),
];

const publications = [
  link("Papers", "/pagina-pessoal-site/papers/"),
  link("Books", "/pagina-pessoal-site/books/"),
  link("Publications overview", "/pagina-pessoal-site/blog-feed/"),
];

const presentLectures = [link("FisExp IV 2026", "/pagina-pessoal-site/fisexp-iv-2026/")];
const pastLectures = [
  link("Thermodynamics", "/pagina-pessoal-site/thermodynamics/"),
  link("Escola UERJ-2024", "/pagina-pessoal-site/escola-uerj-2024/"),
  link("Magnetic Materials", "/pagina-pessoal-site/829-2/"),
  link("FisExp IV – 2020.1", "/pagina-pessoal-site/fisexp-iv-ace/"),
  link("Molecular Magnetism · 2020", "/pagina-pessoal-site/curso-online-magnetismo-molecular-fundamentos-e-aplicacoes-maio-2020/"),
  link("Robotics and Automation", "/pagina-pessoal-site/automacao-e-robotica/"),
  link("MQ1-PG · 2016/1", "/pagina-pessoal-site/mq1-pg-2016-1/"),
  link("Molecular Magnetism · 2012", "/pagina-pessoal-site/lectures-molecular-magnetism/"),
  link("Scientific Writing", "/pagina-pessoal-site/scientific-writing/"),
];

const teaching = [
  link("Lectures overview", "/pagina-pessoal-site/lectures/"),
  link("Videos", "/pagina-pessoal-site/videos/"),
  group("Present", presentLectures),
  group("Past", pastLectures),
];

const tools = [
  link("All software", "/pagina-pessoal-site/software/"),
  link("MAPA", "/pagina-pessoal-site/mapa/"),
  link("QUANTUM", "/pagina-pessoal-site/quantum/"),
  link("TERMO", "/pagina-pessoal-site/livro-interativo-de-termodinamica-para-estudantes-de-fisica/"),
  link("Cardamomo", "/pagina-pessoal-site/cardamomo/"),
  link("Research Starter", "/pagina-pessoal-site/research-starter/"),
  link("Sample for Science", "/pagina-pessoal-site/sample-for-science-mobile/"),
];

const service = [
  link("Editorial", "/pagina-pessoal-site/editorial/"),
  link("Awards", "/pagina-pessoal-site/awards/"),
  link("Invited Talks", "/pagina-pessoal-site/invited-talks/"),
  link("Projects", "/pagina-pessoal-site/projects/"),
  link("News", "/pagina-pessoal-site/news/"),
  link("Organizing committee", "/pagina-pessoal-site/organizing-committee/"),
];

const originalItems = [
  link("Home", "/pagina-pessoal-site/"),
  link("About", "/pagina-pessoal-site/about/"),
  group("Publications", [link("Papers", "/pagina-pessoal-site/papers/"), link("Books", "/pagina-pessoal-site/books/")]),
  link("Team", "/pagina-pessoal-site/team/"),
  group("Software", tools),
  group("Lectures", [link("Videos", "/pagina-pessoal-site/videos/"), group("Present", presentLectures), group("Past", pastLectures)]),
  group("Other activities", service),
];

const academicDomains = [
  link("Home", "/pagina-pessoal-site/"),
  group("Profile", profile),
  group("Research", research),
  group("Publications", publications),
  group("Teaching", teaching),
  group("Tools", tools),
  group("Academic service", service),
];

const megaAtlas = [
  link("Home", "/pagina-pessoal-site/"),
  group("Identity", profile),
  group("Research & Output", research.concat(publications)),
  group("Teaching & Resources", teaching.concat(tools)),
  group("Academic Service", service),
];

const compactIndex = [
  link("Home", "/pagina-pessoal-site/"),
  group("Profile", profile),
  group("Work", research.concat(publications)),
  group("Teaching", teaching),
  group("Index", [group("Tools", tools), group("Academic service", service)]),
];

const researchFirst = [
  link("Home", "/pagina-pessoal-site/"),
  group("Research", research),
  group("Papers & Books", publications),
  link("Team", "/pagina-pessoal-site/team/"),
  group("Teaching", teaching),
  group("Software", tools),
  group("Impact", service),
  link("About", "/pagina-pessoal-site/about/"),
];

const variants = {
  "original-cascade": { items: originalItems },
  "academic-domains": { items: academicDomains },
  "dual-tier": { items: academicDomains, utility: true },
  "mega-atlas": { items: megaAtlas },
  "left-catalogue": { items: academicDomains },
  "section-tabs": {
    items: academicDomains,
    context: [
      link("Profile", "/pagina-pessoal-site/about/"),
      link("Research lines", "/pagina-pessoal-site/research-lines/"),
      link("Latest papers", "/pagina-pessoal-site/papers/"),
      link("Current lecture", "/pagina-pessoal-site/fisexp-iv-2026/"),
      link("Applications", "/pagina-pessoal-site/software-2/"),
      link("Open Library", "/pagina-pessoal-site/open-library/"),
    ],
  },
  "compact-index": { items: compactIndex },
  "research-first": { items: researchFirst, masthead: true },
};

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderItems(items, level = 0) {
  return items.map((item) => {
    if (item.children) {
      return `<details class="menu-group menu-level-${level}" data-menu-level="${level}"><summary>${escapeHtml(item.label)}<span class="menu-chevron" aria-hidden="true"></span></summary><div class="menu-panel">${renderItems(item.children, level + 1)}</div></details>`;
    }
    return `<a href="${item.href}" data-nav-link>${escapeHtml(item.label)}</a>`;
  }).join("");
}

const variant = variants[navId] || variants["original-cascade"];
const header = document.querySelector("[data-site-header]");
const headerInner = header?.querySelector(".header-inner");
const nav = header?.querySelector(".primary-nav");

if (header && nav) {
  header.dataset.navVariant = navId;
  // The official menu is generated once on the server; studies may rearrange it.
  if (navId !== "original-cascade") nav.innerHTML = renderItems(variant.items);

  if (variant.utility && headerInner) {
    const utility = document.createElement("div");
    utility.className = "utility-nav";
    utility.innerHTML = `<span>Physics Institute · Fluminense Federal University</span><div><a href="https://orcid.org/0000-0003-1207-8465">ORCID</a><a href="https://scholar.google.com/">Scholar</a><a href="http://lattes.cnpq.br/7778408024654682">Lattes</a></div>`;
    headerInner.prepend(utility);
  }

  if (variant.context) {
    const context = document.createElement("nav");
    context.className = "context-nav";
    context.setAttribute("aria-label", "Quick access");
    context.innerHTML = variant.context.map((item) => `<a href="${item.href}" data-nav-link>${escapeHtml(item.label)}</a>`).join("");
    header.append(context);
  }

  if (variant.masthead) header.classList.add("has-masthead");
}
})();

