# Logan Online [dot] Link
*My main site where I put most of the things I work on.*

Go to loganonline.link

## Publishing a blog post

Create a Markdown file directly inside `posts/`, for example `posts/my-post.md`:

```md
---
title: "My Post Title"
date: 2026-12-27
summary: "A short description for the post list and search results (154 characters max)."
---

Write the article in Markdown. Start section headings at `##`; the page creates the `h1` from the title.
```

The filename becomes the post URL (`posts/my-post.md` becomes `/blog/my-post`). Keep titles under 60 characters and summaries under 155. The blog index and sitemap update automatically during the next build. Run `pnpm run build` to validate new posts before deploying.
