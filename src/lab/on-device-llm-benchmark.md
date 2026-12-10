---
date: 2026-12-10
title: On Device LLM Benchmark
description: Benchmark app for testing on-device LLMs in .gguf format
url: https://github.com/nobodywho-ooo/on-device-llm-benchmark
image: /assets/images/lab/on-device-llm-benchmark-1-preview.png
---

A Flutter app for benchmarking LLMs on macOS, Windows and Linux.

![On Device LLM Benchmark](/assets/images/lab/on-device-llm-benchmark-2-preview.png)

You can run four kinds of evaluations:
- **Performance**: measures tokens per second, time to first token (TTFT) and other metrics
- **General knowledge**: compares the model on its own with the model using web search (requires a Serper API key)
- **Hallucination**: asks questions the model can't know the answer to, where it should reply "I don't know"
- **Agentic**: checks that the model calls tools in the right order, without calling unnecessary ones

Together, the general knowledge, hallucination and agentic tests produce an general Intelligence Score.

NB: To keep evaluations reasonably short and close to real-world use, some models (e.g. Qwen3.5 and Nanbeige) were run with reasoning disabled and a timeout.
