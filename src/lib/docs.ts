import { getCollection, type CollectionEntry } from "astro:content";
import { langs, type Lang } from "@/i18n";

export const groups = ["tutorials", "guides", "developers"] as const;
export type Group = (typeof groups)[number];

export interface Page {
  entry: CollectionEntry<"docs">;
  group: Group;
  slug: string;
  /** The same in every language: "/guides/scripts/". */
  path: string;
  /** The language it's written in: English for a page that has no translation. */
  written: Lang;
}

/** A language's pages in reading order. A page it lacks is there in English. */
export async function pagesOf(lang: Lang): Promise<Page[]> {
  const all = (await getCollection("docs")).map((entry) => {
    const [written, group, slug] = entry.id.split("/") as [Lang, Group, string];
    return { entry, written, group, slug, path: `/${group}/${slug}/` };
  });
  const own = all.filter((page) => page.written === lang);
  const missing = all.filter((page) => page.written === "en" && !own.some((o) => o.path === page.path));
  return [...own, ...(lang === "en" ? [] : missing)].sort(
    (a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.entry.data.order - b.entry.data.order,
  );
}

export async function docPaths() {
  const lists = await Promise.all(langs.map(async (lang) => ({ lang, pages: await pagesOf(lang) })));
  return lists.flatMap(({ lang, pages }) =>
    pages.map((page, i) => ({
      params: { lang: lang === "en" ? undefined : lang, group: page.group, slug: page.slug },
      props: {
        lang,
        page,
        pages,
        previous: pages[i - 1],
        next: pages[i + 1],
        translated: lists.every((l) => l.pages.some((p) => p.path === page.path && p.written === l.lang)),
      },
    })),
  );
}
