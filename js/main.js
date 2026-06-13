const themes = [
  { id: "obsidian", name: "Obsidian", dot1: "#FF4D2D", dot2: "#5555D8", desc: "Burnt ember · Midnight indigo", vars: { "--a1": "#FF4D2D", "--a-r": "255", "--a-g": "77", "--a-b": "45", "--a2": "#5555D8", "--b-r": "85", "--b-g": "85", "--b-b": "216", "--bg-layer1": "rgba(255,77,45,0.16)", "--bg-layer2": "rgba(40,40,180,0.18)", "--bg-layer3": "rgba(255,140,30,0.05)", "--bg-dark1": "#080710", "--bg-dark2": "#0a0818", "--bg-dark3": "#0c091c", "--bg-dark4": "#07080e", "--orb1": "rgba(255,77,45,0.13)", "--orb2": "rgba(40,40,200,0.16)", "--orb3": "rgba(255,140,30,0.05)" } },
  { id: "arctic", name: "Arctic", dot1: "#4FC3F7", dot2: "#7C3AED", desc: "Glacial cyan · Polar violet", vars: { "--a1": "#4FC3F7", "--a-r": "79", "--a-g": "195", "--a-b": "247", "--a2": "#7C3AED", "--b-r": "124", "--b-g": "58", "--b-b": "237", "--bg-layer1": "rgba(30,140,230,0.14)", "--bg-layer2": "rgba(80,25,200,0.18)", "--bg-layer3": "rgba(150,210,255,0.04)", "--bg-dark1": "#05080f", "--bg-dark2": "#070a18", "--bg-dark3": "#08091c", "--bg-dark4": "#04070d", "--orb1": "rgba(40,150,240,0.12)", "--orb2": "rgba(90,30,210,0.15)", "--orb3": "rgba(140,200,255,0.04)" } },
  { id: "emerald", name: "Emerald", dot1: "#00D18C", dot2: "#D4A017", desc: "Liquid malachite · Aged gold", vars: { "--a1": "#00D18C", "--a-r": "0", "--a-g": "209", "--a-b": "140", "--a2": "#D4A017", "--b-r": "212", "--b-g": "160", "--b-b": "23", "--bg-layer1": "rgba(0,180,115,0.14)", "--bg-layer2": "rgba(150,100,10,0.18)", "--bg-layer3": "rgba(0,255,160,0.04)", "--bg-dark1": "#030e08", "--bg-dark2": "#081208", "--bg-dark3": "#061410", "--bg-dark4": "#030c07", "--orb1": "rgba(0,195,120,0.12)", "--orb2": "rgba(160,105,8,0.16)", "--orb3": "rgba(0,240,150,0.04)" } },
  { id: "aurum", name: "Aurum", dot1: "#E8B84B", dot2: "#C05050", desc: "Liquid gold · Vermillion lacquer", vars: { "--a1": "#E8B84B", "--a-r": "232", "--a-g": "184", "--a-b": "75", "--a2": "#C05050", "--b-r": "192", "--b-g": "80", "--b-b": "80", "--bg-layer1": "rgba(200,155,25,0.16)", "--bg-layer2": "rgba(160,50,50,0.16)", "--bg-layer3": "rgba(255,210,80,0.04)", "--bg-dark1": "#0d0c07", "--bg-dark2": "#150e06", "--bg-dark3": "#130f07", "--bg-dark4": "#0b0a05", "--orb1": "rgba(210,160,30,0.12)", "--orb2": "rgba(175,55,55,0.14)", "--orb3": "rgba(255,205,55,0.04)" } },
  { id: "sakura", name: "Sakura", dot1: "#FF6B9D", dot2: "#5BC8C8", desc: "Cherry blossom · Jade river", vars: { "--a1": "#FF6B9D", "--a-r": "255", "--a-g": "107", "--a-b": "157", "--a2": "#5BC8C8", "--b-r": "91", "--b-g": "200", "--b-b": "200", "--bg-layer1": "rgba(230,60,120,0.14)", "--bg-layer2": "rgba(40,160,160,0.16)", "--bg-layer3": "rgba(255,180,210,0.04)", "--bg-dark1": "#0e0809", "--bg-dark2": "#0c0f0f", "--bg-dark3": "#0f0910", "--bg-dark4": "#0b0709", "--orb1": "rgba(245,70,130,0.12)", "--orb2": "rgba(45,175,175,0.14)", "--orb3": "rgba(255,170,200,0.04)" } },
  { id: "amethyst", name: "Amethyst", dot1: "#A78BFA", dot2: "#F59E0B", desc: "Deep amethyst · Saffron ember", vars: { "--a1": "#A78BFA", "--a-r": "167", "--a-g": "139", "--a-b": "250", "--a2": "#F59E0B", "--b-r": "245", "--b-g": "158", "--b-b": "11", "--bg-layer1": "rgba(110,70,230,0.14)", "--bg-layer2": "rgba(180,110,5,0.18)", "--bg-layer3": "rgba(200,180,255,0.04)", "--bg-dark1": "#08070f", "--bg-dark2": "#0e0b06", "--bg-dark3": "#0d0a1a", "--bg-dark4": "#07060d", "--orb1": "rgba(120,75,240,0.12)", "--orb2": "rgba(190,115,5,0.15)", "--orb3": "rgba(185,155,255,0.05)" } },
  { id: "copper", name: "Copper", dot1: "#E07B39", dot2: "#3B82C4", desc: "Oxidised copper · Cerulean steel", vars: { "--a1": "#E07B39", "--a-r": "224", "--a-g": "123", "--a-b": "57", "--a2": "#3B82C4", "--b-r": "59", "--b-g": "130", "--b-b": "196", "--bg-layer1": "rgba(190,95,30,0.16)", "--bg-layer2": "rgba(35,100,175,0.18)", "--bg-layer3": "rgba(255,155,70,0.05)", "--bg-dark1": "#0e0904", "--bg-dark2": "#05080e", "--bg-dark3": "#100a05", "--bg-dark4": "#0c0804", "--orb1": "rgba(200,100,32,0.12)", "--orb2": "rgba(35,105,185,0.15)", "--orb3": "rgba(255,145,55,0.05)" } },
  { id: "pearl", name: "Pearl", dot1: "#D4D8E2", dot2: "#A8856A", desc: "Lunar pearl · Cognac warmth", vars: { "--a1": "#D4D8E2", "--a-r": "212", "--a-g": "216", "--a-b": "226", "--a2": "#A8856A", "--b-r": "168", "--b-g": "133", "--b-b": "106", "--bg-layer1": "rgba(180,185,210,0.10)", "--bg-layer2": "rgba(130,95,65,0.16)", "--bg-layer3": "rgba(240,242,248,0.04)", "--bg-dark1": "#09090e", "--bg-dark2": "#0d0a08", "--bg-dark3": "#0c0c13", "--bg-dark4": "#08090d", "--orb1": "rgba(170,175,205,0.09)", "--orb2": "rgba(140,100,70,0.14)", "--orb3": "rgba(225,228,238,0.05)" } },
  { id: "crimson", name: "Crimson", dot1: "#E53E5C", dot2: "#00C896", desc: "Deep crimson · Viridian contrast", vars: { "--a1": "#E53E5C", "--a-r": "229", "--a-g": "62", "--a-b": "92", "--a2": "#00C896", "--b-r": "0", "--b-g": "200", "--b-b": "150", "--bg-layer1": "rgba(210,35,65,0.15)", "--bg-layer2": "rgba(0,150,110,0.14)", "--bg-layer3": "rgba(255,100,120,0.04)", "--bg-dark1": "#0f0608", "--bg-dark2": "#040d0a", "--bg-dark3": "#100709", "--bg-dark4": "#0c0507", "--orb1": "rgba(220,38,70,0.12)", "--orb2": "rgba(0,165,115,0.13)", "--orb3": "rgba(255,85,110,0.04)" } },
  { id: "ocean", name: "Ocean", dot1: "#06B6D4", dot2: "#F97316", desc: "Abyssal teal · Bioluminescent orange", vars: { "--a1": "#06B6D4", "--a-r": "6", "--a-g": "182", "--a-b": "212", "--a2": "#F97316", "--b-r": "249", "--b-g": "115", "--b-b": "22", "--bg-layer1": "rgba(5,155,185,0.14)", "--bg-layer2": "rgba(200,85,10,0.16)", "--bg-layer3": "rgba(100,230,245,0.04)", "--bg-dark1": "#040c10", "--bg-dark2": "#100806", "--bg-dark3": "#060e12", "--bg-dark4": "#040b0d", "--orb1": "rgba(5,165,195,0.12)", "--orb2": "rgba(210,90,10,0.14)", "--orb3": "rgba(80,225,242,0.05)" } },
];

