// Scene module: "Imagine Earth stopped spinning" — sets: a night town under wheeling star trails → a sudden stop flings
// everything east (speed streaks) → space: the globe's spin winds down over thousands of years → the town again: star
// trails freeze into points, the Sun crawls across the sky, six months of day then six of night → space: a baking day
// side and a frozen night side; the spin bulge of the seas; water slides to two polar oceans; one ring-shaped continent
// rises around the middle; hurricanes unwind and winds blow straight from hot to cold → the frosty town, bundled up.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Day as long as a year', 'Not suddenly', 'Slowing down gently', 'The stars stand still', 'Days stretch', 'Six months of day', 'Bake and freeze', 'The oceans move', 'The spin bulge', 'Polar oceans', 'One giant continent', 'No more hurricanes', 'A long night'];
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
  const OCEAN = '#2A6AB0', LAND = '#8A7A4A', ICE = '#BFE6FF', HOT = '#FF7A3A';
  // rotation phase of the sky: steady, then slowing to a stop during line 3
  function skyRot(t) {
    const v = 0.11, t1 = E('stars') - 0.3, t2 = E('wheeling') + 0.9;
    if (t < t1) return v * t; if (t < t2) { const d = t - t1; return v * t1 + v * d - v * d * d / (2 * (t2 - t1)); } return v * t1 + v * (t2 - t1) / 2;
  }
  function skySpeed(t) { const t1 = E('stars') - 0.3, t2 = E('wheeling') + 0.9; return 1 - seg(t, t1, t2); }
  const STARS = (() => { const r = mulberry(13); return Array.from({ length: 170 }, () => ({ a: r() * 7, d: 40 + Math.sqrt(r()) * 1100, s: 1 + r() * 2.4 })); })();
  const HOUSES = (() => { const r = mulberry(6), o = []; let x = -60; while (x < 1200) { const w = 120 + r() * 120, h = 160 + r() * 260; o.push({ x, w, h, roof: r() > 0.5, win: Array.from({ length: 6 }, () => r() > 0.45) }); x += w + 10; } return o; })();

  // ---------- town ----------
  function town(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const day = s.day || 0;
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, mix('#03060D', '#2A4466', day)); g.addColorStop(1, mix('#16263B', '#C98A4A', day)); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // star trails around the pole star
    const px = 760, py = 380, rot = skyRot(t), trail = 0.55 * skySpeed(t);
    ctx.save(); ctx.globalAlpha = 1 - day; ctx.lineCap = 'round';
    for (const st of STARS) { const a = st.a + rot, x = px + Math.cos(a) * st.d, y = py + Math.sin(a) * st.d; if (y > 1150) continue;
      if (trail > 0.02) { ctx.strokeStyle = hexA('#CFE4FF', 0.45); ctx.lineWidth = st.s * 1.4; ctx.beginPath(); ctx.arc(px, py, st.d, a - trail, a); ctx.stroke(); }
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, st.s, 0, 7); ctx.fill(); }
    bloom(ctx, px, py, 60, C.cyan, 0.3); ctx.restore();
    // the Sun crawling across the sky
    if (s.sunA > 0) { const p = s.sunP, sx = lerp(-40, 1120, p), sy = 1120 - Math.sin(p * Math.PI) * 760; ctx.save(); ctx.globalAlpha = s.sunA;
      bloom(ctx, sx, sy, 420, C.amber, 0.6); bloom(ctx, sx, sy, 120, '#FFF3D6', 0.8); ctx.fillStyle = '#FFF3D6'; ctx.beginPath(); ctx.arc(sx, sy, 56, 0, 7); ctx.fill();
      // its path
      ctx.setLineDash([10, 16]); ctx.strokeStyle = hexA(C.amber, 0.5); ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q <= 1.001; q += 0.02) { const x = lerp(-40, 1120, q), y = 1120 - Math.sin(q * Math.PI) * 760; q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
    // houses (flung east if s.fling)
    const fl = s.fling || 0, shift = fl * fl * 1600;
    for (const hs of HOUSES) { const x = hs.x + shift * (0.6 + (hs.h % 7) / 10), y = 1150;
      ctx.fillStyle = mix('#0B1424', '#3A2A22', day * 0.6); ctx.fillRect(x, y - hs.h, hs.w, hs.h);
      if (hs.roof) { ctx.beginPath(); ctx.moveTo(x - 10, y - hs.h); ctx.lineTo(x + hs.w / 2, y - hs.h - 60); ctx.lineTo(x + hs.w + 10, y - hs.h); ctx.fill(); }
      hs.win.forEach((on, i) => { if (!on) return; const wx = x + 22 + (i % 2) * (hs.w - 74), wy = y - hs.h + 40 + Math.floor(i / 2) * 70; if (wy > y - 40) return;
        ctx.fillStyle = hexA(C.amber, 0.85 * (1 - day)); ctx.fillRect(wx, wy, 30, 34); bloom(ctx, wx + 15, wy + 17, 50, C.amber, 0.15 * (1 - day)); });
      if (s.frost > 0) { ctx.fillStyle = hexA('#EAF6FF', 0.85 * s.frost); ctx.fillRect(x - 4, y - hs.h - 8, hs.w + 8, 12); }
    }
    // speed streaks
    if (fl > 0) { const r = mulberry(31); ctx.save(); ctx.globalAlpha = clamp(fl * 3) * (fl < 1 ? 1 : 0.6); ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineCap = 'round';
      for (let i = 0; i < 40; i++) { const y = r() * 1300 + 200, x = (r() * 1600 + t * 3000) % 1700 - 300, l = 120 + r() * 300; ctx.lineWidth = 2 + r() * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l, y); ctx.stroke(); } ctx.restore(); }
    // ground
    ctx.fillStyle = mix('#0A1220', '#3A2A1E', day * 0.6); ctx.fillRect(-800, 1150, W + 1600, 900);
    if (s.frost > 0) { ctx.fillStyle = hexA('#DDEFFF', 0.9 * s.frost); ctx.fillRect(-800, 1150, W + 1600, 26); const r = mulberry(4);
      ctx.fillStyle = C.white; for (let i = 0; i < 60; i++) { const x = r() * W, y = ((r() * 1300 + t * (40 + r() * 40)) % 1300); ctx.globalAlpha = 0.6 * s.frost; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    // the stickman
    const fx = 330 + shift * 0.9;
    ctx.save(); if (fl > 0) { ctx.translate(fx, 1060); ctx.rotate(fl * 1.6); ctx.translate(-fx, -1060); }
    const f = figure(ctx, fx, 1150, { s: 0.95, body: C.coral, rim: s.day > 0.3 ? C.amber : C.cyan, rimSide: s.day > 0.3 ? -1 : 1, t, look: s.look ?? 0.6, mood: s.mood || 'flat',
      armL: fl > 0 ? [-140, -120] : [110, 95], armR: fl > 0 ? [-40, -70] : (s.point ? [-50, -60] : [70, 85]) });
    if (s.scarf > 0) { ctx.globalAlpha = s.scarf; rr(ctx, f.head[0] - 44, f.head[1] + 52, 88, 26, 12); ctx.fillStyle = C.mustard; ctx.fill(); rr(ctx, f.head[0] + 18, f.head[1] + 62, 22, 70, 8); ctx.fill();
      ctx.beginPath(); ctx.arc(f.head[0], f.head[1] - 30, 52, Math.PI, 2 * Math.PI); ctx.fillStyle = C.teal; ctx.fill(); ctx.beginPath(); ctx.arc(f.head[0], f.head[1] - 86, 14, 0, 7); ctx.fillStyle = C.white; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.restore();
    if (s.night > 0) { ctx.fillStyle = `rgba(2,5,12,${0.35 * s.night})`; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
    ctx.restore();
  }

  // ---------- globe ----------
  const BLOBS = (() => { const r = mulberry(9); return Array.from({ length: 9 }, () => ({ u: r(), v: -0.7 + r() * 1.4, w: 0.12 + r() * 0.16, h: 0.12 + r() * 0.2 })); })();
  const HURR = [[-0.35, -0.3], [0.2, 0.32], [0.45, -0.22], [-0.1, 0.45]];
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 720);
    ctx.fillStyle = '#03060D'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const r0 = mulberry(3); ctx.fillStyle = C.white; for (let i = 0; i < 140; i++) { ctx.globalAlpha = 0.2 + r0() * 0.5; ctx.beginPath(); ctx.arc(-200 + r0() * 1500, -200 + r0() * 2300, 0.8 + r0() * 1.8, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const X = 540, Y = 700, R = 290, bx = R * (1 + 0.16 * (s.bulge || 0)), by = R;
    // sunlight from the left
    if (s.dn > 0) bloom(ctx, -200, Y, 700, C.amber, 0.35 * s.dn);
    bloom(ctx, X, Y, R * 1.7, C.cyan, 0.22);
    ctx.save(); ctx.beginPath(); ctx.ellipse(X, Y, bx, by, 0, 0, 7); ctx.clip();
    const og = ctx.createRadialGradient(X - R * 0.3, Y - R * 0.3, 20, X, Y, R * 1.1); og.addColorStop(0, '#4A8AD0'); og.addColorStop(1, '#16386A'); ctx.fillStyle = og; ctx.fillRect(X - bx, Y - by, 2 * bx, 2 * by);
    // continents scrolling with the spin, fading as the seas move
    const ph = s.phase || 0, landA = 1 - (s.poles || 0);
    ctx.globalAlpha = landA; ctx.fillStyle = LAND;
    for (const b of BLOBS) for (const k of [0, 1]) { const u = ((b.u + ph) % 1) + k - 0.5, x = X + u * 2 * bx * 1.0, y = Y + b.v * by;
      ctx.beginPath(); ctx.ellipse(x, y, b.w * bx, b.h * by, 0.3, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // polar oceans + ring continent
    if (s.band > 0) { const hh = by * 0.42 * ease(s.band); const lg = ctx.createLinearGradient(0, Y - hh, 0, Y + hh); lg.addColorStop(0, '#7A6A3A'); lg.addColorStop(0.5, '#A08A52'); lg.addColorStop(1, '#7A6A3A');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(X - bx, Y - hh); for (let x = X - bx; x <= X + bx; x += 20) ctx.lineTo(x, Y - hh + Math.sin(x * 0.03) * 12); for (let x = X + bx; x >= X - bx; x -= 20) ctx.lineTo(x, Y + hh + Math.sin(x * 0.027 + 1) * 12); ctx.fill();
      ctx.save(); ctx.globalAlpha = s.ringA || 0; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.strokeRect(X - bx - 10, Y - hh - 6, 2 * bx + 20, 2 * hh + 12); ctx.restore(); }
    if (s.flow > 0) { ctx.save(); ctx.globalAlpha = s.flow; for (let i = 0; i < 6; i++) { const x = X - bx * 0.7 + i * bx * 0.28, q = (t * 0.6 + i * 0.17) % 1;
        for (const d of [-1, 1]) { const y0 = Y + d * by * 0.1, y1 = Y + d * by * 0.75; arrow(ctx, x, lerp(y0, y1, q * 0.4), x, lerp(y0, y1, 0.4 + q * 0.6), 1, '#9FE6FF'); } } ctx.restore(); }
    // day / night sides
    if (s.dn > 0) { const dg = ctx.createLinearGradient(X - bx, 0, X + bx, 0); dg.addColorStop(0, hexA(HOT, 0.55 * s.dn)); dg.addColorStop(0.48, hexA(HOT, 0.15 * s.dn)); dg.addColorStop(0.52, hexA('#0A1630', 0.5 * s.dn)); dg.addColorStop(1, hexA('#0A1630', 0.75 * s.dn));
      ctx.fillStyle = dg; ctx.fillRect(X - bx, Y - by, 2 * bx, 2 * by);
      if (s.ice > 0) { ctx.globalAlpha = s.ice; const r = mulberry(8); ctx.fillStyle = ICE; for (let i = 0; i < 26; i++) { const x = X + 40 + r() * bx, y = Y - by + r() * 2 * by; ctx.beginPath(); ctx.ellipse(x, y, 20 + r() * 40, 10 + r() * 16, r(), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
      if (s.heat > 0) { ctx.save(); ctx.globalAlpha = s.heat; for (let k = 0; k < 4; k++) { const q = (t * 0.5 + k / 4) % 1; ctx.strokeStyle = hexA('#FFD2A0', 0.5 * Math.sin(q * Math.PI)); ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 12; j++) { const y = Y + by * 0.6 - q * by * 1.2 - j * 12; ctx.lineTo(X - bx * 0.55 + k * 50 + Math.sin(y * 0.07 + t * 4) * 10, y); } ctx.stroke(); } ctx.restore(); } }
    // hurricanes unwinding
    if (s.hurr > 0) for (const [u, v] of HURR) { const hx = X + u * bx, hy = Y + v * by; ctx.save(); ctx.globalAlpha = s.hurr; ctx.strokeStyle = 'rgba(240,248,255,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const sp = (s.hurrSpin || 0); ctx.beginPath(); for (let q = 0; q < 1; q += 0.02) { const a = q * Math.PI * 4 * (0.3 + 0.7 * (s.hurr)) + sp, rr2 = 6 + q * 70; q ? ctx.lineTo(hx + Math.cos(a) * rr2, hy + Math.sin(a) * rr2 * 0.8) : ctx.moveTo(hx + Math.cos(a) * rr2, hy + Math.sin(a) * rr2 * 0.8); } ctx.stroke(); ctx.restore(); }
    if (s.wind > 0) for (let i = 0; i < 5; i++) { const y = Y - by * 0.6 + i * by * 0.3, q = (t * 0.5 + i * 0.23) % 1; ctx.save(); ctx.globalAlpha = s.wind * Math.sin(q * Math.PI); arrow(ctx, X - bx * 0.75 + q * 120, y, X + bx * 0.1 + q * 260, y, 1, C.white); ctx.restore(); }
    ctx.restore();
    // rim + bulge outline
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.beginPath(); ctx.ellipse(X, Y, bx, by, 0, 0, 7); ctx.stroke(); ctx.restore();
    if (s.bulge > 0) { arrow(ctx, X - bx - 10, Y, X - bx - 120, Y, s.bulge, C.amber); arrow(ctx, X + bx + 10, Y, X + bx + 120, Y, s.bulge, C.amber); }
    // spin arrow
    if (s.spinA > 0) { ctx.save(); ctx.globalAlpha = s.spinA; ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.ellipse(X, Y, bx + 46, 54, 0, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = C.cyan; const ax = X + (bx + 46) * Math.cos(0.2), ay = Y + 54 * Math.sin(0.2); ctx.beginPath(); ctx.moveTo(ax + 18, ay - 26); ctx.lineTo(ax + 22, ay + 22); ctx.lineTo(ax - 22, ay + 4); ctx.fill(); ctx.restore(); }
    if (s.meter > 0) { txt(ctx, 'SPIN', 170, 1018, 32, '#AFC0D6', 'left', s.meter); meter(ctx, 170, 1040, 740, s.spinLvl, C.cyan, s.meter); }
    if (s.labels > 0) { txt(ctx, 'DAY SIDE', X - 190, Y - by - 50, 34, HOT, 'center', s.labels); txt(ctx, 'NIGHT SIDE', X + 190, Y - by - 50, 34, ICE, 'center', s.labels); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aG = seg(t, L(2) - 0.4, L(2) + 0.1), aT = seg(t, L(3) - 0.4, L(3) + 0.1), aG2 = seg(t, L(6) - 0.4, L(6) + 0.1), aE = seg(t, L(12) - 0.4, L(12) + 0.1);
    if (aG < 1) town(ctx, t, { z: lerp(1.0, 1.06, seg(t, 0, L(1))), look: 0.6, mood: t > E('fling') ? 'o' : 'flat', fling: seg(t, E('fling') - 0.1, E('seventeen') + 0.8), point: t > E('year') - 0.3 && t < L(1) });
    // spin phase of the globe: turning, then winding down during line 2
    const gPh = t2 => { const v = 0.06, a = E('gently') - 0.3, b = L(3) - 0.2; if (t2 < a) return v * t2; if (t2 < b) { const d = t2 - a; return v * a + v * d - v * d * d / (2 * (b - a)); } return v * a + v * (b - a) / 2; };
    layerN(ctx, aG * (1 - aT), c => globe(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(2) - 0.4, L(3)))), phase: gPh(t),
      spinA: 1 - seg(t, E('thousands'), L(3) - 0.3), meter: seg(t, L(2) - 0.2, L(2) + 0.3), spinLvl: 1 - ease(seg(t, E('gently') - 0.3, L(3) - 0.2)) }), 0);
    layerN(ctx, aT * (1 - aG2), c => {
      const sunP = seg(t, E('stretch') - 0.3, E('six1') + 0.2), dayA = seg(t, E('stretch'), E('stretch') + 0.8) * (1 - seg(t, E('six2') - 0.2, E('night5') + 0.2));
      town(c, t, { z: lerp(1.05, 1.0, out(seg(t, L(3) - 0.4, L(4)))), look: lerp(0.6, 0.2, sunP), sunA: dayA, sunP, day: 0.85 * dayA, night: seg(t, E('night5') - 0.2, E('night5') + 0.4), mood: t > E('stars') ? 'o' : 'flat' });
    }, 1);
    layerN(ctx, aG2 * (1 - aE), c => globe(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(6) - 0.4, L(7)))) + 0.04 * seg(t, L(7), L(11)), phase: 0.15,
      dn: (1 - seg(t, L(7) - 0.3, L(7) + 0.3)) + seg(t, E('wind') - 0.6, E('wind')), labels: seg(t, L(6) - 0.2, L(6) + 0.3) * (1 - seg(t, L(7) - 0.3, L(7))),
      heat: seg(t, E('bake') - 0.2, E('bake') + 0.3), ice: seg(t, E('freeze') - 0.2, E('freeze') + 0.4) * (1 - seg(t, L(7) - 0.3, L(7))),
      bulge: seg(t, E('bulge') - 0.3, E('bulge') + 0.5) * (1 - seg(t, E('poles') - 0.5, E('poles') + 0.5)),
      flow: seg(t, E('slide') - 0.3, E('slide') + 0.3) * (1 - seg(t, L(10) - 0.3, L(10))), poles: seg(t, E('slide'), E('polar') + 0.6),
      band: seg(t, E('continent') - 1.0, E('continent') + 0.8), ringA: seg(t, E('wrapping') - 0.2, E('wrapping') + 0.3) * (1 - seg(t, L(11) - 0.3, L(11))),
      hurr: seg(t, L(11) - 0.3, L(11) + 0.2) * (1 - seg(t, E('fade') - 0.2, E('fade') + 1.0)), hurrSpin: t * 2.5, wind: seg(t, E('wind') - 0.2, E('wind') + 0.4) }), 2);
    layerN(ctx, aE, c => town(c, t, { z: lerp(1.0, 1.08, ease(seg(t, L(12), TL.duration))), look: 0.4, mood: 'smile', frost: 1, night: 0.6, scarf: seg(t, E('bundle') - 0.3, E('bundle') + 0.2) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'NO SPIN', C.cyan, on('spinning') * till('year'), 50);
    badge(ctx, 540, 1460, '1 DAY = 1 YEAR', C.amber, off(1, on('year')), 50);
    badge(ctx, 540, 1460, 'NOT SUDDENLY', C.coral, on('suddenly') * till('fling'), 48);
    badge(ctx, 540, 1460, 'FLUNG EAST', C.coral, on('fling') * till('seventeen'), 50);
    badge(ctx, 540, 1460, 'UP TO 1,700 KM/H', C.coral, off(2, on('seventeen')), 46);
    badge(ctx, 540, 1460, 'GENTLY', C.cyan, on('gently') * till('thousands'), 50);
    badge(ctx, 540, 1460, 'THOUSANDS OF YEARS', C.amber, off(3, on('thousands')), 44);
    badge(ctx, 540, 1460, 'STARS STAND STILL', C.cyan, off(4, on('wheeling')), 46);
    badge(ctx, 540, 1460, '1 SUNRISE A YEAR', C.amber, off(5, on('whole')), 46);
    badge(ctx, 540, 1460, '6 MONTHS OF DAY', C.amber, on('daylight') * till('six2'), 46);
    badge(ctx, 540, 1460, '6 MONTHS OF NIGHT', C.cyan, off(6, on('six2')), 46);
    badge(ctx, 540, 1460, 'BAKE', C.coral, on('bake') * till('freeze'), 54);
    badge(ctx, 540, 1460, 'FREEZE', C.cyan, off(7, on('freeze')), 54);
    badge(ctx, 540, 1460, 'THE OCEANS', C.cyan, off(8, on('oceans')), 50);
    badge(ctx, 540, 1460, 'SPIN BULGE', C.amber, off(9, on('bulge')), 50);
    badge(ctx, 540, 1460, 'TWO POLAR OCEANS', C.cyan, off(10, on('polar')), 46);
    badge(ctx, 540, 1460, 'ONE GIANT CONTINENT', C.amber, off(11, on('continent')), 44);
    badge(ctx, 540, 1460, 'NO HURRICANES', C.cyan, on('hurricanes') * till('wind'), 48);
    badge(ctx, 540, 1460, 'WIND: HOT TO COLD', C.amber, off(12, on('wind')), 44);
    badge(ctx, 540, 1460, 'A LONG NIGHT', C.cyan, on('long'), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
