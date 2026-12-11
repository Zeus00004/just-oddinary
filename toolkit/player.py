"""Assemble a self-contained player page: canvas + timing map + engine + scene + audio stems.
usage: python3 player.py WORKDIR scene.js "Title" out.html
"""
import sys, json, base64, os
HERE = os.path.dirname(os.path.abspath(__file__))
wd, scene_js, title, out = sys.argv[1:5]
tl = json.load(open(f"{wd}/timeline.json"))
stem = lambda n: "data:audio/mpeg;base64," + base64.b64encode(open(f"{wd}/stems/{n}.mp3", "rb").read()).decode()
html = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="A vertical animated explainer short in a dark cinematic stickman style, playable in the page. Viewers can play, pause, scrub the timeline, adjust music and sound-effect volume and toggle word-by-word captions. It looks like a short night-time animated film with glowing badges.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&display=swap">
<style>
/* VOICE quiet, cinematic | IDEA a film screening booth | PICTURE the 9:16 film itself | COLOUR night navy, cyan accent | LAYOUT film left, controls beside, stacked on phones */
:root{{color-scheme:dark;--bg:#0A1220;--panel:#111D30;--ink:#EEF3FA;--mute:#8A9AB3;--acc:#4FD8F0}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Poppins,system-ui,sans-serif;overflow-x:clip}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}}}
.wrap{{display:flex;gap:28px;align-items:flex-start;justify-content:center;padding:clamp(16px,3vw,40px)}}
.film{{height:min(86vh,1000px);aspect-ratio:9/16;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px #000a;background:#000;flex:none;max-width:100%}}
canvas{{width:100%;height:100%;display:block}}
.side{{width:320px;display:flex;flex-direction:column;gap:16px}}
h1{{font-size:28px;line-height:1.1;margin:0;font-weight:700;text-wrap:balance}}
.sub{{color:var(--mute);font-size:14px;margin:0}}
.row{{display:flex;gap:10px;align-items:center}}
button{{font:600 16px Poppins,sans-serif;min-height:44px;padding:0 18px;border-radius:22px;border:2px solid var(--acc);background:var(--panel);color:var(--ink);cursor:pointer}}
button:focus-visible,input:focus-visible{{outline:3px solid var(--acc);outline-offset:2px}}
label{{font-size:14px;color:var(--mute);display:flex;flex-direction:column;gap:4px}}
input[type=range]{{width:100%;accent-color:var(--acc);min-height:28px}}
.time{{font-variant-numeric:tabular-nums;font-size:14px;color:var(--mute);white-space:nowrap}}
@media(max-width:700px){{.wrap{{flex-direction:column;align-items:center}}.film{{height:auto;width:100%}}.side{{width:100%}}}}
</style></head><body>
<div class="wrap">
  <div class="film"><canvas id="c" width="1080" height="1920"></canvas></div>
  <div class="side">
    <h1>{title}</h1>
    <p class="sub">Just.Oddinary · Cinematic Stickman · {tl['duration']:.1f}s</p>
    <div class="row"><button id="play">Play</button><button id="restart">Restart</button><span class="time" id="time">0:00 / 0:00</span></div>
    <label>Seek<input id="seek" type="range" min="0" max="1000" value="0"></label>
    <label>Music volume<input id="mv" type="range" min="0" max="1.5" step="0.01" value="1"></label>
    <label>Sound effects volume<input id="sv" type="range" min="0" max="1.5" step="0.01" value="1"></label>
    <div class="row"><button id="cap" aria-pressed="true">Captions on</button></div>
    <p class="sub">The finished MP4 and thumbnail are delivered alongside this page in the chat.</p>
  </div>
</div>
<script>
const TL = {json.dumps(tl)};
{open(f"{HERE}/engine.js").read()}
{open(scene_js).read()}
{{
const STEMS = {{voice:"{stem('voice')}", music:"{stem('music')}", sfx:"{stem('sfx')}"}};
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const $ = id => document.getElementById(id);
let ac = null, bufs = null, gains = {{}}, srcs = [], playing = false, t0 = 0, off = 0, caps = true;
const fmt = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const now = () => playing ? Math.min(TL.duration, ac.currentTime - t0 + off) : off;
async function load() {{
  ac = new (window.AudioContext || window.webkitAudioContext)();
  bufs = {{}};
  for (const k of ['voice','music','sfx']) {{
    const b = await (await fetch(STEMS[k])).arrayBuffer();
    bufs[k] = await ac.decodeAudioData(b);
    gains[k] = ac.createGain(); gains[k].connect(ac.destination);
  }}
  gains.music.gain.value = +$('mv').value; gains.sfx.gain.value = +$('sv').value;
}}
function stop() {{ srcs.forEach(s => {{ try {{ s.stop(); }} catch(e) {{}} }}); srcs = []; }}
function start() {{
  stop();
  for (const k of ['voice','music','sfx']) {{ const s = ac.createBufferSource(); s.buffer = bufs[k]; s.connect(gains[k]); s.start(0, off); srcs.push(s); }}
  t0 = ac.currentTime; playing = true; $('play').textContent = 'Pause';
}}
function pause() {{ off = now(); stop(); playing = false; $('play').textContent = 'Play'; }}
$('play').onclick = async () => {{
  try {{ if (!ac) await load(); await ac.resume(); }} catch(e) {{ $('play').textContent = 'Audio blocked'; return; }}
  if (playing) pause(); else {{ if (off >= TL.duration - 0.05) off = 0; start(); }}
}};
$('restart').onclick = () => {{ off = 0; if (playing) start(); }};
$('seek').oninput = e => {{ off = e.target.value / 1000 * TL.duration; if (playing) start(); }};
$('mv').oninput = e => {{ if (gains.music) gains.music.gain.value = +e.target.value; }};
$('sv').oninput = e => {{ if (gains.sfx) gains.sfx.gain.value = +e.target.value; }};
$('cap').onclick = e => {{ caps = !caps; e.target.textContent = caps ? 'Captions on' : 'Captions off'; e.target.setAttribute('aria-pressed', caps); }};
function loop() {{
  const t = now();
  if (playing && t >= TL.duration) pause();
  renderAt(ctx, t, {{ noCaptions: !caps }});
  $('time').textContent = fmt(t) + ' / ' + fmt(TL.duration);
  if (document.activeElement !== $('seek')) $('seek').value = Math.round(t / TL.duration * 1000);
  requestAnimationFrame(loop);
}}
document.fonts.load('700 64px Poppins').finally(loop);
}}
</script></body></html>"""
open(out, "w").write(html)
print(len(html) // 1024, "KB")
