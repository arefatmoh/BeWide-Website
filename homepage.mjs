import { email, phone, process, projects, services, work } from "./content.mjs";

const art = "/assets/figma-home/";
const phoneLink = `<a href="tel:${phone.replaceAll(" ", "")}">${phone}</a>`;
const workCategories = [["web-mobile", "Web & Mobile"], ["branding", "Branding"], ["infrastructure", "Infrastructure"]];
const serviceLink = service => `<a href="/services/${service.id}/">${service.title}</a>`;
const chevron = '<span class="home-chevron" aria-hidden="true"></span>';
const logos = [
  ["LogoesArtboard14X1001", "Amani", 164, 94, 119.05, 208.33, -9.52, -54.17],
  ["LogoesArtboard64X1001", "Calligraphy logo", 110, 116, 131.58, 125, -15.79, -12.5],
  ["Daewa1", "Dae'wa TV", 115, 116],
  ["Logo1", "W logo", 117, 116],
  ["LogoesArtboard24X1001", "Deeperpoint", 164, 96, 104.17, 178.57, -2.08, -39.29],
  ["LogoesArtboard34X1001", "University seal", 116, 116, 147.06, 147.06, -23.53, -23.53],
  ["Sunnah1", "Sunnah University", 116, 116, 111.11, 111.11, -5.56, -5.56],
  ["AfricaTvRemovebgPreview1", "Africa TV", 116, 116],
  ["LogoesArtboard54X1001", "Orange monogram", 159, 116, 104.17, 142.86, -2.08, -21.43],
  ["LogoesArtboard44X1001", "Sesera", 164, 72, 100, 227.27, 0, -63.64],
  ["LogoesArtboard74X1001", "Ziles", 164, 89, 100, 185.19, 0, -42.59],
  ["LogoesArtboard84X1001", "Cosolvent", 164, 66, 100, 250, 0, -75],
];
const figures = [
  ["40+", "Projects Delivered"], ["55+", "Happy Clients"],
  ["355+", "People Trained"], ["5+", "Years of Experience"],
];

function brand(href) {
  return `<a class="home-brand" href="${href}" aria-label="BeWide Technologies, home">
    <img src="${art}imgLogoMarkPng.png" alt="" width="80" height="30"><span>BeWide Technologies</span></a>`;
}

// Letters are split so the light can travel through them; screen readers get the plain text.
const tagline = `<span class="home-tagline"><span class="home-tagline-text">BeWide BeWise</span><span aria-hidden="true">${[..."BeWide BeWise"].map((letter, index) => letter === " " ? " " : `<i style="--letter:${index}">${letter}</i>`).join("")}</span></span>`;

// Wide drop-down panels: intro on the left, links in the middle, one highlight on the right.
const umrago = projects.find(project => project.product);
const highlight = project => ({ heading: "Featured project", name: project.name, text: project.summary, href: `/work/${project.id}/` });
const menuPanels = [
  {
    name: "Services", href: "/services/", all: "All services",
    title: "Four core services.<br>One unified partner.", text: "Everything your business needs to plan, build, launch and grow.",
    links: services.map(service => [service.title, service.cardItems.join(" · "), `/services/${service.id}/`]),
    feature: highlight(work.find(project => project.id === "community-platform")),
  },
  {
    name: "Products", href: "/products/", all: "All products",
    title: "Products by BeWide", text: "Explore the products we build and operate.",
    links: [[umrago.name, umrago.type, `/products/${umrago.id}/`]],
    feature: { heading: "See it live", name: umrago.label, text: umrago.description, href: umrago.url },
  },
  {
    name: "Projects", href: "/work/", all: "All projects",
    title: "Work across disciplines.", text: "Explore our software, branding and infrastructure projects.",
    links: workCategories.map(([slug, name]) => {
      const count = work.filter(project => project.category === name).length;
      return [name, `${count} featured ${count === 1 ? "project" : "projects"}`, `/work/?category=${slug}#work`];
    }),
    feature: highlight(work[0]),
  },
];
const escapeText = value => value.replaceAll("&", "&amp;");

