// Thumbnail kit — "Big question" style (chosen 2026-12-20). Standalone poster, NOT a frame of the video.
// A thumb module (toolkit/thumbs/thumb_<slug>.js) defines:
//   const THUMB = { lines: [[text, colour], ...] (3–4 lines, ALL CAPS, one key word line cyan, last line amber),
//                   body: C.coral|C.violet|C.teal|C.mustard, mood: 'o'|'worry'|'smile', rim: C.cyan,
//                   prop(ctx) { draws the topic visual in the lower-right area x 560–1080, y 1150–1900 } };
const DISP = '"Anton", "Poppins", sans-serif';
function tkBg(ctx, top = '#0B1424', bot = '#14233A', seed = 5) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = mulberry(seed); ctx.fillStyle = C.white;
  for (let i = 0; i < 120; i++) { ctx.globalAlpha = 0.1 + r() * 0.35; ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.8 + r() * 2.2, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function tkText(ctx, s, x, y, size, col, o = {}) {
  ctx.save(); ctx.font = `${o.weight || 400} ${size}px ${o.font || DISP}`; ctx.textAlign = o.align || 'left';
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur || 30; }
  ctx.fillStyle = col; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w;
}
function tkFit(ctx, s, size, maxW) { ctx.font = `400 ${size}px ${DISP}`; const w = ctx.measureText(s).width; return w > maxW ? size * maxW / w : size; }
// helpers for props
function tkBricks(ctx, x, y, w, h, bw = 130, bh = 60, col = C.slate) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = C.sh; ctx.fillRect(x, y, w, h);
  for (let r = 0, yy = y; yy < y + h; r++, yy += bh) for (let xx = x - (r % 2 ? bw / 2 : 0); xx < x + w; xx += bw) {
    rr(ctx, xx + 4, yy + 4, bw - 8, bh - 8, 6); ctx.fillStyle = mix(col, C.slate2, ((r * 7 + Math.round(xx)) % 5) / 8); ctx.fill(); }
  ctx.restore();
}
function tkRings(ctx, cx, cy, n, r0, step, col, a = 0.9, lw = 10) {
  for (let i = 0; i < n; i++) { ctx.save(); ctx.globalAlpha = a * (1 - i / n); ctx.strokeStyle = col; ctx.lineWidth = lw;
    ctx.shadowColor = col; ctx.shadowBlur = 25; ctx.beginPath(); ctx.arc(cx, cy, r0 + i * step, 0, 7); ctx.stroke(); ctx.restore(); }
}
function tkSun(ctx, x, y, r, col, core = '#FFF3D6') {
  bloom(ctx, x, y, r * 3.2, col, 0.55);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, core); g.addColorStop(0.55, col); g.addColorStop(1, mix(col, '#000000', 0.15));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function tkBolt(ctx, x, y0, y1, seed = 3, col = C.cyan) {
  const r = mulberry(seed), pts = [[x, y0]]; let xx = x;
  for (let y = y0; y < y1; y += 70) { xx += (r() - 0.5) * 120; pts.push([xx, y + 70]); }
  for (const [w, c, b] of [[26, col, 50], [10, '#F4FDFF', 10]]) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = col; ctx.shadowBlur = b; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); }
  bloom(ctx, x, (y0 + y1) / 2, 500, col, 0.3);
}
function renderThumb(ctx, T) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  tkBg(ctx, T.top, T.bot, T.seed || 5);
  ctx.save(); T.prop(ctx); ctx.restore();
  figure(ctx, 260, 2520, { s: 3.1, body: T.body || C.coral, mood: T.mood || 'o', look: 0.9, rim: T.rim || C.cyan, rimSide: 1, armL: [120, 100], armR: [40, -60] });
  bloom(ctx, 260, 400, 500, C.amber, 0.08);
  // question text: line 1 smaller lead-in, rest big; fitted to x 70–1010
  const n = T.lines.length, ys = n === 4 ? [430, 640, 850, 1080] : [470, 720, 980];
  T.lines.forEach(([s, col], i) => {
    const base = n === 4 ? (i === 0 ? 140 : i === n - 1 ? 230 : 200) : (i === n - 1 ? 250 : 220);
    const size = tkFit(ctx, s, base, 940);
    const glow = col === C.cyan || col === C.amber ? col : null;
    tkText(ctx, s, 70, ys[i], size, col, glow ? { glow, blur: 30 } : {});
  });
  vignette(ctx);
  ctx.restore();
}
