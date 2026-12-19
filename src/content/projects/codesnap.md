---
title: CodeSnap
summary: Turn code snippets into shareable images.
date: 2026-12-17
cover: /covers/code.svg
featured: true
status: Working demo
lab: codesnap
tags: [JavaScript, Prism, Canvas]
---
## The screenshot ritual

Sharing a few lines of code with a friend used to involve hiding my editor’s sidebar, bumping up the font size, taking a screenshot, and undoing it all. I wanted to get the same result with a single paste.

## Start with a snippet

```js
const hello = (name) => {
  return `Hi, ${name}!`
}

hello('world')
```

Choose a language, pick a background, and adjust the padding. The preview fits the longest line. Click Download PNG to save the image.

## From text to pixels

Prism breaks the snippet into tokens. I measure each one with the same font that draws it on the canvas, then use those widths to place the next word. The preview and the download come from the same canvas, rendered at twice the size for crisp text.

The browser treats the snippet as text. It stays on your device, and the tool never runs it.

## Where I draw the line

For anything longer than a screenful, I still prefer to send plain text so my friend can copy and run it. CodeSnap is for the small example that makes a point at a glance.
