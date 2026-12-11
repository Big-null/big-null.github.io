<div align="center">

<a href="https://big-null.github.io">
  <img src=".github/assets/banner.svg" alt="Big Null — coding and AI workshop materials" width="100%">
</a>

**Every Big Null workshop in one place** — lecture notes, slides and code, free to read and reuse with attribution.

[![Website](https://img.shields.io/badge/live-big--null.github.io-2f72bc?style=flat-square)](https://big-null.github.io)
[![CI](https://img.shields.io/github/actions/workflow/status/Big-null/big-null.github.io/ci.yml?branch=main&label=ci&style=flat-square)](https://github.com/Big-null/big-null.github.io/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Big-null/big-null.github.io?style=flat-square&color=2f72bc)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Fumadocs](https://img.shields.io/badge/docs-Fumadocs-2f72bc?style=flat-square)](https://fumadocs.dev)

</div>

---

## Workshops

| Workshop | What students build | Level | Language |
| --- | --- | --- | --- |
| [**Life Is Possible**](https://big-null.github.io/lifeIsPossible/overall) | A first HTML page through to a progressive web app deployed on Vercel, planned and presented as a team | Easy to medium · Secondary school | English materials, Cantonese tutoring · [中文版](https://big-null.github.io/lifeIsPossible/overall-chinese) |
| [**Generative AI**](https://big-null.github.io/genAI) | Prompting techniques for text, code and image generation with large language models | Medium to advanced · Secondary school to university | English · [中文版](https://big-null.github.io/genAI/lecture-01/lecture-01-chinese) |

More public material lives in the [Big-null organisation](https://github.com/Big-null).

## Stack

Next.js 16 (static export) · Fumadocs 16 · React 19 · Tailwind CSS 4 · TypeScript · Yarn 1 · GitHub Pages

Every page is pre-rendered into `out/`, so the site is plain HTML, CSS and JS with no server. Search runs client-side against a generated `search-index.json`.

## Getting started

Node.js 24 or newer, and Yarn through Corepack.

```bash
corepack enable yarn
git clone https://github.com/Big-null/big-null.github.io.git
cd big-null.github.io
yarn install
yarn dev            # http://localhost:3000
```

Build the static site and preview the exported output exactly as GitHub Pages serves it:

```bash
yarn build          # writes out/ and regenerates sitemap + robots.txt
yarn start          # serves out/ on http://localhost:3000
```

### Scripts

| Command | What it does |
| --- | --- |
| `yarn dev` | Development server with hot reload |
| `yarn build` | Static export to `out/`, then `next-sitemap` (works through `scripts/build.mjs`, which also fixes a Next.js file-name issue on Windows) |
| `yarn start` / `yarn serve` | Serve the exported site locally |
| `yarn testing` | Build and serve in one step |

## Project layout

```text
app/                    App router: home page, docs route, search index, metadata
components/             Home page, hero, doc content and footer components
content/                All workshop pages (MDX and Markdown), one folder per workshop
lib/                    Site config, docs source loader, layout options, workshop cards
public/                 Logo and static images
scripts/build.mjs       Build wrapper for the static export
.github/workflows/      CI: build and publish to the gh-pages branch
```


## License

Released under the [MIT License](./LICENSE). You may use the material for education, or for profit and non-profit work, as long as you credit the source:

```text
Copyright © 2026 Big Null. All rights reserved.
https://github.com/Big-null
```
