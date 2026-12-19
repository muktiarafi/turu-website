/**
 * Points each download at the visitor's device and at the newest release. The links in the page
 * already work: they're the release the site was built with.
 */
export type Device = "windows" | "macos" | "linux" | "android" | "ios";

export function device(): Device | undefined {
  const agent = navigator.userAgent;
  if (/Android/i.test(agent)) return "android";
  // An iPad says it's a Mac: a Mac has no touch screen.
  if (/iPhone|iPad|iPod/i.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1))
    return "ios";
  if (/Windows/i.test(agent)) return "windows";
  if (/Macintosh/i.test(agent)) return "macos";
  if (/Linux/i.test(agent) && !/CrOS/i.test(agent)) return "linux";
}

interface Release {
  version: string;
  date?: string;
  page?: string;
  assets: Record<string, { name: string; url: string }>;
}

const API = "https://api.github.com/repos/muktiarafi/turu/releases/latest";
const KEY = "turu:release";

const built = (): Release => JSON.parse(document.getElementById("release")!.textContent!);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(document.documentElement.lang === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

async function newest(from: Release): Promise<Release> {
  const kept = sessionStorage.getItem(KEY);
  if (kept) {
    const cached: Release = JSON.parse(kept);
    if (cached.date && cached.page) return cached;
  }
  const answer = await fetch(API, { headers: { accept: "application/vnd.github+json" } });
  if (!answer.ok) return from;
  const latest: {
    tag_name: string;
    published_at?: string;
    html_url?: string;
    assets: { name: string; browser_download_url: string }[];
  } = await answer.json();
  const version = latest.tag_name.replace(/^v/, "");
  const date = latest.published_at?.slice(0, 10);
  const page = latest.html_url;
  const release: Release = { version, date, page, assets: {} };
  for (const [key, { name }] of Object.entries(from.assets)) {
    const wanted = name.replace(from.version, version);
    const asset = latest.assets.find((a) => a.name === wanted);
    // Half a release (its packages still uploading) isn't one to offer.
    if (!asset) return from;
    release.assets[key] = { name: asset.name, url: asset.browser_download_url };
  }
  sessionStorage.setItem(KEY, JSON.stringify(release));
  return release;
}

/** A phone can't use this one: it has no app there, or the page is about a PC. */
const sends = (link: HTMLAnchorElement, here: Device | undefined) =>
  link.dataset.package === "match" && (here === "ios" || (here === "android" && "pc" in link.dataset));

function apply(release: Release, here: Device | undefined) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-package]")) {
    if (sends(link, here)) continue;
    const which = link.dataset.package!;
    const key = which === "match" ? here : which;
    const asset = key && release.assets[key];
    if (asset) link.href = asset.url;
  }
  for (const text of document.querySelectorAll("[data-version]")) text.textContent = release.version;
  if (release.date) {
    const date = formatDate(release.date);
    for (const text of document.querySelectorAll("[data-release-date]")) {
      text.textContent = date;
      if (text instanceof HTMLTimeElement) text.dateTime = release.date;
    }
  }
  if (release.page) {
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-release-notes]")) {
      link.href = release.page;
    }
  }
}

function sendToPc(link: HTMLAnchorElement) {
  const [label, copied, failed] = JSON.parse(link.dataset.ios!) as string[];
  const text = link.querySelector("span")!;
  text.textContent = label!;
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    const url = new URL(link.dataset.page!, location.href).href;
    try {
      if (navigator.share) return await navigator.share({ url, title: document.title });
      await navigator.clipboard.writeText(url);
      text.textContent = copied!;
    } catch (error) {
      // Closing the share sheet isn't a failure.
      if ((error as Error).name === "AbortError") return;
      text.textContent = failed!;
    }
  });
}

export function start() {
  const here = device();
  if (here) document.documentElement.dataset.device = here;
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-package=match]")) {
    if (sends(link, here)) sendToPc(link);
    else if (here && link.dataset.labels) {
      link.querySelector("span")!.textContent = JSON.parse(link.dataset.labels)[here];
    }
  }
  const from = built();
  apply(from, here);
  if (document.querySelector("a[data-package]")) {
    newest(from).then(
      (release) => release.version !== from.version && apply(release, here),
      () => {}, // Offline or rate-limited: the built links stay.
    );
  }
}
