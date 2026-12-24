// Scene module: "How a smoke alarm smells smoke" — sets: a dark hallway at 3 a.m. with the alarm on the ceiling (push-in)
// → macro: a fleck of americium beside a grain of salt → inside the chamber: two plates, alpha streaks knock electrons off
// air molecules, a current meter → smoke drifts in, the charges stick to it, the meter drops → back in the hallway the
// alarm strobes red → macro again: the alpha streaks die within a short ring of air.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['On your ceiling', 'A fleck of americium', 'A tiny chamber', 'A tiny current', 'Always watching', 'Smoke drifts in', 'The current drops', 'The alarm sounds', 'Very weak rays'];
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
  const GREEN = '#5BE38A', RED = '#FF4A3A', SPECK = '#B8FF7A';

  function alarmDev(ctx, x, y, s, t, alarm) {
    ctx.save();
    ctx.fillStyle = '#AEB8C6'; ctx.beginPath(); ctx.ellipse(x, y, 120 * s, 22 * s, 0, 0, 7); ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + 70 * s); g.addColorStop(0, '#DDE4EE'); g.addColorStop(1, '#7F8A9B');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 110 * s, 70 * s, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(40,50,70,0.5)'; ctx.lineWidth = 4 * s;
    for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(x + k * 22 * s, y + 12 * s); ctx.lineTo(x + k * 22 * s, y + 36 * s); ctx.stroke(); }
    const on = alarm ? Math.sin(t * 16) > 0 : (t % 3) < 0.3, col = alarm ? RED : GREEN;
    if (on) bloom(ctx, x + 62 * s, y + 44 * s, 70 * s, col, 0.9);
    ctx.fillStyle = on ? col : '#2A3444'; ctx.beginPath(); ctx.arc(x + 62 * s, y + 44 * s, 7 * s, 0, 7); ctx.fill();
    ctx.restore();
  }

  // ---------- hallway ----------
  function hall(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); };
    ctx.fillStyle = '#0F1B2D'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    poly([[-800, -800], [W + 800, -800], [W + 800, 0], [750, 520], [330, 520], [-800, 0]], '#1B2A40');
    poly([[-800, 0], [330, 520], [330, 1060], [-800, H + 400]], '#16263B');
    poly([[W + 800, 0], [750, 520], [750, 1060], [W + 800, H + 400]], '#132136');
    poly([[-800, H + 400], [330, 1060], [750, 1060], [W + 800, H + 400], [W + 800, H + 800], [-800, H + 800]], '#0C1524');
    poly([[330, 520], [750, 520], [750, 1060], [330, 1060]], '#0F1B2D');
    // window on back wall with cold moonlight
    rr(ctx, 450, 640, 180, 220, 10); ctx.fillStyle = '#1D3552'; ctx.fill(); bloom(ctx, 540, 750, 200, C.cyan, 0.12);
    ctx.strokeStyle = '#0A1220'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 640); ctx.lineTo(540, 860); ctx.moveTo(450, 750); ctx.lineTo(630, 750); ctx.stroke();
    // door ajar on the right wall, warm light spilling
    const dy = x => [lerp(520, 0, (x - 750) / 330) + 120, lerp(1060, 1920, (x - 750) / 330) - 30];
    const [a1, b1] = dy(830), [a2, b2] = dy(960);
    poly([[830, a1], [960, a2], [960, b2], [830, b1]], '#0A1220');
    poly([[830, a1], [850, a1 - 6], [850, b1 + 8], [830, b1]], C.amber);
    bloom(ctx, 840, (a1 + b1) / 2, 380, C.amber, 0.28);
    poly([[830, b1], [850, b1 + 8], [520, 1700], [380, 1700]], hexA(C.amber, 0.07));
    // ceiling seam + alarm
    alarmDev(ctx, 540, 430, 1, t, s.alarm > 0);
    // smoke near the ceiling
    if (s.smoke > 0) { const r = mulberry(4); for (let k = 0; k < 9; k++) { const x = 200 + r() * 700, y = 340 + r() * 380 + Math.sin(t * 0.7 + k) * 20, rad = 90 + r() * 90;
      ctx.globalAlpha = s.smoke * 0.35; ctx.fillStyle = '#8A94A6'; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.5 + k) * 30, y, rad, rad * 0.55, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    const fig = figure(ctx, 400, 1240, { s: 1.05, body: C.teal, rim: C.amber, rimSide: 1, t, look: s.look ?? 0.3, mood: s.mood || 'flat',
      armL: s.alarm > 0 ? [-120, -100] : [110, 95], armR: s.alarm > 0 ? [-60, -80] : (s.point ? [-40, -45] : [70, 85]), headTilt: 0 });
    if (s.alarm > 0) {
      const p = 0.5 + 0.5 * Math.sin(t * 16);
      for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = s.alarm * (1 - ph); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.shadowColor = RED; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(540, 470, 120 + ph * 420, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = `rgba(255,60,40,${0.18 * p * s.alarm})`; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    }
    ctx.restore();
    return fig;
  }

  // ---------- macro: the americium fleck ----------
  function macro(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const g = ctx.createRadialGradient(540, 820, 50, 540, 820, 1100); g.addColorStop(0, '#1E3048'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // foil button
    const fx = s.range > 0 ? 540 : 400;
    ctx.save(); ctx.fillStyle = '#5A6678'; ctx.beginPath(); ctx.ellipse(fx, 860, 190, 60, 0, 0, 7); ctx.fill();
    const fg = ctx.createLinearGradient(fx - 170, 0, fx + 170, 0); fg.addColorStop(0, '#9AA6B8'); fg.addColorStop(0.5, '#D8E0EA'); fg.addColorStop(1, '#8894A6');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(fx, 845, 175, 52, 0, 0, 7); ctx.fill(); ctx.restore();
    // the speck
    const pul = 0.8 + 0.2 * Math.sin(t * 5);
    bloom(ctx, fx, 840, 160, SPECK, 0.55 * pul * s.speck); bloom(ctx, fx, 840, 40, '#FFFFFF', 0.8 * s.speck);
    ctx.fillStyle = '#F4FFE8'; ctx.globalAlpha = s.speck; ctx.beginPath(); ctx.arc(fx, 840, 5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    // grain of salt for scale
    if (s.salt > 0) { ctx.save(); ctx.globalAlpha = s.salt; const sx = 790, sy = 770, z = 150 * settle(s.salt);
      ctx.fillStyle = 'rgba(235,242,250,0.85)'; ctx.fillRect(sx - z / 2, sy - z / 2 + 30, z, z);
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.moveTo(sx - z / 2, sy - z / 2 + 30); ctx.lineTo(sx - z / 2 + 40, sy - z / 2 - 10); ctx.lineTo(sx + z / 2 + 40, sy - z / 2 - 10); ctx.lineTo(sx + z / 2, sy - z / 2 + 30); ctx.fill();
      ctx.fillStyle = 'rgba(190,205,222,0.9)'; ctx.beginPath(); ctx.moveTo(sx + z / 2, sy - z / 2 + 30); ctx.lineTo(sx + z / 2 + 40, sy - z / 2 - 10); ctx.lineTo(sx + z / 2 + 40, sy + z / 2 - 10); ctx.lineTo(sx + z / 2, sy + z / 2 + 30); ctx.fill();
      bloom(ctx, sx, sy, 200, C.white, 0.12);
      txt(ctx, 'GRAIN OF SALT', sx + 20, sy + z / 2 + 90, 30, '#AFC0D6');
      txt(ctx, 'AMERICIUM', fx, 960, 30, SPECK);
      ctx.restore(); }
    // alpha range ring
    if (s.range > 0) { const R = 300, r = mulberry(9);
      for (let i = 0; i < 26; i++) { const an = r() * Math.PI * 2, ph = (t * 0.9 + r()) % 1, d = ph * R * (0.85 + r() * 0.15);
        ctx.save(); ctx.globalAlpha = s.range * (1 - ph * ph); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(fx + Math.cos(an) * Math.max(0, d - 40), 840 + Math.sin(an) * Math.max(0, d - 40) * 0.9); ctx.lineTo(fx + Math.cos(an) * d, 840 + Math.sin(an) * d * 0.9); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = s.ring; ctx.setLineDash([18, 14]); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.ellipse(fx, 840, R, R * 0.9, 0, 0, 7); ctx.stroke(); ctx.restore();
      txt(ctx, 'A FEW CM', fx, 840 - R * 0.9 - 40, 36, C.cyan, 'center', s.ring);
    }
    ctx.restore();
  }

  // ---------- the ionization chamber ----------
  const MOL = (() => { const r = mulberry(21); return Array.from({ length: 18 }, (_, i) => ({ x: 330 + r() * 520, y: 660 + r() * 220, p: r(), w: r() * 6 })); })();
  const SMK = (() => { const r = mulberry(8); return Array.from({ length: 8 }, () => ({ x: 380 + r() * 440, y: 650 + r() * 250, r: 34 + r() * 22, d: r() })); })();
  function chamber(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 880);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1828'); g.addColorStop(1, '#0A1220'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 540, 800, 600, C.cyan, 0.08);
    // housing
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 10; rr(ctx, 150, 520, 780, 500, 40); ctx.stroke();
    // plates
    for (const [y, sign, col] of [[580, '+', C.amber], [950, '-', C.cyan]]) {
      rr(ctx, 200, y, 680, 26, 8); const pg = ctx.createLinearGradient(0, y, 0, y + 26); pg.addColorStop(0, '#C8D0DC'); pg.addColorStop(1, '#6A7586'); ctx.fillStyle = pg; ctx.fill();
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16 * s.plates; ctx.strokeStyle = hexA(col, 0.6 * s.plates); ctx.lineWidth = 4; rr(ctx, 200, y, 680, 26, 8); ctx.stroke(); ctx.restore();
      txt(ctx, sign, 175, y + 13, 44, col, 'center', s.plates);
    }
    // wire up to the meter
    ctx.strokeStyle = '#4A5A72'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(880, 593); ctx.lineTo(905, 593); ctx.lineTo(905, 462); ctx.lineTo(890, 462); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(880, 963); ctx.lineTo(905, 963); ctx.lineTo(905, 1010); ctx.stroke();
    // source block with the speck
    rr(ctx, 200, 760, 60, 80, 10); ctx.fillStyle = '#5A6678'; ctx.fill();
    bloom(ctx, 262, 800, 90, SPECK, 0.6); ctx.fillStyle = '#F4FFE8'; ctx.beginPath(); ctx.arc(262, 800, 6, 0, 7); ctx.fill();
    const grab = s.grab || 0;
    // molecules: neutral until knocked; then a repeating cycle of hit + split
    MOL.forEach((m, i) => {
      const x = m.x + Math.sin(t * 1.3 + m.w) * 10, y = m.y + Math.cos(t * 1.1 + m.w) * 10;
      const live = s.ion > 0 && t > s.ionT + i * 0.06;
      if (!live) { ion(ctx, x, y, 16, { body: C.violet, t, glowA: 0.1 }); return; }
      const ph = (t * 0.55 + m.p) % 1;
      // alpha streak from the source in the first part of the cycle
      if (ph < 0.12) { const q = ph / 0.12; ctx.save(); ctx.globalAlpha = (1 - q) * 0.9; ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(lerp(262, x, Math.max(0, q - 0.3)), lerp(800, y, Math.max(0, q - 0.3))); ctx.lineTo(lerp(262, x, q), lerp(800, y, q)); ctx.stroke(); ctx.restore(); }
      const sp = seg(ph, 0.12, 1);
      const captured = grab > 0 && (i % 4 !== 0) && sp > 0.15 && grab > (i % 7) / 9;
      if (!captured) {
        // positive ion drifts down, electron zips up
        const iy = lerp(y, 940, ease(sp)), ey = lerp(y, 610, out(sp * 1.6));
        ion(ctx, x, iy, 16, { body: C.coral, t, glow: C.coral, glowA: 0.18 * s.ion });
        txt(ctx, '+', x, iy, 22, C.ink, 'center', s.ion);
        if (sp > 0) { ctx.save(); ctx.globalAlpha = s.ion * (1 - seg(sp, 0.55, 0.65)); bloom(ctx, x + 6, ey, 30, C.cyan, 0.7); ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(x + 6, ey, 7, 0, 7); ctx.fill(); ctx.restore(); }
      } else {
        // stuck on the nearest smoke particle
        const sm = SMK[i % SMK.length]; const dx = Math.cos(i * 2.1) * sm.r, dy = Math.sin(i * 2.1) * sm.r;
        ion(ctx, smx(sm, t) + dx, sm.y + dy + Math.sin(t + sm.d * 6) * 8, 11, { body: C.coral, t, glowA: 0.1 });
      }
    });
    // smoke
    if (s.smoke > 0) SMK.forEach(sm => {
      const x = smx(sm, t), y = sm.y + Math.sin(t + sm.d * 6) * 8;
      ctx.save(); ctx.globalAlpha = s.smoke * 0.85; const sg = ctx.createRadialGradient(x - 10, y - 10, 4, x, y, sm.r); sg.addColorStop(0, '#B4BCC8'); sg.addColorStop(1, '#5A6474');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(x, y, sm.r, 0, 7); ctx.fill(); ctx.restore();
    });
    // meter
    const lvl = s.ion * (0.8 + 0.03 * Math.sin(t * 9)) * (1 - 0.78 * grab);
    txt(ctx, 'CURRENT', 200, 405, 32, '#AFC0D6', 'left');
    meter(ctx, 200, 448, 690, lvl, grab > 0.5 ? C.coral : C.cyan, 1);
    if (s.watch > 0) { const p = (t * 1.2) % 1; ctx.save(); ctx.globalAlpha = s.watch * (1 - p); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; rr(ctx, 200 - p * 20, 448 - p * 20, 690 + p * 40, 26 + p * 40, 13 + p * 20); ctx.stroke(); ctx.restore(); }
    if (s.alarm > 0) { ctx.fillStyle = `rgba(255,60,40,${0.25 * s.alarm * (0.5 + 0.5 * Math.sin(t * 16))})`; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
    ctx.restore();
  }
  function smx(sm, t) { const a = E('smoke') - 0.4; return lerp(1250 + sm.d * 300, sm.x, out(seg(t, a, a + 2.2 + sm.d))) + Math.sin(t * 0.8 + sm.d * 5) * 10; }

  function draw(ctx, t) {
    const aM = seg(t, E('americium') - 0.5, E('americium')), aC = seg(t, L(2) - 0.4, L(2) + 0.1),
      aH = seg(t, E('sets') - 0.3, E('sets')), aR = seg(t, L(8) - 0.4, L(8) + 0.1);
    if (aM < 1) hall(ctx, t, { z: lerp(1.0, 1.3, ease(seg(t, 0.3, E('safe')))) + 1.6 * ease(aM), cx: 540, cy: lerp(900, 520, ease(seg(t, E('americium') - 1.2, E('americium')))),
      look: lerp(0.3, 0.5, seg(t, E('ceiling') - 0.3, E('ceiling'))), mood: t > E('safe') ? 'smile' : t > E('radio') ? 'o' : 'flat', point: t > E('ceiling') - 0.2 });
    layerN(ctx, aM * (1 - aC), c => macro(c, t, { z: lerp(1.25, 1.0, out(seg(t, E('americium') - 0.5, E('americium') + 1.2))), speck: 1, salt: seg(t, E('salt') - 0.6, E('salt')), range: 0 }), 0);
    layerN(ctx, aC * (1 - aH), c => chamber(c, t, { z: lerp(1.08, 1.0, ease(seg(t, L(2) - 0.4, L(3)))) + 0.05 * seg(t, L(5), L(7)), plates: seg(t, E('plates') - 0.3, E('plates')),
      ion: seg(t, E('knocks') - 0.2, E('knocks') + 0.3), ionT: E('knocks') - 0.2, watch: seg(t, E('watches') - 0.2, E('watches')) * (1 - seg(t, E('smoke') - 0.3, E('smoke'))),
      smoke: seg(t, E('smoke') - 0.4, E('smoke') + 0.3), grab: seg(t, E('grabs') - 0.2, E('drops') + 0.3), alarm: seg(t, E('dip') + 0.3, E('sets') - 0.2) }), 1);
    layerN(ctx, aH * (1 - aR), c => hall(c, t, { z: lerp(1.15, 1.0, out(seg(t, E('sets') - 0.3, E('sets') + 0.8))), cy: 900, alarm: 1, smoke: 1, mood: 'o', look: 0.4 }), 2);
    layerN(ctx, aR, c => macro(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(8) - 0.4, L(8) + 1.0))), speck: 1, salt: 0, range: seg(t, L(8) - 0.2, L(8) + 0.4), ring: seg(t, E('centimetres') - 0.3, E('centimetres')) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    const endA = 1;
    badge(ctx, 540, 1460, 'RADIOACTIVE?', C.coral, on('radio') * till('safe'), 52);
    badge(ctx, 540, 1460, 'KEEPING YOU SAFE', C.cyan, off(1, on('safe')), 48);
    badge(ctx, 540, 1460, 'AMERICIUM', C.amber, on('americium') * till('salt'), 52);
    badge(ctx, 540, 1460, 'LIGHTER THAN A GRAIN OF SALT', C.cyan, off(2, on('salt')), 38);
    badge(ctx, 540, 1460, 'TWO METAL PLATES', C.cyan, off(3, on('plates')), 46);
    badge(ctx, 540, 1460, 'KNOCKS ELECTRONS OFF', C.amber, on('knocks') * till('current'), 44);
    badge(ctx, 540, 1460, 'A TINY CURRENT', C.cyan, off(4, on('current')), 48);
    badge(ctx, 540, 1460, 'DAY AND NIGHT', C.cyan, off(5, on('watches')), 48);
    badge(ctx, 540, 1460, 'SMOKE', C.coral, off(6, on('smoke')), 54);
    badge(ctx, 540, 1460, 'CURRENT DROPS', C.coral, off(7, on('drops')), 48);
    badge(ctx, 540, 1460, 'ALARM!', C.coral, off(8, on('sets')), 56);
    badge(ctx, 540, 1460, 'VERY WEAK', C.amber, on('weak') * till('centimetres'), 50);
    badge(ctx, 540, 1460, 'STOPPED BY A FEW CM OF AIR', C.cyan, on('centimetres') * endA, 38);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
