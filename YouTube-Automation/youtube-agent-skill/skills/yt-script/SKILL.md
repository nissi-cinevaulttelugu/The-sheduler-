---
name: yt-script
description: >-
  Write a YouTube video script from a raw idea - hook options off 21
  formulas, scored, then the full spoken script with the retention beats
  marked. Use whenever the user wants a video script, a hook, an opening
  line, "what should I say", "write my next video", or is about to record
  and does not have the first fifteen seconds yet.
---

# yt-script

One idea into a script somebody finishes.

Two tools live in this folder and both actually run. Use them. Do not eyeball the hook.

```bash
python3 hookscore.py hooks.txt
python3 hookscore.py --hook "one line"
```

## Before you write

1. Read the creator voice profile if available. Otherwise ask for three of their own videos and infer the voice.
2. Never invent a number, a result or a source. If a figure is missing, ask or omit it.

## The shape

The first 15 seconds must confirm the title promise, open a question, and prove the payoff exists.

1. Write five hooks against the 21 formulas and score them. Show the top two.
2. The turn (0:15-0:45): one sentence on what the video will do, then start doing it.
3. The body: one idea per beat, with [ON SCREEN: ...] for every beat.
4. Deliver the promised payoff explicitly.
5. Close with one ask.

## Output

Two scored hooks, beat-by-beat script, runtime estimate at 150 words/minute, and winning formula.

## Publish gate

This skill writes; it does not publish. The creator approves and publishes.