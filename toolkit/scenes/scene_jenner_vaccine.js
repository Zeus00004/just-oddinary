// Scene module: "How milkmaids led to the first vaccine" — sets: 1790s farm at night (moon, barn, lantern, a cow, a
// milkmaid with a pail) → a village street where sickness drifts and windows go dark one by one → the farm again: a farmer
// whispers, the milkmaid glows protected → Jenner's candlelit study: an inset of the milkmaid's hand with a cowpox sore, a
// glowing drop arcs to the boy's arm, a fever meter rises and falls, smallpox specks bounce off a shield, pages fly →
// a dark stage: a cow and the word VACCA growing into VACCINE → a globe whose red dots go out one by one → back to the farm.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A rumour, 1796', 'Smallpox', 'Milkmaids were spared', 'Edward Jenner', 'The experiment', 'A mild fever', 'Then: smallpox', 'Protected', 'He wrote it down', 'Where the word began', 'Around the world', 'Wiped out'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1, font = FONT) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const SPOT = '#FF5A4A';
  function cow(ctx, x, y, s, dir = -1, t = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
    ctx.fillStyle = '#3A3530'; for (const lx of [-90, -60, 60, 90]) rr(ctx, lx - 12, -110, 24, 110, 10), ctx.fill();
    ctx.fillStyle = '#CFC6B4'; rr(ctx, -130, -230, 260, 140, 60); ctx.fill();
    ctx.fillStyle = '#3A3530'; ctx.beginPath(); ctx.ellipse(-40, -190, 46, 30, 0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(60, -130, 36, 22, -0.2, 0, 7); ctx.fill();
    ctx.strokeStyle = '#CFC6B4'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-125, -200); ctx.quadraticCurveTo(-170, -150 + Math.sin(t * 2) * 10, -160, -90); ctx.stroke();
    // head
    ctx.save(); ctx.translate(150, -230); ctx.rotate(0.25 + Math.sin(t * 0.8) * 0.05);
    ctx.fillStyle = '#CFC6B4'; rr(ctx, -40, -40, 90, 110, 36); ctx.fill(); ctx.fillStyle = '#E8B8A8'; rr(ctx, -32, 40, 76, 40, 18); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-8, 5, 7, 0, 7); ctx.arc(28, 5, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#CFC6B4'; ctx.beginPath(); ctx.ellipse(-52, -24, 24, 12, -0.4, 0, 7); ctx.ellipse(62, -24, 24, 12, 0.4, 0, 7); ctx.fill();
    ctx.strokeStyle = '#EDE6D6'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, -38); ctx.lineTo(-32, -62); ctx.moveTo(30, -38); ctx.lineTo(42, -62); ctx.stroke();
    ctx.restore();
    // rim light along the back
    ctx.save(); rr(ctx, -130, -230, 260, 140, 60); ctx.clip(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(-80, -229); ctx.lineTo(80, -229); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function germ(ctx, x, y, r, t, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; bloom(ctx, x, y, r * 3, SPOT, 0.35);
    ctx.strokeStyle = SPOT; ctx.lineWidth = r * 0.25; ctx.lineCap = 'round';
    for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4 + t; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r, y + Math.sin(an) * r); ctx.lineTo(x + Math.cos(an) * r * 1.5, y + Math.sin(an) * r * 1.5); ctx.stroke(); }
    ctx.fillStyle = SPOT; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  function lantern(ctx, x, y, t) {
    const fl = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 3.7);
    bloom(ctx, x, y, 420, C.amber, 0.42 * fl); ctx.fillStyle = '#2A2018'; rr(ctx, x - 22, y - 34, 44, 68, 8); ctx.fill();
    ctx.fillStyle = '#FFD890'; rr(ctx, x - 14, y - 24, 28, 46, 6); ctx.fill(); bloom(ctx, x, y, 60, '#FFFFFF', 0.5 * fl);
  }

  // ---------- farm ----------
  function farm(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#1E2E48'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 220, 470, 260, '#DDE8FF', 0.32); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(220, 470, 48, 0, 7); ctx.fill();
    ctx.fillStyle = '#16223A'; ctx.beginPath(); ctx.moveTo(-800, 1100); for (let x = -800; x <= W + 800; x += 40) ctx.lineTo(x, 900 - 70 * Math.sin(x * 0.004 + 0.5)); ctx.lineTo(W + 800, 1100); ctx.fill();
    // barn
    ctx.fillStyle = '#2A1E22'; ctx.fillRect(700, 760, 340, 420); ctx.beginPath(); ctx.moveTo(670, 780); ctx.lineTo(870, 620); ctx.lineTo(1070, 780); ctx.fill();
    rr(ctx, 820, 900, 100, 140, 6); ctx.fillStyle = C.amber; ctx.fill(); bloom(ctx, 870, 970, 260, C.amber, 0.3);
    ctx.fillStyle = '#121C2E'; ctx.fillRect(-800, 1140, W + 1600, 1200);
    // fence
    ctx.fillStyle = '#2A2A30'; for (let x = -40; x < 700; x += 120) ctx.fillRect(x, 1020, 18, 150); ctx.fillRect(-60, 1050, 760, 14); ctx.fillRect(-60, 1110, 760, 14);
    lantern(ctx, 480, 990, t);
    cow(ctx, 860, 1185, 0.95, -1, t);
    if (s.farmer > 0) { ctx.save(); ctx.globalAlpha = s.farmer;
      figure(ctx, 140, 1180, { s: 0.95, body: C.mustard, rim: C.amber, rimSide: 1, t, look: 0.8, mood: 'o', armR: [-30, -70] });
      for (let k = 0; k < 3; k++) { const p = (t * 1.2 + k / 3) % 1; ctx.globalAlpha = s.farmer * Math.sin(p * Math.PI); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(220 + p * 70, 770 - p * 30 + k * 4, 6 + k, 0, 7); ctx.fill(); }
      ctx.restore(); }
    if (s.halo > 0) { const p = 0.85 + 0.15 * Math.sin(t * 3); ctx.save(); ctx.globalAlpha = s.halo; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 26;
      ctx.beginPath(); ctx.ellipse(380, 1010, 150 * p, 210 * p, 0, 0, 7); ctx.stroke(); ctx.restore(); bloom(ctx, 380, 1000, 300, C.cyan, 0.16 * s.halo); }
    const f = figure(ctx, 380, 1180, { s: 1, body: C.violet, rim: C.amber, rimSide: 1, t, look: s.look ?? 0.5, mood: s.mood || 'smile', armR: [80, 70], armL: [100, 100] });
    // pail
    const h = f.hand; ctx.fillStyle = '#8A96A8'; ctx.beginPath(); ctx.moveTo(h[0] - 34, h[1] + 8); ctx.lineTo(h[0] + 34, h[1] + 8); ctx.lineTo(h[0] + 26, h[1] + 70); ctx.lineTo(h[0] - 26, h[1] + 70); ctx.fill();
    ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(h[0], h[1] + 10, 32, Math.PI, 0); ctx.stroke();
    ctx.restore();
  }

  // ---------- village ----------
  const GERMS = (() => { const r = mulberry(13); return Array.from({ length: 16 }, () => ({ x: r() * W, y: 500 + r() * 600, p: r() * 6, r: 9 + r() * 8, v: 20 + r() * 25 })); })();
  function village(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#1A2840'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#0E1626'; ctx.fillRect(-800, 1160, W + 1600, 1200);
    const houses = [[-40, 300, 300], [270, 260, 360], [540, 300, 280], [850, 280, 340]];
    houses.forEach(([x, w, hgt], i) => {
      const y = 1160 - hgt; ctx.fillStyle = i % 2 ? '#1C2638' : '#222C40'; ctx.fillRect(x, y, w, hgt);
      ctx.fillStyle = '#121A2A'; ctx.beginPath(); ctx.moveTo(x - 20, y + 6); ctx.lineTo(x + w / 2, y - 120); ctx.lineTo(x + w + 20, y + 6); ctx.fill();
      for (const [wx, wy] of [[x + 40, y + 70], [x + w - 120, y + 70]]) {
        const dark = s.dark > (i * 2 + (wx > x + w / 2 ? 1 : 0) + 0.5) / 8;
        rr(ctx, wx, wy, 80, 90, 6); ctx.fillStyle = dark ? '#0A101C' : C.amber; ctx.fill(); if (!dark) bloom(ctx, wx + 40, wy + 45, 140, C.amber, 0.25);
      }
    });
    GERMS.forEach((gm, i) => { const x = gm.x + Math.sin(t * 0.6 + gm.p) * 40, y = gm.y + Math.cos(t * 0.5 + gm.p) * 30 - t * 6 % 60; germ(ctx, x, y, gm.r, t * 0.5 + i, s.germs * (0.6 + 0.4 * Math.sin(t + gm.p))); });
    figure(ctx, 560, 1200, { s: 0.95, body: C.coral, rim: C.amber, rimSide: -1, t, look: -0.3, mood: s.mood || 'worry' });
    ctx.restore();
  }

  // ---------- Jenner's study ----------
  const BOY = [720, 1180], BS = 0.72;
  const PX = (() => { const r = mulberry(7); return Array.from({ length: 12 }, () => ({ a: r() * Math.PI - Math.PI * 0.9, d: r(), r: 10 + r() * 6 })); })();
  function study(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, '#141C2A'); g.addColorStop(1, '#22293A'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // window with moon
    rr(ctx, 90, 440, 220, 280, 10); ctx.fillStyle = '#16284A'; ctx.fill(); bloom(ctx, 200, 530, 120, '#DDE8FF', 0.4); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(230, 520, 26, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0A101C'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(200, 440); ctx.lineTo(200, 720); ctx.moveTo(90, 580); ctx.lineTo(310, 580); ctx.stroke();
    // shelf with jars
    ctx.fillStyle = '#2E2A2A'; ctx.fillRect(480, 640, 420, 16);
    for (let k = 0; k < 4; k++) { rr(ctx, 500 + k * 100, 560, 64, 80, 12); ctx.fillStyle = hexA(k === 1 ? C.amber : '#8FB0D8', 0.35); ctx.fill(); }
    // desk + candle + book
    ctx.fillStyle = '#3A2A22'; ctx.fillRect(800, 960, 300, 26); ctx.fillRect(820, 986, 18, 194); ctx.fillRect(1060, 986, 18, 194);
    ctx.fillStyle = '#E8DCC0'; ctx.save(); ctx.translate(900, 950); ctx.rotate(-0.06); ctx.fillRect(-60, -10, 120, 16); ctx.restore();
    const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 4.1);
    ctx.fillStyle = '#E8E0D0'; ctx.fillRect(1000, 890, 20, 70); bloom(ctx, 1010, 872, 520, C.amber, 0.45 * fl); ctx.fillStyle = '#FFE2A0'; ctx.beginPath(); ctx.ellipse(1010, 876, 8, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#0E131E'; ctx.fillRect(-800, 1180, W + 1600, 1200);
    // flying pages
    if (s.pages > 0) for (let k = 0; k < 7; k++) { const p = (s.pages * 1.4 + k / 7) % 1; if (s.pages * 1.4 < k / 7) continue;
      const x = lerp(900, 1200, p) + Math.sin(p * 8 + k) * 40, y = lerp(940, 380, p) + k * 20; ctx.save(); ctx.globalAlpha = 1 - p; ctx.translate(x, y); ctx.rotate(p * 4 + k);
      ctx.fillStyle = '#EDE2C8'; ctx.fillRect(-34, -44, 68, 88); ctx.strokeStyle = '#9A8A70'; ctx.lineWidth = 3; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(-24, -26 + j * 18); ctx.lineTo(24, -26 + j * 18); ctx.stroke(); } ctx.restore(); }
    // Jenner
    figure(ctx, 340, 1180, { s: 1, body: C.teal, rim: C.amber, rimSide: 1, t, look: s.jLook ?? 0.6, mood: s.jMood || 'flat', armR: s.jArm || [70, 85] });
    // boy
    if (s.boy > 0) { ctx.save(); ctx.globalAlpha = s.boy;
      if (s.shield > 0) { const p = 1 + 0.03 * Math.sin(t * 4); ctx.save(); ctx.globalAlpha *= s.shield; ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 28; ctx.fillStyle = hexA(C.cyan, 0.07);
        ctx.beginPath(); ctx.arc(BOY[0], BOY[1] - 150, 190 * p, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
      const f = figure(ctx, BOY[0], BOY[1], { s: BS, body: C.mustard, rim: C.amber, rimSide: 1, t, look: -0.6, mood: s.bMood || 'flat', armL: [150, 120] });
      if (s.mark > 0) { bloom(ctx, BOY[0] - 70, BOY[1] - 230, 50, C.amber, 0.8 * s.mark); ctx.fillStyle = C.amber; ctx.globalAlpha = s.boy * s.mark; ctx.beginPath(); ctx.arc(BOY[0] - 70, BOY[1] - 230, 7, 0, 7); ctx.fill(); }
      if (s.fever > 0) { txt(ctx, 'FEVER', BOY[0], 790, 28, '#AFC0D6', 'center', s.fever); meter(ctx, BOY[0] - 110, 815, 220, s.temp, s.temp > 0.5 ? C.coral : C.cyan, s.fever); }
      ctx.restore(); }
    // inset: the milkmaid's hand with a cowpox sore
    if (s.inset > 0) { const cx = 720, cy = 560, R = 160; ctx.save(); ctx.globalAlpha = s.inset; const sc = settle(s.inset);
      ctx.translate(cx, cy); ctx.scale(sc, sc);
      ctx.fillStyle = '#0A1220'; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.save(); ctx.clip();
      ctx.fillStyle = C.violet; rr(ctx, -70, -10, 140, 150, 40); ctx.fill();
      for (let k = 0; k < 4; k++) { rr(ctx, -62 + k * 34, -90 + Math.abs(k - 1.5) * 12, 28, 100, 14); ctx.fill(); }
      ctx.save(); ctx.translate(-70, 40); ctx.rotate(-0.7); rr(ctx, -14, -70, 28, 80, 14); ctx.fill(); ctx.restore();
      bloom(ctx, 10, 50, 80, C.amber, 0.9); ctx.fillStyle = '#FFD28A'; ctx.beginPath(); ctx.arc(10, 50, 14, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
      ctx.restore(); txt(ctx, "MILKMAID'S HAND", cx, cy + R + 40, 28, '#AFC0D6', 'center', s.inset); }
    // the drop of cowpox fluid
    if (s.drop > 0 && s.drop < 1) { const p = ease(s.drop), x = lerp(730, BOY[0] - 70, p), y = lerp(610, BOY[1] - 230, p) - Math.sin(p * Math.PI) * 160;
      bloom(ctx, x, y, 70, C.amber, 0.8); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill(); }
    // smallpox specks approaching the boy, bouncing off the shield
    if (s.germs > 0) PX.forEach((g2, i) => { const ap = clamp(s.germs * 1.3 - g2.d * 0.3), dist = lerp(620, 200, out(ap)) + (s.bounce > 0 ? 260 * out(seg(s.bounce, g2.d * 0.3, 1)) : 0);
      const an = g2.a + Math.sin(t + i) * 0.05; germ(ctx, BOY[0] + Math.cos(an) * dist, BOY[1] - 150 + Math.sin(an) * dist * 0.8, g2.r, t + i, s.germs * (1 - seg(s.bounce || 0, 0.5, 1))); });
    ctx.restore();
  }

  // ---------- the word ----------
  function word(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createRadialGradient(540, 860, 50, 540, 860, 1000); g.addColorStop(0, '#22304A'); g.addColorStop(1, '#080D18'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 540, 1000, 420, C.amber, 0.2);
    cow(ctx, 520, 1180, 1.1, -1, t);
    const grow = s.grow, w = 'VACCA', w2 = 'VACCINE';
    const shown = grow > 0 ? w2.slice(0, 5) + w2.slice(5, 5 + Math.round(grow * 2)) : w;
    ctx.save(); ctx.font = `700 150px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const sc = settle(s.wa); ctx.translate(540, 560); ctx.scale(sc, sc); ctx.globalAlpha = clamp(s.wa * 2);
    ctx.shadowColor = grow > 0 ? C.cyan : C.amber; ctx.shadowBlur = 40; ctx.fillStyle = C.white; ctx.fillText(grow > 0.99 ? 'VACCINE' : shown, 0, 0); ctx.restore();
    txt(ctx, grow > 0 ? 'FROM VACCA, COW' : 'LATIN: COW', 540, 680, 38, grow > 0 ? C.cyan : C.amber, 'center', s.wa);
    ctx.restore();
  }

  // ---------- globe ----------
  const DOTS = (() => { const r = mulberry(29); return Array.from({ length: 46 }, () => { const a = r() * 7, d = Math.sqrt(r()) * 0.88; return { u: Math.cos(a) * d, v: Math.sin(a) * d, off: r() }; }); })();
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070C16'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const sr = mulberry(2); ctx.fillStyle = C.white; for (let i = 0; i < 80; i++) { ctx.globalAlpha = 0.15 + sr() * 0.4; ctx.fillRect(sr() * W, sr() * H, 2, 2); } ctx.globalAlpha = 1;
    const x = 540, y = 690, R = 300;
    bloom(ctx, x, y, R * 1.7, C.cyan, 0.22);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const og = ctx.createRadialGradient(x - 120, y - 120, 30, x, y, R * 1.1); og.addColorStop(0, '#3A72B8'); og.addColorStop(1, '#102A52'); ctx.fillStyle = og; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    const rot = t * 18; ctx.fillStyle = '#3A6A4A';
    for (const [u, v, w, h] of [[-0.45, -0.35, 0.32, 0.22], [-0.3, 0.25, 0.18, 0.35], [0.2, -0.3, 0.38, 0.2], [0.3, 0.2, 0.22, 0.3], [0.62, 0.42, 0.16, 0.12], [-0.05, -0.62, 0.3, 0.1]]) {
      const uu = ((u * R + rot + R * 1.2) % (R * 2.4)) - R * 1.2; ctx.beginPath(); ctx.ellipse(x + uu, y + v * R, w * R, h * R, 0.3, 0, 7); ctx.fill(); }
    const sh = ctx.createLinearGradient(x - R, 0, x + R, 0); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = sh; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    DOTS.forEach(d => { const lit = s.out < d.off * 0.95 + 0.02; const dx = x + d.u * R, dy = y + d.v * R;
      if (lit) { bloom(ctx, dx, dy, 34, SPOT, 0.7); ctx.fillStyle = SPOT; ctx.beginPath(); ctx.arc(dx, dy, 8, 0, 7); ctx.fill(); }
      else if (s.out < d.off * 0.95 + 0.12) { const p = (s.out - d.off * 0.95 - 0.02) / 0.1; ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(dx, dy, 8 + p * 30, 0, 7); ctx.stroke(); ctx.restore(); } });
    // small figures cheering on the horizon
    figure(ctx, 190, 1190, { s: 0.75, body: C.coral, rim: C.cyan, t, look: 0.4, mood: s.end > 0 ? 'smile' : 'flat', armR: s.end > 0 ? [-60, -80] : [70, 85] });
    figure(ctx, 890, 1190, { s: 0.75, body: C.violet, rim: C.cyan, t, look: -0.4, mood: s.end > 0 ? 'smile' : 'flat', armL: s.end > 0 ? [-120, -100] : [110, 95] });
    txt(ctx, '1980', 540, 1100, 100, C.amber, 'center', s.year);
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a) * (b == null ? 1 : 1 - seg(t, b - 0.4, b));
    const aV = fade(L(1), L(2)), aS = fade(L(3), L(9)), aW = fade(L(9), L(10)), aG = fade(L(10), E('rumour2') - 0.3);
    const farmA = 1 - aV - aS - aW - aG;
    if (farmA > 0) {
      const endPart = t > L(10);
      farm(ctx, t, { z: endPart ? lerp(1.12, 1.0, out(seg(t, E('rumour2') - 0.7, TL.duration))) : t < L(2) - 0.4 ? lerp(1.0, 1.12, ease(seg(t, 0, L(1)))) : lerp(1.1, 1.0, ease(seg(t, L(2) - 0.4, L(3)))),
        farmer: endPart ? 0 : seg(t, E('whispered') - 0.6, E('whispered')), halo: endPart ? 1 : seg(t, E('never') - 0.3, E('never') + 0.2), mood: 'smile', look: t > L(2) && !endPart ? -0.5 : 0.5 });
    }
    layerN(ctx, aV, c => village(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(1) - 0.4, L(2)))), dark: seg(t, E('scarred') - 0.3, E('every') + 0.6), germs: seg(t, E('smallpox') - 0.4, E('smallpox') + 0.3) }), 0);
    layerN(ctx, aS, c => study(c, t, {
      z: lerp(1.08, 1.0, out(seg(t, L(3) - 0.4, L(4)))) + 0.06 * ease(seg(t, L(6), E('nothing'))) - 0.06 * ease(seg(t, L(8) - 0.3, L(8) + 0.5)),
      cy: t > L(6) && t < L(8) ? 920 : 960, cx: t > L(6) && t < L(8) ? 620 : 540,
      boy: seg(t, E('boy') - 1.6, E('boy') - 0.8), inset: seg(t, E('fluid') - 0.3, E('fluid') + 0.2) * (1 - seg(t, E('scratched') + 0.6, E('scratched') + 1.0)),
      drop: seg(t, E('scratched') - 0.4, E('scratched') + 0.6), mark: seg(t, E('scratched') + 0.5, E('scratched') + 0.7) * (1 - seg(t, L(6), L(6) + 0.5)),
      fever: seg(t, E('fever') - 0.4, E('fever')) * (1 - seg(t, L(6) - 0.3, L(6))), temp: seg(t, E('fever') - 0.3, E('fever') + 0.4) * 0.85 * (1 - 0.8 * seg(t, E('fine') - 0.2, E('fine') + 0.4)),
      bMood: t > E('protected') - 0.3 ? 'smile' : t > E('exposed') ? 'worry' : t > E('fine') ? 'smile' : t > E('fever') - 0.2 ? 'sad' : 'flat',
      germs: seg(t, E('exposed') - 0.3, E('exposed') + 1.8) * (1 - seg(t, L(8) - 0.4, L(8))), bounce: seg(t, E('nothing') - 0.2, E('protected') + 0.6), shield: seg(t, E('nothing') - 0.3, E('nothing')) * (1 - seg(t, L(8) - 0.3, L(8))),
      pages: seg(t, E('wrote') - 0.2, L(9)), jMood: t > E('wrote') ? 'smile' : t > E('test') ? 'flat' : 'o', jLook: t > L(8) ? 0.9 : 0.6,
      jArm: t > L(8) ? [-10, 10] : t > E('test') - 0.2 && t < L(4) ? [-40, -60] : [70, 85] }), 1);
    layerN(ctx, aW, c => word(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(9) - 0.4, L(10)))), wa: seg(t, E('vacca') - 0.4, E('vacca') + 0.1), grow: seg(t, E('vaccine') - 0.2, E('vaccine') + 0.5) }), 2);
    layerN(ctx, aG, c => globe(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(10) - 0.4, L(11)))), out: seg(t, E('centuries') - 0.3, E('wiped') + 0.2), year: seg(t, E('y1980') - 0.2, E('y1980') + 0.2), end: seg(t, E('wiped') - 0.2, E('wiped')) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, '1796', C.amber, on('year') * till('rumour'), 60);
    badge(ctx, 540, 1460, 'A RUMOUR', C.cyan, off(1, on('rumour')), 54);
    badge(ctx, 540, 1460, 'SMALLPOX', C.coral, on('smallpox') * till('deadliest'), 58);
    badge(ctx, 540, 1460, 'ONE OF THE DEADLIEST', C.coral, on('deadliest') * till('every'), 44);
    badge(ctx, 540, 1460, 'IN EVERY TOWN', C.coral, off(2, on('every')), 50);
    badge(ctx, 540, 1460, 'COWPOX', C.amber, on('cowpox') * till('mild'), 56);
    badge(ctx, 540, 1460, 'A MILD ILLNESS', C.amber, on('mild') * till('never'), 50);
    badge(ctx, 540, 1460, 'NEVER GOT SMALLPOX', C.cyan, off(3, on('never')), 46);
    badge(ctx, 540, 1460, 'EDWARD JENNER', C.cyan, on('jenner') * till('test'), 52);
    badge(ctx, 540, 1460, 'TEST IT', C.amber, off(4, on('test')), 56);
    badge(ctx, 540, 1460, 'COWPOX FLUID', C.amber, on('fluid') * till('boy'), 52);
    badge(ctx, 540, 1460, 'AGE 8', C.cyan, on('boy') * till('phipps'), 58);
    badge(ctx, 540, 1460, 'JAMES PHIPPS', C.cyan, off(5, on('phipps')), 52);
    badge(ctx, 540, 1460, 'MILD FEVER', C.coral, on('fever') * till('fine'), 54);
    badge(ctx, 540, 1460, 'SOON FINE', C.cyan, off(6, on('fine')), 54);
    badge(ctx, 540, 1460, 'WEEKS LATER', C.amber, on('weeks') * till('exposed'), 52);
    badge(ctx, 540, 1460, 'SMALLPOX ITSELF', C.coral, off(7, on('exposed')), 50);
    badge(ctx, 540, 1460, 'NOTHING HAPPENED', C.cyan, on('nothing') * till('protected'), 48);
    badge(ctx, 540, 1460, 'PROTECTED', C.cyan, off(8, on('protected')), 58);
    badge(ctx, 540, 1460, 'NOT ALLOWED TODAY', C.coral, on('today') * till('wrote'), 46);
    badge(ctx, 540, 1460, 'WROTE IT ALL DOWN', C.amber, on('wrote') * till('spread'), 46);
    badge(ctx, 540, 1460, 'THE IDEA SPREAD', C.cyan, off(9, on('spread')), 48);
    badge(ctx, 540, 1460, 'VACCA = COW', C.amber, on('vacca') * till('vaccine'), 54);
    badge(ctx, 540, 1460, 'VACCINE', C.cyan, off(10, on('vaccine')), 60);
    badge(ctx, 540, 1460, 'AROUND THE WORLD', C.cyan, off(11, on('world')), 48);
    badge(ctx, 540, 1460, 'FIRST DISEASE WIPED OUT', C.cyan, on('wiped') * till('rumour2'), 42);
    badge(ctx, 540, 1460, 'FROM A RUMOUR', C.amber, on('rumour2'), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
