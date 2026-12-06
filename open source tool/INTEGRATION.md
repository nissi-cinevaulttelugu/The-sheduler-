# CineVaultTelugu — Open Source Tool Pack

This folder contains the complete upstream MIT-licensed YouTube Agent Skill repository by Jake Schincariol.

## Included files
- 11 skill guides: audit, chapters, comments, editing, packaging, planning, retention, scripting, SEO, Shorts, and viral research.
- 6 Python utilities: chapter validation, dead-air detection, hook scoring, retention analysis, title/thumbnail linting, and outlier research.
- 21 hook formulas, creator voice template, plugin metadata, README, and original MIT license.

## Important workflow limitation
These are analysis instructions and Python utilities. They do not by themselves run inside GitHub Pages or publish videos. The requested flow — submit only a video and title, then generate the content package and upload/schedule it — needs a secure backend to process the video, run these tools, and call YouTube Data API using the Google account authorization already connected to the website.

Do not place Google client secrets, refresh tokens, or API keys in this folder or in browser JavaScript.

## Source
https://github.com/Jakeschincariol/youtube-agent-skill
