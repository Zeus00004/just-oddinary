// Cinematic Stickman engine — shared kit. Deterministic: renderAt(t) draws frame t from scratch.
// Expects globals: TL (timeline), SCENE (scene module with draw(ctx,t,api) and headline(t)).
const W = 1080, H = 1920;
const C = {
  bg0: '#0F1B2D', bg1: '#16263B', sh: '#0A1220', slate: '#2A3A50', slate2: '#33465F',
  amber: '#F2B25C', coral: '#E8603C', violet: '#8B6CF0', teal: '#2FB7A8', mustard: '#E8B04B',
  ink: '#0B111B', cyan: '#4FD8F0', white: '#EEF3FA', badge: '#0E1726'
};
const FONT = '"Poppins", "Nunito", sans-serif';

// ---------- math ----------
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const out = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const settle = x => { x = clamp(x); return out(x) + 0.06 * Math.sin(Math.PI * x) * (1 - x); };
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
function mix(h1, h2, x) {
  const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
  const r = Math.round(lerp(a >> 16 & 255, b >> 16 & 255, x)), g = Math.round(lerp(a >> 8 & 255, b >> 8 & 255, x)), bl = Math.round(lerp(a & 255, b & 255, x));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
}
const E = k => TL.events[k];

// ---------- primitives ----------
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function bloom(ctx, x, y, r, col, a) {
  if (a <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hexA(col, a)); g.addColorStop(0.4, hexA(col, a * 0.35)); g.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function limb(ctx, pts, w) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); ctx.stroke();
}
// two-segment limb from origin with angles in degrees (0 = right, 90 = down)
function joint(o, a1, l1, a2, l2) {
  const r = Math.PI / 180, k = [o[0] + Math.cos(a1 * r) * l1, o[1] + Math.sin(a1 * r) * l1];
  return [o, k, [k[0] + Math.cos(a2 * r) * l2, k[1] + Math.sin(a2 * r) * l2]];
}

