#!/usr/bin/env node
/* Builds static, shareable blog pages (English + Bangla) and sitemap.xml from data/site.js.
 *
 *   Run from the repo root:   node tools/build-posts.js
 *
 * For every post it writes:
 *   blog-<slug>.html       (English)
 *   bn-blog-<slug>.html    (Bangla, only if the post has a `bn` object)
 * Each page has its own title, description, canonical URL, hreflang links, Open Graph /
 * Twitter share tags (cover image as PNG) and BlogPosting structured data.
 * Share images: for a cover "assets/blog/x.svg" the PNG "assets/blog/x.png" must exist
 * (Facebook and LinkedIn do not show SVG previews).
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/site.js"), "utf8"), ctx);
const S = ctx.window.SITE;
const ORIGIN = (S.website || "https://didarulrana.github.io/").replace(/\/$/, "");

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const loc = (p, l) => (l === "bn" && p.bn ? p.bn : p);
const fileOf = (p, l) => (l === "bn" ? "bn-blog-" : "blog-") + p.slug + ".html";
const T = {
  en: { all: "← All posts", more: "← More posts", contact: "Get in touch", read: (n) => n + " min read", locale: "en_US", date: (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) },
  bn: { all: "← সব পোস্ট", more: "← আরও পোস্ট", contact: "যোগাযোগ করুন", read: (n) => n.toLocaleString("bn-BD") + " মিনিটের পড়া", locale: "bn_BD", date: (d) => new Date(d + "T00:00:00").toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }) }
};
const minutes = (t, l) => Math.max(1, Math.round(t.body.map((b) => (Array.isArray(b.v) ? b.v.join(" ") : b.v || "")).join(" ").split(/\s+/).length / (l === "bn" ? 160 : 200)));
const chips = (a) => (a && a.length ? `<div class="chips">${a.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : "");
const blocks = (body) => body.map((b) =>
  b.t === "h" ? `<h2>${esc(b.v)}</h2>`
  : b.t === "ul" ? `<ul>${b.v.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
  : b.t === "img" ? `<figure class="post-figure"><img src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy" decoding="async">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`
  : `<p>${esc(b.v)}</p>`).join("\n      ");

function pageHtml(p, l) {
  const t = loc(p, l), tr = T[l];
  const url = `${ORIGIN}/${fileOf(p, l)}`;
  const altUrls = ["en", "bn"].filter((x) => x === "en" || p.bn).map((x) => [x, `${ORIGIN}/${fileOf(p, x)}`]);
  const png = p.cover ? p.cover.replace(/\.svg$/i, ".png") : "assets/profile.jpg";
  const ogImg = `${ORIGIN}/${png}`;
  const title = `${t.title} | ${S.name}`;
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: t.title, description: t.excerpt, image: ogImg, inLanguage: l,
    datePublished: p.date, dateModified: p.date, keywords: (p.tags || []).join(", "),
    mainEntityOfPage: url,
    author: { "@type": "Person", name: S.name, url: ORIGIN + "/" }
  };
  const sw = p.bn ? `<nav class="lang-switch" aria-label="Language">
        <a href="${fileOf(p, "en")}" hreflang="en" lang="en"${l === "en" ? ' class="on" aria-current="page"' : ""}>English</a>
        <a href="${fileOf(p, "bn")}" hreflang="bn" lang="bn"${l === "bn" ? ' class="on" aria-current="page"' : ""}>বাংলা</a>
      </nav>` : "";
  const bnFont = l === "bn" ? "&family=Noto+Sans+Bengali:wght@400;600;700" : "";
  return `<!doctype html>
<html lang="${l}" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(t.excerpt)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
${altUrls.map(([x, u]) => `  <link rel="alternate" hreflang="${x}" href="${u}">`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}/${fileOf(p, "en")}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${esc(S.name)}">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.excerpt)}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${tr.locale}">
${p.bn ? `  <meta property="og:locale:alternate" content="${T[l === "en" ? "bn" : "en"].locale}">\n` : ""}  <meta property="og:image" content="${ogImg}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(t.coverAlt || t.title)}">
  <meta property="article:published_time" content="${p.date}">
${(p.tags || []).map((x) => `  <meta property="article:tag" content="${esc(x)}">`).join("\n")}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(t.title)}">
  <meta name="twitter:description" content="${esc(t.excerpt)}">
  <meta name="twitter:image" content="${ogImg}">
  <meta name="theme-color" content="#0a0e14">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700${bnFont}&display=swap" rel="stylesheet">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
  <link rel="stylesheet" href="css/style.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-page="post-static" data-lang="${l}">
  <main id="app">
    <section class="page-hero"><div class="container article" lang="${l}">
      <a href="blog.html?lang=${l}">${tr.all}</a>
      ${sw}
      <h1 style="font-size:clamp(2rem,5vw,3rem);margin-top:16px">${esc(t.title)}</h1>
      <div class="post-meta">${tr.date(p.date)} · ${tr.read(minutes(t, l))}</div>${chips(p.tags)}
    </div></section>
    <section class="section"><div class="container article" lang="${l}">
      ${p.cover ? `<img class="post-cover post-cover-lg" src="${esc(p.cover)}" alt="${esc(t.coverAlt || t.title)}" width="1200" height="630" decoding="async">\n      ` : ""}${blocks(t.body)}
      <div class="btn-row"><a class="btn btn-ghost" href="blog.html?lang=${l}">${tr.more}</a><a class="btn btn-primary" href="contact.html">${tr.contact}</a></div>
    </div></section>
  </main>
  <script src="data/site.js"></script>
  <script src="js/main.js"></script>
  <script src="js/pages.js"></script>
</body>
</html>
`;
}

// ---- write post pages ----
const written = [];
for (const p of S.posts) {
  for (const l of ["en", "bn"]) {
    if (l === "bn" && !p.bn) continue;
    fs.writeFileSync(path.join(root, fileOf(p, l)), pageHtml(p, l));
    written.push(fileOf(p, l));
  }
}

// ---- sitemap ----
const today = new Date().toISOString().slice(0, 10);
const staticPages = ["", "about.html", "experience.html", "packages.html", "certifications.html", "research.html", "resume.html", "blog.html", "contact.html"];
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
for (const f of staticPages) xml += `  <url><loc>${ORIGIN}/${f}</loc><lastmod>${today}</lastmod></url>\n`;
for (const p of S.posts) {
  for (const l of ["en", "bn"]) {
    if (l === "bn" && !p.bn) continue;
    xml += `  <url><loc>${ORIGIN}/${fileOf(p, l)}</loc><lastmod>${p.date}</lastmod>\n`;
    for (const x of ["en", "bn"]) if (x === "en" || p.bn) xml += `    <xhtml:link rel="alternate" hreflang="${x}" href="${ORIGIN}/${fileOf(p, x)}"/>\n`;
    xml += `  </url>\n`;
  }
}
xml += `</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);

// ---- warn about missing share images ----
for (const p of S.posts) {
  if (!p.cover) continue;
  const png = path.join(root, p.cover.replace(/\.svg$/i, ".png"));
  if (!fs.existsSync(png)) console.warn("WARNING: missing share image " + path.relative(root, png));
}
console.log("Wrote " + written.length + " post pages and sitemap.xml");
