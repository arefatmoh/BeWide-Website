# BeWide Technologies website

Marketing site for BeWide Technologies. The build uses Node.js 22 and generates static HTML, CSS, and JavaScript without third-party runtime dependencies.

## Local preview

Run `npm run dev` and open the URL printed in the terminal. Run `npm run build` to generate deployable files in `dist/`.

## Content and structure

- `content.mjs` holds services, projects, the delivery process, and the contact email.
- `build.mjs` defines the shared layout, routes, metadata, sitemap, and 404 page.
- `homepage.mjs` and `public/assets/homepage.css` contain the shared Figma-inspired navigation, cards, section layouts, and footer. The original artwork is in `public/assets/figma-home/` and `public/assets/figma-carousel/`.
- `public/assets/site.css` defines design tokens, responsive layouts, and motion. Alata and Inter are hosted locally with their licenses in the same folder.
- `public/assets/site.js` handles keyboard dismissal of the mobile menu, service preselection, and email draft creation.

The contact page prepares a draft addressed to the company's published inbox. Visitors send it from their email app. Direct submission from the website would require a delivery service and recipient configuration.

## Design

The homepage follows the [original BeWide Figma frame](https://www.figma.com/design/glOgoW2kiJAPqlyXJEDIsz/bewide-new-website-design?node-id=177-2349) with the revised hero copy and restored logo track. Services, Projects, Products, About Us, and Contact extend that frame’s visual style to their own routes.

The current site and the Figma draft list different phone numbers. Confirm the public number before adding one. The displayed figures and sample testimonial are approved for this version. The portfolio uses the Figma project cards and public product and app listings. The Mecca photograph is the [image used on Umrago](https://images.unsplash.com/photo-1579003223313-8053dc9d10aa).

## Deployment

Serve `dist/` from the web root with directory index support and `404.html` as the error page. The generated canonical URLs and sitemap use `https://bewidetech.com`. For a separate staging domain, restrict indexing at the hosting layer.
