// Header: becomes a compact bar that follows the page once the visitor scrolls down.
const siteHeader = document.querySelector(".home-header");
if (siteHeader) {
  const updateHeader = () => {
    const stuck = siteHeader.classList.contains("is-stuck");
    if (!stuck && window.scrollY > 220) siteHeader.classList.add("is-stuck");
    else if (stuck && window.scrollY < 20) siteHeader.classList.remove("is-stuck");
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

// Desktop menus open on mouse hover as well as on click. The short closing delay forgives small slips of the mouse.
for (const menu of document.querySelectorAll(".home-nav-item")) {
  let hovering = false;
  let closing;
  menu.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closing);
    hovering = true;
    menu.open = true;
  });
  menu.addEventListener("pointerleave", event => {
    if (event.pointerType !== "mouse") return;
    hovering = false;
    closing = setTimeout(() => { menu.open = false; }, 220);
  });
  menu.querySelector("summary").addEventListener("click", event => {
    if (hovering && menu.open && event.detail > 0) event.preventDefault();
  });
  menu.addEventListener("focusout", event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rise = (element, delay = 0) => element.animate(
    [{ opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" }],
    { duration: 700, delay, easing: "cubic-bezier(.22, .8, .3, 1)", fill: "backwards" },
  );

  // Sections rise into place as they scroll into view. Only content below the fold is hidden first.
  const revealTargets = [...document.querySelectorAll(`
    .home-intro h2, .home-intro .shell > p, .home-services-head > div:first-child, .home-service-card,
    .home-about-grid > div:last-child > *, .home-process h2, .home-process li, .home-work-head > *, .home-project,
    .home-testimonial .shell > *, .home-contact-banner, .home-contact-grid > *,
    .section-head, .project-card, .split > *, .inner-product, .case-facts, .case-story > *, .case-images > *`)];
  const revealObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      revealObserver.unobserve(target);
      target.classList.remove("reveal-pending");
      rise(target, Math.min(index, 6) * 80);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const target of revealTargets) {
    if (target.getBoundingClientRect().top < window.innerHeight) continue;
    target.classList.add("reveal-pending");
    revealObserver.observe(target);
  }

  // Safety net: after any scroll, show whatever has been reached or passed, however fast the jump was.
  const showReached = () => {
    for (const target of document.querySelectorAll(".reveal-pending:not(.home-orbit)")) {
      if (target.getBoundingClientRect().top >= window.innerHeight) continue;
      revealObserver.unobserve(target);
      target.classList.remove("reveal-pending");
    }
  };
  let settleTimer;
  window.addEventListener("scroll", () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(showReached, 250);
  }, { passive: true });

  // Looping artwork starts when first seen and pauses while off screen.
  const orbit = document.querySelector(".home-orbit");
  orbit?.classList.add("reveal-pending");
  const loopObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (intersectionRatio >= .3) {
        target.classList.remove("reveal-pending");
        target.classList.add("motion-on");
      }
      target.classList.toggle("motion-paused", !isIntersecting);
    }
  }, { threshold: [0, .3] });
  for (const target of document.querySelectorAll(".home-circles, .home-orbit, .home-waves")) loopObserver.observe(target);

  document.querySelector(".home-filters")?.addEventListener("click", event => {
    if (!event.target.closest("[data-filter]")) return;
    [...document.querySelectorAll(".home-project:not([hidden])")].forEach((card, index) => rise(card, index * 60));
  });
}
