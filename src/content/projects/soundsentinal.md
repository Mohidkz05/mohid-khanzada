---
title: SoundSentinal
summary: An audio deepfake detector trained with differential privacy, measuring what privacy costs in accuracy.
description: SoundSentinal is a privacy-preserving audio deepfake detector by Mohid Khanzada, trained with Opacus differential privacy on ASVspoof 2019, with a Flask and PyTorch API and a Next.js frontend.
year: '2025'
stack: [PyTorch, Opacus, Flask, Next.js]
category: AI
status: shipped
repo: https://github.com/Mohidkz05/SoundSentinal
order: 4
---

## The question

Deepfake detectors are trained on voice recordings, which are personal data. Can a detector be trained with formal privacy guarantees and still be useful?

## What I built

- CNN classifiers trained on the ASVspoof 2019 corpus with **differential privacy** via Opacus.
- Evaluation with AUC and EER to measure the privacy–accuracy trade-off across privacy budgets.
- A Flask and PyTorch API that classifies an uploaded clip as real or spoofed, with a Next.js frontend.
