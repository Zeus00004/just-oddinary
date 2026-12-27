// Scene module: "How an LED makes light" — sets: a dark bedroom with a tiny LED night-light (push-in)
// → inside the chip: two layers form a step; electrons (spare) on the high side, gaps on the low side; switch on,
// electrons rush across the border and drop into gaps, each drop a flash of light → split: big step = blue, small step = red
// → a white LED: blue chip under a yellow coating → back in the bedroom: a hot old bulb vs the cool LED.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['No filament, no flame', 'A tiny chip', 'Electrons and gaps', 'Switch it on', 'Down a step', 'A flash of light', 'Step sets the colour', 'Making white', 'Cool light'];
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
  const BLUE = '#4A7DFF', RED = '#FF4A4A', YEL = '#FFD84A', LEDW = '#EAF4FF';

  // a photon: a short glowing wavy streak travelling up from (x,y)
  function photon(ctx, x, y, p, col, len = 260, amp = 14) {
    if (p <= 0 || p >= 1) return;
    const y0 = y - p * len * 1.6;
    ctx.save(); ctx.globalAlpha = 1 - p * p; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18;
    ctx.beginPath();
    for (let k = 0; k <= 24; k++) { const yy = y0 + k * 5, xx = x + Math.sin(k * 0.9 + p * 20) * amp; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke(); ctx.restore();
    bloom(ctx, x, y0, 60, col, 0.6 * (1 - p));
  }

  // ---------- bedroom ----------
  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 900);
    ctx.fillStyle = '#0F1B2D'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const wg = ctx.createLinearGradient(0, 300, 0, 1100); wg.addColorStop(0, '#16263B'); wg.addColorStop(1, '#122036'); ctx.fillStyle = wg; ctx.fillRect(-800, 300, W + 1600, 800);
    // window with moonlight
    rr(ctx, 120, 400, 260, 340, 12); ctx.fillStyle = '#1C3350'; ctx.fill(); bloom(ctx, 250, 570, 260, C.cyan, 0.1);
    ctx.strokeStyle = '#0A1220'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(250, 400); ctx.lineTo(250, 740); ctx.moveTo(120, 570); ctx.lineTo(380, 570); ctx.stroke();
    // floor
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1100, W + 1600, 900);
    // bed
    rr(ctx, -200, 900, 640, 120, 30); ctx.fillStyle = '#2A3A50'; ctx.fill(); rr(ctx, -200, 980, 640, 130, 16); ctx.fillStyle = '#1E2C40'; ctx.fill();
    // nightstand
    rr(ctx, 560, 880, 300, 230, 14); ctx.fillStyle = '#26354A'; ctx.fill(); ctx.fillStyle = '#1B2738'; ctx.fillRect(580, 960, 260, 8);
    const lx = s.ledX || 710, ly = 870;
    // LED night-light: small base + dome
    const on = s.ledOn ?? 1;
    rr(ctx, lx - 50, ly - 26, 100, 26, 8); ctx.fillStyle = '#AEB8C6'; ctx.fill();
    bloom(ctx, lx, ly - 50, 520, LEDW, 0.32 * on); bloom(ctx, lx, ly - 50, 120, '#FFFFFF', 0.7 * on);
    ctx.fillStyle = mix('#5A6678', LEDW, on); ctx.beginPath(); ctx.arc(lx, ly - 26, 44, Math.PI, 0); ctx.fill();
    // old bulb hanging (final line)
    if (s.bulb > 0) {
      ctx.save(); ctx.globalAlpha = s.bulb; const bx = 360, by = 560;
      ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx, by - 80); ctx.stroke();
      ctx.fillStyle = '#7F8A9B'; ctx.fillRect(bx - 24, by - 86, 48, 40);
      bloom(ctx, bx, by, 360, C.amber, 0.55); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(bx, by, 62, 0, 7); ctx.fill();
      ctx.strokeStyle = '#FF9A3A'; ctx.lineWidth = 5; ctx.shadowColor = '#FF9A3A'; ctx.shadowBlur = 14; ctx.beginPath();
      for (let k = 0; k <= 8; k++) { const xx = bx - 28 + k * 7, yy = by + (k % 2 ? -12 : 8); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.shadowBlur = 0;
      // heat waves rising
      for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1; ctx.globalAlpha = s.bulb * (1 - ph) * 0.8; ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.beginPath();
        for (let j = 0; j <= 20; j++) { const yy = by - 90 - ph * 260 - j * 6, xx = bx - 120 + k * 80 + Math.sin(j * 0.6 + t * 3) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
      ctx.restore();
    }
    const fig = figure(ctx, 300, 1020, { s: 0.95, pose: 'sit', face: 1, body: C.violet, rim: LEDW, rimSide: 1, t, look: s.look ?? 0.6, mood: s.mood || 'flat',
      armL: [110, 95], armR: s.point ? [-25, -30] : [60, 100] });
    ctx.restore();
    return fig;
  }

  // ---------- inside the chip: the step ----------
  const XB = 540, YH = 700, YL = 930; // border x, high-side top, low-side top
  const HOLES = [640, 720, 800, 880, 960].map(x => x - 20);
  function elecState(k, t, t0) {
    const xs = k < 6 ? 470 - k * 64 : 90;
    const m = t0 + k * 0.42;
    if (k >= 6 && t < m - 0.6) return null;
    const hx = HOLES[k % 5];
    const d1 = (XB - xs) / 520, f0 = m + d1, f1 = f0 + 0.4;
    if (t < m) return { x: k >= 6 ? lerp(-40, xs, seg(t, m - 0.6, m)) : xs, y: YH - 26, a: 1 };
    if (t < f0) return { x: lerp(xs, XB, (t - m) / d1), y: YH - 26, a: 1 };
    if (t < f1) { const q = (t - f0) / 0.4; return { x: lerp(XB, hx, q), y: lerp(YH - 26, YL - 10, q * q) - Math.sin(q * Math.PI) * 30, a: 1 }; }
    return { x: hx, y: YL - 10, a: 1 - seg(t, f1, f1 + 0.3), landed: t - f1 };
  }
  function chip(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 1000);
    const g = ctx.createRadialGradient(540, 820, 60, 540, 820, 1100); g.addColorStop(0, '#1A2C44'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const glow = s.glow || 0;
    bloom(ctx, 760, 850, 700, LEDW, 0.12 * glow);
    // the two layers
    const lg = ctx.createLinearGradient(0, YH, 0, 1160); lg.addColorStop(0, '#2E5A7A'); lg.addColorStop(1, '#16283E');
    rr(ctx, 80, YH, XB - 80, 1160 - YH, 18); ctx.fillStyle = lg; ctx.fill();
    const rg = ctx.createLinearGradient(0, YL, 0, 1160); rg.addColorStop(0, '#7A3E3A'); rg.addColorStop(1, '#2E1A22');
    rr(ctx, XB, YL, 1000 - XB, 1160 - YL, 18); ctx.fillStyle = rg; ctx.fill();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(80, YH); ctx.lineTo(XB, YH); ctx.stroke();
    ctx.strokeStyle = C.coral; ctx.shadowColor = C.coral; ctx.beginPath(); ctx.moveTo(XB, YL); ctx.lineTo(1000, YL); ctx.stroke(); ctx.restore();
    // border line
    ctx.save(); ctx.globalAlpha = s.border; ctx.setLineDash([16, 12]); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(XB, 560); ctx.lineTo(XB, 1170); ctx.stroke(); ctx.restore();
    txt(ctx, 'LAYER 1', 310, 1100, 34, '#9FC4E8', 'center', s.lab1); txt(ctx, 'LAYER 2', 770, 1100, 34, '#E8A89C', 'center', s.lab1);
    // step bracket
    if (s.step > 0) { ctx.save(); ctx.globalAlpha = s.step; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      const h = (YL - YH) * out(s.step); ctx.beginPath(); ctx.moveTo(470, YH + 20); ctx.lineTo(500, YH + 20); ctx.lineTo(500, YH + 20 + h); ctx.lineTo(470, YH + 20 + h); ctx.stroke(); ctx.restore();
      txt(ctx, 'STEP', 400, (YH + YL) / 2 + 30, 34, C.amber, 'center', s.step); }
    // holes (gaps)
    const run = s.run ?? -1;
    HOLES.forEach((hx, j) => {
      let fill = 0;
      if (run > 0) for (let k = j; k < 60; k += 5) { const e = elecState(k, t, s.t0); if (!e) break; if (e.landed !== undefined) fill = Math.max(fill, 1 - seg(e.landed, 0.5, 1.1)); }
      const a = s.gaps * (1 - fill);
      if (a <= 0) return;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#0A0F18'; ctx.beginPath(); ctx.arc(hx, YL - 10, 22, 0, 7); ctx.fill();
      ctx.setLineDash([7, 6]); ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hx, YL - 10, 24, 0, 7); ctx.stroke(); ctx.restore();
    });
    // electrons
    for (let k = 0; k < 60; k++) {
      const e = run > 0 ? elecState(k, t, s.t0) : (k < 6 ? { x: 470 - k * 64, y: YH - 26, a: 1 } : null);
      if (!e) { if (k >= 6) break; continue; }
      if (e.landed !== undefined) {
        const big = s.flashBig || 0;
        if (e.landed < 0.25) bloom(ctx, e.x, e.y, 120 + 120 * big, LEDW, 0.9 * (1 - e.landed / 0.25));
        photon(ctx, e.x, e.y - 20, e.landed / 1.1, mix(LEDW, C.cyan, 0.3), 240, 10 + 6 * big);
      }
      if (e.a > 0) { ctx.save(); ctx.globalAlpha = s.elec * e.a; ion(ctx, e.x, e.y + Math.sin(t * 4 + k) * (run > 0 ? 0 : 4), 22, { body: C.teal, rim: C.cyan, t, glowA: 0.25, look: 0.6 }); ctx.restore(); }
    }
    txt(ctx, 'SPARE ELECTRONS', 310, 600, 36, C.cyan, 'center', s.labE);
    txt(ctx, 'GAPS', 780, 840, 40, C.coral, 'center', s.labG);
    ctx.restore();
  }

  // ---------- big step vs small step ----------
  function colours(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 1000);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#1E2C40'; ctx.fillRect(536, 420, 8, 760);
    const panel = (cx, top, bot, col, a, lab) => {
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = '#2A4A66'; rr(ctx, cx - 200, top, 170, 1120 - top, 12); ctx.fill();
      ctx.fillStyle = '#5A3036'; rr(ctx, cx - 30, bot, 230, 1120 - bot, 12); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(cx - 60, top); ctx.lineTo(cx - 60, bot); ctx.stroke(); ctx.shadowBlur = 0;
      // looping electron drop
      const ph = (t * 0.7 + (cx > 540 ? 0.5 : 0)) % 1;
      const x = ph < 0.45 ? lerp(cx - 170, cx - 30, ph / 0.45) : ph < 0.65 ? lerp(cx - 30, cx + 60, seg(ph, 0.45, 0.65)) : cx + 60;
      const y = ph < 0.45 ? top - 24 : ph < 0.65 ? lerp(top - 24, bot - 24, Math.pow(seg(ph, 0.45, 0.65), 2)) : bot - 24;
      if (ph < 0.85) ion(ctx, x, y, 22, { body: C.teal, rim: C.cyan, t, glowA: 0.2 });
      if (ph >= 0.65) { const q = seg(ph, 0.65, 1); bloom(ctx, cx + 60, bot - 24, 260, col, 0.8 * (1 - q)); photon(ctx, cx + 60, bot - 50, q, col, 220, 16); }
      bloom(ctx, cx, 600, 420, col, 0.22);
      txt(ctx, lab, cx, 1170, 40, col);
      ctx.restore();
    };
    panel(290, 640, 980, BLUE, s.blue, 'BIG STEP');
    panel(790, 760, 900, RED, s.red, 'SMALL STEP');
    ctx.restore();
  }

  // ---------- white LED ----------
  function white(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 1000);
    const g = ctx.createRadialGradient(540, 760, 50, 540, 760, 1000); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const cx = 540, cy = 1000;
    // legs + base
    ctx.fillStyle = '#7F8A9B'; ctx.fillRect(470, 1020, 18, 160); ctx.fillRect(592, 1020, 18, 120);
    rr(ctx, 380, 980, 320, 50, 10); ctx.fillStyle = '#AEB8C6'; ctx.fill();
    // blue chip
    rr(ctx, 500, 940, 80, 40, 6); ctx.fillStyle = BLUE; ctx.fill(); bloom(ctx, cx, 950, 200, BLUE, 0.9);
    // blue rays
    const r = mulberry(5);
    for (let i = 0; i < 12; i++) { const an = -Math.PI / 2 + (r() - 0.5) * 2.2, ph = (t * 0.8 + r()) % 1, d = 40 + ph * 240;
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.9; ctx.strokeStyle = BLUE; ctx.lineWidth = 6; ctx.shadowColor = BLUE; ctx.shadowBlur = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * (d - 30), 950 + Math.sin(an) * (d - 30)); ctx.lineTo(cx + Math.cos(an) * d, 950 + Math.sin(an) * d); ctx.stroke(); ctx.restore(); }
    // yellow coating dome
    const ca = s.coat;
    if (ca > 0) { ctx.save(); ctx.globalAlpha = ca; ctx.strokeStyle = YEL; ctx.lineWidth = 34; ctx.shadowColor = YEL; ctx.shadowBlur = 30;
      ctx.beginPath(); ctx.arc(cx, 980, 300, Math.PI, 0); ctx.stroke(); ctx.restore();
      txt(ctx, 'YELLOW COATING', cx, 620, 38, YEL, 'center', ca); }
    // white glow outside
    if (s.wh > 0) { bloom(ctx, cx, 760, 760, LEDW, 0.45 * s.wh);
      for (let i = 0; i < 16; i++) { const an = Math.PI + (i + 0.5) / 16 * Math.PI, ph = (t * 0.6 + i * 0.37) % 1, d = 340 + ph * 220;
        ctx.save(); ctx.globalAlpha = s.wh * (1 - ph); ctx.strokeStyle = LEDW; ctx.lineWidth = 7; ctx.shadowColor = LEDW; ctx.shadowBlur = 16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * (d - 50), 980 + Math.sin(an) * (d - 50)); ctx.lineTo(cx + Math.cos(an) * d, 980 + Math.sin(an) * d); ctx.stroke(); ctx.restore(); } }
    txt(ctx, 'BLUE CHIP', 790, 960, 36, '#8FB0FF', 'left');
    ctx.restore();
  }

  function draw(ctx, t) {
    const aC = seg(t, L(1) - 0.4, L(1) + 0.1), aK = seg(t, L(6) - 0.4, L(6) + 0.1), aW = seg(t, L(7) - 0.4, L(7) + 0.1), aR = seg(t, L(8) - 0.4, L(8) + 0.1);
    if (aC < 1) room(ctx, t, { z: lerp(1.0, 1.3, ease(seg(t, 0.2, L(1)))), cx: lerp(540, 600, ease(seg(t, 0.2, L(1)))), cy: lerp(900, 820, ease(seg(t, 0.2, L(1)))),
      mood: t > E('light0') - 0.2 ? 'o' : 'flat', look: 0.7, point: t > E('flame') - 0.3 });
    layerN(ctx, aC * (1 - aK), c => chip(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(1) - 0.4, L(2)))) + 0.04 * seg(t, L(4), L(6)),
      lab1: seg(t, E('layers') - 0.3, E('layers')) * (1 - seg(t, L(2) - 0.2, L(2))), border: seg(t, E('border') - 0.3, E('border')),
      elec: seg(t, E('spare') - 0.4, E('spare')), labE: seg(t, E('spare') - 0.3, E('spare')) * (1 - seg(t, E('rush'), E('rush') + 0.4)),
      gaps: seg(t, E('gaps') - 0.4, E('gaps')), labG: seg(t, E('gaps') - 0.3, E('gaps')) * (1 - seg(t, E('rush'), E('rush') + 0.4)),
      run: t > E('rush') - 0.2 ? 1 : -1, t0: E('rush') - 0.2, step: seg(t, E('step') - 0.4, E('step')) * (1 - seg(t, L(5) + 0.5, L(5) + 1)),
      glow: seg(t, E('switch'), E('rush') + 1), flashBig: seg(t, E('flash') - 0.3, E('flash')) }), 0);
    layerN(ctx, aK * (1 - aW), c => colours(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(6) - 0.4, L(6) + 1.5))), blue: seg(t, E('big') - 0.4, E('big')), red: seg(t, E('small') - 0.4, E('small')) }), 1);
    layerN(ctx, aW * (1 - aR), c => white(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(7) - 0.4, L(8)))), coat: seg(t, E('yellow') - 0.4, E('yellow')), wh: seg(t, E('coating') - 0.2, E('coating') + 0.4) }), 2);
    layerN(ctx, aR, c => room(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(8) - 0.4, L(8) + 1.5))), cx: 540, cy: 860, bulb: seg(t, E('wire') - 0.4, E('wire')), mood: t > E('less') ? 'smile' : 'o', look: 0.5 }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'NO FILAMENT', C.amber, on('filament') * till('flame'), 50);
    badge(ctx, 540, 1460, 'NO FLAME', C.coral, off(1, on('flame')), 52);
    badge(ctx, 540, 1460, 'TWO LAYERS', C.cyan, off(2, on('layers')), 50);
    badge(ctx, 540, 1460, 'SPARE ELECTRONS', C.cyan, on('spare') * till('gaps'), 46);
    badge(ctx, 540, 1460, 'GAPS', C.coral, off(3, on('gaps')), 54);
    badge(ctx, 540, 1460, 'ACROSS THE BORDER', C.amber, off(4, on('rush')), 44);
    badge(ctx, 540, 1460, 'DOWN A STEP', C.amber, off(5, on('drops')), 50);
    badge(ctx, 540, 1460, 'DROP = LIGHT', C.cyan, off(6, on('flash')), 50);
    badge(ctx, 540, 1460, 'BIG STEP: BLUE', BLUE, on('blue') * till('small'), 48);
    badge(ctx, 540, 1460, 'SMALL STEP: RED', RED, off(7, on('red')), 48);
    badge(ctx, 540, 1460, 'BLUE + YELLOW = WHITE', YEL, off(8, on('coating')), 42);
    badge(ctx, 540, 1460, 'NO HOT WIRE', C.coral, on('wire') * till('less'), 48);
    badge(ctx, 540, 1460, 'FAR LESS HEAT', C.cyan, on('less'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
