---
title: playbook
summary: Standard stacks and Claude skill routing for AI-assisted development, written down once and kept current weekly.
description: playbook by Mohid Khanzada records which stack to build with and which Claude skill to use in which situation, consumed by the tack harness.
year: '2026'
stack: [Python, TOML, GitHub Actions]
category: Tools
status: shipped
repo: https://github.com/Mohidkz05/playbook
order: 8
---

## The problem

AI coding agents are good at writing code and bad at remembering your preferences. Every new project, they re-decide the framework.

## What it is

Plain files that [tack](/projects/tack/) feeds to the agent: one stack file per project type (web app, API, CLI, mobile, AI app, library) with the pick, the reasons, setup commands, checks and alternatives, plus a `routes.toml` that maps situations to the right skill.
