# ahmed-amine-jerbi.github.io

Personal site and CV of Ahmed Amine Jerbi, Business Information Systems student at ESEN (Université de la
Manouba).

Live at https://ahmed-amine-jerbi.github.io/

![Scrolling from the intro into the 3D layer stack and the skills](docs/media/site-preview.webp)

https://github.com/user-attachments/assets/8179cc05-c9c2-47ac-8cdd-17d45cca1128

## What's in the repo

It's a static site: `index.html` and `css/site.css`, no framework. The parts worth knowing about:

- `js/stack-scene.js` draws the 3D layer stack (Three.js). `js/main.js` does the scroll choreography
  with GSAP ScrollTrigger and Lenis (parallax via `data-speed`, reveals via `data-reveal`,
  `data-reveal-group` and `data-split`, counters via `data-count`, the ReturnFlow diagram) plus the
  pointer effects: magnetic buttons, the cursor spotlight and the card tilt.
- `js/site.bundle.js` is what the page actually loads. It's built from those two files by esbuild,
  so don't edit it directly.
- `fr.html` is the French page. It's generated from `index.html` (see below), so the same goes for it.
- `vendor/` has Three.js r170 (with `RoundedBoxGeometry` and `RoomEnvironment` in `vendor/three-addons/`),
  GSAP and ScrollTrigger 3.12.5 and Lenis 1.1.13, copied from npm so the scripts don't depend on a
  CDN. The web fonts (Archivo, IBM Plex Mono) still come from Google Fonts.
- `cv/` holds the two PDFs the site links to; their sources are in `cv/source/` (HTML + print CSS,
  with Source Serif 4 in `cv/source/fonts/`, SIL OFL).
- `tools/` has the build scripts: `render-cv.mjs`, `build-fr.mjs` with the translations in
  `i18n/fr.mjs`, `stamp-assets.mjs` and `build-skill-icons.mjs`.

## Running it

Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
# open http://localhost:8000
```

After changing anything in `js/`, rebuild the bundle:

```sh
npm install
npm run build
```

Before pushing, run the full build with `npm run release`. It rebuilds the bundle, stamps the CSS and
JS addresses in `index.html` with a hash of their content (`css/site.css?v=…`), then rebuilds
`fr.html`. I added the hash after a release where a returning visitor got the new HTML with the old,
cached `site.css` and saw an unstyled page until a hard refresh: GitHub Pages lets browsers reuse a
file for 10 minutes.

## English and French

A small script at the top of `index.html` sends browsers that prefer French over English to `fr.html`.
The EN / FR switch in the header overrides that and the choice is remembered in `localStorage` (key
`lang`). `fr.html` never redirects, so a link to it always opens in French.

After any change to `index.html` (including `npm run icons`), rebuild the French page:

```sh
npm run fr
```

If an English phrase has changed, the script stops and lists it. Update its pair in
`tools/i18n/fr.mjs` and run it again. Where the site and the French CV say the same thing, I kept the
CV's wording.

## Adding a skill logo

The Profile section lists the CV's skills, each with a logo from [Devicon](https://devicon.dev) (MIT;
the logos are their owners' trademarks).

1. Add its Devicon file to `LOGOS` in `tools/build-skill-icons.mjs`, or draw it in `DRAWN` if Devicon
   doesn't have one (that's how SQL, REST APIs and Unit testing are done). Then run
   `npm install && npm run icons`. The script rewrites everything between the `skill-icons` markers in
   `index.html`, so change the sprite there rather than by hand. It also draws the two flags of the
   language switch.
2. In `index.html`, add `<li class="skill" style="--brand: #hex"><svg class="skill__icon" aria-hidden="true"><use href="#skill-<id>"/></svg>Name</li>`.
   `--brand` is the hover colour: the brand's hex from Simple Icons, lightened toward white only if it
   is under 3:1 against the panel (#17191d).
3. Run `npm run fr`, and add a pair to `tools/i18n/fr.mjs` if the name differs in French.

## Updating the CV

Edit `cv/source/cv-en.html` and `cv/source/cv-fr.html` (keep them in step), then render the PDFs:

```sh
npm install
npm run cv
```

This uses the installed Microsoft Edge through Playwright. It prints the page count and size of each
PDF, warns if one runs past a page, and strips the Creator and Producer fields Edge stamps on every
PDF, so the properties only show title, author and dates.

The CV fonts have to stay static (one file per weight and style). With a variable font Edge embeds
Type 3 outlines, and the PDFs came out about five times larger (230 KB instead of 50 KB).

## Accessibility and motion

With "reduce motion" on in the OS, nothing scrubs or spins: the stack stays still behind the first
screen, every skill group is shown at once, the background tracers are hidden and the pointer effects
are off. The pointer effects also only run with a mouse or trackpad. If WebGL isn't available the
canvas is hidden and the page works without it.

The 3D view is always drawn at 150%, with no zoom controls. It spins on its own, stops while you drag
it, and clicking a layer scrolls to that skill group. In the skills section the view slides so the
current layer sits in the middle, and that layer grows, lightens and turns ochre while the others fade
back. The site is dark only, and the scene reads its colours (`--sea`, `--saffron`) from the same CSS
variables as the page.

## Deploy

Push to `main`. In the repo's **Settings > Pages**, the source is "Deploy from a branch", branch
`main`, folder `/ (root)`.

## Performance rules

Each of these removed a visible freeze while scrolling (measured in Edge on Windows with Playwright),
so keep them:

- No `backdrop-filter` over the WebGL canvas, since the blur is redone every frame.
- No gradients and no rounded clipping (`overflow: hidden` with a radius) on things that first appear
  far down the page. The GPU compiles a new shader the first time it sees one (150 to 250 ms). Solid
  colours, pseudo-elements and small radii without clipping are fine.
- Few font instances. Archivo is variable, and each new weight and width pair costs a font build on
  first use. The pairs in use are 400, 600 (width 100), 650/118, 700/118 and 750/125, and
  `.font-warmup` draws each one once at load.
- The intro only starts once the fonts, the 3D shaders and the screenshots are ready
  (`startWhenReady` in `main.js`), and it never calls `ScrollTrigger.refresh()` itself.
- Parallax targets get `will-change: transform` in the CSS; the very wide ticker rows must not.
