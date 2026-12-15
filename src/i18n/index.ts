import { en } from "./en";
import { id } from "./id";

export const ui = { en, id };
export type Lang = keyof typeof ui;
export const langs = Object.keys(ui) as Lang[];

const base = import.meta.env.BASE_URL.replace(/\/*$/, "/");

/** A file or page under the site's base path. `path` starts with "/". */
export const asset = (path: string) => base + path.replace(/^\//, "");
/** A page in a language: English at the root, the others under their code. */
export const link = (lang: Lang, path: string) => asset(lang === "en" ? path : `/${lang}${path}`);

/** `getStaticPaths` for a page every language has. */
export const langPaths = () =>
  langs.map((lang) => ({ params: { lang: lang === "en" ? undefined : lang }, props: { lang } }));
