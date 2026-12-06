# Vertical Live Stream

This folder documents the GitHub Pages Vertical Live Stream feature.

## Available in the Scheduler page
- Upload a local MP4, WebM, or MOV video for preview.
- Preview in a 9:16 vertical player.
- Choose a 30-second or 1-minute preview loop segment.
- Enter a Shorts Live title; title, description, tags, hashtags, and keywords are generated automatically.
- Preview controls do not represent a live YouTube broadcast.

## Important GitHub-only limitation
GitHub Pages serves static website files. It cannot run a persistent FFmpeg/RTMP process, continuously read a local browser upload after the browser closes, or guarantee a 24/7 YouTube broadcast. GitHub Actions are finite workflow jobs and are not an always-on streaming host.

Therefore this feature currently provides upload preview, looping preview, and SEO generation only. The Start Live control intentionally reports that a real 24/7 broadcast is not connected rather than claiming a stream has started.

A real nonstop broadcast requires a persistent streaming worker that can receive the video securely and publish it to YouTube Live. Do not put a YouTube stream key in this public repository or in client-side HTML.
