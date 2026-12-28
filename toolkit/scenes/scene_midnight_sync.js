// Scene module: "How your phone knows it's exactly midnight" — sets: New Year's Eve rooftop, city full of glowing phones
// → inside the phone: a quartz tuning fork buzzing, a tick counter that rolls a clock hand → drift: phone clock vs true clock,
// heat and cold nudge it off → the phone pings a time server and times the round trip → an atomic clock: caesium atoms
// ticking → a night globe where a midnight line sweeps round → back on the rooftop: every phone flips to 00:00 with fireworks.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Midnight, together', 'A quartz crystal', '32,768 a second', 'Counting wiggles', 'Crystals drift', 'Asking the time', 'Timing the trip', 'Atomic clocks', 'Defining a second', 'Midnight rolls on', 'All at once'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const pad = n => String(n).padStart(2, '0');
  const FW = ['#FF4A4A', '#FFD84A', '#5BE38A', '#4A7DFF', '#C77DFF', C.amber];

  // firework burst at (x,y), progress p 0..1
  function burst(ctx, x, y, p, col, R = 200, n = 22) {
    if (p <= 0 || p >= 1) return;
    const r = R * out(p), a = 1 - p * p;
    bloom(ctx, x, y, R * 1.6, col, 0.35 * a);
    ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
    for (let k = 0; k < n; k++) { const an = k / n * 6.283, d = r * (0.85 + 0.15 * Math.sin(k * 3.1)), sag = p * p * 60;
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d, y + Math.sin(an) * d + sag, 6 * (1 - p * 0.6), 0, 7); ctx.fill();
      ctx.globalAlpha = a * 0.4; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d * 0.75, y + Math.sin(an) * d * 0.75 + sag * 0.7, 4, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // big phone card showing a clock
  function phoneCard(ctx, x, y, w, h, str, a = 1, glow = C.cyan, sub = '') {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    bloom(ctx, x, y, w * 1.3, glow, 0.25);
    rr(ctx, x - w / 2, y - h / 2, w, h, 44); ctx.fillStyle = '#121C2C'; ctx.fill(); ctx.strokeStyle = '#3A4C66'; ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, x - w / 2 + 18, y - h / 2 + 18, w - 36, h - 36, 30); const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#1B3150'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fill();
    ctx.shadowColor = glow; ctx.shadowBlur = 24; txt(ctx, str, x, y - 10, w * 0.2, C.white);
    ctx.shadowBlur = 0; if (sub) txt(ctx, sub, x, y + w * 0.17, w * 0.075, glow);
    ctx.restore();
  }

  // ---------- rooftop ----------
  const CITY = (() => { const r = mulberry(7); const b = []; let x = -300; while (x < 1400) { const w = 90 + r() * 140; b.push({ x, w, h: 260 + r() * 520, s: r() * 100 }); x += w + 10; } return b; })();
  const STARS = (() => { const r = mulberry(3); return Array.from({ length: 90 }, () => ({ x: r() * 1600 - 260, y: r() * 900, s: 1 + r() * 2.5, p: r() * 6 })); })();
  function roof(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, -400, 0, 1300); g.addColorStop(0, '#0A1424'); g.addColorStop(1, '#1B2E48'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const st of STARS) { ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 1.5 + st.p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    // fireworks in the sky
    if (s.fw > 0) for (let k = 0; k < 9; k++) { const ph = ((t - s.fwT) * 0.55 + k * 0.37) % 1.6; if (t < s.fwT + k * 0.25) continue;
      burst(ctx, 120 + (k * 211) % 820, 470 + (k * 137) % 330, ph, FW[k % FW.length], 150 + (k % 3) * 40); }
    // skyline with windows; some windows hold glowing phones
    const r = mulberry(21);
    for (const b of CITY) {
      const top = 1150 - b.h; ctx.fillStyle = '#0E1828'; ctx.fillRect(b.x, top, b.w, b.h + 400);
      for (let wy = top + 30; wy < 1130; wy += 56) for (let wx = b.x + 16; wx < b.x + b.w - 24; wx += 40) {
        const v = r(); if (v < 0.55) continue;
        const ph = s.phones * v > 0.62 && v > 0.8;
        ctx.fillStyle = ph ? hexA(C.cyan, 0.9) : hexA(C.amber, 0.25 + 0.3 * (v - 0.55)); ctx.fillRect(wx, wy, 18, 26);
        if (ph) bloom(ctx, wx + 9, wy + 13, 40, C.cyan, 0.35);
      }
    }
    // rooftop ledge
    ctx.fillStyle = '#1A2638'; ctx.fillRect(-800, 1120, W + 1600, 60); ctx.fillStyle = '#0B1320'; ctx.fillRect(-800, 1180, W + 1600, 900);
    const fig = figure(ctx, 250, 1120, { s: 1, pose: 'sit', face: 1, body: C.coral, rim: C.cyan, rimSide: 1, t, look: s.look ?? 0.4, mood: s.mood || 'flat', holdPhone: true, armR: [20, -60], phoneGlow: C.cyan });
    ctx.restore();
    phoneCard(ctx, 690, 700, 380, 600, s.clock, s.card ?? 1, s.cardGlow || C.cyan, s.sub || '');
    return fig;
  }

  // ---------- inside: quartz ----------
  function quartz(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    ctx.fillStyle = '#0A1322'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // circuit traces
    const r = mulberry(9); ctx.strokeStyle = hexA(C.teal, 0.22); ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let k = 0; k < 26; k++) { let x = r() * 1080, y = 380 + r() * 820; ctx.beginPath(); ctx.moveTo(x, y); for (let j = 0; j < 3; j++) { r() > 0.5 ? x += (r() - 0.5) * 400 : y += (r() - 0.5) * 300; ctx.lineTo(x, y); } ctx.stroke(); }
    // current pulse along traces when powered
    const cx = 540, cy = 650, vib = s.vib || 0;
    // can
    rr(ctx, cx - 230, cy - 290, 460, 580, 60); ctx.fillStyle = '#1A2740'; ctx.fill(); ctx.strokeStyle = '#3E5272'; ctx.lineWidth = 6; ctx.stroke();
    bloom(ctx, cx, cy, 520, C.cyan, 0.18 + 0.3 * vib * (0.6 + 0.4 * Math.sin(t * 40)));
    // tuning fork crystal
    const amp = vib * 22 * Math.sin(t * 55);
    ctx.save(); ctx.shadowColor = C.cyan; ctx.shadowBlur = 30 * (0.4 + vib);
    const fg = ctx.createLinearGradient(cx - 120, 0, cx + 120, 0); fg.addColorStop(0, '#BFEFFF'); fg.addColorStop(0.5, '#E8FBFF'); fg.addColorStop(1, '#8FD8F0'); ctx.fillStyle = fg;
    rr(ctx, cx - 120, cy + 70, 240, 120, 18); ctx.fill();
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(cx + k * 70, cy + 90); ctx.rotate(k * amp * 0.004); rr(ctx, -34, -320, 68, 330, 22); ctx.fill(); ctx.restore(); }
    ctx.restore();
    // motion ghosts
    if (vib > 0.1) for (const k of [-1, 1]) for (const d of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.18 * vib; ctx.fillStyle = C.cyan; ctx.translate(cx + k * 70 + d * 14, cy + 90); rr(ctx, -34, -320, 68, 330, 22); ctx.fill(); ctx.restore(); }
    txt(ctx, 'QUARTZ', cx, cy + 250, 40, C.cyan, 'center', s.lab);
    // counter
    if (s.count > 0) {
      const n = Math.floor(s.countV) % 32769;
      ctx.save(); ctx.globalAlpha = s.count; rr(ctx, 290, 930, 500, 100, 30); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.stroke();
      txt(ctx, n.toLocaleString('en-US'), 540, 982, 64, C.amber); ctx.restore();
    }
    ctx.restore();
    // small clock face top-right for "counts to keep time"
    if (s.clockA > 0) { const x = 820, y = 470, R = 90; ctx.save(); ctx.globalAlpha = s.clockA;
      bloom(ctx, x, y, 200, C.amber, 0.25); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.stroke();
      for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x + Math.cos(an) * (R - 16), y + Math.sin(an) * (R - 16), 4, 0, 7); ctx.fill(); }
      const an = -Math.PI / 2 + s.secs / 60 * 6.283; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (R - 20), y + Math.sin(an) * (R - 20)); ctx.stroke();
      ctx.restore(); }
  }

  // ---------- drift ----------
  function clockFace(ctx, x, y, R, secs, col, lab) {
    bloom(ctx, x, y, R * 2.2, col, 0.25);
    ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
    for (let k = 0; k < 12; k++) { const an = k / 12 * 6.283; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x + Math.cos(an) * (R - 22), y + Math.sin(an) * (R - 22), k % 3 ? 4 : 8, 0, 7); ctx.fill(); }
    const an = -Math.PI / 2 + secs / 60 * 6.283; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (R - 30), y + Math.sin(an) * (R - 30)); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill();
    txt(ctx, lab, x, y + R + 60, 38, col);
  }
  function drift(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createRadialGradient(540, 760, 60, 540, 760, 1000); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const base = (t - L(4)) * 6;
    clockFace(ctx, 290, 680, 170, base, C.white, 'TRUE TIME');
    clockFace(ctx, 790, 680, 170, base + s.off * 4, s.hot > 0.5 ? C.coral : C.cyan, 'PHONE');
    // thermometer swings warm/cold between them
    const tx = 540, ty = 450, sw = s.therm;
    if (sw > 0) { ctx.save(); ctx.globalAlpha = sw; const lvl = s.hot; const col = mix(C.cyan, C.coral, lvl);
      rr(ctx, tx - 22, ty - 170, 44, 240, 22); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = '#5A6E8C'; ctx.lineWidth = 4; ctx.stroke();
      rr(ctx, tx - 12, ty + 60 - 200 * (0.3 + 0.6 * lvl), 24, 200 * (0.3 + 0.6 * lvl), 12); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fill();
      ctx.beginPath(); ctx.arc(tx, ty + 90, 40, 0, 7); ctx.fill(); ctx.restore(); }
    if (s.gapA > 0) { arrow(ctx, 700, 970, 880, 970, s.gapA, C.amber); txt(ctx, 'SECONDS OFF', 790, 1030, 40, C.amber, 'center', s.gapA); }
    ctx.restore();
  }

  // ---------- network ----------
  function net(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#0B1628'); g.addColorStop(1, '#16263B'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // server tower top right
    const sx = 790, sy = 560;
    bloom(ctx, sx, sy, 380, C.teal, 0.2);
    rr(ctx, sx - 110, sy - 200, 220, 400, 18); ctx.fillStyle = '#1C2A40'; ctx.fill(); ctx.strokeStyle = '#3E5272'; ctx.lineWidth = 5; ctx.stroke();
    for (let k = 0; k < 6; k++) { rr(ctx, sx - 86, sy - 176 + k * 62, 172, 44, 8); ctx.fillStyle = '#121C2C'; ctx.fill();
      for (let j = 0; j < 3; j++) { const on = Math.sin(t * 6 + k * 1.7 + j * 2.3) > 0; ctx.fillStyle = on ? C.teal : '#24415A'; ctx.beginPath(); ctx.arc(sx + 40 + j * 18, sy - 154 + k * 62, 5, 0, 7); ctx.fill(); } }
    txt(ctx, 'TIME SERVER', sx, sy + 250, 36, C.teal, 'center', s.labS);
    // phone bottom-left
    const px = 280, py = 900;
    phoneCard(ctx, px, py, 220, 360, s.clock, 1, s.fix > 0.5 ? C.amber : C.cyan);
    // dashed path
    ctx.save(); ctx.setLineDash([14, 14]); ctx.strokeStyle = hexA(C.white, 0.25); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + 60, py - 200); ctx.quadraticCurveTo(520, 520, sx - 130, sy + 40); ctx.stroke(); ctx.restore();
    const qp = (u) => { const x0 = px + 60, y0 = py - 200, x1 = 520, y1 = 520, x2 = sx - 130, y2 = sy + 40; const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; return [a * x0 + b * x1 + c * x2, a * y0 + b * y1 + c * y2]; };
    if (s.up > 0 && s.up < 1) { const [x, y] = qp(ease(s.up)); ion(ctx, x, y, 28, { body: C.cyan, rim: C.white, t, look: 0.6 }); txt(ctx, 'TIME?', x, y - 60, 34, C.cyan); }
    if (s.down > 0 && s.down < 1) { const [x, y] = qp(1 - ease(s.down)); ion(ctx, x, y, 28, { body: C.amber, rim: C.white, t, look: -0.6 }); txt(ctx, 'TIME!', x, y - 60, 34, C.amber); }
    // stopwatch
    if (s.sw > 0) { const x = 640, y = 960, R = 80; ctx.save(); ctx.globalAlpha = s.sw;
      ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.stroke(); rr(ctx, x - 16, y - R - 28, 32, 26, 6); ctx.fillStyle = C.amber; ctx.fill();
      const an = -Math.PI / 2 + s.swV * 6.283; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (R - 16), y + Math.sin(an) * (R - 16)); ctx.stroke();
      txt(ctx, 'TRIP TIME', x, y + R + 46, 34, C.amber); ctx.restore(); }
    ctx.restore();
  }

  // ---------- atomic clock ----------
  const ATOMS = (() => { const r = mulberry(4); return Array.from({ length: 9 }, () => ({ x: 300 + r() * 480, y: 600 + r() * 260, p: r() * 6, v: 0.6 + r() })); })();
  function atomic(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    ctx.fillStyle = '#080E1A'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // lab bench and chamber
    ctx.fillStyle = '#16233A'; ctx.fillRect(-800, 1060, W + 1600, 900);
    rr(ctx, 220, 520, 640, 440, 220); ctx.fillStyle = '#121E32'; ctx.fill(); ctx.strokeStyle = '#4A6080'; ctx.lineWidth = 8; ctx.stroke();
    bloom(ctx, 540, 740, 520, '#C77DFF', 0.25 * s.atoms);
    ATOMS.forEach((a, k) => { const x = a.x + Math.sin(t * a.v + a.p) * 30, y = a.y + Math.cos(t * a.v * 1.3 + a.p) * 22;
      ctx.save(); ctx.globalAlpha = s.atoms; ion(ctx, x, y, 24, { body: '#C77DFF', rim: C.white, t, glow: '#C77DFF', glowA: 0.3 + 0.2 * Math.sin(t * 20 + k), look: Math.sin(t + k) }); ctx.restore(); });
    txt(ctx, 'CAESIUM ATOMS', 540, 1010, 38, '#D9B3FF', 'center', s.labA);
    // tick wave
    if (s.wave > 0) { ctx.save(); ctx.globalAlpha = s.wave; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath();
      for (let k = 0; k <= 120; k++) { const x = 120 + k * 7, y = 430 + Math.sin(k * 0.9 - t * 30) * 34; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
    // stack of ticks -> one second bar
    if (s.sec > 0) { ctx.save(); ctx.globalAlpha = s.sec; rr(ctx, 200, 1060, 680 * out(s.sec), 40, 20); ctx.fillStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.fill(); ctx.restore();
 }
    ctx.restore();
  }

  // ---------- globe with a midnight line ----------
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    ctx.fillStyle = '#070C16'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const st of STARS) { ctx.globalAlpha = 0.4 + 0.3 * Math.sin(t + st.p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y + 300, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const x = 540, y = 780, R = 330;
    bloom(ctx, x, y, R * 1.6, C.cyan, 0.15);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#12304A'; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    // rotating land blobs
    const rot = t * 0.18; const lr = mulberry(12);
    for (let k = 0; k < 9; k++) { const lon = lr() * 6.283 + rot, lat = (lr() - 0.5) * 1.8, sz = 50 + lr() * 70; const c = Math.cos(lon); if (c < -0.1) continue;
      ctx.fillStyle = hexA('#2B5A4A', 0.6 + 0.4 * c); ctx.beginPath(); ctx.ellipse(x + Math.sin(lon) * R * Math.cos(lat), y + Math.sin(lat) * R * 0.9, sz * (0.3 + 0.7 * c), sz * 0.7, 0, 0, 7); ctx.fill(); }
    // time-zone stripes
    for (let k = -6; k <= 6; k++) { const xx = x + Math.sin(k / 6 * 1.4) * R; ctx.strokeStyle = hexA(C.white, 0.08); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(xx - x), R, 0, 0, 7); ctx.stroke(); }
    // midnight line sweeping left to right
    const mx = x - R + 2 * R * s.sweep;
    const lg = ctx.createLinearGradient(mx - 60, 0, mx + 10, 0); lg.addColorStop(0, hexA(C.amber, 0)); lg.addColorStop(1, hexA(C.amber, 0.7));
    ctx.fillStyle = lg; ctx.fillRect(mx - 60, y - R, 70, 2 * R);
    ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(mx, y - R); ctx.lineTo(mx, y + R); ctx.stroke(); ctx.shadowBlur = 0;
    // celebration sparks left behind
    for (let k = 0; k < 10; k++) { const kx = x - R + 40 + k * 66; if (kx > mx) continue; const ph = ((t * 0.8 + k * 0.29) % 1); burst(ctx, kx, y - 200 + (k * 97) % 380, ph, FW[k % FW.length], 50, 12); }
    ctx.restore();
    ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, R + 4, 0, 7); ctx.stroke();
    txt(ctx, 'MIDNIGHT', mx, y - R - 50, 40, C.amber, 'center', s.lab);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aQ = seg(t, L(1) - 0.4, L(1) + 0.1), aD = seg(t, L(4) - 0.4, L(4) + 0.1), aN = seg(t, L(5) - 0.4, L(5) + 0.1), aA = seg(t, L(7) - 0.4, L(7) + 0.1),
      aG = seg(t, L(9) - 0.4, L(9) + 0.1), aR = seg(t, L(10) - 0.4, L(10) + 0.1);
    // countdown clock on the opening rooftop: 23:59:5x
    const s0 = Math.min(59, 52 + Math.floor(t));
    if (aQ < 1) roof(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, L(1)))), cx: 540, cy: lerp(960, 900, ease(seg(t, 0, L(1)))), phones: seg(t, E('millions') - 0.3, E('millions') + 1.2),
      clock: `23:59:${pad(s0)}`, sub: 'DEC 31', mood: t > E('agree') - 0.3 ? 'o' : 'flat', look: 0.6, fw: 0 });
    layerN(ctx, aQ * (1 - aD), c => {
      const tc = t - E('power');
      quartz(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(1) - 0.4, L(2)))) + 0.05 * seg(t, L(2), L(4)), lab: seg(t, E('quartz') - 0.3, E('quartz')),
        vib: seg(t, E('power') - 0.2, E('vibrates')), count: seg(t, E('thirty') - 0.4, E('thirty')), countV: Math.max(0, (t - E('thirty') + 0.4)) * 32768 * 0.9,
        clockA: seg(t, E('counts') - 0.3, E('counts')), secs: Math.max(0, Math.floor((t - E('counts')) * 1.1)) * 1 });
    }, 0);
    layerN(ctx, aD * (1 - aN), c => drift(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(4) - 0.4, L(5)))), therm: seg(t, E('heat') - 0.3, E('heat')),
      hot: t < E('cold') ? 1 : 0.5 + 0.5 * Math.cos((t - E('cold')) * 3), off: seg(t, E('drift') - 0.2, E('week') + 0.4) * 1.0, gapA: seg(t, E('drift'), E('drift') + 0.4) }), 1);
    layerN(ctx, aN * (1 - aA), c => {
      const fix = seg(t, E('corrects') - 0.1, E('corrects') + 0.2);
      net(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(5) - 0.4, L(7)))), labS: seg(t, E('server') - 0.3, E('server')), up: seg(t, E('checks') - 0.2, E('server') + 0.6),
        down: seg(t, E('reply') - 0.2, E('reply') + 1.0), sw: seg(t, E('reply') - 0.4, E('reply')) * (1 - seg(t, L(7) - 0.4, L(7))),
        swV: seg(t, E('checks') - 0.2, E('reply') + 1.0) * 0.85, clock: fix > 0.5 ? '23:59:00' : '23:59:04', fix });
    }, 2);
    layerN(ctx, aA * (1 - aG), c => atomic(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(7) - 0.4, L(9)))), atoms: seg(t, E('caesium') - 0.4, E('caesium')),
      labA: seg(t, E('caesium') - 0.2, E('caesium') + 0.2) * (1 - seg(t, E('nine') - 0.3, E('nine'))), wave: seg(t, E('length') - 0.3, E('length')), sec: seg(t, E('exactly') - 0.3, E('exactly') + 0.8) }), 3);
    layerN(ctx, aG * (1 - aR), c => globe(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(9) - 0.4, L(10)))), sweep: lerp(0.08, 0.7, seg(t, L(9), L(10) + 0.3)), lab: seg(t, E('rolls') - 0.3, E('rolls')) }), 4);
    layerN(ctx, aR, c => { const fl = t > E('flips') - 0.1; roof(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(10) - 0.4, L(10) + 1.5))), cx: 540, cy: 900, phones: 1,
      clock: fl ? '00:00:00' : '23:59:59', sub: fl ? 'JAN 1' : 'DEC 31', cardGlow: fl ? C.amber : C.cyan, mood: fl ? 'smile' : 'o', look: 0.6, fw: fl ? 1 : 0, fwT: E('flips') - 0.1 }); }, 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'MILLIONS OF PHONES', C.cyan, on('millions') * till('agree'), 46);
    badge(ctx, 540, 1460, 'SAME SECOND?', C.amber, off(1, on('agree')), 50);
    badge(ctx, 540, 1460, 'QUARTZ CRYSTAL', C.cyan, off(2, on('crystal')), 48);
    badge(ctx, 540, 1460, '32,768 A SECOND', C.amber, off(3, on('thirty')), 48);
    badge(ctx, 540, 1460, 'COUNT = CLOCK', C.amber, off(4, on('counts')), 48);
    badge(ctx, 540, 1460, 'NOT PERFECT', C.coral, on('perfect') * till('drift'), 48);
    badge(ctx, 540, 1460, 'IT DRIFTS', C.coral, off(5, on('drift')), 50);
    badge(ctx, 540, 1460, 'ASK A TIME SERVER', C.teal, off(6, on('server')), 44);
    badge(ctx, 540, 1460, 'TIME THE TRIP', C.amber, on('reply') * till('corrects'), 48);
    badge(ctx, 540, 1460, 'CORRECTED', C.amber, off(7, on('corrects')), 50);
    badge(ctx, 540, 1460, 'ATOMIC CLOCKS', '#C77DFF', on('atomic') * till('nine'), 48);
    badge(ctx, 540, 1460, '9 BILLION+ TICKS', '#C77DFF', on('nine') * till('exactly'), 46);
    badge(ctx, 540, 1460, '= EXACTLY 1 SECOND', C.amber, off(9, on('exactly')), 44);
    badge(ctx, 540, 1460, 'ZONE BY ZONE', C.amber, off(10, on('rolls')), 48);
    badge(ctx, 540, 1460, 'ALL TOGETHER', C.amber, on('together'), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
