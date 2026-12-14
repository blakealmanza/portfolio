# Blake Almanza Portfolio

A portfolio for Blake Almanza: a homepage grid of projects, each opening into its own case study.

Built with Next.js 16, React 19, TypeScript and CSS Modules. [DESIGN.md](DESIGN.md) covers how it should look, and [PRODUCT.md](PRODUCT.md) who it is for.

## Local development

```bash
pnpm install
pnpm dev
```

Check a change with `pnpm typecheck`, `pnpm lint` and `pnpm build`.

Set `NEXT_PUBLIC_SITE_URL` to the real domain when deploying. Canonical URLs and the sitemap need it.

## Where to make a change

| To change | Edit |
|---|---|
| A project's text, color, tile or links | `src/projects/<slug>/project.ts` |
| A project's case study | `src/projects/<slug>/Story.tsx` |
| The order of projects | `src/projects/index.ts` |
| A section, in every case study that uses it | `src/components/sections/` |
| Cards, grids, titles and captions, everywhere | `src/components/primitives/` |
| How screenshots and phones are drawn | `src/components/media/` |
| Spacing, corners, shadows, type sizes | `src/styles/tokens.css` |
| The annoyances listed in About | `origin` in `src/projects/<slug>/project.ts` |
| Name, contact details, resume | `src/config/site.ts` |

## Add a project

1. Make `src/projects/<slug>/` with an `images/` folder.
2. Add `project.ts`, using `defineProject`. Copy a similar project to start. Images are imported, so their sizes are automatic.
3. Add `Story.tsx`, exporting `Story`, built from sections. Add `Story.module.css` only if the project needs pieces of its own.
4. Add the project to the list in `src/projects/index.ts`, where you want it to appear.
5. Add its story to `src/projects/stories.ts`. The type check fails until you do.

If its name needs a new web font, load that in `src/styles/fonts.ts`.

The homepage tile, case study page, next-project link, sitemap and social image all follow from those files.

## How components fit together

Stories use sections, primitives and media. Sections are made from primitives and media, which don't depend on anything above them. Lint enforces this.

- **One owner per style.** `Card` is the only component that sets a surface's background, corners, shadow and padding. `Grid`, `Split`, `Stack` and `Container` own layout.
- **Options, not overrides.** If a section needs a new look, add a named option so every project can use it.
- **Share on the second use.** A piece only one project needs stays in that project's folder.

Shared CSS lives in cascade layers (`src/styles/globals.css`), and a project's own CSS doesn't. So a plain class in `Story.module.css` always wins over a shared component's styles. `composes` doesn't work inside a layer, so shared components add type styles as class names instead.

Crops are given in the image file's own pixels: `region={[x, y, width, height]}`. `phone` takes another region, or another picture, for small screens.

## Credits

`src/app/fonts/RaspiScore.woff2` sets the RaspiScore name. Its letters are adapted from [farsil’s BDF conversion](https://github.com/farsil/ibmfonts) of the IBM CGA typeface, with changed spacing, and shared under the same license, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
