/*
  Home: the name next to a pile of tossed prints, a few fresh renders at different sizes,
  Art only, no names under the pictures.
*/
(function () {
  const P = window.Portfolio;
  const SITE = window.SITE || {};
  P.mount("home");
  document.title = SITE.artistName || "Portfolio";
  const main = document.getElementById("main");
  const feature = P.featured();

  if (!feature) {
    P.render(main, `<div class="wrap section">${P.empty("Nothing floating here yet", "Add your first render to js/artworks.js and it will land here.")}</div>`);
    return;
  }

  // Opening: big name, one line, two actions; a pile of three prints from different series
  const picks = P.selected();
  const others = P.works().filter((w) => w.id !== feature.id);
  const pileWorks = [feature, ...others.filter((w) => !picks.includes(w)).slice(0, 2)];
  const opening = `
    <section class="opening wrap" aria-labelledby="artist-name">
      <div class="opening__text">
        <h1 id="artist-name" class="display">${P.esc(SITE.artistName)}</h1>
        <p class="lede">${P.esc(SITE.intro)}</p>
        <p class="actions">
          <a class="button" href="gallery.html">See all ${P.works().length} worlds</a>
        </p>
      </div>
      <div class="pile">
        ${pileWorks.map((w, i) => P.print(w, { eager: i === 0, cls: `p${i + 1}`, sizes: "(min-width: 960px) 40vw, 70vw" })).join("")}
      </div>
    </section>`;

  // Fresh renders: four prints on a 12-column grid at different sizes
  const selection = picks.length ? `
    <section class="section wrap" aria-labelledby="selected-title">
      <div class="section__head">
        <h2 id="selected-title" class="h2">Fresh out of the renderer</h2>
        <a class="link" href="gallery.html">See all ${P.works().length}</a>
      </div>
      <ul class="selection">
        ${picks.map((w, i) => `<li class="selection__item s${i + 1}">${P.print(w, { sizes: "(min-width: 960px) 50vw, 100vw" })}</li>`).join("")}
      </ul>
    </section>` : "";

  P.render(main, opening + selection);

})();
