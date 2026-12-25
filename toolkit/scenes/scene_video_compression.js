// Scene module: "How streaming sends so little data" — sets: a living room at night, the stickman on the sofa watching a
// film on a wall screen (a little runner crossing moonlit hills) → tile grid over the picture: only the runner's tiles
// change, the rest dim → data studio: a tall stack of raw frames (200 MB) crushed by a press into a tiny cube → a pipe from
// a server to the screen: one full key-frame card, then tiny note cards (MOVED, BRIGHTER) → equation: last frame + notes =
// new frame → confetti storm: every tile lights → the connection meter dips and the picture breaks into blocks.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Never sent', 'Raw video is huge', 'Squeezed down', 'Same as last frame', 'A full key frame', 'Then just notes', 'Still parts are free', 'Rebuilt on your phone', 'Fast scenes are hard', 'Why it goes blocky'];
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
  const FW = 800, FH = 450, COLS = 8, ROWS = 5;
  let FILM = null, SMALL = null;
  function canv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
  const CONF = (() => { const r = mulberry(44); const cols = [C.coral, C.amber, C.cyan, C.violet, C.teal, '#FF7AB8'];
    return Array.from({ length: 150 }, () => ({ x: r() * FW, y: r() * FH, v: 120 + r() * 160, sp: r() * 6, c: cols[Math.floor(r() * cols.length)], s: 8 + r() * 10 })); })();
  const runnerX = ft => 90 + ((ft * 85) % 640);
  // the film shown on screen, drawn into an 800x450 canvas
  function film(ft, o = {}) {
    if (!FILM) FILM = canv(FW, FH);
    const [c, f] = FILM; f.setTransform(1, 0, 0, 1, 0, 0);
    const br = o.bright || 0;
    const g = f.createLinearGradient(0, 0, 0, FH); g.addColorStop(0, mix('#14204A', '#2A4A8A', br)); g.addColorStop(1, mix('#5A3A6A', '#8A5A8A', br));
    f.fillStyle = g; f.fillRect(0, 0, FW, FH);
    bloom(f, 640, 110, 120, '#FFF1D0', 0.5 + 0.3 * br); f.fillStyle = '#FFF4DC'; f.beginPath(); f.arc(640, 110, 34, 0, 7); f.fill();
    const sr = mulberry(3); f.fillStyle = '#FFFFFF'; for (let i = 0; i < 30; i++) { f.globalAlpha = 0.5 * sr(); f.fillRect(sr() * FW, sr() * 200, 2, 2); } f.globalAlpha = 1;
    f.fillStyle = '#2A2350'; f.beginPath(); f.moveTo(0, FH); for (let x = 0; x <= FW; x += 20) f.lineTo(x, 270 - 50 * Math.sin(x * 0.009 + 1)); f.lineTo(FW, FH); f.fill();
    f.fillStyle = '#16142E'; f.beginPath(); f.moveTo(0, FH); for (let x = 0; x <= FW; x += 20) f.lineTo(x, 345 - 18 * Math.sin(x * 0.012)); f.lineTo(FW, FH); f.fill();
    // tree
    f.fillStyle = '#0C0A1E'; f.fillRect(146, 250, 14, 100); f.beginPath(); f.arc(153, 240, 46, 0, 7); f.arc(125, 265, 30, 0, 7); f.arc(182, 262, 32, 0, 7); f.fill();
    // runner
    const rx = runnerX(ft), ry = 330 - 18 * Math.sin(rx * 0.012) - Math.abs(Math.sin(ft * 9)) * 22;
    ion(f, rx, ry, 24, { body: C.coral, rim: C.amber, t: ft, look: 0.8, glowA: 0.3 });
    if (o.conf > 0) { for (const p of CONF) { const y = (p.y + ft * p.v) % (FH + 40) - 20, x = p.x + Math.sin(ft * 2 + p.sp) * 20;
      f.save(); f.globalAlpha = o.conf; f.translate(x, y); f.rotate(ft * 3 + p.sp); f.fillStyle = p.c; f.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); f.restore(); }
      f.save(); f.globalAlpha = 0.35 * o.conf; f.strokeStyle = '#BFD8FF'; f.lineWidth = 2; const rr2 = mulberry(8);
      for (let i = 0; i < 60; i++) { const x = rr2() * FW, y = (rr2() * FH + ft * 600) % FH; f.beginPath(); f.moveTo(x, y); f.lineTo(x - 6, y + 26); f.stroke(); } f.restore(); }
    if (o.pix > 0) { // blocky: downsample and scale back up with no smoothing
      const k = Math.max(1, Math.round(lerp(1, 18, o.pix)));
      if (!SMALL) SMALL = canv(FW, FH);
      const [sc, s] = SMALL; s.setTransform(1, 0, 0, 1, 0, 0); s.imageSmoothingEnabled = true; s.clearRect(0, 0, FW, FH);
      s.drawImage(c, 0, 0, FW / k, FH / k); f.imageSmoothingEnabled = false; f.clearRect(0, 0, FW, FH); f.drawImage(sc, 0, 0, FW / k, FH / k, 0, 0, FW, FH); f.imageSmoothingEnabled = true;
    }
    return c;
  }
  // screen = film + optional tile grid; drawn at x,y with width w
  function screen(ctx, x, y, w, ft, o = {}) {
    const h = w * FH / FW, sc = w / FW;
    ctx.save(); ctx.shadowColor = C.cyan; ctx.shadowBlur = 40 * (o.glow ?? 1); rr(ctx, x - 14 * sc - 4, y - 14 * sc - 4, w + 28 * sc + 8, h + 28 * sc + 8, 16); ctx.fillStyle = '#0A0F18'; ctx.fill(); ctx.restore();
    ctx.drawImage(film(ft, o), x, y, w, h);
    if (o.tiles > 0) {
      const tw = w / COLS, th = h / ROWS, rcol = Math.floor(runnerX(ft) / (FW / COLS)), rrow = 3;
      ctx.save(); ctx.globalAlpha = o.tiles;
      for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) {
        const chg = (Math.abs(i - rcol) <= 1 && Math.abs(j - rrow) <= 1) || (o.allChg > 0 && ((i * 7 + j * 3) % 10) / 10 < o.allChg);
        const tx = x + i * tw, ty = y + j * th;
        if (!chg) { ctx.fillStyle = `rgba(20,28,42,${0.6 * (o.dim ?? 1)})`; ctx.fillRect(tx, ty, tw, th);
          ctx.strokeStyle = 'rgba(150,170,200,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2); }
        else { const col = o.allChg > 0.3 ? C.coral : C.cyan; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.strokeRect(tx + 3, ty + 3, tw - 6, th - 6); ctx.restore(); }
      }
      ctx.restore();
    }
    return h;
  }

  // ---------- living room ----------
  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 520, s.cy || 940);
    const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0F1B2D'); g.addColorStop(1, '#16263B'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1170, W + 1600, 1600);
    // lamp
    ctx.fillStyle = '#1C2A3E'; ctx.fillRect(-10, 760, 10, 340); ctx.beginPath(); ctx.moveTo(-60, 760); ctx.lineTo(50, 760); ctx.lineTo(25, 690); ctx.lineTo(-35, 690); ctx.fill();
    bloom(ctx, -5, 760, 380, C.amber, 0.35);
    const sx = 140, sy = 385, sw = 760;
    const sh = screen(ctx, sx, sy, sw, t, s);
    bloom(ctx, 520, sy + sh / 2, 700, s.allChg > 0.3 ? C.coral : C.cyan, 0.12);
    // connection meter
    if (s.meter > 0) { txt(ctx, 'CONNECTION', 560, 850, 30, '#AFC0D6', 'left', s.meter); meter(ctx, 560, 880, 340, s.level, s.level < 0.45 ? C.coral : C.cyan, s.meter); }
    // sofa
    rr(ctx, 60, 930, 560, 150, 40); ctx.fillStyle = '#25344A'; ctx.fill();
    figure(ctx, 300, 1168, { pose: 'sit', face: 1, s: 1, body: C.violet, rim: C.cyan, rimSide: 1, t, look: 0.5, mood: s.mood || 'flat', holdPhone: false, armR: [40, 60] });
    rr(ctx, 40, 1056, 600, 120, 36); ctx.fillStyle = '#2E405A'; ctx.fill();
    rr(ctx, 20, 996, 70, 180, 30); ctx.fill(); rr(ctx, 590, 996, 70, 180, 30); ctx.fill();
    ctx.restore();
  }

  // ---------- data studio ----------
  function studio(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 940);
    const g = ctx.createRadialGradient(540, 760, 60, 540, 760, 1100); g.addColorStop(0, '#1A2A44'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.08); ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 90) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * 0.4, 1000); ctx.lineTo(x, 1500); ctx.stroke(); }
    for (let k = 0; k < 7; k++) { const y = 1000 + k * k * 12; ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); } ctx.restore();

    // phase 1: raw stack + press
    if (s.p1 > 0) { ctx.save(); ctx.globalAlpha = s.p1;
      const n = Math.floor(34 * s.stack), sq = ease(s.squeeze), cx = 540, base = 960;
      const gap = lerp(15, 0.4, sq), cw = lerp(300, 70, sq), ch = lerp(170, 50, sq);
      for (let i = 0; i < n; i++) { const y = base - i * gap; ctx.save(); ctx.translate(cx, y); ctx.transform(1, 0, -0.5, 0.5, 0, 0);
        rr(ctx, -cw / 2, -ch / 2, cw, ch, 6); ctx.fillStyle = i === n - 1 ? '#3A5A8A' : mix('#22344E', '#2E4668', i / 34); ctx.fill();
        ctx.strokeStyle = hexA(sq > 0.9 ? C.cyan : '#8FB0D8', 0.6); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
      if (n > 0 && sq < 0.5) { const top = base - (n - 1) * gap; ctx.save(); ctx.globalAlpha *= 1 - sq * 2; ctx.translate(cx, top); ctx.transform(1, 0, -0.5, 0.5, 0, 0);
        ctx.drawImage(film(t), -cw / 2 + 8, -ch / 2 + 8, cw - 16, ch - 16); ctx.restore(); }
      if (sq > 0.85) bloom(ctx, cx, base - 10, 200, C.cyan, 0.5 * seg(sq, 0.85, 1));
      // press plates
      if (s.press > 0) { const topY = lerp(base - 34 * 15 - 160, base - 60, sq) - (1 - s.press) * 300;
        ctx.save(); ctx.globalAlpha *= s.press; ctx.fillStyle = '#5A6A82'; rr(ctx, cx - 280, topY - 70, 560, 60, 12); ctx.fill(); ctx.fillRect(cx - 20, topY - 600, 40, 540);
        ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; rr(ctx, cx - 280, topY - 70, 560, 60, 12); ctx.stroke(); ctx.restore(); }
      txt(ctx, '1 SECOND, RAW', cx, 1060, 34, '#AFC0D6', 'center', s.lab1 * (1 - sq));
      ctx.restore(); }

    // phase 2: server -> pipe -> screen
    if (s.p2 > 0) { ctx.save(); ctx.globalAlpha = s.p2;
      // server rack
      rr(ctx, 70, 470, 200, 380, 18); ctx.fillStyle = '#1C2A3E'; ctx.fill();
      for (let k = 0; k < 6; k++) { rr(ctx, 90, 495 + k * 58, 160, 40, 8); ctx.fillStyle = '#0E1726'; ctx.fill();
        const on = (t * 3 + k * 0.37) % 1 < 0.5; ctx.fillStyle = on ? C.cyan : '#2A3A50'; ctx.beginPath(); ctx.arc(225, 515 + k * 58, 6, 0, 7); ctx.fill(); }
      bloom(ctx, 170, 660, 260, C.cyan, 0.15);
      txt(ctx, 'SERVER', 170, 900, 30, '#AFC0D6');
      // pipe
      ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(270, 660); ctx.lineTo(600, 660); ctx.stroke();
      ctx.strokeStyle = hexA(C.cyan, 0.25); ctx.lineWidth = 6; ctx.stroke();
      // destination screen (small)
      screen(ctx, 610, 560, 320, t, { glow: 0.6 });
      txt(ctx, 'YOUR SCREEN', 770, 900, 30, '#AFC0D6');
      // key frame card travels
      const kf = s.kf; if (kf > 0 && kf < 1) { const x = lerp(170, 770, ease(kf)), y = 660 - Math.sin(kf * Math.PI) * 220, w = 260;
        ctx.save(); ctx.shadowColor = C.amber; ctx.shadowBlur = 40; rr(ctx, x - w / 2 - 8, y - 82, w + 16, 162, 14); ctx.fillStyle = C.amber; ctx.fill(); ctx.restore();
        ctx.drawImage(film(t), x - w / 2, y - 73, w, 146); txt(ctx, 'FULL PICTURE', x, y - 115, 30, C.amber); }
      // note cards
      const note = (p, label, col) => { if (p <= 0 || p >= 1) return; const x = lerp(250, 640, p), y = 660 - Math.sin(p * Math.PI) * 120;
        ctx.save(); ctx.font = `700 30px ${FONT}`; const w = ctx.measureText(label).width + 36; ctx.shadowColor = col; ctx.shadowBlur = 20; rr(ctx, x - w / 2, y - 28, w, 56, 14); ctx.fillStyle = C.badge; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
        txt(ctx, label, x, y + 2, 30, C.white); };
      note(s.n1, '\u2190 MOVED', C.cyan); note(s.n2, '+ BRIGHTER', C.amber);
      if (s.stream > 0) for (let k = 0; k < 6; k++) { const p = (t * 0.7 + k / 6) % 1; ctx.save(); ctx.globalAlpha = s.p2 * s.stream; bloom(ctx, lerp(280, 600, p), 660, 30, C.cyan, 0.8); ctx.fillStyle = C.white; ctx.fillRect(lerp(280, 600, p) - 8, 652, 16, 16); ctx.restore(); }
      ctx.restore(); }

    // phase 3: last frame + notes = new frame
    if (s.p3 > 0) { ctx.save(); ctx.globalAlpha = s.p3;
      const y = 600, w = 240, h = w * FH / FW, a1 = seg(s.eq, 0, 0.3), a2 = seg(s.eq, 0.3, 0.6), a3 = seg(s.eq, 0.6, 1);
      ctx.save(); ctx.globalAlpha *= a1; ctx.drawImage(film(t - 0.5), 60, y, w, h); ctx.strokeStyle = '#8FB0D8'; ctx.lineWidth = 4; ctx.strokeRect(60, y, w, h); ctx.restore();
      txt(ctx, 'LAST FRAME', 180, y + h + 50, 28, '#AFC0D6', 'center', a1);
      txt(ctx, '+', 330, y + h / 2, 70, C.white, 'center', a2);
      ctx.save(); ctx.globalAlpha *= a2; rr(ctx, 380, y, 200, h, 16); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
      txt(ctx, '\u2190 MOVED', 480, y + h / 2 - 22, 26, C.white, 'center', a2); txt(ctx, '+ BRIGHTER', 480, y + h / 2 + 22, 26, C.amber, 'center', a2);
      txt(ctx, 'NOTES', 480, y + h + 50, 28, '#AFC0D6', 'center', a2);
      txt(ctx, '=', 625, y + h / 2, 70, C.white, 'center', a3);
      ctx.save(); ctx.globalAlpha *= a3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40 * a3; ctx.drawImage(film(t), 670, y, w * 1.1, h * 1.1); ctx.restore();
      txt(ctx, 'NEW FRAME', 670 + w * 0.55, y + h * 1.1 + 50, 28, C.cyan, 'center', a3);
      // a little phone figure doing the work
      figure(ctx, 540, 1180, { s: 0.75, body: C.teal, rim: C.cyan, t, look: 0.4, mood: a3 > 0.5 ? 'smile' : 'flat', armR: [-40, -60] });
      ctx.restore(); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const win = (a, b) => seg(t, L(a) - 0.4, L(a)) * (b < TL.lines.length ? 1 - seg(t, L(b) - 0.4, L(b)) : 1);
    const aD = win(1, 3) + win(4, 6) + win(7, 8);
    if (aD < 1) {
      const lvl = 0.85 - 0.6 * ease(seg(t, E('dips') - 0.2, E('dips') + 0.6)) + 0.03 * Math.sin(t * 7);
      room(ctx, t, { z: t < L(3) ? lerp(1.0, 1.05, ease(seg(t, 0, L(1)))) : t < L(6) ? lerp(1.03, 1.07, ease(seg(t, L(3) - 0.4, L(4)))) : t < L(8) ? lerp(1.06, 1.0, ease(seg(t, L(6) - 0.4, L(7)))) : lerp(1.0, 1.06, ease(seg(t, L(8) - 0.4, TL.duration))),
        cy: 940,
        tiles: t < L(3) ? seg(t, E('never') - 0.2, E('never') + 0.2) : t < L(8) ? (t < L(6) ? seg(t, E('same') - 0.3, E('same')) : seg(t, E('wall') - 0.3, E('wall'))) : seg(t, E('fast') - 0.2, E('fast') + 0.2) * (1 - seg(t, E('dips') - 0.3, E('dips'))),
        dim: t > L(6) && t < L(7) ? 1 + 0.3 * seg(t, E('barely'), E('nothing')) : 1,
        allChg: seg(t, E('confetti') - 0.2, E('confetti') + 0.8), conf: seg(t, E('confetti') - 0.4, E('confetti')) * (1 - seg(t, E('dips') - 0.3, E('dips') + 0.5)),
        pix: seg(t, E('dips'), E('blocky') + 0.1), meter: seg(t, L(9) - 0.3, L(9)), level: lvl,
        mood: t > E('dips') + 0.3 ? 'worry' : t > E('never') ? 'o' : 'flat' });
    }
    layerN(ctx, aD, c => studio(c, t, {
      z: lerp(1.06, 1.0, ease(seg(t % 100, L(1) - 0.4, L(2)))),
      p1: t < L(3) ? 1 : 0, stack: seg(t, L(1) - 0.3, E('hundred')), lab1: seg(t, E('raw') - 0.3, E('raw')), press: seg(t, E('squeezes') - 0.6, E('squeezes') - 0.1), squeeze: seg(t, E('squeezes') - 0.1, E('under')),
      p2: t > L(3) && t < L(7) ? 1 : 0, kf: seg(t, E('full') - 0.3, E('key') + 0.9), n1: seg(t, E('moved') - 0.4, E('moved') + 1.6), n2: seg(t, E('brighter') - 0.5, E('brighter') + 1.0), stream: seg(t, E('notes') - 0.2, E('notes')),
      p3: t > L(6) ? 1 : 0, eq: seg(t, L(7) - 0.1, E('plus') + 0.6) }), 0);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'NEVER SENT', C.coral, off(1, on('never')), 54);
    badge(ctx, 540, 1460, '200 MB', C.coral, off(2, on('hundred')), 60);
    badge(ctx, 540, 1460, 'UNDER 1 MB', C.cyan, off(3, on('under')), 58);
    badge(ctx, 540, 1460, 'SAME AS THE LAST FRAME', C.cyan, off(4, on('same')), 42);
    badge(ctx, 540, 1460, 'KEY FRAME', C.amber, on('key') * till('notes'), 54);
    badge(ctx, 540, 1460, 'JUST NOTES', C.cyan, off(6, on('notes')), 54);
    badge(ctx, 540, 1460, 'BARELY CHANGE', C.cyan, on('barely') * till('nothing'), 50);
    badge(ctx, 540, 1460, 'COSTS ALMOST NOTHING', C.cyan, off(7, on('nothing')), 44);
    badge(ctx, 540, 1460, 'LAST FRAME + NOTES', C.cyan, off(8, on('plus')), 46);
    badge(ctx, 540, 1460, 'HARD TO SQUEEZE', C.coral, off(9, on('hard')), 48);
    badge(ctx, 540, 1460, 'BLOCKY', C.coral, on('blocky') * till('tighter'), 56);
    badge(ctx, 540, 1460, 'TIGHTER SQUEEZE', C.amber, on('tighter', 0.3), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
