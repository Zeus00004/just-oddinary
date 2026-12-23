// Scene module: "Imagine a day on Venus, longer than its year" — sets: Venus ground under a thick orange haze (a suited
// stickman, a dim smudge of Sun) → space: the cloud-banded planet, then a race of two rings (one spin vs one trip around
// the Sun: the year ring finishes first) → the ground at dawn: the Sun creeps up on the WEST side and drifts east; a day
// counter → hellish ground: heat shimmer, a lead ingot melting to a puddle, pressure arrows pressing down → the camera
// rises through the clouds to a mild golden cloud sea where a balloon city drifts.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Day longer than year', 'Welcome to Venus', 'One slow spin', 'One quick year', 'Sun rises in the west', 'Two sunrises a year', 'No picnics', 'Melts lead', 'Crushing air', 'Go higher', 'Mild up here', 'A city in the clouds'];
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
  const HAZE = '#E89A4A', GROUND = 1050;
  function suited(ctx, x, y, o) {
    const f = figure(ctx, x, y, Object.assign({ s: 0.95, body: C.mustard, rim: C.amber, rimSide: -1 }, o));
    // helmet bubble
    ctx.save(); ctx.strokeStyle = hexA('#DDEEFF', 0.75); ctx.lineWidth = 5; ctx.fillStyle = 'rgba(200,230,255,0.10)';
    ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 64 * (o.s || 0.95), 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 50 * (o.s || 0.95), -2.5, -1.9); ctx.stroke(); ctx.restore();
    return f;
  }
  // ---------- ground ----------
  function ground(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const heat = s.heat || 0;
    const g = ctx.createLinearGradient(0, -400, 0, GROUND); g.addColorStop(0, mix('#3A1E14', '#5A2A14', heat)); g.addColorStop(0.6, mix('#8A4A22', '#B0502A', heat)); g.addColorStop(1, mix('#C77A3A', '#E0703A', heat));
    ctx.fillStyle = g; ctx.fillRect(-800, -2600, W + 1600, GROUND + 2600);
    // sun smudge
    if (s.sun) { const [sx, sy] = s.sun; bloom(ctx, sx, sy, 300, '#FFE2A8', 0.55 * (s.sunA ?? 1)); bloom(ctx, sx, sy, 90, '#FFFFFF', 0.6 * (s.sunA ?? 1)); }
    // cloud ceiling
    ctx.save(); for (let k = 0; k < 6; k++) { const y = 380 + k * 40, dx = (t * (12 + k * 4)) % 400; ctx.globalAlpha = 0.22; ctx.fillStyle = k % 2 ? '#F2B25C' : '#D8843A';
      for (let x = -400 - dx; x < W + 400; x += 400) { ctx.beginPath(); ctx.ellipse(x, y, 260, 34, 0, 0, 7); ctx.fill(); } } ctx.restore();
    if (s.sun && s.sunDisc) { const [sx, sy] = s.sun; ctx.save(); ctx.globalAlpha = s.sunA ?? 1; bloom(ctx, sx, sy, 200, '#FFE2A8', 0.6); ctx.fillStyle = '#FFF3D6'; ctx.beginPath(); ctx.arc(sx, sy, 40, 0, 7); ctx.fill(); ctx.restore(); }
    // horizon labels
    if (s.dirs > 0) { txt(ctx, 'WEST', 150, GROUND - 60, 40, C.white, 'center', s.dirs); txt(ctx, 'EAST', 880, GROUND - 60, 40, C.white, 'center', s.dirs); }
    // ground
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1800); fg.addColorStop(0, mix('#5A3020', '#7A3418', heat)); fg.addColorStop(1, '#1A0C08'); ctx.fillStyle = fg; ctx.fillRect(-800, GROUND, W + 1600, 1000);
    ctx.fillStyle = mix('#4A2618', '#3A140C', heat); ctx.beginPath(); ctx.moveTo(-800, GROUND); for (let x = -800; x <= W + 800; x += 80) ctx.lineTo(x, GROUND - 14 - 20 * Math.abs(Math.sin(x * 0.013))); ctx.lineTo(W + 800, GROUND + 4); ctx.lineTo(-800, GROUND + 4); ctx.fill();
    // cracks glowing with heat
    if (heat > 0) { ctx.save(); ctx.strokeStyle = hexA('#FF6A2A', 0.7 * heat); ctx.lineWidth = 5; ctx.shadowColor = '#FF6A2A'; ctx.shadowBlur = 16; const r = mulberry(12);
      for (let k = 0; k < 7; k++) { let x = r() * W, y = GROUND + 30 + r() * 200; ctx.beginPath(); ctx.moveTo(x, y); for (let j = 0; j < 4; j++) { x += 30 + r() * 50; y += (r() - 0.5) * 40; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore();
      // shimmer
      ctx.save(); ctx.strokeStyle = hexA('#FFD2A0', 0.25 * heat); ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { const x0 = 120 + k * 150, ph = (t * 0.5 + k * 0.17) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.beginPath(); for (let j = 0; j < 12; j++) { const y = GROUND - 40 - ph * 300 - j * 16; ctx.lineTo(x0 + Math.sin(y * 0.06 + t * 4) * 10, y); } ctx.stroke(); } ctx.restore(); }
    // lead ingot melting
    if (s.lead > 0) { ctx.save(); ctx.globalAlpha = s.lead; const m = s.melt, lx = 760, ly = GROUND;
      ctx.fillStyle = mix('#8E98A8', '#C8D0DC', m); ctx.beginPath(); const h = 80 * (1 - m), w = 160 + 120 * m;
      ctx.moveTo(lx - w / 2, ly); ctx.quadraticCurveTo(lx - w / 2 + 10 * m, ly - h - 10 * m, lx - w / 2 + 30, ly - h); ctx.lineTo(lx + w / 2 - 30, ly - h); ctx.quadraticCurveTo(lx + w / 2 - 10 * m, ly - h - 10 * m, lx + w / 2, ly); ctx.closePath(); ctx.fill();
      if (m > 0.3) { bloom(ctx, lx, ly - 10, 160, '#FFB070', 0.4 * m); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(lx - 30, ly - h - 2, 40, 6, 0, 0, 7); ctx.fill(); }
      if (m < 0.2) txt(ctx, 'Pb', lx, ly - 40, 34, '#4A5468'); ctx.restore(); }
    // pressure arrows
    if (s.press > 0) { const r = mulberry(3); for (let k = 0; k < 6; k++) { const x = 160 + k * 140, ph = (t * 0.8 + r()) % 1, y = lerp(430, 900, ph);
      ctx.save(); ctx.globalAlpha = s.press * Math.sin(ph * Math.PI); arrow(ctx, x, y - 110, x, y, 1, '#FFE2C0'); ctx.restore(); }
      ctx.fillStyle = `rgba(30,10,4,${0.25 * s.press})`; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
    suited(ctx, s.fx || 360, GROUND + 10, { t, look: s.look ?? 0.4, mood: s.mood, armL: [110, 95], armR: s.point ? [-50, -40] : [70, 85], s: s.squash ? 0.95 : 0.95 });
    ctx.restore();
  }

  // ---------- space: globe + rings race ----------
  function venusGlobe(ctx, x, y, R, t, spin) {
    bloom(ctx, x, y, R * 2.2, '#F2C27A', 0.35);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R); g.addColorStop(0, '#FBE3B0'); g.addColorStop(0.6, '#E0A860'); g.addColorStop(1, '#8A5A2A');
    ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.globalAlpha = 0.25; for (let k = 0; k < 7; k++) { const yy = y - R + (k + 0.5) * 2 * R / 7, off = (t * 8 + k * 50) % (R * 2); ctx.fillStyle = k % 2 ? '#FFF2D8' : '#C8843A';
      ctx.beginPath(); ctx.ellipse(x - R + off, yy, R * 0.9, R * 0.07, 0.08, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x - 3 * R + off, yy, R * 0.9, R * 0.07, 0.08, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // surface marker (a little flag) rotating with the planet (backwards spin = right to left)
    if (spin !== null) { const a = spin; const mx = x + Math.sin(a) * R * 0.8, vis = Math.cos(a); if (vis > 0) { ctx.globalAlpha = vis; ctx.strokeStyle = C.white; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx, y + 20); ctx.lineTo(mx, y - 40); ctx.stroke(); ctx.fillStyle = C.cyan; ctx.fillRect(mx, y - 40, 34, 22); ctx.globalAlpha = 1; } }
    ctx.restore();
  }
  function ring(ctx, x, y, r, p, col, label, num, a) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(p)); ctx.stroke(); ctx.shadowBlur = 0;
    txt(ctx, num, x, y - 6, 46, C.white); txt(ctx, 'EARTH DAYS', x, y + 34, 18, '#AFC0D6'); txt(ctx, label, x, y + r + 50, 34, col);
    if (p >= 1) { ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x + r * 0.72, y - r * 0.72, 22, 0, 7); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.moveTo(x + r * 0.72 - 10, y - r * 0.72); ctx.lineTo(x + r * 0.72 - 2, y - r * 0.72 + 8); ctx.lineTo(x + r * 0.72 + 11, y - r * 0.72 - 8); ctx.stroke(); }
    ctx.restore();
  }
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04070F'); g.addColorStop(1, '#0E1828'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const r = mulberry(31); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 150; i++) { ctx.globalAlpha = 0.2 + r() * 0.5; ctx.beginPath(); ctx.arc(-300 + r() * 1700, -300 + r() * 2500, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const gy = lerp(760, 520, s.up), gr = lerp(300, 170, s.up);
    venusGlobe(ctx, 540, gy, gr, t, s.spinA > 0 ? -s.spin * Math.PI * 2 : null);
    if (s.spinA > 0) { ctx.save(); ctx.globalAlpha = s.spinA; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.ellipse(540, gy, gr + 40, 40, 0, 0.15, Math.PI - 0.15); ctx.stroke();
      // arrow head pointing left (backwards spin)
      ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.moveTo(540 - gr - 52, gy + 8); ctx.lineTo(540 - gr - 20, gy - 6); ctx.lineTo(540 - gr - 22, gy + 30); ctx.fill(); ctx.restore(); }
    ring(ctx, 300, 770, 110, s.pSpin, C.cyan, 'ONE SPIN', String(Math.round(s.dSpin)), s.ringA);
    ring(ctx, 780, 770, 110, s.pYear, C.amber, 'ONE YEAR', String(Math.round(s.dYear)), s.yearA);
    ctx.restore();
  }

  // ---------- above the clouds ----------
  function above(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A2440'); g.addColorStop(0.45, '#6A4A5A'); g.addColorStop(0.7, '#E8A060'); g.addColorStop(1, '#F2C27A'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 860, 640, 420, '#FFE2A8', 0.7); ctx.fillStyle = '#FFF3D6'; ctx.beginPath(); ctx.arc(860, 640, 46, 0, 7); ctx.fill();
    // cloud sea
    for (let k = 0; k < 5; k++) { const y = 960 + k * 70, dx = (t * (20 + k * 10)) % 360; ctx.fillStyle = mix('#F7D9A8', '#D88A48', k / 5);
      for (let x = -400 - dx; x < W + 400; x += 360) { ctx.beginPath(); ctx.ellipse(x, y, 230, 60, 0, 0, 7); ctx.fill(); } ctx.fillRect(-800, y, W + 1600, 80); }
    // balloon city
    if (s.city > 0) {
      const cx = lerp(560, 600, seg(t, L(11), TL.duration)) + Math.sin(t * 0.8) * 8, cy = lerp(1300, 700, out(s.city)) + Math.sin(t * 1.1) * 6;
      ctx.save(); ctx.globalAlpha = clamp(s.city * 2);
      bloom(ctx, cx, cy - 150, 360, C.cyan, 0.25 * s.breathe);
      const bg = ctx.createRadialGradient(cx - 60, cy - 220, 20, cx, cy - 150, 200); bg.addColorStop(0, '#F4FBFF'); bg.addColorStop(1, '#9CC8E8');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(cx, cy - 150, 220, 170, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(60,90,130,0.35)'; ctx.lineWidth = 3; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(cx, cy - 150, Math.abs(k) * 55 + 1, 170, 0, 0, 7); ctx.stroke(); }
      if (s.breathe > 0) { txt(ctx, 'O\u2082 + N\u2082', cx, cy - 150, 44, '#2A5A8A', 'center', s.breathe); }
      ctx.strokeStyle = '#5A6A80'; ctx.lineWidth = 4; for (const dx of [-150, -60, 60, 150]) { ctx.beginPath(); ctx.moveTo(cx + dx * 0.9, cy - 30); ctx.lineTo(cx + dx, cy + 40); ctx.stroke(); }
      rr(ctx, cx - 200, cy + 40, 400, 26, 12); ctx.fillStyle = '#33465F'; ctx.fill();
      const r = mulberry(7); for (let k = 0; k < 7; k++) { const bw = 36 + r() * 20, bh = 40 + r() * 70, bx = cx - 180 + k * 52; ctx.fillStyle = '#22324A'; ctx.fillRect(bx, cy + 40 - bh, bw, bh);
        ctx.fillStyle = hexA(C.amber, 0.85); for (let yy = cy + 48 - bh; yy < cy + 30; yy += 18) if (r() > 0.4) ctx.fillRect(bx + 8, yy, 8, 8); }
      ctx.restore();
    }
    // the stickman on a small gondola platform, left
    const py = 1010 + Math.sin(t * 1.3) * 5;
    rr(ctx, 140, py, 300, 22, 10); ctx.fillStyle = '#33465F'; ctx.fill();
    ctx.strokeStyle = '#5A6A80'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(150, py); ctx.lineTo(290, 560); ctx.lineTo(430, py); ctx.stroke();
    bloom(ctx, 290, 520, 140, '#BFE8FF', 0.3); ctx.fillStyle = '#CFE4F4'; ctx.beginPath(); ctx.ellipse(290, 480, 120, 90, 0, 0, 7); ctx.fill();
    suited(ctx, 290, py, { t, look: 0.7, mood: 'smile', rim: C.cyan, rimSide: 1, armL: [110, 95], armR: s.point ? [-30, -30] : [70, 85], s: 0.8 });
    ctx.restore();
  }

  function draw(ctx, t) {
    const aS = seg(t, E('venus') - 0.5, E('venus')), aG = seg(t, L(4) - 0.4, L(4) + 0.1), aH = seg(t, L(6) - 0.4, L(6) + 0.1), aA = seg(t, L(10) - 0.5, L(10) + 0.1);
    if (aS < 1) ground(ctx, t, { z: lerp(1.0, 1.1, seg(t, 0, L(1))), sun: [700, 620], sunA: 0.6, look: 0.4, mood: t > E('longer') ? 'o' : 'flat' });
    layerN(ctx, aS * (1 - aG), c => {
      const race = seg(t, E('circles') - 0.2, E('d225') + 0.4);       // both rings run together during line 3
      const pre = seg(t, E('d243') - 0.2, E('once') + 0.2);           // spin ring shows its full number first
      const dYear = 225 * race, dSpin = t < E('circles') - 0.2 ? 243 * pre : 225 * race;
      space(c, t, { z: lerp(1.15, 1.0, ease(seg(t, E('venus') - 0.5, L(2)))), up: ease(seg(t, L(2) - 0.3, L(2) + 0.5)), spinA: seg(t, E('spin') - 0.3, E('spin')), spin: seg(t, E('spin'), L(4)) * 0.6,
        ringA: seg(t, E('d243') - 0.3, E('d243')), pSpin: dSpin / 243, dSpin: t < E('circles') - 0.2 ? 243 * pre : dSpin, yearA: seg(t, E('circles') - 0.3, E('circles')), pYear: dYear / 225, dYear });
    }, 0);
    layerN(ctx, aG * (1 - aH), c => {
      const p = seg(t, E('west') - 0.9, L(6) - 0.3); const sx = lerp(130, 900, p), sy = GROUND - 20 - Math.sin(p * Math.PI) * 520;
      ground(c, t, { z: 1.0, sun: [sx, sy], sunA: seg(t, E('west') - 1.0, E('west') - 0.3), dirs: seg(t, E('west') - 0.3, E('west')), sunDisc: 1, look: lerp(-0.8, 0.8, p), mood: 'o', fx: 540 });
    }, 1);
    layerN(ctx, aH * (1 - aA), c => {
      const rise = ease(seg(t, E('higher') - 0.2, L(10) + 0.2));
      ground(c, t, { z: 1.0 + 0.08 * seg(t, L(6), L(9)), cy: 960 - rise * 1400, heat: seg(t, L(6) + 0.3, E('d465') + 0.3), lead: seg(t, E('d465'), E('d465') + 0.4), melt: seg(t, E('lead') - 0.3, E('lead') + 1.0),
        press: seg(t, E('presses') - 0.3, E('presses') + 0.2) * (1 - seg(t, E('higher') - 0.4, E('higher'))), look: 0.6, mood: t > E('presses') ? 'worry' : t > E('d465') ? 'o' : 'flat', point: t > E('higher') - 0.2, sun: [700, 560], sunA: 0.4 });
      if (rise > 0) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = rise; for (let k = 0; k < 6; k++) { const y = ((k * 380 + rise * 2400) % 2300) - 200; c.fillStyle = k % 2 ? '#F2C27A' : '#E89A4A'; c.beginPath(); c.ellipse(540 + (k % 3 - 1) * 260, y, 520, 140, 0, 0, 7); c.fill(); } c.restore(); }
    }, 2);
    layerN(ctx, aA, c => above(c, t, { z: lerp(1.0, 1.06, seg(t, L(10), TL.duration)), city: seg(t, E('balloon') - 0.6, E('balloon') + 1.2), breathe: seg(t, E('breathe') - 0.2, E('breathe') + 0.3) * (1 - seg(t, E('city') - 0.2, E('city') + 0.3)), point: t > E('balloon') }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'ONE DAY', C.cyan, on('day') * till('longer'), 48);
    badge(ctx, 540, 1460, 'DAY LONGER THAN YEAR', C.amber, off(1, on('longer')), 42);
    badge(ctx, 540, 1460, 'VENUS', C.amber, off(2, on('venus')), 52);
    badge(ctx, 540, 1460, '243 DAYS TO SPIN ONCE', C.cyan, off(3, on('d243')), 42);
    badge(ctx, 540, 1460, '225 DAYS PER YEAR', C.amber, off(4, on('d225')), 44);
    badge(ctx, 540, 1460, 'SPINS BACKWARDS', C.cyan, on('backwards') * till('west'), 46);
    badge(ctx, 540, 1460, 'RISES IN THE WEST', C.amber, off(5, on('west')), 46);
    badge(ctx, 540, 1460, '117 EARTH DAYS', C.cyan, on('d117') * till('two'), 46);
    badge(ctx, 540, 1460, 'ABOUT TWO SUNRISES A YEAR', C.amber, off(6, on('two')), 38);
    badge(ctx, 540, 1460, '465\u00B0C', C.coral, on('d465') * till('lead'), 56);
    badge(ctx, 540, 1460, 'MELTS LEAD', C.coral, off(8, on('lead')), 50);
    badge(ctx, 540, 1460, '90 TIMES EARTH\u2019S PRESSURE', C.coral, off(9, on('ninety')), 40);
    badge(ctx, 540, 1460, '50 KM UP', C.cyan, on('fifty') * till('mild'), 50);
    badge(ctx, 540, 1460, 'MILD', C.amber, on('mild') * till('pressure'), 52);
    badge(ctx, 540, 1460, 'EARTH-LIKE PRESSURE', C.cyan, off(11, on('pressure')), 44);
    badge(ctx, 540, 1460, 'OUR AIR FLOATS', C.cyan, on('float') * till('city'), 46);
    badge(ctx, 540, 1460, 'A CITY IN THE CLOUDS', C.amber, on('city'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
