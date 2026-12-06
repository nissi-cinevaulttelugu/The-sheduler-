# Vertical Live

This folder documents the Vertical Live feature in the CineVaultTelugu scheduler.

## Current GitHub Pages feature
- Upload a 9:16 MP4/WebM video in the **Vertical Live** tab.
- Preview the selected video in a muted, looping player.
- Generate a suggested vertical-live title, description, and tags from the topic entered by the creator.

## 24/7 broadcast requirement
GitHub Pages is static hosting and cannot run an always-on FFmpeg/RTMP process. The current page does not start a real YouTube live broadcast. To enable unattended 24/7 streaming, a continuously running streaming worker must accept the uploaded video securely, loop it with FFmpeg, and publish to YouTube Live over RTMP. The worker must be configured separately; never put a YouTube stream key in public HTML or commit it to this repository.
