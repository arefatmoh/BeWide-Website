const filters = document.querySelector(".home-filters");
const dialog = document.querySelector(".home-project-dialog");
if (filters && dialog) {
  const cards = [...document.querySelectorAll(".home-project")];
  const filterStatus = document.querySelector(".home-filter-status");
  filters.hidden = false;
  filters.addEventListener("click", event => {
    const active = event.target.closest("[data-filter]");
    if (!active) return;
    const category = active.dataset.filter;
    for (const button of filters.querySelectorAll("[data-filter]")) {
      button.setAttribute("aria-pressed", String(button === active));
    }
    for (const card of cards) {
      card.hidden = category !== "All" && card.dataset.category !== category;
    }
    filterStatus.textContent = `${cards.filter(card => !card.hidden).length} projects shown.`;
  });

  const projectList = document.querySelector(".home-work-grid");
  const dialogArt = dialog.querySelector(".home-dialog-art");
  const dialogCategory = dialog.querySelector(".home-dialog-category");
  const dialogTitle = dialog.querySelector("h2");
  projectList.addEventListener("click", event => {
    const link = event.target.closest("[data-project]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialogArt.replaceChildren(link.querySelector(".home-project-art").cloneNode(true));
    dialogCategory.textContent = link.closest(".home-project").dataset.category;
    dialogTitle.textContent = link.querySelector("h3").textContent;
    dialog.showModal();
  });
  dialog.querySelector("a").addEventListener("click", () => dialog.close());
}

const menus = [...document.querySelectorAll(".home-desktop-nav details, .home-mobile-nav, .home-help")];
for (const menu of menus) {
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) menu.open = false;
  });
  menu.addEventListener("toggle", () => {
    if (menu.open) {
      for (const other of menus) {
        if (other !== menu) other.open = false;
      }
    }
  });
}
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || dialog?.open) return;
  const menu = menus.find(item => item.open);
  if (menu) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
document.addEventListener("click", event => {
  for (const menu of menus) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  }
});

const circles = document.querySelector(".home-circles");
if (circles) {
  const motionObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      circles.classList.add("play-motion");
      motionObserver.disconnect();
    }
  });
  motionObserver.observe(circles);
}

const carousel = document.querySelector(".home-logo-carousel");
if (carousel) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = carousel.querySelector(".home-logo-toggle");
  const viewport = carousel.querySelector(".home-logo-viewport");
  const track = carousel.querySelector(".home-logo-track");
  const strip = track.firstElementChild;
  const loop = carousel.querySelector("ul[aria-hidden]");
  function setPlaying(playing) {
    if (playing) {
      const duration = parseFloat(getComputedStyle(carousel).getPropertyValue("--logo-duration"));
      const progress = viewport.scrollLeft / strip.offsetWidth;
      track.style.animationDelay = `-${progress * duration}s`;
      viewport.scrollLeft = 0;
    }
    const transform = getComputedStyle(track).transform;
    const offset = transform === "none" ? viewport.scrollLeft : -new DOMMatrixReadOnly(transform).m41;
    carousel.classList.toggle("is-playing", playing);
    loop.hidden = !playing;
    if (!playing) viewport.scrollLeft = offset;
    toggle.textContent = playing ? "Pause logos" : "Play logos";
  }
  setPlaying(!motion.matches);
  toggle.hidden = false;
  toggle.addEventListener("click", () => setPlaying(!carousel.classList.contains("is-playing")));
  motion.addEventListener("change", event => setPlaying(!event.matches));
  viewport.addEventListener("keydown", event => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) setPlaying(false);
  });
}
