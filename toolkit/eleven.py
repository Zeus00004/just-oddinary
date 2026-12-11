"""ElevenLabs voiceover with exact word timings.

usage: python3 eleven.py script.json outdir
script.json: {"lines": [...], "voice_id": optional}
Writes outdir/voice.mp3, outdir/words.json ([{w,start,end,line}]), outdir/timings.json (per line).
Key: $ELEVEN_KEY (or ~/.secrets/elevenlabs_key); default voice: Brady J
"""
import json, os, sys, base64, urllib.request, subprocess

home = os.path.expanduser("~/.secrets")
key = os.environ.get("ELEVEN_KEY") or open(f"{home}/elevenlabs_key").read().strip()
DEFAULT_VOICE = "eVbXsk380msCd98VvvmQ"   # Brady J
script = json.load(open(sys.argv[1])); out = sys.argv[2]
os.makedirs(out, exist_ok=True)
voice = script.get("voice_id") or DEFAULT_VOICE
text = " ".join(script["lines"])
body = json.dumps({"text": text, "model_id": script.get("model_id", "eleven_multilingual_v2"),
                   "voice_settings": script.get("voice_settings", {"stability": 0.3, "similarity_boost": 0.8, "style": 0.55,
                                      "use_speaker_boost": True})}).encode()
req = urllib.request.Request(
    f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_192",
    data=body, headers={"xi-api-key": key, "Content-Type": "application/json"})
try:
    r = json.load(urllib.request.urlopen(req, timeout=180))
except urllib.error.HTTPError as e:
    sys.exit(f"ElevenLabs error {e.code}: {e.read().decode()[:400]}")
open(f"{out}/voice.mp3", "wb").write(base64.b64decode(r["audio_base64"]))
al = r["alignment"]
chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]

# words with times
words, cur, cs = [], "", None
for ch, s, e in zip(chars, st, en):
    if ch.isspace():
        if cur: words.append([cur, cs, pe]); cur = ""
        continue
    if not cur: cs = s
    cur += ch; pe = e
if cur: words.append([cur, cs, pe])

# map words to lines
li, wi, res = 0, 0, []
for li, line in enumerate(script["lines"]):
    for w in line.split():
        ww = words[wi]; wi += 1
        res.append({"w": w, "start": round(ww[1], 3), "end": round(ww[2], 3), "line": li})
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                      "-of", "csv=p=0", f"{out}/voice.mp3"]).decode())
timings = []
for li in range(len(script["lines"])):
    ws = [x for x in res if x["line"] == li]
    timings.append({"i": li, "text": script["lines"][li], "start": ws[0]["start"], "end": ws[-1]["end"]})
json.dump(res, open(f"{out}/words.json", "w"), indent=0)
json.dump({"duration": round(dur, 3), "lines": timings}, open(f"{out}/timings.json", "w"), indent=1)
print(f"duration {dur:.2f}s, {len(res)} words")
for t in timings: print(t["start"], t["end"], t["text"])
