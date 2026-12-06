---
layout: ../../layouts/Post.astro
order: 1
category: lab
label: Lab 1
title: Building the Course Blog
description: A home for our coursework, experiments, and reflections. Documenting the process of making this journal.
lede: A place to think out loud, document the process, and make room for what comes next.
draftNote: This entry is an outline. Process screenshots and personal reflections will be added after the lab.
---

## A journal for the course

This blog brings together lab exercises, lecture homework, visual tutorials, and notes on virtual reality projects. Each entry has its own page, keeping the process as visible as the final result.

## Designing the space

The visual direction pairs a near-black background with warm bronze accents. A geometric, Art Deco–inspired wordmark introduces the journal, while simple type and generous spacing keep longer entries readable.

The homepage acts as a growing index of labs and lecture homework.

## Building the blog

The site uses Astro to generate static pages from Markdown. The homepage, article layout, and shared styles are reusable, so publishing another entry only requires a new content file and its images.

```text
src/
  components/    Shared visual elements
  layouts/       Page and article templates
  pages/posts/   Markdown journal entries
  styles/        Shared site styles
public/images/   Screenshots and other media
```

## Process documentation

Add screenshots of the first layout, the responsive version, and any design iterations here. Explain what changed and why.

## Reflection

*To be added: what worked, what was difficult, and what we would improve in the next version.*
