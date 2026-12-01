// Edit this array to change the projects shown in the "projects" window.
const projects = [
  {
    title: "Breast Mass Classification Machine Learning Model",
    role: "Solo project · 2026",
    summary: "One or two sentences: what problem it solves and what you built. Mention a result if you have one.",
    stack: ["Python", "Tensorflow", "Keras", "Neural Networks"],
    demo: "https://sahana1226.github.io/project-one",
    repo: "https://github.com/sahana1226/project-one",
  },
  {
    title: "Medingo: AI-powered Diagnostic Reasoning Game for Medical Students",
    role: "Developer · Usability Testing Lead · Liason",
    summary: "Say what your part was. Reviewers want to know what you personally did and decided.",
    stack: ["React", "API", "LLM", "Node.JS", "MongoDB"],
    repo: "https://github.com/sahana1226/project-two",
  },
  {
    title: "My Singing Bowl",
    role: "Solo Project · DiamondHacks2023 *Best in Innovation Award*",
    summary: "Say what your part was. Reviewers want to know what you personally did and decided.",
    stack: ["TypeScript", "React", "Node.js"],
    repo: "https://github.com/sahana1226/project-two",
  },
  {
    title: "Project two",
    role: "Team of 4 · Course project",
    summary: "Say what your part was. Reviewers want to know what you personally did and decided.",
    stack: ["TypeScript", "React", "Node.js"],
    repo: "https://github.com/sahana1226/project-two",
  },
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wins = $$(".window");
const desktop = $("#desktop");
const isMobile = () => matchMedia("(max-width: 700px)").matches;
let z = 10;
let cascade = 0;

// Build elements with textContent so text is never parsed as HTML.
function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  children.forEach((c) => node.append(c));
  return node;
}

// Projects
const list = $("#project-list");
projects.forEach((p) => {
  const links = [];
  if (p.demo) links.push(el("a", { href: p.demo, textContent: "Live demo" }));
  if (p.repo) links.push(el("a", { href: p.repo, textContent: "Source code" }));
  list.append(
    el("article", { className: "project" }, [
      el("h3", { textContent: p.title }),
      el("p", { className: "role", textContent: p.role }),
      el("p", { textContent: p.summary }),
      el("ul", { className: "tags" }, p.stack.map((s) => el("li", { textContent: s }))),
      el("div", { className: "project-links" }, links),
    ])
  );
});

// Window management
function renderTasks() {
  $("#tasks").replaceChildren(
    ...wins
      .filter((w) => !w.hidden)
      .map((w) => {
        const b = el("button", {
          className: "task" + (w.classList.contains("active") ? " on" : ""),
          textContent: w.dataset.label,
        });
        b.onclick = () => focusWin(w);
        return b;
      })
  );
}

function focusWin(w) {
  w.style.zIndex = ++z;
  wins.forEach((x) => x.classList.toggle("active", x === w));
  renderTasks();
}

function openWin(id) {
  const w = $("#win-" + id);
  if (w.hidden) {
    w.hidden = false;
    if (!w.style.left && !isMobile()) {
      const maxLeft = Math.max(8, desktop.clientWidth - w.offsetWidth - 8);
      w.style.left = Math.min(150 + cascade * 30, maxLeft) + "px";
      w.style.top = 30 + cascade * 30 + "px";
      cascade = (cascade + 1) % 5;
    }
  }
  focusWin(w);
}

function closeWin(w) {
  w.hidden = true;
  w.classList.remove("active");
  renderTasks();
}

$$("[data-open]").forEach((b) => b.addEventListener("click", () => openWin(b.dataset.open)));
$("#start").addEventListener("click", () => openWin("about"));

wins.forEach((w) => {
  const bar = $(".titlebar", w);
  $(".close", w).addEventListener("click", () => closeWin(w));
  w.addEventListener("pointerdown", () => focusWin(w));

  // Drag by the title bar (desktop only)
  bar.addEventListener("pointerdown", (e) => {
    if (isMobile() || e.target.closest(".close")) return;
    const r = w.getBoundingClientRect();
    const d = desktop.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    bar.setPointerCapture(e.pointerId);
    const move = (ev) => {
      w.style.left = Math.max(0, Math.min(ev.clientX - dx - d.left, d.width - w.offsetWidth)) + "px";
      w.style.top = Math.max(0, Math.min(ev.clientY - dy - d.top, d.height - 40)) + "px";
    };
    const up = () => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", up);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
  });
});

// Esc closes the active window
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const active = wins.find((w) => !w.hidden && w.classList.contains("active"));
  if (active) closeWin(active);
});

// Clock
const clock = $("#clock");
const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
tick();
setInterval(tick, 30000);

openWin("about");
