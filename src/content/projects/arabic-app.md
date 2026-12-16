---
title: Classical Arabic study app
summary: A retention-first app for Classical Arabic grammar and vocabulary, scheduled with FSRS spaced repetition rather than streaks.
description: A retention-focused Classical Arabic learning app by Mohid Khanzada using FSRS spaced repetition, active recall and interleaving, built with Next.js 16, React 19 and TypeScript.
year: '2026'
stack: [Next.js 16, React 19, TypeScript, Tailwind 4, ts-fsrs, Zustand, Vitest]
category: Web
status: in-progress
repo: https://github.com/Mohidkz05/arabic-app
order: 5
---

## Why

Most language apps optimise for streaks and points. This one is built around what memory research says works: active recall, spaced repetition and interleaving, with objective answer-based grading.

## How it's built

- **FSRS scheduling** through `ts-fsrs`, the modern successor to SM-2.
- The review engine lives in `lib/core/` as framework-agnostic TypeScript with no React imports, so a future mobile app can reuse it without a rewrite.
- Local-first state with Zustand. The backend (Supabase with row-level security) is deferred until the learning loop is validated.
- Every confirmed product decision is recorded with its rationale in a decisions log.
