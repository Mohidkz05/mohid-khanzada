---
code: EXP-001
title: Get indexed and rank for my own name
description: SEO experiment by Mohid Khanzada testing how quickly a new portfolio site is indexed by Google and ranks for its owner's name using Person structured data and sameAs links.
hypothesis: A new site with Person structured data, sameAs links to GitHub and LinkedIn, and a sitemap submitted in Search Console will be indexed within 14 days and rank in the top 3 for "Mohid Khanzada" within 60 days.
metric: Days to first indexed page; Google position for "Mohid Khanzada" and "Muhammad Mohid Khanzada"
started: 2026-12-17
checkBy: 2027-02-15
status: running
---

## Setup

- Site launched on a Vercel subdomain with static HTML, a canonical tag on every page, an XML sitemap and a robots.txt that links to it.
- `Person` JSON-LD on every page, with `sameAs` pointing to GitHub and LinkedIn and `alumniOf` Monash University.
- GitHub profile and LinkedIn updated to link back to the site, so the entity signals point both ways.
- Sitemap submitted in Google Search Console and Bing Webmaster Tools on launch day.

## Log

| Date | Observation |
| --- | --- |
| 2026-12-17 | Site launched. Baseline: no pages indexed. |

This entry is updated with dates and Search Console screenshots as data comes in.
