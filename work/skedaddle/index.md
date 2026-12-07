---
layout: case-study
title: Skedaddle
category: Rails · API integration
description: A walkthrough of a travel planner that turns a destination and a set of interests into a day-by-day itinerary.
---

I led the initial Rails build with a small team over a two-week sprint. I later added itinerary customization, cached external API results, and upgraded the interface to Rails 7 with Hotwire.

## 1. Choose a destination

<figure>
  <img src="{{ '/assets/images/projects/ske/search.jpg' | relative_url }}" alt="Skedaddle trip search interface" loading="lazy">
  <figcaption>The trip starts with a destination and the kinds of activities and food the traveler wants to find.</figcaption>
</figure>

## 2. Build an itinerary

<figure>
  <img src="{{ '/assets/images/projects/ske/porto.jpg' | relative_url }}" alt="Skedaddle itinerary for Porto, Portugal" loading="lazy">
  <figcaption>Skedaddle combines search results with a suggested schedule. This example shows a trip to Porto.</figcaption>
</figure>

## How the activity selector works

I built the activity and cuisine selectors with ViewComponent and Stimulus. Each checkbox group owns its own “Select All” behavior, so a selection in one group leaves the other groups alone.

[Read the Rails write-up]({{ '/2024/08/28/view-components.html#the-checkbox-component' | relative_url }})
