# Art portfolio site

A static art-only portfolio: a home page, a gallery with a large viewer, and a page per work.
Run it: `py -m http.server 8417` in this folder, then open http://localhost:8417.

**Status: prototype / in progress.** The 26 artworks are real (3D renders from `C:\Users\mofol\ProjectsPortfolio`).

## Change the content

| What | Where |
|---|---|
| Name and home intro line | `js/site.config.js` |
| Artworks (title, year, medium, size, description, image) | `js/artworks.js` |
| Image files | `images/works/`, made by `tools/convert_images.ps1` |
| Colours, type, spacing | top of `css/site.css` |

- Add a work by copying an entry in `js/artworks.js`. Give the image's real `width` and `height` in pixels so the layout keeps its ratio.
- Convert new source files (BMP, PNG, TIFF, JPG) to 800px and 1600px JPEGs: `powershell -ExecutionPolicy Bypass -File tools\convert_images.ps1 -Source <folder>`. Originals are not changed.
- The gallery shows every work in the order of `js/artworks.js`, as one set with no captions.

## How it is built

- Plain HTML, CSS and JavaScript. No build step, no dependencies, no backend.
- `js/components.js` holds the shared parts: header, footer, image frame, the tilted photo print and the label used under every work.
- Each page has its own small script (`js/home.js`, `js/gallery.js`, `js/work.js`).
- The gallery keeps each image's ratio (no cropping). The viewer supports arrow keys and Esc and returns focus to the work you opened.
- On work pages and in the viewer, images are never shown larger than their file. Gallery rows and home prints can still stretch a very small file (Scene 1, 400px wide).

## Credits

- Typefaces: Familjen Grotesk and Figtree, SIL Open Font License (`assets/fonts/*/OFL.txt`).
- Design guidance followed: [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0), [taste-skill](https://github.com/leonxlnx/taste-skill) and [unslop-anything](https://github.com/erkamyaman/unslop-anything).

## Build note

The site's code, layout, image conversion script, all page copy (including the home intro line) and the artworks' alt text were written by Claude (Anthropic) in Claude Code from my brief. **The artwork is mine.**

## Publish (GitHub Pages)

The site is served by GitHub Pages from the `main` branch root. To update it, commit and push:
`git add -A && git commit -m "Update site" && git push`. Pages redeploys within a minute or two.
