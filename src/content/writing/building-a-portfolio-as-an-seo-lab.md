---
title: Building my portfolio as an SEO lab
description: How Mohid Khanzada built a fast, static Astro portfolio with structured data, sitemaps, canonical URLs and an llms.txt file, and why it doubles as a public SEO experiment log.
published: 2026-12-17
tags: [SEO, Astro, Structured data]
---

I'm learning SEO, and reading about it only goes so far. The way to actually learn it is to own a site, change things, and watch what search engines do. So this portfolio is also my lab: every experiment I run on it is logged on the [SEO Lab](/lab/) board with a hypothesis, a metric and a date, including the ones that fail.

This post records the technical baseline the experiments start from.

## Why a static site

Search engines can render JavaScript, but rendering is a second queue that runs later than crawling. A page that is complete HTML on the first request removes that variable from every experiment. The site is built with [Astro](https://astro.build), which ships HTML and only the JavaScript a page asks for. Here that's a clock and a split-flap animation, and neither carries content.

## The baseline

- **One canonical URL per page.** Every page declares its canonical, every URL ends in a slash, and the origin comes from a single config value so moving to a custom domain is a one-line change.
- **Sitemap and robots.txt.** The sitemap is generated at build time and linked from `robots.txt`.
- **Structured data.** Every page carries `Person` and `WebSite` JSON-LD. The `Person` entity links to my GitHub and LinkedIn through `sameAs`, which is how search engines tie the three together as one person. Articles add `BlogPosting`, case studies add `CreativeWork`, and deeper pages add `BreadcrumbList`.
- **Social previews.** Every page gets its own 1200 × 630 Open Graph image, rendered at build time in the same visual language as the site.
- **Feeds for machines.** An RSS feed for writing and lab entries, and an [`/llms.txt`](/llms.txt) summary for AI crawlers.
- **Performance.** Self-hosted fonts, no layout shift from the clock, and no client framework.

## What gets measured

Google Search Console and Bing Webmaster Tools from day one, plus the monthly AI-citation checks described in [EXP-003](/lab/exp-003-ai-citations/). The first experiment, [EXP-001](/lab/exp-001-name-search/), is the simplest one: how long it takes for a brand-new site to be indexed and rank for my own name.
