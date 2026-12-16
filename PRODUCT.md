# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

A static website (Astro, GitHub Pages), read on phones first and on desktops second.

## Users

AdventureQuest Worlds players who already know bots such as Skua and VibeSkua, many of them on
an Android phone, many of them reading Indonesian. They arrive from a link in a chat, want to
know what Turu is and whether it runs on what they own, install it, and come back later with one
question ("how do I queue scripts?", "why did Android stop it?"). Some write scripts of their own.

## Product Purpose

The website for Turu, a free, open-source AdventureQuest Worlds bot client
(https://github.com/muktiarafi/turu). It gets a player from a link to a running script, and
answers their questions afterwards. The name is Javanese for "sleep": the bot plays while you
don't. Success is a visitor with the right file for their device and a script running.

## Positioning

The bot Skua and VibeSkua players know, on every device they own: Windows, macOS, Linux, Android
and a server without a screen.

## Capabilities and Constraints

- English at the root, Indonesian under `/id/`; the language switch keeps the page. No redirect
  by browser language.
- All user pages in both languages. Developer pages in English, with a notice in Indonesian.
- Served under a base path (`/turu-website/`) until there is a custom domain.
- Works without JavaScript: every download, every tutorial step and every page is reachable.
- No analytics, no cookies. Ticks in a tutorial and the
  chosen theme are kept in the visitor's browser only.
- Version and downloads come from the latest GitHub release; names carry the version, so they're
  never written by hand.

## Brand Commitments

- Name **Turu** and its meaning, "sleep".
- The logo: the tile with two closed eyes, and the drawn wordmark.

## Evidence on Hand

- The README, release notes, docs and script index of `muktiarafi/turu` and
  `muktiarafi/turu-scripts`. The number of scripts comes from the index.
- The download total, from GitHub: every versioned release's packages, in-app updates included. It
  counts files, not people: never call it users, players or unique downloads.
- No user counts, testimonials or press. Do not invent any. Don't claim less memory than
  VibeSkua: nobody measured it. The 15 to 40 MB of Headless Lite is a target, not a measurement.

## Product Principles

1. One job a page: the visitor leaves with the file, the running script or the answer.
2. Show the thing working instead of describing it.
3. Say the risk plainly: botting breaks AdventureQuest Worlds' rules and gets accounts banned.

## Content Rules

- Made-up player names only ("Questwalker"). No screenshots of accounts, no AQW art.
- Examples that name a server use a quiet one (Yorumi, Twig), never Twilly, Artix or Alteon.
- Labels are the app's own words, in English in both languages, since the app is in English.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard, visible focus, 44 px touch targets, reduced motion.