function menuPanel({ name, href, all, title, text: intro, links, feature }, path) {
  return `<details class="home-nav-item"><summary${path.startsWith(href) ? ' class="is-current"' : ""}>${name}${chevron}</summary>
            <div class="home-panel"><div class="home-panel-scroll"><div class="shell home-panel-grid">
              <div class="home-panel-intro"><p class="home-panel-title">${title}</p><p>${intro}</p><a class="home-pill home-blue-pill" href="${href}">${all} <span aria-hidden="true">→</span></a></div>
              <div><p class="home-panel-heading">${name}</p><ul>${links.map(([label, detail, url]) => `<li><a href="${url}"><strong>${escapeText(label)}</strong><span>${escapeText(detail)}</span></a></li>`).join("")}</ul></div>
              <div><p class="home-panel-heading">${feature.heading}</p><a class="home-panel-card" href="${feature.href}"><strong>${escapeText(feature.name)}</strong><span>${escapeText(feature.text)}</span><i aria-hidden="true">→</i></a></div>
            </div></div></div></details>`;
}

export function siteHeader(path) {
  const current = (target) => path === target ? ' aria-current="page"' : "";
  return `<a class="skip" href="#main">Skip to content</a>
    <header class="home-header"><div class="shell home-header-grid">
      ${brand("/")}
      <div class="home-header-right">
        <div class="home-utility">${tagline}${phoneLink}<a href="mailto:${email}">${email}</a></div>
        <nav class="home-desktop-nav" aria-label="Primary">
          <a href="/"${current("/")}>Home</a>
          ${menuPanels.map(panel => menuPanel(panel, path)).join("")}
          <a href="/about/"${current("/about/")}>About Us</a><a class="home-pill home-outline" href="/contact/"${current("/contact/")}>Get In Touch</a>
        </nav>
      </div>
      <details class="mobile-nav home-mobile-nav"><summary>Menu</summary><nav aria-label="Primary">
        <a href="/"${current("/")}>Home</a><a href="/services/"${current("/services/")}>Services</a><a href="/products/"${current("/products/")}>Products</a><a href="/work/"${current("/work/")}>Projects</a>
        <a href="/about/"${current("/about/")}>About Us</a><a href="/contact/"${current("/contact/")}>Get In Touch</a>
      </nav></details>
    </div></header>`;
}

export function siteFooter(path) {
  const socials = [
    ["Instagram", "https://www.instagram.com/bewide_technologies/", 5],
    ["LinkedIn", "https://www.linkedin.com/company/105860316/", 6],
    ["Telegram", "https://t.me/BeWide_Tech", 7],
  ];
  return `<footer class="home-footer"><div class="shell home-footer-grid">
    <div>${brand("#top")}<p>Building technology and empowering progress through software, IT solutions, creative branding and professional training.</p>
      <div class="home-social">${socials.map(([name, url, icon]) => `<a href="${url}" aria-label="${name}"><img src="${art}imgSvg${icon}.svg" alt=""></a>`).join("")}</div>
    </div>
    <div><h2>Services</h2>${services.map(serviceLink).join("")}</div>
    <div><h2>Company</h2><a href="/about/">About Us</a><a href="/work/">Projects</a><a href="/products/">Products</a><a href="mailto:${email}?subject=Careers%20at%20BeWide">Careers</a></div>
    <div><h2><a href="/contact/">Contact</a></h2>${phoneLink}<a href="mailto:${email}">${email}</a><p>Addis Ababa, Ethiopia</p></div>
    <div class="home-footer-bottom"><p>BeWide · BeWise · Build Together</p><p>© ${new Date().getUTCFullYear()} BeWide Technologies. All rights reserved.</p></div>
    <a class="home-footer-product" aria-label="Umrago" href="/products/umrago/"><img src="${art}imgUmArtboard24X1.png" alt="" loading="lazy"></a>
  </div></footer>
  <details class="home-help">
    <summary><img src="${art}imgChatPng.png" alt="" width="30" height="24">How can I help?</summary>
    <div><a href="${path === "/" ? "#contact" : "/contact/"}">Tell us about your project</a><a href="mailto:${email}">Email BeWide</a></div>
  </details>`;
}

