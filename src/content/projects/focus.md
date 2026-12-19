---
title: Focus Timer
summary: A quiet Pomodoro timer for deep work.
date: 2026-12-17
cover: /covers/focus.svg
featured: true
status: Working demo
lab: focus
tags: [TypeScript, CSS, Web Audio]
---
## Why a timer?

I wanted a timer that could sit in the corner of my screen. A quick glance while coding would tell me how long I had until my next break.

## One decision at a time

Pick 25 minutes of focus or a break of five or fifteen minutes. Press Start. The remaining time shows up in the browser tab, so I can keep my editor in front. A single soft chime marks the end if I keep the page open with sound on.

## Keeping time

A browser can slow down its timers when a tab sits in the background. Counting callbacks would turn a 25-minute session into a guessing game. Instead, the timer remembers when the session should end and checks the clock each time it redraws.

I keep that deadline in session storage. I can visit another page in the same tab and come back to the right time.

## What I left out

My first sketch had a calendar that turned orange with each completed session. Looking at a week of empty squares felt like another to-do list. The cat above the clock can keep me company without keeping score.
