---
title: Building a personal site with Astro
date: 2026-11-28
tags: [Astro, Writing]
summary: How three folders keep my projects, essays, and stray thoughts in order.
---
When I started rebuilding my homepage, the first thing I did was make three folders. One for projects, one for posts, and one called `notes` for sentences I hadn’t thought of a title for yet.

## A place for each kind of writing

I like browsing essays by year, picking projects by their cover images, and reading short notes in a single stream. Keeping them separate also means I can write two lines and call it a day without having to come up with a headline.

## Change one file at a time

The homepage only needs a handful of entries from each folder. For example, once the posts are sorted by date, I can pick the five most recent ones with a single line of code.

```ts
const latest = (await published('posts')).slice(0, 5)
```

Now when I finish a post, all I have to do is drop a Markdown file into the right folder. If I ever redesign the site, the words can stay right where they are.
