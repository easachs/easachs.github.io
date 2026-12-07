---
layout: project
title: Skedaddle
description: A Rails trip planner that turns a destination and a set of interests into a day-by-day itinerary.
---

Skedaddle combines destination search, activity and restaurant results, and a suggested schedule. I led the first Rails build with a small team, then added itinerary customization, cached external API results, and upgraded the app to Rails 7 with Hotwire.

[View the repository on GitHub](https://github.com/easachs/skedaddle)

## Choose a destination and interests

![Skedaddle trip search interface]({{ '/assets/images/projects/ske/search.jpg' | relative_url }})

## Build an itinerary

![Skedaddle itinerary for Porto, Portugal]({{ '/assets/images/projects/ske/porto.jpg' | relative_url }})

I built the activity and cuisine selectors with ViewComponent and Stimulus. Each group handles its own “Select All” control, so one group’s selections leave the others alone.

[Read the Rails write-up]({{ '/2024/08/28/view-components.html#an-example-the-checkbox-component' | relative_url }})