const projects = [
  {
    id: 1,
    number: "001",
    category: "AI / Healthcare",
    title: "Dementia Detection and Monitoring Platform",
    description:
      "Developed a web-based platform called CogniCare to support dementia patients through MMSE-based cognitive assessments and progress tracking. The system includes secure authentication, doctor dashboards, severity prediction with Flask, and interactive games like Sudoku and Tic-Tac-Toe.",
    tech: ["Machine Learning", "HTML", "JS", "CSS", "MongoDB", "Express", "NodeJS", "Flask"],
    link: "mailto:pavithrarajeev.b22cs2144@mbcet.ac.in?subject=Dementia%20platform%20project",
    live: "",
    highlights: [
      "MMSE-based cognitive assessment workflow",
      "Secure authentication for patients and doctors",
      "Flask-integrated machine learning severity prediction",
      "Interactive mental ability games and doctor insights",
    ],
  },
  {
    id: 2,
    number: "002",
    category: "Machine Learning",
    title: "Customer Churn Prediction",
    description:
      "Developed a machine learning pipeline using Telco dataset to predict customer churn with Logistic Regression, Random Forest, and Gradient Boosting. Performed EDA, feature engineering, label encoding, scaling, hyperparameter tuning, and feature importance analysis.",
    tech: ["Machine Learning", "Logistic Regression", "Gradient Boosting", "Random Forest"],
    link: "https://colab.research.google.com/drive/1EBwu2VBLkzWwz7b-U8qnRBDqTRgzcETK?usp=sharing",
    live: "",
    highlights: [
      "Telco customer churn prediction pipeline",
      "EDA, label encoding, scaling, and feature engineering",
      "Logistic Regression, Random Forest, Gradient Boosting",
      "Improved accuracy and ROC-AUC through tuning",
    ],
  },
];

