/* Evergreen Farms: shared data, header, footer and helpers */

// The farm's WhatsApp number, international format, digits only, e.g. "2348012345678".
// Left empty, WhatsApp opens and asks the customer to choose a contact.
const WA = "";
const wa = m => "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
const U = (id, w) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 700) + "&q=75";
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// Availability: "yes" = Available, "low" = Limited, "no" = Out of season. Update as the harvest changes.
const AV = {yes: "Available", low: "Limited", no: "Out of season"};

// Produce. img/gallery are Unsplash photo ids; vid is a Mixkit clip id.
const P = [
 {id:"rose", c:"#ffd3df", slug:"roses", a:"yes", n:"Roses", k:"Flowers", tag:"Greenhouse grown", where:"Greenhouse",
  t:"Fresh-cut stems for bouquets, events and gifts.",
  about:"Our roses are grown in the greenhouses at Evergreen Farms and cut fresh for bouquets, weddings, events and gifts. Order a few stems for home or larger quantities for décor.",
  uses:["Bouquets and gifts","Weddings and events","Home and office décor"],
  care:["Trim stems at an angle before placing them in water","Change the water every two days","Keep away from direct sun and heat"],
  img:"1494972308805-463bc619d34e", alt:"Red roses", gallery:["1559779080-6970e0186790","1582758054019-6e219958f733"], vid:38365},
 {id:"lily", c:"#f1e6ff", slug:"lilies", a:"yes", n:"Lilies", k:"Flowers", tag:"Greenhouse grown", where:"Greenhouse",
  t:"Elegant, fragrant blooms for arrangements.",
  about:"Lilies from our greenhouses bring height, fragrance and elegance to any arrangement. They are a favourite for events, sympathy flowers and statement bouquets.",
  uses:["Arrangements and centrepieces","Events and ceremonies","Sympathy and remembrance flowers"],
  care:["Remove the pollen tips as flowers open to avoid stains","Trim stems and use clean, fresh water","Remove faded blooms so buds keep opening"],
  img:"1486102515046-44130769cb25", alt:"White lily flower", gallery:["1775338144565-b7fc4ac80fb6"]},
 {id:"greens", c:"#ddf5c4", slug:"green-vegetables", a:"yes", n:"Green vegetables", k:"Vegetables", tag:"Picked fresh", where:"Farm beds",
  t:"Tender leafy greens for soups and stews.",
  about:"Tender leafy greens picked fresh from our farm beds, ready for soups, stews and salads. Tell us what you are cooking and we will advise on the best greens available that week.",
  uses:["Soups and stews","Salads and wraps","Smoothies and juices"],
  care:["Wrap loosely in a paper towel and refrigerate","Wash just before cooking, not before storing","Use within a few days for the best flavour"],
  img:"1692011435130-c95a0d94224b", alt:"Hands holding green leafy vegetables", gallery:["1774527917846-76e7350f0629"], vid:34628},
 {id:"okra", c:"#e4f6c9", slug:"okra", a:"yes", n:"Okra", k:"Vegetables", tag:"Picked fresh", where:"Farm beds",
  t:"Young, crisp pods for okra soup.",
  about:"Young, tender okra pods harvested while they are still crisp. Perfect for okra soup, stews and grilling.",
  uses:["Okra soup","Stews","Grilled or stir-fried"],
  care:["Keep pods dry and store in the fridge","Use within two to three days","Slice just before cooking"],
  img:"1425543103986-22abb7d7e8d2", alt:"Okra in a white bowl", gallery:["1759860002366-0d8dd828742c"]},
 {id:"pepper", c:"#ffd6cf", slug:"pepper", a:"yes", n:"Pepper", k:"Vegetables", tag:"Picked fresh", where:"Farm beds",
  t:"Bright red pepper for stews and sauces.",
  about:"Bright, flavourful red pepper for everyday cooking. The base of a good stew, sauce or pepper soup.",
  uses:["Stew and sauce base","Pepper soup","Jollof and fried rice"],
  care:["Store in a cool place or in the fridge","Blend extra pepper and freeze in portions","Wash just before use"],
  img:"1599986937504-92aa9b0d2fac", alt:"Red and green chili peppers", gallery:["1707857204225-b526447975ab"]},
 {id:"habanero", c:"#ffe0c2", slug:"habanero", a:"yes", n:"Habanero", k:"Vegetables", tag:"Hot", where:"Farm beds",
  t:"Fragrant, fiery ata rodo for real heat.",
  about:"Fragrant, fiery habanero (ata rodo) for when you want real heat. A little goes a long way in stews, sauces and marinades.",
  uses:["Pepper sauce","Stews and soups","Marinades"],
  care:["Handle with gloves and keep away from your eyes","Store in the fridge","Freeze whole to keep for longer"],
  img:"1697623847028-b10b40a093dd", alt:"Orange habanero peppers on the plant", gallery:[]},
 {id:"pineapple", c:"#fff0b3", slug:"pineapple", a:"yes", n:"Pineapple", k:"Fruit", tag:"Sweet", where:"Open field",
  t:"Sweet, juicy pineapples from our fields.",
  about:"Sweet, juicy pineapples grown in the open fields at Evergreen Farms. Great for eating fresh, juicing and desserts.",
  uses:["Fresh eating","Juice and smoothies","Desserts and fruit salads"],
  care:["Keep at room temperature until fragrant","Refrigerate once cut","Use cut pineapple within three days"],
  img:"1649960861739-113b8588eaf8", alt:"Pineapple growing on the plant", gallery:["1765052293637-1dced17e0095"]},
 {id:"orange", c:"#ffe1c4", slug:"oranges", a:"yes", n:"Oranges", k:"Fruit", tag:"Sweet", where:"Open field",
  t:"Juicy oranges for juicing or snacking.",
  about:"Juicy oranges picked from our trees. Enjoy them fresh, squeeze them into juice or use them in baking.",
  uses:["Fresh juice","Snacking","Baking and marmalade"],
  care:["Store in a cool, dry place","Refrigerate to keep them fresh for longer","Squeeze juice just before drinking"],
  img:"1579169326371-ccb4e63f7889", alt:"Oranges on the tree", gallery:["1597714026720-8f74c62310ba"]}
];

