// Scene module: "Why is the night sky dark?" (Olbers' paradox) — sets: a hilltop under a starry but dark sky (an old
// telescope for the centuries of puzzling) → top-down endless forest: sight lines from "you" all end on trunks → the
// trunks turn into stars; zoom out until every direction ends on a star and the sky blazes → back on the hill: "?" →
// space: "us" at the centre, a light-travel horizon growing for 13.8 billion years, far starlight still on its way, then
// stars burning out → stretching space drags a light wave from blue to red to invisible → the hill again, dark and calm.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Why is night dark?', 'An old puzzle', 'An endless forest', 'Every look hits a tree', 'Trees into stars', 'A blazing sky', 'So what is wrong?', 'A beginning', 'Still on its way', 'Stars burn out', 'Stretched light', 'A clue in the dark'];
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
  const GOLD = '#FFE7B0';
  const SKY = (() => { const r = mulberry(17); return Array.from({ length: 230 }, () => ({ x: r() * W, y: r() * 1100, s: 0.8 + r() * 2.4, p: r() * 6 })); })();

  // ---------- hilltop ----------
  function hill(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#03060D'); g.addColorStop(1, '#16263B'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const st of SKY) { ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t * 1.5 + st.p) ** 2; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    bloom(ctx, 760, 380, 260, C.cyan, 0.06);
    // hill silhouette
    ctx.fillStyle = '#0A1220'; ctx.beginPath(); ctx.moveTo(-800, 1250); ctx.quadraticCurveTo(300, 1060, 1180, 1190); ctx.lineTo(W + 800, 1190); ctx.lineTo(W + 800, H + 800); ctx.lineTo(-800, H + 800); ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-800, 1250); ctx.quadraticCurveTo(300, 1060, 1180, 1190); ctx.stroke();
    // old telescope
    if (s.scope > 0) { ctx.save(); ctx.globalAlpha = s.scope; const tx = 720, ty = 1120;
      ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 8; for (const dx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(tx, ty - 160); ctx.lineTo(tx + dx, ty); ctx.stroke(); }
      ctx.translate(tx, ty - 170); ctx.rotate(-0.6); const tg = ctx.createLinearGradient(0, -24, 0, 24); tg.addColorStop(0, '#F2C27A'); tg.addColorStop(1, '#8A6030');
      rr(ctx, -110, -20, 260, 40, 12); ctx.fillStyle = tg; ctx.fill(); rr(ctx, 140, -26, 40, 52, 8); ctx.fillStyle = '#C89B4A'; ctx.fill();
      ctx.shadowColor = C.amber; ctx.shadowBlur = 18; ctx.strokeStyle = hexA(C.amber, 0.6); ctx.lineWidth = 3; rr(ctx, -110, -20, 260, 40, 12); ctx.stroke(); ctx.restore(); }
    const fig = figure(ctx, 380, 1150, { s: 0.95, body: C.violet, rim: C.cyan, rimSide: 1, t, look: s.look ?? 0.5, mood: s.mood || 'flat',
      armL: [110, 95], armR: s.shrug ? [-20, -70] : (s.point ? [-50, -60] : [70, 85]) });
    if (s.q > 0) txt(ctx, '?', fig.head[0] + 90, fig.head[1] - 110, 120, C.amber, 'center', s.q);
    ctx.restore();
  }

  // ---------- top-down forest → star field ----------
  const TREES = (() => { const r = mulberry(5), pts = []; let n = 0;
    while (pts.length < 150 && n++ < 20000) { const x = -300 + r() * 1680, y = -100 + r() * 1840, d = Math.hypot(x - 540, y - 820);
      if (d < 150) continue; if (pts.some(p => Math.hypot(p.x - x, p.y - y) < 92)) continue; pts.push({ x, y, r: 20 + r() * 14, p: r() * 6 }); }
    return pts; })();
  const RAYS = (() => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2 + 0.07, dx = Math.cos(a), dy = Math.sin(a); let best = 2500;
    for (const p of TREES) { const fx = p.x - 540, fy = p.y - 820, b = fx * dx + fy * dy, c = fx * fx + fy * fy - p.r * p.r, disc = b * b - c; if (disc > 0 && b > 0) best = Math.min(best, b - Math.sqrt(disc)); }
    return { dx, dy, len: best, d: (i * 7 % 28) / 28 }; }))();
  const FAR = (() => { const r = mulberry(23), o = []; while (o.length < 2600) { const a = r() * 7, d = Math.sqrt(r()) * 4400, x = 540 + Math.cos(a) * d, y = 820 + Math.sin(a) * d;
    if (x > -300 && x < 1380 && y > -100 && y < 1740) continue; o.push({ x, y, r: 16 + r() * 16, p: r() * 6 }); } return o; })();
  function forest(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    ctx.fillStyle = mix('#0F2230', '#03060D', s.swap); ctx.fillRect(-6000, -6000, 12000, 12000);
    if (s.swap < 1) { const r = mulberry(2); ctx.globalAlpha = 0.25 * (1 - s.swap); ctx.fillStyle = '#1B3A3A'; for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.ellipse(-300 + r() * 1700, -100 + r() * 1900, 40 + r() * 70, 20 + r() * 30, r() * 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    // far stars appear while zooming out
    if (s.blaze > 0) { ctx.fillStyle = GOLD; ctx.globalAlpha = clamp(s.blaze * 1.4) * 0.25; for (const p of FAR) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.6, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#FFF8E8'; ctx.globalAlpha = clamp(s.blaze * 1.4); for (const p of FAR) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); } }
    ctx.globalAlpha = 1;
    // sight lines
    if (s.rays > 0) RAYS.forEach(ry => { if (ry.len >= 2500) return; const p = out(seg(s.rays, ry.d * 0.6, ry.d * 0.6 + 0.4)); if (p <= 0) return; const l = ry.len * p;
      ctx.save(); ctx.globalAlpha = s.raysA; ctx.strokeStyle = s.swap > 0.5 ? GOLD : C.cyan; ctx.lineWidth = 4 / s.z; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(540 + ry.dx * 40, 820 + ry.dy * 40); ctx.lineTo(540 + ry.dx * l, 820 + ry.dy * l); ctx.stroke();
      if (p >= 1) { ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(540 + ry.dx * l, 820 + ry.dy * l, 9 / s.z, 0, 7); ctx.fill(); } ctx.restore(); });
    // trees → stars
    for (const p of TREES) {
      if (s.swap < 1) { ctx.globalAlpha = 1 - s.swap; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(p.x + 8, p.y + 10, p.r, 0, 7); ctx.fill();
        const tg = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 2, p.x, p.y, p.r); tg.addColorStop(0, '#8A6A4A'); tg.addColorStop(1, '#3A2A1E'); ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        ctx.strokeStyle = hexA('#6A4A2E', 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.55, 0, 7); ctx.stroke(); }
      if (s.swap > 0) { ctx.globalAlpha = s.swap; bloom(ctx, p.x, p.y, p.r * 4, GOLD, 0.55 + 0.1 * Math.sin(t * 3 + p.p)); ctx.fillStyle = '#FFF8E8'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.7, 0, 7); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    ion(ctx, 540, 820, 38 / Math.max(1, s.z * 0 + 1), { body: C.violet, t, look: 0.3, glowA: 0.2 });
    txt(ctx, 'YOU', 540, 900, 28, C.white, 'center', s.you);
    ctx.restore();
    // glare: the whole sky as bright as the Sun's surface
    if (s.glare > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = s.glare; const gg = ctx.createRadialGradient(540, 820, 100, 540, 820, 1400); gg.addColorStop(0, '#FFFDF4'); gg.addColorStop(1, '#FFD98A'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }

  // ---------- space: light-travel horizon ----------
  const ST = (() => { const r = mulberry(41); return Array.from({ length: 90 }, () => { const a = r() * 7, d = 140 + r() * 900; return { a, d, x: 540 + Math.cos(a) * d, y: 820 + Math.sin(a) * d * 1.1, s: 5 + r() * 7, die: r(), p: r() }; }); })();
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const g = ctx.createRadialGradient(540, 820, 50, 540, 820, 1300); g.addColorStop(0, '#0E1828'); g.addColorStop(1, '#02050B'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const R = s.R;   // how far light has had time to travel
    if (R > 0) { ctx.save(); const hg = ctx.createRadialGradient(540, 820, 0, 540, 820, R); hg.addColorStop(0, hexA(C.cyan, 0.03)); hg.addColorStop(1, hexA(C.cyan, 0.12)); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(540, 820, R, R * 1.1, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.setLineDash([22, 14]); ctx.globalAlpha = s.ringA; ctx.beginPath(); ctx.ellipse(540, 820, R, R * 1.1, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    for (const st of ST) {
      const inside = st.d < R, dim = s.fade > 0 && st.die < 0.45 ? 1 - 0.85 * seg(s.fade, st.die, st.die + 0.4) : 1;
      // light on its way toward us from stars beyond the horizon
      if (!inside && s.travel > 0) { const ph = (t * 0.35 + st.p) % 1, d0 = st.d - ph * 260; if (d0 > 40) { ctx.save(); ctx.globalAlpha = s.travel * 0.8 * (1 - ph);
        ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 10; const ex = 540 + Math.cos(st.a) * d0, ey = 820 + Math.sin(st.a) * d0 * 1.1, bx = 540 + Math.cos(st.a) * (d0 + 50), by = 820 + Math.sin(st.a) * (d0 + 50) * 1.1;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore(); } }
      const col = dim < 0.5 ? '#C85A3A' : GOLD;
      ctx.globalAlpha = (inside || R <= 0 ? 1 : 0.55) * dim; bloom(ctx, st.x, st.y, st.s * 4, col, 0.5); ctx.fillStyle = dim < 0.5 ? '#E07050' : '#FFF8E8'; ctx.beginPath(); ctx.arc(st.x, st.y, st.s * (0.6 + 0.4 * dim), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // us
    bloom(ctx, 540, 820, 90, C.cyan, 0.5); const eg = ctx.createRadialGradient(530, 810, 2, 540, 820, 26); eg.addColorStop(0, '#9FE6FF'); eg.addColorStop(1, '#2A6AB0'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(540, 820, 26, 0, 7); ctx.fill();
    txt(ctx, 'US', 540, 880, 28, C.white);
    if (s.bang > 0) { const p = s.bang; bloom(ctx, 540, 820, 600 * p, '#FFFFFF', 0.6 * (1 - p)); }
    ctx.restore();
  }

  // ---------- stretching space: a light wave reddens and slips out of sight ----------
  function wave(ctx, t, s) {
    ctx.save();
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05080F'); g.addColorStop(1, '#0E1828'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const k = 1 + 2.2 * s.stretch;   // stretch factor of space
    // grid stretching sideways
    ctx.strokeStyle = hexA(C.slate2, 0.6); ctx.lineWidth = 2;
    for (let i = -12; i <= 12; i++) { const x = 540 + i * 70 * k; if (x < -20 || x > W + 20) continue; ctx.beginPath(); ctx.moveTo(x, 480); ctx.lineTo(x, 1060); ctx.stroke(); }
    for (let y = 480; y <= 1060; y += 72.5) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // the wave
    const lam = 60 * k, col = s.stretch < 0.45 ? mix('#6FA8FF', '#FF5A3A', s.stretch / 0.45) : mix('#FF5A3A', '#3A2A30', seg(s.stretch, 0.45, 1));
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.lineCap = 'round'; ctx.beginPath();
    for (let x = 60; x <= 800; x += 4) { const y = 770 + Math.sin((x - t * 160) / lam * Math.PI * 2) * 110; x === 60 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    // a little eye on the right that stops seeing it
    const ex = 885, ey = 770, seen = 1 - seg(s.stretch, 0.6, 0.9);
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 46, 26, 0, 0, 7); ctx.stroke(); ctx.fillStyle = mix('#3A4A60', C.cyan, seen); ctx.beginPath(); ctx.arc(ex, ey, 14, 0, 7); ctx.fill();
    if (seen < 0.5) { ctx.strokeStyle = C.coral; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(ex - 50, ey - 40); ctx.lineTo(ex + 50, ey + 40); ctx.stroke(); } ctx.restore();
    // space-stretch arrows
    if (s.arrows > 0) { arrow(ctx, 470, 1110, 150, 1110, s.arrows, C.cyan); arrow(ctx, 610, 1110, 930, 1110, s.arrows, C.cyan); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aF = seg(t, L(2) - 0.4, L(2) + 0.1), aH2 = seg(t, L(6) - 0.4, L(6)), aS = seg(t, L(7) - 0.4, L(7) + 0.1), aW = seg(t, L(10) - 0.4, L(10) + 0.1), aE = seg(t, L(11) - 0.4, L(11) + 0.1);
    if (aF < 1) hill(ctx, t, { z: lerp(1.0, 1.08, seg(t, 0, L(2))), look: 0.6, mood: t > E('dark') ? 'o' : 'flat', q: seg(t, E('dark') - 0.3, E('dark') + 0.2), scope: seg(t, E('silly') - 0.4, E('silly') + 0.2) });
    layerN(ctx, aF * (1 - aH2), c => {
      const z = lerp(1.25, 1.0, out(seg(t, L(2) - 0.4, L(2) + 1.2))) * lerp(1, 0.26, ease(seg(t, E('every') - 0.6, E('blaze') + 0.6)));
      forest(c, t, { z, swap: ease(seg(t, E('swap') - 0.2, E('starsB') + 0.5)), rays: seg(t, E('look') - 0.3, E('trunk') + 0.6), raysA: 1 - seg(t, E('every') + 0.6, E('blaze')),
        blaze: seg(t, E('every') - 0.3, E('blaze') + 0.5), glare: 0.92 * seg(t, E('blaze') - 0.1, E('sun') + 0.2), you: 1 - seg(t, E('endless') - 0.3, E('endless')) });
    }, 0);
    layerN(ctx, aH2 * (1 - aS), c => hill(c, t, { z: 1.04, look: 0.2, mood: 'worry', shrug: true, q: seg(t, E('wrong') - 0.3, E('wrong') + 0.2), scope: 1 }), 1);
    layerN(ctx, aS * (1 - aW), c => space(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(7) - 0.4, L(8)))), bang: seg(t, E('beginning') - 0.2, E('beginning') + 1.0),
      R: lerp(0, 430, out(seg(t, E('beginning'), E('b13') + 1.4))), ringA: seg(t, E('beginning'), E('beginning') + 0.4), travel: seg(t, E('light') - 0.3, E('light') + 0.3), fade: seg(t, L(9) - 0.2, L(10) - 0.3) }), 2);
    layerN(ctx, aW * (1 - aE), c => wave(c, t, { stretch: ease(seg(t, E('stretching') - 0.2, E('colours') + 0.6)), arrows: seg(t, E('stretching') - 0.3, E('stretching') + 0.3) }), 3);
    layerN(ctx, aE, c => hill(c, t, { z: lerp(1.0, 1.12, ease(seg(t, L(11), TL.duration))), look: 0.6, mood: 'smile', scope: 1, point: t > E('clue') }), 4);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'FULL OF STARS', C.amber, on('stars') * till('dark'), 48);
    badge(ctx, 540, 1460, 'SO WHY DARK?', C.cyan, off(1, on('dark')), 50);
    badge(ctx, 540, 1460, 'PUZZLED FOR CENTURIES', C.amber, off(2, on('centuries')), 44);
    badge(ctx, 540, 1460, 'ENDLESS FOREST', C.cyan, off(3, on('forest')), 48);
    badge(ctx, 540, 1460, 'EVERY LOOK HITS A TREE', C.cyan, off(4, on('trunk')), 42);
    badge(ctx, 540, 1460, 'TREES INTO STARS', C.amber, off(5, on('starsB')), 46);
    badge(ctx, 540, 1460, 'EVERY DIRECTION: A STAR', C.amber, on('every') * till('blaze'), 40);
    badge(ctx, 540, 1460, 'AS BRIGHT AS THE SUN', C.coral, off(6, on('sun')), 44);
    badge(ctx, 540, 1460, 'WHAT IS WRONG?', C.cyan, off(7, on('wrong')), 48);
    badge(ctx, 540, 1460, 'A BEGINNING', C.amber, on('beginning') * till('b13'), 52);
    badge(ctx, 540, 1460, '13.8 BILLION YEARS', C.cyan, off(8, on('b13')), 48);
    badge(ctx, 540, 1460, 'NOT HERE YET', C.amber, off(9, on('reach')), 50);
    badge(ctx, 540, 1460, 'STARS BURN OUT', C.coral, off(10, on('forever')), 48);
    badge(ctx, 540, 1460, 'SPACE STRETCHES', C.cyan, on('stretching') * till('colours'), 48);
    badge(ctx, 540, 1460, 'TOO RED TO SEE', C.coral, off(11, on('colours')), 48);
    badge(ctx, 540, 1460, 'A CLUE', C.amber, on('clue') * till('foreverB'), 52);
    badge(ctx, 540, 1460, 'NOT HERE FOREVER', C.cyan, on('foreverB'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