// ---------- character ----------
// opts: body colour, s scale, pose 'stand'|'sit', look -1..1, mood 'smile'|'flat'|'worry'|'sad'|'o',
// armL/armR [shoulder, elbow] degrees, rim colour, rimSide -1 (light from left) | 1, t for idle
function figure(ctx, x, y, o) {
  const s = o.s || 1, t = o.t || 0, rim = o.rim || C.cyan, side = o.rimSide || 1;
  const breath = 1 + 0.018 * Math.sin(t * 2.2 + x);
  const lw = 13 * s;
  let hip;
  if (o.pose === 'sit') {
    hip = [x, y - 112 * s];
    const d = o.face || 1;
    for (const k of [-1, 1]) {
      const hp = [hip[0] + k * 14 * s, hip[1]];
      const knee = [hp[0] + d * 78 * s, hp[1] + 4 * s];
      limb(ctx, [hp, knee, [knee[0] + d * 6 * s, y]], lw);
    }
  } else {
    hip = [x, y - 168 * s];
    const st = o.step || 0;
    for (const k of [-1, 1]) {
      const sw = Math.sin(st) * 18 * k * s;
      limb(ctx, [[hip[0] + k * 16 * s, hip[1]], [hip[0] + k * 20 * s + sw * 0.6, y - 86 * s], [hip[0] + k * 24 * s + sw, y]], lw);
    }
  }
  const bh = 150 * s * breath, bw = 74 * s;
  const top = hip[1] - bh + 8 * s;
  const sh = [x, top + 22 * s];
  const aL = o.armL || [110, 95], aR = o.armR || [70, 85];
  // back arm
  limb(ctx, joint([sh[0] - 26 * s, sh[1]], aL[0], 72 * s, aL[1], 66 * s), lw);
  // body with rim light
  ctx.save();
  rr(ctx, x - bw / 2, top, bw, bh, 26 * s); ctx.fillStyle = o.body; ctx.fill();
  ctx.clip();
  rr(ctx, x - bw / 2 - side * 7 * s, top + 3 * s, bw, bh, 26 * s);
  ctx.strokeStyle = rim; ctx.lineWidth = 6 * s; ctx.shadowColor = rim; ctx.shadowBlur = 12 * s; ctx.stroke();
  ctx.restore();
  // front arm
  const arm = joint([sh[0] + 26 * s, sh[1]], aR[0], 72 * s, aR[1], 66 * s);
  limb(ctx, arm, lw);
  if (o.holdPhone) {
    const h = arm[2]; ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-0.2);
    rr(ctx, -16 * s, -40 * s, 32 * s, 56 * s, 7 * s); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, -12 * s, -36 * s, 24 * s, 46 * s, 4 * s); ctx.fillStyle = o.phoneGlow || C.cyan; ctx.fill();
    ctx.restore();
    bloom(ctx, h[0], h[1] - 12 * s, 90 * s, o.phoneGlow || C.cyan, 0.25);
  }
  // head
  const hx = x + (o.headTilt || 0) * s, hy = top - 52 * s;
  ctx.beginPath(); ctx.arc(hx, hy, 50 * s, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, 50 * s, 0, Math.PI * 2); ctx.clip();
  ctx.beginPath(); ctx.arc(hx - side * 7 * s, hy + 2 * s, 50 * s, 0, Math.PI * 2);
  ctx.strokeStyle = rim; ctx.lineWidth = 6 * s; ctx.shadowColor = rim; ctx.shadowBlur = 12 * s; ctx.stroke(); ctx.restore();
  // face
  const lk = (o.look || 0) * 14 * s;
  const blink = ((t * 0.37 + x * 0.001) % 1) < 0.035 ? 0.15 : 1;
  ctx.fillStyle = C.white;
  for (const k of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(hx + lk + k * 16 * s, hy - 6 * s, 6 * s, 7 * s * blink, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = C.white; ctx.lineWidth = 4.5 * s; ctx.lineCap = 'round'; ctx.beginPath();
  const m = o.mood || 'flat', mx = hx + lk, my = hy + 20 * s;
  if (m === 'smile') ctx.arc(mx, my - 8 * s, 13 * s, 0.2 * Math.PI, 0.8 * Math.PI);
  else if (m === 'sad') ctx.arc(mx, my + 12 * s, 12 * s, 1.2 * Math.PI, 1.8 * Math.PI);
  else if (m === 'o') { ctx.ellipse(mx, my, 6 * s, 8 * s, 0, 0, Math.PI * 2); }
  else { ctx.moveTo(mx - 10 * s, my); ctx.lineTo(mx + 10 * s, my); }
  ctx.stroke();
  if (m === 'worry' || m === 'sad') {
    ctx.beginPath(); ctx.moveTo(hx + lk - 26 * s, hy - 26 * s); ctx.lineTo(hx + lk - 8 * s, hy - 21 * s);
    ctx.moveTo(hx + lk + 26 * s, hy - 26 * s); ctx.lineTo(hx + lk + 8 * s, hy - 21 * s); ctx.stroke();
  }
  return { head: [hx, hy], hand: arm[2] };
}

// small round "ion" character
function ion(ctx, x, y, r, o = {}) {
  const col = o.body || C.violet, rim = o.rim || C.cyan, t = o.t || 0;
  bloom(ctx, x, y, r * 3.2, o.glow || rim, o.glowA ?? 0.22);
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.25); ctx.beginPath(); ctx.arc(0, (r * 1.15) * 4, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  ctx.beginPath(); ctx.arc(x - 5 * r / 30, y + 3 * r / 30, r, 0, Math.PI * 2); ctx.strokeStyle = rim; ctx.lineWidth = r * 0.2; ctx.stroke(); ctx.restore();
  const lk = (o.look || 0) * r * 0.25;
  const blink = ((t * 0.5 + x * 0.013) % 1) < 0.04 ? 0.15 : 1;
  ctx.fillStyle = C.ink;
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + lk + k * r * 0.32, y - r * 0.1, r * 0.13, r * 0.16 * blink, 0, 0, Math.PI * 2); ctx.fill(); }
  if (o.mood === 'worry') {
    ctx.strokeStyle = C.ink; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(x + lk, y + r * 0.45, r * 0.18, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  }
}

