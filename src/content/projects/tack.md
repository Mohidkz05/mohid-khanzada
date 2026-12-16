---
title: tack
summary: A stack-agnostic harness that checks AI coding agents did the work, instead of only telling them how to behave.
description: tack is an open-source harness for AI-assisted development by Mohid Khanzada. One verify contract, guardrail hooks, skills and subagents for Claude Code and any AGENTS.md agent.
year: '2026'
stack: [Python, Claude Code, CI]
category: Tools
status: shipped
repo: https://github.com/Mohidkz05/tack
order: 1
---

## The problem

Most agent setups *tell* the AI how to behave. Nothing checks that it did. Every project re-decides its tooling, and "the tests pass" ends up meaning whatever the agent says it means.

## What tack does

tack gives any repository one **verify contract**: format, lint, typecheck and tests, defined once and run the same way by people, CI and agents. On top of that it adds guardrail hooks, skills and subagents for Claude Code and any agent that reads `AGENTS.md`.

`tack loop "<task>"` runs an agent, verifies the result against the contract, and feeds any failure output back for another attempt. Every run is logged as JSONL so it can be traced later.

## Details

- Published on PyPI as `tack-harness`, with no runtime dependencies.
- Works with new and existing projects in any language.
- Pairs with [playbook](/projects/playbook/), which records which stack and which skill to use for which situation.
