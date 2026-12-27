// Scene module: "Why we only ever see one side of the Moon" — sets: a moonlit beach, the same Moon face night after night
// → top view: the Moon (with a little face on its near side) circles Earth, turning once per lap → long ago: a young Moon spins
// fast beside Earth, gets stretched into a bulge, Earth's tug brakes it until its face settles toward Earth → back to the
// locked orbit ("tidal locking") → Earth's own spin slows (longer days) and the Moon's orbit creeps outward.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['The spinning Moon', 'Always the same face', 'One turn per lap', 'Locked in step', 'Long ago...', 'A fast young Moon', 'Stretched by Earth', 'A cosmic brake', 'Slowing down', 'Tidal locking', 'Longer days', 'Drifting away'];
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
  const MOONC = '#DCE4EE', MARE = '#9AA6B8';
  const PATCH = [[-0.25, -0.3, 0.28], [0.22, -0.15, 0.22], [0.05, 0.28, 0.2], [-0.35, 0.2, 0.14], [0.38, 0.3, 0.12]];
  const CRAT = [[0.3, -0.5, 0.07], [-0.55, -0.05, 0.06], [0.55, 0.05, 0.05], [-0.1, 0.6, 0.06], [0.18, 0.55, 0.04]];
  const STARS = (() => { const r = mulberry(23); return Array.from({ length: 160 }, () => [r() * W, 200 + r() * 1100, 0.8 + r() * 2, r() * 6]); })();
  function stars(ctx, t, a = 1) { for (const [x, y, r, p] of STARS) { ctx.globalAlpha = a * (0.3 + 0.4 * Math.sin(t * 1.3 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  // full-face Moon as seen from Earth
  function moonFace(ctx, x, y, r, o = {}) {
    bloom(ctx, x, y, r * 2.6, '#CFE0F5', 0.35);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#F2F6FB'); g.addColorStop(1, '#B9C4D2');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = MARE; PATCH.forEach(([dx, dy, rr2]) => { ctx.beginPath(); ctx.ellipse(x + dx * r, y + dy * r, rr2 * r, rr2 * r * 0.8, dx, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#C3CCD8'; CRAT.forEach(([dx, dy, rr2]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr2 * r, 0, 7); ctx.fill(); });
    if (o.hiP > 0) { ctx.save(); ctx.globalAlpha = o.hiP; ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14;
      PATCH.slice(0, 3).forEach(([dx, dy, rr2]) => { ctx.beginPath(); ctx.ellipse(x + dx * r, y + dy * r, rr2 * r + 8, rr2 * r * 0.8 + 8, dx, 0, 7); ctx.stroke(); }); ctx.restore(); }
    if (o.hiC > 0) { ctx.save(); ctx.globalAlpha = o.hiC; ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      CRAT.forEach(([dx, dy, rr2]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr2 * r + 7, 0, 7); ctx.stroke(); }); ctx.restore(); }
  }
  // top-view Moon: rot = direction its near side (face) points; b = bulge stretch
  function moonTop(ctx, x, y, r, rot, o = {}) {
    const b = o.b || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    bloom(ctx, 0, 0, r * 2.4, '#CFE0F5', 0.25);
    ctx.save(); ctx.scale(1 + b, 1 - b * 0.35);
    const g = ctx.createRadialGradient(-r * 0.2, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#EEF3F8'); g.addColorStop(1, '#9EAABA');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.fillStyle = MARE; [[0.45, -0.25, 0.2], [0.5, 0.25, 0.16], [-0.4, 0.1, 0.1]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.arc(dx * r, dy * r, k * r, 0, 7); ctx.fill(); });
    ctx.restore();
    // little face on the near side
    const fx = r * 0.55 * (1 + b);
    ctx.fillStyle = C.ink; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(fx - r * 0.05, k * r * 0.24, r * 0.1, r * 0.12, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = r * 0.06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(fx + r * 0.12, 0, r * 0.14, 0.7 * Math.PI, 1.3 * Math.PI); ctx.stroke();
    ctx.restore();
  }
  function earthTop(ctx, x, y, r, spin, o = {}) {
    bloom(ctx, x, y, r * 2.4, '#4A9AE0', 0.3);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#3C86C8'); g.addColorStop(1, '#163A66');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.translate(x, y); ctx.rotate(spin);
    ctx.fillStyle = C.teal; [[0.3, -0.2, 0.35, 0.22], [-0.4, 0.3, 0.3, 0.2], [-0.1, -0.55, 0.22, 0.12], [0.5, 0.45, 0.18, 0.14]].forEach(([dx, dy, a, b]) => { ctx.beginPath(); ctx.ellipse(dx * r, dy * r, a * r, b * r, dx * 2, 0, 7); ctx.fill(); });
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(x - 8, y + 4, r, 0, 7); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  }

  // ---------- beach ----------
  function beach(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 900);
    const g = ctx.createLinearGradient(0, 200, 0, 1000); g.addColorStop(0, '#0A1630'); g.addColorStop(1, '#1E3456'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1600);
    stars(ctx, t);
    const night = s.night || 0; // tint pulse between nights
    moonFace(ctx, 640, 560, 170, { hiP: s.hiP, hiC: s.hiC });
    // spin arrow around the moon
    if (s.spin > 0) { ctx.save(); ctx.globalAlpha = s.spin; ctx.strokeStyle = C.amber; ctx.lineWidth = 7; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.lineCap = 'round';
      const a0 = t * 1.2; ctx.beginPath(); ctx.arc(640, 560, 230, a0, a0 + 1.9); ctx.stroke();
      const ex = 640 + Math.cos(a0 + 1.9) * 230, ey = 560 + Math.sin(a0 + 1.9) * 230, an = a0 + 1.9 + Math.PI / 2;
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * 26, ey + Math.sin(an) * 26); ctx.lineTo(ex + Math.cos(an + 2.4) * 22, ey + Math.sin(an + 2.4) * 22); ctx.lineTo(ex + Math.cos(an - 2.4) * 22, ey + Math.sin(an - 2.4) * 22); ctx.fill(); ctx.restore(); }
    // sea
    const sg = ctx.createLinearGradient(0, 900, 0, 1100); sg.addColorStop(0, '#14304E'); sg.addColorStop(1, '#0C1E36'); ctx.fillStyle = sg; ctx.fillRect(-600, 900, W + 1200, 300);
    for (let k = 0; k < 14; k++) { const y = 915 + k * 12, w = 40 + k * 14 + Math.sin(t * 3 + k) * 10; ctx.fillStyle = hexA('#E8EEF6', 0.35 * (1 - k / 16)); ctx.fillRect(640 - w / 2 + Math.sin(t * 2 + k * 1.7) * 12, y, w, 3); }
    const sand = ctx.createLinearGradient(0, 1060, 0, 1400); sand.addColorStop(0, '#3A3A48'); sand.addColorStop(1, '#0A0C12');
    ctx.fillStyle = sand; ctx.beginPath(); ctx.moveTo(-600, 1080); for (let x = -600; x <= 1680; x += 40) ctx.lineTo(x, 1070 + Math.sin(x * 0.01 + t * 0.8) * 8); ctx.lineTo(1680, 2000); ctx.lineTo(-600, 2000); ctx.fill();
    figure(ctx, 280, 1170, { s: 0.95, body: C.coral, rim: '#CFE0F5', rimSide: 1, t, look: 0.7, mood: s.mood || 'flat', armR: s.point ? [-50, -55] : [70, 85] });
    // night counter
    if (s.nights > 0) { const n = 1 + Math.min(2, Math.floor(s.nights * 3)); txt(ctx, `NIGHT ${n}`, 640, 820, 40, '#AFC0D6', 'center', clamp(s.nights * 4));
      ctx.fillStyle = `rgba(2,4,10,${0.35 * Math.pow(Math.sin(s.nights * 3 * Math.PI), 8)})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
  }

  // ---------- top view orbit ----------
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 1000);
    ctx.fillStyle = '#070C16'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, t, 0.8);
    const ex = 540, ey = 830, R = s.R || 300;
    if (s.oldR) { ctx.save(); ctx.setLineDash([12, 12]); ctx.strokeStyle = hexA(C.white, 0.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, s.oldR, 0, 7); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, R, 0, 7); ctx.stroke(); ctx.restore();
    earthTop(ctx, ex, ey, 100, s.espin || t * 0.8);
    const th = s.th, mx = ex + Math.cos(th) * R, my = ey + Math.sin(th) * R;
    // line of sight: face always to Earth
    if (s.sight > 0) { ctx.save(); ctx.globalAlpha = s.sight; ctx.setLineDash([10, 10]); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex + Math.cos(th) * 110, ey + Math.sin(th) * 110); ctx.lineTo(mx - Math.cos(th) * 70, my - Math.sin(th) * 70); ctx.stroke(); ctx.restore(); }
    // trail
    for (let k = 1; k < 12; k++) { const a = th - k * 0.08; ctx.globalAlpha = 0.25 * (1 - k / 12); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(ex + Math.cos(a) * R, ey + Math.sin(a) * R, 6, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    moonTop(ctx, mx, my, 72, th + Math.PI);
    // drift ruler
    if (s.ruler > 0) { ctx.save(); ctx.globalAlpha = s.ruler; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      const a = -Math.PI / 2 - 0.9; const r0 = s.oldR, r1 = R; arrow(ctx, ex + Math.cos(a) * r0, ey + Math.sin(a) * r0, ex + Math.cos(a) * (r1 + 30), ey + Math.sin(a) * (r1 + 30), s.ruler, C.amber); ctx.restore(); }
    ctx.restore();
    return [mx, my];
  }

  // ---------- the young Moon ----------
  function young(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 1000);
    ctx.fillStyle = '#0A0E18'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, t, 0.7);
    ctx.fillStyle = 'rgba(120,80,40,0.10)'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const ex = 230, ey = 780, mx = 700, my = 780;
    earthTop(ctx, ex, ey, 150, t * 1.5);
    // gravity lines
    if (s.grav > 0) for (let k = -2; k <= 2; k++) { const ph = (t * 0.8 + k * 0.13) % 1; ctx.save(); ctx.globalAlpha = s.grav * 0.6; ctx.setLineDash([14, 14]); ctx.lineDashOffset = ph * 28 * 4;
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex + 160, ey + k * 30); ctx.lineTo(mx - 170, my + k * 50); ctx.stroke(); ctx.restore(); }
    // spin angle: fast, then braking to rest facing Earth (angle PI)
    const u = seg(t, L(5) - 0.3, E('matched'));
    const brake = seg(t, E('tugging') - 0.5, E('matched'));
    const K = 7 * Math.PI;
    // speed profile: constant until the brake starts, then linear down to zero
    const T0 = L(5) - 0.3, Tb = E('tugging') - 0.5, T1 = E('matched');
    const w0 = 2.2 * Math.PI / 1.0; // about 1.1 turns per second
    let ang;
    if (t < Tb) ang = w0 * (t - Tb) - w0 * (T1 - Tb) / 2;
    else { const q = Math.min(t, T1) - Tb, D = T1 - Tb; ang = w0 * (q - q * q / (2 * D)) - w0 * D / 2; }
    const rot = Math.PI + ang; // at t >= T1 rot = PI exactly
    const speedN = t < Tb ? 1 : 1 - seg(t, Tb, T1);
    const b = 0.22 * s.bulge;
    // bulge leads a little ahead of the Earth line, by spin
    const lead = 0.4 * speedN * s.bulge;
    // motion streaks
    if (speedN > 0.05) for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha = 0.5 * speedN; ctx.strokeStyle = '#CFE0F5'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(mx, my, 200 + k * 22, rot + k, rot + k + 0.8 * speedN); ctx.stroke(); ctx.restore(); }
    // stretched body (oriented to Earth + lead), with the face spinning separately on it
    ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.PI + lead); ctx.scale(1 + b, 1 - b * 0.35);
    bloom(ctx, 0, 0, 380, '#CFE0F5', 0.22);
    const g = ctx.createRadialGradient(-30, -40, 10, 0, 0, 160); g.addColorStop(0, '#EEF3F8'); g.addColorStop(1, '#9EAABA'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 160, 0, 7); ctx.fill();
    ctx.restore();
    // face marks spin with the body's rotation
    ctx.save(); ctx.translate(mx, my); ctx.rotate(rot);
    ctx.fillStyle = MARE; [[0.4, -0.3, 0.16], [0.45, 0.28, 0.13], [-0.45, 0.1, 0.1], [-0.2, -0.5, 0.08]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.arc(dx * 160, dy * 160, k * 160, 0, 7); ctx.fill(); });
    ctx.fillStyle = C.ink; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(100, k * 32, 11, 14, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(118, 0, 22, 0.7 * Math.PI, 1.3 * Math.PI); ctx.stroke();
    ctx.restore();
    // tug arrow on the bulge
    if (s.tug > 0) { const bx = mx + Math.cos(Math.PI + lead) * 160 * (1 + b), by = my + Math.sin(Math.PI + lead) * 160 * (1 + b);
      arrow(ctx, bx + 10, by - 10, ex + 175, ey - 30, s.tug * (0.6 + 0.4 * Math.abs(Math.sin(t * 3))), C.coral); }
    // spin meter
    if (s.meter > 0) { txt(ctx, 'SPIN', 470, 1050, 32, '#AFC0D6', 'left', s.meter); meter(ctx, 570, 1037, 360, 0.15 + 0.85 * speedN, speedN > 0.3 ? C.amber : C.cyan, s.meter); }
    if (s.years > 0) { txt(ctx, 'MILLIONS OF YEARS', 540, 470, 44, C.amber, 'center', s.years); }
    txt(ctx, 'LONG AGO', 540, 470, 44, '#E8C9A0', 'center', s.longago);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aO = seg(t, L(2) - 0.4, L(2) + 0.1), aY = seg(t, L(4) - 0.4, L(4) + 0.2), aO2 = seg(t, L(9) - 0.4, L(9) + 0.1);
    const nightsU = seg(t, E('face') - 0.2, E('craters') + 0.8);
    if (aO < 1) beach(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, L(2)))), cy: 900, spin: seg(t, E('spinning') - 0.4, E('spinning')) * (1 - seg(t, L(1) - 0.3, L(1))),
      hiP: seg(t, E('patches') - 0.3, E('patches')), hiC: seg(t, E('craters') - 0.3, E('craters')), nights: t > E('face') - 0.2 ? nightsU : 0,
      point: t > E('never') - 0.3, mood: t > E('face') ? 'o' : 'flat' });
    // orbit angle: one lap every ~4.5 s on screen
    const th = -Math.PI / 2 + (t - L(2)) * (2 * Math.PI / 4.5);
    layerN(ctx, aO * (1 - aY), c => orbit(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(2) - 0.4, L(3)))), th, sight: seg(t, E('side') - 0.4, E('side')) }), 0);
    layerN(ctx, aY * (1 - aO2), c => young(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(4) - 0.4, L(6)))), grav: seg(t, E('gravity') - 0.4, E('gravity')), bulge: seg(t, E('gravity'), E('bulge') + 0.2),
      tug: seg(t, E('tugging') - 0.3, E('tugging')) * (1 - seg(t, E('matched'), E('matched') + 0.5)), meter: seg(t, E('faster') - 0.4, E('faster')),
      longago: seg(t, L(4) - 0.2, L(4) + 0.3) * (1 - seg(t, E('millions') - 0.6, E('millions') - 0.3)), years: seg(t, E('millions') - 0.4, E('millions')) }), 1);
    const R = lerp(300, 350, ease(seg(t, E('drifts') - 0.3, E('four') + 0.8)));
    layerN(ctx, aO2, c => orbit(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(9) - 0.4, L(10)))), th, R, oldR: t > E('drifts') - 0.3 ? 300 : 0, sight: 1 - seg(t, L(10), L(10) + 0.5),
      espin: t * lerp(0.8, 0.35, seg(t, E('slows') - 0.3, E('longer'))), ruler: seg(t, E('drifts'), E('drifts') + 0.6) }), 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'IT SPINS', C.amber, on('spinning') * till('never'), 52);
    badge(ctx, 540, 1460, 'NEVER TURNS AWAY', C.cyan, off(1, on('never')), 46);
    badge(ctx, 540, 1460, 'SAME FACE', C.cyan, off(2, on('face')), 52);
    badge(ctx, 540, 1460, '1 TURN PER LAP', C.amber, on('once') * till('days27'), 48);
    badge(ctx, 540, 1460, 'ABOUT 27 DAYS', C.cyan, off(3, on('days27')), 48);
    badge(ctx, 540, 1460, 'SPIN = ORBIT', C.amber, off(4, on('match')), 50);
    badge(ctx, 540, 1460, 'SPUN FASTER', C.amber, off(6, on('faster')), 50);
    badge(ctx, 540, 1460, 'A SLIGHT BULGE', C.cyan, off(7, on('bulge')), 48);
    badge(ctx, 540, 1460, 'BRAKE', C.coral, off(8, on('brake')), 56);
    badge(ctx, 540, 1460, 'SPIN MATCHES ORBIT', C.cyan, off(9, on('matched')), 44);
    badge(ctx, 540, 1460, 'TIDAL LOCKING', C.amber, off(10, on('locking')), 52);
    badge(ctx, 540, 1460, 'DAYS GET LONGER', C.amber, off(11, on('longer')), 46);
    badge(ctx, 540, 1460, 'ABOUT 4 CM A YEAR', C.cyan, on('four'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
