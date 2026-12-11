import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { projects, services } from "./content.mjs";
import {
  aboutSection, contactBanner, contactSection, processSection, renderHomepage,
  servicesSection, siteFooter, siteHeader, testimonialSection, workSection,
} from "./homepage.mjs";

const root = fileURLToPath(new URL("./", import.meta.url));
const output = join(root, "dist");
const domain = "https://bewidetech.com";
const pages = new Map();
const [featured] = projects;

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const link = (label, href, style = "text-link") => `<a class="${style}" href="${escape(href)}">${escape(label)} ${arrow}</a>`;
const eyebrow = text => `<p class="eyebrow">${escape(text)}</p>`;
const projectPath = project => `/${project.product ? "products" : "work"}/${project.id}/`;

function page(path, title, description, body, { index = true } = {}) {
  const home = path === "/";
  const fullTitle = home ? "BeWide Technologies | Software, IT, Branding & Training" : `${title} | BeWide Technologies`;
  const canonical = domain + path;
  pages.set(path, { index, html: `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(fullTitle)}</title><meta name="description" content="${escape(description)}">
${index ? `<link rel="canonical" href="${canonical}">` : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#00377e"><meta property="og:type" content="website">
<meta property="og:title" content="${escape(fullTitle)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/assets/favicon.png"><link rel="preload" href="/assets/alata.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/homepage.css">
<script src="/assets/site.js" defer></script><script src="/assets/homepage.js" defer></script></head>
<body class="figma-home${home ? "" : " inner-page"}">${siteHeader(path)}<main id="main" tabindex="-1">${body}</main>${siteFooter(path)}</body></html>` });
}

function projectCard(project) {
  return `<article class="project-card ${project.style}">
    <a href="${projectPath(project)}">
      <div class="project-art" aria-hidden="true">${projectVisual(project, false)}<span class="project-arrow">↗</span></div>
      <div class="project-summary">${eyebrow(project.type)}<h3>${escape(project.name)}</h3><p>${escape(project.description)}</p></div>
    </a>
  </article>`;
}

function projectVisual(project, describe) {
  return project.image
    ? `<img src="${project.image}" alt="${describe ? escape(project.imageAlt) : ""}" loading="lazy" decoding="async">`
    : `<span lang="am" aria-hidden="true">${escape(project.artLabel)}</span>`;
}

function projectCTA() {
  return `<section class="inner-cta"><div class="shell">${contactBanner()}</div></section>`;
}

function pageIntro(label, title, summary, action = "") {
  return `<section class="inner-hero"><div class="shell">
    ${eyebrow(label)}<h1>${escape(title)}</h1><p class="inner-lead">${escape(summary)}</p>${action}
    </div><div class="home-waves" aria-hidden="true"><img src="/assets/figma-home/imgWavesPng.png" alt=""><img src="/assets/figma-home/imgWavesPng.png" alt=""></div></section>`;
}

const primary = "home-pill home-blue-pill";
const onBlue = "home-pill home-white-pill";

page("/", "Home", "BeWide Technologies is an Addis Ababa technology partner for software development, IT solutions, creative branding, and professional training.", renderHomepage(inquiryForm));

page("/work/", "Projects", "Explore BeWide’s work across software development, branding, and IT infrastructure.", `
  ${pageIntro("Projects", "Work across disciplines.", "Explore BeWide’s software, branding, and infrastructure projects.", link("Browse projects", "#work", onBlue))}
  ${workSection("/contact/")}
  <section class="section listing"><div class="shell"><div class="section-head"><h2>Products and supported apps</h2></div>
    <div class="project-grid">${projects.map(projectCard).join("")}</div></div></section>
  ${projectCTA()}
`);

page("/products/", "Products", "Explore Umrago, a travel platform from BeWide Technologies.", `
  ${pageIntro("Products", "Products by BeWide", "Explore the products we build and operate.", link("Explore Umrago", "#umrago", onBlue))}
  <section class="section listing inner-tinted" id="umrago"><div class="shell inner-product">
    <div class="inner-product-copy"><p class="home-kicker">Travel platform</p><h2>Umrago</h2><p class="lead">${escape(featured.background)}</p>
      <ul class="feature-list">${featured.features.map(feature => `<li>${escape(feature)}</li>`).join("")}</ul>
      ${link("About Umrago", projectPath(featured), primary)} ${link(featured.label, featured.url)}
    </div><div class="detail-art ${featured.style}">${projectVisual(featured, true)}</div>
  </div></section>${projectCTA()}
`);

