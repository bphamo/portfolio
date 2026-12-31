# Brian Pham's portfolio

Live at [dinhnguyenpham.vercel.app](https://dinhnguyenpham.vercel.app). Built with Next.js, React and Tailwind CSS, from the [kino-portfolio](https://github.com/Neel738/kino-portfolio) template.

## Run it

Needs Node 24. Versions 22.13 and up, and 26 and up, also work.

```bash
npm install
npm run dev
```

## Change the content

Your work history, skills and links live in [`src/config/index.tsx`](src/config/index.tsx). Headings are in the page they belong to, in `src/app`.

- `featured` picks the projects on the home page, by `slug`. Each needs a `oneLiner`, and either a result in `metrics` or a `status`.
- Give a project a `slug` and it gets its own page at `/work/<slug>`. Without one, it is only listed on `/simple`.
- `metrics` are the figures beside a project. Each number must also appear in that project's bullets, or a test fails.
- `coreStack` is the short list in the intro, and `stackGroups` the full one on `/simple`. Each entry must match a tag on a project, or be listed in `alsoUse`.
- The portrait is `src/assets/brian.webp`, cut out of its background. `brian-share.jpg` is the same picture for link previews. Replace both together.

## Design

One narrow column on a calm background, with a staff badge as the only decoration. The page is off-white, or dark when the visitor's device is set to dark mode. Yellow stays on the badge, and on the button and figures in the dark. The colours are at the top of `src/app/globals.css`. All text keeps a contrast of at least 7 to 1, and the browser tests check it.

## Structure

| Path | What it is |
| --- | --- |
| `src/app/(main)` | Home page and project pages |
| `src/app/(simple)` | `/simple`, every project, skill and school on one page that prints well |
| `src/app/globals.css` | Light and dark colours, type and shared styles |
| `src/lib` | Logic without UI: email links, analytics consent, work history |

## Check it

```bash
npm run check
```

This runs lint, type checks, unit tests, a vulnerability scan, a build, and browser tests that include accessibility checks in light and dark. CI runs the same steps on each pull request. The browser tests use your installed Chrome.
