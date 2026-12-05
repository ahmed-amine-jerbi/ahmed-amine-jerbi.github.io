// Adds a content hash to the addresses of the site's own CSS and JS in index.html
// (css/site.css?v=1a2b3c4d). GitHub Pages lets browsers keep a file for 10 minutes without asking
// again, so after a release a returning visitor could get the new HTML with the old stylesheet: a
// broken page until a hard refresh. A new hash is a new address, which the browser has never cached.
// Usage: npm run fr runs it first, so fr.html gets the same addresses. npm run release does it all.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS = ["css/site.css", "js/site.bundle.js"];

const page = path.join(root, "index.html");
let html = await readFile(page, "utf8");
for (const asset of ASSETS) {
  const hash = createHash("sha256")
    .update(await readFile(path.join(root, asset)))
    .digest("hex")
    .slice(0, 8);
  // The address with or without an earlier ?v=, inside src="..." or href="...".
  const address = new RegExp(`(["'])${asset.replace(/[.]/g, "\\.")}(\\?v=[0-9a-f]+)?\\1`, "g");
  const found = html.match(address)?.length ?? 0;
  if (found !== 1) {
    throw new Error(`index.html should reference ${asset} once, found ${found}`);
  }
  html = html.replace(address, `$1${asset}?v=${hash}$1`);
  console.log(`${asset}?v=${hash}`);
}
await writeFile(page, html);
