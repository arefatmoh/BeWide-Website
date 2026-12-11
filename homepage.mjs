import { email, services } from "./content.mjs";

const art = "/assets/figma-home/";
const serviceCopy = [
  ["Custom web, mobile and enterprise applications engineered for performance, security and scale.", ["Web & mobile apps", "ERP & business systems", "APIs & integrations"]],
  ["Reliable infrastructure, networking, cloud and support that keep your operations running smoothly.", ["Network & infrastructure", "Cloud & hosting", "IT support & consulting"]],
  ["Identities, visuals and digital presence that make your brand memorable and consistent everywhere.", ["Logo & identity", "UI/UX design", "Digital marketing"]],
  ["Practical, industry-focused programs that build the digital skills your team and community need.", ["Software & IT courses", "Corporate upskilling", "Internship programs"]],
];
const steps = [
  ["Discover", "We listen, research and define the problem, goals and success metrics with you."],
  ["Design", "We shape the experience, architecture and brand so every detail has a purpose."],
  ["Build", "Agile development with regular demos keeps you in control at every stage."],
  ["Launch & Grow", "We deploy, train your team and keep supporting you as your business evolves."],
];
const work = [
  ["Restaurant Ordering App", "Web & Mobile", "Amani", "amani", 173],
  ["Brand Identity System", "Branding", "Deeperpoint", "deeperpoint", 188],
  ["Community Platform", "Web & Mobile", "Daewa", "daewa", 109],
  ["Campus Network Setup", "Infrastructure", "Aau", "campus", 110],
  ["Logo & Visual Language", "Branding", "Calligraphy", "calligraphy", 105],
  ["Corporate Website", "Web & Mobile", "W", "corporate", 112],
];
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

export function siteHeader(path) {
  const current = (target) => path === target ? ' aria-current="page"' : "";
  return `<a class="skip" href="#main">Skip to content</a>
    <header class="home-header" id="top"><div class="shell home-header-grid">
      ${brand("/")}
      <div class="home-header-right">
        <div class="home-utility"><span>BeWide BeWise</span><a href="mailto:${email}">${email}</a></div>
        <nav class="home-desktop-nav" aria-label="Primary">
          <a href="/"${current("/")}>Home</a>
          <div class="home-nav-item"><a href="/services/"${current("/services/")}>Services</a><details><summary aria-label="Show service links">${chevron}</summary><div class="home-dropdown">${services.map(serviceLink).join("")}</div></details></div>
          <div class="home-nav-item"><a href="/products/"${current("/products/")}>Products</a><details><summary aria-label="Show product links">${chevron}</summary><div class="home-dropdown"><a href="/products/umrago/">Umrago</a></div></details></div>
          <a href="/work/"${current("/work/")}>Projects</a><a href="/about/"${current("/about/")}>About Us</a><a class="home-pill home-outline" href="/contact/"${current("/contact/")}>Get In Touch</a>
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
    <div><h2><a href="/contact/">Contact</a></h2><a href="mailto:${email}">${email}</a><p>Addis Ababa, Ethiopia</p></div>
    <div class="home-footer-bottom"><p>BeWide · BeWise · Build Together</p><p>© ${new Date().getUTCFullYear()} BeWide Technologies. All rights reserved.</p></div>
    <a class="home-footer-product" aria-label="Umrago" href="/products/umrago/"><img src="${art}imgUmArtboard24X1.png" alt="" loading="lazy"></a>
  </div></footer>
  <details class="home-help">
    <summary><img src="${art}imgChatPng.png" alt="" width="30" height="24">How can I help?</summary>
    <div><a href="${path === "/" ? "#contact" : "/contact/"}">Tell us about your project</a><a href="mailto:${email}">Email BeWide</a></div>
  </details>`;
}

function hero() {
  return `<section class="home-hero" aria-labelledby="home-title">
    <div class="shell home-hero-grid">
      <div class="home-hero-copy">
        <h1 id="home-title">We build technology for real work.</h1>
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
        <div class="home-hero-card"><div><strong>∞</strong><span>Possibilities</span></div><p>Turning ambitious ideas into practical solutions.</p></div>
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
    <div class="home-service-grid">${services.map((service, index) => {
      const [description, items] = serviceCopy[index];
      return `<article class="home-service-card">
        <span class="home-service-icon"><img src="${art}imgSvg${index || ""}.svg" alt=""></span>
        <h3>${service.title}</h3><p>${description}</p>
        <ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>
        <a href="/services/${service.id}/" aria-label="Learn more about ${service.title}">Learn more <span aria-hidden="true">→</span></a>
      </article>`;
    }).join("")}</div>
  </div></section>`;
}

export function workSection(contact = "#contact") {
  return `<section class="home-work" id="work" aria-labelledby="home-work-title"><div class="shell">
    <div class="home-work-head">
      <div><p class="home-kicker">Featured Work</p><h2 id="home-work-title">Projects We’re Proud Of</h2></div>
      <div class="home-filters" role="group" aria-label="Filter projects" hidden>
        ${["All", "Web & Mobile", "Branding", "Infrastructure"].map((category, index) => `<button type="button" data-filter="${category}" aria-pressed="${index === 0}">${category}</button>`).join("")}
      </div>
    </div>
    <div class="home-work-grid">${work.map(([name, category, image, style, width]) => `<article class="home-project" data-category="${category}">
      <a href="${contact}" class="home-project-link" data-project>
        <div class="home-project-art home-project-${style}"><img src="${art}imgClient${image}Png.png" alt="" width="${width}" loading="lazy"></div>
        <div class="home-project-caption"><div><p class="home-kicker">${category}</p><h3>${name}</h3></div><span aria-hidden="true">↗</span></div>
      </a>
    </article>`).join("")}</div>
    <p class="home-filter-status" role="status"></p>
    <dialog class="home-project-dialog" aria-labelledby="home-dialog-title">
      <form method="dialog"><button type="submit" aria-label="Close project">×</button></form>
      <div class="home-dialog-art"></div><p class="home-kicker home-dialog-category"></p><h2 id="home-dialog-title"></h2>
      <a href="${contact}" class="home-pill home-blue-pill">Discuss a similar project</a>
    </dialog>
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
    <button class="home-logo-toggle" type="button" hidden>Pause logos</button>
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
      <ol>${steps.map(([title, description], index) => `<li><span aria-hidden="true">0${index + 1}</span><h3>${title}</h3><p>${description}</p></li>`).join("")}</ol>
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
        <ul><li><span aria-hidden="true">✉</span><a class="email" href="mailto:${email}">${email}</a></li><li><span aria-hidden="true">⌖</span>Addis Ababa, Ethiopia</li></ul>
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
