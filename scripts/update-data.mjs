// Refreshes what the site takes from GitHub: the latest release's packages and the list of
// scripts. The results are committed, so a build works offline; when GitHub doesn't answer, the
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
  mas: ["turumas-", "-android-arm64.apk"],
};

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

async function release() {
  const latest = await get(`https://api.github.com/repos/${REPO}/releases/latest`, {
    accept: "application/vnd.github+json",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  });
  const assets = {};
  for (const [key, [start, end]] of Object.entries(PACKAGES)) {
    const asset = latest.assets.find((a) => a.name.startsWith(start) && a.name.endsWith(end));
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

async function library() {
  const index = await get(INDEX);
  const paths = index.scripts
    .filter((s) => !s.library)
    .map((s) => s.path.replace(/\.ts$/, ""))
    .sort();
  if (paths.length < 100) throw new Error(`only ${paths.length} scripts in the index`);
  await save("scripts", paths);
}

for (const step of [release, library]) {
  await step().catch((error) => console.warn(`kept the committed data: ${error.message}`));
}