// ---------- infographic layer ----------
function badge(ctx, x, y, text, col, a, size = 46) {
  if (a <= 0) return;
  const sc = settle(a);
  ctx.save(); ctx.globalAlpha = clamp(a * 3); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `700 ${size}px ${FONT}`;
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.75;
  ctx.shadowColor = col; ctx.shadowBlur = 30;
  rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = C.badge; ctx.fill();
  ctx.shadowBlur = 18; ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke();
  ctx.shadowBlur = 0; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, size * 0.06);
  ctx.restore();
}
function meter(ctx, x, y, w, level, col, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  rr(ctx, x, y, w, 26, 13); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = hexA(col, 0.8); ctx.lineWidth = 3; ctx.stroke();
  if (level > 0.01) { rr(ctx, x + 5, y + 5, (w - 10) * clamp(level), 16, 8); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fill(); }
  ctx.restore();
}
function arrow(ctx, x1, y1, x2, y2, a, col = C.cyan) {
  if (a <= 0) return;
  const p = out(a), ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex, ey); ctx.stroke();
  const an = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 26 * Math.cos(an - 0.45), ey - 26 * Math.sin(an - 0.45));
  ctx.lineTo(ex - 26 * Math.cos(an + 0.45), ey - 26 * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function headline(ctx, text, a) {
  if (!text || a <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(a * 2);
  const dx = (1 - out(a)) * -40;
  ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; rr(ctx, 70 + dx, 205, 64, 9, 4.5); ctx.fill();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.font = `700 74px ${FONT}`; ctx.fillStyle = C.white; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.fillText(text, 70 + dx, 300);
  ctx.restore();
}

// ---------- captions (word-by-word) ----------
function captions(ctx, t) {
  const ph = TL.phrases.find(p => t >= p.start && t < p.end);
  if (!ph) return;
  const a = clamp((t - ph.start) / 0.12);
  let cur = -1;
  for (const r of ph.rows) for (const i of r) if (TL.words[i].start - 0.05 <= t) cur = i;
  ctx.save(); ctx.font = `700 64px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = ctx.measureText(' ').width, lh = 92;
  const rows = ph.rows.map(r => ({ r, w: r.reduce((s, i) => s + ctx.measureText(TL.words[i].w).width, 0) + sp * (r.length - 1) }));
  const maxw = Math.max(...rows.map(x => x.w));
  const cy = 1255, y0 = cy - (rows.length - 1) * lh / 2;
  ctx.globalAlpha = a;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30;
  rr(ctx, (W - 140) / 2 - maxw / 2 - 34, y0 - lh / 2 - 8, maxw + 68, rows.length * lh + 16, 40);
  ctx.fillStyle = 'rgba(238,243,250,0.94)'; ctx.fill(); ctx.shadowBlur = 0;
  rows.forEach((row, k) => {
    let x = (W - 140) / 2 - row.w / 2; const y = y0 + k * lh;
    for (const i of row.r) {
      const ww = ctx.measureText(TL.words[i].w).width;
      if (i === cur) { rr(ctx, x - 12, y - 40, ww + 24, 80, 18); ctx.fillStyle = C.amber; ctx.fill(); }
      ctx.fillStyle = i <= cur ? C.ink : 'rgba(11,17,27,0.38)';
      ctx.fillText(TL.words[i].w, x, y + 3); x += ww + sp;
    }
  });
  ctx.restore();
}

// ---------- atmosphere ----------
const DUST = (() => { const r = mulberry(11); return Array.from({ length: 46 }, () => ({ x: r() * W, y: r() * H, s: 1.5 + r() * 3, v: 6 + r() * 14, p: r() * 6 })); })();
function dust(ctx, t, col = C.white, a = 0.22) {
  for (const d of DUST) {
    const y = (d.y - t * d.v + H * 10) % H, x = d.x + Math.sin(t * 0.4 + d.p) * 18;
    ctx.globalAlpha = a * (0.5 + 0.5 * Math.sin(t * 0.8 + d.p)); ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, d.s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
let VIGNETTE = null;
function vignette(ctx) {
  if (!VIGNETTE) {
    VIGNETTE = document.createElement('canvas'); VIGNETTE.width = W; VIGNETTE.height = H;
    const v = VIGNETTE.getContext('2d'), g = v.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.75);
    g.addColorStop(0, 'rgba(5,9,16,0)'); g.addColorStop(1, 'rgba(5,9,16,0.75)'); v.fillStyle = g; v.fillRect(0, 0, W, H);
  }
  ctx.drawImage(VIGNETTE, 0, 0);
}

// camera: zoom about (cx, cy) then pan
function camera(ctx, z, cx, cy, px = 0, py = 0) {
  ctx.translate(W / 2 + px, H / 2 + py); ctx.scale(z, z); ctx.translate(-cx, -cy);
}

function renderAt(ctx, t, opts = {}) {
  t = clamp(t, 0, TL.duration - 1e-3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = C.sh; ctx.fillRect(0, 0, W, H);
  ctx.save(); SCENE.draw(ctx, t, opts); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  dust(ctx, t);
  vignette(ctx);
  if (opts.title) headline(ctx, opts.title, 1);
  else { const h = SCENE.headline(t); if (h) headline(ctx, h.text, h.a); }
  if (!opts.noCaptions) captions(ctx, t);
  ctx.restore();
}