let activeRoute = "home";
let activeFilter = "All";
let activeLabId = 1;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function applyTheme(theme) {
  Object.entries(theme.vars).forEach(([key, value]) => {
    document.documentElement.style.setProperty(key, value);
  });
  $(".theme-name").textContent = theme.name;
  $(".theme-orb").style.background = `radial-gradient(circle at 38% 35%, ${theme.dot1} 0%, ${theme.dot2} 55%, rgba(0,0,0,0.5) 100%)`;
}

function initThemes() {
  const panel = $(".theme-panel");
  panel.innerHTML = `
    <div class="theme-panel-head"><small>Colour Theme</small><span>10 luxury palettes · two colours each</span></div>
    <div class="theme-list"></div>
  `;
  const list = $(".theme-list", panel);
  themes.forEach((theme) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-option";
    button.dataset.theme = theme.id;
    button.style.setProperty("--theme-dot1", theme.dot1);
    button.style.setProperty("--theme-dot2", theme.dot2);
    button.innerHTML = `
      <div class="theme-row"><span class="theme-dot"></span><strong>${theme.name}</strong></div>
      <p>${theme.desc}</p>
      <div class="theme-stripes"><span style="background:${theme.dot1}"></span><span style="background:${theme.dot2}"></span></div>
    `;
    button.addEventListener("click", () => {
      $$(".theme-option").forEach((item) => item.classList.toggle("active", item.dataset.theme === theme.id));
      applyTheme(theme);
      $(".theme-picker").classList.remove("open");
      $(".theme-toggle").setAttribute("aria-expanded", "false");
    });
    list.appendChild(button);
  });

  $(".theme-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    const picker = $(".theme-picker");
    const open = picker.classList.toggle("open");
    $(".theme-toggle").setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-picker]")) {
      $(".theme-picker").classList.remove("open");
      $(".theme-toggle").setAttribute("aria-expanded", "false");
    }
  });

  $$(".theme-option")[0].classList.add("active");
  applyTheme(themes[0]);
}

