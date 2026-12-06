# Portfolio

My personal site: the projects I've built, where I've worked, and how to get in touch.

**Live:** https://kingzxi.github.io/portfolio/

## Built with

- [Astro](https://astro.build) for the pages, with project write-ups as Markdown content collections
- TypeScript throughout
- Tailwind CSS v4 for styling, with a light and dark theme
- A small React component for the theme toggle
- GitHub Actions to build and deploy to GitHub Pages on every push to `main`

## Running it locally

You'll need Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/.

## Project layout

```
src/
  content/projects/   one Markdown file per featured project
  data/site.ts        links, experience, skills and the "more projects" list
  components/         header, footer, project cards and cover illustrations
  pages/              home page, project pages, 404 and robots.txt
  styles/global.css   theme colours, fonts and shared styles
```

## Adding a project

Add a Markdown file to `src/content/projects/`. The frontmatter sets the title, summary, year, tech tags, the order on the home page, and an optional `repo` link.

## Hosting somewhere else

The site defaults to GitHub Pages under `/portfolio`. To host it at the root of a domain (Vercel, Netlify, a custom domain), set `SITE_URL` to the full URL and `BASE_PATH` to `/` when building.
