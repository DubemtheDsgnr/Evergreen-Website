# Evergreen Farms

Website for Evergreen Farms, Grailland, Iju Hills. Roses, lilies, green vegetables, okra, pepper, habanero, pineapple and oranges; orders on WhatsApp; farmland to lease.

Static site: `index.html` + `logo.png`. Deployed on Vercel.

To set the WhatsApp number, edit `const WA = ""` near the bottom of `index.html` (international format, digits only, e.g. `2348012345678`).

To update availability, edit the `a:` value for each product in `const P` in `index.html`: `"yes"` (Available), `"low"` (Limited) or `"no"` (Out of season). Out-of-season items show an "Ask when it's back" button instead of "Make an order".
