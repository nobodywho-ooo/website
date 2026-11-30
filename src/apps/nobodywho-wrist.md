---
order: 2
title: NobodyWho Wrist
platforms: watchOS
label: Apple Watch
icon: device-watch
description: The world's first app to run AI entirely on the Apple Watch.
announcement: /posts/apple-watch-vision-pro-apps/
screenshots:
    - src: /assets/images/apps/apple-watch.png
      alt: NobodyWho Wrist on an Apple Watch, answering "What is quantum computing?".
      width: 601
      height: 973
      contain: true
links:
    - label: App Store
      icon: apple
      url: https://apps.apple.com/us/app/nobodywho-wrist/id6762020355?platform=watch
    - label: Source
      icon: github
      url: https://github.com/nobodywho-ooo/NobodyWho-Watch
---

NobodyWho Wrist is a standalone Apple Watch app: it works without any iPhone companion app, and runs the AI model locally, completely offline.

It's made to answer simple questions on the go, off the grid, in a single shot, so conversations aren't saved.

Without Metal acceleration on the watch, compute is limited, so it runs small models from [Prism ML](https://prismml.com/) and [Liquid AI](https://www.liquid.ai/), such as LFM2.5 with 700 million parameters (Apple Watch Ultra) and the 1-bit Bonsai with 1.7 billion parameters (Apple Watch Series 11).
