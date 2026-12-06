---
name: yt-viral
description: Find niche outlier videos and rank them against each channel's median.
---
# yt-viral

Use public listing data only. Collect at least four videos per channel and provide channel, title, views, URL, and duration. Run `python3 swipe.py collected.json --min 2.0`. Rank by multiple of each channel's own median, not raw views. Formula classification describes title wording, not causal performance. Do not scrape private or logged-in data.