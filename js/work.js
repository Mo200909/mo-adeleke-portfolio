/*
  Work detail (work.html?id=...): the large image with its full wall label and statement,
  plus links to the neighbouring works in collection order.
*/
(function () {
  const P = window.Portfolio;
  const SITE = window.SITE || {};
  P.mount("gallery");
  const main = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("id");
  const works = P.works();
  const i = works.findIndex((w) => w.id === id);

  if (i < 0) {
    document.title = `Work not found | ${SITE.artistName}`;
    P.render(main, `<div class="wrap section">${P.empty(
      "This one floated away",
      "The link might be old, or the render was taken down.",
      { href: "gallery.html", text: "Back to all the worlds" }
    )}</div>`);
    return;
  }

  const w = works[i];
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  document.title = `Work | ${SITE.artistName}`;

  P.render(main, `
    <article class="wrap detail" aria-labelledby="work-title">
      <div class="detail__image">${P.frame(w, { eager: true, sizes: "(min-width: 960px) 66vw, 100vw" })}</div>
      <div class="detail__side">
        ${P.label(w, { full: true, heading: "h1", id: "work-title" })}
        ${w.description ? `<p class="detail__desc">${P.esc(w.description)}</p>` : ""}
      </div>
    </article>
    ${works.length > 1 ? `
    <nav class="wrap pager" aria-label="Other works">
      <a href="${P.workUrl(prev)}"><span>Previous</span></a>
      <a href="gallery.html" class="pager__all">All the worlds</a>
      <a href="${P.workUrl(next)}" class="pager__next"><span>Next</span></a>
    </nav>` : ""}
  `);
})();
