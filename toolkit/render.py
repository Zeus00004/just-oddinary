"""Render a Cinematic Stickman scene to frames with headless Chrome, encode with ffmpeg.

usage:
  python3 render.py WORKDIR scene.js stills t1,t2,...        -> WORKDIR/stills/t*.png
  python3 render.py WORKDIR scene.js video                   -> WORKDIR/silent.mp4
  python3 render.py WORKDIR scene.js thumb t "Title"         -> WORKDIR/thumb_full.png
"""
import sys, os, json, base64, subprocess
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
wd, scene_js, mode = sys.argv[1], sys.argv[2], sys.argv[3]
tl = json.load(open(f"{wd}/timeline.json"))
FPS = 30

def page_html():
    eng = open(f"{HERE}/engine.js").read()
    sc = open(scene_js).read()
    return f"""<!doctype html><html><head><meta charset=utf-8><style>body{{margin:0;background:#000}}</style></head>
<body><canvas id=c width=1080 height=1920></canvas><script>
const TL = {json.dumps(tl)};
{eng}
{sc}
const CTX = document.getElementById('c').getContext('2d');
window.frameJPEG = (t, q) => {{ renderAt(CTX, t); return document.getElementById('c').toDataURL('image/jpeg', q); }};
window.framePNG = (t, opts) => {{ renderAt(CTX, t, opts || {{}}); return document.getElementById('c').toDataURL('image/png'); }};
</script></body></html>"""

html_path = f"{wd}/render_page.html"
open(html_path, "w").write(page_html())

with sync_playwright() as p:
    exe = next((x for x in ("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser") if os.path.exists(x)), None)
    b = p.chromium.launch(executable_path=exe, args=["--disable-gpu", "--force-color-profile=srgb"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("file://" + html_path)
    pg.evaluate("document.fonts.ready")
    pg.evaluate("document.fonts.load('700 64px Poppins')")
    if errs:
        sys.exit("page error: " + errs[0])

    def grab(js):
        d = pg.evaluate(js)
        return base64.b64decode(d.split(",", 1)[1])

    if mode == "stills":
        os.makedirs(f"{wd}/stills", exist_ok=True)
        for t in sys.argv[4].split(","):
            open(f"{wd}/stills/t{t}.png", "wb").write(grab(f"framePNG({float(t)})"))
    elif mode == "thumb":
        t, title = float(sys.argv[4]), sys.argv[5]
        open(f"{wd}/thumb_full.png", "wb").write(
            grab(f"framePNG({t}, {{noCaptions:true, title:{json.dumps(title)}}})"))
    else:
        n = int(round(tl["duration"] * FPS))
        tmp = f"{wd}/silent.part.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS),
                               "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
                               "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
        B = 8
        for i in range(0, n, B):
            ts = [j / FPS for j in range(i, min(n, i + B))]
            urls = pg.evaluate(f"{json.dumps(ts)}.map(t => frameJPEG(t, 0.92))")
            for u in urls:
                ff.stdin.write(base64.b64decode(u.split(",", 1)[1]))
        ff.stdin.close()
        if ff.wait() != 0:
            sys.exit("ffmpeg failed")
        os.replace(tmp, f"{wd}/silent.mp4")
        print("frames", n)
    if errs:
        print("PAGE ERRORS:", errs[:3])
    b.close()
