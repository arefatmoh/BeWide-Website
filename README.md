# BeWide Technologies website

Marketing site for BeWide Technologies. The build uses Node.js 22 and generates static HTML, CSS, and JavaScript without third-party runtime dependencies.

## Local preview

Run `npm run dev` and open the URL printed in the terminal. Run `npm run build` to generate deployable files in `dist/`.

## Content and structure

- `public/assets/social-preview.png` is the image shown when a page is shared.
- `content.mjs` holds services, products, featured projects (each with its own page and optional details), the delivery process, the contact email, the phone number, and the contact form key.
- `build.mjs` defines the shared layout, routes, metadata, sitemap, and 404 page.
- `homepage.mjs` and `public/assets/homepage.css` contain the shared Figma-inspired navigation, cards, section layouts, and footer. The original artwork is in `public/assets/figma-home/` and `public/assets/figma-carousel/`.
- `public/assets/site.css` defines design tokens, responsive layouts, and motion. Alata and Inter are hosted locally with their licenses in the same folder.
- `public/assets/motion.css` and `public/assets/motion.js` hold the animations, hover effects, and the header that follows the page. The circle, ring, and dot timings come from the Figma file.
- `public/assets/site.js` handles keyboard dismissal of the mobile menu, service preselection, and the contact form.

The contact form sends messages through [Web3Forms](https://web3forms.com/). Set `formKey` in `content.mjs` to the access key for the receiving inbox, then rebuild. While the key is empty, the form opens an email draft in the visitor's email app instead.

## Design

The homepage follows the [original BeWide Figma frame](https://www.figma.com/design/glOgoW2kiJAPqlyXJEDIsz/bewide-new-website-design?node-id=177-2349) with the revised hero copy and restored logo track. Services, Projects, Products, About Us, and Contact extend that frame’s visual style to their own routes.

The displayed figures and sample testimonial are approved for this version. The portfolio uses the Figma project cards and public product and app listings. The Mecca photograph is the [image used on Umrago](https://images.unsplash.com/photo-1579003223313-8053dc9d10aa).

## Deployment

Serve `dist/` from the web root with directory index support and `404.html` as the error page. The generated canonical URLs and sitemap use `https://bewidetech.com`. For a separate staging domain, restrict indexing at the hosting layer.
