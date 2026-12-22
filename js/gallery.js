/*
  Gallery: every work in one set, in justified rows that keep each image's ratio.
  Clicking a work opens it in a viewer dialog (#id in the URL); modified clicks open the detail page.
*/
(function () {
  const P = window.Portfolio;
  P.mount("gallery");
  const main = document.getElementById("main");
  const works = P.works();
  const visible = () => works;

  // ---- Page frame and the grid of prints
  P.render(main, `
    <div class="wrap page-head">
      <h1 class="h1">All the worlds</h1>
      <p class="muted">${works.length} ${works.length === 1 ? "render" : "renders"}</p>
    </div>
    <div class="wrap section section--tight" id="list">
      ${works.length
        ? `<ul class="rows">${works.map((w) => `
            <li class="tile" style="--r:${(w.image.width / w.image.height).toFixed(3)}">
              ${P.print(w, { sizes: "(min-width: 960px) 33vw, (min-width: 600px) 50vw, 100vw" })}
            </li>`).join("")}</ul>`
        : P.empty("Nothing floating here yet", "Add renders to js/artworks.js and they will land here.")}
    </div>
  `);
  const list = document.getElementById("list");

  // ---- Viewer dialog: large image, wall label, previous and next, keyboard arrows, Esc to close
  const dialog = document.createElement("dialog");
  dialog.className = "viewer";
  dialog.setAttribute("aria-labelledby", "viewer-title");
  document.body.appendChild(dialog);
  let current = null;
  let opener = null;

  function show(id) {
    const items = visible();
    const i = items.findIndex((w) => w.id === id);
    if (i < 0) return false;
    current = items[i];
    const prev = items[(i - 1 + items.length) % items.length];
    const next = items[(i + 1) % items.length];
    dialog.innerHTML = `
      <div class="viewer__stage">${P.frame(current, { eager: true, sizes: "(min-width: 960px) 70vw, 100vw" })}</div>
      <div class="viewer__side">
        ${P.label(current, { full: true, heading: "h2", id: "viewer-title" })}
        ${current.description ? `<p class="viewer__desc">${P.esc(current.description)}</p>` : ""}
        <p><a class="link" href="${P.workUrl(current)}">Open full page</a></p>
        <div class="viewer__nav">
          <button type="button" class="chip" data-go="${P.esc(prev.id)}"${items.length < 2 ? " disabled" : ""}>Previous</button>
          <span class="muted num">${i + 1} of ${items.length}</span>
          <button type="button" class="chip" data-go="${P.esc(next.id)}"${items.length < 2 ? " disabled" : ""}>Next</button>
        </div>
      </div>
      <form method="dialog" class="viewer__close"><button class="chip" type="submit">Close</button></form>`;
    P.watchImages(dialog);
    history.replaceState(null, "", `${location.pathname}${location.search}#${encodeURIComponent(current.id)}`);
    if (!dialog.open) dialog.showModal();
    return true;
  }

  list.addEventListener("click", (e) => {
    const a = e.target.closest("[data-open]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    opener = a;
    show(a.dataset.open);
  });

  dialog.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { show(go.dataset.go); dialog.querySelector(`[data-go]`)?.focus(); return; }
    if (e.target === dialog) dialog.close(); // click on the backdrop
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const btns = dialog.querySelectorAll("[data-go]");
      const btn = e.key === "ArrowRight" ? btns[1] : btns[0];
      if (btn && !btn.disabled) { e.preventDefault(); show(btn.dataset.go); }
    }
  });
  dialog.addEventListener("close", () => {
    history.replaceState(null, "", `${location.pathname}${location.search}`);
    document.title = `Work | ${window.SITE.artistName}`;
    // Return focus to the tile that opened the viewer, or the tile of the work last shown
    const target = list.querySelector(`[data-open="${CSS.escape(current?.id || "")}"]`) || opener;
    target?.focus();
  });

  // Open the viewer when the hash changes on this page (e.g. a pasted #id link)
  window.addEventListener("hashchange", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && id !== current?.id) show(id);
  });

  // ---- Reopen the viewer if the URL names a work
  document.title = `Work | ${window.SITE.artistName}`;
  if (location.hash.length > 1) {
    if (!show(decodeURIComponent(location.hash.slice(1)))) history.replaceState(null, "", location.pathname + location.search);
  }
})();
