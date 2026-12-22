// Scene module: "Imagine holding a teaspoon of a neutron star" — sets: kitchen table at night (the stickman holds a
// teaspoon with a tiny blue-white glowing blob; a balance: the spoon outweighs a crowd) → space: a giant star swells and
// explodes, leaving a tiny bright core with sweeping beams → scale: the star beside a city skyline, then a balance against
// the Sun → kitchen: a kitchen scale's needle spins off the dial → the fall: through the table, through the floor, then a
// cut-away Earth with the glowing speck sinking → back to the spoon; the blob swells and bursts in a blinding explosion.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['One teaspoon', 'A dead star', 'City-sized, Sun-heavy', 'A billion tonnes', 'Nothing can hold it', 'But out here...', 'Set free'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  const NS = '#BFE8FF', GROUND = 1150;
  function blob(ctx, x, y, r, a = 1, t = 0) {
    bloom(ctx, x, y, r * 7, NS, 0.55 * a);
    ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#7FD0FF');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (1 + 0.05 * Math.sin(t * 9)), 0, 7); ctx.fill(); ctx.restore();
  }
  function spoon(ctx, x, y, s, rot, blobA, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#AEB8C6'; rr(ctx, -90, -6, 80, 12, 6); ctx.fill();
    ctx.beginPath(); ctx.ellipse(18, 0, 34, 20, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#7A8698'; ctx.beginPath(); ctx.ellipse(18, 2, 26, 13, 0, 0, 7); ctx.fill();
    ctx.restore();
    if (blobA > 0) blob(ctx, x + Math.cos(rot) * 18 * s, y + Math.sin(rot) * 18 * s - 8 * s, 13 * s, blobA, t);
  }
  function kitchenBg(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#17263B');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // window with stars
    rr(ctx, 620, 360, 300, 330, 12); ctx.fillStyle = '#081226'; ctx.fill(); const r = mulberry(6); ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 30; i++) { ctx.globalAlpha = 0.3 + r() * 0.6; ctx.beginPath(); ctx.arc(630 + r() * 280, 370 + r() * 310, 1 + r() * 2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 14; rr(ctx, 620, 360, 300, 330, 12); ctx.stroke(); ctx.fillStyle = '#2A3A50'; ctx.fillRect(764, 360, 12, 330);
    // pendant lamp
    ctx.strokeStyle = '#33465F'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(380, -100); ctx.lineTo(380, 470); ctx.stroke();
    ctx.fillStyle = '#33465F'; ctx.beginPath(); ctx.moveTo(320, 520); ctx.lineTo(440, 520); ctx.lineTo(405, 470); ctx.lineTo(355, 470); ctx.fill(); bloom(ctx, 380, 560, 420, C.amber, 0.45);
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
  }

  // ---------- set A: kitchen with the balance ----------
  function kitchen(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 900);
    kitchenBg(ctx);
    const f = figure(ctx, 250, GROUND, { s: 1, body: C.violet, rim: NS, rimSide: 1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: [-10, -20] });
    if (!s.noSpoon) spoon(ctx, f.hand[0] + 50, f.hand[1] - 4, 1.4, -0.1, 1, t);
    // table
    ctx.fillStyle = '#2B2420'; rr(ctx, 380, 960, 640, 26, 8); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(420, 986, 22, 164); ctx.fillRect(960, 986, 22, 164);
    // balance: tipped toward the spoon side
    if (s.bal > 0) {
      ctx.save(); ctx.globalAlpha = s.bal; const tip = 0.32 * out(s.tip), bx = 720, by = 760;
      ctx.fillStyle = '#5A6A80'; ctx.fillRect(bx - 8, by, 16, 200); rr(ctx, bx - 70, 945, 140, 16, 6); ctx.fill();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-tip); ctx.fillStyle = '#8A96A8'; rr(ctx, -170, -8, 340, 16, 8); ctx.fill(); ctx.restore();
      const lx = bx - 170 * Math.cos(tip), ly = by + 170 * Math.sin(tip), rx = bx + 170 * Math.cos(tip), ry = by - 170 * Math.sin(tip);
      ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 3;
      for (const [px, py] of [[lx, ly], [rx, ry]]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 60, py + 90); ctx.moveTo(px, py); ctx.lineTo(px + 60, py + 90); ctx.stroke();
        ctx.fillStyle = '#6A7890'; ctx.beginPath(); ctx.ellipse(px, py + 92, 70, 14, 0, 0, 7); ctx.fill(); }
      blob(ctx, lx, ly + 76, 12, 1, t);
      // crowd of tiny people on the right pan
      const r = mulberry(3); for (let k = 0; k < 9; k++) { const cx = rx - 52 + (k % 5) * 26 + (k > 4 ? 13 : 0), cy = ry + 86 - (k > 4 ? 26 : 0);
        ctx.fillStyle = [C.coral, C.teal, C.mustard, C.violet][k % 4]; rr(ctx, cx - 6, cy - 22, 12, 22, 5); ctx.fill(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy - 28, 7, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    // kitchen scale with spinning needle
    if (s.scale > 0) {
      ctx.save(); ctx.globalAlpha = s.scale; const sx = 700, sy = 840;
      rr(ctx, sx - 150, sy - 110, 300, 230, 30); ctx.fillStyle = '#C9D2DE'; ctx.fill(); ctx.fillStyle = '#F4F6FA'; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, 7); ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 3; for (let k = 0; k < 12; k++) { const a = k / 12 * 7; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 74, sy + Math.sin(a) * 74); ctx.lineTo(sx + Math.cos(a) * 86, sy + Math.sin(a) * 86); ctx.stroke(); }
      const na = -Math.PI / 2 + s.spin * 40; ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(na) * 70, sy + Math.sin(na) * 70); ctx.stroke();
      ctx.fillStyle = '#AEB8C6'; ctx.beginPath(); ctx.ellipse(sx, sy - 125, 130, 18, 0, 0, 7); ctx.fill();
      if (s.crack > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx - 40, sy - 60); ctx.lineTo(sx - 10, sy - 20); ctx.lineTo(sx - 30, sy + 20); ctx.lineTo(sx + 10, sy + 70); ctx.stroke(); }
      blob(ctx, sx, sy - 140, 12, 1, t); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set B: the dying star ----------
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04070F'); g.addColorStop(1, '#0C1626'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const r = mulberry(19); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 150; i++) { ctx.globalAlpha = 0.2 + r() * 0.5; ctx.beginPath(); ctx.arc(-300 + r() * 1700, -300 + r() * 2500, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const cx = 540, cy = 760;
    // giant star collapsing
    if (s.giant > 0) { ctx.save(); ctx.globalAlpha = s.giant; const R = 330 * (1 - 0.85 * s.collapse); bloom(ctx, cx, cy, R * 2.2, C.coral, 0.5);
      const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); gg.addColorStop(0, '#FFE0B0'); gg.addColorStop(0.6, C.coral); gg.addColorStop(1, '#8A2A1A'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.restore(); }
    // explosion shell
    if (s.boom > 0 && s.boom < 1) { ctx.save(); ctx.globalAlpha = 1 - s.boom; ctx.strokeStyle = '#FFE9B8'; ctx.lineWidth = 40 * (1 - s.boom); ctx.shadowColor = C.amber; ctx.shadowBlur = 60;
      ctx.beginPath(); ctx.arc(cx, cy, 60 + 900 * out(s.boom), 0, 7); ctx.stroke(); ctx.restore(); bloom(ctx, cx, cy, 900, '#FFFFFF', 0.8 * (1 - s.boom)); }
    // neutron star with beams
    if (s.ns > 0) {
      const an = t * 2.4; ctx.save(); ctx.globalAlpha = s.ns * 0.55; ctx.translate(cx, cy); ctx.rotate(an);
      const bg = ctx.createLinearGradient(0, -700, 0, 700); bg.addColorStop(0, hexA(NS, 0)); bg.addColorStop(0.45, hexA(NS, 0.9)); bg.addColorStop(0.55, hexA(NS, 0.9)); bg.addColorStop(1, hexA(NS, 0));
      ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-50, -700); ctx.lineTo(50, -700); ctx.closePath(); ctx.moveTo(0, 0); ctx.lineTo(-50, 700); ctx.lineTo(50, 700); ctx.closePath(); ctx.fill(); ctx.restore();
      blob(ctx, cx, cy, 30, s.ns, t);
    }
    ctx.restore();
  }

  // ---------- set C: size and weight ----------
  function compare(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04070F'); g.addColorStop(1, '#101C30'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // city skyline next to the star (same width)
    const r = mulberry(5); let x = 120;
    ctx.save(); ctx.globalAlpha = s.city;
    while (x < 520) { const w = 30 + r() * 40, h = 80 + r() * 260; ctx.fillStyle = '#1E2C42'; ctx.fillRect(x, 1000 - h, w, h);
      ctx.fillStyle = hexA(C.amber, 0.7); for (let yy = 1000 - h + 14; yy < 990; yy += 28) for (let xx = x + 6; xx < x + w - 8; xx += 14) if (r() > 0.55) ctx.fillRect(xx, yy, 6, 9); x += w + 6; }
    ctx.fillStyle = '#0B1220'; ctx.fillRect(80, 1000, 480, 14);
    ctx.restore();
    // the star, same width as the city
    blob(ctx, 790, 820, 180 * s.city, s.city, t);
    if (s.city > 0) { ctx.save(); ctx.globalAlpha = s.city * (1 - s.bal); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
      ctx.beginPath(); ctx.moveTo(120, 1060); ctx.lineTo(520, 1060); ctx.moveTo(610, 1060); ctx.lineTo(970, 1060); ctx.stroke(); ctx.restore(); }
    // balance vs the Sun
    if (s.bal > 0) {
      ctx.fillStyle = `rgba(4,7,15,${0.85 * s.bal})`; ctx.fillRect(-800, -800, W + 1600, H + 1600);
      ctx.save(); ctx.globalAlpha = s.bal; const tip = 0.22 * out(s.tip), bx = 540, by = 720;
      ctx.fillStyle = '#5A6A80'; ctx.fillRect(bx - 10, by, 20, 360); rr(ctx, bx - 110, 1070, 220, 20, 8); ctx.fill();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-tip); ctx.fillStyle = '#8A96A8'; rr(ctx, -360, -10, 720, 20, 10); ctx.fill(); ctx.restore();
      const lx = bx - 340 * Math.cos(tip), ly = by + 340 * Math.sin(tip), rx = bx + 340 * Math.cos(tip), ry = by - 340 * Math.sin(tip);
      for (const [px, py] of [[lx, ly], [rx, ry]]) { ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 100, py + 160); ctx.moveTo(px, py); ctx.lineTo(px + 100, py + 160); ctx.stroke();
        ctx.fillStyle = '#6A7890'; ctx.beginPath(); ctx.ellipse(px, py + 162, 120, 20, 0, 0, 7); ctx.fill(); }
      blob(ctx, lx, ly + 132, 26, 1, t);
      // the Sun, drawn smaller than life (it would be vast) — sits on the higher pan
      const su = ry + 60; bloom(ctx, rx, su, 260, C.amber, 0.6); const sg = ctx.createRadialGradient(rx, su, 0, rx, su, 95); sg.addColorStop(0, '#FFF3D6'); sg.addColorStop(1, C.amber);
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(rx, su, 95, 0, 7); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set E: the fall ----------
  function fall(ctx, t, s) {
    // phase 1: room view, speck punches through table then floor; camera follows down
    ctx.save(); camera(ctx, s.z, 540, s.cy);
    kitchenBg(ctx);
    const fh = figure(ctx, 250, GROUND, { s: 1, body: C.violet, rim: NS, rimSide: 1, t, look: 0.6, mood: 'o', armL: [110, 95], armR: [-10, -20] });
    spoon(ctx, fh.hand[0] + 50, fh.hand[1] - 4, 1.4, 0.35, 0, t);
    // table with a hole
    ctx.fillStyle = '#2B2420'; rr(ctx, 380, 960, 640, 26, 8); ctx.fill(); ctx.fillStyle = '#1C1714'; ctx.fillRect(420, 986, 22, 164); ctx.fillRect(960, 986, 22, 164);
    if (s.y > 960) { ctx.fillStyle = '#05080E'; ctx.beginPath(); ctx.ellipse(560, 972, 22, 10, 0, 0, 7); ctx.fill(); }
    if (s.y > GROUND) { ctx.fillStyle = '#05080E'; ctx.beginPath(); ctx.ellipse(560, GROUND + 8, 26, 10, 0, 0, 7); ctx.fill(); }
    // ground layers below the floor
    const gg = ctx.createLinearGradient(0, GROUND + 30, 0, GROUND + 1400); gg.addColorStop(0, '#2A1E18'); gg.addColorStop(1, '#5A2A14'); ctx.fillStyle = gg; ctx.fillRect(-600, GROUND + 30, W + 1200, 1600);
    ctx.fillStyle = '#3A2A20'; for (let k = 0; k < 6; k++) ctx.fillRect(-600, GROUND + 160 + k * 200, W + 1200, 10);
    if (s.y > GROUND) { ctx.save(); ctx.strokeStyle = hexA(NS, 0.5); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, GROUND + 20); ctx.lineTo(560, s.y); ctx.stroke(); ctx.restore(); }
    // debris
    for (const [y0, e0] of [[972, s.tHit], [GROUND + 8, s.fHit]]) if (e0 > 0 && e0 < 1) { const r = mulberry(Math.round(y0)); for (let k = 0; k < 10; k++) { const a = r() * Math.PI, v = 80 + r() * 140;
      ctx.fillStyle = hexA('#8A7050', 1 - e0); ctx.fillRect(560 + Math.cos(a) * v * e0, y0 - Math.sin(a) * v * e0 + 200 * e0 * e0, 8, 8); } }
    blob(ctx, 560, s.y, 12, 1, t);
    ctx.restore();
  }
  function earth(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    ctx.fillStyle = '#04070F'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const cx = 540, cy = 820, R = 420;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#2E6BD8'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    // cut-away wedge: crust, mantle, core
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R + 2, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5); ctx.closePath(); ctx.fillStyle = '#C2551E'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * 0.55, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5); ctx.closePath(); ctx.fillStyle = '#F2B25C'; ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#3FA060'; ctx.beginPath(); ctx.ellipse(cx - 220, cy + 60, 90, 140, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx + 240, cy + 140, 70, 110, -0.3, 0, 7); ctx.fill();
    bloom(ctx, cx, cy, R * 1.4, C.cyan, 0.15);
    const y = lerp(cy - R - 10, cy - 60, out(s.p)); ctx.save(); ctx.strokeStyle = hexA(NS, 0.6); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, y); ctx.stroke(); ctx.restore();
    blob(ctx, cx, y, 10, 1, t);
    ctx.restore();
  }

  // ---------- set F: the burst ----------
  function burst(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    kitchenBg(ctx);
    const f = figure(ctx, 250, GROUND, { s: 1, body: C.violet, rim: NS, rimSide: 1, t, look: 0.8, mood: s.mood, armL: [110, 95], armR: [-10, -20] });
    const bx = f.hand[0] + 50 + Math.cos(-0.1) * 18 * 1.4, by = f.hand[1] - 4 - 0.1 * 18 * 1.4 - 11;
    spoon(ctx, f.hand[0] + 50, f.hand[1] - 4, 1.4, -0.1, 0, t);
    if (s.boom < 0.05) blob(ctx, bx, by, 18 * (1 + 0.6 * s.swell), 1, t);
    else { bloom(ctx, bx, by, 500, C.amber, 0.5 * (1 - s.boom)); ctx.fillStyle = `rgba(3,5,10,${0.25 * s.boom})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
    if (s.boom > 0) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const k = out(s.boom); ctx.fillStyle = hexA('#FFFFFF', 0.95 * (1 - seg(s.boom, 0.15, 1)) ); ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = hexA(i ? C.amber : NS, 0.8 * (1 - k)); ctx.lineWidth = 50 * (1 - k); ctx.beginPath(); ctx.arc(540, 820, 100 + k * (900 - i * 200), 0, 7); ctx.stroke(); }
      bloom(ctx, 540, 820, 1200, '#FFE9B8', 0.9 * (1 - 0.6 * k));
      ctx.restore();
    }
  }

  function draw(ctx, t) {
    const aSpace = seg(t, L(1) - 0.4, L(1) + 0.1), aCmp = seg(t, L(2) - 0.4, L(2) + 0.1), aK2 = seg(t, L(3) - 0.4, L(3)), aFall = seg(t, E('drops') - 0.35, E('drops'));
    const aEarth = seg(t, E('down') - 0.3, E('down') + 0.1), aBurst = seg(t, L(5) - 0.4, L(5) + 0.1);
    if (aSpace < 1) kitchen(ctx, t, { z: 1.08 + 0.12 * seg(t, 0, L(1)), cy: 860, bal: seg(t, E('weighs') - 0.3, E('weighs') + 0.3), tip: seg(t, E('everyone') - 0.2, E('together')), look: t > E('weighs') ? 0.9 : 0.3, mood: t > E('together') ? 'o' : 'smile' });
    layerN(ctx, aSpace * (1 - aCmp), c => space(c, t, { z: lerp(1.0, 1.12, seg(t, L(1), L(2))), giant: 1 - seg(t, E('explodes') - 0.1, E('explodes') + 0.1), collapse: seg(t, E('crushed') - 0.3, E('explodes')), boom: seg(t, E('explodes') - 0.1, E('explodes') + 1.0), ns: seg(t, E('explodes') + 0.1, E('explodes') + 0.6) }), 0);
    layerN(ctx, aCmp * (1 - aK2), c => compare(c, t, { z: lerp(1.0, 1.06, seg(t, L(2), L(3))), city: seg(t, L(2) - 0.2, E('city') + 0.2), bal: seg(t, E('heavier') - 0.3, E('heavier') + 0.1), tip: seg(t, E('sun') - 0.2, E('sun') + 0.4) }), 1);
    layerN(ctx, aK2 * (1 - aFall), c => kitchen(c, t, { z: 1.2, cy: 880, scale: 1, spin: seg(t, L(3), E('tonnes') + 0.6), crack: t > E('tonnes') ? 1 : 0, look: 0.9, mood: 'o', noSpoon: true }), 2);
    layerN(ctx, aFall * (1 - aEarth), c => {
      const yb = t < E('table') ? lerp(820, 972, seg(t, E('drops') - 0.2, E('table'))) : t < E('floor') ? lerp(972, GROUND + 8, seg(t, E('table'), E('floor'))) : lerp(GROUND + 8, GROUND + 900, seg(t, E('floor'), E('down')));
      fall(c, t, { z: 1.1, cy: lerp(900, 1500, ease(seg(t, E('floor') - 0.4, E('down')))), y: yb, tHit: seg(t, E('table'), E('table') + 0.8), fHit: seg(t, E('floor'), E('floor') + 0.8) });
    }, 3);
    layerN(ctx, aEarth * (1 - aBurst), c => earth(c, t, { z: lerp(1.3, 1.0, ease(seg(t, E('down') - 0.3, E('earth2') + 0.4))), p: seg(t, E('down'), L(5)) }), 4);
    layerN(ctx, aBurst, c => burst(c, t, { z: lerp(1.15, 1.3, seg(t, L(5), E('burst'))), swell: seg(t, E('gravity') - 0.3, E('burst')), boom: seg(t, E('burst') - 0.05, TL.duration), mood: t > E('burst') ? 'o' : t > E('freed') ? 'worry' : 'flat' }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 470, 'ONE TEASPOON', C.cyan, on('teaspoon') * till('everyone'), 48);
    badge(ctx, 540, 470, 'MORE THAN EVERYONE', C.amber, off(1, on('everyone')), 44);
    badge(ctx, 540, 1460, 'NEUTRON STAR', C.cyan, on('neutron') * till('crushed'), 48);
    badge(ctx, 540, 1460, 'CRUSHED CORE', C.amber, off(2, on('crushed')), 48);
    badge(ctx, 540, 1460, 'CITY-SIZED', C.cyan, on('city') * till('heavier'), 48);
    badge(ctx, 540, 1460, 'HEAVIER THAN THE SUN', C.amber, off(3, on('heavier')), 42);
    badge(ctx, 540, 470, 'A BILLION TONNES', C.coral, off(4, on('billion', 0.25)), 48);
    badge(ctx, 540, 470, 'TABLE', C.white, on('table') * till('floor'), 46);
    badge(ctx, 540, 470, 'FLOOR', C.white, on('floor') * till('down'), 46);
    badge(ctx, 540, 1460, 'INTO THE EARTH', C.amber, off(5, on('down')), 46);
    badge(ctx, 540, 1460, 'NO STAR GRAVITY', C.cyan, on('gravity') * till('burst'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) * (i === 6 ? 1 - seg(t, E('burst') - 0.1, E('burst') + 0.1) * 0.0 : 1) };
  }
  return { draw, headline };
})();
