---
title: riches-to-rags
summary: A sync engine that keeps a pgvector index correct as its sources change, with eval-gated embedding-model migrations.
description: riches-to-rags is an incremental, crash-safe sync engine for Postgres pgvector indexes with blue/green embedding-model migrations gated by a retrieval eval. Built by Mohid Khanzada.
year: '2026'
stack: [Python, Postgres, pgvector, Docker, uv]
category: AI
status: in-progress
repo: https://github.com/Mohidkz05/riches-to-rags
order: 2
---

## The problem

Most RAG demos index documents once. In production, sources change constantly, and a vector index that drifts from its sources quietly returns wrong answers. Changing the embedding model is worse: it means re-embedding everything, usually with downtime and no check that retrieval got better.

## The approach

- **Incremental and idempotent re-syncs.** Only changed sources are re-embedded, and running a sync twice is safe.
- **Crash-safe.** An interrupted sync resumes without corrupting the index.
- **Blue/green model migrations.** A new embedding model builds a parallel index; traffic switches only when a retrieval eval passes the gate.

## Status

Early skeleton, in active development. Integration tests run against a real pgvector database in throwaway containers via testcontainers, and the repo runs under the [tack](/projects/tack/) verify contract with pyright in strict mode.
