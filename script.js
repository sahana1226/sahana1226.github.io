// Edit this array to change the projects on your site.
// Each entry becomes one card. Remove `demo` or `repo` if you don't have one.
const projects = [
  {
    title: "Project one",
    role: "Solo project · 2026",
    summary:
      "One or two sentences: what problem it solves and what you built. Mention a result if you have one (speed, users, accuracy).",
    stack: ["Python", "Flask", "PostgreSQL"],
    demo: "https://sahana1226.github.io/project-one",
    repo: "https://github.com/sahana1226/project-one",
  },
  {
    title: "Project two",
    role: "Team of 4 · Course project",
    summary:
      "Say what your part was. Reviewers want to know what you personally did and decided.",
    stack: ["TypeScript", "React", "Node.js"],
    repo: "https://github.com/sahana1226/project-two",
  },
  {
    title: "Project three",
    role: "Internship · Summer 2026",
    summary:
      "Describe the impact in plain terms, e.g. “cut report generation time from 40s to 6s.”",
    stack: ["Java", "Spring", "Docker"],
  },
];

const list = document.getElementById("project-list");

// Build cards with DOM methods (textContent) so project text is never parsed as HTML.
function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  children.forEach((c) => node.append(c));
  return node;
}

projects.forEach((p) => {
  const links = [];
  if (p.demo) links.push(el("a", { href: p.demo, textContent: "Live demo" }));
  if (p.repo) links.push(el("a", { href: p.repo, textContent: "Source code" }));

  const card = el("article", { className: "project" }, [
    el("h3", { textContent: p.title }),
    el("p", { className: "role", textContent: p.role }),
    el("p", { textContent: p.summary }),
    el(
      "ul",
      { className: "tags" },
      p.stack.map((s) => el("li", { textContent: s }))
    ),
    el("div", { className: "project-links" }, links),
  ]);
  list.append(card);
});

document.getElementById("year").textContent = new Date().getFullYear();