function initCursor() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.body.classList.add("cursor-enabled");
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");
  const glow = $(".cursor-glow");
  const mask = $(".cursor-mask");
  const ringPos = { x: -200, y: -200 };
  const pos = { x: -200, y: -200 };

  window.addEventListener("mousemove", (event) => {
    pos.x = event.clientX;
    pos.y = event.clientY;
    dot.style.transform = `translate(${event.clientX - 4}px, ${event.clientY - 4}px)`;
    glow.style.transform = `translate(${event.clientX - 130}px, ${event.clientY - 130}px)`;
    mask.style.setProperty("--mx", `${event.clientX}px`);
    mask.style.setProperty("--my", `${event.clientY}px`);
  }, { passive: true });

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest("a,button,input,textarea")) {
      ring.style.borderColor = "rgba(255,77,45,0.9)";
      dot.style.background = "#FF4D2D";
    }
  });
  document.addEventListener("mouseout", () => {
    ring.style.borderColor = "rgba(255,255,255,0.5)";
    dot.style.background = "#fff";
  });

  function tick() {
    ringPos.x += (pos.x - ringPos.x) * 0.12;
    ringPos.y += (pos.y - ringPos.y) * 0.12;
    ring.style.transform = `translate(${ringPos.x - 20}px, ${ringPos.y - 20}px)`;
    requestAnimationFrame(tick);
  }
  tick();
}

function setRoute(route) {
  activeRoute = route || "home";
  $$(".view").forEach((view) => view.classList.toggle("active", view.dataset.view === activeRoute));
  $$("[data-route]").forEach((link) => link.classList.toggle("active", link.dataset.route === activeRoute));
  $(".mobile-drawer").classList.remove("open");
  $(".mobile-menu-btn").classList.remove("open");
  $(".mobile-menu-btn").setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  revealCurrentView();
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function initRouter() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-route]");
    if (!link) return;
    event.preventDefault();
    const route = link.dataset.route;
    if (location.hash !== `#${route}`) history.pushState(null, "", `#${route}`);
    setRoute(route);
  });
  window.addEventListener("popstate", () => setRoute(location.hash.replace("#", "") || "home"));
  setRoute(location.hash.replace("#", "") || "home");
}

function revealCurrentView() {
  const active = $(".view.active");
  if (!active) return;
  $$(".reveal", active).forEach((item) => item.classList.remove("in"));
  $$(".reveal", active).forEach((item, index) => {
    setTimeout(() => item.classList.add("in"), 60 + index * 70);
  });
}

function initMobileMenu() {
  $(".mobile-menu-btn").addEventListener("click", () => {
    const open = $(".mobile-drawer").classList.toggle("open");
    $(".mobile-menu-btn").classList.toggle("open", open);
    $(".mobile-menu-btn").setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
}

function projectCard(project, lab = false) {
  const article = document.createElement("article");
  article.className = `${lab ? "lab-card" : "project-card"} g1 g-shine g-hi`;
  article.dataset.projectId = project.id;
  article.innerHTML = `
    <div class="mouse-glow"></div>
    <div class="${lab ? "lab-card-content" : "project-card-content"}">
      <div class="${lab ? "lab-card-head" : "project-card-head"}">
        <span class="category-pill">${project.category}</span>
        <small>${project.number}</small>
      </div>
      <div class="ghost-number">${project.number}</div>
      <h3>${project.title}</h3>
      <p class="${lab ? "" : "line-clamp-3"}">${project.description}</p>
      <div class="tech-row">${project.tech.slice(0, lab ? 3 : 4).map((tech) => `<span class="skill-pill">${tech}</span>`).join("")}</div>
      ${lab ? "" : `<div class="action-row"><a class="btn btn-ghost" href="${project.link}" target="_blank" rel="noopener noreferrer">View <span class="arr"></span></a><a class="btn btn-primary" href="#showcase" data-route="showcase">Lab <span class="arr"></span></a></div>`}
    </div>
  `;
  attachTilt(article);
  return article;
}

function renderProjects() {
  const grid = $("#projects-grid");
  const filtered = activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);
  grid.innerHTML = "";
  filtered.forEach((project, index) => {
    const card = projectCard(project);
    card.classList.add("reveal");
    grid.appendChild(card);
    setTimeout(() => card.classList.add("in"), 80 + index * 90);
  });
}

function initFilters() {
  $$(".filter-bar button").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      $$(".filter-bar button").forEach((item) => item.classList.toggle("active", item === button));
      renderProjects();
    });
  });
}

