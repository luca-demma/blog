# LD’s Brain Dump

_An unhealthy need to understand how things work._

My personal corner of the internet, where overthinking occasionally turns into Markdown.

[Read the blog](https://luca-demma.github.io/)

## Running locally

Use Node.js 24 and pnpm 11.3.0 to match the deployment workflow.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321/). To test the production build and search index, run `pnpm build` followed by `pnpm preview`.

## Writing

Create a Markdown file in [src/content/posts](src/content/posts/). For example, `why-smalltalk.md` becomes `/posts/why-smalltalk/`.

```md
---
title: "Why Smalltalk?"
description: "How I ended up writing code in Pharo."
pubDatetime: 2026-12-20T12:00:00+01:00
tags: [Pharo, Smalltalk]
---

Start writing here.
```

Use the original publication date when importing an older post. Add `draft: true` to hide a post from both the local preview and the published site. Files pushed to this public repository are still readable on GitHub.

Every push to `main` triggers the [GitHub Pages workflow](.github/workflows/deploy.yml). Future-dated posts appear locally and go live on the first successful build on or after their publication day in the blog’s time zone (`Europe/Madrid`).

## Credits and license

Built with [Astro](https://astro.build/), [Tailwind CSS](https://tailwindcss.com/) and [Giscus](https://giscus.app/). Based on [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing, used under the [MIT license](LICENSE).

Original articles © Luca Demma.
