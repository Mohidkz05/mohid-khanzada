---
title: Patchnote
summary: Write a release note once, get a public changelog page and a ready-to-post share image for every version.
description: Patchnote is a Next.js 16 app by Mohid Khanzada for versioned release notes, public changelogs and auto-generated Open Graph share images, built with Drizzle and Neon Postgres.
year: '2026'
stack: [Next.js 16, React 19, Drizzle, Neon Postgres, Satori, Vercel]
category: Web
status: in-progress
repo: https://github.com/Mohidkz05/patchnote
live: https://patchnote-alpha.vercel.app
order: 3
---

## What it does

Each release gets a semantic version, a title and notes. Shipping it stamps the date, publishes it to a public changelog at `/c/<slug>`, and generates a 1200 × 630 share image styled as a shipping label.

## How it's built

- **No sign-up workspaces.** A visitor's first action creates a workspace tied to an httpOnly session cookie. The database stores only a SHA-256 hash of the token, so a leaked table can't be replayed as a login.
- **Owner-scoped data access.** Every read and write is scoped to its owner; someone else's id returns the same 404 as a missing one.
- **Server Actions** that validate, check ownership, enforce limits, write and revalidate, and return submitted values on error so a mistake never wipes the form.
- **Share images** rendered with Satori at the edge, cached for a day and cache-busted on edit.
- Versioned SQL migrations with Drizzle, never hand-edited in production.
