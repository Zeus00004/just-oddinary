// Scene module: "Why fireworks burn in different colours" — sets: New Year's Eve harbour, bursts over the water
// → a cut-away shell packed with "stars" (fuel + metal salts) that bursts white-hot → an energy ladder: heat kicks an
// electron up a step, it falls back and gives off one colour; three metals with different step sizes → four burners:
// strontium red, sodium yellow, barium green, copper blue, then red + blue = purple → blue is fragile: too hot and the
// copper compound splits, the flame washes out white → old gold fireworks of charcoal and iron sparks → a chemist's bench
// in the 1800s → the harbour finale in full colour.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Colour = metal', 'Inside a shell', 'The burst', 'Heat kicks electrons', 'Falling back down', 'One exact colour', 'Every metal differs', 'Four metals', 'Mixing colours', 'Blue is hardest', 'Orange and gold', 'Colours arrive', 'Glowing metals'];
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
  const RED = '#FF4A4A', YEL = '#FFD84A', GRN = '#5BE38A', BLU = '#4A7DFF', PUR = '#B46CFF', GOLD = '#F2B25C', HOTW = '#FFF6E0';

  function burst(ctx, x, y, p, col, R = 200, n = 24) {
    if (p <= 0 || p >= 1) return;
    const r = R * out(p), a = 1 - p * p;
    bloom(ctx, x, y, R * 1.7, col, 0.4 * a);
    ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineCap = 'round';
    for (let k = 0; k < n; k++) { const an = k / n * 6.283 + 0.1, d = r * (0.88 + 0.12 * Math.sin(k * 3.1)), sag = p * p * 70;
      const ex = x + Math.cos(an) * d, ey = y + Math.sin(an) * d + sag;
      ctx.globalAlpha = a * 0.5; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * d * 0.6, y + Math.sin(an) * d * 0.6 + sag * 0.5); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(ex, ey, 7 * (1 - p * 0.5), 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // rocket rising then bursting; cycle length T, offset o
  function show(ctx, t, list, a = 1, refl = 0) {
    for (const f of list) {
      const T = f.T || 2.6, ph = ((t + f.o) % T) / T;
      const rise = 0.28;
      if (ph < rise) { const q = ph / rise, y = lerp(1000, f.y, out(q)); ctx.save(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = hexA(GOLD, 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(f.x, y); ctx.lineTo(f.x, y + 80); ctx.stroke(); ctx.restore(); bloom(ctx, f.x, y, 30, GOLD, 0.8 * a); }
      else { ctx.save(); ctx.globalAlpha = a; burst(ctx, f.x, f.y, (ph - rise) / (1 - rise), f.c, f.R || 190); ctx.restore();
        if (refl > 0) { const q = (ph - rise) / (1 - rise); ctx.save(); ctx.globalAlpha = refl * a * (1 - q) * 0.5; ctx.fillStyle = f.c; ctx.fillRect(f.x - 60, 1060, 120, 120 + 30 * Math.sin(t * 7)); ctx.restore(); } }
    }
  }

  // ---------- harbour ----------
  const STARS = (() => { const r = mulberry(3); return Array.from({ length: 70 }, () => ({ x: r() * 1600 - 260, y: r() * 900, s: 1 + r() * 2, p: r() * 6 })); })();
  const CITY = (() => { const r = mulberry(17); const b = []; let x = -300; while (x < 1400) { const w = 60 + r() * 120; b.push({ x, w, h: 80 + r() * 240 }); x += w + 6; } return b; })();
  function harbour(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 900);
    const g = ctx.createLinearGradient(0, -300, 0, 1060); g.addColorStop(0, '#070E1C'); g.addColorStop(1, '#1A2C46'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, 1860);
    for (const st of STARS) { ctx.globalAlpha = 0.4 + 0.3 * Math.sin(t * 1.4 + st.p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    show(ctx, t, s.fw, 1, 0);
    for (const b of CITY) { ctx.fillStyle = '#0D1626'; ctx.fillRect(b.x, 1060 - b.h, b.w, b.h); }
    const r = mulberry(5); for (const b of CITY) for (let k = 0; k < 4; k++) { ctx.fillStyle = hexA(C.amber, 0.25 + r() * 0.3); ctx.fillRect(b.x + 10 + r() * (b.w - 24), 1060 - b.h + 14 + r() * (b.h - 30), 10, 14); }
    // water
    const wg = ctx.createLinearGradient(0, 1060, 0, 1600); wg.addColorStop(0, '#132238'); wg.addColorStop(1, '#070C16'); ctx.fillStyle = wg; ctx.fillRect(-800, 1060, W + 1600, 1300);
    for (const f of s.fw) { const T = f.T || 2.6, ph = ((t + f.o) % T) / T; if (ph < 0.28) continue; const q = (ph - 0.28) / 0.72;
      for (let k = 0; k < 5; k++) { ctx.globalAlpha = (1 - q) * 0.4; ctx.fillStyle = f.c; ctx.fillRect(f.x - 70 + Math.sin(t * 3 + k) * 20, 1080 + k * 26, 140 - k * 18, 6); } }
    ctx.globalAlpha = 1;
    // pier
    ctx.fillStyle = '#1C2A3E'; ctx.fillRect(-800, 1180, 760, 40); ctx.fillStyle = '#0E1828'; for (let k = 0; k < 6; k++) ctx.fillRect(-60 + k * 100, 1220, 16, 200);
    figure(ctx, 220, 1180, { s: 0.95, body: C.teal, rim: s.rim || GOLD, rimSide: 1, t, look: 0.4, mood: s.mood || 'o', armR: s.point ? [-50, -60] : [70, 85], headTilt: 4 });
    ctx.restore();
  }

  // ---------- the shell ----------
  function shell(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const g = ctx.createRadialGradient(540, 760, 40, 540, 760, 1000); g.addColorStop(0, '#1A2C44'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const cx = 540, cy = 760, R = 300, b = s.burst;
    const r = mulberry(31);
    if (b <= 0) {
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = '#5A4632'; ctx.fill(); ctx.strokeStyle = '#8A6E4E'; ctx.lineWidth = 14; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R - 20, 0, 7); ctx.fillStyle = '#20180F'; ctx.fill();
      // core charge
      ctx.beginPath(); ctx.arc(cx, cy, 90, 0, 7); ctx.fillStyle = '#2E2A26'; ctx.fill(); ctx.strokeStyle = hexA(GOLD, 0.5); ctx.lineWidth = 4; ctx.stroke();
      txt(ctx, 'FUEL', cx, cy, 34, GOLD, 'center', s.labF);
      // fuse
      ctx.strokeStyle = '#B08A5A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.quadraticCurveTo(cx + 30, cy - R - 90, cx + 80, cy - R - 120); ctx.stroke();
    }
    // stars (pellets) around the core
    const N = 18;
    for (let k = 0; k < N; k++) {
      const an = k / N * 6.283, rad = 200 + (k % 2) * 40;
      const d = rad + b * 520 * (0.9 + 0.2 * Math.sin(k * 2.3));
      const x = cx + Math.cos(an) * d, y = cy + Math.sin(an) * d + b * b * 40;
      const glow = s.hot;
      if (b > 0) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - b * 0.3); ctx.strokeStyle = HOTW; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = GOLD; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * (d - 160 * b), cy + Math.sin(an) * (d - 160 * b)); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); }
      bloom(ctx, x, y, 60 + 60 * glow, glow > 0.3 ? HOTW : '#B9A27A', 0.2 + 0.6 * glow);
      ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fillStyle = mix('#6E7A6A', '#FFFFFF', glow); ctx.fill();
      if (glow < 0.5) { ctx.fillStyle = [RED, GRN, BLU, YEL][k % 4]; ctx.globalAlpha = 0.7 * s.salt; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(x - 9 + j * 9, y - 6 + (j % 2) * 10, 5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    }
    if (b > 0) bloom(ctx, cx, cy, 700 * out(b), HOTW, 0.7 * (1 - b));
    txt(ctx, 'STARS', cx + 380, cy - 300, 40, C.white, 'center', s.labS);
    if (s.labS > 0 && b <= 0) arrow(ctx, cx + 330, cy - 260, cx + 230, cy - 170, s.labS, C.white);
    txt(ctx, 'METAL SALTS', cx, cy + R + 80, 40, C.cyan, 'center', s.labM);
    ctx.restore();
  }

  // ---------- energy ladder ----------
  function photon(ctx, x, y, p, col, len = 300, amp = 16) {
    if (p <= 0 || p >= 1) return;
    const x0 = x + p * len * 1.6;
    ctx.save(); ctx.globalAlpha = 1 - p * p; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath();
    for (let k = 0; k <= 26; k++) { const xx = x0 - k * 6, yy = y + Math.sin(k * 0.9 + p * 20) * amp; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
    bloom(ctx, x0, y, 80, col, 0.7 * (1 - p));
  }
  function ladder(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const g = ctx.createRadialGradient(540, 800, 40, 540, 800, 1000); g.addColorStop(0, '#17263C'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const single = 1 - s.multi;
    if (single > 0) {
      ctx.save(); ctx.globalAlpha = single;
      const x0 = 160, x1 = 900, lo = 1000, hi = 520;
      bloom(ctx, 530, 760, 600, s.col, 0.12 * s.photon);
      // flames under
      if (s.heat > 0) for (let k = 0; k < 12; k++) { const fx = 200 + k * 62, fh = 110 + 50 * Math.sin(t * 9 + k * 1.7);
        ctx.save(); ctx.globalAlpha = single * s.heat * 0.9; const fg = ctx.createLinearGradient(0, 1090, 0, 1090 - fh); fg.addColorStop(0, C.coral); fg.addColorStop(1, hexA(GOLD, 0)); ctx.fillStyle = fg;
          ctx.beginPath(); ctx.moveTo(fx - 30, 1090); ctx.quadraticCurveTo(fx, 1090 - fh * 1.4, fx + 30, 1090); ctx.fill(); ctx.restore(); }
      txt(ctx, 'LOW STEP', (x0 + x1) / 2, lo + 40, 30, hexA(C.white, 0.7), 'center', s.stepA);
      // steps
      ctx.strokeStyle = hexA(C.white, 0.7); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, lo); ctx.lineTo(x1, lo); ctx.stroke();
      ctx.strokeStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.globalAlpha = single * s.stepA; ctx.beginPath(); ctx.moveTo(x0, hi); ctx.lineTo(x1, hi); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = single;
      txt(ctx, 'HIGHER STEP', x0, hi - 56, 40, C.cyan, 'left', s.stepA);
      // electron position
      const up = s.up, fall = s.fall;
      const ey = fall > 0 ? lerp(hi, lo, fall * fall) : lerp(lo, hi, out(up));
      const wob = up >= 1 && fall <= 0 ? Math.sin(t * 18) * 8 : 0;
      ion(ctx, 530 + wob, ey - 52, 50, { body: C.teal, rim: C.cyan, t, look: 0.5, mood: up >= 1 && fall <= 0 ? 'worry' : undefined });
      if (s.photon > 0) photon(ctx, 560, lo - 60, s.photon, s.col, 220, 22);
      ctx.restore();
    }
    if (s.multi > 0) {
      ctx.save(); ctx.globalAlpha = s.multi;
      [[200, 240, RED], [530, 360, GRN], [850, 480, BLU]].forEach(([x, h, col], k) => {
        const lo = 980, hi = lo - h;
        ctx.strokeStyle = hexA(C.white, 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 100, lo); ctx.lineTo(x + 100, lo); ctx.stroke();
        ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(x - 100, hi); ctx.lineTo(x + 100, hi); ctx.stroke(); ctx.shadowBlur = 0;
        const ph = (t * 0.6 + k * 0.33) % 1; const ey = ph < 0.4 ? lerp(lo, hi, out(ph / 0.4)) : ph < 0.55 ? hi : lerp(hi, lo, Math.pow(seg(ph, 0.55, 0.7), 2));
        ion(ctx, x, ey - 36, 32, { body: C.teal, rim: C.cyan, t, glowA: 0.2 });
        if (ph > 0.7) { const q = seg(ph, 0.7, 1); bloom(ctx, x, lo - 30, 200, col, 0.7 * (1 - q)); }
        bloom(ctx, x, hi - 60, 160, col, 0.25);
      });
      txt(ctx, 'METAL A', 200, 1030, 32, RED); txt(ctx, 'METAL B', 530, 1030, 32, GRN); txt(ctx, 'METAL C', 850, 1030, 32, BLU);
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- burners ----------
  function flame(ctx, x, y, col, a, t, k, h = 220) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    bloom(ctx, x, y - h * 0.5, h * 1.5, col, 0.45);
    const fh = h * (0.9 + 0.1 * Math.sin(t * 10 + k * 2));
    const g = ctx.createLinearGradient(0, y, 0, y - fh); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, col); g.addColorStop(1, hexA(col, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 50, y); ctx.bezierCurveTo(x - 60, y - fh * 0.5, x + Math.sin(t * 6 + k) * 20, y - fh * 0.8, x, y - fh); ctx.bezierCurveTo(x + 10, y - fh * 0.7, x + 60, y - fh * 0.5, x + 50, y); ctx.fill();
    ctx.restore();
  }
  function burners(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    ctx.fillStyle = '#080E1A'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#16233A'; ctx.fillRect(-800, 900, W + 1600, 1000); ctx.fillStyle = '#22324C'; ctx.fillRect(-800, 900, W + 1600, 12);
    const items = [[165, RED, 'STRONTIUM', s.a[0]], [415, YEL, 'SODIUM', s.a[1]], [665, GRN, 'BARIUM', s.a[2]], [915, BLU, 'COPPER', s.a[3]]];
    const m = s.mix;
    items.forEach(([x, col, lab, a], k) => {
      let xx = x;
      if (m > 0 && (k === 0 || k === 3)) xx = lerp(x, 540, ease(m));
      const dim = m > 0 && (k === 1 || k === 2) ? 1 - 0.8 * m : 1;
      ctx.save(); ctx.globalAlpha = dim;
      rr(ctx, xx - 70, 840, 140, 60, 12); ctx.fillStyle = '#3A4A60'; ctx.fill();
      if (!(m > 0.95 && (k === 0 || k === 3))) flame(ctx, xx, 840, col, a, t, k, 260);
      txt(ctx, lab, xx, 960, 32, col, 'center', a * (m > 0 && (k === 0 || k === 3) ? 1 - m : 1));
      ctx.restore();
    });
    if (s.pur > 0) { flame(ctx, 540, 840, PUR, s.pur, t, 9, 340); txt(ctx, 'PURPLE', 540, 960, 40, PUR, 'center', s.pur); }
    ctx.restore();
  }

  // ---------- fragile blue ----------
  function blue(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    ctx.fillStyle = '#080E1A'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#16233A'; ctx.fillRect(-800, 1000, W + 1600, 900);
    const col = mix(BLU, '#F4F6FF', s.wash);
    rr(ctx, 400, 940, 140, 60, 12); ctx.fillStyle = '#3A4A60'; ctx.fill();
    flame(ctx, 470, 940, col, 1, t, 3, 260 + 80 * s.heat);
    // thermometer
    const tx = 820, ty = 760;
    rr(ctx, tx - 26, ty - 260, 52, 330, 26); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = '#5A6E8C'; ctx.lineWidth = 4; ctx.stroke();
    const lv = 0.3 + 0.65 * s.heat, tc = mix(C.amber, C.coral, s.heat);
    rr(ctx, tx - 14, ty + 60 - 300 * lv, 28, 300 * lv, 14); ctx.fillStyle = tc; ctx.shadowColor = tc; ctx.shadowBlur = 16; ctx.fill(); ctx.beginPath(); ctx.arc(tx, ty + 100, 46, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    txt(ctx, 'TOO HOT', tx, ty - 310, 36, C.coral, 'center', seg(s.heat, 0.6, 1));
    // the copper compound as two linked ions, splitting
    const b = s.split, mx = 470, my = 520;
    const dx = 70 + 170 * out(b);
    ctx.save(); ctx.globalAlpha = 1 - 0.3 * b;
    if (b < 0.4) { ctx.strokeStyle = hexA(C.white, 0.8 * (1 - b / 0.4)); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(mx - dx, my); ctx.lineTo(mx + dx, my); ctx.stroke(); }
    ion(ctx, mx - dx, my - b * 40, 62, { body: '#D9894A', rim: BLU, t, look: -b, mood: b > 0.1 ? 'worry' : undefined });
    ion(ctx, mx + dx, my + b * 30, 48, { body: C.teal, rim: BLU, t, look: b, mood: b > 0.1 ? 'worry' : undefined });
    ctx.restore();
    txt(ctx, 'COPPER COMPOUND', mx, my - 130, 34, '#8FB0FF', 'center', s.labC);
    ctx.restore();
  }

  // ---------- old gold fireworks ----------
  function oldShow(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createLinearGradient(0, -200, 0, 1100); g.addColorStop(0, '#120C08'); g.addColorStop(1, '#2A1A10'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // fountains of gold sparks
    const r = mulberry(8);
    for (const fx of [270, 540, 810]) {
      bloom(ctx, fx, 900, 300, GOLD, 0.25);
      for (let k = 0; k < 70; k++) { const v = r(), p = (t * (0.6 + v * 0.4) + r()) % 1, an = -Math.PI / 2 + (r() - 0.5) * 1.0, sp = 520 + r() * 260;
        const x = fx + Math.cos(an) * sp * p, y = 960 + Math.sin(an) * sp * p + 500 * p * p;
        ctx.globalAlpha = 1 - p; ctx.fillStyle = r() < 0.5 ? GOLD : '#FFB36B'; ctx.beginPath(); ctx.arc(x, y, 3 + 3 * (1 - p), 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1; rr(ctx, fx - 30, 960, 60, 80, 8); ctx.fillStyle = '#4A3420'; ctx.fill();
    }
    ctx.fillStyle = '#1A110A'; ctx.fillRect(-800, 1040, W + 1600, 900); ctx.translate(0, -100);
    // charcoal + iron filings icons
    ctx.save(); ctx.globalAlpha = s.ch; ctx.fillStyle = '#2A2A2A'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(200 + k * 24, 1110 + (k % 2) * 14, 18, 0, 7); ctx.fill(); }
    ctx.restore(); txt(ctx, 'CHARCOAL', 260, 1170, 32, '#C9A27A', 'center', s.ch);
    ctx.save(); ctx.globalAlpha = s.fe; ctx.strokeStyle = '#A0A8B4'; ctx.lineWidth = 4; for (let k = 0; k < 14; k++) { const x = 760 + (k * 37) % 120, y = 1100 + (k * 23) % 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18, y + 6); ctx.stroke(); }
    ctx.restore(); txt(ctx, 'IRON', 820, 1170, 32, '#C9D2DE', 'center', s.fe);
    ctx.restore();
  }

  // ---------- chemist's bench ----------
  function bench(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createRadialGradient(700, 640, 40, 700, 640, 1000); g.addColorStop(0, '#2A2218'); g.addColorStop(1, '#090C14'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // candle lamp
    bloom(ctx, 860, 640, 500, C.amber, 0.45); ctx.fillStyle = '#E8DCC0'; ctx.fillRect(846, 660, 28, 120); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(860, 640, 10, 22, 0, 0, 7); ctx.fill();
    // bench
    ctx.fillStyle = '#3A2A1C'; ctx.fillRect(-800, 1000, W + 1600, 40); ctx.fillStyle = '#1E160F'; ctx.fillRect(-800, 1040, W + 1600, 900);
    // jars
    [[480, RED], [580, YEL], [680, GRN], [780, BLU]].forEach(([x, col], k) => { const a = seg(t, s.jarT + k * 0.25, s.jarT + k * 0.25 + 0.3);
      ctx.save(); ctx.globalAlpha = a; rr(ctx, x - 36, 860, 72, 140, 14); ctx.fillStyle = hexA('#A8C0D8', 0.25); ctx.fill(); ctx.strokeStyle = hexA('#DDEEFF', 0.5); ctx.lineWidth = 3; ctx.stroke();
      rr(ctx, x - 30, 920, 60, 74, 10); ctx.fillStyle = col; ctx.fill(); bloom(ctx, x, 950, 90, col, 0.35); ctx.restore(); });
    figure(ctx, 240, 1000, { s: 1, body: C.mustard, rim: C.amber, rimSide: 1, t, look: 0.7, mood: s.mood, armR: [-10, 20], armL: [100, 90] });
    ctx.restore();
  }

  const FW1 = [{ x: 300, y: 480, c: RED, o: 0.0 }, { x: 740, y: 420, c: GRN, o: 1.0 }, { x: 540, y: 640, c: BLU, o: 1.8 }];
  const FWF = [{ x: 220, y: 470, c: RED, o: 0.2, T: 2.2 }, { x: 760, y: 420, c: GRN, o: 1.1, T: 2.4 }, { x: 520, y: 620, c: BLU, o: 1.7, T: 2.0 }, { x: 860, y: 700, c: YEL, o: 0.6, T: 2.3 },
    { x: 380, y: 760, c: PUR, o: 1.4, T: 2.5 }, { x: 620, y: 400, c: '#FF9A3A', o: 0.9, T: 2.1 }];

  function draw(ctx, t) {
    const aS = seg(t, L(1) - 0.4, L(1) + 0.1), aL = seg(t, L(3) - 0.4, L(3) + 0.1), aB = seg(t, L(7) - 0.4, L(7) + 0.1), aU = seg(t, L(9) - 0.4, L(9) + 0.1),
      aO = seg(t, L(10) - 0.4, L(10) + 0.1), aC = seg(t, L(11) - 0.4, L(11) + 0.1), aF = seg(t, E('sky') - 0.5, E('sky'));
    if (aS < 1) harbour(ctx, t, { z: lerp(1.0, 1.1, ease(seg(t, 0, L(1)))), cy: 880, fw: FW1, mood: 'o', point: t > E('metal0') - 0.4 });
    layerN(ctx, aS * (1 - aL), c => shell(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(1) - 0.4, L(2)))) + 0.06 * seg(t, E('bursts'), L(3)),
      labS: seg(t, E('stars') - 0.3, E('stars')) * (1 - seg(t, E('bursts') - 0.3, E('bursts'))), labF: seg(t, E('fuel') - 0.3, E('fuel')),
      labM: seg(t, E('salts') - 0.3, E('salts')) * (1 - seg(t, E('bursts') - 0.3, E('bursts'))), salt: seg(t, E('salts') - 0.3, E('salts')),
      burst: seg(t, E('bursts') - 0.1, E('bursts') + 1.4), hot: seg(t, E('bursts'), E('white') + 0.2) }), 0);
    layerN(ctx, aL * (1 - aB), c => {
      const cyc = t > E('own') - 0.3;
      ladder(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(3) - 0.4, L(5)))), heat: seg(t, E('kicks') - 0.4, E('kicks')) * (1 - seg(t, E('fall') - 0.4, E('fall'))),
        stepA: seg(t, E('step') - 0.6, E('step')), up: seg(t, E('kicks'), E('kicks') + 0.8), fall: seg(t, E('fall') - 0.1, E('fall') + 0.4),
        photon: t < E('own') ? seg(t, E('fall') + 0.3, E('fall') + 2.0) + (t > E('flash') - 0.2 ? 0 : 0) : 0,
        col: RED, multi: seg(t, E('own') - 0.4, E('own') + 0.2) }) ;
      // repeat the photon on "flash"
      if (!cyc && t > E('flash') - 0.3) { c.save(); camera(c, 1.0, 540, 820); photon(c, 560, 940, seg(t, E('flash') - 0.3, E('flash') + 1.4), GRN, 220, 22); c.restore(); }
    }, 1);
    layerN(ctx, aB * (1 - aU), c => burners(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(7) - 0.4, L(9)))),
      a: [seg(t, E('strontium') - 0.3, E('strontium')), seg(t, E('sodium') - 0.3, E('sodium')), seg(t, E('barium') - 0.3, E('barium')), seg(t, E('copper') - 0.3, E('copper'))],
      mix: seg(t, E('mix'), E('mix') + 1.6), pur: seg(t, E('purple') - 0.5, E('purple')) }), 2);
    layerN(ctx, aU * (1 - aO), c => blue(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(9) - 0.4, L(10)))), heat: seg(t, E('hot') - 0.8, E('hot') + 0.4),
      split: seg(t, E('breaks') - 0.2, E('breaks') + 0.8), wash: seg(t, E('washes'), E('white9') + 0.4), labC: seg(t, L(9) + 1.0, L(9) + 1.4) * (1 - seg(t, E('breaks') - 0.2, E('breaks'))) }), 3);
    layerN(ctx, aO * (1 - aC), c => oldShow(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(10) - 0.4, L(11)))), ch: seg(t, E('charcoal') - 0.3, E('charcoal')), fe: seg(t, E('iron') - 0.3, E('iron')) }), 4);
    layerN(ctx, aC * (1 - aF), c => bench(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(11) - 0.4, E('sky')))), jarT: E('metals11') - 0.6, mood: t > E('metals11') ? 'smile' : 'flat' }), 5);
    layerN(ctx, aF, c => harbour(c, t, { z: lerp(1.12, 1.0, out(seg(t, E('sky') - 0.5, E('sky') + 2.5))), cy: 860, fw: FWF, mood: 'smile', rim: C.cyan, point: t > E('metal12') - 0.3 }), 6);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'EVERY COLOUR', C.amber, on('colour0') * till('metal0'), 50);
    badge(ctx, 540, 1460, 'A DIFFERENT METAL', C.cyan, off(1, on('metal0')), 46);
    badge(ctx, 540, 1460, 'STARS', C.white, on('stars') * till('salts'), 54);
    badge(ctx, 540, 1460, 'FUEL + METAL SALTS', C.cyan, off(2, on('salts')), 44);
    badge(ctx, 540, 1460, 'WHITE-HOT', GOLD, off(3, on('white')), 52);
    badge(ctx, 540, 1460, 'ELECTRONS KICKED UP', C.coral, on('electrons') * till('step'), 42);
    badge(ctx, 540, 1460, 'HIGHER ENERGY STEP', C.cyan, off(4, on('step')), 44);
    badge(ctx, 540, 1460, 'FALL BACK DOWN', C.amber, off(5, on('fall')), 48);
    badge(ctx, 540, 1460, 'FALL = FLASH', GRN, on('flash') * till('exact'), 50);
    badge(ctx, 540, 1460, 'ONE EXACT COLOUR', GRN, off(6, on('exact')), 46);
    badge(ctx, 540, 1460, 'OWN STEPS, OWN COLOUR', C.amber, off(7, on('own')), 40);
    badge(ctx, 540, 1460, 'STRONTIUM: RED', RED, on('strontium') * till('sodium'), 46);
    badge(ctx, 540, 1460, 'SODIUM: YELLOW', YEL, on('sodium') * till('barium'), 46);
    badge(ctx, 540, 1460, 'BARIUM: GREEN', GRN, on('barium') * till('copper'), 46);
    badge(ctx, 540, 1460, 'COPPER: BLUE', BLU, off(8, on('copper')), 46);
    badge(ctx, 540, 1460, 'RED + BLUE = PURPLE', PUR, off(9, on('purple')), 44);
    badge(ctx, 540, 1460, 'BLUE IS HARDEST', BLU, on('blue9') * till('hot'), 46);
    badge(ctx, 540, 1460, 'TOO HOT: IT BREAKS', C.coral, on('hot') * till('washes'), 44);
    badge(ctx, 540, 1460, 'BLUE TURNS WHITE', C.white, off(10, on('washes')), 46);
    badge(ctx, 540, 1460, 'ORANGE AND GOLD', GOLD, on('orange') * till('charcoal'), 46);
    badge(ctx, 540, 1460, 'CHARCOAL + IRON', GOLD, off(11, on('charcoal')), 46);
    badge(ctx, 540, 1460, '1800s: ADD METALS', C.cyan, off(12, on('metals11')), 44);
    badge(ctx, 540, 1460, 'COLOUR = METAL', C.amber, on('metal12'), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
