"""Render a "Big question" thumbnail (see thumbkit.js).
usage: python3 thumb.py toolkit/thumbs/thumb_<slug>.js OUT.png   -> 1080x1920 PNG + OUT.jpg at 720x1280"""
import sys, os, base64, subprocess
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
spec, out = sys.argv[1], sys.argv[2]
html = f"""<!doctype html><html><head><meta charset=utf-8></head><body style=margin:0><canvas id=c width=1080 height=1920></canvas><script>
const TL={{events:{{}},lines:[],words:[],phrases:[],duration:1}};
{open(f"{HERE}/engine.js").read()}
{open(f"{HERE}/thumbkit.js").read()}
{open(spec).read()}
window.go = () => {{ const c=document.getElementById('c'); renderThumb(c.getContext('2d'), THUMB); return c.toDataURL('image/png'); }};
</script></body></html>"""
p = os.path.abspath(out) + ".html"; open(p, "w").write(html)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = b.new_page()
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("file://" + p)
    pg.evaluate("Promise.all(['400 100px Anton','700 60px Poppins'].map(f=>document.fonts.load(f)))")
    open(out, "wb").write(base64.b64decode(pg.evaluate("go()").split(",", 1)[1]))
    b.close()
os.remove(p)
if errs: sys.exit("PAGE ERRORS: " + "; ".join(errs[:3]))
jpg = os.path.splitext(out)[0] + ".jpg"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", out, "-vf", "scale=720:1280", "-q:v", "3", jpg], check=True)
print("wrote", out, jpg)
