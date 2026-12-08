# dataninjas.pl

Static site for the Data Ninjas blog, built with [Astro](https://astro.build)
and hosted on GitHub Pages. Migrated off WordPress; the old URL structure
(`dataninjas.pl/post-slug/`) is kept.

## Write a new post

Add a Markdown file in `src/content/posts/`. The file name becomes the URL slug.

```markdown
---
title: "My new post"
pubDate: 2025-01-15
description: "One line for search engines and the post list."
categories:
  - "databricks"
draft: false
---

Your content in Markdown. Images go in `public/` and are linked from `/`.
```

Pages (About, etc.) live in `src/content/pages/` and work the same way.

## Local preview

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Push to `main`. GitHub Actions builds the site and publishes it to GitHub
Pages (`.github/workflows/deploy.yml`). The custom domain is set by
`public/CNAME`.