function renderLab() {
  const grid = $("#lab-grid");
  grid.innerHTML = "";
  projects.forEach((project, index) => {
    const card = projectCard(project, true);
    card.classList.toggle("active", project.id === activeLabId);
    card.classList.add("reveal");
    card.addEventListener("click", () => {
      activeLabId = project.id;
      renderLab();
    });
    grid.appendChild(card);
    setTimeout(() => card.classList.add("in"), 80 + index * 90);
  });

  const active = projects.find((project) => project.id === activeLabId) || projects[0];
  $("#lab-count").textContent = `${String(active.id).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  $("#lab-panel").innerHTML = `
    <div class="lab-panel-head">
      <small class="text-label">${active.category}</small>
      <h2>${active.title}</h2>
      <p>${active.description}</p>
    </div>
    <div class="lab-panel-body">
      <h3 class="text-label">Stack</h3>
      <div class="tech-row">${active.tech.map((tech) => `<span class="skill-pill">${tech}</span>`).join("")}</div>
      <h3 class="text-label">Highlights</h3>
      <ul>${active.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="action-row"><a class="btn btn-ghost" href="${active.link}" target="_blank" rel="noopener noreferrer">Open <span class="arr"></span></a></div>
    </div>
  `;
}

function initLabControls() {
  $("[data-lab-prev]").addEventListener("click", () => {
    activeLabId = activeLabId === 1 ? projects.length : activeLabId - 1;
    renderLab();
  });
  $("[data-lab-next]").addEventListener("click", () => {
    activeLabId = activeLabId === projects.length ? 1 : activeLabId + 1;
    renderLab();
  });
}

function attachTilt(card) {
  const glow = $(".mouse-glow", card);
  const number = $(".ghost-number", card);
  let active = false;
  let mouse = { x: -9999, y: -9999 };
  let frame = 0;

  function tick() {
    if (!active) return;
    const rect = number.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(mouse.x - cx, mouse.y - cy);
    const opacity = Math.pow(Math.max(0, 1 - dist / 320), 1.6) * 0.2;
    number.style.color = `rgba(255,255,255,${opacity.toFixed(4)})`;
    frame = requestAnimationFrame(tick);
  }

  card.addEventListener("mouseenter", () => {
    active = true;
    card.style.transform = "translateY(-6px)";
    frame = requestAnimationFrame(tick);
  });
  card.addEventListener("mouseleave", () => {
    active = false;
    cancelAnimationFrame(frame);
    number.style.color = "rgba(255,255,255,0)";
    card.style.transform = "rotateX(0) rotateY(0) translateY(0)";
    glow.style.opacity = "0";
  });
  card.addEventListener("mousemove", (event) => {
    mouse = { x: event.clientX, y: event.clientY };
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (!window.matchMedia("(max-width: 767px)").matches) {
      card.style.transform = `rotateX(${(y / rect.height - 0.5) * 10}deg) rotateY(${(0.5 - x / rect.width) * 10}deg) translateY(-6px)`;
    }
    glow.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(var(--a-r),var(--a-g),var(--a-b),0.16) 0%, transparent 65%)`;
    glow.style.opacity = "1";
  });
}

function initHeroPhoto() {
  const wrap = $(".photo-wrap");
  const tilt = $(".photo-tilt");
  if (!wrap || !tilt) return;
  wrap.addEventListener("mousemove", (event) => {
    const rect = wrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    tilt.style.transform = `rotateX(${(y / rect.height - 0.5) * 18}deg) rotateY(${(0.5 - x / rect.width) * 18}deg)`;
  });
  wrap.addEventListener("mouseenter", () => {
    wrap.style.transform = "scale(1.01)";
  });
  wrap.addEventListener("mouseleave", () => {
    wrap.style.transform = "scale(1)";
    tilt.style.transform = "rotateX(0) rotateY(0)";
  });
}

function initAboutTilt() {
  const card = $(".about-card");
  if (!card) return;
  card.addEventListener("mousemove", (event) => {
    if (window.matchMedia("(max-width: 767px)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.transform = `rotateX(${(y - rect.height / 2) / 14}deg) rotateY(${(rect.width / 2 - x) / 14}deg) scale(1.015)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
}

function initContactForm() {
  const form = $(".contact-form");
  const success = $(".form-success");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.hidden = true;
    success.hidden = false;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemes();
  initCursor();
  initMobileMenu();
  initFilters();
  renderProjects();
  renderLab();
  initLabControls();
  initHeroPhoto();
  initAboutTilt();
  initContactForm();
  initRouter();
});