const orderMsg = p => p.a === "no"
  ? "Hello Evergreen Farms! When will " + p.n.toLowerCase() + " be available again?"
  : "Hello Evergreen Farms! I'd like to order " + p.n.toLowerCase() + ". Please let me know the price and quantities available.";

// Produce card, shared by the home and produce pages
function card(p){
  const off = p.a === "no", url = "/produce/" + p.slug;
  const order = off
    ? `<a class="order ask" href="${wa(orderMsg(p))}" target="_blank" rel="noopener">Ask when it's back</a>`
    : `<a class="order" href="${wa(orderMsg(p))}" target="_blank" rel="noopener"><svg><use href="#wa"/></svg>Make an order</a>`;
  return `<article class="card${off ? " off" : ""}" style="--tile:${p.c||"#e6f8dc"}"><a class="lk ph" href="${url}" aria-label="${esc(p.n)} details"><img loading="lazy" src="${U(p.img)}" alt="${esc(p.alt)}"><span class="tag">${esc(p.tag)}</span></a><div class="bd"><div class="row"><span class="kicker" style="margin:0;font-size:13px">${esc(p.k)}</span><span class="av ${p.a}">${AV[p.a]}</span></div><a class="lk" href="${url}"><h3>${esc(p.n)} <span aria-hidden="true" style="font-size:.8em">→</span></h3></a><p>${esc(p.t)}</p><div class="add">${order}</div></div></article>`;
}

// Header and footer, injected into every page
(function(){
  const page = document.body.dataset.page || "";
  const nav = [["home","/","Home"],["produce","/produce","Produce"],["farm","/farm","Our farm"],["lease","/#lease","Lease land"],["contact","/contact","Contact"]];
  const links = nav.map(([k,h,t]) => `<a href="${h}"${k === page ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("");
  const hd = document.getElementById("site-header");
  if (hd) hd.outerHTML = `<div class="ann"><span class="lg">Orders are placed on WhatsApp. Farmland now available to lease, <a href="/#lease">ask about a plot</a>.</span><span class="sm">Order on WhatsApp · <a href="/#lease">Land to lease</a></span></div>
<header><div class="in">
  <a class="brand" href="/" aria-label="Evergreen Farms home"><img src="/logo.png" alt="Evergreen Farms logo"><span><b>Evergreen Farms</b><small>Grailland, Iju Hills</small></span></a>
  <nav aria-label="Main">${links}</nav>
  <button class="burger" id="burger" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button>
  <div class="cta"><a class="pill wa wa-link" data-msg="Hello Evergreen Farms! I'd like to place an order." href="#" target="_blank" rel="noopener" aria-label="Order on WhatsApp"><svg><use href="#wa"/></svg><span>Order on WhatsApp</span></a></div>
</div></header>
<div class="drawer" id="drawer" role="dialog" aria-label="Menu"><button id="close" aria-label="Close menu">×</button>${links}</div>`;

  const ft = document.getElementById("site-footer");
  if (ft) ft.outerHTML = `<footer><div class="in">
  <div class="ftop"><div><h2>Order from Evergreen Farms</h2><p>Flowers, vegetables and fruit from Grailland, Iju Hills.</p></div><a class="pill wa wa-link" data-msg="Hello Evergreen Farms! I'd like to place an order." href="#" target="_blank" rel="noopener"><svg><use href="#wa"/></svg>Order on WhatsApp</a></div>
  <div class="fcols">
    <div class="fbrand"><img src="/logo.png" alt="Evergreen Farms"><p>Evergreen Farms grows roses, lilies, vegetables and fruit in Grailland, Iju Hills. Nourished by nature.</p></div>
    <div><h4>Produce</h4><ul>${P.map(p => `<li><a href="/produce/${p.slug}">${p.n}</a></li>`).slice(0,4).join("")}<li><a href="/produce">All produce</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="/farm">Our farm</a></li><li><a href="/farm#gallery">Gallery</a></li><li><a href="/#order">How to order</a></li><li><a href="/#lease">Lease farmland</a></li><li><a href="/contact">Contact us</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>Grailland, Iju Hills</li><li><a class="wa-link" data-msg="Hello Evergreen Farms!" href="#" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="/contact#visit">Visit the farm</a></li></ul></div>
  </div>
  <div class="fbot"><span>© 2026 Evergreen Farms. All rights reserved.</span><span>Photos from <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> · Videos from <a href="https://mixkit.co" target="_blank" rel="noopener">Mixkit</a></span></div>
</div></footer>`;

  const dr = document.getElementById("drawer");
  document.getElementById("burger").addEventListener("click", () => dr.classList.add("open"));
  document.getElementById("close").addEventListener("click", () => dr.classList.remove("open"));
  dr.querySelectorAll("a").forEach(a => a.addEventListener("click", () => dr.classList.remove("open")));
})();

function fillWa(){ document.querySelectorAll(".wa-link").forEach(a => a.href = wa(a.dataset.msg)); }
