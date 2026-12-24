/* Page renderers. Each page's <body data-page="..."> picks one. */
(function () {
  const S = window.SITE;
  const { esc, fmtDate } = window.UI;
  const app = document.getElementById("app");
  const page = document.body.dataset.page;

  /* ---------- Language (posts only: English / Bangla) ---------- */
  const qLang = new URLSearchParams(location.search).get("lang");
  let lang = "en";
  try { lang = qLang === "bn" || qLang === "en" ? qLang : localStorage.getItem("lang") || "en"; } catch (e) { lang = qLang === "bn" ? "bn" : "en"; }
  if (lang !== "bn") lang = "en";
  // Only the blog list follows the chosen language; every other page stays English.
  const uiLang = page === "blog" ? lang : "en";
  const T = {
    en: { blogTitle: "Posts & notes", blogLead: "Notes from IT, networking and my research journey.", search: "Search posts…", all: "All", none: "No posts match your search.", read: (n) => n + " min read" },
    bn: { blogTitle: "পোস্ট ও নোট", blogLead: "IT, নেটওয়ার্কিং আর আমার গবেষণার পথচলা থেকে নোট।", search: "পোস্ট খুঁজুন…", all: "সব", none: "আপনার খোঁজের সাথে মেলে এমন কোনো পোস্ট নেই।", read: (n) => n.toLocaleString("bn-BD") + " মিনিটের পড়া" }
  };
  // Localised view of a post (falls back to English when there is no Bangla version)
  const loc = (p, l) => (l === "bn" && p.bn ? p.bn : p);
  const postFile = (p, l) => (l === "bn" && p.bn ? "bn-blog-" : "blog-") + p.slug + ".html";
  const fmtPostDate = (iso, l) =>
    l === "bn" ? new Date(iso + "T00:00:00").toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }) : fmtDate(iso);
  if (page === "blog" && lang === "bn") {
    const f = document.createElement("link");
    f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap";
    document.head.appendChild(f);
  }

  const chips = (arr) => (arr && arr.length ? `<div class="chips">${arr.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>` : "");
  const head = (eyebrow, title, lead) => `
    <section class="page-hero"><div class="container">
      <span class="eyebrow">${esc(eyebrow)}</span><h1 style="font-size:clamp(2rem,5vw,3.2rem)">${esc(title)}</h1>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
    </div></section>`;
  const readTime = (p, l) => {
    const t = loc(p, l);
    const words = t.body.map((b) => (Array.isArray(b.v) ? b.v.join(" ") : b.v || "")).join(" ").split(/\s+/).length;
    return (T[l] || T.en).read(Math.max(1, Math.round(words / (l === "bn" ? 160 : 200))));
  };
  const postCard = (p) => {
    const l = uiLang, t = loc(p, l);
    return `
    <a class="card post-card reveal"${l === "bn" && p.bn ? ' lang="bn"' : ""} href="${postFile(p, l)}">
      ${p.cover ? `<img class="post-cover" src="${esc(p.cover)}" alt="${esc(t.coverAlt || t.title)}" width="1200" height="630" loading="lazy" decoding="async">` : ""}
      <div class="post-meta">${fmtPostDate(p.date, l)} · ${readTime(p, l)}</div>
      <h3>${esc(t.title)}</h3>
      <p class="muted" style="margin:0">${esc(t.excerpt)}</p>
      ${chips(p.tags)}
    </a>`;
  };
  const toolCard = (t) => `
    <article class="card reveal">
      <div class="post-meta">Free tool</div>
      <h3>${esc(t.name)}</h3>
      <p class="muted" style="margin:0 0 10px">${esc(t.tagline)}</p>
      <p style="margin:0 0 12px">${esc(t.description)}</p>
      ${chips(t.features)}
      <div class="btn-row" style="margin-top:16px"><a class="btn btn-primary" href="${esc(t.url)}" target="_blank" rel="noopener">Open ${esc(t.name)} →</a></div>
      ${t.note ? `<p class="muted" style="font-size:.85rem;margin:12px 0 0">${esc(t.note)}</p>` : ""}
    </article>`;
  const pkgCard = (k) => `
    <article class="card pkg reveal">
      <div class="pkg-icon">${k.icon}</div>
      <h3>${esc(k.name)}</h3>
      <p class="muted">${esc(k.tagline)}</p>
      <ul>${k.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="price">${k.price ? esc(k.price) : "Contact for price"}</div>
      <div class="btn-row"><button class="btn btn-primary" data-order="${esc(k.id)}">Order or gift this</button></div>
    </article>`;
  const expBlock = (x, i) => `
    <div class="tl-item reveal ${i === 0 ? "current" : ""}">
      <div class="card">
        <div class="tl-org">${esc(x.org)}</div>
        <div class="muted" style="font-size:.9rem">${esc(x.location)}${x.about ? " · " + esc(x.about) : ""}</div>
        ${x.roles.map((r) => `
          <div class="role">
            <div class="role-head"><h4>${esc(r.title)}</h4><span class="period">${esc(r.period)}</span></div>
            ${r.highlights.length ? `<ul class="hl">${r.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
            ${chips(r.tags)}
          </div>`).join("")}
      </div>
    </div>`;

  const certs = [...(S.certifications || [])].sort((a, b) => b.date.localeCompare(a.date));
  const dateText = (c) => c.dateLabel || fmtDate(c.date);
  const certThumb = (c, zoom) => c.image
    ? `<div class="cert-thumb"><img src="${esc(c.image)}" alt="Certificate: ${esc(c.title)}" loading="lazy">${zoom ? `<span class="zoom">View ⤢</span>` : ""}</div>`
    : `<div class="cert-thumb cert-ph" aria-hidden="true"><span>${esc(c.badgeText || c.issuer.slice(0, 4))}</span></div>`;
  const certCard = (c) => `
    <button type="button" class="card cert-card reveal" data-cert="${esc(c.id)}" aria-label="View certificate: ${esc(c.title)}">
      ${certThumb(c, true)}
      <div class="cert-body">
        <span class="badge" style="justify-self:start">${esc(c.category)}</span>
        <h3>${esc(c.title)}</h3>
        <div class="cert-issuer">${esc(c.issuer)}</div>
        <div class="post-meta">${dateText(c)}${c.grade ? " · Grade " + esc(c.grade) : ""}</div>
      </div>
    </button>`;

  const R = {};

  /* ---------- CERTIFICATIONS ---------- */
  R.certifications = () => {
    const cats = [...new Set(certs.map((c) => c.category))];
    const issuers = new Set(certs.map((c) => c.issuer)).size;
    return `
    ${head("Certifications", "Certificates & training", "Technical training and professional development I have completed. Click any certificate to view it in full.")}
    <section class="section"><div class="container">
      <div class="grid g3 stats-grid" style="margin-bottom:36px">
        <div class="card stat reveal"><div class="num">${certs.length}</div><div class="lbl">Certificates</div></div>
        <div class="card stat reveal"><div class="num">${issuers}</div><div class="lbl">Issuing organizations</div></div>
        <div class="card stat reveal"><div class="num">${certs.length ? certs[0].date.slice(0, 4) : "–"}</div><div class="lbl">Most recent</div></div>
      </div>
      <div class="section-head">
        <h2>All certificates</h2>
        <div class="chips" id="certFilters"><button class="chip on" data-f="all">All</button>${cats.map((t) => `<button class="chip" data-f="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      </div>
      ${certs.length ? `<div class="grid g3" id="certList"></div>` : `<div class="empty"><div class="big">🎓</div><h3>Certificates coming soon</h3></div>`}
    </div></section>
    <dialog id="certDlg" class="lightbox" aria-label="Certificate viewer">
      <div class="lb-wrap">
        <div class="lb-img"><img id="lbImg" alt=""></div>
        <div class="lb-info">
          <div class="lb-top"><span class="badge" id="lbCat"></span><button class="icon-btn" id="lbClose" aria-label="Close">✕</button></div>
          <h3 id="lbTitle" style="margin:0;font-size:1.4rem"></h3>
          <div class="cert-issuer" id="lbIssuer"></div>
          <div class="muted" id="lbType" style="font-size:.9rem"></div>
          <div class="post-meta" id="lbMeta"></div>
          <p class="muted" id="lbDesc" style="margin:0"></p>
          <div id="lbSkills"></div>
          <div class="btn-row" style="margin-top:6px" id="lbActions"></div>
          <div class="lb-nav"><button class="btn btn-ghost" id="lbPrev">← Previous</button><button class="btn btn-ghost" id="lbNext">Next →</button></div>
        </div>
      </div>
    </dialog>`;
  };

  /* ---------- HOME ---------- */
  R.home = () => `
    <section class="hero">
      <canvas id="net" aria-hidden="true"></canvas>
      <div class="container hero-grid">
        <div>
          <span class="pill"><span class="dot"></span>${esc(S.availability)}</span>
          <h1>Hi, I'm <span class="grad">${esc(S.name)}</span></h1>
          <div class="rotator"><span id="rotator"></span><span class="caret"></span></div>
          <p class="lead">${esc(S.summary)}</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="contact.html">Hire me</a>
            <a class="btn btn-ghost" href="experience.html">View experience</a>
            <a class="btn btn-ghost" href="resume.html">Resume</a>
          </div>
        </div>
        ${S.photo ? `
        <aside class="portrait" aria-label="Photo and current role">
          <div class="portrait-frame"><img src="${esc(S.photo)}" alt="${esc(S.photoAlt || S.name)}" width="500" height="625" fetchpriority="high"></div>
        </aside>` : `
        <aside class="status-card">
          <h3>Right now</h3>
          ${S.currently.map((c) => `
            <div class="status-item"><span class="kind">${esc(c.kind)}</span>
              <strong>${esc(c.title)}</strong><div>${esc(c.org)}</div><div class="muted" style="font-size:.9rem">${esc(c.note)}</div></div>`).join("")}
        </aside>`}
      </div>
    </section>

    <section class="section" style="padding-top:24px"><div class="container grid g4 stats-grid">
      ${S.stats.map((s) => `<div class="card stat reveal"><div class="num" data-count="${s.value}" data-suffix="${esc(s.suffix)}">0</div><div class="lbl">${esc(s.label)}</div></div>`).join("")}
    </div></section>

    <section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Career</span><h2>Where I've worked</h2></div><a href="experience.html">Full experience →</a></div>
      <div class="grid g3">
        ${S.experience.slice(0, 3).map((x) => `
          <div class="card reveal"><span class="kind">${esc(x.roles[0].period)}</span>
            <h3 style="margin-top:6px">${esc(x.roles[0].title)}</h3><div class="muted" style="margin-bottom:10px">${esc(x.org)}</div>
            <p class="muted" style="font-size:.92rem">${esc(x.roles[0].highlights[0] || x.about)}</p></div>`).join("")}
      </div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Gift or order</span><h2>Packages</h2></div><a href="packages.html">All packages →</a></div>
      <div class="grid g4">${S.packages.slice(0, 4).map((k) => `
        <a class="card reveal" href="packages.html" style="color:var(--text)"><div class="pkg-icon">${k.icon}</div><h3>${esc(k.name)}</h3><p class="muted" style="margin:0;font-size:.92rem">${esc(k.tagline)}</p></a>`).join("")}</div>
    </div></section>

    ${(S.tools || []).length ? `<section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Free tools</span><h2>Tools I've built</h2></div><a href="tools.html">All tools →</a></div>
      <div class="grid g2">${S.tools.map(toolCard).join("")}</div>
    </div></section>` : ""}

    ${certs.length ? `<section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Credentials</span><h2>Certifications</h2></div><a href="certifications.html">View all certificates →</a></div>
      <div class="grid g3">${(certs.some((c) => c.featured) ? certs.filter((c) => c.featured) : certs).slice(0, 3).map((c) => `
        <a class="card cert-card reveal" href="certifications.html" style="color:var(--text)">
          ${certThumb(c, false)}
          <div class="cert-body"><h3>${esc(c.title)}</h3><div class="cert-issuer">${esc(c.issuer)}</div><div class="post-meta">${dateText(c)}</div></div>
        </a>`).join("")}</div>
    </div></section>` : ""}

    <section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Toolbox</span><h2>Skills & technologies</h2></div></div>
      <div class="grid g2">
        ${S.skills.map((g) => `<div class="card reveal"><h3>${esc(g.group)}</h3>${chips(g.items)}</div>`).join("")}
      </div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Writing</span><h2>Latest posts</h2></div><a href="blog.html">All posts →</a></div>
      <div class="grid g3">${S.posts.slice(0, 3).map(postCard).join("")}</div>
    </div></section>

    <section class="section"><div class="container" style="text-align:center">
      <h2>Let's work together</h2>
      <p class="lead" style="margin-inline:auto">Looking for an IT engineer who keeps networks stable? Send me a message.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="contact.html">Get in touch</a></div>
    </div></section>`;

  /* ---------- ABOUT ---------- */
  R.about = () => `
    ${head("About", "About me", S.summary)}
    <section class="section"><div class="container grid g2" style="align-items:start">
      <div class="reveal">${S.about.map((p) => `<p>${esc(p)}</p>`).join("")}
        <div class="btn-row"><a class="btn btn-primary" href="contact.html">Contact me</a><a class="btn btn-ghost" href="resume.html">View resume</a></div>
      </div>
      <div class="card reveal"><h3>Quick facts</h3>
        <div class="contact-row"><span class="ic">📍</span><div>${esc(S.location)}</div></div>
        <div class="contact-row"><span class="ic">💼</span><div>${esc(S.currently[0].title)}, ${esc(S.currently[0].org)}</div></div>
        <div class="contact-row"><span class="ic">🎓</span><div>${esc(S.currently[1].title)}, ${esc(S.currently[1].org)}</div></div>
        ${S.languages ? `<div class="contact-row"><span class="ic">🗣️</span><div>${S.languages.map(esc).join(" · ")}</div></div>` : ""}
      </div>
    </div></section>
    <section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Learning</span><h2>Education</h2></div></div>
      <div class="timeline">${S.education.map((e, i) => `
        <div class="tl-item reveal ${e.current ? "current" : ""}"><div class="card">
          <div class="tl-org">${esc(e.school)}</div><div>${esc(e.degree)}</div><span class="period">${esc(e.period)}</span></div></div>`).join("")}
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Toolbox</span><h2>Skills</h2></div></div>
      <div class="grid g2">${S.skills.map((g) => `<div class="card reveal"><h3>${esc(g.group)}</h3>${chips(g.items)}</div>`).join("")}</div>
    </div></section>`;

  /* ---------- EXPERIENCE ---------- */
  R.experience = () => `
    ${head("Experience", "Professional experience", "From classroom instructor to managing IT for a multi-company group.")}
    <section class="section"><div class="container"><div class="timeline">${S.experience.map(expBlock).join("")}</div></div></section>`;

  /* ---------- RESEARCH + PUBLICATIONS ---------- */
  R.research = () => {
    const r = S.research, pubs = S.publications;
    const types = [...new Set(pubs.map((p) => p.type))];
    return `
    ${head("Research", "Research & publications", r.intro)}
    <section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Focus</span><h2>Research interests</h2></div></div>
      <div class="grid g2">${r.interests.map((i) => `<div class="card reveal"><h3>${esc(i.name)}</h3><p class="muted" style="margin:0">${esc(i.text)}</p></div>`).join("")}</div>
    </div></section>
    <section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Work</span><h2>Projects</h2></div></div>
      <div class="grid g2">${r.projects.map((p) => `
        <div class="card reveal"><span class="kind">${esc(p.status)}</span><h3 style="margin-top:6px">${esc(p.title)}</h3>
        <p class="muted">${esc(p.text)}</p>${chips(p.tags)}</div>`).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Output</span><h2>Publications</h2></div>
        ${pubs.length ? `<div class="chips" id="pubFilters"><button class="chip on" data-f="all">All</button>${types.map((t) => `<button class="chip" data-f="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
      </div>
      ${pubs.length
        ? `<div class="grid" id="pubList">${[...pubs].sort((a, b) => b.year - a.year).map((p) => `
          <article class="card reveal" data-type="${esc(p.type)}">
            <div class="post-meta">${esc(p.type)} · ${esc(p.year)}</div>
            <h3>${esc(p.title)}</h3>
            <div class="muted" style="font-size:.92rem">${esc(p.authors)} — <em>${esc(p.venue)}</em></div>
            ${p.abstract ? `<p class="muted" style="margin-top:10px">${esc(p.abstract)}</p>` : ""}
            ${chips(p.tags)}
            <div class="btn-row" style="margin-top:14px">
              ${p.links && p.links.pdf ? `<a class="btn btn-ghost" href="${esc(p.links.pdf)}" target="_blank" rel="noopener">PDF</a>` : ""}
              ${p.links && p.links.doi ? `<a class="btn btn-ghost" href="${esc(p.links.doi)}" target="_blank" rel="noopener">DOI</a>` : ""}
            </div></article>`).join("")}</div>`
        : `<div class="empty reveal"><div class="big">📚</div><h3>Publications coming soon</h3>
           <p>My first papers will appear here. Follow along on <a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>.</p></div>`}
    </div></section>`;
  };

  /* ---------- PACKAGES ---------- */
  R.packages = () => `
    ${head("Packages", "Order or gift a package", "Pick a package for yourself, or send it to a friend or colleague as a gift.")}
    <section class="section"><div class="container grid g2">${S.packages.map(pkgCard).join("")}</div></section>
    <dialog id="orderDlg">
      <form method="dialog" id="orderForm">
        <h3 id="dlgTitle">Order</h3>
        <div class="field"><label for="oName">Your name</label><input id="oName" required></div>
        <div class="field"><label for="oEmail">Your email</label><input id="oEmail" type="email" required></div>
        <label class="check"><input type="checkbox" id="oGift"> This is a gift for someone else</label>
        <div class="field" id="rcpt" hidden><label for="oRcpt">Recipient's name</label><input id="oRcpt"></div>
        <div class="field"><label for="oMsg">Message (optional)</label><textarea id="oMsg"></textarea></div>
        <div class="btn-row"><button class="btn btn-primary" type="submit">Send request by email</button><button class="btn btn-ghost" type="button" id="dlgClose">Cancel</button></div>
      </form>
    </dialog>`;

  /* ---------- TOOLS ---------- */
  R.tools = () => `
    ${head("Tools", "Free tools I've built", "Small, free web tools made to save people time. No sign-up and nothing to install.")}
    <section class="section"><div class="container grid g2">${(S.tools || []).map(toolCard).join("")}</div></section>
    <section class="section alt"><div class="container" style="text-align:center">
      <h2>Have an idea for a tool?</h2>
      <p class="lead" style="margin:0 auto 18px">Tell me what would save you time, and I will see if I can build it.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="contact.html">Get in touch</a></div>
    </div></section>`;

  /* ---------- PRIVACY ---------- */
  R.privacy = () => `
    ${head("Privacy", "Privacy policy", "What this website collects, why, and what you can do about it. Last updated: 24 December 2026.")}
    <section class="section"><div class="container" style="max-width:760px">
      <h2>Who runs this site</h2>
      <p>This is the personal website of ${esc(S.name)}, ${esc(S.location)}.</p>
      <h2>Visit statistics (Google Analytics)</h2>
      <p>This site, including its free tools, uses Google Analytics 4 to understand which pages are visited and how people find them. Google Analytics uses cookies and collects information such as the pages you view, the time spent on them, the referring site, your device and browser type, and your approximate location. I use it only to improve the site. I do not use it to identify you.</p>
      <p>Google processes this data under its own terms. See <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">how Google uses data from sites that use its services</a>.</p>
      <h2>How to opt out</h2>
      <p>You can block or delete cookies in your browser settings, use a content blocker, or install the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" target="_blank">Google Analytics opt-out browser add-on</a>. The site works without analytics.</p>
      <h2>Settings saved in your browser</h2>
      <p>The site remembers your theme and language choice in your browser's local storage.</p>
      <h2>NUB Cover Studio</h2>
      <p>The details you type into the cover page tool are saved in your own browser and the PDF is made on your device. The tool does not send those details to me.</p>
      <h2>When you contact me</h2>
      <p>The contact and order options open your own email app or WhatsApp. If you send a message, I receive what you write and your contact details, and use them only to reply and to provide the service you asked for.</p>
      <h2>Other services</h2>
      <p>The site is hosted on GitHub Pages and loads fonts and some scripts from third parties such as Google Fonts and cdnjs. These services may log technical information such as your IP address. Links to other websites follow their own privacy policies.</p>
      <h2>Questions</h2>
      <p>Email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a> with any question or to ask me to delete a message you sent.</p>
    </div></section>`;

  /* ---------- BLOG ---------- */
  R.blog = () => {
    const tags = [...new Set(S.posts.flatMap((p) => p.tags))];
    const L = T[lang];
    return `
    <div${lang === "bn" ? ' lang="bn"' : ""}>
    ${head("Blog", L.blogTitle, L.blogLead)}
    <section class="section"><div class="container">
      <nav class="lang-switch" aria-label="Language">
        <a href="blog.html?lang=en" data-lang="en" hreflang="en" lang="en" class="${lang === "en" ? "on" : ""}">English</a>
        <a href="blog.html?lang=bn" data-lang="bn" hreflang="bn" lang="bn" class="${lang === "bn" ? "on" : ""}">বাংলা</a>
      </nav>
      <div class="section-head">
        <input class="search" id="q" type="search" placeholder="${esc(L.search)}" aria-label="${esc(L.search)}">
        <div class="chips" id="tagFilters"><button class="chip on" data-f="all">${esc(L.all)}</button>${tags.map((t) => `<button class="chip" data-f="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      </div>
      <div class="grid g3" id="postList"></div>
      <div class="empty" id="noPosts" hidden>${esc(L.none)}</div>
    </div></section>
    </div>`;
  };

  // Old dynamic URL (post.html?id=slug): send visitors to the static, shareable page.
  R.post = () => {
    const id = new URLSearchParams(location.search).get("id");
    const p = S.posts.find((x) => x.slug === id);
    if (!p) return `${head("Blog", "Post not found")}<section class="section"><div class="container"><a class="btn btn-primary" href="blog.html">← Back to blog</a></div></section>`;
    const target = postFile(p, lang);
    location.replace(target);
    return `${head("Blog", "Opening the post…")}<section class="section"><div class="container"><a class="btn btn-primary" href="${target}">Open the post →</a></div></section>`;
  };

  /* ---------- RESUME ---------- */
  R.resume = () => {
    const cv = S.cv || {};
    const pages = cv.pages || [];
    return `
    <section class="page-hero"><div class="container">
      <span class="eyebrow">Resume</span>
      <h1 style="font-size:clamp(2rem,5vw,3.2rem)">${esc(S.name)}</h1>
      <p class="lead">${esc(S.title)}. Open my CV as a PDF in a new tab, or read the text version below.</p>
      ${cv.pdf ? `<div class="btn-row no-print">
        <a class="btn btn-primary" href="${esc(cv.pdf)}" target="_blank" rel="noopener">Open CV (PDF) ↗</a>
      </div>` : ""}
    </div></section>
    ${pages.length ? `<section class="section no-print"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Preview</span><h2>My CV</h2></div><span class="muted">Click a page to enlarge</span></div>
      <div class="grid g2 cv-pages">${pages.map((src, i) => `
        <button type="button" class="cv-page reveal" data-cvpage="${i}" aria-label="Enlarge CV page ${i + 1}">
          <img src="${esc(src)}" alt="CV page ${i + 1} of ${pages.length}" loading="lazy"><span>Page ${i + 1} of ${pages.length}</span>
        </button>`).join("")}</div>
    </div></section>
    <dialog id="cvDlg" class="lightbox cv-dlg" aria-label="CV viewer">
      <div class="cv-dlg-bar"><strong id="cvCount"></strong>
        <div class="cv-dlg-actions"><button class="btn btn-ghost" id="cvPrev" aria-label="Previous page">←</button><button class="btn btn-ghost" id="cvNext" aria-label="Next page">→</button><button class="icon-btn" id="cvClose" aria-label="Close">✕</button></div>
      </div>
      <div class="cv-dlg-img"><img id="cvImg" alt=""></div>
    </dialog>` : ""}
    <section class="section alt"><div class="container">
      <div class="section-head"><div><span class="eyebrow">Text version</span><h2>Resume in text</h2></div></div>
      <p class="muted">${esc(S.location)} · ${esc(S.email)} · ${esc(S.phone)} · ${esc(S.linkedin.replace("https://", ""))}</p>
      <h2 style="margin-top:28px">Summary</h2><p>${esc(S.cvSummary || S.summary)}</p>
      <h2 style="margin-top:32px">Experience</h2>
      ${S.experience.map((x) => x.roles.map((r) => `
        <div class="role"><div class="role-head"><h4>${esc(r.title)}, ${esc(x.org)}</h4><span class="period">${esc(r.period)}</span></div>
        ${r.highlights.length ? `<ul class="hl">${r.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}</div>`).join("")).join("")}
      <h2 style="margin-top:32px">Education</h2>
      ${S.education.map((e) => `<div class="role"><div class="role-head"><h4>${esc(e.degree)}, ${esc(e.school)}</h4><span class="period">${esc(e.period)}</span></div></div>`).join("")}
      <h2 style="margin-top:32px">Certifications & training</h2>
      ${certs.map((c) => `<div class="role"><div class="role-head"><h4>${esc(c.title)}, ${esc(c.issuer)}</h4><span class="period">${dateText(c)}</span></div></div>`).join("")}
      <h2 style="margin-top:32px">Technical skills</h2>
      ${S.skills.map((g) => `<p><strong>${esc(g.group)}:</strong> ${g.items.map(esc).join(", ")}</p>`).join("")}
      ${S.languages ? `<h2 style="margin-top:32px">Languages</h2><p>${S.languages.map(esc).join(", ")}</p>` : ""}
      <p class="muted" style="margin-top:24px">References available on request.</p>
    </div></section>`;
  };

  /* ---------- CONTACT ---------- */
  R.contact = () => `
    ${head("Contact", "Let's talk", "Hiring, collaborating on research, or ordering a package? Reach out any way you like.")}
    <section class="section"><div class="container grid g2" style="align-items:start">
      <div class="card reveal">
        <a class="contact-row" href="mailto:${esc(S.email)}"><span class="ic">✉️</span><div><strong>Email</strong><div class="muted">${esc(S.email)}</div></div></a>
        <a class="contact-row" href="tel:${esc(S.phone)}"><span class="ic">📞</span><div><strong>Phone</strong><div class="muted">${esc(S.phone)}</div></div></a>
        <a class="contact-row" href="${esc(window.UI.waLink())}" target="_blank" rel="noopener"><span class="ic" style="color:#25d366">${window.UI.ICON.whatsapp}</span><div><strong>WhatsApp</strong><div class="muted">${esc(S.whatsappDisplay)} · Message me directly</div></div></a>
        <a class="contact-row" href="${esc(S.linkedin)}" target="_blank" rel="noopener"><span class="ic">${window.UI.ICON.linkedin}</span><div><strong>LinkedIn</strong><div class="muted">${esc(S.linkedin.replace("https://www.", ""))}</div></div></a>
        <a class="contact-row" href="${esc(S.facebook)}" target="_blank" rel="noopener"><span class="ic">${window.UI.ICON.facebook}</span><div><strong>Facebook</strong><div class="muted">didarulislam.rana.5</div></div></a>
        <a class="contact-row" href="${esc(S.instagram)}" target="_blank" rel="noopener"><span class="ic">${window.UI.ICON.instagram}</span><div><strong>Instagram</strong><div class="muted">@didarulrana</div></div></a>
        <div class="contact-row"><span class="ic">📍</span><div><strong>Location</strong><div class="muted">${esc(S.location)}</div></div></div>
      </div>
      <form class="card reveal" id="contactForm">
        <h3>Send a message</h3>
        <div class="field"><label for="cName">Name</label><input id="cName" required></div>
        <div class="field"><label for="cEmail">Email</label><input id="cEmail" type="email" required></div>
        <div class="field"><label for="cSubj">Subject</label><select id="cSubj"><option>Job opportunity</option><option>Research collaboration</option><option>Package order</option><option>Other</option></select></div>
        <div class="field"><label for="cMsg">Message</label><textarea id="cMsg" required></textarea></div>
        <button class="btn btn-primary" type="submit">Open in my email app</button>
        <p class="muted" style="font-size:.82rem;margin-top:12px">This opens your email app with the message filled in.</p>
      </form>
    </div></section>`;

  if (page !== "post-static") app.innerHTML = (R[page] || R.home)();

  /* ---------- Page interactions ---------- */
  if (page === "blog") {
    const list = document.getElementById("postList"), none = document.getElementById("noPosts");
    let tag = "all", q = "";
    const paint = () => {
      const ps = S.posts.filter((p) =>
        (tag === "all" || p.tags.includes(tag)) &&
        (loc(p, lang).title + " " + loc(p, lang).excerpt + " " + p.tags.join(" ")).toLowerCase().includes(q));
      list.innerHTML = ps.map(postCard).join("");
      none.hidden = ps.length > 0;
      window.UI.after();
    };
    document.getElementById("q").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); paint(); });
    document.getElementById("tagFilters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      tag = b.dataset.f;
      document.querySelectorAll("#tagFilters .chip").forEach((c) => c.classList.toggle("on", c === b));
      paint();
    });
    document.querySelectorAll(".lang-switch a").forEach((a) =>
      a.addEventListener("click", () => { try { localStorage.setItem("lang", a.dataset.lang); } catch (e) {} }));
    paint();
  }

  if (page === "post-static") {
    const canShare = typeof navigator.share === "function";
    document.querySelectorAll(".share [data-native]").forEach((b) => { if (canShare) b.hidden = false; });
    let noteTimer;
    document.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-copy],[data-native]");
      if (!b) return;
      const box = b.closest(".share"), url = box.dataset.url, title = box.dataset.title;
      if (b.hasAttribute("data-native")) { try { await navigator.share({ title, url }); } catch (err) {} return; }
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = url; ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (e2) {}
        ta.remove();
      }
      document.querySelectorAll(".share-note").forEach((n) => { n.textContent = ok ? box.dataset.copied : ""; });
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => document.querySelectorAll(".share-note").forEach((n) => { n.textContent = ""; }), 2500);
    });
  }

  if (page === "certifications" && certs.length) {
    const list = document.getElementById("certList"), dlg = document.getElementById("certDlg");
    const $ = (id) => document.getElementById(id);
    let cat = "all", shown = certs, idx = 0;
    const paint = () => {
      shown = certs.filter((c) => cat === "all" || c.category === cat);
      list.innerHTML = shown.map(certCard).join("");
      window.UI.after();
    };
    const open = (i) => {
      idx = (i + shown.length) % shown.length;
      const c = shown[idx];
      const hasImg = !!c.image;
      dlg.querySelector(".lb-wrap").classList.toggle("noimg", !hasImg);
      if (hasImg) { $("lbImg").src = c.image; $("lbImg").alt = "Certificate: " + c.title; }
      $("lbCat").textContent = c.category; $("lbTitle").textContent = c.title;
      $("lbIssuer").textContent = c.issuer; $("lbType").textContent = c.type || "";
      $("lbMeta").textContent = dateText(c) + (c.grade ? " · Grade " + c.grade : "") + (c.hours ? " · " + c.hours + " hours" : "");
      $("lbDesc").textContent = c.description || "";
      $("lbSkills").innerHTML = chips(c.skills);
      $("lbActions").innerHTML =
        (hasImg ? `<a class="btn btn-primary" href="${esc(c.image)}" target="_blank" rel="noopener">Open full size</a>` : "") +
        (c.credentialUrl ? `<a class="btn btn-ghost" href="${esc(c.credentialUrl)}" target="_blank" rel="noopener">Verify</a>` : "");
      $("lbPrev").hidden = $("lbNext").hidden = shown.length < 2;
      if (!dlg.open) dlg.showModal();
    };
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cert]"); if (!b) return;
      open(shown.findIndex((c) => c.id === b.dataset.cert));
    });
    $("certFilters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      cat = b.dataset.f;
      document.querySelectorAll("#certFilters .chip").forEach((c) => c.classList.toggle("on", c === b));
      paint();
    });
    $("lbClose").addEventListener("click", () => dlg.close());
    $("lbPrev").addEventListener("click", () => open(idx - 1));
    $("lbNext").addEventListener("click", () => open(idx + 1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") open(idx - 1);
      if (e.key === "ArrowRight") open(idx + 1);
    });
    paint();
  }

  if (page === "resume" && document.getElementById("cvDlg")) {
    const dlg = document.getElementById("cvDlg"), pages = S.cv.pages;
    let i = 0;
    const show = (n) => {
      i = (n + pages.length) % pages.length;
      document.getElementById("cvImg").src = pages[i];
      document.getElementById("cvImg").alt = "CV page " + (i + 1) + " of " + pages.length;
      document.getElementById("cvCount").textContent = "Page " + (i + 1) + " of " + pages.length;
      if (!dlg.open) dlg.showModal();
    };
    document.querySelectorAll("[data-cvpage]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.cvpage)));
    document.getElementById("cvPrev").addEventListener("click", () => show(i - 1));
    document.getElementById("cvNext").addEventListener("click", () => show(i + 1));
    document.getElementById("cvClose").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
  }

  if (page === "research" && S.publications.length) {
    document.getElementById("pubFilters").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      document.querySelectorAll("#pubFilters .chip").forEach((c) => c.classList.toggle("on", c === b));
      document.querySelectorAll("#pubList [data-type]").forEach((c) => (c.hidden = b.dataset.f !== "all" && c.dataset.type !== b.dataset.f));
    });
  }

  if (page === "packages") {
    const dlg = document.getElementById("orderDlg");
    let current = null;
    document.querySelectorAll("[data-order]").forEach((b) =>
      b.addEventListener("click", () => {
        current = S.packages.find((k) => k.id === b.dataset.order);
        document.getElementById("dlgTitle").textContent = current.name;
        dlg.showModal();
      }));
    document.getElementById("oGift").addEventListener("change", (e) => (document.getElementById("rcpt").hidden = !e.target.checked));
    document.getElementById("dlgClose").addEventListener("click", () => dlg.close());
    document.getElementById("orderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const gift = document.getElementById("oGift").checked;
      const lines = [
        `Package: ${current.name}`,
        `Name: ${document.getElementById("oName").value}`,
        `Email: ${document.getElementById("oEmail").value}`,
        gift ? `Gift for: ${document.getElementById("oRcpt").value}` : "For myself",
        "", document.getElementById("oMsg").value
      ];
      location.href = `mailto:${S.email}?subject=${encodeURIComponent((gift ? "Gift order: " : "Order: ") + current.name)}&body=${encodeURIComponent(lines.join("\n"))}`;
      dlg.close();
    });
  }

  if (page === "contact") {
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (id) => document.getElementById(id).value;
      const body = `Name: ${v("cName")}\nEmail: ${v("cEmail")}\n\n${v("cMsg")}`;
      location.href = `mailto:${S.email}?subject=${encodeURIComponent(v("cSubj"))}&body=${encodeURIComponent(body)}`;
    });
  }

  window.UI.after();
})();
