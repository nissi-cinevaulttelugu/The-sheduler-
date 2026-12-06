---
name: yt-edit
description: Turn a timestamped transcript into an edit decision list.
---
# yt-edit

Run `python3 deadair.py transcript.srt` (also supports VTT and Whisper JSON). Identify dead-air gaps, filler-only cues, and repeated sentence starts. Return timecoded edit decisions and estimated runtime reduction.

It does not edit media files. Check every suggested cut against footage before applying.