for (const project of projects) {
  page(projectPath(project), project.name, project.description, `
    ${pageIntro(project.type, project.name, project.description)}
    <section class="section listing"><div class="shell split"><div>
      <a class="text-link" href="${project.product ? "/products/" : "/work/"}">← Back to ${project.product ? "products" : "projects"}</a>
      <h2>About the ${project.product ? "product" : "app"}</h2><p class="lead">${escape(project.background)}</p>
      ${project.features ? `<ul class="feature-list">${project.features.map(value => `<li>${escape(value)}</li>`).join("")}</ul>` : ""}
      ${link(project.label, project.url, primary)}
    </div><div class="detail-art ${project.style}">${projectVisual(project, true)}</div></div></section>
    ${projectCTA()}
  `);
}

page("/services/", "Services", "Explore software development, IT solutions, creative branding, and professional training from BeWide Technologies.", `
  ${pageIntro("Services", "Technology for the work ahead.", "Find the expertise you need to build a product, improve your operations, shape your brand, or develop your team.", link("Explore services", "#services", onBlue))}
  ${servicesSection()}${processSection()}${projectCTA()}
`);

for (const service of services) {
  page(`/services/${service.id}/`, service.title, service.intro, `
    ${pageIntro("Services", service.title, service.intro)}
    <section class="section listing"><div class="shell split"><div>
      <a class="text-link" href="/services/">← All services</a><h2>How we can help</h2>
      <ul class="feature-list">${service.capabilities.map(value => `<li>${escape(value)}</li>`).join("")}</ul>
      ${link("Discuss your project", "/contact/?service=" + service.id, primary)}
      </div><aside class="related"><h3>Explore another service</h3>${services.filter(value => value !== service).map(value => link(value.title, "/services/" + value.id + "/")).join("")}</aside>
    </div></section>${projectCTA()}
  `);
}

page("/about/", "About Us", "BeWide Technologies is a technology and creative partner based in Addis Ababa, Ethiopia.", `
  ${pageIntro("About Us", "A technology and creative partner.", "Based in Addis Ababa, Ethiopia. We bring software, IT, branding, and training together to help organizations move forward.", link("Meet BeWide", "#about", onBlue))}
  ${aboutSection()}${processSection()}${testimonialSection()}${projectCTA()}
`);

function inquiryForm() {
  return `<form class="inquiry" hidden>
      <label>Full name<input name="name" autocomplete="name" maxlength="100" required placeholder="Your name"></label>
      <label>Email<input name="email" type="email" autocomplete="email" maxlength="200" required placeholder="you@company.com"></label>
      <label>Service<select name="service"><option value="">Select a service</option>
        ${services.map(service => `<option value="${service.id}">${escape(service.title)}</option>`).join("")}
        <option value="other">Other or still deciding</option></select></label>
      <label>Message<textarea name="message" rows="5" maxlength="1500" required placeholder="Tell us about your project"></textarea></label>
      <button class="${primary}" type="submit" aria-describedby="email-note">Open email draft</button>
      <p class="form-note" id="email-note">This opens a draft in your email app for you to send.</p>
      <p role="status" class="form-note"></p>
    </form>`;
}

page("/contact/", "Contact", "Contact BeWide Technologies to discuss a project, partnership, or training need.", `
  ${pageIntro("Contact", "Let’s talk about your project.", "Tell us what you’re working on and how BeWide can help.", link("Tell us about your project", "#inquiry", onBlue))}
  ${contactSection(inquiryForm)}
`);

page("/404.html", "Page not found", "Find what you’re looking for on the BeWide Technologies site.", `
  ${pageIntro("404", "Page not found.", "Choose a page from the menu or return to the homepage.", link("Back to home", "/", onBlue))}
`, { index: false });

await mkdir(output, { recursive: true });
await cp(join(root, "public"), output, { recursive: true });
for (const [path, { html }] of pages) {
  const file = path.endsWith(".html") ? join(output, path.slice(1)) : join(output, path.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
const urls = [...pages].filter(([, entry]) => entry.index).map(([path]) => `  <url><loc>${domain}${path}</loc></url>`);
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
await writeFile(join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
console.log(`Built ${pages.size} pages in dist/`);
