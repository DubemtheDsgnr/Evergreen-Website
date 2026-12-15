// Builds a page for each product (produce/<slug>.html) from product.html,
// with its own title, description and link preview image.
// Run after changing products in assets/site.js:  node tools/build-products.mjs
import fs from "node:fs";
const SITE = "https://evergreenfarms.vercel.app";
const js = fs.readFileSync("assets/site.js", "utf8");
const body = js.slice(js.indexOf("const P = ["), js.indexOf("\n];", js.indexOf("const P = [")) + 3);
const P = new Function(body + "; return P;")();
const tpl = fs.readFileSync("product.html", "utf8");
const esc = s => String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=630&q=80`;
fs.mkdirSync("produce", {recursive: true});
for (const p of P) {
  const title = `${p.n} | Evergreen Farms`, url = `${SITE}/produce/${p.slug}`;
  let h = tpl
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(p.about)}">\n<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(p.t)} Order on WhatsApp.">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img(p.img)}">`)
    .replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(p.alt)}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${img(p.img)}">`)
    .replace('<body data-page="produce">', `<body data-page="produce" data-slug="${p.slug}">`);
  fs.writeFileSync(`produce/${p.slug}.html`, h);
}
// Sitemap
const pages = ["/", "/produce", "/farm", "/contact", ...P.map(p => `/produce/${p.slug}`)];
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(u => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Built ${P.length} product pages and sitemap.xml`);
