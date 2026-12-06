# CineVaultTelugu YouTube Automation

This folder contains the upstream MIT-licensed YouTube Agent Skill pack by Jake Schincariol, copied into this repository.

## Included upstream assets

- All 11 skill guides: yt-script, yt-package, yt-edit, yt-comment, yt-plan, yt-viral, yt-retention, yt-shorts, yt-seo, yt-chapters, yt-audit.
- All 6 Python utilities: hookscore.py, title.py, deadair.py, chapters.py, retention.py, swipe.py.
- The 21-hook formula data file, creator voice template, and original MIT license.

## Important: what is and is not automated yet

The upstream project is a set of instructions and analysis utilities. It explicitly does **not** publish videos to YouTube. These files are now stored in this website repository; that alone does not make them execute in a browser.

The requested one-video-submit workflow needs a secure backend service in addition to GitHub Pages:
1. Receive and temporarily store the video upload.
2. Extract audio/transcript and run the relevant analysis workflows.
3. Generate title/thumbnail brief, description, tags, chapters and Shorts suggestions.
4. Let the creator review/approve the generated package.
5. Use YouTube Data API v3 with Google OAuth to upload and schedule the video.
6. Persist job status and retries in a backend queue.

GitHub Pages is static hosting and must not contain Google OAuth secrets or refresh tokens. Do not add API keys or Google credentials to this folder or to browser JavaScript.

## Attribution

Source: https://github.com/Jakeschincariol/youtube-agent-skill
License: MIT. The upstream LICENSE file is included here.
