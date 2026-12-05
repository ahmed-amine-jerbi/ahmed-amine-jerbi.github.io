// Builds fr.html, the French page, from index.html and the French text in tools/i18n/fr.mjs.
// Usage (from the repo root): npm run fr. Run it after every change to index.html (npm run icons
// changes index.html too), and never edit fr.html by hand.
//
// fr.html sits next to index.html so every relative path (css/, js/, cv/, assets/) and every #anchor
// works unchanged. It does not carry index.html's device-language redirect: an address that asks
// for French stays French.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { FR } from "./i18n/fr.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let html = await readFile(path.join(root, "index.html"), "utf8");
const problems = [];

// Any run of whitespace in the English matches any run in the page, so line breaks and indentation
// in index.html do not have to be copied into fr.mjs.
const pattern = (english) =>
  new RegExp(
    english
      .trim()
      .split(/\s+/)
      .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("\\s+"),
    "g",
  );

const swap = (english, french, expected = 1) => {
  const regex = pattern(english);
  const found = html.match(regex)?.length ?? 0;
  if (found !== expected) {
    problems.push(`found ${found}x, expected ${expected}x: ${english.slice(0, 90)}`);
    return;
  }
  html = html.replace(regex, () => french);
};

const redirect = /\s*<!-- lang-redirect[\s\S]*?<!-- \/lang-redirect -->/;
if (!redirect.test(html)) {
  problems.push("the lang-redirect block is missing from index.html's head");
}
html = html.replace(redirect, "");
swap('<html lang="en">', '<html lang="fr">');
for (const [english, french, expected] of FR) {
  swap(english, french, expected);
}

if (problems.length) {
  console.error(`fr.html not written. Update tools/i18n/fr.mjs to match index.html:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

html = html.replace(
  "<!doctype html>",
  "<!doctype html>\n<!-- Generated from index.html and tools/i18n/fr.mjs by npm run fr. Do not edit by hand. -->",
);
await writeFile(path.join(root, "fr.html"), html);
console.log(`Wrote fr.html (${FR.length} French phrases)`);
