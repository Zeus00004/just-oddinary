// Scene module: "Imagine falling through a tunnel through the Earth" — sets: a night field with a glowing hole, the stickman
// at its edge, then jumping in → cutaway Earth (crust, mantle, glowing core) with the shaft: a tiny marked stickman falls,
// speed meter, a freeze-frame at the centre with equal gravity arrows, then pulled back and slowing to the far side
// → the far side at dawn: he pops up and grabs the edge → cutaway again: back and forth, then air fills the shaft and the
// swings die down to a bob in the middle.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A hole through Earth', 'Just let go', 'Weightless', 'Through the centre', 'Pulled every way', 'Slowing down', 'The far side', 'Grab the edge', 'Back and forth', 'Bobbing in the middle'];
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
  const ECX = 540, ECY = 720, R = 360;

  // ---------- the fall: one position function for every phase ----------
  function tau(t) {
    const go = E('go') + 0.3, tC = E('centre') + 0.2, tS = E('stop');
    if (t < tC) return 0.5 * seg(t, go, tC);
    if (t < L(5)) return 0.5;
    return 0.5 + 0.5 * seg(t, L(5), tS);
  }
  function figY(t) {
    if (t >= L(8)) { const u = t - L(8), amp = t >= L(9) ? Math.max(0.05, Math.exp(-0.8 * (t - L(9)))) : 1; return ECY + R * amp * Math.cos(2 * Math.PI * u / 2.4); }
    return ECY - R * Math.cos(Math.PI * tau(t));
  }
  function speed(t) {
    if (t >= L(8)) { const u = t - L(8), amp = t >= L(9) ? Math.max(0.05, Math.exp(-0.8 * (t - L(9)))) : 1; return amp * Math.abs(Math.sin(2 * Math.PI * u / 2.4)); }
    return Math.sin(Math.PI * tau(t));
  }

  function stars(ctx, seed, a = 1) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < 110; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.5); ctx.beginPath(); ctx.arc(r() * W * 1.4 - W * 0.2, r() * H, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  // ---------- surface (night start / dawn far side) ----------
  function surface(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, 0, 0, 1100);
    if (s.dawn) { g.addColorStop(0, '#16263B'); g.addColorStop(0.65, '#5B3A58'); g.addColorStop(1, '#E8904C'); }
    else { g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#1A2C44'); }
    ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    stars(ctx, s.dawn ? 9 : 4, s.dawn ? 0.4 : 1);
    if (s.dawn) { bloom(ctx, 860, 1010, 600, C.amber, 0.5); ctx.fillStyle = '#FFE3B0'; ctx.beginPath(); ctx.arc(860, 1030, 60, Math.PI, 0); ctx.fill(); }
    else { bloom(ctx, 820, 420, 280, C.cyan, 0.15); ctx.fillStyle = '#DCE6F2'; ctx.beginPath(); ctx.arc(820, 420, 44, 0, 7); ctx.fill(); }
    // ground
    ctx.fillStyle = s.dawn ? '#2B3A2E' : '#16261E'; ctx.beginPath(); ctx.moveTo(-800, 1030); ctx.quadraticCurveTo(540, 990, W + 800, 1030); ctx.lineTo(W + 800, H + 800); ctx.lineTo(-800, H + 800); ctx.fill();
    // hole
    const hx = 600, hy = 1100;
    ctx.fillStyle = '#05080E'; ctx.beginPath(); ctx.ellipse(hx, hy, 170, 48, 0, 0, 7); ctx.fill();
    bloom(ctx, hx, hy, 200, C.coral, 0.35);
    ctx.save(); ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(hx, hy, 170, 48, 0, 0, 7); ctx.stroke(); ctx.restore();
    if (!s.dawn) {
      // standing, then jumping in
      const j = seg(t, E('go') - 0.1, E('go') + 0.9);
      if (j < 1) {
        const x = lerp(400, hx, ease(j)), y = 1110 - 120 * Math.sin(Math.PI * Math.min(1, j * 1.6)) + 600 * Math.max(0, j - 0.55) ** 2 * 4;
        ctx.save();
        if (j > 0.5) { ctx.beginPath(); ctx.rect(-800, -800, W + 1600, hy + 800); ctx.clip(); }
        figure(ctx, x, y, { s: 0.75, body: C.mustard, rim: C.cyan, rimSide: 1, t, look: j > 0 ? 0.3 : 0.8, mood: j > 0 ? 'smile' : (t > E('hole') ? 'o' : 'flat'),
          armL: j > 0 ? [-120, -100] : [110, 95], armR: j > 0 ? [-60, -80] : [70, 85] });
        ctx.restore();
      }
    } else {
      // pops out of the hole, grabs the edge
      const up = out(seg(t, L(7) - 0.4, E('grab'))), y = lerp(hy + 260, hy + 70, up);
      ctx.save(); ctx.beginPath(); ctx.rect(-800, -800, W + 1600, hy + 800); ctx.clip();
      ctx.save(); ctx.beginPath(); ctx.rect(-800, -800, W + 1600, 800 + hy); ctx.clip();
      figure(ctx, hx, y, { s: 0.75, body: C.mustard, rim: C.amber, rimSide: 1, t, look: 0.4, mood: 'smile', armL: [-150, -170], armR: [-30, 10] });
      ctx.restore(); ctx.restore();
      // front lip of the hole over his body
      ctx.save(); ctx.beginPath(); ctx.rect(-800, hy, W + 1600, 900); ctx.clip(); ctx.fillStyle = '#2B3A2E'; ctx.fillRect(-800, hy, W + 1600, 900);
      ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(hx, hy, 170, 48, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- cutaway Earth ----------
  function cutaway(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 980);
    ctx.fillStyle = '#070C16'; ctx.fillRect(-800, -800, W + 1600, H + 1600); stars(ctx, 6, 0.8);
    bloom(ctx, ECX, ECY, R * 1.6, C.cyan, 0.08);
    // layers
    const lay = [[1, '#2F6B8E'], [0.975, '#7A3A26'], [0.55, '#D9772F'], [0.2, '#FFD27A']];
    ctx.beginPath(); ctx.arc(ECX, ECY, R, 0, 7); ctx.fillStyle = '#2F6B8E'; ctx.fill();
    let g = ctx.createRadialGradient(ECX, ECY, R * 0.55, ECX, ECY, R * 0.975); g.addColorStop(0, '#C2552E'); g.addColorStop(1, '#6E2C1E');
    ctx.beginPath(); ctx.arc(ECX, ECY, R * 0.975, 0, 7); ctx.fillStyle = g; ctx.fill();
    g = ctx.createRadialGradient(ECX, ECY, R * 0.2, ECX, ECY, R * 0.55); g.addColorStop(0, '#F2A64A'); g.addColorStop(1, '#D06A2A');
    ctx.beginPath(); ctx.arc(ECX, ECY, R * 0.55, 0, 7); ctx.fillStyle = g; ctx.fill();
    bloom(ctx, ECX, ECY, R * 0.6, C.amber, 0.5);
    ctx.beginPath(); ctx.arc(ECX, ECY, R * 0.2, 0, 7); ctx.fillStyle = '#FFE3A0'; ctx.fill();
    // shaft
    ctx.fillStyle = '#05080E'; ctx.fillRect(ECX - 16, ECY - R - 6, 32, 2 * R + 12);
    if (s.air > 0) { ctx.fillStyle = hexA('#7FC8FF', 0.35 * s.air); ctx.fillRect(ECX - 16, ECY - R - 6, 32, 2 * R + 12);
      const r = mulberry(3); for (let i = 0; i < 30; i++) { const y = ECY - R + ((r() * 2 * R + t * 40 * (r() - 0.5)) % (2 * R) + 2 * R) % (2 * R); ctx.globalAlpha = s.air * 0.6; ctx.fillStyle = '#CFEFFF'; ctx.beginPath(); ctx.arc(ECX - 10 + r() * 20, y, 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(ECX - 16, ECY - R); ctx.lineTo(ECX - 16, ECY + R); ctx.moveTo(ECX + 16, ECY - R); ctx.lineTo(ECX + 16, ECY + R); ctx.stroke(); ctx.restore();
    // layer labels
    txt(ctx, 'CORE', ECX + 150, ECY + 40, 30, '#3A1A0A', 'center', s.labels || 0);
    txt(ctx, 'MANTLE', ECX - 260, ECY - 60, 30, '#F6D2B8', 'center', s.labels || 0);
    // centre marker
    if (s.ctr > 0) { ctx.save(); ctx.globalAlpha = s.ctr; ctx.setLineDash([10, 10]); ctx.strokeStyle = C.white; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ECX - 120, ECY); ctx.lineTo(ECX + 120, ECY); ctx.stroke(); ctx.restore(); }
    // trail
    if (s.fall > 0) {
      for (let k = 12; k >= 1; k--) { const y = figY(t - k * 0.06); ctx.globalAlpha = s.fall * (1 - k / 13) * 0.6; ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(ECX, y - 26, 6 * (1 - k / 14), 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      const y = figY(t);
      ctx.save(); ctx.globalAlpha = s.fall;
      bloom(ctx, ECX, y - 30, 90, C.cyan, 0.5);
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(ECX, y - 32, 44, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
      figure(ctx, ECX, y, { s: 0.17, body: C.mustard, rim: C.cyan, rimSide: 1, t, mood: 'smile', armL: [-120, -100], armR: [-60, -80] });
      ctx.restore();
      // gravity arrows (freeze at the centre)
      if (s.grav > 0) for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2, r1 = 70, r2 = 70 + 110 * out(s.grav);
        arrow(ctx, ECX + Math.cos(an) * r1, y - 32 + Math.sin(an) * r1, ECX + Math.cos(an) * r2, y - 32 + Math.sin(an) * r2, s.grav, C.cyan); }
      if (s.pull > 0) { const yy = y - 32; arrow(ctx, ECX + 70, yy, ECX + 70, yy - 150, s.pull, C.amber); txt(ctx, 'PULL', ECX + 140, yy - 90, 30, C.amber, 'left', s.pull); }
    }
    if (s.freeze > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = s.freeze * 0.18; ctx.fillStyle = C.cyan; ctx.fillRect(0, 0, W, H); ctx.restore();
      txt(ctx, 'FREEZE', ECX - 250, ECY + 230, 34, C.white, 'center', s.freeze * 0.8); }
    ctx.restore();
    // speed meter (screen space)
    if (s.meterA > 0) { ctx.save(); ctx.globalAlpha = s.meterA; txt(ctx, "SPEED", 130, 1573, 30, '#AFC0D6', 'left'); meter(ctx, 260, 1560, 560, speed(t), C.amber, 1); ctx.restore(); }
  }

  function draw(ctx, t) {
    const aB = seg(t, L(2) - 0.5, L(2)), aC = seg(t, L(7) - 0.4, L(7)), aD = seg(t, L(8) - 0.4, L(8));
    if (aB < 1) surface(ctx, t, { z: lerp(1.0, 1.15, ease(seg(t, 0, E('go')))) + 0.6 * ease(seg(t, E('go') + 0.4, L(2))), cy: lerp(960, 1040, seg(t, 0, L(2))) });
    layerN(ctx, aB * (1 - aC), c => cutaway(c, t, { z: lerp(1.5, 1.0, out(seg(t, L(2) - 0.5, L(2) + 1.2))), cy: lerp(600, 980, out(seg(t, L(2) - 0.5, L(2) + 1.2))),
      fall: 1, labels: seg(t, L(2) + 0.6, L(2) + 1.2) * (1 - seg(t, L(3), L(3) + 0.4)), ctr: seg(t, E('centre') - 0.4, E('centre')) * (1 - seg(t, L(5), L(5) + 0.5)),
      grav: seg(t, E('gravity') - 0.2, E('every') + 0.2) * (1 - seg(t, L(5) - 0.3, L(5))), freeze: seg(t, L(4) - 0.2, L(4)) * (1 - seg(t, L(5) - 0.2, L(5))),
      pull: seg(t, E('back') - 0.2, E('back') + 0.2) * (1 - seg(t, E('stop') - 0.6, E('stop'))), meterA: seg(t, E('faster') - 0.4, E('faster')) }), 0);
    layerN(ctx, aC * (1 - aD), c => surface(c, t, { z: lerp(1.15, 1.25, seg(t, L(7) - 0.4, L(8))), cy: 1020, dawn: true }), 1);
    layerN(ctx, aD, c => cutaway(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(8) - 0.4, L(8) + 1))), fall: 1, air: seg(t, E('air2') - 0.6, E('air2')), meterA: 1, ctr: seg(t, E('middle') - 0.5, E('middle')) }), 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'A HOLE', C.coral, on('hole') * till('through'), 54);
    badge(ctx, 540, 1460, 'STRAIGHT THROUGH', C.amber, off(1, on('through')), 48);
    badge(ctx, 540, 1460, 'COOL WALLS', C.cyan, on('cool') * till('air'), 50);
    badge(ctx, 540, 1460, 'NO AIR', C.cyan, on('air') * till('go'), 54);
    badge(ctx, 540, 1460, 'LET GO!', C.amber, off(2, on('go')), 54);
    badge(ctx, 540, 1460, 'FASTER AND FASTER', C.amber, on('faster') * till('weightless'), 46);
    badge(ctx, 540, 1460, 'WEIGHTLESS', C.cyan, off(3, on('weightless')), 52);
    badge(ctx, 540, 1460, '20 MINUTES', C.amber, on('twenty') * till('several'), 52);
    badge(ctx, 540, 1460, 'KILOMETRES EVERY SECOND', C.coral, off(4, on('several')), 40);
    badge(ctx, 540, 1460, 'PULLED EQUALLY', C.cyan, off(5, on('every', 0.6)), 48);
    badge(ctx, 540, 1460, 'PULLED BACK', C.amber, on('back') * till('slow'), 50);
    badge(ctx, 540, 1460, 'SLOWING DOWN', C.cyan, off(6, on('slow')), 50);
    badge(ctx, 540, 1460, '40 MINUTES', C.amber, on('forty') * till('far'), 52);
    badge(ctx, 540, 1460, 'THE FAR SIDE', C.cyan, on('far') * till('stop'), 50);
    badge(ctx, 540, 1460, 'STOP. RIGHT AT THE TOP', C.white, off(7, on('stop')), 42);
    badge(ctx, 540, 1460, 'GRAB THE EDGE', C.amber, on('grab') * till('lunch'), 50);
    badge(ctx, 540, 1460, 'LESS THAN A LUNCH BREAK', C.cyan, off(8, on('lunch')), 40);
    badge(ctx, 540, 1460, 'MISS IT', C.coral, on('miss') * till('again'), 54);
    badge(ctx, 540, 1460, 'AGAIN AND AGAIN', C.amber, on('again') * till('forever'), 48);
    badge(ctx, 540, 1460, 'FOREVER', C.cyan, off(9, on('forever')), 54);
    badge(ctx, 540, 1460, 'AIR SLOWS YOU', C.cyan, on('air2') * till('bobbing'), 50);
    badge(ctx, 540, 1460, 'BOBBING IN THE MIDDLE', C.amber, on('bobbing'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
