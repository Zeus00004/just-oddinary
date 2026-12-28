// Scene module: "Imagine a year on Neptune" — sets: a floating platform above Neptune's blue clouds, a suited stickman
// with a birthday cake → top-down orbit map: Earth whips round while Neptune crawls one lap (165 Earth years), 1846 → 2011
// → four seasons strip, about forty years each → split sky: a blazing Sun at home vs a tiny dot on Neptune → the winds:
// streaking clouds, the stickman clinging to the rail → back on the platform, aged, still under one Neptune year.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A year on Neptune', 'One slow lap', 'Found in 1846', 'Long seasons', 'A far, dim Sun', 'Supersonic winds', 'Still not one'];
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
  const NEP = '#3E6FE0', NEPL = '#7FA8FF', NEPD = '#1A2E6A', EARTH = '#4FB0E8';
  const STARS = (() => { const r = mulberry(6); return Array.from({ length: 90 }, () => ({ x: r() * 1400 - 160, y: r() * 1800, s: 1 + r() * 2.2, p: r() * 6 })); })();
  function stars(ctx, t, a = 1) { for (const st of STARS) { ctx.globalAlpha = a * (0.35 + 0.35 * Math.sin(t * 1.3 + st.p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  // cloud bands, scrolling with speed v
  function clouds(ctx, t, top, v, a = 1) {
    const g = ctx.createLinearGradient(0, top, 0, top + 900); g.addColorStop(0, '#5C8CF0'); g.addColorStop(0.4, NEP); g.addColorStop(1, NEPD);
    ctx.fillStyle = g; ctx.fillRect(-800, top, W + 1600, 1800);
    const r = mulberry(14);
    for (let k = 0; k < 16; k++) { const y = top + 30 + k * 60 + r() * 30, len = 300 + r() * 500, sp = (0.5 + r()) * v, x = ((r() * 2000 - t * sp) % 2000 + 2000) % 2000 - 500;
      ctx.globalAlpha = a * (0.15 + r() * 0.25); ctx.fillStyle = r() < 0.3 ? '#DDE8FF' : NEPL; rr(ctx, x, y, len, 14 + r() * 18, 12); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function cake(ctx, x, y, s, candles, t) {
    rr(ctx, x - 70 * s, y - 70 * s, 140 * s, 70 * s, 14 * s); ctx.fillStyle = '#E8A0B8'; ctx.fill();
    rr(ctx, x - 70 * s, y - 70 * s, 140 * s, 20 * s, 10 * s); ctx.fillStyle = '#FFF0F4'; ctx.fill();
    for (let k = 0; k < candles; k++) { const cx = x + (k - (candles - 1) / 2) * 26 * s; ctx.fillStyle = C.cyan; ctx.fillRect(cx - 4 * s, y - 110 * s, 8 * s, 40 * s);
      bloom(ctx, cx, y - 122 * s, 50 * s, C.amber, 0.7); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(cx, y - 122 * s + Math.sin(t * 9 + k) * 1.5, 6 * s, 11 * s, 0, 0, 7); ctx.fill(); }
  }
  // suited stickman: figure with a helmet ring
  function suited(ctx, x, y, o) {
    const f = figure(ctx, x, y, o);
    ctx.save(); ctx.strokeStyle = hexA('#DDEEFF', 0.75); ctx.lineWidth = 6 * (o.s || 1); ctx.shadowColor = '#DDEEFF'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 64 * (o.s || 1), 0, 7); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = hexA('#DDEEFF', 0.08); ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 64 * (o.s || 1), 0, 7); ctx.fill(); ctx.restore();
    return f;
  }

  // ---------- platform above the clouds ----------
  function platform(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 900);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    stars(ctx, t);
    // tiny sun
    bloom(ctx, 820, 470, 90, '#FFF3D6', 0.8); ctx.fillStyle = '#FFF8E8'; ctx.beginPath(); ctx.arc(820, 470, 7, 0, 7); ctx.fill();
    clouds(ctx, t, 1000, s.wind || 40);
    bloom(ctx, 540, 1000, 900, NEPL, 0.18);
    // platform
    rr(ctx, 80, 1110, 700, 40, 20); ctx.fillStyle = '#2A3A50'; ctx.fill(); ctx.fillStyle = '#1A2638'; ctx.fillRect(140, 1150, 30, 120); ctx.fillRect(690, 1150, 30, 120);
    ctx.strokeStyle = '#5A6E8C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(100, 1110); ctx.lineTo(100, 1010); ctx.lineTo(760, 1010); ctx.lineTo(760, 1110); ctx.stroke();
    const f = suited(ctx, 380, 1110, { s: 1.05, body: C.mustard, rim: NEPL, rimSide: 1, t, look: s.look ?? 0.4, mood: s.mood || 'flat', armR: [20, -40], step: 0 });
    cake(ctx, f.hand[0] + 50, f.hand[1] + 10, 1, s.candles ?? 1, t);
    if (s.grey > 0) { ctx.save(); ctx.globalAlpha = s.grey; ctx.strokeStyle = '#C9D2DE'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(f.head[0], f.head[1] - 10, 44, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); ctx.restore();
      txt(ctx, 'AGE 100', 380, 600, 56, C.amber, 'center', s.grey); }
    ctx.restore();
  }

  // ---------- orbit map ----------
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, t, 0.6);
    const cx = 540, cy = 760, RE = 80, RN = 360;
    bloom(ctx, cx, cy, 160, C.amber, 0.8); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.fill();
    ctx.strokeStyle = hexA(EARTH, 0.4); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, RE, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(NEPL, 0.35); ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(cx, cy, RN, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const p = s.prog; // 0..1 of one Neptune lap
    const a0 = -Math.PI / 2;
    // trail of Neptune
    if (p > 0) { ctx.strokeStyle = NEPL; ctx.lineWidth = 10; ctx.shadowColor = NEPL; ctx.shadowBlur = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, RN, a0, a0 + p * 6.283); ctx.stroke(); ctx.shadowBlur = 0; }
    const ea = a0 + t * 7;
    ctx.fillStyle = EARTH; bloom(ctx, cx + Math.cos(ea) * RE, cy + Math.sin(ea) * RE, 40, EARTH, 0.6); ctx.beginPath(); ctx.arc(cx + Math.cos(ea) * RE, cy + Math.sin(ea) * RE, 12, 0, 7); ctx.fill();
    const na = a0 + p * 6.283, nx = cx + Math.cos(na) * RN, ny = cy + Math.sin(na) * RN;
    bloom(ctx, nx, ny, 120, NEP, 0.6); const g = ctx.createRadialGradient(nx - 12, ny - 12, 4, nx, ny, 44); g.addColorStop(0, '#9FC0FF'); g.addColorStop(1, NEPD); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(nx, ny, 44, 0, 7); ctx.fill();
    txt(ctx, 'NEPTUNE', nx, ny - 76, 32, NEPL, 'center', s.labN);
    txt(ctx, 'EARTH', cx + 150, cy + 10, 28, EARTH, 'center', s.labE);
    // counters
    if (s.count > 0) { const n = Math.min(165, Math.floor(p * 165 + 0.0001));
      txt(ctx, `${n} EARTH YEARS`, cx, cy + 170, 44, C.amber, 'center', s.count); }
    if (s.years > 0) { const yr = Math.round(lerp(1846, 2011, p));
      txt(ctx, String(yr), cx, cy - 160, 64, C.white, 'center', s.years); }
    ctx.restore();
  }

  // ---------- seasons ----------
  function seasons(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, t, 0.6);
    // tilted planet
    const x = 540, y = 640, R = 190;
    bloom(ctx, x, y, R * 2, NEP, 0.3);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); ctx.translate(x, y); ctx.rotate(0.5);
    const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#7FA8FF'); g.addColorStop(0.5, NEP); g.addColorStop(1, NEPD); ctx.fillStyle = g; ctx.fillRect(-R, -R, 2 * R, 2 * R);
    for (let k = -3; k <= 3; k++) { ctx.fillStyle = hexA('#DDE8FF', 0.12); ctx.fillRect(-R, k * 50, 2 * R, 14); }
    // light side
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); const sh = ctx.createLinearGradient(x - R, 0, x + R, 0); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,10,0.55)'); ctx.fillStyle = sh; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.restore();
    ctx.strokeStyle = hexA(C.white, 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - Math.sin(0.5) * -260, y - Math.cos(0.5) * 260); ctx.lineTo(x + Math.sin(0.5) * -260, y + Math.cos(0.5) * 260); ctx.stroke();
    // strip
    const names = [['SPRING', C.teal], ['SUMMER', C.amber], ['AUTUMN', C.coral], ['WINTER', C.cyan]];
    names.forEach(([n, col], k) => { const a = seg(t, s.t0 + k * 0.3, s.t0 + k * 0.3 + 0.3), x0 = 110 + k * 215;
      ctx.save(); ctx.globalAlpha = a; rr(ctx, x0, 930, 200, 90, 18); ctx.fillStyle = hexA(col, 0.25); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
      txt(ctx, n, x0 + 100, 975, 34, col, 'center', a); });
    if (s.forty > 0) { const k = Math.floor(seg(t, s.t1, s.t1 + 1.6) * 3.999); ctx.save(); ctx.globalAlpha = s.forty; ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.shadowColor = C.white; ctx.shadowBlur = 14; rr(ctx, 104 + k * 215, 924, 212, 102, 22); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- sun compare ----------
  function sunCmp(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // left: home sky
    ctx.save(); ctx.beginPath(); ctx.rect(0, 360, 535, 760); ctx.clip();
    const g = ctx.createLinearGradient(0, 360, 0, 1120); g.addColorStop(0, '#1E3A66'); g.addColorStop(1, '#3A5A8A'); ctx.fillStyle = g; ctx.fillRect(0, 360, 540, 760);
    bloom(ctx, 270, 640, 420, '#FFE2A8', 0.8 * s.home); ctx.fillStyle = '#FFF3D6'; ctx.beginPath(); ctx.arc(270, 640, 90, 0, 7); ctx.fill();
    ctx.fillStyle = '#132238'; ctx.fillRect(0, 1000, 540, 120);
    ctx.restore(); txt(ctx, 'FROM EARTH', 270, 420, 34, C.amber);
    // right: neptune sky
    ctx.save(); ctx.beginPath(); ctx.rect(545, 360, 535, 760); ctx.clip();
    ctx.fillStyle = '#050A16'; ctx.fillRect(540, 360, 540, 760);
    for (const st of STARS.slice(0, 30)) { ctx.globalAlpha = 0.6; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(560 + (st.x % 500), 380 + (st.y % 600), st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const tiny = lerp(90, 6, ease(s.shrink));
    bloom(ctx, 810, 640, lerp(420, 70, ease(s.shrink)), '#FFF3D6', 0.8); ctx.fillStyle = '#FFF8E8'; ctx.beginPath(); ctx.arc(810, 640, tiny, 0, 7); ctx.fill();
    clouds(ctx, t, 1000, 40);
    ctx.restore(); txt(ctx, 'FROM NEPTUNE', 810, 420, 34, NEPL);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(536, 360, 8, 760);
    ctx.restore();
  }

  // ---------- winds ----------
  function winds(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 880);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, t, 0.5);
    clouds(ctx, t, 820, 300 + 900 * s.speed);
    // speed streaks
    const r = mulberry(22);
    for (let k = 0; k < 28; k++) { const y = 380 + r() * 700, len = 120 + r() * 220, x = ((r() * 1600 - t * (900 + 1400 * s.speed)) % 1600 + 1600) % 1600 - 300;
      ctx.globalAlpha = 0.25 + 0.4 * s.speed; ctx.strokeStyle = '#DDE8FF'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke(); }
    ctx.globalAlpha = 1;
    // rail and clinging stickman (blown sideways)
    ctx.strokeStyle = '#5A6E8C'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(620, 1120); ctx.lineTo(620, 900); ctx.stroke();
    ctx.save(); ctx.translate(620, 960); ctx.rotate(-1.25 + Math.sin(t * 14) * 0.05 * s.speed); ctx.translate(-620, -960);
    suited(ctx, 620, 1180, { s: 0.9, body: C.mustard, rim: NEPL, rimSide: -1, t, look: 0.6, mood: 'o', armR: [-80, -80], armL: [-100, -80] });
    ctx.restore();
    meterArc(ctx, 300, 600, 130, s.speed, C.coral);
    txt(ctx, 'KM/H', 300, 680, 32, C.coral, 'center', 1);
    ctx.restore();
  }
  function meterArc(ctx, x, y, R, v, col) {
    ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = C.badge; ctx.beginPath(); ctx.arc(x, y, R, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke();
    ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(x, y, R, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * clamp(v))); ctx.stroke(); ctx.shadowBlur = 0;
    txt(ctx, String(Math.round(2000 * clamp(v) / 10) * 10), x, y + 10, 56, C.white);
  }

  function draw(ctx, t) {
    const aO = seg(t, L(1) - 0.4, L(1) + 0.1), aS = seg(t, L(3) - 0.4, L(3) + 0.1), aC = seg(t, L(4) - 0.4, L(4) + 0.1), aW = seg(t, L(5) - 0.4, L(5) + 0.1), aE = seg(t, L(6) - 0.4, L(6) + 0.1);
    if (aO < 1) platform(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, L(1)))), cy: lerp(900, 860, seg(t, 0, L(1))), mood: t > E('birthday') - 0.2 ? 'worry' : 'flat', look: 0.5, candles: 1 });
    layerN(ctx, aO * (1 - aS), c => {
      const p = t < L(2) ? 0.9 * ease(seg(t, E('lap') - 0.2, E('earth1') + 0.3)) : ease(seg(t, E('y1846') - 0.2, E('y2011') + 0.2));
      orbit(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(1) - 0.4, L(2)))), prog: p, labN: seg(t, E('lap') - 0.3, E('lap')), labE: seg(t, E('earth1') - 0.4, E('earth1')),
        count: seg(t, E('hundred') - 0.4, E('hundred')) * (1 - seg(t, L(2) - 0.3, L(2))) + seg(t, E('y2011') - 0.2, E('y2011') + 0.3), years: seg(t, E('y1846') - 0.3, E('y1846')) });
    }, 0);
    layerN(ctx, aS * (1 - aC), c => seasons(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(3) - 0.4, L(4)))), t0: E('season') - 0.4, t1: E('forty'), forty: seg(t, E('forty') - 0.3, E('forty')) }), 1);
    layerN(ctx, aC * (1 - aW), c => sunCmp(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(4) - 0.4, L(5)))), home: 1, shrink: seg(t, E('tiny') - 0.3, E('dot') + 0.3) }), 2);
    layerN(ctx, aW * (1 - aE), c => winds(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(5) - 0.4, L(6)))), speed: ease(seg(t, E('winds') - 0.2, E('hour'))) }), 3);
    layerN(ctx, aE, c => platform(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(6) - 0.4, L(6) + 2))), cy: 880, mood: t > E('under') ? 'o' : 'flat', look: 0.6, candles: 1, grey: seg(t, E('live') - 0.2, E('live') + 0.4), wind: 60 }), 4);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'NEPTUNE', C.cyan, on('neptune0') * till('birthday'), 52);
    badge(ctx, 540, 1460, 'NO FIRST BIRTHDAY', C.amber, off(1, on('birthday')), 46);
    badge(ctx, 540, 1460, '1 LAP = 165 EARTH YEARS', C.amber, off(2, on('hundred')), 40);
    badge(ctx, 540, 1460, 'FOUND IN 1846', C.cyan, on('discovered') * till('one2'), 46);
    badge(ctx, 540, 1460, 'ONE LAP DONE: 2011', C.amber, off(3, on('y2011')), 44);
    badge(ctx, 540, 1460, 'SEASONS: ABOUT 40 YEARS', C.teal, off(4, on('forty')), 40);
    badge(ctx, 540, 1460, 'A TINY DOT', C.white, on('tiny') * till('nine'), 48);
    badge(ctx, 540, 1460, '900x DIMMER', C.amber, off(5, on('nine')), 50);
    badge(ctx, 540, 1460, 'UP TO 2,000 KM/H', C.coral, off(6, on('two')), 46);
    badge(ctx, 540, 1460, 'UNDER 1 NEPTUNE YEAR', NEPL, on('under'), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
