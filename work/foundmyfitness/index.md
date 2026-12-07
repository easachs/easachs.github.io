---
layout: case-study
title: FoundMyFitness
category: Rails development
description: Reworking the multi-step Genetic Report Wizard for a health science platform.
---

<figure>
  <img src="{{ '/assets/images/projects/fmf/genetics.jpg' | relative_url }}" alt="The FoundMyFitness genetics landing page">
  <figcaption>The public genetics page. The wizard is part of the report workflow.</figcaption>
</figure>

## My role

I worked on the Rails application with project managers and other developers. Alongside the wizard, I built Stimulus controllers for dynamic forms, integrated server-side Google Analytics, and implemented A/B testing.

## The wizard

I converted the multi-step Genetic Report Wizard to ViewComponent, Stimulus, and Turbo. The components gave each step a place to define its rendering. Stimulus handled the interactions within a step, and Turbo handled navigation between steps. Keeping those responsibilities separate made it possible to work on a single step without treating the entire wizard as one interface.

[Visit FoundMyFitness](https://www.foundmyfitness.com/)
