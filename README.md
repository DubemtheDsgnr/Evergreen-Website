# Evergreen Farms

Website for Evergreen Farms, Grailland, Iju Hills: roses, lilies, green vegetables, okra, pepper, habanero, pineapple and oranges. Orders are placed on WhatsApp; farmland is available to lease.

Static site deployed on Vercel.

## Pages
- `/` home (`index.html`)
- `/produce` all produce (`produce.html`)
- `/produce/<slug>` product detail, e.g. `/produce/roses` (`produce/<slug>.html`, built from `product.html`)
- `/farm` our farm, greenhouses and gallery (`farm.html`)
- `/contact` contact us with map (`contact.html`)

## Editing
Shared header, footer, product data and helpers live in `assets/site.js`; shared styles in `assets/site.css`.

- **WhatsApp number:** set `const WA = ""` at the top of `assets/site.js` (international format, digits only, e.g. `2348012345678`).
- **Availability:** in `const P` in `assets/site.js`, set each product's `a:` to `"yes"` (Available), `"low"` (Limited) or `"no"` (Out of season). Out-of-season items show "Ask when it's back" instead of "Make an order".
- **Product details:** each product in `const P` has `about`, `uses`, `care`, photos (`img`, `gallery`) and an optional close-up video (`vid`).

## Link preview
`og.png` (1200×630) is the image shown when the site is shared on WhatsApp, Instagram and other apps. It is set on every page with `og:image` tags.

## After changing products
Product pages in `produce/` and `sitemap.xml` are generated from the product list in `assets/site.js`, so each product link has its own title and preview photo. After adding, renaming or removing a product, run:

    node tools/build-products.mjs

`404.html` is shown for any address that doesn't exist. `robots.txt` and `sitemap.xml` help search engines find every page.
