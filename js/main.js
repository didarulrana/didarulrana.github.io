/* Shared layout, theme, helpers and effects */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || "home";

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ----- Theme -----
  const saved = (() => { try { return localStorage.getItem("theme"); } catch (e) { return null; } })();
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.dataset.theme = saved || (prefersLight ? "light" : "dark");

  const NAV = [
    ["index.html", "Home", "home"],
    ["about.html", "About", "about"],
    ["experience.html", "Experience", "experience"],
    ["certifications.html", "Certifications", "certifications"],
    ["research.html", "Research", "research"],
    ["packages.html", "Packages", "packages"],
    ["tools.html", "Tools", "tools"],
    ["blog.html", "Blog", "blog"],
    ["contact.html", "Contact", "contact"]
  ];

  function buildHeader() {
    const links = NAV.map(([href, label, key]) =>
      `<li><a href="${href}" class="${key === page || (key === "blog" && (page === "post" || page === "post-static")) ? "active" : ""}">${label}</a></li>`
    ).join("");
    const cv = S.cv;
    const cvBtn = cv ? `<a class="btn btn-primary nav-cv" href="${esc(cv.pdf)}" target="_blank" rel="noopener" aria-label="Open my CV as PDF in a new tab" title="Open CV (PDF) in a new tab">CV ↗</a>` : "";
    const cvMenu = cv ? `<li class="menu-cv"><a href="${esc(cv.pdf)}" target="_blank" rel="noopener">CV (PDF) ↗</a></li>` : "";
    const el = document.createElement("header");
    el.className = "site-header";
    el.innerHTML = `
      <div class="container nav">
        <a class="brand" href="index.html" aria-label="${esc(S.name)} home">
          <span class="brand-mark">${esc(S.initials)}</span><span>${esc(S.name)}</span>
        </a>
        <ul class="nav-links" id="navLinks">${links}${cvMenu}</ul>
        <div class="nav-actions">
          ${cvBtn}
          <button class="icon-btn" id="themeBtn" aria-label="Toggle light and dark theme" title="Toggle theme"></button>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">☰</button>
        </div>
      </div>`;
    document.body.prepend(el);
    const skip = document.createElement("a");
    skip.href = "#app"; skip.className = "skip"; skip.textContent = "Skip to content";
    document.body.prepend(skip);

    const themeBtn = el.querySelector("#themeBtn");
    const paint = () => (themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙");
    paint();
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
      window.dispatchEvent(new Event("themechange"));
    });
    const menu = el.querySelector("#navLinks");
    const menuBtn = el.querySelector("#menuBtn");
    menuBtn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
  }

  const ICON = {
    whatsapp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.9c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.700 1 1-3.600-.2-.4A9.900 9.900 0 0 1 2.100 12C2.100 6.500 6.500 2.100 12 2.100c2.600 0 5.100 1 7 2.900a9.800 9.800 0 0 1 2.900 7c0 5.500-4.400 9.900-9.900 9.900zm5.400-7.400c-.3-.1-1.800-.9-2-1s-.5-.1-.7.100-.8 1-1 1.200-.4.200-.7.100a8 8 0 0 1-4-3.500c-.3-.5.300-.5.900-1.600.1-.2.100-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400s-1 1-1 2.500 1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.500.7.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0 0 24 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.400 20.500h-3.600v-5.600c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.200zM5.300 7.400a2.100 2.100 0 1 1 0-4.100 2.100 2.100 0 0 1 0 4.100zM7.100 20.500H3.600V9h3.500v11.500zM22.200 0H1.800C.8 0 0 .8 0 1.700v20.600c0 .9.8 1.700 1.800 1.700h20.400c1 0 1.800-.8 1.800-1.700V1.700C24 .8 23.200 0 22.200 0z"/></svg>'
  };
  const waLink = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text || S.whatsappGreeting)}`;

  function buildFooter() {
    const el = document.createElement("footer");
    el.className = "site-footer";
    el.innerHTML = `
      <div class="container foot">
        <div>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(S.location)} · <a href="tools.html">Free tools</a> · <span title="Anonymous visit statistics via Google Analytics">Uses Google Analytics</span></div>
        <div class="socials" aria-label="Social links">
          <a href="${esc(S.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${ICON.linkedin}</a>
          <a href="${esc(S.facebook)}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${ICON.facebook}</a>
          <a href="${esc(S.instagram)}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${ICON.instagram}</a>
          <a href="${esc(waLink())}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${ICON.whatsapp}</a>
          <a href="mailto:${esc(S.email)}" aria-label="Email" title="Email">✉</a>
        </div>
      </div>`;
    document.body.append(el);

    // Floating WhatsApp button on every page
    const fab = document.createElement("a");
    fab.className = "wa-fab no-print";
    fab.href = waLink();
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "Chat with me on WhatsApp");
    fab.innerHTML = `${ICON.whatsapp}<span class="wa-label">Chat on WhatsApp</span>`;
    document.body.append(fab);
  }

  // ----- Effects -----
  function reveal() {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  function counters() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count, suffix = el.dataset.suffix || "";
      if (reduce) { el.textContent = target + suffix; return; }
      const io = new IntersectionObserver((en) => {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now(), dur = 1400;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(el);
    });
  }

  function rotator() {
    const el = document.getElementById("rotator");
    if (!el) return;
    const roles = S.roles;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = roles[0]; return; }
    let r = 0, c = 0, del = false;
    (function step() {
      const word = roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; setTimeout(step, 70); }
      else if (!del) { del = true; setTimeout(step, 1600); }
      else if (c > 0) { c--; setTimeout(step, 35); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(step, 300); }
    })();
  }

  // Animated network-topology background for the hero
  function network() {
    const cv = document.getElementById("net");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, nodes = [], col = "#f5a524", dpr = Math.min(devicePixelRatio || 1, 2);
    const readColor = () => (col = getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim() || col);
    function size() {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(18, Math.min(52, Math.round((w * h) / 22000)));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const a of nodes) {
        if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 140) { ctx.globalAlpha = (1 - d / 140) * .5; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke(); }
        }
      }
      ctx.globalAlpha = .9; ctx.fillStyle = col;
      for (const a of nodes) { ctx.beginPath(); ctx.arc(a.x, a.y, 2.2, 0, 6.283); ctx.fill(); }
      if (!reduce) requestAnimationFrame(draw);
    }
    readColor(); size(); draw();
    window.addEventListener("resize", () => { size(); if (reduce) draw(); });
    window.addEventListener("themechange", () => { readColor(); if (reduce) draw(); });
  }

  window.UI = {
    esc, ICON, waLink,
    fmtDate: (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    after() { reveal(); counters(); rotator(); network(); }
  };

  buildHeader();
  buildFooter();
})();
