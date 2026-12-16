---
title: Steam localisation debt dataset
summary: 299 games and 321k reviews collected to measure the review penalty games pay for unsupported languages.
description: A public dataset by Mohid Khanzada of Steam store and review data (299 games, 321,284 reviews) for a Monash FIT5145 study of the review-sentiment penalty of unsupported languages.
year: '2026'
stack: [Python, Steam API, SteamSpy, CSV]
category: Data
status: shipped
repo: https://github.com/Mohidkz05/steam-localisation-debt-data
order: 9
---

## The question

Do games get worse reviews from players whose language they don't support?

## The data

Collected on 7 October 2026 from Steam's public store and review endpoints and the SteamSpy API:

- a sampling frame of 3,867 titles with at least 2,000 reviews;
- store metadata for a stratified sample of 299 games;
- lifetime review totals for each game and review language;
- 321,284 recent reviews with verdict, playtime and purchase flags.

No Steam IDs, persona names or review text are included.
