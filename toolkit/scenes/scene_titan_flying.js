// Scene module: "Imagine flying on Titan" — sets: a backyard on Earth at night (the stickman flaps, hops, stays put)
// → Titan at dusk under orange haze: dunes, a dark methane lake, Saturn a faint ghost behind the haze; the suited stickman
// straps on wings, flaps and lifts off → glides out over the methane lake (parallax scroll) → slow, fat raindrops →
// frost creeps over the helmet as the cold sets in → wide pull-back as he keeps flying.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Flap to fly?', "Saturn's moon Titan", 'Thick air, low gravity', 'Strap on wings', 'Lakes of methane', 'Slow, fat rain', 'Keep the suit on', 'Bitterly cold', 'Fly, but not breathe'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  const HAZE = '#E8913A';

  // shoulder / hand positions that match engine figure() geometry (standing pose)
  function armPts(x, y, s, t, aL, aR) {
    const breath = 1 + 0.018 * Math.sin(t * 2.2 + x);
    const hip = y - 168 * s, top = hip - 150 * s * breath + 8 * s, shY = top + 22 * s;
    const r = Math.PI / 180, hand = (ox, a) => [ox + Math.cos(a * r) * 138 * s, shY + Math.sin(a * r) * 138 * s];
    return { sL: [x - 26 * s, shY], sR: [x + 26 * s, shY], hL: hand(x - 26 * s, aL), hR: hand(x + 26 * s, aR), hip: [x, hip] };
  }
  function wing(ctx, sh, hd, hip, a, side) {
    if (a <= 0) return;
    const tip = [lerp(sh[0], hd[0], a) + side * 30 * a, lerp(sh[1], hd[1], a)];
    ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.5);
    const g = ctx.createLinearGradient(sh[0], sh[1], tip[0], tip[1]); g.addColorStop(0, hexA(C.amber, 0.85)); g.addColorStop(1, hexA('#FFE2A8', 0.65));
    ctx.fillStyle = g; ctx.shadowColor = C.amber; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(tip[0], tip[1]);
    ctx.quadraticCurveTo(lerp(tip[0], hip[0], 0.4) + side * 40, lerp(tip[1], hip[1], 0.5) + 60, hip[0] + side * 20, hip[1] - 10); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = hexA('#7A4A18', 0.7); ctx.lineWidth = 3;
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(lerp(tip[0], hip[0] + side * 20, k / 4), lerp(tip[1], hip[1], k / 4) + 20); ctx.stroke(); }
    ctx.restore();
  }
  // the stickman, optionally suited, winged and flapping
  function flyer(ctx, x, y, t, o) {
    const s = o.s || 1;
    let aL = 110, aR = 70;
    if (o.flap > 0 || o.glide > 0) {
      const f = Math.sin(t * (o.rate || 9));
      const fl = -170 + 32 * f, fr = -10 - 32 * f;
      aL = lerp(lerp(110, fl, o.flap), -186 + 6 * Math.sin(t * 2), o.glide || 0);
      aR = lerp(lerp(70, fr, o.flap), 6 - 6 * Math.sin(t * 2), o.glide || 0);
    }
    const P = armPts(x, y, s, t, aL, aR);
    if (o.pack) { rr(ctx, x - 70 * s, P.sL[1] - 10 * s, 50 * s, 110 * s, 12 * s); ctx.fillStyle = '#4A5468'; ctx.fill(); }
    wing(ctx, P.sL, P.hL, P.hip, o.wings || 0, -1); wing(ctx, P.sR, P.hR, P.hip, o.wings || 0, 1);
    const f = figure(ctx, x, y, { s, body: o.body || C.coral, rim: o.rim || C.cyan, rimSide: o.rimSide || 1, t, mood: o.mood || 'flat', look: o.look ?? 0.3,
      armL: [aL, aL], armR: [aR, aR], step: o.step || 0 });
    if (o.suit) {
      ctx.save(); ctx.strokeStyle = hexA('#DDEEFF', 0.75); ctx.lineWidth = 5 * s; ctx.fillStyle = 'rgba(200,230,255,0.10)';
      ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 64 * s, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 50 * s, -2.5, -1.9); ctx.stroke();
      if (o.frost > 0) { // frost crystals creep in from the helmet rim
        ctx.beginPath(); ctx.arc(f.head[0], f.head[1], 63 * s, 0, 7); ctx.clip();
        const r = mulberry(31); ctx.strokeStyle = hexA('#DFF6FF', 0.85 * o.frost); ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 8;
        for (let k = 0; k < 22; k++) { const an = r() * 7, len = (14 + r() * 26) * o.frost * s, x0 = f.head[0] + Math.cos(an) * 64 * s, y0 = f.head[1] + Math.sin(an) * 64 * s;
          const x1 = x0 - Math.cos(an) * len, y1 = y0 - Math.sin(an) * len; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
          ctx.moveTo(lerp(x0, x1, 0.5), lerp(y0, y1, 0.5)); ctx.lineTo(lerp(x0, x1, 0.5) + Math.cos(an + 1) * len * 0.4, lerp(y0, y1, 0.5) + Math.sin(an + 1) * len * 0.4); ctx.stroke(); }
        ctx.fillStyle = hexA('#CFEFFF', 0.18 * o.frost); ctx.fillRect(f.head[0] - 70 * s, f.head[1] - 70 * s, 140 * s, 140 * s);
      }
      ctx.restore();
    }
    return f;
  }

  // ---------- Earth backyard ----------
  function yard(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, -200, 0, 1200); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#1A2C46'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 800, 470, 220, '#DDE8FF', 0.35); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(800, 470, 46, 0, 7); ctx.fill();
    // house corner with warm window
    ctx.fillStyle = '#121E30'; ctx.fillRect(-200, 640, 420, 560); ctx.beginPath(); ctx.moveTo(-240, 660); ctx.lineTo(10, 470); ctx.lineTo(260, 660); ctx.fill();
    rr(ctx, 60, 760, 110, 130, 8); ctx.fillStyle = C.amber; ctx.fill(); bloom(ctx, 115, 825, 260, C.amber, 0.35);
    // fence
    ctx.fillStyle = '#1C2A3E'; for (let x = 260; x < 1200; x += 70) { ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x, 1010); ctx.lineTo(x + 25, 990); ctx.lineTo(x + 50, 1010); ctx.lineTo(x + 50, 1180); ctx.fill(); }
    ctx.fillRect(240, 1050, 960, 18);
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1180, W + 1600, 1200);
    const hop = Math.abs(Math.sin(t * 4.5)) * 40 * s.hop;
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(540, 1184, 70 - hop * 0.4, 14, 0, 0, 7); ctx.fill(); ctx.restore();
    flyer(ctx, 540, 1180 - hop, t, { s: 1.05, body: C.coral, rim: C.amber, rimSide: -1, flap: s.flap, rate: 9, mood: s.mood, look: 0.1 });
    ctx.restore();
  }

  // ---------- Titan ----------
  const GROUND = 1100;
  const DROPS = (() => { const r = mulberry(17); return Array.from({ length: 34 }, () => ({ x: r() * 1300 - 110, y: r() * 2000, v: 95 + r() * 40, s: 0.7 + r() * 0.6 })); })();
  function titan(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const sc = s.scroll || 0;
    const g = ctx.createLinearGradient(0, -600, 0, GROUND); g.addColorStop(0, '#2A160C'); g.addColorStop(0.55, '#6A3A18'); g.addColorStop(1, '#B06A2A');
    ctx.fillStyle = g; ctx.fillRect(-1200, -1600, W + 2400, GROUND + 1600);
    // Saturn: a faint ghost behind the haze
    ctx.save(); ctx.globalAlpha = 0.16; ctx.translate(760 - sc * 0.03, 470); ctx.rotate(-0.25);
    ctx.fillStyle = '#F2D2A0'; ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fill();
    ctx.strokeStyle = '#F2D2A0'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(0, 0, 250, 52, 0, 0, 7); ctx.stroke(); ctx.restore();
    // haze bands drifting
    ctx.save(); for (let k = 0; k < 7; k++) { const y = 250 + k * 110, dx = (t * (10 + k * 3) + sc * 0.1) % 500; ctx.globalAlpha = 0.16; ctx.fillStyle = k % 2 ? HAZE : '#C8742A';
      for (let x = -600 - dx; x < W + 600; x += 500) { ctx.beginPath(); ctx.ellipse(x, y, 320, 40, 0, 0, 7); ctx.fill(); } } ctx.restore();
    bloom(ctx, 300, 640, 520, HAZE, 0.25);
    // far dunes (parallax)
    const ridge = (base, amp, f, ph, col, par) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-1200, GROUND + 400);
      for (let x = -1200; x <= W + 1200; x += 30) { const wx = x + sc * par; ctx.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(wx * f + ph)) - amp * 0.3 * Math.sin(wx * f * 2.3 + ph)); }
      ctx.lineTo(W + 1200, GROUND + 400); ctx.closePath(); ctx.fill(); };
    ridge(GROUND - 40, 120, 0.004, 1, '#5A3418', 0.25);
    ridge(GROUND, 70, 0.007, 3, '#40250F', 0.5);
    // ground + methane lake (world coords, scroll factor 1)
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1900); fg.addColorStop(0, '#3A2210'); fg.addColorStop(1, '#140A04'); ctx.fillStyle = fg; ctx.fillRect(-1200, GROUND, W + 2400, 1200);
    const lx0 = 820 - sc;
    ctx.save(); ctx.strokeStyle = hexA('#F2B25C', 0.6); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx0, GROUND + 8); ctx.bezierCurveTo(lx0 + 300, GROUND - 6, lx0 + 1700, GROUND - 6, lx0 + 2200, GROUND + 8); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(lx0, GROUND + 8);
    ctx.bezierCurveTo(lx0 + 300, GROUND - 6, lx0 + 1700, GROUND - 6, lx0 + 2200, GROUND + 8); ctx.lineTo(lx0 + 2400, 2000); ctx.lineTo(lx0 - 500, 2000); ctx.closePath();
    const lg = ctx.createLinearGradient(0, GROUND, 0, 1900); lg.addColorStop(0, '#6A4020'); lg.addColorStop(0.35, '#3A2412'); lg.addColorStop(1, '#120A04'); ctx.fillStyle = lg; ctx.fill(); ctx.clip();
    bloom(ctx, 300, GROUND + 60, 600, HAZE, 0.3);
    for (let k = 0; k < 16; k++) { const y = GROUND + 30 + k * k * 4.2, w = 60 + k * 18, x = 540 + Math.sin(k * 2.7 + t * 0.6) * 260 - (sc * 0.0);
      ctx.globalAlpha = 0.55 * (1 - k / 18); ctx.fillStyle = '#F2B25C'; ctx.fillRect(x - w / 2, y, w, 3 + k * 0.4); }
    if (s.lakeTag > 0) { ctx.globalAlpha = s.lakeTag; bloom(ctx, 540, GROUND + 160, 360, C.cyan, 0.12); }
    ctx.restore();
    // pebbles on the shore near the start
    ctx.fillStyle = '#2A1808'; const pr = mulberry(5); for (let k = 0; k < 14; k++) { const x = pr() * 900 - 100 - sc, y = GROUND + 20 + pr() * 140; ctx.beginPath(); ctx.ellipse(x, y, 10 + pr() * 18, 5 + pr() * 6, 0, 0, 7); ctx.fill(); }
    // the flyer
    const fy = s.fy || 0, fx = s.fx || 400;
    if (fy < 300) { ctx.save(); ctx.globalAlpha = 0.45 * (1 - fy / 300); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(fx, GROUND + 4, 80, 14, 0, 0, 7); ctx.fill(); ctx.restore(); }
    else if (fy > 0) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(fx, GROUND + 120, 70, 12, 0, 0, 7); ctx.fill(); ctx.restore(); }
    flyer(ctx, fx, GROUND - fy, t, { s: 1, body: C.mustard, rim: C.amber, rimSide: -1, suit: true, pack: true, wings: s.wings, flap: s.flap, glide: s.glide, rate: 7, mood: s.mood, look: s.look ?? 0.4, frost: s.frost });
    // slow, fat methane rain (screen-ish space, slow fall)
    if (s.rain > 0) { ctx.save(); for (const d of DROPS) { const y = (d.y + t * d.v) % 2000 - 300, x = d.x + Math.sin(t + d.y) * 6;
      ctx.globalAlpha = s.rain * 0.7; ctx.fillStyle = '#F6C890'; ctx.beginPath(); ctx.ellipse(x, y, 7 * d.s, 11 * d.s, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = s.rain * 0.25; ctx.fillRect(x - 1.5, y - 40 * d.s, 3, 30 * d.s); } ctx.restore(); }
    // cold tint
    if (s.cold > 0) { ctx.fillStyle = `rgba(80,160,220,${0.14 * s.cold})`; ctx.fillRect(-1200, -1600, W + 2400, H + 2400); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aT = seg(t, L(1) - 0.45, L(1) + 0.05);
    if (aT < 1) yard(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, L(1)))), flap: seg(t, E('flapping') - 0.3, E('flapping')), hop: seg(t, E('flying') - 0.2, E('flying') + 0.2), mood: t > E('flying') ? 'worry' : 'flat' });
    const gl = seg(t, E('glide') - 0.3, E('glide') + 1.2);
    const fy = lerp(0, 320, ease(seg(t, E('lift') - 0.1, E('lift') + 1.6))) - lerp(0, 120, ease(seg(t, L(6) - 0.5, L(7)))) + 8 * Math.sin(t * 2);
    layerN(ctx, aT, c => titan(c, t, {
      z: lerp(1.15, 1.0, out(seg(t, L(1) - 0.4, L(2)))) + 0.08 * ease(seg(t, L(3), E('lift'))) - 0.08 * ease(seg(t, E('lift'), L(4))) - 0.06 * ease(seg(t, L(8), L(8) + 3)),
      cy: lerp(960, 820, ease(seg(t, E('lift'), L(4)))),
      fx: lerp(400, 470, gl),
      fy: t < E('lift') - 0.1 ? 0 : Math.max(0, fy),
      scroll: 1200 * ease(seg(t, E('glide') - 0.3, L(6))) + 260 * seg(t, L(6), TL.duration),
      wings: seg(t, E('wings') - 0.3, E('wings') + 0.5), flap: seg(t, E('wings') + 0.3, E('wings') + 0.7) * (1 - gl * 0.85), glide: gl,
      lakeTag: seg(t, E('methane') - 0.3, E('methane')) * (1 - seg(t, L(5), L(5) + 0.5)),
      rain: seg(t, E('rain') - 0.4, E('rain') + 0.3), frost: seg(t, E('minus') - 0.4, E('degrees') + 0.3), cold: seg(t, E('suit'), E('minus')),
      mood: t > E('breathe') ? 'o' : t > E('suit') ? 'worry' : t > E('lift') ? 'smile' : 'o', look: t > E('glide') ? 0.6 : 0.4 }), 0);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'FLAP...', C.cyan, on('flapping') * till('flying'), 52);
    badge(ctx, 540, 1460, 'AND FLY?', C.coral, off(1, on('flying')), 54);
    badge(ctx, 540, 1460, 'TITAN', C.amber, off(2, on('titan')), 58);
    badge(ctx, 540, 1460, '4X THICKER AIR', C.cyan, on('four') * till('seventh'), 48);
    badge(ctx, 540, 1460, '1/7 THE GRAVITY', C.amber, off(3, on('seventh')), 48);
    badge(ctx, 540, 1460, 'WINGS', C.cyan, on('wings') * till('lift'), 54);
    badge(ctx, 540, 1460, 'LIFT OFF!', C.amber, off(4, on('lift')), 54);
    badge(ctx, 540, 1460, 'LIQUID METHANE', C.cyan, off(5, on('methane')), 48);
    badge(ctx, 540, 1460, 'SLOW, FAT RAIN', C.amber, off(6, on('slowly')), 48);
    badge(ctx, 540, 1460, 'KEEP THE SUIT ON', C.coral, off(7, on('suit')), 46);
    badge(ctx, 540, 1460, '-180 °C', C.cyan, off(8, on('minus')), 60);
    badge(ctx, 540, 1460, "CAN'T BREATHE IT", C.coral, on('breathe'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
