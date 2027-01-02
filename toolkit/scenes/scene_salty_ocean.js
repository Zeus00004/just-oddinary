// Scene module: "Why the ocean is salty but rivers aren't" — sets: moonlit coast where a fresh river meets the salty sea →
// rain on a mountain, slightly acidic drops eat at the rock and free tiny mineral specks → a river close-up carrying a few
// specks (salt meter barely moves) into the sea → dawn: the Sun lifts pure vapour off the sea while the specks stay; a cloud
// drifts back to the mountain and rains; the loop repeats and the sea's salt meter climbs → a deep-sea vent and undersea
// volcano add more → a litre of seawater beside a 35 g pile of salt → the salt spread over the land, taller than a tower.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Fresh river, salty sea', 'Rain eats rock', 'Tiny minerals', 'A pinch per river', 'All into the sea',
    'The Sun takes water', 'Again and again', 'Extra from below', 'Every litre', 'Spread on the land'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  function stars(ctx, a, seed = 3, y1 = 700) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < 90; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.5); ctx.beginPath(); ctx.arc(r() * W, 180 + r() * (y1 - 180), 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  function sky(ctx, top, bot, y0 = 0, y1 = 1100) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
  function speck(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFD58A'; ctx.shadowColor = C.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.rect(x - r, y - r, 2 * r, 2 * r); ctx.fill(); ctx.restore(); }
  function waves(ctx, t, y, col, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3;
    for (let k = 0; k < 6; k++) { ctx.beginPath(); const yy = y + 24 + k * 34; for (let x = -100; x <= W + 100; x += 20) ctx.lineTo(x, yy + Math.sin(x * 0.02 + t * 1.5 + k) * 4); ctx.stroke(); } ctx.restore(); }
  function rainDrops(ctx, t, x0, x1, y0, y1, a, col = '#A9D8FF', n = 60) { if (a <= 0) return; const r = mulberry(17); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), sp = 700 + r() * 300, ph = r(); const y = y0 + ((t * sp / (y1 - y0) + ph) % 1) * (y1 - y0); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 30); ctx.stroke(); } ctx.restore(); }
  function meterV(ctx, x, y, h, level, col, label, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    rr(ctx, x, y, 40, h, 20); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = hexA(col, 0.8); ctx.lineWidth = 3; ctx.stroke();
    const hh = (h - 10) * clamp(level); if (hh > 2) { rr(ctx, x + 5, y + h - 5 - hh, 30, hh, 15); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fill(); }
    ctx.restore(); txt(ctx, label, x + 20, y - 30, 32, col, 'center', a); }

  // ---------- 1: the coast ----------
  function coast(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    sky(ctx, '#08111F', '#1B2D48', 0, 900); stars(ctx, 1, 5, 650);
    bloom(ctx, 860, 480, 200, '#CFE3FF', 0.35); ctx.fillStyle = '#E4EEFF'; ctx.beginPath(); ctx.arc(860, 480, 44, 0, 7); ctx.fill();
    // mountains far left
    ctx.fillStyle = '#15233A'; ctx.beginPath(); ctx.moveTo(-200, 820); ctx.lineTo(80, 560); ctx.lineTo(260, 700); ctx.lineTo(420, 600); ctx.lineTo(620, 820); ctx.fill();
    // sea on the right
    ctx.fillStyle = '#123152'; ctx.fillRect(420, 800, W + 600, 700); waves(ctx, t, 800, hexA('#CFE3FF', 0.18));
    ctx.fillStyle = hexA('#CFE3FF', 0.25); for (let i = 0; i < 8; i++) ctx.fillRect(760 + Math.sin(t + i) * 20, 840 + i * 28, 80 - i * 7, 5);
    // land on the left with the river
    ctx.fillStyle = '#0E1A2B'; ctx.beginPath(); ctx.moveTo(-600, 800); ctx.lineTo(480, 800); ctx.quadraticCurveTo(560, 1000, 420, 1500); ctx.lineTo(-600, 1500); ctx.fill();
    ctx.save(); ctx.strokeStyle = '#4FA8D8'; ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20 * s.fresh;
    ctx.beginPath(); ctx.moveTo(120, 800); ctx.bezierCurveTo(200, 880, 120, 960, 300, 1000); ctx.quadraticCurveTo(420, 1020, 520, 960); ctx.stroke(); ctx.restore();
    if (s.fresh > 0) { ctx.save(); ctx.globalAlpha = s.fresh; ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.ellipse(280, 960, 190, 90, 0, 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'FRESH', 240, 860, 46, C.cyan, 'center', s.fresh); }
    if (s.salty > 0) { ctx.save(); ctx.globalAlpha = s.salty; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.ellipse(830, 960, 200, 110, 0, 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'SALTY', 830, 960, 50, C.amber, 'center', s.salty); }
    figure(ctx, 420, 1110, { s: 0.75, body: C.violet, rim: '#CFE3FF', rimSide: 1, t, look: s.look, mood: s.mood, armR: [60, 80] });
    ctx.restore();
  }

  // ---------- 2: rain on the mountain ----------
  const SPK = (() => { const r = mulberry(23); return Array.from({ length: 40 }, () => ({ x: 180 + r() * 700, y: 700 + r() * 240, p: r(), v: 0.6 + r() * 0.6 })); })();
  function mountain(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    sky(ctx, '#0A1322', '#1A2A40', 0, 900);
    // cloud
    ctx.fillStyle = '#2A3A50'; for (const [x, y, r] of [[320, 440, 100], [460, 410, 130], [620, 440, 110], [760, 460, 80]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    rainDrops(ctx, t, 220, 860, 500, 1000, 0.8, mix('#A9D8FF', '#8FF0C8', s.acid));
    // rock face
    ctx.fillStyle = '#3A3F55'; ctx.beginPath(); ctx.moveTo(-200, 1000); ctx.lineTo(200, 640); ctx.lineTo(420, 720); ctx.lineTo(640, 600); ctx.lineTo(1300, 1000); ctx.fill();
    ctx.fillStyle = '#2C3146'; ctx.beginPath(); ctx.moveTo(640, 600); ctx.lineTo(760, 1000); ctx.lineTo(1300, 1000); ctx.fill();
    // cracks / etching as it dissolves
    if (s.etch > 0) { ctx.save(); ctx.globalAlpha = s.etch; ctx.strokeStyle = hexA('#8FF0C8', 0.5); ctx.lineWidth = 3; const r = mulberry(8);
      for (let i = 0; i < 14; i++) { const x = 200 + r() * 700, y = 740 + r() * 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 - r() * 60, y + 20 + r() * 30); ctx.stroke(); } ctx.restore(); }
    // stream at the foot
    ctx.fillStyle = '#0E1A2B'; ctx.fillRect(-600, 1000, W + 1200, 700);
    ctx.save(); ctx.strokeStyle = '#3F8FC0'; ctx.lineWidth = 36; ctx.lineCap = 'round'; ctx.globalAlpha = s.stream; ctx.beginPath(); ctx.moveTo(-100, 1060); ctx.quadraticCurveTo(540, 1000, 1200, 1080); ctx.stroke(); ctx.restore();
    // specks freed, sliding down to the stream
    for (const p of SPK) { const a = seg(s.free, p.p * 0.6, p.p * 0.6 + 0.2); if (a <= 0) continue;
      const k = clamp((s.flow - p.p * 0.3) * p.v), x = p.x + k * 160, y = lerp(p.y, 1050, ease(k)); speck(ctx, x, y, 5, a); if (k >= 1) { const xx = ((p.x + (t * 160 * p.v)) % 1300) - 100; speck(ctx, xx, 1050 + Math.sin(xx * 0.02) * 10, 5, a); } }
    figure(ctx, 880, 1130, { s: 0.7, body: C.violet, rim: C.cyan, rimSide: -1, t, look: -0.6, mood: 'o', armL: [130, 110], armR: [-40, -70] });
    ctx.restore();
  }

  // ---------- 3: the river close-up ----------
  const RS = (() => { const r = mulberry(41); return Array.from({ length: 9 }, () => ({ x: r() * 1400, y: 500 + r() * 500, v: 90 + r() * 80 })); })();
  function river(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, 380, 0, 1120); g.addColorStop(0, '#1C5C86'); g.addColorStop(1, '#0E2F4E'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.strokeStyle = hexA('#CFEFFF', 0.15); ctx.lineWidth = 3;
    for (let k = 0; k < 14; k++) { const y = 420 + k * 50; ctx.beginPath(); for (let x = -50; x < W + 50; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.015 - t * 3 + k) * 8); ctx.stroke(); }
    for (const p of RS) { const x = ((p.x + t * p.v) % 1300) - 100; speck(ctx, x, p.y + Math.sin(t * 2 + p.x) * 12, 7); }
    // water molecules as little blue dots — many
    const r = mulberry(4); ctx.fillStyle = hexA('#9FDBFF', 0.35); for (let i = 0; i < 140; i++) { const x = ((r() * 1400 + t * (120 + r() * 60)) % 1300) - 100, y = 420 + r() * 660; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
    meterV(ctx, 900, 500, 420, 0.04 * s.meter, C.amber, 'SALT', s.meter);
    if (s.sea > 0) { // the mouth: specks pour into a dark sea wall on the right
      ctx.save(); ctx.globalAlpha = s.sea; ctx.fillStyle = '#0B223A'; ctx.fillRect(lerp(1100, 700, ease(s.sea)), 380, 800, 760);
      for (let i = 0; i < 40; i++) speck(ctx, lerp(1100, 700, ease(s.sea)) + 30 + (i * 37) % 340, 420 + (i * 53) % 660, 5, 0.9); ctx.restore(); }
    ctx.restore();
  }

  // ---------- 4: the Sun and the cycle ----------
  const VAP = (() => { const r = mulberry(61); return Array.from({ length: 50 }, () => ({ x: 420 + r() * 700, p: r(), v: 0.5 + r() * 0.5 })); })();
  const SEAS = (() => { const r = mulberry(71); return Array.from({ length: 120 }, () => ({ x: 380 + r() * 760, y: 880 + r() * 240, k: r() })); })();
  function cycle(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    sky(ctx, mix('#08111F', '#2A2440', s.sun), mix('#1B2D48', '#7A4A3A', s.sun), 0, 860);
    stars(ctx, 1 - s.sun * 0.8, 9, 600);
    const sy = lerp(980, 640, ease(s.sun)); tkSunLike(ctx, 820, sy, 70, s.sun);
    // land + mountain left
    ctx.fillStyle = '#15233A'; ctx.beginPath(); ctx.moveTo(-200, 860); ctx.lineTo(120, 560); ctx.lineTo(380, 860); ctx.fill();
    ctx.fillStyle = '#0E1A2B'; ctx.fillRect(-600, 860, 980, 1200);
    // sea
    ctx.fillStyle = mix('#123152', '#1D3A58', s.sun * 0.5); ctx.fillRect(380, 860, W + 600, 1200); waves(ctx, t, 860, hexA('#FFD9A0', 0.15 * s.sun + 0.08));
    SEAS.forEach(p => { if (p.k < 0.15 + 0.85 * s.salt) speck(ctx, p.x, p.y + Math.sin(t + p.x) * 3, 3.5, 0.5 + 0.5 * s.stays); });
    // vapour rising (pure water: pale blue-white)
    if (s.vap > 0) for (const p of VAP) { const k = ((t * 0.25 * p.v + p.p) % 1); const y = lerp(860, 420, k), x = p.x + Math.sin(k * 6 + p.p * 9) * 20;
      ctx.save(); ctx.globalAlpha = s.vap * (1 - k) * 0.8; ctx.fillStyle = '#E8F6FF'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.restore(); }
    // cloud drifting back to the mountain and raining
    if (s.cloud > 0) { const cx = lerp(760, 200, ease(s.drift)); ctx.save(); ctx.globalAlpha = s.cloud; ctx.fillStyle = '#C9D3E0';
      for (const [dx, dy, r] of [[-90, 10, 60], [0, -10, 80], [90, 10, 60]]) { ctx.beginPath(); ctx.arc(cx + dx, 420 + dy, r, 0, 7); ctx.fill(); } ctx.restore();
      rainDrops(ctx, t, cx - 120, cx + 120, 480, 860, s.rain * s.cloud, '#A9D8FF', 30); }
    // loop arrow
    if (s.loop > 0) { ctx.save(); ctx.globalAlpha = s.loop; ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.setLineDash([20, 14]); ctx.lineDashOffset = -t * 60;
      ctx.beginPath(); ctx.ellipse(540, 680, 380, 200, 0, Math.PI * 1.05, Math.PI * 2.95); ctx.stroke(); ctx.restore(); }
    meterV(ctx, 960, 900, 300, 0.1 + 0.85 * s.salt, C.amber, 'SALT', s.meterA);
    if (s.stays > 0) txt(ctx, 'SALT STAYS', 700, 1110, 44, C.amber, 'center', s.stays * (1 - s.drift));
    if (s.vap > 0) txt(ctx, 'PURE WATER', 700, 520, 44, '#E8F6FF', 'center', s.vap * (1 - s.cloud));
    ctx.restore();
  }
  function tkSunLike(ctx, x, y, r, a) { if (a <= 0) return; bloom(ctx, x, y, r * 5, C.amber, 0.55 * a); ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#FFF3D6'); g.addColorStop(1, C.amber); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }

  // ---------- 5: deep sea vent ----------
  function vent(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    sky(ctx, '#040A14', '#0B1A2C', 0, 1200);
    // volcano glow right
    ctx.fillStyle = '#1A1A24'; ctx.beginPath(); ctx.moveTo(560, 1100); ctx.lineTo(850, 640); ctx.lineTo(930, 640); ctx.lineTo(1300, 1100); ctx.fill();
    bloom(ctx, 890, 640, 260, C.coral, 0.7 * s.volc); ctx.fillStyle = hexA(C.coral, s.volc); ctx.fillRect(852, 636, 76, 10);
    // chimney left
    ctx.fillStyle = '#20232E'; ctx.beginPath(); ctx.moveTo(180, 1100); ctx.lineTo(260, 700); ctx.lineTo(320, 700); ctx.lineTo(400, 1100); ctx.fill();
    bloom(ctx, 290, 700, 160, C.amber, 0.4 * s.vent);
    const r = mulberry(91);
    for (let i = 0; i < 60; i++) { const k = (t * 0.2 + r()) % 1, x = 290 + Math.sin(k * 5 + i) * 40 * (0.3 + k * 2) + k * 80, y = lerp(700, 330, k);
      ctx.save(); ctx.globalAlpha = s.vent * (1 - k) * 0.5; ctx.fillStyle = '#5A5060'; ctx.beginPath(); ctx.arc(x, y, 18 + k * 40, 0, 7); ctx.fill(); ctx.restore();
      if (i % 3 === 0) speck(ctx, x + 10, y, 4, s.vent * (1 - k)); }
    if (s.volc > 0) for (let i = 0; i < 24; i++) { const k = (t * 0.25 + i / 24) % 1; speck(ctx, 890 + Math.sin(i * 2.3) * 120 * k, lerp(640, 360, k), 4, s.volc * (1 - k)); }
    ctx.fillStyle = '#0A0F18'; ctx.fillRect(-600, 1100, W + 1200, 700);
    txt(ctx, 'VENT', 290, 1060, 44, C.amber, 'center', s.vent); txt(ctx, 'VOLCANO', 760, 1060, 44, C.coral, 'center', s.volc);
    ctx.restore();
  }

  // ---------- 6: a litre and its salt ----------
  function glass(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    sky(ctx, C.bg0, C.bg1, 0, 1200);
    bloom(ctx, 540, 500, 500, C.amber, 0.18);
    ctx.fillStyle = C.slate; ctx.fillRect(-600, 1020, W + 1200, 60); ctx.fillStyle = '#0A1220'; ctx.fillRect(-600, 1080, W + 1200, 700);
    // jug / litre
    ctx.save(); ctx.beginPath(); ctx.moveTo(210, 520); ctx.lineTo(490, 520); ctx.lineTo(470, 1020); ctx.lineTo(230, 1020); ctx.closePath();
    ctx.fillStyle = hexA('#CFEFFF', 0.08); ctx.fill(); ctx.strokeStyle = hexA('#CFEFFF', 0.6); ctx.lineWidth = 6; ctx.stroke(); ctx.clip();
    const wl = lerp(1020, 580, ease(s.fill)); const g = ctx.createLinearGradient(0, wl, 0, 1020); g.addColorStop(0, '#3F8FC0'); g.addColorStop(1, '#1B4A7A'); ctx.fillStyle = g; ctx.fillRect(200, wl, 300, 500);
    ctx.restore();
    txt(ctx, '1 LITRE', 350, 470, 44, C.cyan, 'center', s.fill);
    // pile of salt
    if (s.pile > 0) { const h = 170 * ease(s.pile); bloom(ctx, 760, 1000, 240, '#FFFFFF', 0.25 * s.pile);
      ctx.fillStyle = '#F2F4F8'; ctx.beginPath(); ctx.moveTo(600, 1020); ctx.quadraticCurveTo(760, 1020 - h * 2, 920, 1020); ctx.fill();
      const r = mulberry(3); for (let i = 0; i < 40; i++) { const k = (t * 0.8 + r()) % 1; ctx.fillStyle = hexA('#FFFFFF', 0.8 * (1 - k) * s.pour); ctx.fillRect(755 + (r() - 0.5) * 20, lerp(560, 1020 - h, k), 5, 5); }
      // spoon
      ctx.save(); ctx.globalAlpha = s.pour; ctx.translate(760, 520); ctx.rotate(0.5); ctx.fillStyle = '#C9D3E0'; ctx.beginPath(); ctx.ellipse(0, 0, 50, 28, 0, 0, 7); ctx.fill(); ctx.fillRect(40, -8, 150, 16); ctx.restore(); }
    ctx.restore();
  }

  // ---------- 7: spread on the land ----------
  function land(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    sky(ctx, '#07101E', '#1A2C46', 0, 1100); stars(ctx, 1, 29, 700);
    const base = 1080, top = lerp(base, 620, ease(s.rise));
    // a generic tower for scale (about 150 m)
    ctx.fillStyle = '#1D2B40'; ctx.fillRect(690, 560, 130, base - 560); ctx.fillRect(740, 460, 30, 100); bloom(ctx, 755, 460, 60, C.coral, 0.6);
    const r = mulberry(12); for (let y = 570; y < base - 20; y += 40) for (let x = 705; x < 810; x += 30) if (r() < 0.55) { ctx.fillStyle = hexA(C.amber, 0.7); ctx.fillRect(x, y, 14, 18); }
    // houses
    for (const [x, w, h] of [[120, 120, 90], [280, 100, 70], [900, 110, 80]]) { ctx.fillStyle = '#1D2B40'; ctx.fillRect(x, base - h, w, h); ctx.beginPath(); ctx.moveTo(x - 10, base - h); ctx.lineTo(x + w / 2, base - h - 50); ctx.lineTo(x + w + 10, base - h); ctx.fill(); ctx.fillStyle = hexA(C.amber, 0.8); ctx.fillRect(x + w / 2 - 12, base - h + 20, 24, 24); }
    // the salt layer
    if (s.rise > 0) { const g = ctx.createLinearGradient(0, top, 0, base); g.addColorStop(0, hexA('#FFFFFF', 0.8)); g.addColorStop(1, hexA('#DDE6F2', 0.85)); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-600, base); for (let x = -600; x <= W + 600; x += 30) ctx.lineTo(x, top + Math.sin(x * 0.02) * 6); ctx.lineTo(W + 600, base); ctx.fill();
      bloom(ctx, 540, top, 500, '#FFFFFF', 0.15); }
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-600, base, W + 1200, 700);
    // height ruler
    if (s.ruler > 0) { ctx.save(); ctx.globalAlpha = s.ruler; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(900, base); ctx.lineTo(900, top); ctx.moveTo(870, top); ctx.lineTo(930, top); ctx.moveTo(870, base); ctx.lineTo(930, base); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const s2 = L(1), s3 = L(3), s4 = L(5), s5 = L(7), s6 = L(8), s7 = L(9);
    if (t < s2 + 0.1) coast(ctx, t, { z: lerp(1.0, 1.08, seg(t, 0, s2)), fresh: seg(t, E('fresh') - 0.3, E('fresh')), salty: seg(t, E('salty') - 0.3, E('salty')), look: t < E('salty') - 0.3 ? -0.7 : 0.7, mood: t > E('salty') ? 'worry' : 'o' });
    layerN(ctx, fade(s2, s3), c => mountain(c, t, { z: lerp(1.0, 1.25, ease(seg(t, E('rock') - 0.5, E('dissolves') + 0.5))), cx: 540, cy: lerp(960, 900, ease(seg(t, E('rock') - 0.5, E('dissolves')))), acid: seg(t, E('acidic') - 0.3, E('acidic') + 0.3), etch: seg(t, E('dissolves') - 0.3, E('dissolves') + 0.6), free: seg(t, E('dissolves'), E('minerals') + 0.5), flow: seg(t, E('minerals'), E('streams') + 1.2) * 1.6, stream: 0.4 + 0.6 * seg(t, E('streams') - 0.5, E('streams')) }), 0);
    layerN(ctx, fade(s3, s4), c => river(c, t, { z: lerp(1.05, 1.0, seg(t, s3, s4)), meter: seg(t, E('little') - 0.4, E('little')), sea: seg(t, E('sea') - 1.0, E('sea') + 0.3) }), 1);
    layerN(ctx, fade(s4, s5), c => cycle(c, t, { z: lerp(1.0, 1.05, seg(t, s4, s5)), sun: seg(t, E('sun') - 0.5, E('sun') + 1.2), vap: seg(t, E('lifts') - 0.3, E('lifts') + 0.3) * (1 - 0.6 * seg(t, E('cycle'), E('cycle') + 1)), stays: seg(t, E('stays') - 0.3, E('stays')), cloud: seg(t, E('vapour') + 0.3, E('falls') - 0.5), drift: seg(t, E('falls') - 1.2, E('falls')), rain: seg(t, E('falls') - 0.2, E('falls') + 0.3), loop: seg(t, E('cycle') - 0.3, E('cycle')), salt: seg(t, E('again') - 0.5, E('millions') + 1.0), meterA: seg(t, E('again') - 0.8, E('again') - 0.3) }), 2);
    layerN(ctx, fade(s5, s6), c => vent(c, t, { z: lerp(1.06, 1.0, seg(t, s5, s6)), vent: seg(t, E('vents') - 0.4, E('vents')), volc: seg(t, E('volcanoes') - 0.4, E('volcanoes')) }), 3);
    layerN(ctx, fade(s6, s7), c => glass(c, t, { z: 1.0, fill: seg(t, s6 - 0.2, E('litre') + 0.2), pile: seg(t, E('g35') - 0.6, E('g35') + 0.6), pour: seg(t, E('g35') - 0.8, E('g35') - 0.4) * (1 - seg(t, E('g35') + 0.6, E('g35') + 1)) }), 4);
    layerN(ctx, seg(t, s7 - 0.4, s7 + 0.1), c => land(c, t, { z: lerp(1.04, 1.0, out(seg(t, s7 - 0.4, TL.duration))), rise: seg(t, E('land') - 0.2, E('m150') + 0.3), ruler: seg(t, E('m150') - 0.4, E('m150')) }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'SLIGHTLY ACIDIC', C.cyan, onE('acidic') * till('dissolves'), 48);
    badge(ctx, 540, 1460, 'ROCK DISSOLVES', C.amber, onE('dissolves') * till('minerals'), 48);
    badge(ctx, 540, 1460, 'MINERALS', C.amber, off(3, onE('minerals')), 54);
    badge(ctx, 540, 1460, 'TOO LITTLE TO TASTE', C.cyan, off(4, onE('little')), 44);
    badge(ctx, 540, 1460, 'INTO THE SEA', C.cyan, off(5, onE('sea')), 50);
    badge(ctx, 540, 1460, 'VAPOUR LEAVES', C.cyan, onE('vapour') * till('stays'), 48);
    badge(ctx, 540, 1460, 'SALT STAYS', C.amber, onE('stays') * till('falls'), 52);
    badge(ctx, 540, 1460, 'FRESH RAIN', C.cyan, onE('falls') * till('millions'), 50);
    badge(ctx, 540, 1460, 'MILLIONS OF YEARS', C.amber, off(7, onE('millions')), 46);
    badge(ctx, 540, 1460, 'EVEN MORE', C.coral, off(8, onE('volcanoes')), 52);
    badge(ctx, 540, 1460, '35 GRAMS', C.amber, off(9, onE('g35')), 56);
    badge(ctx, 540, 1460, 'OVER 150 METRES', C.amber, onE('m150'), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
