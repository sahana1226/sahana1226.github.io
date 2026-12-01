// Add video: "videos/my-project-demo.mp4" (or .webm) to a project to show its video demo.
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
    video: "videos/FinalHandoffDemo.mp4",
    repo: "https://github.com/sahana1226/project-two",
  },
  {
    title: "My Singing Bowl",
    role: "Solo Project · \u{1F3C6} Best in Innovation Award - DiamondHacks2023",
    summary: "Say what your part was. Reviewers want to know what you personally did and decided.",
    stack: ["TypeScript", "React", "Node.js"],
    demo: "https://studio.code.org/projects/applab/FjWdCXvcYnwv4-vq9e_sedptQWUf54vLZ-ybvfM0txA",
    embed: "https://studio.code.org/projects/applab/FjWdCXvcYnwv4-vq9e_sedptQWUf54vLZ-ybvfM0txA/embed",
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

const $ = (selector, root = document) => root.querySelector(selector);

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  children.forEach((child) => node.append(child));
  return node;
}

const demoDialog = $("#demo-dialog");
const demoFrame = $("#demo-frame");
const demoVideo = $("#demo-video");
const demoFrameWrap = $(".demo-frame-wrap");
const demoTitle = $("#demo-title");
const demoNote = $("#demo-note");
const demoExternal = $("#demo-external");
const projectList = $("#project-list");

function openDemo(project, type) {
  const isVideo = type === "video";
  demoTitle.textContent = project.title;
  demoFrame.title = `${project.title} demo`;
  demoFrame.hidden = isVideo;
  demoVideo.hidden = !isVideo;
  demoFrameWrap.classList.toggle("video-mode", isVideo);
  demoNote.textContent = isVideo
    ? "If the video doesn't load, open it in a new tab."
    : "If embedding is blocked, open the demo in a new tab.";

  if (isVideo) {
    demoFrame.src = "about:blank";
    demoVideo.src = project.video;
    demoVideo.load();
    demoExternal.href = project.video;
    demoExternal.textContent = "Open video ↗";
  } else {
    demoVideo.pause();
    demoVideo.removeAttribute("src");
    demoVideo.load();
    demoFrame.src = project.embed || project.demo;
    demoExternal.href = project.demo;
    demoExternal.textContent = "Open demo ↗";
  }

  demoDialog.showModal();
  demoDialog.scrollTop = 0;
  if (isVideo) {
    demoVideo.play().catch((error) => {
      if (error.name !== "AbortError" && !demoVideo.error) {
        demoNote.textContent = "Could not start playback. Use the video controls to try again.";
      }
    });
  }
}

projects.forEach((project) => {
  const links = [];
  if (project.demo || project.video) {
    const button = el("button", {
      className: "demo-button",
      type: "button",
      textContent: "View demo",
    });
    button.setAttribute("aria-label", `View ${project.title} demo`);
    button.addEventListener("click", () => openDemo(project, project.demo ? "embed" : "video"));
    links.push(button);
  }
  if (project.demo && project.video) {
    const button = el("button", {
      className: "demo-button",
      type: "button",
      textContent: "Watch video",
    });
    button.setAttribute("aria-label", `Watch ${project.title} video demo`);
    button.addEventListener("click", () => openDemo(project, "video"));
    links.push(button);
  }
  if (project.repo) {
    links.push(el("a", { href: project.repo, textContent: "Source code" }));
  }

  projectList.append(
    el("article", { className: "project" }, [
      el("h3", { textContent: project.title }),
      el("p", { className: "role", textContent: project.role }),
      el("p", { textContent: project.summary }),
      el("ul", { className: "tags" }, project.stack.map((skill) => el("li", { textContent: skill }))),
      el("div", { className: "project-links" }, links),
    ])
  );
});

demoFrame.addEventListener("load", () => {
  if (demoDialog.open) demoDialog.scrollTop = 0;
});
demoVideo.addEventListener("error", () => {
  if (!demoVideo.hidden) {
    demoNote.textContent = window.location.protocol === "file:"
      ? "This file:// preview cannot load the video. Open the site with VS Code Live Server or another local web server."
      : "The video could not be loaded. Check that the MP4 file is available.";
  }
});
$("#close-demo").addEventListener("click", () => demoDialog.close());
demoDialog.addEventListener("click", (event) => {
  if (event.target === demoDialog) demoDialog.close();
});
demoDialog.addEventListener("close", () => {
  demoFrame.src = "about:blank";
  demoFrame.hidden = false;
  demoVideo.pause();
  demoVideo.removeAttribute("src");
  demoVideo.load();
  demoVideo.hidden = true;
  demoFrameWrap.classList.remove("video-mode");
  demoExternal.href = "#";
  demoExternal.textContent = "Open demo ↗";
  demoNote.textContent = "If embedding is blocked, open the demo in a new tab.";
});
$("#year").textContent = new Date().getFullYear();
