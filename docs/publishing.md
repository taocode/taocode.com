# Publishing posts

File-based blog. Adding `src/posts/{slug}.svx` with YAML frontmatter is publishing. SvelteKit prerenders `/blog/{slug}` at build time.

Editorial list (ideas, pipeline, published catalog): [content.md](content.md). Creating a post: project skill `new-blog-post`.

## Layout

| Piece | Path |
|-------|------|
| Post body | `src/posts/*.svx` (MDSVEX: Markdown + Svelte) |
| Frontmatter model | `src/lib/models/post.ts` |
| Parse / filter drafts | `src/lib/server/posts.ts` |
| Load all posts | `src/routes/+layout.server.ts` (`getAllPosts(dev)` — drafts only in dev) |
| Post route | `src/routes/blog/[slug]/+page.ts` imports `src/posts/{slug}.svx` |
| Listings | `/blog`, `/categories/{programming\|portfolio\|life}`, `/tags/{slug}` |
| Feeds | `/blog.json`, `/rss.xml`, `/sitemap.xml` |
| Thumbnails | `src/lib/images/{portfolio,programming,life}/**` via `src/lib/images/thumbnails.ts` |

**Filename = slug.** The route does `import(\`../../../posts/${params.slug}.svx\`)`. A mismatch 404s.

## Frontmatter

Required:

```yaml
---
title: 'Post title'
slug: 'kebab-case-slug'
creationDate: '2026-09-07'
category: 'Programming'   # Programming | Portfolio | Life
excerpt: 'One or two sentences for listings and SEO.'
tags:
  - Example
---
```

Optional (used by the index): `lead`, `thumbnail`, `cover`, `site_url`, `description`, `hasAffiliateLink`, `draft`, `hidden`, `follows`.

- `thumbnail`: `$lib/images/{programming|portfolio|life}/file.ext` — listing + post header. Put the file in that folder or it will not resolve.
- `cover`: filename used as `https://www.taocode.com/{cover}` for social/SEO. Optional; site logo is the fallback. Several old posts set `cover` without a matching static file.
- `draft: true` — omitted from production listings/feeds; visible in `vite dev`. **Not secret:** a pushed draft is readable in the public repo, and its text still ships in an unlinked JS chunk. Keep a draft uncommitted until it can be public.
- `hidden: true` — omitted even in dev.
- `follows`: slug of the post this one continues. The earlier post lists it under Follow-ups. One slug. Drafts are omitted from that list in production.

Ignore leftover `author:` on older posts; it is not read from frontmatter. Do not add `layout:` or `template:`; no MDSVEX template is configured.

`published:` as a datetime is unused; `creationDate` is parsed into `Post.published`.

## Body

Markdown in `.svx`. Svelte components work. Double quotes inside an image's alt text break the build. Internal links: `/blog/other-slug`. Sort order: newest `creationDate` first.

mdsvex 1.x is not CommonMark:

- `*bold*` and `_italic_`. A single asterisk is **bold**, and `**two**` nests bold inside bold.
- Smart punctuation is on: `--` is an en dash, `---` an em dash.
- Links to other sites get `rel="nofollow"` (`@mdsvex/plugin-external-links` in `vite.config.ts`).
- Code fences are highlighted by twinkleplop; the theme is imported in `src/routes/+layout.svelte`.

Voice: first person, practical, a bit playful. Match nearby posts in the same category rather than inventing a house style.

## BidSquare / employer work

Name the employer at a high level if useful. Do not include internals, schemas, private APIs, or employer code. Write patterns and lessons (e.g. invalidation vs TTL, themes as data, learning Rust from JS).

## Site chrome (not posts)

Copy and photos outside `src/posts` are separate. Tracker rows may list follow-ups (`Introduction.svelte`, `CurrentGoals.svelte`, `CurrentProjects.svelte`, image alts). Do not change those unless the user asked.

## Ship checklist

1. File exists at `src/posts/{slug}.svx` with matching `slug`.
2. Required frontmatter present; category capitalized as above.
3. Thumbnail file exists if `thumbnail` is set.
4. [content.md](content.md): move the item from Pipeline to Published (or add a Published row).
5. `pnpm build` passes.
6. When Mark says to publish: commit on `live`, then `git push --atomic origin live live:main live:beta` and `git fetch . live:main live:beta`. Pushing `live` deploys www.taocode.com and pushing `beta` deploys beta.taocode.com, about a minute each. Check the live page afterwards.
