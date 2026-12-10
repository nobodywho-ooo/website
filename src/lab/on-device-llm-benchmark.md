---
date: 2026-12-10
title: On Device LLM Benchmark
description: Benchmark app for testing on-device LLMs in .gguf format
url: https://github.com/nobodywho-ooo/on-device-llm-benchmark
image: /assets/images/lab/on-device-llm-benchmark-1.png
---

A Flutter app for testing LLMs on macOS, Windows and Linux.

![On Device LLM Benchmark](/assets/images/lab/on-device-llm-benchmark-2.png)

You can run several kinds of evaluations:
- **Performance**: for getting tok/s, TTFT and other metrics
- **General knowledge**: model alone vs. with web search (serper API key needed)
- **Hallucination test**: questions the model cannot know, where it should say "I don't know"
- **Agentic test**: whether the model can perform tool calling in the right sequence, without calling unnecessary tools

Running General knowledge, Hallucination and Agentic tests gives an Intelligence Score, which you can see below.

In order to keep the eval "relatively" short and simulate a real use case, some models had to be run without reasoning (e.g. Qwen3.5 and Nanbeige) with a timeout.