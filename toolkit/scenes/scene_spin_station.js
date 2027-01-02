// Scene module: "Imagine living inside a spinning space station" — sets: the stickman strolls a curved station corridor with
// Earth in the window → outside: a giant wheel turning slowly above Earth → front cross-section of the wheel: people stand
// on the inner rim, heads to the hub; the floor pushes inward (that push is weight); one walker is upside down at the top →
// a ladder up a spoke: the weight meter drains until he floats at the hub → a curved room: a thrown ball curves sideways →
// the room tilts when he turns his head → split: running with the spin (heavier) vs against it (lighter) → the wheel to
// scale: half a kilometre across, twice a minute → stars wheeling past the window every thirty seconds.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Gravity in space?', 'Just a wheel', 'The floor pushes', 'Floor curves up', 'Climb to the hub',
    'A little odd', 'Curveballs', 'Tilting rooms', 'With or against', 'It must be huge', 'Stars wheel past'];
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
  function stars(ctx, a, seed = 3, x0 = -300, y0 = 0, w = W + 600, h = H) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < 160; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.6); ctx.beginPath(); ctx.arc(x0 + r() * w, y0 + r() * h, 0.8 + r() * 2.2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  function space(ctx) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#040812'); g.addColorStop(1, '#0C1626'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
  function earth(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; bloom(ctx, x, y, r * 1.5, '#5FB4FF', 0.35);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#3E8FD8'); g.addColorStop(1, '#123A6A'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = hexA('#2FB7A8', 0.55); for (const [dx, dy, rx, ry] of [[-0.3, -0.2, 0.35, 0.2], [0.3, 0.25, 0.3, 0.18], [0.1, -0.5, 0.2, 0.1]]) { ctx.beginPath(); ctx.ellipse(x + dx * r, y + dy * r, rx * r, ry * r, 0.4, 0, 7); ctx.fill(); } ctx.restore();
    ctx.strokeStyle = hexA('#9FDBFF', 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
  function fig(ctx, x, y, ang, o) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); figure(ctx, 0, 0, o); ctx.restore(); }

  // ---------- 1: corridor ----------
  function corridor(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // curved ceiling / floor bands (floor rises at both ends)
    const R = 1500, cx = 540, cy = 1080 - R;
    ctx.fillStyle = '#1B2A40'; ctx.beginPath(); ctx.arc(cx, cy + 2 * R - 20, R + 120, Math.PI * 1.2, Math.PI * 1.8); ctx.arc(cx, cy + 2 * R - 20, R - 40, Math.PI * 1.8, Math.PI * 1.2, true); ctx.fill();
    // floor: arc bending upward at both ends
    ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1700, 1300, 640, 0, Math.PI, 0); ctx.lineTo(1840, 2400); ctx.lineTo(-760, 2400); ctx.closePath(); ctx.fillStyle = '#2A3A50'; ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(540, 1700, 1300, 640, 0, Math.PI, 0); ctx.stroke(); ctx.restore();
    // lights
    for (let i = 0; i < 5; i++) { const x = 140 + i * 200; bloom(ctx, x, 420, 140, C.amber, 0.35); ctx.fillStyle = '#F6C77A'; rr(ctx, x - 40, 405, 80, 14, 7); ctx.fill(); }
    // window
    rr(ctx, 620, 520, 320, 300, 150); ctx.fillStyle = '#04070E'; ctx.fill(); ctx.save(); rr(ctx, 620, 520, 320, 300, 150); ctx.clip(); stars(ctx, 1, 8, 620, 520, 320, 300); earth(ctx, 800, 860, 170, s.earth); ctx.restore();
    ctx.strokeStyle = C.slate2; ctx.lineWidth = 14; rr(ctx, 620, 520, 320, 300, 150); ctx.stroke();
    figure(ctx, s.x, 1080, { s: 0.95, body: C.coral, rim: C.cyan, rimSide: 1, t, step: s.step, look: 0.5, mood: s.mood, armL: [100 + 20 * Math.sin(s.step), 90], armR: [80 - 20 * Math.sin(s.step), 90] });
    ctx.restore();
  }

  // ---------- 2 & 8: the wheel outside ----------
  function wheel(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    space(ctx); stars(ctx, 1, 21);
    earth(ctx, 540, 2300, 1100);
    const cx = 540, cy = s.cy || 720, R = s.R || 360, ry = R * 0.42, rot = s.rot;
    // spokes
    ctx.strokeStyle = '#7F8DA3'; ctx.lineWidth = 14;
    for (let k = 0; k < 4; k++) { const a = rot + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * ry); ctx.stroke(); }
    // rim
    ctx.save(); ctx.strokeStyle = '#A9B6C8'; ctx.lineWidth = R * 0.11; ctx.beginPath(); ctx.ellipse(cx, cy, R, ry, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.beginPath(); ctx.ellipse(cx, cy, R + R * 0.055, ry + R * 0.055, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke(); ctx.restore();
    // windows lights moving round the rim
    for (let k = 0; k < 24; k++) { const a = rot + k * Math.PI / 12; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * ry; ctx.fillStyle = hexA(C.amber, Math.sin(a) > 0 ? 0.95 : 0.4); ctx.fillRect(x - 6, y - 4, 12, 8); }
    // hub
    bloom(ctx, cx, cy, 90, C.cyan, 0.4); ctx.fillStyle = '#C9D3E0'; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.12, R * 0.09, 0, 0, 7); ctx.fill();
    // spin arrow
    if (s.arrow > 0) { ctx.save(); ctx.globalAlpha = s.arrow; ctx.strokeStyle = C.amber; ctx.lineWidth = 8; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.ellipse(cx, cy, R + 70, ry + 50, 0, Math.PI * 0.15, Math.PI * 0.75); ctx.stroke();
      const a = Math.PI * 0.75, x = cx + Math.cos(a) * (R + 70), y = cy + Math.sin(a) * (ry + 50); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(x - 30, y - 10); ctx.lineTo(x + 14, y - 26); ctx.lineTo(x + 6, y + 20); ctx.fill(); ctx.restore(); }
    // scale: tiny person and ruler
    if (s.scale > 0) { ctx.save(); ctx.globalAlpha = s.scale; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
      const yy = cy + ry + 110; ctx.beginPath(); ctx.moveTo(cx - R, yy); ctx.lineTo(cx + R, yy); ctx.moveTo(cx - R, yy - 20); ctx.lineTo(cx - R, yy + 20); ctx.moveTo(cx + R, yy - 20); ctx.lineTo(cx + R, yy + 20); ctx.stroke(); ctx.restore();
      figure(ctx, cx + R * 0.98, cy + 10, { s: 0.07, body: C.coral, rim: C.cyan, t });
      txt(ctx, 'YOU', cx + R * 0.98, cy - 55, 30, C.coral, 'center', s.scale); }
    ctx.restore();
  }

  // ---------- 3 & 4: front cross-section ----------
  function section(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    space(ctx); stars(ctx, 0.6, 33);
    const cx = 540, cy = 760, R = 350, rot = s.rot;
    // rim (thick ring: floor outside radius R)
    ctx.save(); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 60; ctx.beginPath(); ctx.arc(cx, cy, R + 30, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(C.cyan, 0.5 + 0.4 * s.curve); ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16 + 20 * s.curve; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); ctx.restore();
    // spokes + ladder on the bottom spoke
    for (let k = 0; k < 4; k++) { const a = rot + Math.PI / 4 + k * Math.PI / 2; ctx.strokeStyle = '#3A4E6A'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke(); }
    const la = rot + Math.PI / 2; // ladder direction (down from hub)
    if (s.ladder > 0) { ctx.save(); ctx.globalAlpha = s.ladder; ctx.translate(cx, cy); ctx.rotate(la - Math.PI / 2); ctx.strokeStyle = C.mustard; ctx.lineWidth = 6; ctx.shadowColor = C.mustard; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(-26, 60); ctx.lineTo(-26, R); ctx.moveTo(26, 60); ctx.lineTo(26, R); for (let y = 90; y < R; y += 36) { ctx.moveTo(-26, y); ctx.lineTo(26, y); } ctx.stroke(); ctx.restore(); }
    // hub
    bloom(ctx, cx, cy, 120, C.cyan, 0.35 + 0.3 * s.hubGlow); ctx.fillStyle = '#C9D3E0'; ctx.beginPath(); ctx.arc(cx, cy, 56, 0, 7); ctx.fill();
    // people on the rim (feet on floor, heads to hub)
    const people = [[Math.PI / 2 + 0.55, C.violet], [-Math.PI / 2, C.teal], [Math.PI + 0.3, C.mustard], [0.2, C.violet]];
    people.forEach(([a0, col], i) => { const a = rot + a0; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      const hl = i === 1 ? s.upside : 0; if (hl > 0) bloom(ctx, cx + Math.cos(a) * (R - 80), cy + Math.sin(a) * (R - 80), 160, C.amber, 0.6 * hl);
      fig(ctx, x, y, a - Math.PI / 2, { s: 0.42, body: col, rim: C.cyan, t, step: t * 4 + i, look: 0.5 }); });
    // our climber (coral) — from rim up the ladder to the hub
    const k = ease(s.climb), rr_ = lerp(R, 70, k), px = cx + Math.cos(la) * rr_, py = cy + Math.sin(la) * rr_;
    const drift = s.float * Math.sin(t * 1.3) * 0.5;
    fig(ctx, px, py, la - Math.PI / 2 + drift + s.float * 0.6, { s: 0.42, body: C.coral, rim: C.amber, t, mood: s.float > 0.5 ? 'smile' : 'flat', armL: s.climb > 0 && s.climb < 1 ? [-100, -90] : [110, 95], armR: s.float > 0.5 ? [-30, -60] : [70, 85] });
    // push arrow: from floor toward hub under our person
    if (s.push > 0) { const fx = cx + Math.cos(la) * (R + 20), fy = cy + Math.sin(la) * (R + 20); arrow(ctx, fx + 80, fy, fx + 80 + Math.cos(la + Math.PI) * 220, fy + Math.sin(la + Math.PI) * 220, s.push, C.amber);
      txt(ctx, 'FLOOR PUSHES IN', cx, cy + 150, 38, C.amber, 'center', s.push * (1 - s.ladder)); }
    meter(ctx, 740, 1100, 200, s.weight, s.weight > 0.15 ? C.amber : C.cyan, s.meterA);
    if (s.meterA > 0) txt(ctx, 'WEIGHT', 840, 1070, 30, C.amber, 'center', s.meterA);
    ctx.restore();
  }

  // ---------- 5 & 6: a curved room ----------
  function room(ctx, t, s) {
    ctx.save(); ctx.translate(540, 1000); ctx.rotate(s.tilt); ctx.translate(-540, -1000); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (let i = 0; i < 4; i++) { const x = 180 + i * 240; bloom(ctx, x, 400, 140, C.amber, 0.3); ctx.fillStyle = '#F6C77A'; rr(ctx, x - 40, 390, 80, 14, 7); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1620, 1100, 560, 0, Math.PI, 0); ctx.lineTo(1640, 2400); ctx.lineTo(-560, 2400); ctx.closePath(); ctx.fillStyle = '#2A3A50'; ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(540, 1620, 1100, 560, 0, Math.PI, 0); ctx.stroke(); ctx.restore();
    const A = [220, 1075], B = [860, 1075];
    figure(ctx, A[0], A[1], { s: 0.85, body: C.coral, rim: C.cyan, rimSide: 1, t, look: s.look ?? 0.8, mood: s.mood || 'smile', armR: s.throwA > 0 && s.throwA < 0.4 ? [-40, -60] : [60, 80], headTilt: s.headTurn * 20 });
    figure(ctx, B[0], B[1], { s: 0.85, body: C.teal, rim: C.cyan, rimSide: -1, t, look: -0.8, mood: s.ball > 0.9 ? 'worry' : 'smile', armL: [150, 120], armR: [20, -40] });
    if (s.ball > 0) { // expected straight path vs the curving real one
      const p0 = [300, 800], p1 = [800, 800];
      ctx.save(); ctx.globalAlpha = s.guide; ctx.setLineDash([12, 12]); ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(550, 640, p1[0], p1[1]); ctx.stroke(); ctx.restore();
      const path = u => { const x = lerp(p0[0], p1[0] - 60, u), y = lerp(p0[1], p1[1], u) - Math.sin(Math.PI * u) * 160 + s.bend * 260 * u * u; return [x, y]; };
      ctx.save(); ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 12; ctx.beginPath();
      for (let u = 0; u <= s.ball; u += 0.02) { const [x, y] = path(u); u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
      const [bx, by] = path(s.ball); bloom(ctx, bx, by, 60, C.amber, 0.6); ctx.fillStyle = '#FFE0A0'; ctx.beginPath(); ctx.arc(bx, by, 20, 0, 7); ctx.fill();
    }
    if (s.queasy > 0) { ctx.save(); ctx.globalAlpha = s.queasy; ctx.strokeStyle = '#8FF0A0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(220, 860, 30 + k * 18, t * 3 + k, t * 3 + k + 3.5); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
  }

  // ---------- 7: with or against the spin ----------
  function runs(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#101B2C'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.strokeStyle = hexA(C.white, 0.15); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1120); ctx.stroke();
    arrow(ctx, 160, 420, 920, 420, s.spinA, C.cyan); txt(ctx, 'SPIN', 540, 380, 36, C.cyan, 'center', s.spinA);
    for (const [x, dir, a, col, lab, lvl] of [[270, 1, s.l, C.coral, 'WITH THE SPIN', s.heavy], [810, -1, s.r, C.cyan, 'AGAINST IT', s.light]]) {
      if (a <= 0) continue; ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = '#2A3A50'; ctx.fillRect(x - 250, 1000, 500, 40);
      const st = t * 9; figure(ctx, x + Math.sin(t * 2) * 20, 1000, { s: 0.75, body: col, rim: C.white, rimSide: -dir, t, step: st, look: dir * 0.8, mood: lab === 'AGAINST IT' ? 'smile' : 'worry', armL: [100 + dir * 40 * Math.sin(st), 60], armR: [80 - dir * 40 * Math.sin(st), 60] });
      arrow(ctx, x - dir * 80, 560, x + dir * 90, 560, a, col);
      txt(ctx, lab, x, 500, 38, col);
      ctx.restore();
      meter(ctx, x - 150, 1080, 300, lvl, col, a);
    }
    ctx.restore();
  }

  // ---------- 9: window ----------
  function windowView(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const wx = 540, wy = 720, wr = 360;
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, wr, 0, 7); ctx.clip(); ctx.fillStyle = '#03060C'; ctx.fillRect(wx - wr, wy - wr, 2 * wr, 2 * wr);
    // stars wheel around a far-off centre: one lap every 30 s of the ring
    const ang = t * 2 * Math.PI / 30 * 3, cx = wx, cy = wy + 900, r = mulberry(77);
    for (let i = 0; i < 200; i++) { const rad = 500 + r() * 900, a0 = r() * 7, a = a0 + ang; const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
      ctx.save(); ctx.globalAlpha = 0.3 + r() * 0.6; ctx.strokeStyle = C.white; ctx.lineWidth = 2 + r() * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, rad, a - 0.02 * s.trail, a); ctx.stroke(); ctx.restore(); }
    const ea = ang * 1 + 3.9; earth(ctx, cx + Math.cos(ea) * 1000, cy + Math.sin(ea) * 1000, 260, 1);
    ctx.restore();
    ctx.strokeStyle = C.slate2; ctx.lineWidth = 40; ctx.beginPath(); ctx.arc(wx, wy, wr + 20, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(wx, wy, wr + 42, 0, 7); ctx.stroke();
    figure(ctx, 830, 1150, { s: 0.8, body: C.coral, rim: C.cyan, rimSide: -1, t, look: -0.8, mood: 'smile', armL: [160, 120] });
    if (s.clock > 0) { ctx.save(); ctx.globalAlpha = s.clock; const x = 220, y = 1040; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 50, 0, 7); ctx.stroke();
      ctx.fillStyle = hexA(C.amber, 0.5); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * seg(t, E('thirty') - 0.5, E('thirty') + 0.5)); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const rot = t * 0.12;
    if (t < L(1) + 0.1) corridor(ctx, t, { z: lerp(1.0, 1.08, seg(t, 0, L(1))), x: lerp(320, 480, seg(t, 0, L(1))), step: t * 5, earth: seg(t, E('earth0') - 1.2, E('earth0')), mood: t > E('walking') ? 'smile' : 'o' });
    layerN(ctx, fade(L(1), L(2)), c => wheel(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(1) - 0.4, E('wheel') + 0.5))), rot: rot * 2, arrow: seg(t, E('turning') - 0.3, E('turning')) }), 0);
    layerN(ctx, fade(L(2), L(5)), c => section(c, t, { z: lerp(1.0, 1.05, seg(t, L(2), L(5))), rot: 0.06 * (t - L(2)), push: seg(t, E('pushing') - 0.3, E('inward') + 0.2) * (1 - seg(t, E('curves') - 0.5, E('curves'))), curve: seg(t, E('curves') - 0.3, E('curves') + 0.3) * (1 - seg(t, L(4) - 0.3, L(4))), upside: seg(t, E('upside') - 0.4, E('upside')) * (1 - seg(t, L(4) - 0.3, L(4))), ladder: seg(t, E('ladder') - 0.6, E('ladder')), climb: seg(t, E('ladder'), E('weightless')), weight: 1 - ease(seg(t, E('ladder'), E('weightless'))), meterA: seg(t, E('weight') - 0.3, E('weight')), float: seg(t, E('weightless') - 0.2, E('hub') + 0.4), hubGlow: seg(t, E('hub') - 0.3, E('hub')) }), 1);
    layerN(ctx, fade(L(5), L(8)), c => room(c, t, { z: 1.0, tilt: 0.16 * Math.sin((t - E('tilt')) * 2.2) * seg(t, E('tilt') - 0.8, E('tilt')) * (1 - seg(t, L(8) - 0.6, L(8))), look: t > E('turnhead') ? -0.8 : 0.8, mood: t > E('stomach') - 0.2 ? 'sad' : (t > E('turnhead') ? 'worry' : 'smile'), headTurn: seg(t, E('turnhead') - 0.2, E('turnhead') + 0.3), throwA: seg(t, E('throw') - 0.2, E('throw') + 1), ball: seg(t, E('throw') + 0.3, E('sideways') + 0.3), guide: seg(t, E('curve') - 0.5, E('curve')), bend: seg(t, E('curve') - 0.3, E('sideways') + 0.3), queasy: seg(t, E('stomach') - 0.3, E('stomach')) }), 2);
    layerN(ctx, fade(L(8), L(9)), c => runs(c, t, { z: 1.0, spinA: seg(t, L(8) - 0.3, L(8) + 0.4), l: seg(t, E('run') - 0.3, E('run')), r: seg(t, E('other') - 0.4, E('other')), heavy: lerp(0.5, 0.92, ease(seg(t, E('heavier') - 0.6, E('heavier')))), light: lerp(0.5, 0.12, ease(seg(t, E('lighter2') - 0.6, E('lighter2')))) }), 3);
    layerN(ctx, fade(L(9), L(10)), c => wheel(c, t, { z: lerp(1.0, 1.06, seg(t, L(9), L(10))), cy: 700, R: 390, rot: rot * 1.5, scale: seg(t, E('half') - 0.4, E('half')), arrow: seg(t, E('twice') - 0.4, E('twice')) }), 4);
    layerN(ctx, seg(t, L(10) - 0.4, L(10) + 0.1), c => windowView(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(10) - 0.4, TL.duration))), trail: 1 + 6 * seg(t, E('stars') - 0.3, E('stars') + 1), clock: seg(t, E('thirty') - 0.6, E('thirty') - 0.2) }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'JUST A WHEEL', C.cyan, onE('wheel') * till('turning'), 52);
    badge(ctx, 540, 1460, 'SLOWLY TURNING', C.amber, off(2, onE('turning')), 50);
    badge(ctx, 540, 1460, 'PUSHED INWARD', C.amber, onE('inward') * till('weight'), 50);
    badge(ctx, 540, 1460, 'FEELS LIKE WEIGHT', C.amber, off(3, onE('weight')), 48);
    badge(ctx, 540, 1460, 'UPSIDE DOWN', C.amber, off(4, onE('upside')), 52);
    badge(ctx, 540, 1460, 'LIGHTER', C.cyan, onE('lighter') * till('weightless'), 54);
    badge(ctx, 540, 1460, 'WEIGHTLESS', C.cyan, off(5, onE('weightless')), 54);
    badge(ctx, 540, 1460, 'CURVES AWAY', C.amber, off(7, onE('curve')), 52);
    badge(ctx, 540, 1460, 'ROOM TILTS', C.coral, off(8, onE('tilt')), 52);
    badge(ctx, 540, 1460, 'HEAVIER', C.coral, onE('heavier') * till('lighter2'), 54);
    badge(ctx, 540, 1460, 'LIGHTER', C.cyan, off(9, onE('lighter2')), 54);
    badge(ctx, 540, 1460, 'HALF A KILOMETRE', C.amber, onE('half') * till('twice'), 48);
    badge(ctx, 540, 1460, 'TWICE A MINUTE', C.cyan, off(10, onE('twice')), 50);
    badge(ctx, 540, 1460, 'EVERY 30 SECONDS', C.amber, onE('thirty'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
