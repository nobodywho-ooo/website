---
date: 2026-12-11
title: AIrbiter
description: "Unsure about the rules to a board game? Let a local LLM be the arbiter"
url: https://github.com/nobodywho-ooo/airbiter
image: /assets/images/lab/airbiter.png
---

When playing board games with your friends (if you have any), it's fairly common to end up in a weird situation, and having to consult the rules.

Instead of flipping pages like a madman, what if you could just download the rules as a PDF, and ask your computer?

Welp, that's the idea of this: an AI that can be the arbiter[^1] when you're unsure about what the rules are.

<video src="/assets/videos/lab/airbiter/airbiter.mp4" width="2064 " height=" 1652" controls muted playsinline preload="metadata" aria-label="A chat-like application with the rules for the Root board game loaded, where the application is answering a question by the user.">
  A chat-like application with the rules for the Root board game loaded, where the application is answering a question by the user.
</video>

I found a few pre-existing projects that do this, but they all needed an OpenAI endpoint or similar, and this felt like something that didn't need a huge external model, but could be done locally. I tested with a few different ones, and it felt like Gemma 4 12B was a bit too dumb, while Qwen3.8 27B was good enough to answer all my (sometimes somewhat weird) questions correctly (though it also took up quite a bit more RAM. I managed to do it on my Mac with 24GB though).

An interesting point in the design space: I chose to _not_ use and construct a RAG of the PDF, and instead load the entire PDF into the context. This means it takes quite a long time for the initial startup, but the upside is that the model is a lot better at answering correctly.

[^1]: Now you get the name. Yes, I'm very funny.