function hero() {
  const headline = "We build technology for real work.".split(" ")
    .map((word, index) => `<span style="--word:${index}">${word}</span>`).join(" ");
  return `<section class="home-hero" aria-labelledby="home-title">
    <div class="shell home-hero-grid">
      <div class="home-hero-copy">
        <h1 id="home-title">${headline}</h1>
        <p>Software, IT solutions, creative branding, and practical training for organizations ready to move forward.</p>
        <div class="home-actions">
          <a class="home-pill home-white-pill" href="#services">Explore Services</a>
          <a class="home-pill home-outline" href="#contact">Start a Project <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="home-hero-cards" aria-label="What BeWide offers">
        <div class="home-hero-card"><div><strong>4</strong><span>Core<br>Services</span></div><p>Technology, IT solutions, branding, and training.</p></div>
        <div class="home-hero-card home-wide-card"><div><strong>360°</strong><span>Business<br>Solutions</span></div><p>Integrated solutions for evolving business needs.</p></div>
        <div class="home-hero-card"><div><strong class="home-card-line" aria-hidden="true"></strong><span>Unified<br>Partner</span></div><p>One team for technology, creativity, and growth.</p></div>
        <div class="home-hero-card"><div><strong><span class="home-infinity">∞</span></strong><span>Possibilities</span></div><p>Turning ambitious ideas into practical solutions.</p></div>
      </div>
    </div>
    <div class="home-waves" aria-hidden="true"><img src="${art}imgWavesPng.png" alt=""><img src="${art}imgWavesPng.png" alt=""></div>
  </section>`;
}

export function servicesSection() {
  return `<section class="home-services" id="services" aria-labelledby="home-services-title"><div class="shell">
    <div class="home-services-head">
      <div><h2 id="home-services-title">Four Core Services.<br>One Unified Partner.</h2>
        <p>Everything your business needs to plan, build, launch and grow under one roof.</p></div>
      <div class="home-circles" aria-hidden="true">${[2, 3, 4, 5, 6].map(index => `<img src="${art}imgEllipse${index}.svg" alt="">`).join("")}</div>
    </div>
    <div class="home-service-grid">${services.map((service, index) => `<article class="home-service-card">
        <span class="home-service-icon"><img src="${art}imgSvg${index || ""}.svg" alt=""></span>
        <h3>${service.title}</h3><p>${service.cardText}</p>
        <ul>${service.cardItems.map(item => `<li>${item}</li>`).join("")}</ul>
        <a href="/services/${service.id}/" aria-label="Learn more about ${service.title}">Learn more <span aria-hidden="true">→</span></a>
      </article>`).join("")}</div>
  </div></section>`;
}

const text = value => value.replaceAll("&", "&amp;");

export function workCard({ id, name, category, logo, logoWidth, style }) {
  return `<article class="home-project" data-category="${text(category)}">
      <a href="/work/${id}/" class="home-project-link">
        <div class="home-project-art home-project-${style}" style="view-transition-name:project-${id}"><img src="${logo}" alt="" width="${logoWidth}" loading="lazy"></div>
        <div class="home-project-caption"><div><p class="home-kicker">${text(category)}</p><h3>${text(name)}</h3></div><span aria-hidden="true">↗</span></div>
      </a>
    </article>`;
}

export function workSection() {
  return `<section class="home-work" id="work" aria-labelledby="home-work-title"><div class="shell">
    <div class="home-work-head">
      <div><p class="home-kicker">Featured Work</p><h2 id="home-work-title">Projects We’re Proud Of</h2></div>
      <div class="home-filters" role="group" aria-label="Filter projects" hidden>
        ${[["all", "All"], ...workCategories].map(([slug, category], index) => `<button type="button" data-filter="${category}" data-slug="${slug}" aria-pressed="${index === 0}">${category}</button>`).join("")}
      </div>
    </div>
    <div class="home-work-grid">${work.map(workCard).join("")}</div>
    <p class="home-filter-status" role="status"></p>
  </div></section>`;
}

