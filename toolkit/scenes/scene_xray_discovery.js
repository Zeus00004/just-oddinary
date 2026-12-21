// Scene module: "How X-rays were discovered by accident" — sets: dark 1895 lab (buzzing glass tube wrapped in black card,
// coated screen on the bench glows green; push-ins on tube and screen; invisible rays; paper, wood and a book can't stop them) →
// glowing screen close-up (a hand rises, its bones show) → photographic plate of his wife's hand with the ring →
// clinic lightbox (a bullet and a broken bone found).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A lab in 1895', 'Wilhelm Röntgen', 'Light-proof card', 'Yet: a green glow', 'X = unknown', 'Through almost anything', 'His own bones', 'Ring and all', 'Medicine, changed'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  const GRN = '#8CFFA0', TUBE = '#B79CFF', GROUND = 1150;
  const TX = 290, TY = 880, SX = 830, SY = 850;

  // a hand, fingers up; o: {flesh, bone, ring, a, boneA}
  function hand(ctx, x, y, s, o) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = o.a ?? 1;
    const F = [[-78, -40, 150, 0.28], [-34, -60, 205, 0.08], [10, -64, 220, 0], [54, -58, 200, -0.08], [-120, 40, 130, 0.9]];
    ctx.fillStyle = o.flesh;
    rr(ctx, -105, -60, 200, 230, 60); ctx.fill(); rr(ctx, -80, 120, 150, 260, 40); ctx.fill();
    for (const [fx, fy, len, rot] of F) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(-rot); rr(ctx, -21, -len, 42, len + 20, 21); ctx.fill(); ctx.restore(); }
    if (o.boneA > 0) {
      ctx.globalAlpha = (o.a ?? 1) * o.boneA; ctx.strokeStyle = o.bone; ctx.lineCap = 'round'; ctx.shadowColor = o.glow || 'transparent'; ctx.shadowBlur = o.glow ? 14 : 0;
      for (const [fx, fy, len, rot] of F) {
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(-rot);
        // metacarpal down to the wrist, then phalanges
        ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(fx > -100 ? -fx * 0.45 : 40, 150 - fy); ctx.stroke();
        const segs = fx < -100 ? 2 : 3; let yy = -6;
        for (let k = 0; k < segs; k++) { const l = (len - 24) / segs; ctx.lineWidth = 12 - k * 2; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(0, yy - l + 10); ctx.stroke(); yy -= l; }
        ctx.restore();
      }
      ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-40, 190); ctx.lineTo(-40, 380); ctx.moveTo(30, 190); ctx.lineTo(30, 380); ctx.stroke();
      ctx.fillStyle = o.bone; for (const [bx, by] of [[-50, 150], [-10, 140], [30, 150], [-30, 175], [10, 178]]) { ctx.beginPath(); ctx.arc(bx, by, 17, 0, 7); ctx.fill(); }
    }
    if (o.ring) {
      ctx.globalAlpha = (o.a ?? 1); ctx.save(); ctx.translate(54, -58); ctx.rotate(0.08);
      ctx.fillStyle = o.ring; ctx.shadowColor = o.ringGlow || 'transparent'; ctx.shadowBlur = o.ringGlow ? 20 : 0; rr(ctx, -27, -44, 54, 20, 7); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set A: lab ----------
  function lab(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0A111E'); g.addColorStop(1, '#172539');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // shelves with bottles
    ctx.fillStyle = '#1E2C42'; ctx.fillRect(560, 470, 420, 14); ctx.fillRect(560, 620, 420, 14);
    const r = mulberry(17); for (let i = 0; i < 9; i++) { const x = 580 + i * 44, h = 50 + r() * 60; rr(ctx, x, 470 - h, 30, h, 8); ctx.fillStyle = mix('#2A3A50', '#4A3A60', r()); ctx.fill(); }
    for (let i = 0; i < 7; i++) { const x = 590 + i * 56, h = 40 + r() * 70; rr(ctx, x, 620 - h, 40, h, 6); ctx.fillStyle = mix('#2A3A50', '#5A4A30', r()); ctx.fill(); }
    // gas lamp on the wall
    ctx.fillStyle = '#33465F'; ctx.fillRect(150, 470, 12, 60); rr(ctx, 126, 420, 60, 60, 12); ctx.fill();
    ctx.fillStyle = mix('#33465F', '#FFD9A0', s.lamp); ctx.beginPath(); ctx.arc(156, 450, 18, 0, 7); ctx.fill(); bloom(ctx, 156, 450, 420, C.amber, 0.5 * s.lamp);
    // floor
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // the man behind the bench
    figure(ctx, 560, GROUND - 10, { s: 0.98, body: C.mustard, rim: s.screen > 0.3 ? GRN : C.cyan, rimSide: 1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: s.point ? [-25, -30] : [70, 85] });
    // bench
    ctx.fillStyle = '#2B2420'; rr(ctx, 40, 990, 1000, 34, 8); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(60, 1024, 960, 140);
    ctx.fillStyle = hexA(C.amber, 0.18 * s.lamp + 0.05); ctx.fillRect(40, 990, 1000, 5);
    // induction coil box + wires
    rr(ctx, 70, 900, 110, 90, 10); ctx.fillStyle = '#3A2E28'; ctx.fill(); ctx.fillStyle = '#B87333'; for (let k = 0; k < 6; k++) ctx.fillRect(84 + k * 15, 912, 8, 66);
    ctx.strokeStyle = '#B87333'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(180, 920); ctx.quadraticCurveTo(200, 860, TX - 120, TY); ctx.moveTo(180, 960); ctx.quadraticCurveTo(300, 990, TX + 120, TY); ctx.stroke();
    // tube on its stand
    ctx.fillStyle = '#3A4A60'; ctx.fillRect(TX - 6, TY + 40, 12, 110); rr(ctx, TX - 50, 980, 100, 12, 6); ctx.fill();
    const on = s.on * (0.85 + 0.15 * Math.sin(t * 40) * Math.sin(t * 7));
    bloom(ctx, TX, TY, 260, TUBE, 0.6 * on * (1 - s.card));
    ctx.save(); ctx.beginPath(); ctx.ellipse(TX, TY, 120, 52, 0, 0, 7); ctx.fillStyle = hexA(TUBE, 0.15 + 0.45 * on); ctx.fill();
    ctx.strokeStyle = hexA('#DDE6FF', 0.6); ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(TX - 150, TY); ctx.lineTo(TX - 80, TY); ctx.moveTo(TX + 150, TY); ctx.lineTo(TX + 70, TY); ctx.stroke();
    if (on > 0.1) { ctx.strokeStyle = hexA('#F0E8FF', 0.8 * on); ctx.lineWidth = 3; ctx.beginPath(); const rr2 = mulberry(Math.floor(t * 20)); ctx.moveTo(TX - 78, TY); for (let k = 1; k <= 8; k++) ctx.lineTo(TX - 78 + k * 18, TY + (rr2() - 0.5) * 24); ctx.stroke(); }
    ctx.restore();
    // black card wrap
    if (s.card > 0) {
      ctx.save(); ctx.globalAlpha = clamp(s.card * 1.5); const w = 270 * out(s.card);
      rr(ctx, TX - 135, TY - 70, w, 140, 14); ctx.fillStyle = '#0B0D12'; ctx.fill(); ctx.strokeStyle = '#2A2F3A'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    }
    // invisible rays (dashed)
    if (s.rays > 0) {
      ctx.save(); ctx.globalAlpha = s.rays * 0.85; ctx.strokeStyle = GRN; ctx.lineWidth = 5; ctx.setLineDash([6, 22]); ctx.lineDashOffset = -t * 120; ctx.shadowColor = GRN; ctx.shadowBlur = 10;
      for (const dy of [-60, -20, 20, 60]) { ctx.beginPath(); ctx.moveTo(TX + 140, TY + dy * 0.5); ctx.lineTo(SX - 80, SY + dy); ctx.stroke(); }
      ctx.restore();
    }
    // screen on its stand
    ctx.fillStyle = '#3A4A60'; ctx.fillRect(SX - 6, SY + 90, 12, 60); rr(ctx, SX - 50, 980, 100, 12, 6); ctx.fill();
    rr(ctx, SX - 90, SY - 110, 180, 210, 10); ctx.fillStyle = '#2B2420'; ctx.fill();
    rr(ctx, SX - 76, SY - 96, 152, 182, 6); ctx.fillStyle = mix('#3A3F36', GRN, s.screen * (0.85 + 0.15 * Math.sin(t * 30))); ctx.fill();
    bloom(ctx, SX, SY, 360, GRN, 0.55 * s.screen);
    // objects placed between: paper, wood, book
    const ox = 560;
    if (s.paper > 0) { ctx.save(); ctx.globalAlpha = s.paper; ctx.translate(ox - 70, 990 - 140 * out(s.paper)); ctx.fillStyle = '#D8D2C0'; ctx.fillRect(-4, -110, 8, 120); ctx.restore(); }
    if (s.wood > 0) { ctx.save(); ctx.globalAlpha = s.wood; ctx.translate(ox, 990); ctx.fillStyle = '#7A5030'; rr(ctx, -24, -120 * out(s.wood), 48, 120 * out(s.wood), 6); ctx.fill(); ctx.restore(); }
    if (s.book > 0) { ctx.save(); ctx.globalAlpha = s.book; ctx.translate(ox + 80, 990); const h = 150 * out(s.book); rr(ctx, -40, -h, 80, h, 6); ctx.fillStyle = '#6A2A2A'; ctx.fill(); ctx.fillStyle = '#E8DCC0'; ctx.fillRect(-34, -h + 8, 6, h - 16); ctx.restore(); }
    ctx.fillStyle = `rgba(3,6,12,${0.35 * (1 - s.lamp)})`; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.restore();
  }

  // ---------- set B: screen close-up with the hand ----------
  function screenClose(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    ctx.fillStyle = '#05090F'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    rr(ctx, 150, 330, 780, 860, 20); ctx.fillStyle = '#2B2420'; ctx.fill();
    const f = 0.85 + 0.15 * Math.sin(t * 30);
    rr(ctx, 180, 360, 720, 800, 10); const g = ctx.createRadialGradient(540, 760, 50, 540, 760, 520); g.addColorStop(0, mix('#3A3F36', GRN, f)); g.addColorStop(1, mix('#1A2018', '#4CC070', f));
    ctx.fillStyle = g; ctx.fill(); bloom(ctx, 540, 760, 700, GRN, 0.35);
    ctx.save(); rr(ctx, 180, 360, 720, 800, 10); ctx.clip();
    // hand shadow on the screen: flesh = faint shadow, bones = dark shadow
    hand(ctx, 560, lerp(1500, 860, out(s.hand)), 1.25, { flesh: hexA('#1F4A2A', 0.45), bone: '#0F2416', boneA: s.bones, a: 1 });
    ctx.restore();
    ctx.restore();
  }

  // ---------- set C: photographic plate ----------
  function plate(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    const g = ctx.createRadialGradient(540, 820, 80, 540, 820, 1000); g.addColorStop(0, '#1E2A3E'); g.addColorStop(1, '#070B14'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 500, 600, C.amber, 0.25);
    ctx.save(); ctx.translate(540, 820); ctx.rotate(-0.04);
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; rr(ctx, -330, -440, 660, 840, 12); ctx.fillStyle = '#C9B89A'; ctx.fill(); ctx.shadowBlur = 0;
    rr(ctx, -300, -410, 600, 780, 6); ctx.fillStyle = '#2A2C30'; ctx.fill();
    const dev = s.dev;
    ctx.save(); rr(ctx, -300, -410, 600, 780, 6); ctx.clip();
    hand(ctx, 0, 60, 1.15, { flesh: hexA('#8A8F98', 0.55 * dev), bone: '#F4F1EA', boneA: dev, ring: '#FFFFFF', ringGlow: s.ring > 0 ? C.amber : null, a: 1 });
    ctx.restore();
    if (s.ring > 0) bloom(ctx, 72, -200, 120, C.amber, 0.6 * s.ring);
    ctx.restore();
    ctx.restore();
  }

  // ---------- set D: clinic ----------
  function clinic(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0C1626'); g.addColorStop(1, '#1A2A42'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#182234'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // lightbox
    const bx = 380, by = 420, bw = 560, bh = 520;
    bloom(ctx, bx + bw / 2, by + bh / 2, 600, '#DDEBFF', 0.3);
    rr(ctx, bx - 16, by - 16, bw + 32, bh + 32, 14); ctx.fillStyle = '#2A3A50'; ctx.fill();
    rr(ctx, bx, by, bw, bh, 8); ctx.fillStyle = '#C8D8EE'; ctx.fill();
    // film 1: arm bone with a crack
    ctx.fillStyle = '#121820'; ctx.fillRect(bx + 20, by + 20, 250, bh - 40); ctx.fillRect(bx + 290, by + 20, 250, bh - 40);
    ctx.strokeStyle = '#E8EEF8'; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(bx + 120, by + 60); ctx.lineTo(bx + 150, by + bh - 60); ctx.stroke();
    ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(bx + 190, by + 70); ctx.lineTo(bx + 205, by + bh - 70); ctx.stroke();
    if (s.broken > 0) { ctx.strokeStyle = '#121820'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx + 112, by + 268); ctx.lineTo(bx + 130, by + 258); ctx.lineTo(bx + 146, by + 274); ctx.lineTo(bx + 162, by + 262); ctx.stroke();
      ctx.save(); ctx.globalAlpha = s.broken; ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.shadowColor = C.coral; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(bx + 137, by + 266, 60, 0, 7); ctx.stroke(); ctx.restore(); }
    // film 2: ribs with a bullet
    ctx.strokeStyle = '#C8D2E0'; ctx.lineWidth = 12; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(bx + 415, by + 110 + k * 62, 100, 30, 0, Math.PI * 0.05, Math.PI * 0.95, true); ctx.stroke(); }
    ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 10; rr(ctx, bx + 440, by + 250, 24, 44, 12); ctx.fill(); ctx.shadowBlur = 0;
    if (s.bullet > 0) { ctx.save(); ctx.globalAlpha = s.bullet; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(bx + 452, by + 272, 55, 0, 7); ctx.stroke(); ctx.restore(); }
    figure(ctx, 230, GROUND, { s: 0.95, body: C.teal, rim: '#DDEBFF', rimSide: 1, t, look: 0.8, mood: 'smile', armL: [110, 95], armR: [-35, -25] });
    figure(ctx, 760, GROUND + 60, { s: 0.75, body: C.violet, rim: '#DDEBFF', rimSide: -1, t, look: -0.5, mood: s.patient, pose: 'sit', face: -1, armL: [110, 95], armR: [80, 90] });
    ctx.restore();
  }

  function draw(ctx, t) {
    const aScr = seg(t, L(6) - 0.45, L(6) + 0.05);
    const aPlate = seg(t, L(7) - 0.45, L(7) + 0.05);
    const aClin = seg(t, L(8) - 0.45, L(8) + 0.05);
    if (aScr < 1) {
      // camera path: wide → tube (line 1–2) → screen (line 3) → wide (4–5)
      const kTube = ease(seg(t, L(1) - 0.3, L(1) + 0.8)) * (1 - ease(seg(t, L(3) - 0.3, L(3) + 0.6)));
      const kScr = ease(seg(t, L(3) - 0.3, L(3) + 0.6)) * (1 - ease(seg(t, L(4) - 0.2, L(4) + 0.7)));
      const z = 1.15 + 0.6 * kTube + 0.55 * kScr + 0.06 * seg(t, 0, L(1));
      lab(ctx, t, {
        z, cx: 540 + (TX - 540) * kTube + (SX - 540) * kScr, cy: 880 + (TY - 880) * kTube + (SY - 880) * kScr,
        lamp: 1 - seg(t, 0.6, 2.0) * 0.85,
        on: seg(t, E('glowing') - 0.4, E('glowing')),
        card: seg(t, E('card') - 0.3, E('card') + 0.5) * (1 - seg(t, L(1) - 0.2, L(1) + 0.3)) + seg(t, E('blocked') - 0.6, E('blocked') + 0.3),
        screen: seg(t, E('glow') - 0.3, E('glow') + 0.2) * (1 - seg(t, L(1) - 0.2, L(1) + 0.2)) + seg(t, E('green') - 0.3, E('green') + 0.2),
        rays: seg(t, E('invisible') - 0.2, E('invisible') + 0.5) * (t < L(5) ? 1 : 0.6),
        paper: seg(t, E('paper') - 0.2, E('paper') + 0.2), wood: seg(t, E('wood') - 0.2, E('wood') + 0.2), book: seg(t, E('book') - 0.2, E('book') + 0.2),
        look: t > E('glow') - 0.3 && t < L(1) || t > L(3) ? 0.8 : 0.1, point: t > E('x') - 0.3 && t < L(5),
        mood: t > E('glow') && t < L(1) ? 'o' : t > E('green') && t < L(4) + 1 ? 'o' : t > E('book') ? 'smile' : 'flat'
      });
    }
    layerN(ctx, aScr * (1 - aPlate), c => screenClose(c, t, { z: lerp(1.0, 1.08, seg(t, L(6), L(7))), hand: seg(t, E('held') - 0.3, E('hand') + 0.4), bones: seg(t, E('bones') - 0.5, E('bones') + 0.2) }), 0);
    layerN(ctx, aPlate * (1 - aClin), c => plate(c, t, { z: lerp(0.96, 1.06, seg(t, L(7), L(8))), dev: seg(t, L(7) - 0.2, E('wife') + 0.5), ring: seg(t, E('ring') - 0.3, E('ring') + 0.2) }), 1);
    layerN(ctx, aClin, c => clinic(c, t, { z: lerp(1.0, 1.08, seg(t, L(8), TL.duration)), bullet: seg(t, E('bullets') - 0.2, E('bullets') + 0.2), broken: seg(t, E('broken') - 0.2, E('broken') + 0.2), patient: t > E('broken') ? 'smile' : 'worry' }), 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, '1895', C.amber, on('y1895') * (1 - seg(t, E('card') - 0.4, E('card') - 0.2)), 54);
    badge(ctx, 540, 470, 'BLACK CARD', C.white, on('card') * (1 - seg(t, E('glow') - 0.4, E('glow') - 0.2)), 48);
    badge(ctx, 540, 470, 'IT GLOWS', '#8CFFA0', off(1, on('glow')), 50);
    badge(ctx, 540, 470, 'RÖNTGEN', C.amber, off(2, on('name', 0.25)) * (1 - seg(t, E('air') - 0.4, E('air') - 0.2)), 50);
    badge(ctx, 540, 470, 'ALMOST NO AIR', C.cyan, off(2, on('air')), 46);
    badge(ctx, 540, 470, 'NO LIGHT OUT', C.coral, off(3, on('blocked')), 48);
    badge(ctx, 540, 470, 'GREEN GLOW', '#8CFFA0', off(4, on('green')), 48);
    badge(ctx, 540, 470, 'INVISIBLE', '#8CFFA0', off(5, on('invisible')) * (1 - seg(t, E('x') - 0.4, E('x') - 0.2)), 48);
    badge(ctx, 540, 470, 'X = UNKNOWN', C.amber, off(5, on('x', 0.25)), 54);
    badge(ctx, 540, 470, 'WEEKS', C.white, off(6, on('weeks')) * (1 - seg(t, E('paper') - 0.4, E('paper') - 0.2)), 48);
    badge(ctx, 260, 1460, 'PAPER', '#8CFFA0', off(6, on('paper')), 40);
    badge(ctx, 540, 1460, 'WOOD', '#8CFFA0', off(6, on('wood')), 40);
    badge(ctx, 820, 1460, 'BOOK', '#8CFFA0', off(6, on('book')), 40);
    badge(ctx, 540, 470, 'BONES', C.white, off(7, on('bones', 0.25)), 52);
    badge(ctx, 540, 1460, 'RING AND ALL', C.amber, off(8, on('ring')), 46);
    badge(ctx, 540, 1480, 'WITHIN MONTHS', C.cyan, on('months') * (1 - seg(t, E('bullets') - 0.4, E('bullets') - 0.2)), 46);
    badge(ctx, 300, 1480, 'BROKEN BONES', C.coral, on('broken'), 40);
    badge(ctx, 800, 1480, 'BULLETS', C.amber, on('bullets'), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
