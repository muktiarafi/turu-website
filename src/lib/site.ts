import downloads from "@/data/downloads.json";
import release from "@/data/release.json";
import scripts from "@/data/scripts.json";

export { downloads, release, scripts };
export type Package = keyof typeof release.assets;

export const REPO = "https://github.com/muktiarafi/turu";
export const SCRIPTS_REPO = "https://github.com/muktiarafi/turu-scripts";
export const SITE_REPO = "https://github.com/muktiarafi/turu-website";

/** Where each package's setup steps are. */
export const tutorialOf: Record<Package, string> = {
  windows: "/tutorials/desktop/",
  macos: "/tutorials/desktop/",
  linux: "/tutorials/desktop/",
  android: "/tutorials/android/",
  mas: "/tutorials/turu-mas/",
};
