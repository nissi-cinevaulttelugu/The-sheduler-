---
name: yt-package
description: Write and lint a YouTube title and thumbnail as one pairing.
---
# yt-package

Title and thumbnail are one unit. Avoid repeating the same promise twice.

Run `python3 title.py --title "..." --thumb "..."` or pass a file of candidate titles.

Rules: desktop title truncation near 60 characters; mobile home feed around 40; thumbnail ideally three words; avoid vague adjectives and excessive ALL CAPS. Generate ten options, lint them, present the top three with issues, then provide a thumbnail brief (expression, framing, words, background contrast).

This skill drafts packaging; it does not publish.