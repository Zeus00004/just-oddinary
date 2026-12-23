// Scene module: "Why we have leap years" — sets: space (Earth laps a glowing Sun; on the second lap the amber calendar
// pointer gets home first and a six-hour gap glows) → night wall with a month strip (hour blocks pile up; the winter
// snowflake drifts from December into January) → a big February page (the 29th drops in; then two bars: what we add
// overhangs what's needed) → candle-lit desk, 1582 parchment, then two pages: 2000 keeps its 29th, 1900 loses it.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['365 days?', 'One trip around', 'Six hours short', 'It adds up', 'Seasons drift', 'The leap day', 'Slightly too much', 'The 1582 tweak', 'Century years'];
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
  function stars(ctx, seed, n) {
    const r = mulberry(seed); ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.15 + r() * 0.5; ctx.beginPath(); ctx.arc(-300 + r() * 1700, -300 + r() * 2500, 0.8 + r() * 2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function earthBall(ctx, x, y, r) {
    bloom(ctx, x, y, r * 3, C.cyan, 0.35);
    const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 2, x, y, r); g.addColorStop(0, '#6FB8FF'); g.addColorStop(1, '#1E4E9A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = '#3FA060'; ctx.beginPath(); ctx.ellipse(x - r * 0.25, y + r * 0.1, r * 0.35, r * 0.5, 0.4, 0, 7); ctx.fill();
  }

  // ---------- set A: orbit ----------
  const SX = 540, SY = 800, OR = 300;
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, SX, SY);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050913'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    stars(ctx, 4, 160);
    // orbit path
    ctx.save(); ctx.strokeStyle = hexA('#8FA6C4', 0.35); ctx.lineWidth = 3; ctx.setLineDash([8, 14]); ctx.beginPath(); ctx.arc(SX, SY, OR, 0, 7); ctx.stroke(); ctx.restore();
    // traced lap
    if (s.trace > 0) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.globalAlpha = s.traceA;
      ctx.beginPath(); ctx.arc(SX, SY, OR, -Math.PI / 2, -Math.PI / 2 + s.trace * Math.PI * 2); ctx.stroke(); ctx.restore(); }
    // start mark
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 5; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.moveTo(SX, SY - OR - 34); ctx.lineTo(SX, SY - OR + 34); ctx.stroke(); ctx.restore();
    // gap arc (exaggerated) between Earth and the start mark
    if (s.gap > 0) { ctx.save(); ctx.globalAlpha = s.gap; ctx.strokeStyle = C.amber; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 26;
      ctx.beginPath(); ctx.arc(SX, SY, OR, -Math.PI / 2 - s.gapAng, -Math.PI / 2); ctx.stroke(); ctx.restore(); }
    // Sun
    tkSunLike(ctx, SX, SY, 82, t);
    // calendar pointer (amber triangle riding the orbit)
    if (s.calA > 0) { const a = s.calAng; ctx.save(); ctx.globalAlpha = s.calA; ctx.translate(SX + Math.cos(a) * (OR + 52), SY + Math.sin(a) * (OR + 52)); ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(-18, -12); ctx.lineTo(18, -12); ctx.closePath(); ctx.fill(); ctx.restore(); }
    earthBall(ctx, SX + Math.cos(s.ang) * OR, SY + Math.sin(s.ang) * OR, 34);
    ctx.restore();
  }
  function tkSunLike(ctx, x, y, r, t) {
    bloom(ctx, x, y, r * 4, C.amber, 0.55);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#FFF3D6'); g.addColorStop(0.6, C.amber); g.addColorStop(1, '#D8842E');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (1 + 0.015 * Math.sin(t * 3)), 0, 7); ctx.fill();
  }

  // ---------- room backdrop ----------
  const FLOOR = 1160;
  function room(ctx, lamp = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#16263B'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, FLOOR + 600);
    const fg = ctx.createLinearGradient(0, FLOOR, 0, 1800); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, FLOOR, W + 1200, 1000);
    // wall lamp
    ctx.fillStyle = '#33465F'; rr(ctx, 900, 380, 70, 26, 8); ctx.fill(); bloom(ctx, 935, 420, 520, C.amber, 0.38 * lamp);
  }

  // ---------- set B: month strip ----------
  const MONTHS = ['NOV', 'DEC', 'JAN', 'FEB'];
  function strip(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    room(ctx);
    const x0 = 90, y0 = 560, tw = 190, th = 250;
    MONTHS.forEach((m, i) => {
      const x = x0 + i * (tw + 10);
      rr(ctx, x, y0, tw, th, 18); ctx.fillStyle = '#E6EBF2'; ctx.fill();
      ctx.save(); ctx.beginPath(); rr(ctx, x, y0, tw, th, 18); ctx.clip(); ctx.fillStyle = i === 1 || i === 2 ? '#2F6FA8' : '#5A6A80'; ctx.fillRect(x, y0, tw, 62); ctx.restore();
      txt(ctx, m, x + tw / 2, y0 + 33, 36, '#FFFFFF');
      ctx.fillStyle = '#B8C3D2'; for (let k = 0; k < 28; k++) { const cx = x + 14 + (k % 7) * 24, cy = y0 + 92 + Math.floor(k / 7) * 38; ctx.fillRect(cx, cy, 16, 16); }
    });
    // winter snowflake marker sliding from late Dec into mid Jan
    const mx = lerp(x0 + (tw + 10) + tw * 0.68, x0 + 2 * (tw + 10) + tw * 0.48, ease(s.drift));
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.lineCap = 'round';
    const sy = y0 - 60; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(mx - Math.cos(a) * 34, sy - Math.sin(a) * 34); ctx.lineTo(mx + Math.cos(a) * 34, sy + Math.sin(a) * 34); ctx.stroke(); }
    ctx.globalAlpha = 0.6; ctx.lineWidth = 3; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(mx, sy + 40); ctx.lineTo(mx, y0 + th + 10); ctx.stroke(); ctx.restore();
    if (s.drift > 0.02) arrow(ctx, x0 + (tw + 10) + tw * 0.68, y0 - 130, mx, y0 - 130, 1, C.amber);
    // hour blocks piling up beside the wall
    const nb = Math.floor(s.blocks * 7);
    for (let k = 0; k < nb; k++) { const bx = 820 + (k % 3) * 0 , by = FLOOR - 40 - k * 36; ctx.save(); ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      rr(ctx, 660 + (k % 2) * 8, by - 30, 150, 32, 8); ctx.fillStyle = mix('#C9842E', C.amber, (k % 3) / 3); ctx.fill(); ctx.restore(); txt(ctx, '6 HOURS', 735 + (k % 2) * 8, by - 14, 20, C.ink); }
    figure(ctx, 330, FLOOR + 40, { s: 0.95, body: C.mustard, rim: C.cyan, rimSide: 1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: s.point ? [-40, -40] : [70, 85] });
    ctx.restore();
  }

  // ---------- set C: February page ----------
  function feb(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    room(ctx);
    const x = 170, y = 420, w = 740, h = 680;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; rr(ctx, x, y, w, h, 26); ctx.fillStyle = '#E9EDF3'; ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); rr(ctx, x, y, w, h, 26); ctx.clip(); ctx.fillStyle = '#2F6FA8'; ctx.fillRect(x, y, w, 110); ctx.restore();
    txt(ctx, 'FEBRUARY', x + w / 2, y + 57, 60, '#FFFFFF');
    const cw = 96, ch = 96, gx = x + 30, gy = y + 140;
    for (let k = 0; k < 29; k++) {
      const c = k % 7, r = Math.floor(k / 7), cx = gx + c * (cw + 3), cy = gy + r * (ch + 8);
      if (k === 28) {
        if (s.d29 <= 0) continue;
        const dy = (1 - settle(s.d29)) * -380; ctx.save(); ctx.globalAlpha = clamp(s.d29 * 3); ctx.shadowColor = C.cyan; ctx.shadowBlur = 40;
        rr(ctx, cx, cy + dy, cw, ch, 14); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore(); txt(ctx, '29', cx + cw / 2, cy + dy + ch / 2 + 2, 44, C.ink, 'center', clamp(s.d29 * 3));
        continue;
      }
      rr(ctx, cx, cy, cw, ch, 14); ctx.fillStyle = '#D3DAE4'; ctx.fill(); txt(ctx, String(k + 1), cx + cw / 2, cy + ch / 2 + 2, 36, '#4A5A70');
    }
    // the "too much" bars
    if (s.bars > 0) {
      ctx.fillStyle = `rgba(5,9,16,${0.78 * s.bars})`; ctx.fillRect(-600, -600, W + 1200, H + 1200);
      ctx.save(); ctx.globalAlpha = s.bars; const bx = 150, full = 760, need = full * 0.93;
      txt(ctx, 'WHAT WE ADD', bx, 560, 38, C.white, 'left'); rr(ctx, bx, 600, full * s.grow, 70, 16); ctx.fillStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.fill(); ctx.shadowBlur = 0;
      txt(ctx, "WHAT'S NEEDED", bx, 760, 38, C.white, 'left'); rr(ctx, bx, 800, need * s.grow, 70, 16); ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.fill(); ctx.shadowBlur = 0;
      if (s.over > 0) { const pulse = 0.6 + 0.4 * Math.sin(t * 10); ctx.globalAlpha = s.bars * s.over * pulse; rr(ctx, bx + need, 596, full - need + 4, 78, 14); ctx.strokeStyle = C.coral; ctx.lineWidth = 7; ctx.shadowColor = C.coral; ctx.shadowBlur = 24; ctx.stroke();
        ctx.setLineDash([10, 10]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx + need, 590); ctx.lineTo(bx + need, 880); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set D: 1582 desk, then the two pages ----------
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 840);
    room(ctx, 0.3);
    // desk
    ctx.fillStyle = '#2B2420'; rr(ctx, 40, 1000, 1000, 30, 10); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(80, 1030, 26, 140); ctx.fillRect(980, 1030, 26, 140);
    // candle
    const fl = 1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 7.3);
    ctx.fillStyle = '#E8DCC4'; rr(ctx, 850, 880, 44, 120, 8); ctx.fill();
    ctx.fillStyle = '#FFD28A'; ctx.beginPath(); ctx.ellipse(872, 858, 12, 26 * fl, 0, 0, 7); ctx.fill(); bloom(ctx, 872, 860, 480 * fl, C.amber, 0.6);
    // parchment
    if (s.parch > 0) { ctx.save(); ctx.globalAlpha = s.parch; ctx.translate(430, 820); ctx.rotate(-0.05);
      rr(ctx, -300, -300, 600, 420, 18); ctx.fillStyle = '#D9C49A'; ctx.fill(); ctx.strokeStyle = '#A88A5A'; ctx.lineWidth = 6; ctx.stroke();
      txt(ctx, '1582', 0, -200, 110, '#5A3E1E');
      ctx.fillStyle = '#8A6A3E'; for (let k = 0; k < 5; k++) ctx.fillRect(-230, -90 + k * 44, 460 - (k % 2) * 90, 12);
      ctx.restore(); }
    // two pages: 2000 and 1900
    const pg = (x, yr, a, ok, mark) => {
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a * 2); const dy = (1 - out(a)) * 60;
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; rr(ctx, x, 470 + dy, 380, 520, 22); ctx.fillStyle = '#E9EDF3'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.save(); ctx.beginPath(); rr(ctx, x, 470 + dy, 380, 520, 22); ctx.clip(); ctx.fillStyle = ok ? '#2F6FA8' : '#5A4A50'; ctx.fillRect(x, 470 + dy, 380, 100); ctx.restore();
      txt(ctx, yr, x + 190, 520 + dy, 64, '#FFFFFF'); txt(ctx, 'FEB', x + 190, 620 + dy, 40, '#4A5A70');
      const col = ok ? C.cyan : C.coral; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 30 * mark; rr(ctx, x + 95, 680 + dy, 190, 190, 26); ctx.fillStyle = ok ? hexA(C.cyan, 0.25 + 0.75 * mark) : '#C9D0DA'; ctx.fill(); ctx.restore();
      txt(ctx, '29', x + 190, 777 + dy, 90, ok ? C.ink : '#8A94A4');
      if (!ok && mark > 0) { ctx.save(); ctx.strokeStyle = C.coral; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 20; const p = out(mark);
        ctx.beginPath(); ctx.moveTo(x + 80, 665 + dy); ctx.lineTo(x + 80 + 220 * p, 665 + dy + 220 * p); ctx.stroke(); if (mark > 0.5) { const q = out((mark - 0.5) * 2); ctx.beginPath(); ctx.moveTo(x + 300, 665 + dy); ctx.lineTo(x + 300 - 220 * q, 665 + dy + 220 * q); ctx.stroke(); } ctx.restore(); }
      ctx.restore();
    };
    if (s.pages > 0) { ctx.fillStyle = `rgba(5,9,16,${0.7 * s.pages})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    pg(100, '2000', s.p2000, true, s.m2000); pg(560, '1900', s.p1900, false, s.m1900);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aB = seg(t, L(3) - 0.4, L(3) + 0.1), aC = seg(t, L(5) - 0.4, L(5) + 0.1), aD = seg(t, L(7) - 0.4, L(7) + 0.1);
    const DELTA = 0.42;
    if (aB < 1) {
      let ang, trace, traceA = 1, calA = 0, calAng = -Math.PI / 2, gap = 0;
      if (t < L(2)) { const p = ease(seg(t, 0.3, E('sun') + 0.4)); ang = -Math.PI / 2 + p * Math.PI * 2; trace = p; traceA = 1 - seg(t, L(2) - 0.4, L(2)); }
      else { const p = seg(t, L(2), E('six')); calA = seg(t, L(2), L(2) + 0.3); calAng = -Math.PI / 2 + ease(p) * Math.PI * 2; ang = -Math.PI / 2 + ease(p) * (Math.PI * 2 - DELTA) + DELTA * ease(seg(t, E('trip') + 0.3, L(3) + 0.2)); trace = 0; gap = seg(t, E('six') - 0.1, E('six') + 0.3) * (1 - seg(t, E('trip') + 0.3, L(3))); }
      orbit(ctx, t, { z: lerp(1.12, 1.22, seg(t, 0, L(3))), ang, trace, traceA, calA, calAng, gap, gapAng: DELTA });
    }
    layerN(ctx, aB * (1 - aC), c => strip(c, t, { z: lerp(0.98, 1.03, seg(t, L(3), L(5))), blocks: seg(t, E('skip'), E('pile') + 0.8), drift: seg(t, E('seasons') - 0.2, E('weeks') + 0.5), look: 0.6, mood: t > E('weeks') ? 'o' : 'flat', point: t > E('seasons') - 0.3 }), 0);
    layerN(ctx, aC * (1 - aD), c => feb(c, t, { z: lerp(1.0, 1.08, seg(t, L(5), L(7))), d29: seg(t, E('feb') - 0.2, E('feb') + 0.6), bars: seg(t, L(6) - 0.3, L(6) + 0.2), grow: out(seg(t, L(6), L(6) + 0.8)), over: seg(t, E('much') - 0.4, E('much')) }), 1);
    layerN(ctx, aD, c => desk(c, t, { z: lerp(0.98, 1.02, seg(t, L(7), TL.duration)), parch: seg(t, L(7) - 0.3, E('y1582')) * (1 - seg(t, L(8) - 0.4, L(8))), pages: seg(t, L(8) - 0.4, L(8)),
      p2000: seg(t, E('y2000') - 0.3, E('y2000') + 0.3), m2000: seg(t, E('y2000') + 0.3, E('y2000') + 0.8), p1900: seg(t, E('y1900') - 0.3, E('y1900') + 0.3), m1900: seg(t, E('didnt') - 0.1, E('didnt') + 0.5) }), 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, '365 DAYS?', C.cyan, on('d365') * till('quarter'), 50);
    badge(ctx, 540, 1460, '365 + A QUARTER', C.amber, off(1, on('quarter')), 48);
    badge(ctx, 540, 1460, 'ONE TRIP AROUND THE SUN', C.cyan, off(2, on('circle')), 40);
    badge(ctx, 540, 1460, 'CALENDAR YEAR', C.amber, on('calendar') * till('six'), 46);
    badge(ctx, 540, 1460, 'SIX HOURS SHORT', C.amber, off(3, on('six')), 48);
    badge(ctx, 540, 430, 'HOURS PILE UP', C.amber, off(4, on('pile')), 44);
    badge(ctx, 540, 1460, 'A CENTURY LATER', C.cyan, on('century') * till('weeks'), 44);
    badge(ctx, 540, 1460, 'MORE THAN THREE WEEKS', C.coral, off(5, on('weeks')), 42);
    badge(ctx, 540, 1460, 'EVERY FOUR YEARS', C.cyan, on('four') * till('feb'), 46);
    badge(ctx, 540, 1460, 'FEBRUARY 29', C.cyan, off(6, on('feb')), 48);
    badge(ctx, 540, 1460, 'A TINY BIT TOO MUCH', C.coral, off(7, on('tiny')), 44);
    badge(ctx, 540, 1460, 'CENTURY YEARS SKIP IT', C.amber, off(8, on('skipit')), 42);
    badge(ctx, 290, 1460, 'LEAP DAY', C.cyan, on('y2000', 0.0) * seg(t, E('y2000') + 0.3, E('y2000') + 0.6), 40);
    badge(ctx, 750, 1460, 'NO LEAP DAY', C.coral, seg(t, E('didnt') - 0.1, E('didnt') + 0.3), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
