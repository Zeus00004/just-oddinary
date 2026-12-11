# Just.Oddinary studio — how a run works

This repo is the production kit for the **Just.Oddinary** Shorts channel (YouTube Shorts + Instagram Reels).
Scheduled runs start in a fresh workspace with no memory: everything a run needs is here, except the
ElevenLabs key, which the run's own instructions give it (never write it into this repo, it is public).

## Accounts and places

- **Plan sheet** (Claude Sheet, via the Claude Docs connector): https://claude.ai/artifact/QCbHYLTrDii5S4LVEbdwqo
  - container `{"kind":"project","id":"bbe07fe8-761b-4449-a5ef-b07cc8609f06"}`, ref `{"object":"node","id":"95a150fa-00bf"}`, engine `workbook`.
  - Call the connector's `guide` with `["topic.sheets"]` first. Always `readCells` before writing; use the read's `revision` as `base`.
  - Sheet `Plan`, columns A–N: Day, Date, Time (WITA), Length test, Target (s), Topic, Hook, Visual concept, ~Words, Status (Planned/Made/Posted), YT views 24h, IG views 24h, YT avg % viewed, Notes.
  - Sheet `Length test` averages results per length bucket. Do not edit its formulas.
- **Posting**: Composio MCP (`COMPOSIO_*` tools). YouTube account and Instagram `@just.oddinary` are connected. TikTok is not used.
- **Voice**: ElevenLabs, voice **Brady J** (`eVbXsk380msCd98VvvmQ`), model `eleven_multilingual_v2`, settings stability 0.3, similarity 0.8, style 0.55, speaker boost on. Always `/with-timestamps` (exact word timing).
- Time zone: **Asia/Makassar (WITA, UTC+8)**. Slots: **11:30, 17:30, 20:30**.

## Setup in a fresh workspace

```bash
git clone --depth 1 https://github.com/Zeus00004/just-oddinary /home/claude/just-oddinary   # after add_repo (push)
pip install --break-system-packages -q playwright soundfile pyloudnorm numpy
python3 -c "import playwright"   # Chrome lives at /usr/bin/google-chrome in this environment
```
`export ELEVEN_KEY=...` from the run's instructions (never echo it, never commit it).

## Making one Short (Cinematic Stickman)

Work dir per video: `/home/claude/work/<date>_<slot>/`.

1. **Script** → `script.json` `{"title": ..., "lines": [...]}`. One sentence or clause per line (8–12 lines).
   Length by the sheet's bucket: Short 30–37 s, Mid 45–55 s, Long 60–70 s. Brady speaks ≈ 2.3 words/s.
   Hook in the first line. Plain spoken English. No call to action, no "follow", no brand mention.
   Facts must be right: for science/tech claims, check with a web search when unsure and hedge ("about", "can").
2. **Voice**: `python3 toolkit/eleven.py work/script.json work/` → `voice.mp3`, `words.json`, `timings.json`.
   If the duration misses the bucket, edit the script and regenerate (each call costs credits: at most 3 tries).
3. **Events** → `events.json` `{"key": [line_index, "word substring", (nth)]}`; then
   `python3 toolkit/timeline.py work/ work/events.json` → `timeline.json` (lines, words, events, caption phrases).
4. **Scene module** → `toolkit/scenes/scene_<slug>.js` defining `const SCENE = (() => { ... return { draw, headline }; })();`.
   Start from the closest existing scene and the engine kit in `toolkit/engine.js`:
   `figure()` (stickman with rim light, poses stand/sit, moods), `ion()` (small round character), `badge()`, `meter()`,
   `arrow()`, `bloom()`, `rr()`, `camera()`, `E(key)` (event time), easing `seg/ease/out/settle`, colours `C.*`.
   Cross-fade between sets with an offscreen `layer()` (see existing scenes).
5. **Check stills before rendering**: `python3 toolkit/render.py work/ toolkit/scenes/scene_<slug>.js stills 2.5,8,...`
   Look at a contact sheet of 8–12 frames (one per line). Fix overlaps, clipping and anything unreadable.
6. **Sound**: `sfx.json` `{"chimes": [[event, "cyan|amber|coral"], ...], "whoosh": [event_or_seconds], "swell": [[from, to]], "build": [events]}`;
   `python3 toolkit/audio.py work/ work/sfx.json` (prints loudness; aim −14 LUFS, true peak ≤ −1 dBTP).
7. **Render**: `python3 toolkit/render.py work/ toolkit/scenes/scene_<slug>.js video` → `silent.mp4`, then
   `ffmpeg -i silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest final.mp4`
8. **Thumbnail**: `render.py work/ scene thumb <t> "<2-5 words from the script>"`, scale to 720×1280.
9. Check 3–4 frames of `final.mp4` with ffmpeg `-ss` and look at them. Commit the scene module.

### Style rules (from the channel's template)
- Night palette: navy #0F1B2D→#16263B, slate #2A3A50, amber light #F2B25C; bodies coral/violet/teal/mustard; heads near-black; cyan rim light. Moody sets with a light source, bloom, dust, vignette. Not bright daylight, no outlines on bodies.
- Signature moves: glowing stat badges on the word they illustrate (≤0.3 s early, never late), light changes the mood, parallax/push-in camera, split comparison, freeze-and-point, scene-to-scene transitions.
- Change something every 2–4 s. One idea at a time. Headlines top-left (from the scene's `HEAD` list, ≤ ~22 chars).
- Safe areas 9:16: nothing important above y=180, below y=1520 or right of x=940. Captions sit at y≈1255 (engine).
- Numbers on screen must come from the script's words. Badges are short keywords.
- **Poppins has no ≈ or ≠ glyphs** (they render as "="): write "ABOUT", "NOT".
- Never draw real logos, brands' marks or real people.

### Topic mix
Each day: one **tech** (how everyday tech works, AI, computing), one **science** (discoveries, nature, history of science),
one **imagination** ("Imagine…": what-ifs about the past, future, space, humanity). Avoid repeating a topic already in the sheet.
Keep the length test: each bucket once per day, rotating slots (Latin square), unless the sheet says otherwise.

## Handoff and posting

Videos go to `media/<YYYY-MM-DD>_<HHMM>_<slug>.mp4` in this repo (public) so Composio can fetch them:
```python
# COMPOSIO_REMOTE_WORKBENCH
import requests
u = "https://raw.githubusercontent.com/Zeus00004/just-oddinary/main/media/<file>.mp4"
r = requests.get(u, timeout=120); open("/home/user/v.mp4","wb").write(r.content)
res, err = upload_local_file("/home/user/v.mp4"); print(err, res.get("s3key"))
```
- **YouTube**: `YOUTUBE_MULTIPART_UPLOAD_VIDEO` with `videoFile {name, mimetype: video/mp4, s3key}`, categoryId `28`,
  title `<title> #shorts`, description: one-line summary + `#shorts #tech #explained` (adapt hashtags to the topic).
  Composio's shared Google project has a daily upload cap that resets at **16:00 WITA**; uploads after that are most reliable.
- **Instagram**: `INSTAGRAM_POST_IG_USER_MEDIA` (`ig_user_id: "me"`, `media_type: REELS`, `share_to_feed: true`, `video_file` as above, caption ≤ 2 lines + 4 hashtags),
  then `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH` with the container id (`max_wait_seconds: 240`). Get the permalink with `INSTAGRAM_GET_IG_MEDIA`.
- After posting, set the sheet row's Status to `Posted` and put the links in Notes. When a file has posted on both platforms, `git rm` it from `media/`.
- Commits end with the session's attribution lines.
