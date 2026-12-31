# Brian Pham's portfolio

Live at [dinhnguyenpham.vercel.app](https://dinhnguyenpham.vercel.app). Built with Next.js, React and Tailwind CSS, from the [kino-portfolio](https://github.com/Neel738/kino-portfolio) template.

## Run it

Needs Node 24. Versions 22.13 and up, and 26 and up, also work.

```bash
npm install
npm run dev
```

## Change the content

Your work history, skills, links and contact cards live in [`src/config/index.tsx`](src/config/index.tsx). Headings and section introductions are in the component for that section, in `src/components`.

- Give a project a `slug` and it gets its own page at `/work/<slug>`. Without one, it is only listed on the home page and `/simple`.
- `metrics` are the large figures on a project page. Each number must also appear in that project's bullets, or a test fails.
- A job shows up through its `projects`, so give each job at least one.
- `stackGroups` lists the tech section. Each entry must match a tag on at least one project.
- The portrait is `src/assets/brian.webp`, cut out of its background. `brian-share.jpg` is the same picture for link previews. Replace both together.

## Design

The site looks like carbonless copy paper, the coloured triplicate forms that offices run on. Each section is a sheet with a torn edge (`data-tone`), and each card is a loose copy (`data-paper`). The three themes are the copy on top: canary, pink or carbon.

## Structure

| Path | What it is |
| --- | --- |
| `src/app/(main)` | Home page and project pages |
| `src/app/(simple)` | `/simple`, a plain version that prints well |
| `src/app/globals.css` | Colours for the three themes, type and shared styles |
| `src/lib` | Logic without UI: commands, theme, consent, work history |

## Check it

```bash
npm run check
```

This runs lint, type checks, unit tests, a vulnerability scan, a build, and browser tests that include accessibility checks in every theme. CI runs the same steps on each pull request. The browser tests use your installed Chrome.
