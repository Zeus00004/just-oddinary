// Scene module: "How an induction hob heats the pan, not your hand" — sets: late-night kitchen, a pan boiling on a black
// glass hob while a hand rests on the glass beside it (push-in) → cutaway diagram: glass slab, copper coil underneath, current
// flipping back and forth, magnetic field loops flipping colour → the pan drops in, the field reaches its base, swirling
// currents spin inside the metal and it glows amber; the glass stays cool → split: a glass pot stays cold, a magnet sticks to
// the iron pan.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Hot pan, cool glass', 'Under the glass', 'Flipping current', 'Flipping field', 'Into the pan', 'Swirling currents', 'Metal heats itself', 'Not the glass', 'The magnet test'];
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
  const COPPER = '#E0894A', HOT = '#FF8A3A';
  const flip = t => Math.sin(t * Math.PI * 2 * 1.1); // stylised: real field flips tens of thousands of times a second

  // steam wisps rising from (x, y)
  function steam(ctx, t, x, y, a, w = 220, rise = 300) {
    if (a <= 0) return;
    for (let k = 0; k < 5; k++) {
      const ph = (t * 0.35 + k / 5) % 1;
      ctx.save(); ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.45; ctx.strokeStyle = '#DDE6F2'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let j = 0; j <= 16; j++) { const yy = y - ph * rise - j * 12, xx = x - w / 2 + k * (w / 4) + Math.sin(j * 0.5 + t * 2 + k) * 16; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke(); ctx.restore();
    }
  }
  // a pan seen side-on: body from x0..x1, bottom at yb, height h
  function pan(ctx, t, x0, x1, yb, h, heat, o = {}) {
    const body = mix('#3A4658', '#7A4A30', heat * 0.7);
    // handle
    ctx.fillStyle = '#1B2534'; rr(ctx, x1 - 6, yb - h + 30, 200, 30, 14); ctx.fill();
    // water inside (visible top) + bubbles
    rr(ctx, x0, yb - h, x1 - x0, h, 16); ctx.fillStyle = body; ctx.fill();
    ctx.fillStyle = mix('#2A3A50', '#455A75', 0.4); ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, yb - h, (x1 - x0) / 2, 22, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#5E7FA6'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, yb - h + 6, (x1 - x0) / 2 - 14, 15, 0, 0, 7); ctx.fill();
    if (o.boil > 0) { const r = mulberry(3); for (let i = 0; i < 14; i++) { const bx = x0 + 30 + r() * (x1 - x0 - 60), ph = (t * (1 + r()) + r()) % 1;
      ctx.save(); ctx.globalAlpha = o.boil * (1 - ph); ctx.strokeStyle = '#CFE3FF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, yb - h + 2 - ph * 10, 4 + ph * 8, 0, 7); ctx.stroke(); ctx.restore(); } }
    // rim highlight
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.55); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 4, yb - h + 20); ctx.lineTo(x0 + 4, yb - 14); ctx.stroke(); ctx.restore();
    // base glow from heat
    if (heat > 0) { bloom(ctx, (x0 + x1) / 2, yb - 12, (x1 - x0) * 0.8, HOT, 0.45 * heat);
      ctx.fillStyle = hexA(HOT, 0.85 * heat); rr(ctx, x0 + 6, yb - 26, x1 - x0 - 12, 22, 8); ctx.fill(); }
  }

  // ---------- kitchen ----------
  function kitchen(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const wg = ctx.createLinearGradient(0, 0, 0, 1100); wg.addColorStop(0, '#0F1B2D'); wg.addColorStop(1, '#16263B'); ctx.fillStyle = wg; ctx.fillRect(-600, -600, W + 1200, 1720);
    // tiles
    ctx.strokeStyle = 'rgba(255,255,255,0.035)'; ctx.lineWidth = 3;
    for (let y = 560; y < 1100; y += 70) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(W + 600, y); ctx.stroke(); }
    for (let x = -560; x < W + 600; x += 90) { ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x, 1100); ctx.stroke(); }
    // range hood lamp
    rr(ctx, 400, 470, 480, 80, 14); ctx.fillStyle = '#26354A'; ctx.fill(); bloom(ctx, 640, 570, 560, C.amber, 0.28);
    ctx.fillStyle = '#FFE2A8'; rr(ctx, 570, 542, 140, 10, 5); ctx.fill();
    // figure behind counter
    const fig = figure(ctx, 200, 1318, { s: 1.3, body: C.teal, rim: C.amber, rimSide: 1, t, look: s.look ?? 0.8, mood: s.mood || 'flat', armL: [115, 95], armR: [55, 35] });
    // counter
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-600, 1100, W + 1200, 40); ctx.fillStyle = '#121E30'; ctx.fillRect(-600, 1140, W + 1200, 900);
    // glass hob surface
    rr(ctx, 320, 1086, 600, 22, 6); ctx.fillStyle = '#05080E'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(640, 1097, 150, 6, 0, 0, 7); ctx.stroke(); ctx.restore();
    // hand glow (cool)
    bloom(ctx, fig.hand[0], fig.hand[1], 120, C.cyan, 0.4 * (s.coolA || 0));
    pan(ctx, t, 460, 820, 1086, 210, s.heat ?? 0.4, { boil: 1 });
    steam(ctx, t, 640, 860, 1, 220, 200);
    ctx.restore();
  }

  // ---------- cutaway diagram ----------
  const GX0 = 120, GX1 = 960, GY = 820, GH = 56, CY = 960; // glass slab and coil centre
  function diagram(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const g = ctx.createRadialGradient(540, 900, 60, 540, 900, 1100); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const f = flip(t), fc = f > 0 ? C.cyan : C.coral, fa = Math.abs(f);
    // magnetic field loops
    if (s.field > 0) {
      for (let k = 1; k <= 4; k++) {
        const rx = 70 + k * 80, ry = (s.fieldH || 330) * (0.45 + k * 0.16);
        ctx.save(); ctx.globalAlpha = s.field * (0.35 + 0.6 * fa) * (1 - k * 0.12); ctx.strokeStyle = fc; ctx.lineWidth = 7; ctx.shadowColor = fc; ctx.shadowBlur = 18; ctx.setLineDash([26, 18]);
        ctx.lineDashOffset = -t * 120 * Math.sign(f);
        for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(540 + side * rx, CY - 20, rx, ry, 0, Math.PI, 2 * Math.PI); ctx.stroke(); }
        ctx.restore();
      }
      txt(ctx, f > 0 ? 'N' : 'S', 540, CY - (s.fieldH || 330) * 1.2 - 30, 44, fc, 'center', s.field * s.poles);
    }
    // pan above glass
    if (s.pan > 0) {
      const drop = (1 - out(s.pan)) * -260;
      ctx.save(); ctx.globalAlpha = clamp(s.pan * 2); ctx.translate(0, drop);
      pan(ctx, t, 270, 810, GY - 4, 220, s.heat || 0, { boil: s.boil || 0 });
      // swirling eddy currents in the base
      if (s.eddy > 0) for (let k = 0; k < 5; k++) {
        const ex = 330 + k * 105, ey = GY - 22, dir = (k % 2 ? 1 : -1) * Math.sign(f || 1);
        ctx.save(); ctx.globalAlpha = s.eddy; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.ellipse(ex, ey, 44, 13, 0, 0, 7); ctx.stroke();
        const a = t * 6 * dir + k; ctx.fillStyle = '#FFF0C8'; ctx.beginPath(); ctx.arc(ex + Math.cos(a) * 44, ey + Math.sin(a) * 13, 7, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(ex + Math.cos(a + Math.PI) * 44, ey + Math.sin(a + Math.PI) * 13, 7, 0, 7); ctx.fill(); ctx.restore();
      }
      if (s.heat > 0) steam(ctx, t, 540, GY - 240, s.heat, 300, 110);
      ctx.restore();
    }
    // glass slab
    ctx.save(); rr(ctx, GX0, GY, GX1 - GX0, GH, 10); ctx.fillStyle = 'rgba(20,32,48,0.92)'; ctx.fill();
    const coolG = s.coolG || 0; ctx.strokeStyle = mix('#5A6E88', C.cyan, coolG); ctx.lineWidth = 4 + 3 * coolG; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20 * coolG; ctx.stroke(); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; rr(ctx, GX0 + 20, GY + 8, GX1 - GX0 - 40, 8, 4); ctx.fill();
    txt(ctx, 'GLASS', 210, GY + GH / 2 + 2, 34, '#9FB4CE', 'center', s.labGlass);
    // coil: concentric ellipses (side-on spiral) with moving current dots
    for (let k = 0; k < 6; k++) {
      const rx = 70 + k * 62, ry = 14 + k * 5;
      ctx.save(); ctx.strokeStyle = COPPER; ctx.lineWidth = 12; ctx.shadowColor = COPPER; ctx.shadowBlur = 10 * (s.coilGlow || 0);
      ctx.beginPath(); ctx.ellipse(540, CY + k * 6, rx, ry, 0, 0, 7); ctx.stroke(); ctx.restore();
      if (s.current > 0) {
        const n = 3 + k;
        for (let j = 0; j < n; j++) {
          const ang = (j / n) * Math.PI * 2 + (-Math.cos(t * Math.PI * 2 * 1.1) * 1.4) * (1 + k * 0.1);
          ctx.save(); ctx.globalAlpha = s.current; ctx.fillStyle = '#FFF4D8'; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
          ctx.beginPath(); ctx.arc(540 + Math.cos(ang) * rx, CY + k * 6 + Math.sin(ang) * ry, 7, 0, 7); ctx.fill(); ctx.restore();
        }
      }
    }
    txt(ctx, 'COPPER COIL', 540, CY + 110, 38, COPPER, 'center', s.labCoil);
    // current direction arrows flipping
    if (s.arrows > 0) { const d = Math.sign(f) || 1; arrow(ctx, 540 - 160 * d, GY - 80, 540 + 160 * d, GY - 80, s.arrows, C.amber); }
    ctx.restore();
    // temperature meters
    if (s.meters > 0) {
      ctx.save(); ctx.globalAlpha = s.meters;
      txt(ctx, 'PAN', 180, 470, 36, HOT, 'left'); meter(ctx, 290, 457, 520, s.heat || 0, HOT);
      txt(ctx, 'GLASS', 180, 540, 36, C.cyan, 'left'); meter(ctx, 290, 527, 520, 0.08, C.cyan);
      ctx.restore();
    }
  }

  // ---------- split: glass pot vs iron pan with magnet ----------
  function split(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.fillStyle = '#1E2C40'; ctx.fillRect(536, 380, 8, 820);
    const side = (cx, a, fn) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; fn(cx); ctx.restore(); };
    side(290, s.left, cx => {
      bloom(ctx, cx, 900, 380, C.cyan, 0.16);
      rr(ctx, cx - 220, 1010, 440, 26, 6); ctx.fillStyle = '#05080E'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.4); ctx.lineWidth = 3; ctx.stroke();
      // glass pot (translucent)
      ctx.save(); rr(ctx, cx - 150, 800, 300, 210, 20); ctx.fillStyle = 'rgba(140,200,240,0.16)'; ctx.fill(); ctx.strokeStyle = hexA('#BFE6FF', 0.8); ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = 'rgba(94,127,166,0.55)'; rr(ctx, cx - 140, 860, 280, 142, 14); ctx.fill(); ctx.restore();
      // field passes straight through
      const f = flip(t), fc = f > 0 ? C.cyan : C.coral;
      ctx.save(); ctx.globalAlpha = 0.3 + 0.4 * Math.abs(f); ctx.strokeStyle = fc; ctx.lineWidth = 5; ctx.setLineDash([20, 16]);
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + d * 90, 1030, 90, 300, 0, Math.PI, 2 * Math.PI); ctx.stroke(); } ctx.restore();
      txt(ctx, 'GLASS POT', cx, 1110, 38, '#BFE6FF');
    });
    side(790, s.right, cx => {
      bloom(ctx, cx, 900, 380, HOT, 0.2);
      rr(ctx, cx - 220, 1010, 440, 26, 6); ctx.fillStyle = '#05080E'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.4); ctx.lineWidth = 3; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(cx - 250, 300, 500, 900); ctx.clip();
      // pan (no long handle so it stays in its half)
      rr(ctx, cx - 160, 820, 320, 190, 16); ctx.fillStyle = mix('#3A4658', '#7A4A30', 0.6); ctx.fill();
      ctx.fillStyle = hexA(HOT, 0.85); rr(ctx, cx - 154, 984, 308, 22, 8); ctx.fill(); bloom(ctx, cx, 990, 260, HOT, 0.5);
      ctx.fillStyle = '#5E7FA6'; ctx.beginPath(); ctx.ellipse(cx, 826, 146, 14, 0, 0, 7); ctx.fill();
      steam(ctx, t, cx, 780, 1, 200);
      ctx.restore();
      // magnet: a red/silver horseshoe that flies to the pan's side and sticks
      const p = out(s.mag), mx = lerp(cx + 300, cx + 140, p), my = 900;
      ctx.save(); ctx.translate(mx, my); ctx.rotate(-Math.PI / 2);
      ctx.strokeStyle = '#E0473C'; ctx.lineWidth = 30; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(0, 0, 46, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#C9D3E0'; ctx.fillRect(-61, 0, 30, 34); ctx.fillRect(31, 0, 30, 34); ctx.restore();
      if (s.stick > 0) { bloom(ctx, cx + 140, 900, 140, C.amber, 0.7 * (1 - s.stick)); }
      txt(ctx, 'IRON PAN', cx, 1110, 38, HOT);
    });
    ctx.restore();
  }

  function draw(ctx, t) {
    const aD = seg(t, L(1) - 0.4, L(1) + 0.1), aS = seg(t, L(8) - 0.4, L(8) + 0.1);
    if (aD < 1) kitchen(ctx, t, { z: lerp(1.0, 1.22, ease(seg(t, 0.2, L(1)))), cx: lerp(540, 520, seg(t, 0, L(1))), cy: lerp(960, 1010, ease(seg(t, 0.2, L(1)))),
      heat: 0.5, coolA: seg(t, E('cool') - 0.3, E('cool')), mood: t > E('touch') ? 'smile' : 'flat', look: 0.8 });
    const fieldH = lerp(260, 420, seg(t, E('reaches') - 0.3, E('pan') + 0.3));
    layerN(ctx, aD * (1 - aS), c => diagram(c, t, {
      z: lerp(1.1, 1.0, out(seg(t, L(1) - 0.4, L(2)))) + 0.12 * ease(seg(t, L(5) - 0.3, L(6))) - 0.12 * ease(seg(t, L(7) - 0.4, L(7) + 0.4)),
      cy: lerp(960, 900, ease(seg(t, L(5) - 0.3, L(6)))) + 60 * ease(seg(t, L(7) - 0.4, L(7) + 0.4)),
      labGlass: seg(t, L(1) - 0.2, L(1) + 0.2) * (1 - seg(t, L(4) - 0.3, L(4))) + seg(t, E('glass7') - 0.3, E('glass7')),
      labCoil: seg(t, E('coil') - 0.3, E('coil')) * (1 - seg(t, L(4) - 0.3, L(4))),
      coilGlow: seg(t, E('copper') - 0.3, E('copper')),
      current: seg(t, E('flips') - 0.3, E('flips')), arrows: seg(t, E('flips') - 0.3, E('flips')) * (1 - seg(t, L(3) + 0.6, L(3) + 1)),
      field: seg(t, E('magnetic') - 0.3, E('magnetic') + 0.2), poles: seg(t, E('fast') - 0.3, E('fast')) * (1 - seg(t, L(4) - 0.2, L(4))), fieldH,
      pan: seg(t, E('pan') - 0.6, E('pan') + 0.1), eddy: seg(t, E('swirling') - 0.3, E('swirling') + 0.2),
      heat: seg(t, E('resists'), E('heats') + 0.4), boil: seg(t, E('heats'), E('heats') + 1),
      coolG: seg(t, E('doesn') - 0.3, E('doesn') + 0.2), meters: seg(t, L(7) - 0.3, L(7) + 0.1) }), 0);
    layerN(ctx, aS, c => split(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(8) - 0.4, L(8) + 1.5))), left: seg(t, E('pot') - 0.5, E('pot')), right: seg(t, E('cold') + 0.2, E('cold') + 0.6),
      mag: seg(t, E('magnet') - 0.15, E('sticks') - 0.05), stick: seg(t, E('sticks') - 0.05, E('sticks') + 0.5) }), 1);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'BOILING', HOT, on('boil') * till('cool'), 52);
    badge(ctx, 540, 1460, 'COOL GLASS', C.cyan, off(1, on('cool')), 52);
    badge(ctx, 540, 1460, 'COPPER COIL', C.amber, off(2, on('coil')), 50);
    badge(ctx, 540, 1460, 'FLIP, FLIP, FLIP', C.amber, on('flips') * till('thousands'), 48);
    badge(ctx, 540, 1460, 'TENS OF THOUSANDS / SEC', C.amber, off(3, on('thousands')), 40);
    badge(ctx, 540, 1460, 'MAGNETIC FIELD', C.cyan, off(4, on('magnetic')), 48);
    badge(ctx, 540, 1460, 'INTO THE PAN', C.cyan, off(5, on('pan')), 50);
    badge(ctx, 540, 1460, 'SWIRLING CURRENTS', C.amber, off(6, on('swirling')), 46);
    badge(ctx, 540, 1460, 'METAL HEATS ITSELF', HOT, off(7, on('heats')), 46);
    badge(ctx, 540, 1460, 'GLASS: NOT HEATED', C.cyan, off(8, on('doesn')), 46);
    badge(ctx, 540, 1460, 'GLASS POT: COLD', C.cyan, on('cold') * till('magnet'), 46);
    badge(ctx, 540, 1460, 'MAGNET STICKS = WORKS', C.amber, on('sticks'), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
