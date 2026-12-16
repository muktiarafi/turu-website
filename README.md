# Turu's website

The landing page, downloads, setup tutorials and docs of
[Turu](https://github.com/muktiarafi/turu), in English and Indonesian. Built with
[Astro](https://astro.build) into static files.

```bash
npm ci
npm run dev        # http://localhost:4321/turu-website/
```

| Command           | What it does                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `npm run build`   | Builds `dist/`, then the search index. Search only works in a build.                           |
| `npm run preview` | Serves `dist/`                                                                                 |
| `npm run check`   | Type check                                                                                     |
| `npm run links`   | Checks every link and anchor in `dist/`                                                        |
| `npm run data`    | Takes the newest release, the download total and the list of scripts from GitHub (`src/data/`) |
| `npm run format`  | Prettier                                                                                       |

## Change a page

Tutorials and guides are MDX, one file for each language with the same name:

```
src/content/docs/en/tutorials/android.mdx
src/content/docs/id/tutorials/android.mdx
```

`order` sets the place in the list and `art` the drawing (`src/lib/draw.ts`). `risk: true` shows the
ban warning. A tutorial is made of `<Step title="…" art="mark…">` and needs nothing else for its ticks.
Pages under `developers/` are in English only.

Names of buttons and menus stay as they are in the app, in both languages. Examples use made-up
names (Questwalker) and a quiet server (Yorumi).

Everything outside the MDX is in `src/i18n/en.ts` and `id.ts`. A missing Indonesian text is a type
error.

## Add a language

1. Copy `src/i18n/en.ts`, translate it, and add it to `src/i18n/index.ts`.
2. Add `src/content/docs/<code>/` with the same files.
3. Add the code to `i18n` in `astro.config.mjs`.

## Deploy

`.github/workflows/pages.yml` publishes `main` to GitHub Pages, and again every day. In the
repository's **Settings > Pages**, choose **GitHub Actions** as the source. The address and base
path come from there, so a custom domain needs no change here.

`PRODUCT.md` and `DESIGN.md` describe what the site is for and how it looks.
