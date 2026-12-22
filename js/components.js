/*
  Shared building blocks: data helpers, the image frame, the wall label, header and footer.
  Every page script calls Portfolio.mount("<page>") first, then renders into its own <main>.
*/
(function () {
  const P = (window.Portfolio = {});
  const SITE = window.SITE || {};

  // ---- Data helpers: escaping and lookups into artworks.js
  P.esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  P.slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  P.works = () => (Array.isArray(window.ARTWORKS) ? window.ARTWORKS : []);
  P.byId = (id) => P.works().find((w) => w.id === id) || null;
  P.workUrl = (w) => `work.html?id=${encodeURIComponent(w.id)}`;
  P.featured = () => P.works().find((w) => w.featured) || P.works()[0] || null;
  P.selected = () => {
    // Works marked selected first, then the rest of the collection in order, four in total
    const rest = P.works().filter((w) => !w.featured);
    return [...rest.filter((w) => w.selected), ...rest.filter((w) => !w.selected)].slice(0, 4);
  };

  // ---- Image frame: keeps the file's own ratio, reserves space before load, handles errors
  P.frame = (w, { sizes = "100vw", eager = false, className = "" } = {}) => {
    const img = w.image || {};
    const ratio = img.width && img.height ? `${img.width} / ${img.height}` : "4 / 5";
    const srcset = Array.isArray(img.srcset) && img.srcset.length
      ? ` srcset="${img.srcset.map((s) => `${P.esc(s.src)} ${s.width}w`).join(", ")}" sizes="${P.esc(sizes)}"`
      : "";
    const loading = eager ? ` loading="eager" fetchpriority="high"` : ` loading="lazy"`;
    const r = img.width && img.height ? (img.width / img.height).toFixed(4) : "0.8";
    return `<span class="frame ${className}" style="aspect-ratio:${ratio};--ratio:${r};--native-h:${img.height ? img.height + "px" : "100vh"}">
      <img src="${P.esc(img.src)}"${srcset} width="${img.width || ""}" height="${img.height || ""}"
        alt="${P.esc(w.alt || w.title)}" decoding="async"${loading}>
    </span>`;
  };

  // ---- Print: the work as a photo print, no caption; the image's alt text names the link
  P.print = (w, { sizes = "100vw", eager = false, cls = "" } = {}) => `
    <a href="${P.workUrl(w)}" class="print ${cls}" data-open="${P.esc(w.id)}">
      ${P.frame(w, { sizes, eager })}
    </a>`;

  // ---- Label: medium and year as the heading, then size; file-name titles are never shown
  P.label = (w, { full = false, heading = "h3", id = "" } = {}) => {
    const tag = heading;
    const lines = full
      ? [w.materials && w.materials !== w.medium ? w.materials : "", w.dimensions]
      : [w.dimensions];
    return `<div class="label">
      <${tag} class="label__title"${id ? ` id="${id}"` : ""}>${P.esc(w.medium || "Artwork")}<span class="label__sep">, </span><span class="label__year">${P.esc(w.year)}</span></${tag}>
      ${lines.filter(Boolean).map((l) => `<p class="label__line">${P.esc(l)}</p>`).join("")}
    </div>`;
  };

  // ---- Header and footer, shared by every page
  const NAV = [
    { href: "gallery.html", text: "All the worlds", page: "gallery" },
  ];

  P.header = (page) => `
    <a class="skip" href="#main">Skip to content</a>
    <div class="bar wrap">
      <a class="wordmark" href="index.html"${page === "home" ? ` aria-current="page"` : ""}>${P.esc(SITE.artistName || "Artist")}</a>
      <nav aria-label="Main">
        <ul class="nav">
          ${NAV.map((n) => `<li><a href="${n.href}"${n.page === page ? ` aria-current="page"` : ""}>${n.text}</a></li>`).join("")}
        </ul>
      </nav>
    </div>`;

  P.footer = () => `
      <div class="wrap foot">
        <p class="foot__big">That's all for now. <a href="gallery.html">See every world</a></p>
        <p>© ${new Date().getFullYear()} ${P.esc(SITE.artistName || "")}</p>
      </div>`;

  // ---- Image states: fade in when loaded, show a quiet note when a file is missing
  function watchImages(root) {
    root.querySelectorAll(".frame img").forEach((img) => {
      const frame = img.parentElement;
      const done = () => frame.classList.add("is-loaded");
      const fail = () => frame.classList.add("is-broken");
      if (img.complete) (img.naturalWidth ? done : fail)();
      else {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", fail, { once: true });
      }
    });
  }
  P.watchImages = watchImages;

  // ---- Page bootstrap
  P.mount = (page) => {
    document.documentElement.classList.add("js");
    const head = document.getElementById("site-header");
    const foot = document.getElementById("site-footer");
    if (head) head.innerHTML = P.header(page);
    if (foot) foot.innerHTML = P.footer();
  };

  // Render HTML into an element, then wire image states
  P.render = (el, html) => {
    el.innerHTML = html;
    watchImages(el);
    el.classList.add("is-ready");
  };

  // Shared empty state
  P.empty = (title, body, link) => `
    <div class="empty">
      <h2 class="empty__title">${P.esc(title)}</h2>
      <p>${P.esc(body)}</p>
      ${link ? `<p><a class="link" href="${link.href}">${P.esc(link.text)}</a></p>` : ""}
    </div>`;
})();
