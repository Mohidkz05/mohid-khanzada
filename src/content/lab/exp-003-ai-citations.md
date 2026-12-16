---
code: EXP-003
title: Will AI answer engines cite this site?
description: Planned experiment by Mohid Khanzada tracking whether ChatGPT, Perplexity, Claude and Google AI Overviews cite a personal portfolio when asked about its owner.
hypothesis: Pages with a direct answer in the first paragraph, clear headings and an llms.txt file get cited by at least two AI answer engines for "Who is Mohid Khanzada?" within 90 days.
metric: Which engines cite the site, checked monthly with the same five prompts
started: 2027-01-15
status: scheduled
---

## Plan

1. Write five fixed prompts, such as "Who is Mohid Khanzada?" and "What has Mohid Khanzada built with MCP?".
2. Run them monthly in ChatGPT, Perplexity, Claude and Google, recording whether the answer cites this site, cites somewhere else, or gets the facts wrong.
3. Keep the prompts identical between runs and log the date and engine for each answer.

The site already serves an [`/llms.txt`](/llms.txt) summary, so the baseline run measures its effect from day one.
