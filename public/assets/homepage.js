const filters = document.querySelector(".home-filters");
if (filters) {
  const cards = [...document.querySelectorAll(".home-project")];
  const filterStatus = document.querySelector(".home-filter-status");
  filters.hidden = false;
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  function applyFilter(active) {
    const category = active.dataset.filter;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === active));
    }
    for (const card of cards) {
      card.hidden = category !== "All" && card.dataset.category !== category;
    }
    filterStatus.textContent = `${cards.filter(card => !card.hidden).length} projects shown.`;
  }
  filters.addEventListener("click", event => {
    const active = event.target.closest("[data-filter]");
    if (active) applyFilter(active);
  });
  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  const requestedButton = buttons.find(button => button.dataset.slug === requestedCategory);
  if (requestedButton) applyFilter(requestedButton);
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
  if (event.key !== "Escape") return;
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

const metrics = document.querySelector(".home-metrics");
if (metrics && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const figures = [...metrics.querySelectorAll("dd")].map(element => ({ element, text: element.textContent }));
  const metricsObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    metricsObserver.disconnect();
    const start = performance.now();
    function count(now) {
      const progress = Math.min(Math.max((now - start) / 1800, 0), 1);
      const eased = 1 - (1 - progress) ** 3;
      for (const { element, text } of figures) {
        element.textContent = progress < 1 ? text.replace(/\d+/, value => Math.round(value * eased)) : text;
      }
      if (progress < 1) requestAnimationFrame(count);
    }
    requestAnimationFrame(count);
  });
  metricsObserver.observe(metrics);
}

const carousel = document.querySelector(".home-logo-carousel");
if (carousel) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
  }
  setPlaying(!motion.matches);
  motion.addEventListener("change", event => setPlaying(!event.matches));
  viewport.addEventListener("keydown", event => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) setPlaying(false);
  });
}
