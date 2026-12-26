// Refreshes what the site takes from GitHub: the latest release's packages, how often every
// release was downloaded, and the list of scripts. The results are committed, so a build works offline; when GitHub doesn't answer, the
// committed files stay. `npm run data`.
import { readFile, writeFile } from "node:fs/promises";

const REPO = "muktiarafi/turu";
const INDEX = "https://raw.githubusercontent.com/muktiarafi/turu-scripts/index/index.json";
const token = process.env.GITHUB_TOKEN;

/** A package's key on the site, by how its file name starts and ends. */
const PACKAGES = {
  windows: ["turu-", "-windows-x86_64.zip"],
  macos: ["turu-", "-macos-universal.zip"],
  linux: ["turu-", "-linux-x86_64.tar.gz"],
  android: ["turu-", "-android-arm64.apk"],
};

/** Discontinued packages that still count toward historical download totals. */
const LEGACY_PACKAGES = [["turumas-", "-android-arm64.apk"]];

async function get(url, headers = {}) {
  const answer = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return answer.json();
}

async function save(name, data) {
  const file = new URL(`../src/data/${name}.json`, import.meta.url);
  const text = JSON.stringify(data) + "\n";
  const before = await readFile(file, "utf8").catch(() => "");
  if (before !== text) await writeFile(file, text);
  console.log(`${name}: ${before === text ? "unchanged" : "updated"}`);
}

/** Asks GitHub's API about Turu's releases. */
const releases = (path) =>
  get(`https://api.github.com/repos/${REPO}/releases${path}`, {
    accept: "application/vnd.github+json",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  });

const isPackage = (name, [start, end]) => name.startsWith(start) && name.endsWith(end);

async function release() {
  const latest = await releases("/latest");
  const assets = {};
  for (const [key, pattern] of Object.entries(PACKAGES)) {
    const asset = latest.assets.find((a) => isPackage(a.name, pattern));
    if (!asset) throw new Error(`the release ${latest.tag_name} has no ${key} package`);
    assets[key] = { name: asset.name, url: asset.browser_download_url, size: asset.size };
  }
  await save("release", {
    version: latest.tag_name.replace(/^v/, ""),
    date: latest.published_at.slice(0, 10),
    page: latest.html_url,
    assets,
  });
}

/**
 * The packages' downloads over every versioned release. GitHub counts files, not people, and the
 * app's own updates are in it. Checksums and the nightly, which is replaced, are not.
 */
async function downloads() {
  const size = 100;
  let total = 0;
  for (let page = 1; ; page++) {
    const some = await releases(`?per_page=${size}&page=${page}`);
    for (const { tag_name, draft, assets } of some) {
      if (draft || !/^v\d/.test(tag_name)) continue;
      for (const { name, download_count } of assets)
        if ([...Object.values(PACKAGES), ...LEGACY_PACKAGES].some((p) => isPackage(name, p)))
          total += download_count;
    }
    if (some.length < size) break;
  }
  if (!(total > 0)) throw new Error(`the releases have ${total} downloads`);
  await save("downloads", { total });
}

async function library() {
  const index = await get(INDEX);
  const paths = index.scripts
    .filter((s) => !s.library)
    .map((s) => s.path.replace(/\.ts$/, ""))
    .sort();
  if (paths.length < 100) throw new Error(`only ${paths.length} scripts in the index`);
  await save("scripts", paths);
}

for (const step of [release, downloads, library]) {
  await step().catch((error) => console.warn(`kept the committed data: ${error.message}`));
}
