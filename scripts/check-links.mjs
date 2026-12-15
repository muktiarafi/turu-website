// Every link in the built site leads somewhere: pages, files and #anchors. `npm run links`.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const base = (process.env.BASE_PATH ?? "/turu-website/").replace(/\/*$/, "/");
const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith(".html"));
const pages = new Map();
for (const file of files) pages.set(file, await readFile(join(dist, file), "utf8"));
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const wrong = [];
for (const [file, html] of pages) {
  const here = new URL(base + file.replace(/index\.html$/, ""), "http://site");
  const body = html.replace(/<(script|template|pre)[\s>][\s\S]*?<\/\1>/g, "");
  for (const [, raw] of body.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = new URL(raw.replaceAll("&amp;", "&"), here);
    if (url.origin !== "http://site") continue;
    if (!url.pathname.startsWith(base)) {
      wrong.push(`${file}: ${raw} is outside ${base}`);
      continue;
    }
    let path = decodeURIComponent(url.pathname.slice(base.length));
    if (path === "" || path.endsWith("/")) path += "index.html";
    if (
      !(await stat(join(dist, path)).then(
        (s) => s.isFile(),
        () => false,
      ))
    ) {
      wrong.push(`${file}: ${raw} (no ${relative(dist, join(dist, path))})`);
    } else if (url.hash && !ids(pages.get(path) ?? "").has(decodeURIComponent(url.hash.slice(1)))) {
      wrong.push(`${file}: ${raw} (no such anchor)`);
    }
  }
}
if (wrong.length) {
  console.error(wrong.join("\n"));
  process.exit(1);
}
console.log(`${pages.size} pages, every link leads somewhere`);
