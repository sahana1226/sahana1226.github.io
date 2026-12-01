// Add video: "videos/my-project-demo.mp4" (or .webm) to a project to show its video demo.
const projects = [
  {
    title: "Breast Mass Classification Machine Learning Model",
    role: "Solo project · 2026",
    summary: "One or two sentences: what problem it solves and what you built. Mention a result if you have one.",
    stack: ["Python", "Tensorflow", "Keras", "Neural Networks"],
    demo: "https://github.com/sahana1226/breast-mass-classifier/blob/main/project4RamamurthyS.ipynb",
    embed: "https://notebooks.githubusercontent.com/view/ipynb?browser=electron&bypass_fastly=true&color_mode=auto&commit=49a214cb91a548c943eb347699d7fd2afdb04122&device=unknown_device&docs_host=https%3A%2F%2Fdocs.github.com&enc_url=68747470733a2f2f7261772e67697468756275736572636f6e74656e742e636f6d2f736168616e61313232362f6272656173742d6d6173732d636c61737369666965722f343961323134636239316135343863393433656233343736393964376664326166646230343132322f70726f6a6563743452616d616d7572746879532e6970796e62&logged_in=false&nwo=sahana1226%2Fbreast-mass-classifier&path=project4RamamurthyS.ipynb&platform=windows&repository_id=1479951887&repository_type=Repository&version=43#438624e4-b52c-4659-b237-df1cacb9a103",
    demoKind: "notebook",
    repo: "https://github.com/sahana1226/breast-mass-classifier",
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
  const demoKind = project.demoKind || "demo";
  demoTitle.textContent = project.title;
  demoFrame.title = `${project.title} ${demoKind}`;
  demoFrame.hidden = isVideo;
  demoVideo.hidden = !isVideo;
  demoFrameWrap.classList.toggle("video-mode", isVideo);
  demoFrameWrap.classList.toggle("notebook-mode", !isVideo && demoKind === "notebook");
  demoNote.textContent = isVideo
    ? "If the video doesn't load, open it in a new tab."
    : `If embedding is blocked, open the ${demoKind} in a new tab.`;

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
    demoExternal.textContent = `Open ${demoKind} ↗`;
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
      textContent: `View ${project.demoKind || "demo"}`,
    });
    button.setAttribute("aria-label", `View ${project.title} ${project.demoKind || "demo"}`);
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
  demoFrameWrap.classList.remove("notebook-mode");
  demoExternal.href = "#";
  demoExternal.textContent = "Open demo ↗";
  demoNote.textContent = "If embedding is blocked, open the demo in a new tab.";
});
$("#year").textContent = new Date().getFullYear();
