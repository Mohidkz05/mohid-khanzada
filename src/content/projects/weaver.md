---
title: Weaver
summary: A Rust terminal app that mixes your computer's audio and your mic into one Discord mic on Windows.
description: Weaver is a Rust terminal app by Mohid Khanzada that mixes WASAPI loopback audio with a microphone into VB-CABLE so Discord hears both.
year: '2026'
stack: [Rust, WASAPI, VB-CABLE]
category: Audio
status: in-progress
repo: https://github.com/Mohidkz05/weaver
order: 7
---

## What it does

Weaver copies computer sound with WASAPI loopback, so nothing is rerouted and your own audio keeps playing normally. It mixes that with your real mic and plays the result into VB-CABLE, which Discord uses as its input.

## Details

- Keyboard controls for toggling and adjusting each source in 2 dB steps.
- Computer sound starts at -6 dB, because sound effects are often mastered as loud as audio can go and would drown out a voice.
- Planned: a window with knobs, Discord echo exclusion, a limiter and automatic mic switching.
