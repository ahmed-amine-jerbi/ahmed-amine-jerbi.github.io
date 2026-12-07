// Renders cv/source/cv-*.html to the PDFs the site links to.
// Usage (from the repo root): npm install && npm run cv
// Uses the installed Microsoft Edge, so no Playwright browser download is needed.
//
// Edge stamps every PDF with Creator "Mozilla/5.0 ... HeadlessChrome ... Edg/..." and Producer
// "Skia/PDF". cleanMetadata() rewrites the document information so it holds only the title, the
// author and the dates. Skia also names its font subsets AAAAAA+, BAAAAA+, CAAAAA+..., a pattern
// no other PDF writer uses; renameSubsetTags() swaps them for tags derived from a hash.
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const versions = [
  { source: "cv/source/cv-en.html", output: "cv/Ahmed-Jerbi-CV-EN.pdf" },
  { source: "cv/source/cv-fr.html", output: "cv/Ahmed-Jerbi-CV-FR.pdf" },
];

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage();

for (const { source, output } of versions) {
  await page.goto(pathToFileURL(path.join(root, source)).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const { author, lang } = await page.evaluate(() => ({
    author: document.querySelector('meta[name="author"]')?.content ?? "",
    lang: document.documentElement.lang,
  }));

  // Untagged: the structure tree was a quarter of the file (14 KB, uncompressed), and parsers read
  // the text stream, whose order already follows the page.
  const printed = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: false });
  const pdf = renameSubsetTags(cleanMetadata(printed, author, lang), output);
  await writeFile(path.join(root, output), pdf);

  const pageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
  console.log(`Wrote ${output} (${pageCount} page${pageCount === 1 ? "" : "s"}, ${Math.round(pdf.length / 1024)} KB)`);
  if (pageCount > 1) {
    console.warn(`  ${source} runs past one A4 page. Trim it before sending.`);
  }
}

await browser.close();

// Replaces each font subset tag ("AAAAAA+SourceSerif4-Regular") with six letters taken from a
// hash of the output name and the font name, so a rebuild gives the same tags. The tag keeps its
// length, so no byte offset moves and the cross-reference table stays valid.
function renameSubsetTags(buffer, seed) {
  const pdf = buffer.toString("latin1");
  const renamed = pdf.replace(/\/([A-Z]{6})\+([A-Za-z0-9-]+)/g, (_, tag, font) => {
    const digest = createHash("sha256").update(`${seed}:${font}`).digest();
    const newTag = Array.from(digest.subarray(0, 6), (byte) => String.fromCharCode(65 + (byte % 26))).join("");
    return `/${newTag}+${font}`;
  });
  return Buffer.from(renamed, "latin1");
}

// Rewrites the document information dictionary to hold only Title, Author, CreationDate and
// ModDate (dropping Creator and Producer), and puts the page's language in the catalog (/Lang):
// Edge only writes it into tagged PDFs. Handles the layout Edge writes: one classic xref table and
// uncompressed Info and Root objects.
function cleanMetadata(buffer, author, lang) {
  let pdf = buffer.toString("latin1");
  const trailer = pdf.slice(pdf.lastIndexOf("trailer"));
  const infoNum = /\/Info (\d+) 0 R/.exec(trailer)?.[1];
  const rootNum = /\/Root (\d+) 0 R/.exec(trailer)?.[1];
  if (!infoNum || !rootNum) {
    throw new Error("Unexpected PDF layout: expected Info and Root entries in the trailer.");
  }

  pdf = replaceObject(pdf, infoNum, (oldInfo) => {
    // A value is a literal string "(...)" or, when it has non-ASCII characters (the French
    // title's "é"), a UTF-16 hex string "<FEFF...>". Matching only the first form dropped the
    // French PDF's title.
    const field = (key) => new RegExp(`/${key} (\\((?:\\\\.|[^\\\\)])*\\)|<[0-9A-Fa-f\\s]*>)`).exec(oldInfo)?.[1];
    const entries = [
      ["Title", field("Title")],
      ["Author", author && `(${author.replace(/[\\()]/g, "\\$&")})`],
      ["CreationDate", field("CreationDate")],
      ["ModDate", field("ModDate")],
    ].filter(([, value]) => value);
    return `<<${entries.map(([key, value]) => `/${key} ${value}`).join("\n")}>>`;
  });

  if (lang) {
    pdf = replaceObject(pdf, rootNum, (catalog) =>
      catalog.includes("/Lang") ? catalog : catalog.replace("<<", `<</Lang (${lang})\n`),
    );
  }
  return Buffer.from(pdf, "latin1");
}

// Swaps the body of object `num` for transform(body), then moves every later byte offset in the
// cross-reference table, and startxref, by the change in length.
function replaceObject(pdf, num, transform) {
  const xrefAt = pdf.lastIndexOf("\nxref\n") + 1;
  const trailerAt = pdf.lastIndexOf("trailer");
  if (xrefAt === 0 || pdf.indexOf("\nxref\n") + 1 !== xrefAt || trailerAt < xrefAt) {
    throw new Error("Unexpected PDF layout: expected one classic xref table.");
  }

  const header = `${num} 0 obj\n`;
  const objStart = pdf.indexOf(`\n${header}`) + 1;
  const bodyEnd = pdf.indexOf("\nendobj", objStart);
  if (objStart === 0 || bodyEnd > xrefAt) {
    throw new Error(`Object ${num} not found before the xref table.`);
  }

  const oldBody = pdf.slice(objStart + header.length, bodyEnd);
  const newBody = transform(oldBody);
  const shift = newBody.length - oldBody.length;

  const xref = pdf.slice(xrefAt, trailerAt).replace(/^(\d{10}) (\d{5}) n/gm, (entry, offset, generation) => {
    const value = Number(offset);
    return value > objStart ? `${String(value + shift).padStart(10, "0")} ${generation} n` : entry;
  });
  const tail = pdf.slice(trailerAt).replace(/startxref\s+(\d+)/, (_, offset) => `startxref\n${Number(offset) + shift}`);

  return pdf.slice(0, objStart + header.length) + newBody + pdf.slice(bodyEnd, xrefAt) + xref + tail;
}
