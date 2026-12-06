// Builds the skill-logo sprite inlined in index.html from Devicon (npm "devicon", MIT).
// Usage (from the repo root): npm install && npm run icons
//
// Every logo becomes a one-colour <symbol>: its colours turn into currentColor, so the page sets the
// colour in CSS (ink at rest, the brand colour on hover). A white area inside a logo is meant as a
// cut-out, so it becomes --skill-knockout, the colour of the card behind the logo (none of the logos
// in use today has one: their letters and holes are already cut out of the paths). Inline, not an external sprite file: <use> of another file does not load
// from file:// and would cost a request.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const devicon = path.join(root, "node_modules/devicon/icons");

// id used in index.html (#skill-<id>) -> Devicon file. "plain" (one colour by design) where it exists.
const LOGOS = {
  csharp: "csharp/csharp-plain.svg",
  java: "java/java-plain.svg",
  kotlin: "kotlin/kotlin-plain.svg",
  typescript: "typescript/typescript-plain.svg",
  javascript: "javascript/javascript-plain.svg",
  python: "python/python-plain.svg",
  php: "php/php-plain.svg",
  lua: "lua/lua-plain.svg",
  react: "react/react-original.svg",
  tailwindcss: "tailwindcss/tailwindcss-original.svg",
  bootstrap: "bootstrap/bootstrap-plain.svg",
  html5: "html5/html5-plain.svg",
  css3: "css3/css3-plain.svg",
  dotnetcore: "dotnetcore/dotnetcore-plain.svg",
  efcore: "entityframeworkcore/entityframeworkcore-plain.svg",
  spring: "spring/spring-original.svg",
  hibernate: "hibernate/hibernate-plain.svg",
  fastapi: "fastapi/fastapi-plain.svg",
  jwt: "jwt/jwt-plain.svg",
  postgresql: "postgresql/postgresql-plain.svg",
  mysql: "mysql/mysql-original.svg",
  docker: "docker/docker-plain.svg",
  githubactions: "githubactions/githubactions-plain.svg",
  git: "git/git-plain.svg",
  postman: "postman/postman-plain.svg",
  visualstudio: "visualstudio/visualstudio-plain.svg",
  blender: "blender/blender-original.svg",
};

// Skills with no logo of their own, drawn in the site's line-icon style (24 grid, 2px stroke). Oracle
// has one, but Devicon only ships the ORACLE wordmark, unreadable at 20px: this is its ring symbol.
// Devicon has no Jakarta EE logo: a page served from a server, drawn as a window with </>.
const LINE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const DRAWN = {
  oracle: `<symbol id="skill-oracle" viewBox="0 0 24 24"><rect x="2" y="6.5" width="20" height="11" rx="5.5" fill="none" stroke="currentColor" stroke-width="3"/></symbol>`,
  sql: `<symbol id="skill-sql" viewBox="0 0 24 24"><g ${LINE}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></g></symbol>`,
  rest: `<symbol id="skill-rest" viewBox="0 0 24 24"><g ${LINE}><path d="M4 8h14M14 4l4 4-4 4"/><path d="M20 16H6M10 12l-4 4 4 4"/></g></symbol>`,
  jakartaee: `<symbol id="skill-jakartaee" viewBox="0 0 24 24"><g ${LINE}><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M10 12.5l-2 2 2 2M14 12.5l2 2-2 2"/></g></symbol>`,
  testing: `<symbol id="skill-testing" viewBox="0 0 24 24"><g ${LINE}><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/></g></symbol>`,
};

const WHITE = /^(#fff|#ffffff|white)$/i;

// Logos too thin to read at 20px get an outline of their own colour (stroke width in their 128 grid).
const THICKEN = { mysql: 5 };

function toSymbol(id, svg) {
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];
  if (!viewBox) {
    throw new Error(`${id}: no viewBox`);
  }
  let body = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/<defs>[\s\S]*?<\/defs>/g, "")
    .replace(/<title>[\s\S]*?<\/title>/g, "");
  // White is a cut-out only next to other colours. A logo drawn in white alone (JWT's plain one) is
  // all ink like any other one-colour logo.
  const colours = new Set(
    [...body.matchAll(/(?:fill|stroke)(?:="|:\s*)([^";]+)/g)].map((m) => m[1].trim().toLowerCase()).filter((c) => c !== "none"),
  );
  const whiteIsCutOut = [...colours].some((c) => !WHITE.test(c));
  // Idempotent: the style pass below also sees the values the attribute pass just wrote.
  const recolour = (value) => {
    if (value === "none" || value === "currentColor" || value.startsWith("var(")) {
      return value;
    }
    return whiteIsCutOut && WHITE.test(value) ? "var(--skill-knockout)" : "currentColor";
  };
  // Colours come as attributes (fill="#61DAFB") and in style="fill:...". Attributes cannot hold
  // var(), so every colour moves into style.
  body = body
    .replace(/\s(fill|stroke)="([^"]*)"/g, (_, prop, value) => ` style="${prop}:${recolour(value.trim())}"`)
    .replace(/(fill|stroke):\s*([^;"]+)/g, (_, prop, value) => `${prop}:${recolour(value.trim())}`)
    // Two style attributes on one element (an attribute colour next to an existing style): merge.
    .replace(/style="([^"]*)"\s+style="([^"]*)"/g, 'style="$1;$2"')
    .replace(/\s(class|id)="[^"]*"/g, "");
  if (THICKEN[id]) {
    body = `<g style="stroke:currentColor;stroke-width:${THICKEN[id]};stroke-linejoin:round">${body.trim()}</g>`;
  }
  return `<symbol id="skill-${id}" viewBox="${viewBox}">${body.trim()}</symbol>`;
}

const symbols = [];
for (const [id, file] of Object.entries(LOGOS)) {
  symbols.push(toSymbol(id, await readFile(path.join(devicon, file), "utf8")));
}
symbols.push(...Object.values(DRAWN));

// Flags for the header's language switch, in their own colours (not recoloured like the logos). Drawn
// here, not as emoji: Windows shows flag emoji as two letters. "slice" fills the switch's 3:2 box.
const FLAGS = {
  gb: `<symbol id="flag-gb" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="flag-gb-diagonals"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30m0-30L0 30"/><path stroke="#c8102e" stroke-width="4" clip-path="url(#flag-gb-diagonals)" d="m0 0 60 30m0-30L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/></symbol>`,
  fr: `<symbol id="flag-fr" viewBox="0 0 3 2"><path fill="#002654" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ce1126" d="M2 0h1v2H2z"/></symbol>`,
};
symbols.push(...Object.values(FLAGS));

const sprite = `<svg class="sprite" aria-hidden="true" focusable="false">${symbols.join("")}</svg>`;
const page = path.join(root, "index.html");
const html = await readFile(page, "utf8");
const START = "<!-- skill-icons:start (npm run icons) -->";
const END = "<!-- skill-icons:end -->";
const from = html.indexOf(START);
const to = html.indexOf(END);
if (from < 0 || to < from) {
  throw new Error(`index.html needs the markers ${START} and ${END}`);
}
await writeFile(page, html.slice(0, from + START.length) + "\n  " + sprite + "\n  " + html.slice(to));
console.log(`Wrote ${symbols.length} symbols (${Math.round(sprite.length / 1024)} KB) into index.html`);
