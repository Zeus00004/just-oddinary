// Scene module: "How Henrietta Leavitt measured the universe" — sets: 1900s observatory office at night (a row of women
// at desks under lamps, a dome through the window; push-in on Leavitt's desk) → glass plate on a lightbox (dark star dots,
// a magnifier, some dots pulsing, circled) → night sky with the Small Magellanic Cloud (all its stars the same distance
// from Earth) → chart: brighter stars pulse slower; a stopwatch reads off the true brightness → near vs far star of equal
// true brightness, a glowing tape measure → mountain dome aimed at Andromeda; a pulsing star found; map of our galaxy
// and Andromeda far beyond → zoom out to a sky full of galaxies; her empty desk under the lamp.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A ruler for space', 'Henrietta Leavitt', 'Photos of the sky', 'Stars that pulse', 'One far-off cloud', 'The pattern', 'Time the pulse', 'Then: distance', 'A tape measure', 'Andromeda', 'Another galaxy', 'A bigger universe'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  const GROUND = 1150, STAR = '#FFE9B8';
  const pulse = (t, per, ph = 0) => 0.5 + 0.5 * Math.sin(2 * Math.PI * (t / per + ph));
  function star(ctx, x, y, r, a, col = STAR) {
    if (a <= 0) return; bloom(ctx, x, y, r * 5, col, 0.5 * a);
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  function skyBg(ctx, seed = 3, n = 160, a = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050913'); g.addColorStop(1, '#0F1B2D');
    ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const r = mulberry(seed); ctx.fillStyle = C.white;
    for (let i = 0; i < n; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.5); ctx.beginPath(); ctx.arc(-300 + r() * (W + 600), -300 + r() * (H + 600), 0.8 + r() * 2.2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function galaxy(ctx, x, y, rx, ry, rot, a, col = '#CFC4FF', seed = 1) {
    if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, hexA('#FFF3D6', 0.95)); g.addColorStop(0.25, hexA(col, 0.55)); g.addColorStop(1, hexA(col, 0));
    ctx.scale(1, ry / rx); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill();
    const r = mulberry(seed); ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 40; i++) { const an = r() * 7, d = Math.sqrt(r()) * rx * 0.9; ctx.globalAlpha = a * r() * 0.8; ctx.beginPath(); ctx.arc(Math.cos(an) * d, Math.sin(an) * d, 1.5 + r() * 2, 0, 7); ctx.fill(); }
    ctx.restore();
  }

  // ---------- set A: observatory office ----------
  function office(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#1A2538');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // tall window with the dome and stars
    rr(ctx, 620, 360, 320, 440, 14); ctx.fillStyle = '#081226'; ctx.fill();
    ctx.save(); rr(ctx, 620, 360, 320, 440, 14); ctx.clip(); const r = mulberry(8); ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.3 + r() * 0.6; ctx.beginPath(); ctx.arc(620 + r() * 320, 360 + r() * 300, 1 + r() * 2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.fillStyle = '#1E2A3C'; ctx.beginPath(); ctx.arc(780, 800, 150, Math.PI, 0); ctx.fill(); ctx.fillRect(630, 790, 300, 20);
    ctx.fillStyle = '#2E3D52'; ctx.fillRect(770, 650, 22, 150); ctx.restore();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 14; rr(ctx, 620, 360, 320, 440, 14); ctx.stroke(); ctx.fillStyle = '#2A3A50'; ctx.fillRect(773, 360, 12, 440);
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // back row of colleagues (smaller, dimmer)
    const back = [[150, C.violet], [380, C.teal], [880, C.mustard]];
    for (const [x, col] of back) {
      bloom(ctx, x + 70, 880, 200, C.amber, 0.35);
      figure(ctx, x, GROUND - 120, { s: 0.6, body: col, rim: C.amber, rimSide: -1, t, pose: 'sit', look: 0.6, mood: 'flat', armL: [110, 95], armR: [20, 40] });
      ctx.fillStyle = '#2B2420'; rr(ctx, x - 20, GROUND - 175, 200, 18, 6); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(x, GROUND - 157, 160, 40);
    }
    // Leavitt's desk front
    bloom(ctx, 640, 960, 380, C.amber, 0.55);
    ctx.fillStyle = '#33465F'; ctx.fillRect(720, 880, 8, 80); ctx.beginPath(); ctx.moveTo(690, 890); ctx.lineTo(760, 890); ctx.lineTo(740, 860); ctx.lineTo(710, 860); ctx.fill();
    figure(ctx, 380, GROUND + 40, { s: 0.95, body: C.coral, rim: C.amber, rimSide: -1, t, pose: 'sit', face: 1, look: s.look, mood: s.mood, armL: [100, 80], armR: [10, 30] });
    ctx.fillStyle = '#2B2420'; rr(ctx, 360, 960, 560, 26, 8); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(390, 986, 500, 200);
    // glass plate + magnifier on the desk
    ctx.save(); ctx.translate(620, 955); ctx.scale(1, 0.35); rr(ctx, -90, -110, 180, 220, 6); ctx.fillStyle = hexA('#DDE6F0', 0.55); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#8A7050'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(560, 905, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(585, 930); ctx.lineTo(620, 960); ctx.stroke();
    ctx.restore();
  }

  // ---------- set B: glass plate ----------
  const PL = (() => { const r = mulberry(31); return Array.from({ length: 140 }, (_, i) => ({ x: 230 + r() * 620, y: 470 + r() * 640, s: 2 + r() * 7, v: i % 23 === 5 || i % 31 === 7, per: 0.9 + r() * 1.4, ph: r() })); })();
  function plate(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#070B14'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 790, 700, '#DDEBFF', 0.25);
    rr(ctx, 180, 420, 720, 740, 12); ctx.fillStyle = '#C8D4E4'; ctx.fill(); ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 8; ctx.stroke();
    // negative plate: stars are dark dots
    for (const p of PL) {
      const k = p.v && s.var > 0 ? 1 + 0.9 * s.var * (pulse(t, p.per, p.ph) - 0.5) : 1;
      ctx.fillStyle = '#1A1F28'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * k, 0, 7); ctx.fill();
      if (p.v && s.circle > 0) { ctx.save(); ctx.globalAlpha = s.circle; ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(p.x, p.y, 22, 0, 7); ctx.stroke(); ctx.restore(); }
    }
    // magnifier sweeping
    const mx = 540 + 220 * Math.sin(t * 0.7), my = 760 + 160 * Math.cos(t * 0.5);
    ctx.save(); ctx.globalAlpha = s.mag; ctx.strokeStyle = '#8A7050'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(mx, my, 110, 0, 7); ctx.stroke();
    ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(mx + 78, my + 78); ctx.lineTo(mx + 190, my + 190); ctx.stroke();
    ctx.fillStyle = hexA('#FFFFFF', 0.08); ctx.beginPath(); ctx.arc(mx, my, 104, 0, 7); ctx.fill(); ctx.restore();
    ctx.restore();
  }

  // ---------- set C: the Small Magellanic Cloud ----------
  const SMC = (() => { const r = mulberry(12); return Array.from({ length: 70 }, () => { const a = r() * 7, d = Math.sqrt(r()) * 1; return { x: Math.cos(a) * d * 230, y: Math.sin(a) * d * 120, s: 1.5 + r() * 3, v: r() < 0.18, per: 0.8 + r() * 1.6, ph: r() }; }); })();
  function cloud(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy);
    skyBg(ctx, 5, 180);
    const cx = 560, cy = 560;
    galaxy(ctx, cx, cy, 300, 170, -0.25, 0.8, '#B8C8FF', 4);
    for (const p of SMC) { const b = p.v ? 0.35 + 0.65 * pulse(t, p.per, p.ph) : 0.6; star(ctx, cx + p.x, cy + p.y, p.s * (p.v ? 1.4 : 1), b * s.stars); }
    // Earth and equal-length distance lines
    const ex = 540, ey = 1080;
    if (s.lines > 0) {
      ctx.save(); ctx.globalAlpha = s.lines; ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.setLineDash([10, 14]); ctx.lineDashOffset = -t * 40;
      for (const p of SMC.filter(q => q.v).slice(0, 6)) { ctx.beginPath(); ctx.moveTo(ex, ey - 30); ctx.lineTo(cx + p.x, cy + p.y); ctx.stroke(); }
      ctx.restore();
    }
    ctx.fillStyle = '#2E6BD8'; ctx.beginPath(); ctx.arc(ex, ey, 30, 0, 7); ctx.fill(); bloom(ctx, ex, ey, 120, C.cyan, 0.4);
    ctx.restore();
  }

  // ---------- set D: the chart ----------
  const PTS = [[0.12, 0.18], [0.2, 0.26], [0.3, 0.37], [0.38, 0.42], [0.48, 0.52], [0.58, 0.6], [0.66, 0.66], [0.76, 0.75], [0.86, 0.83]];
  function chart(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createRadialGradient(540, 760, 80, 540, 760, 1100); g.addColorStop(0, '#17263C'); g.addColorStop(1, '#060A12'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const x0 = 200, x1 = 900, y0 = 1080, y1 = 430;
    ctx.strokeStyle = hexA(C.white, 0.7); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
    ctx.fillStyle = C.white; ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('SLOWER PULSE  \u2192', (x0 + x1) / 2, y0 + 60);
    ctx.save(); ctx.translate(x0 - 40, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('BRIGHTER  \u2192', 0, 0); ctx.restore();
    PTS.forEach(([px, py], k) => {
      const a = clamp(s.pts * PTS.length - k), x = lerp(x0, x1, px), y = lerp(y0, y1, py), per = 0.5 + px * 2.2;
      star(ctx, x, y, (5 + py * 12) * (0.75 + 0.35 * pulse(t, per, k * 0.13)), a * (0.5 + 0.5 * py));
    });
    if (s.line > 0) { ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath();
      ctx.moveTo(lerp(x0, x1, 0.08), lerp(y0, y1, 0.14)); ctx.lineTo(lerp(lerp(x0, x1, 0.08), lerp(x0, x1, 0.92), s.line), lerp(lerp(y0, y1, 0.14), lerp(y0, y1, 0.88), s.line)); ctx.stroke(); ctx.restore(); }
    // read-off: stopwatch time → up to the line → across to brightness
    if (s.read > 0) {
      const px = 0.62, py = 0.14 + (0.88 - 0.14) * (px - 0.08) / 0.84, X = lerp(x0, x1, px), Y = lerp(y0, y1, py);
      const k1 = clamp(s.read * 2), k2 = clamp(s.read * 2 - 1);
      ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, lerp(y0, Y, k1)); if (k2 > 0) { ctx.moveTo(X, Y); ctx.lineTo(lerp(X, x0, k2), Y); } ctx.stroke(); ctx.restore();
      if (k2 >= 1) star(ctx, x0, Y, 12, 1, C.cyan);
    }
    ctx.restore();
  }

  // ---------- set E: near vs far, tape measure ----------
  function tape(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    skyBg(ctx, 9, 120);
    // observer on the left (small hill)
    ctx.fillStyle = '#0B1220'; ctx.beginPath(); ctx.ellipse(180, 1260, 380, 140, 0, Math.PI, 0); ctx.fill();
    figure(ctx, 190, 1140, { s: 0.7, body: C.coral, rim: STAR, rimSide: 1, t, look: 1, mood: s.mood, armL: [110, 95], armR: [-30, -30] });
    const per = 1.6;
    star(ctx, 470, 560, 22 * (0.8 + 0.3 * pulse(t, per)), s.near);
    star(ctx, 880, 470, 7 * (0.8 + 0.3 * pulse(t, per)), s.far * 0.75);
    if (s.tape > 0) {
      const x1 = lerp(260, 870, out(s.tape)), y1 = lerp(980, 490, out(s.tape));
      ctx.save(); ctx.strokeStyle = '#E8C060'; ctx.lineWidth = 26; ctx.lineCap = 'butt'; ctx.shadowColor = C.amber; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.moveTo(260, 980); ctx.lineTo(x1, y1); ctx.stroke(); ctx.shadowBlur = 0;
      const an = Math.atan2(y1 - 980, x1 - 260), len = Math.hypot(x1 - 260, y1 - 980); ctx.translate(260, 980); ctx.rotate(an);
      ctx.strokeStyle = '#3A2A10'; ctx.lineWidth = 3; for (let d = 20; d < len; d += 30) { ctx.beginPath(); ctx.moveTo(d, -13); ctx.lineTo(d, d % 150 < 30 ? 6 : -2); ctx.stroke(); }
      ctx.restore();
      ctx.save(); rr(ctx, 210, 940, 90, 80, 14); ctx.fillStyle = '#C9A24A'; ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set F: Hubble's telescope and Andromeda ----------
  function dome(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    skyBg(ctx, 14, 170);
    galaxy(ctx, 720, 520, 260, 80, -0.5, s.and, '#D8C8FF', 7);
    if (s.cep > 0) { const p = pulse(t, 1.2); star(ctx, 640, 560, 6 + 6 * p, s.cep); ctx.save(); ctx.globalAlpha = s.cep; ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(640, 560, 40, 0, 7); ctx.stroke(); ctx.restore(); }
    // mountain + dome
    ctx.fillStyle = '#0A111D'; ctx.beginPath(); ctx.moveTo(-200, 1300); ctx.lineTo(260, 980); ctx.lineTo(520, 1080); ctx.lineTo(1300, 1300); ctx.lineTo(1300, 2000); ctx.lineTo(-200, 2000); ctx.fill();
    ctx.fillStyle = '#26354A'; ctx.beginPath(); ctx.arc(300, 1000, 150, Math.PI, 0); ctx.fill(); ctx.fillRect(150, 1000, 300, 120);
    ctx.save(); ctx.translate(300, 930); ctx.rotate(-0.75); ctx.fillStyle = '#3A4A60'; rr(ctx, -20, -170, 40, 180, 8); ctx.fill(); ctx.restore();
    bloom(ctx, 300, 1060, 160, C.amber, 0.4); ctx.fillStyle = '#F2B25C'; rr(ctx, 280, 1050, 40, 70, 18); ctx.fill();
    figure(ctx, 560, 1160, { s: 0.62, body: C.violet, rim: '#D8C8FF', rimSide: 1, t, look: 0.9, mood: s.mood, armL: [110, 95], armR: [-50, -40] });
    ctx.restore();
  }
  function map(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    skyBg(ctx, 18, 220, 0.8);
    // our galaxy (left) and Andromeda (right) far away
    const gx = 260, ax = 860;
    galaxy(ctx, gx, 760, 180, 70, 0.15, 1, '#B8C8FF', 2);
    ctx.save(); ctx.globalAlpha = s.edge; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.ellipse(gx, 760, 200, 90, 0.15, 0, 7); ctx.stroke(); ctx.restore();
    galaxy(ctx, ax, 600, 150, 55, -0.5, s.and, '#D8C8FF', 7);
    if (s.far > 0) {
      const x = lerp(gx + 210, ax - 160, out(s.far)); ctx.save(); ctx.strokeStyle = '#E8C060'; ctx.lineWidth = 18; ctx.shadowColor = C.amber; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(gx + 210, 740); ctx.lineTo(x, lerp(740, 620, out(s.far))); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  function deep(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    skyBg(ctx, 22, 260);
    const r = mulberry(40);
    for (let i = 0; i < 26; i++) { const x = r() * W, y = 330 + r() * 900, sz = 30 + r() * 70; galaxy(ctx, x, y, sz, sz * (0.3 + r() * 0.5), r() * 3, clamp(s.gal * 26 - i) * 0.9, r() > 0.5 ? '#D8C8FF' : '#FFD8B0', 50 + i); }
    ctx.restore();
  }
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#080D18'); g.addColorStop(1, '#141E30'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 640, 860, 520, C.amber, 0.55);
    ctx.fillStyle = '#33465F'; ctx.fillRect(700, 760, 10, 160); ctx.beginPath(); ctx.moveTo(650, 770); ctx.lineTo(760, 770); ctx.lineTo(730, 720); ctx.lineTo(680, 720); ctx.fill();
    ctx.fillStyle = '#2B2420'; rr(ctx, 160, 920, 760, 34, 8); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(190, 954, 700, 300);
    ctx.save(); ctx.translate(460, 900); ctx.scale(1, 0.35); rr(ctx, -150, -170, 300, 340, 8); ctx.fillStyle = hexA('#DDE6F0', 0.6); ctx.fill();
    ctx.fillStyle = '#1A1F28'; const r = mulberry(5); for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(-130 + r() * 260, -150 + r() * 300, 3 + r() * 6, 0, 7); ctx.fill(); } ctx.restore();
    // empty chair
    ctx.fillStyle = '#241C18'; rr(ctx, 300, 1000, 160, 26, 8); ctx.fill(); ctx.fillRect(300, 820, 22, 200); ctx.fillRect(310, 1026, 16, 150); ctx.fillRect(436, 1026, 16, 150);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aPlate = seg(t, L(2) - 0.4, L(2) + 0.1), aCloud = seg(t, L(4) - 0.4, L(4) + 0.1), aChart = seg(t, L(5) - 0.4, L(5) + 0.1);
    const aTape = seg(t, L(7) - 0.4, L(7) + 0.1), aDome = seg(t, L(9) - 0.4, L(9) + 0.1), aMap = seg(t, L(10) - 0.4, L(10) + 0.1);
    const aDeep = seg(t, L(11) - 0.4, L(11) + 0.1), aDesk = seg(t, E('never') - 0.5, E('never') - 0.1);
    if (aPlate < 1) {
      const k = ease(seg(t, L(1) - 0.2, L(2)));
      office(ctx, t, { z: lerp(1.0, 1.45, k) + 0.04 * seg(t, 0, L(1)), cx: lerp(540, 560, k), cy: lerp(880, 930, k), look: t > E('computers') ? 0.2 : 0.7, mood: t > E('measure') && t < L(1) ? 'smile' : 'flat' });
    }
    layerN(ctx, aPlate * (1 - aCloud), c => plate(c, t, { z: lerp(1.0, 1.12, seg(t, L(2), L(4))), var: seg(t, E('pulse') - 0.3, E('pulse') + 0.4), circle: seg(t, E('brightening') - 0.2, E('brightening') + 0.3), mag: 1 - seg(t, E('thousand') - 0.3, E('thousand')) * 0.7 }), 0);
    layerN(ctx, aCloud * (1 - aChart), c => cloud(c, t, { z: lerp(1.25, 1.0, ease(seg(t, L(4), E('distant') + 0.5))), cy: lerp(620, 800, ease(seg(t, E('distant'), E('same')))), stars: 1, lines: seg(t, E('same') - 0.4, E('same') + 0.4) }), 1);
    layerN(ctx, aChart * (1 - aTape), c => chart(c, t, { z: lerp(1.0, 1.06, seg(t, L(5), L(7))), pts: seg(t, L(5), E('slower') + 0.3), line: seg(t, E('slower') - 0.1, E('slower') + 0.8), read: seg(t, E('time') - 0.1, E('really') + 0.3), watch: 0 }), 2);
    layerN(ctx, aTape * (1 - aDome), c => tape(c, t, { z: lerp(1.0, 1.08, seg(t, L(7), L(9))), near: seg(t, L(7) - 0.2, L(7) + 0.3), far: seg(t, E('looks') - 0.4, E('looks') + 0.2), tape: seg(t, E('far') - 0.3, E('tape') + 0.4), mood: t > E('tape') ? 'smile' : 'flat' }), 3);
    layerN(ctx, aDome * (1 - aMap), c => dome(c, t, { z: lerp(1.0, 1.12, seg(t, L(9), L(10))), and: seg(t, E('andromeda') - 1.2, E('andromeda')) * 0.8 + 0.2, cep: seg(t, E('andromeda') - 0.1, E('andromeda') + 0.4), mood: t > E('andromeda') ? 'o' : 'flat' }), 4);
    layerN(ctx, aMap * (1 - aDeep), c => map(c, t, { z: lerp(1.15, 1.0, ease(seg(t, L(10), E('whole')))), edge: seg(t, E('edge') - 0.3, E('edge') + 0.3), far: seg(t, E('beyond') - 0.3, E('whole')), and: 1 }), 5);
    layerN(ctx, aDeep * (1 - aDesk), c => deep(c, t, { z: lerp(1.3, 1.0, ease(seg(t, L(11) - 0.3, E('never')))), gal: seg(t, L(11), E('bigger') + 0.6) }), 6);
    layerN(ctx, aDesk, c => desk(c, t, { z: lerp(1.0, 1.1, seg(t, E('never'), TL.duration)) }), 7);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 470, 'A CENTURY AGO', C.amber, on('century') * till('cents'), 44);
    badge(ctx, 540, 470, 'CENTS AN HOUR', C.coral, on('cents') * till('measure'), 46);
    badge(ctx, 540, 470, 'MEASURE THE UNIVERSE', C.cyan, off(1, on('measure')), 42);
    badge(ctx, 540, 470, 'HENRIETTA LEAVITT', C.amber, on('name', 0.25) * till('harvard'), 44);
    badge(ctx, 540, 470, 'HARVARD OBSERVATORY', C.white, on('harvard') * till('computers'), 42);
    badge(ctx, 540, 470, 'HUMAN COMPUTERS', C.cyan, off(2, on('computers')), 44);
    badge(ctx, 540, 1460, 'GLASS PHOTOS', C.white, on('glass') * till('changed'), 44);
    badge(ctx, 540, 1460, 'STARS THAT CHANGE', C.amber, off(3, on('changed')), 44);
    badge(ctx, 540, 1460, '1,000+ STARS', C.amber, off(4, on('thousand')), 46);
    badge(ctx, 540, 470, 'SMALL MAGELLANIC CLOUD', C.cyan, on('magellanic', 0.25) * till('same'), 38);
    badge(ctx, 540, 1460, 'SAME DISTANCE', C.cyan, off(5, on('same')), 46);
    badge(ctx, 540, 1460, 'BRIGHTER = SLOWER', C.amber, off(6, on('slower', 0.25)), 46);
    badge(ctx, 540, 1460, 'TIME THE PULSE', C.cyan, on('time') * till('really'), 46);
    badge(ctx, 540, 1460, 'TRUE BRIGHTNESS', C.amber, off(7, on('really')), 46);
    badge(ctx, 470, 400, 'NEAR', C.white, off(8, on('compare')) * (t < E('far') - 0.2 ? 1 : 0), 40);
    badge(ctx, 800, 360, 'LOOKS DIMMER', C.white, on('looks') * till('far'), 38);
    badge(ctx, 540, 1460, 'HOW FAR', C.amber, off(8, on('far')), 50);
    badge(ctx, 540, 1460, 'TAPE MEASURE', C.amber, off(9, on('tape')), 48);
    badge(ctx, 540, 1460, '1920s', C.amber, on('y1920s') * till('hubble'), 50);
    badge(ctx, 540, 1460, 'EDWIN HUBBLE', C.white, on('hubble', 0.25) * till('andromeda'), 46);
    badge(ctx, 540, 1460, 'ANDROMEDA', '#D8C8FF', off(10, on('andromeda')), 48);
    badge(ctx, 300, 1000, 'OUR GALAXY', C.cyan, off(11, on('edge')), 36);
    badge(ctx, 540, 1460, 'ANOTHER GALAXY', C.amber, off(11, on('other')), 46);
    badge(ctx, 540, 1460, 'VASTLY BIGGER', C.cyan, on('bigger') * till('never'), 46);
    badge(ctx, 540, 1460, 'SHE NEVER SAW IT', C.coral, on('never'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
