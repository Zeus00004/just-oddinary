// Scene module: "Why stars twinkle but planets don't" — sets: hilltop at night, the stickman looks up at a twinkling star and
// a steady planet → space: a straight beam of starlight crossing the dark toward Earth's thin glowing air → close-up of the
// air: warm and cool pockets drift like wobbly lenses and the beam wiggles → split comparison: a star as one point that jumps
// and flickers vs a planet as a tiny disc of many points whose wobbles cancel; brightness traces below (jagged vs flat) →
// a mountaintop observatory dome above the clouds and a telescope in orbit.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Twinkle vs steady', 'Years of straight line', 'Then: our air', 'Wobbling air', 'One point of light', 'A tiny disc',
    'Wobbles cancel', 'Above the air'];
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
  // deterministic pseudo-noise
  const nz = (t, k) => Math.sin(t * 13.1 + k * 1.7) * 0.5 + Math.sin(t * 23.7 + k * 4.1) * 0.3 + Math.sin(t * 41.3 + k * 2.9) * 0.2;
  function stars(ctx, a, seed = 3, y1 = 1000) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < 110; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.55); ctx.beginPath(); ctx.arc(r() * W, r() * y1, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  function sparkle(ctx, x, y, r, col, a = 1) {
    if (a <= 0) return; bloom(ctx, x, y, r * 6, col, 0.5 * a);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = r * 0.35; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.moveTo(x - r * 3, y); ctx.lineTo(x + r * 3, y); ctx.moveTo(x, y - r * 3); ctx.lineTo(x, y + r * 3); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  function planetDot(ctx, x, y, r, a = 1) { bloom(ctx, x, y, r * 5, '#FFD9A0', 0.45 * a); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFE8C4'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }

  // ---------- hilltop ----------
  function hill(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const sky = ctx.createLinearGradient(0, -300, 0, 1200); sky.addColorStop(0, '#08101E'); sky.addColorStop(1, '#1A2C46'); ctx.fillStyle = sky; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    stars(ctx, 1, 7);
    // the twinkling star
    const tw = 0.55 + 0.45 * nz(t, 1), jx = nz(t * 0.8, 3) * 6, jy = nz(t * 0.8, 5) * 6;
    const col = mix('#BFE9FF', tw > 0.7 ? '#FFFFFF' : (nz(t, 9) > 0 ? '#FF9C8A' : '#8FD0FF'), 0.4);
    sparkle(ctx, 300 + jx, 520 + jy, 7 + 4 * tw, col, 0.5 + 0.5 * tw);
    planetDot(ctx, 790, 610, 11);
    if (s.ring1 > 0) { ctx.save(); ctx.globalAlpha = s.ring1; ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(300, 520, 80, 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'STAR', 300, 410, 38, C.cyan, 'center', s.ring1); }
    if (s.ring2 > 0) { ctx.save(); ctx.globalAlpha = s.ring2; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(790, 610, 80, 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'PLANET', 790, 500, 38, C.amber, 'center', s.ring2); }
    // hill
    ctx.fillStyle = '#0E1A2A'; ctx.beginPath(); ctx.moveTo(-700, 1200); ctx.quadraticCurveTo(300, 960, 1300, 1120); ctx.lineTo(1300, 2400); ctx.lineTo(-700, 2400); ctx.fill();
    ctx.fillStyle = '#0A1320'; ctx.fillRect(-700, 1350, W + 1400, 1200);
    figure(ctx, 470, 1090, { s: 1.0, body: C.mustard, rim: C.cyan, rimSide: -1, t, look: s.look ?? 0, mood: s.mood || 'o', headTilt: -6, armL: [115, 95], armR: s.point ? [-55, -60] : [70, 85] });
    ctx.restore();
  }

  // ---------- the long straight trip ----------
  function trip(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 800);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 0.8, 19, 1900);
    sparkle(ctx, 540, 360, 10, '#DDF3FF');
    // earth + air at the bottom
    const ey = 2900;
    ctx.save(); ctx.beginPath(); ctx.arc(540, ey, 1900, 0, 7); ctx.fillStyle = '#1B4A7A'; ctx.fill();
    ctx.lineWidth = 80; ctx.strokeStyle = hexA('#7CC8FF', 0.25 + 0.35 * s.airGlow); ctx.shadowColor = '#7CC8FF'; ctx.shadowBlur = 60; ctx.stroke(); ctx.restore();
    // beam
    const yA = 380, yB = ey - 1900 - 40, yy = lerp(yA, yB, s.beam);
    ctx.save(); ctx.strokeStyle = '#E6F7FF'; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(540, yA); ctx.lineTo(540, yy); ctx.stroke(); ctx.restore();
    if (s.beam > 0 && s.beam < 1) bloom(ctx, 540, yy, 60, C.cyan, 0.8);
    if (s.hit > 0) { bloom(ctx, 540, yB, 220 * s.hit, C.amber, 0.7 * (1 - s.hit * 0.3)); }
    if (s.ruler > 0) { ctx.save(); ctx.globalAlpha = s.ruler; ctx.setLineDash([14, 14]); ctx.strokeStyle = hexA(C.amber, 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(610, yA); ctx.lineTo(610, yB); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- inside the air ----------
  const BLOBS = (() => { const r = mulberry(31); return Array.from({ length: 11 }, (_, i) => ({ x: r() * 1300 - 110, y: 380 + r() * 700, rx: 120 + r() * 120, ry: 70 + r() * 60, v: 40 + r() * 60, warm: i % 2 === 0, p: r() * 6 })); })();
  function air(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1A30'); g.addColorStop(1, '#1D3556'); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    for (const b of BLOBS) {
      const x = ((b.x + t * b.v) % 1400 + 1400) % 1400 - 160, y = b.y + Math.sin(t * 0.9 + b.p) * 20;
      const a = b.warm ? s.warm : s.cool; if (a <= 0) continue;
      const col = b.warm ? C.amber : C.cyan;
      ctx.save(); ctx.globalAlpha = 0.3 * a; const gg = ctx.createRadialGradient(x, y, 0, x, y, b.rx); gg.addColorStop(0, col); gg.addColorStop(1, hexA(col, 0));
      ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(x, y, b.rx, b.ry + Math.sin(t * 2 + b.p) * 12, 0, 0, 7); ctx.fill(); ctx.restore();
    }
    // beam wiggling through
    ctx.save(); ctx.strokeStyle = '#E6F7FF'; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.beginPath();
    let x = 540;
    for (let y = 300; y <= 1120; y += 20) { const off = s.bend * (nz(t * 0.5 + y * 0.004, y * 0.01) * 70); ctx.lineTo(540 + off * (y - 300) / 820, y); if (y === 1120) x = 540 + off; }
    ctx.stroke(); ctx.restore();
    sparkle(ctx, x, 1120, 7, '#DDF3FF', 0.9);
    if (s.labels > 0) { txt(ctx, 'WARM', 250, 470, 44, C.amber, 'center', s.warm * s.labels); txt(ctx, 'COOL', 830, 1000, 44, C.cyan, 'center', s.cool * s.labels); }
    ctx.restore();
  }

  // ---------- split comparison ----------
  function split(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#07101E'); g.addColorStop(1, '#14233A'); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    stars(ctx, 0.5, 41);
    ctx.strokeStyle = hexA(C.white, 0.15); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540, 360); ctx.lineTo(540, 1120); ctx.stroke();
    // star: one point that jumps
    const L1 = s.left, R1 = s.right;
    if (L1 > 0) {
      ctx.save(); ctx.globalAlpha = L1;
      txt(ctx, 'STAR', 270, 400, 46, C.cyan);
      for (let k = 6; k >= 0; k--) { const tt = t - k * 0.04; const jx = nz(tt, 2) * 60, jy = nz(tt, 7) * 60, br = 0.5 + 0.5 * nz(tt, 11);
        if (k) { ctx.globalAlpha = L1 * 0.12 * (7 - k) / 7; ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(270 + jx, 640 + jy, 8, 0, 7); ctx.fill(); }
        else { ctx.globalAlpha = L1; sparkle(ctx, 270 + jx, 640 + jy, 8 + 8 * br, '#DDF3FF', 0.35 + 0.65 * br); } }
      ctx.restore();
    }
    // planet: a disc of many points
    if (R1 > 0) {
      ctx.save(); ctx.globalAlpha = R1;
      txt(ctx, 'PLANET', 810, 400, 46, C.amber);
      const cx = 810, cy = 640, R = 110;
      bloom(ctx, cx, cy, R * 2.2, '#FFD9A0', 0.35 + 0.25 * s.avg);
      ctx.fillStyle = hexA('#FFE8C4', 0.18 + 0.5 * s.avg); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      const r = mulberry(5);
      for (let i = 0; i < 38; i++) { const an = r() * 7, rad = Math.sqrt(r()) * R * 0.9, jit = (1 - s.avg * 0.7) * 18;
        const px = cx + Math.cos(an) * rad + nz(t, i) * jit, py = cy + Math.sin(an) * rad + nz(t, i + 50) * jit, br = 0.5 + 0.5 * nz(t, i + 90);
        ctx.globalAlpha = R1 * (0.4 + 0.6 * br); ctx.fillStyle = '#FFF2DC'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    // brightness traces
    if (s.trace > 0) {
      ctx.save(); ctx.globalAlpha = s.trace;
      for (const [x0, col, jag] of [[70, C.cyan, 1], [610, C.amber, 0.08]]) {
        rr(ctx, x0, 880, 400, 200, 20); ctx.fillStyle = 'rgba(8,13,24,0.8)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.6); ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const xx = x0 + 20 + i * 6, tt = t - (60 - i) * 0.03; ctx.lineTo(xx, 980 - jag * nz(tt, x0) * 75); }
        ctx.stroke(); ctx.shadowBlur = 0;
      }
      txt(ctx, 'BRIGHTNESS', 540, 850, 30, hexA(C.white, 0.7));
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- above the air ----------
  function above(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#050A14'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 1, 55, 1100);
    // clouds below
    ctx.fillStyle = hexA('#2A3E5C', 0.9); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-100 + i * 160 + Math.sin(t * 0.3 + i) * 20, 1110 + (i % 2) * 20, 140, 50, 0, 0, 7); ctx.fill(); }
    // mountain + dome
    ctx.fillStyle = '#121E30'; ctx.beginPath(); ctx.moveTo(-200, 1200); ctx.lineTo(320, 880); ctx.lineTo(760, 1200); ctx.fill();
    ctx.fillStyle = '#C9D3E0'; ctx.beginPath(); ctx.arc(320, 860, 70, Math.PI, 0); ctx.fill(); ctx.fillRect(250, 858, 140, 30);
    ctx.fillStyle = '#0B111B'; ctx.save(); ctx.translate(320, 830); ctx.rotate(-0.5); ctx.fillRect(-14, -70, 28, 80); ctx.restore();
    bloom(ctx, 320, 850, 180, C.amber, 0.3 * s.dome);
    // space telescope
    if (s.tel > 0) { const x = lerp(1200, 780, out(s.tel)), y = 500; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
      ctx.fillStyle = '#C9D3E0'; rr(ctx, -50, -40, 160, 80, 16); ctx.fill(); ctx.fillStyle = '#0B111B'; ctx.beginPath(); ctx.ellipse(110, 0, 10, 36, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.teal; ctx.fillRect(-30, -130, 50, 80); ctx.fillRect(-30, 50, 50, 80); ctx.restore(); bloom(ctx, x, y, 200, C.cyan, 0.3); }
    // steady stars above
    for (const [x, y] of [[180, 460], [640, 380], [860, 760], [480, 600]]) sparkle(ctx, x, y, 5, '#DDF3FF', 0.9);
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const sTrip = L(1), sAir = E('warm') - 0.6, sSplit = L(4), sAbove = L(7);
    if (t < sTrip + 0.1) hill(ctx, t, { z: lerp(1.0, 1.06, seg(t, 0, sTrip)), ring1: seg(t, E('twinkle') - 0.3, E('twinkle')), ring2: seg(t, E('steady') - 0.3, E('steady')), look: t < E('planets') ? -0.6 : 0.6, point: t > E('why') - 0.3, mood: t > E('why') ? 'worry' : 'o' });
    layerN(ctx, fade(sTrip, sAir), c => trip(c, t, { z: lerp(1.0, 1.15, ease(seg(t, E('last') - 0.2, sAir))), cy: lerp(800, 900, ease(seg(t, E('last') - 0.2, sAir))), beam: ease(seg(t, E('starlight') - 0.1, E('air'))), ruler: seg(t, E('years') - 0.3, E('years')) * (1 - seg(t, E('last') - 0.3, E('last'))), hit: seg(t, E('air') - 0.1, E('air') + 0.4), airGlow: seg(t, E('last'), E('air')) }), 0);
    layerN(ctx, fade(sAir, sSplit), c => air(c, t, { z: lerp(1.1, 1.0, out(seg(t, sAir - 0.4, sAir + 2))), warm: seg(t, E('warm') - 0.3, E('warm') + 0.2), cool: seg(t, E('cool') - 0.3, E('cool') + 0.2), bend: seg(t, E('lenses') - 0.2, E('bending') + 0.4), labels: 1 }), 1);
    layerN(ctx, fade(sSplit, sAbove), c => split(c, t, { z: 1.0, left: seg(t, sSplit - 0.2, E('point')), right: seg(t, E('closer') - 0.4, E('disc')), avg: seg(t, E('average') - 0.2, E('average') + 0.8), trace: seg(t, E('average') - 0.6, E('average') - 0.1) }), 2);
    layerN(ctx, seg(t, sAbove - 0.4, sAbove + 0.1), c => above(c, t, { z: lerp(1.08, 1.0, out(seg(t, sAbove - 0.4, TL.duration))), dome: seg(t, E('mountaintops') - 0.3, E('mountaintops') + 0.3), tel: seg(t, E('space') - 1.0, E('space')) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'TWINKLE', C.cyan, onE('twinkle') * till('steady'), 54);
    badge(ctx, 540, 1460, 'STEADY', C.amber, off(1, onE('steady')), 54);
    badge(ctx, 540, 1460, 'YEARS OF TRAVEL', C.amber, onE('years') * till('straight'), 48);
    badge(ctx, 540, 1460, 'DEAD STRAIGHT', C.cyan, off(2, onE('straight')), 50);
    badge(ctx, 540, 1460, 'OUR AIR', C.amber, off(3, onE('air')), 54);
    badge(ctx, 540, 1460, 'WOBBLY LENSES', C.cyan, off(4, onE('lenses')), 50);
    badge(ctx, 540, 1460, 'ONE POINT', C.cyan, onE('point') * till('flicker'), 52);
    badge(ctx, 540, 1460, 'FLICKER', C.coral, off(5, onE('flicker')), 54);
    badge(ctx, 540, 1460, 'MANY POINTS', C.amber, off(6, onE('many')), 52);
    badge(ctx, 540, 1460, 'WOBBLES CANCEL', C.amber, off(7, onE('average')), 48);
    badge(ctx, 540, 1460, 'MOUNTAINTOPS', C.amber, onE('mountaintops') * till('space'), 50);
    badge(ctx, 540, 1460, 'ABOVE THE AIR', C.cyan, onE('space'), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
