# Star_leather

Responsive LEATHER SHOP frontend for Ambur, Tamil Nadu. Built with React, Vite, JavaScript, Tailwind CSS, custom CSS, GSAP, ScrollTrigger, Flip, @gsap/react, Lenis, React Router, Lucide, Context, LocalStorage and static JSON.

## Run locally

Use Node.js 22 LTS or newer.

```sh
npm ci
npm run dev
```

The default preview is http://127.0.0.1:5173. To create the static production output:

```sh
npm run build
npm run preview
```

## Frontend features

- Home, About, Products, Services, Product Details, Contact, Wishlist and Cart, plus a not-found page.
- Local search, category filters, price/name sorting, saved favourites, bag and quantity controls.
- Wishlist and bag persist in the current browser. No account is required.
- Contact and newsletter forms validate locally and clearly confirm that nothing was submitted.
- Responsive mobile navigation, accessible labels, keyboard focus and reduced-motion support.
- GSAP page/section/hero animation, collection hover effects, Flip filtering and Lenis scroll integration.

No backend, payment gateway, authentication service or database is included.

## Verification

```sh
npm test
```

Tests use installed Google Chrome on Windows when available. Otherwise install Playwright Chromium with `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. The test configuration starts Vite when a preview is not already running.

The suite checks routes and images at 1440, 834, 390 and 320 pixels; console errors; overflow; search/filter/sort; wishlist and cart persistence; quantities; forms; mobile keyboard navigation; reduced motion; corrupted storage recovery; and automated WCAG A/AA accessibility checks.

For static hosting, configure an SPA fallback to `index.html` so direct React Router links work. This project has not been deployed by this task.

## Design and asset notes

See [implementation notes](docs/IMPLEMENTATION.md) for visual deviations, missing assets and unconfirmed business information. See [image prompts](docs/IMAGE_PROMPTS.json) for the nine generated replacement assets. The finished, optimized site images are in `public/images/`.

Only this project is in the repository. Dependencies, production output, local inspection scripts, source-crop archives, generated PNG masters and temporary test results are excluded.