function carousel() {
  const items = logos.map(([file, name, width, height, imageWidth = 100, imageHeight = 100, left = 0, top = 0]) => `
    <li><span class="home-logo-crop" style="--logo-width:${width};--logo-height:${height};--image-width:${imageWidth}%;--image-height:${imageHeight}%;--image-left:${left}%;--image-top:${top}%">
      <picture><source type="image/webp" srcset="/assets/figma-carousel/img${file}.webp"><img src="/assets/figma-carousel/img${file}.png" alt="${name}" decoding="async"></picture>
    </span></li>`).join("");
  return `<div class="home-logo-carousel">
    <div class="home-logo-viewport" role="region" aria-label="Client logos" tabindex="0">
      <div class="home-logo-track"><ul>${items}</ul><ul aria-hidden="true" hidden>${items}</ul></div>
    </div>
  </div>`;
}

export function aboutSection() {
  return `<section class="home-about" id="about"><div class="shell home-about-grid">
      <div class="home-orbit" aria-hidden="true"><i></i><i></i><i></i><b></b><b></b></div>
      <div><h2>Think Wide. Act Wise.</h2><p class="home-kicker">About BeWide</p>
        <p>BeWide Technologies is a technology and creative partner helping organizations turn ambitious ideas into real, working solutions. We bring engineers, designers and trainers together.</p>
        <ul><li>End-to-end delivery from strategy to support</li><li>Local understanding with global standards</li><li>Transparent process and on-time delivery</li></ul>
        <dl class="home-metrics">${figures.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
      </div>
    </div></section>`;
}

export function processSection() {
  return `<section class="home-process" aria-labelledby="home-process-title"><div class="shell">
      <h2 id="home-process-title">From Idea to Impact in Four Steps</h2>
      <ol>${process.map(([title, description], index) => `<li><span aria-hidden="true">0${index + 1}</span><h3>${title}</h3><p>${description}</p></li>`).join("")}</ol>
    </div></section>`;
}

export function testimonialSection() {
  return `<section class="home-testimonial" aria-labelledby="home-testimonial-title"><div class="shell">
    <p class="home-kicker">Testimonials</p><h2 id="home-testimonial-title">What Our Clients Say</h2>
    <figure><blockquote>“BeWide understood our business from day one. The system they built saved our team hours every week.”</blockquote>
      <figcaption><strong>Operations Manager</strong><span>Sample testimonial</span></figcaption>
    </figure><span class="home-testimonial-mark" aria-hidden="true"></span>
  </div></section>`;
}

export function contactBanner(href = "/contact/") {
  return `<div class="home-contact-banner"><div><h2>Have an idea? Let’s build it together.</h2><p>Tell us about your project.</p></div><a class="home-pill home-white-pill" href="${href}">Get In Touch</a></div>`;
}

export function contactSection(inquiryForm, withBanner = false) {
  return `<section class="home-contact contact-section" id="contact"><div class="shell">
      ${withBanner ? contactBanner("#inquiry") : ""}
      <div class="home-contact-grid" id="inquiry"><div><p class="home-kicker">Contact</p><h2>${withBanner ? "Let’s Talk" : "Email BeWide"}</h2>
        <p>Questions, quotes or partnerships? Our team is ready to help.</p>
        <ul><li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg></span>${phoneLink}</li><li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><a class="email" href="mailto:${email}">${email}</a></li><li><span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span>Addis Ababa, Ethiopia</li></ul>
      </div><div class="home-form-panel">${inquiryForm()}</div></div>
    </div></section>`;
}

export function renderHomepage(inquiryForm) {
  return `${hero()}
    <section class="home-intro" id="clients"><div class="shell">
      <h2>Technology That Moves Businesses Forward</h2>
      <p>From software and digital solutions to branding and talent development, we help businesses embrace technology, innovate, and grow.</p>
      ${carousel()}
    </div></section>
    ${servicesSection()}${aboutSection()}${processSection()}${workSection()}
    ${testimonialSection()}${contactSection(inquiryForm, true)}`;
}
