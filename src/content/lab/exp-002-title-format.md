---
code: EXP-002
title: Do question-shaped titles earn more clicks?
description: Planned SEO experiment by Mohid Khanzada comparing click-through rate for statement titles versus question-shaped titles on project case studies.
hypothesis: Rewriting project case-study titles to match the question a searcher types will raise click-through rate from search by at least 20% at a similar average position.
metric: Search Console CTR and average position per page, 28 days before and after
started: 2027-02-01
status: scheduled
---

## Plan

Waits until project pages have at least 28 days of impression data from [EXP-001](/lab/exp-001-name-search/). Then:

1. Export per-page CTR and average position for the 28 days before the change.
2. Rewrite half of the project titles as questions; keep the other half as a control.
3. Compare the next 28 days, and only count pages whose average position moved by less than 1.

If the site doesn't get enough impressions for the difference to mean anything, this entry is cancelled with that reason rather than deleted.
