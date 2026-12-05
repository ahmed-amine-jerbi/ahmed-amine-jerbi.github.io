# ahmed-amine-jerbi.github.io

Personal site and CV of Ahmed Amine Jerbi, Business Information Systems student at ESEN (Université de la
Manouba).

Live at https://ahmed-amine-jerbi.github.io/

## What's here

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page (English). Static HTML and CSS. |
| `fr.html` | The French page, generated from `index.html` by `npm run fr`. Never edit it by hand. |
| `js/stack-scene.js` | The 3D layer stack beside the page (Three.js). Draws whatever `pose` says, and nothing while it is hidden. |
| `js/main.js` | Scroll choreography (GSAP ScrollTrigger, Lenis): moves the stack, lights one layer per skill group, parallax (`data-speed`), reveals (`data-reveal`, `data-reveal-group`, `data-split`), counters (`data-count`), the ReturnFlow diagram. Pointer effects: magnetic buttons, the cursor spotlight on the grid and on cards (`.panel`), and the card tilt. |
| `js/site.bundle.js` | Built from the two files above by `npm run build`. The page loads this, never edit it by hand. |
| `vendor/` | Three.js r170 (plus `RoundedBoxGeometry` and `RoomEnvironment` from its examples, in `vendor/three-addons/`), GSAP 3.12.5 and Lenis 1.1.13, copied from npm so the site has no CDN dependency. |
| `cv/` | The CV PDFs the site links to, in English and French. |
| `cv/source/` | The CV sources (HTML + print CSS). Edit these, never the PDFs. |
| `cv/source/fonts/` | Source Serif 4 (Regular, Italic, SemiBold), static instances from Fontsource, SIL Open Font License (`OFL.txt`). |
| `tools/render-cv.mjs` | Turns the CV sources into the PDFs. |
| `tools/build-fr.mjs`, `tools/i18n/fr.mjs` | Build `fr.html`: `fr.mjs` holds every English phrase of the page with its French. |
| `tools/stamp-assets.mjs` | Adds a content hash to the CSS and JS addresses in `index.html` (`css/site.css?v=…`), so a returning visitor never gets new HTML with a cached old stylesheet. `npm run fr` runs it first. |
| `tools/build-skill-icons.mjs` | Builds the sprite inlined at the top of `index.html` (`npm run icons`): the skill logos, from [Devicon](https://devicon.dev) (MIT; the logos are their owners' trademarks), and the two flags of the language switch, drawn in the script. |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
# open http://localhost:8000
```

After changing anything in `js/`, rebuild the bundle the page loads:

```sh
npm install
npm run build
```

Before every push, run the whole build:

```sh
npm run release
```

It rebuilds the bundle, stamps the CSS and JS addresses with a hash of their content, then rebuilds
`fr.html`. GitHub Pages lets browsers reuse a file for 10 minutes; without the new hash, a returning
visitor could get the new page with the old `site.css` and see it unstyled until a hard refresh.

## English and French

The site follows the device language: a small script at the top of `index.html`'s head sends a
browser that prefers French to English to `fr.html`; everyone else stays on the English page. The
EN / FR switch in the header overrides it, and the choice is remembered (`localStorage` key `lang`).
`fr.html` itself never redirects, so a link to it always opens French.

After any change to `index.html` (including `npm run icons`), rebuild the French page:

```sh
npm run fr
```

If an English phrase changed, the script stops and lists it: update its pair in `tools/i18n/fr.mjs`
and run it again. The French follows the French CV's wording where the two say the same thing.

Every "Download CV" button opens a menu with the English and French PDFs. The switch slides to the
chosen language and fades the page before changing it; with reduced motion it changes at once.

## Skill logos

The Profile section lists the CV's skills, each with a logo. To add one:

1. Add its Devicon file to `LOGOS` in `tools/build-skill-icons.mjs` (or draw it in `DRAWN` if Devicon
   has none, as for SQL, REST APIs and Unit testing), then run `npm install && npm run icons`.
2. In `index.html`, add `<li class="skill" style="--brand: #hex"><svg class="skill__icon" aria-hidden="true"><use href="#skill-<id>"/></svg>Name</li>`.
   `--brand` is the hover colour: the brand's hex from Simple Icons, lightened toward white only if it
   is under 3:1 against the panel (#17191d).
3. Run `npm run fr` (the French page needs the new skill too; add a pair to `tools/i18n/fr.mjs` if its
   name differs in French).

Edit the sprite only through the script; it rewrites everything between the `skill-icons` markers.

## Update the CV

1. Edit `cv/source/cv-en.html` and `cv/source/cv-fr.html` (keep both in step).
2. Render the PDFs (uses the installed Microsoft Edge):

   ```sh
   npm install
   npm run cv
   ```

   The script prints the page count and size of each PDF and warns if one runs past a page. It
   also removes the Creator and Producer that Edge stamps on every PDF ("HeadlessChrome ... Edg/",
   "Skia/PDF"), so the document properties show only the title, author and dates.

Keep the CV fonts static (one file per weight and style). Edge embeds a variable font as Type 3
outlines, which made the PDFs about five times larger (230 KB instead of 50 KB).

## Accessibility and motion

- With "reduce motion" turned on in the OS, nothing scrubs or spins: the stack stays still behind the
  first screen and every skill group is shown at once.
- With "reduce motion" on, the background tracers are hidden and the pointer effects (magnetic
  buttons, spotlight, card tilt) are off. The pointer effects also only run with a mouse or trackpad.
- If WebGL is unavailable, the canvas is hidden and the page works without it.
- The 3D view is drawn at a fixed 150% zoom, with no zoom controls. It spins on its own and stops
  while you drag it. Clicking a layer scrolls to that skill group. In the skills section the view
  slides so the current layer sits in the middle, and that layer grows, lightens and turns ochre while
  the others fade back.
- The site is dark only; the 3D scene reads its colours (`--sea`, `--saffron`) from the same CSS variables.

## Deploy

Push to the `main` branch of a GitHub repository named `ahmed-amine-jerbi.github.io`, then in
**Settings > Pages** choose "Deploy from a branch", branch `main`, folder `/ (root)`.

## Performance rules (measured, keep them)

Each of these removed a visible freeze when scrolling (Edge, Windows, measured with Playwright):

- No `backdrop-filter` over the WebGL canvas: the blur is redone every frame.
- No gradients and no rounded clipping (`overflow: hidden` with a radius) on things that first appear
  far down the page: the GPU compiles a new shader on first sight (150 to 250 ms). Use solid colours
  and pseudo-elements, and small radii without clipping.
- Few font instances. Archivo is variable; each new weight and width pair costs a font build on first
  use. The pairs in use are 400, 600 (width 100), 650/118, 700/118 and 750/125, and `.font-warmup`
  draws each once at load.
- The intro starts only after the fonts, the 3D shaders and the screenshots are ready
  (`startWhenReady` in `main.js`), and never calls `ScrollTrigger.refresh()` itself.
- Parallax targets carry `will-change: transform` (set in CSS); the very wide ticker rows must not.
