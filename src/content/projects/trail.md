---
title: Trail Notes
summary: A map of hikes, photos, and field notes.
date: 2026-12-17
cover: /covers/trail.svg
featured: true
status: Working demo
lab: trail
tags: [TypeScript, SVG, Local storage]
---
## Remembering a bend in the trail

Sometimes all I remember of a hike is a particular tree, the wind at the summit, or a sudden glimpse of the ocean around a bend.

The next time I’m deciding where to spend a Saturday, I’d love to open a map and find a note I left myself months ago.

> Bring a book. You could sit here until sunset.

## Pin a memory

For this first version I drew a fictional trail. Follow the dotted line from the trailhead to the ridge, open the pins, then tap a spot of your own. Give it a name, write a few words, and add a photo if you like.

## Making the pins stay put

Each pin records its position as a fraction of the map’s width and height. A note by the creek stays by the creek when the map shrinks to fit a phone. The illustration, the path, and the labels scale together.

## What stays on your device

Notes and small copies of photos live in this browser. They disappear if you clear the site’s storage. For a real hiking journal, I’d want an export option before trusting it with a whole season of walks.
