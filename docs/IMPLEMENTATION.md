# Implementation notes

## Reference and approved image change

The supplied PDF and responsive mockup established the palette, type, rounded cards, component order and desktop/tablet/mobile composition. The expected `Leather_Shop_Assets_PNG.zip` was not available in the workspace or Downloads. Fourteen screenshot-resolution crops were extracted from the PDF and inspected. The catalogue states that layered artwork and original full-resolution photographs were not available.

After seeing the pixel quality, the user requested similar, sharper replacement images. Nine high-resolution images were generated with the built-in image tool: hero, duffle, Oxford shoes, wallet, messenger, tote collection, craftsmanship, Ambur-inspired townscape and leather texture. The Oxford and wallet images also serve their collection cards. These are illustrative representations, not verified inventory or documentary photographs. The exact prompts are in `IMAGE_PROMPTS.json`.

Optimized WebP assets are committed under `public/images`. Original crops, rendered PDF pages, generated PNG masters and desktop/tablet/mobile comparison screenshots remain in the local ignored `reference` directory. No full screenshot is used as the site background.

## Visual deviations

- The user-approved replacement photography retains the reference subjects and palette but differs in product detail, lighting and crop. The hero composition and mobile placement were adapted for the replacement image.
- Responsive layouts extend below the truncated mobile mockup to include the remaining required sections. Four best sellers appear in a mobile two-column grid; all remain reachable without a fake carousel.
- All headings, buttons, navigation, banners and logos are HTML, CSS or Lucide icons. The original raster logo, navigation strips and responsible-choice card were not embedded because they contain baked-in UI.
- Original hero badges, collection-label fragments and product-heart controls could not be perfectly isolated at source resolution. The clean replacement images remove those limitations.
- The responsible-choice card uses a flat olive fill and real text. No gradient or glass effect was introduced.
- The reference account icon, follower links, 25,000-customer count and unsupported social destinations were omitted. No authentication or invented social account is linked.
- Prices and review figures shown in the sample catalogue follow the reference. A footer note and relevant page notes identify them as illustrative. Testimonials are clearly labelled as samples.

## Information awaiting business confirmation

Store street address, telephone, email, hours, actual inventory, sizes, materials, dimensions, stock, prices, tax treatment, service availability, repair terms, delivery coverage, shipping threshold, return policy, sourcing/certification claims, customer reviews, brand history and social URLs remain unconfirmed.

Only the user-provided store name and Ambur/Tamil Nadu location are treated as supplied business details. Belts and Accessories have honest empty states because no corresponding products were supplied. Contact and newsletter submissions are never transmitted or saved. Cart review never places an order or collects payment.

## Architecture and access

Product and collection data: `src/data/`. Browser persistence: `src/store.jsx`, with validation and storage-failure handling. Shared components: `src/components/`. Routes: `src/App.jsx` and `src/pages/`. Tokens and responsive styling: `src/styles.css`. Breakpoints are 1200, 960, 700 and 370 pixels.

Animations are scoped with `useGSAP`/GSAP context cleanup. Lenis advances from the GSAP ticker and updates ScrollTrigger. Reduced motion bypasses smooth scrolling and entrance/Flip animations. Images have reserved dimensions, forms use semantic labels and native validation, controls have accessible names, and mobile menu/search close with Escape and return focus.

## Verification scope

Production build and nine Playwright tests pass. Screenshots were compared with the supplied design at desktop, tablet and phone widths. The suite checks all primary and extension routes plus a not-found route at four widths. Automated accessibility checks cover the homepage, catalogue, product detail, contact and bag at desktop and phone widths. Automated checks do not replace a full manual assistive-technology audit.

This delivery stops at the frontend. No backend or hosting deployment is included.
