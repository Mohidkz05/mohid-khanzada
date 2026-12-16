---
title: QualAI
summary: A fully offline research assistant that answers questions over your own documents with no external API calls.
description: QualAI is a privacy-focused, fully offline RAG research assistant by Mohid Khanzada using Qdrant vector retrieval and local Ollama inference, shipped as a Docker deployment.
year: '2025'
stack: [React, FastAPI, Docker, Qdrant, Ollama]
category: AI
status: shipped
order: 6
---

## Why offline

Researchers working with sensitive qualitative data often can't send documents to a hosted model. QualAI keeps everything on the machine.

## What it does

- Qdrant vector retrieval over the user's documents feeds local LLM inference through Ollama.
- Shipped as a containerised full-stack Docker deployment (React frontend, FastAPI backend) with no external API calls.
