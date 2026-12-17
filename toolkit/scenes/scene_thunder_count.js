// Scene module: "Why you see lightning before you hear thunder" — sets: stormy porch (flash, slow sound ring) → bolt close-up (air heats, explodes) → porch (light instant, sound slow, count & divide, storm closer).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Flash first, boom late', 'Air at 30,000 degrees', 'Air explodes = thunder', 'Light: instant', 'Sound: slow', 'Count, then divide', 'Getting closer?'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const HOR = 1050, FLOOR = 1150, MAN = [250, FLOOR], EAR = [262, 800];
  const SOUND = '#B58CFF';

  // strikes on the porch set: time, ground x, time the sound ring reaches the man
  const STRIKES = () => [
    { t: E('lightning') + 0.05, x: 860, hit: E('boom'), seed: 3 },
    { t: E('flash') - 0.08, x: 880, hit: E('km') + 0.2, seed: 7 },
    { t: E('fromflash') - 0.06, x: 850, hit: E('boom2'), seed: 9 },
    { t: L(6) - 0.06, x: 610, hit: E('shorter') + 0.05, seed: 12 },
  ];
  function flick(dt) {
    if (dt < 0 || dt > 0.9) return 0;
    const f = Math.exp(-dt * 5.5);
    return dt < 0.06 ? 1 : f * (0.55 + 0.45 * Math.abs(Math.sin(dt * 47)));
  }
  function boltPts(x0, y0, x1, y1, seed, n = 14, jag = 60) {
    const r = mulberry(seed), pts = [[x0, y0]];
    for (let i = 1; i < n; i++) { const f = i / n; pts.push([lerp(x0, x1, f) + (r() - 0.5) * jag * 2, lerp(y0, y1, f) + (r() - 0.5) * 18]); }
    pts.push([x1, y1]); return pts;
  }
  function drawBolt(ctx, pts, a, w, seed) {
    if (a <= 0.02) return;
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const [lw, col, bl] of [[w * 3, hexA('#9FD8FF', 0.35), 50], [w, '#F4FBFF', 24]]) {
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = C.cyan; ctx.shadowBlur = bl;
      ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.stroke();
    }
    // branches
    const r = mulberry(seed + 100); ctx.lineWidth = w * 0.45; ctx.strokeStyle = '#DDEFFF';
    for (let b = 0; b < 3; b++) {
      const i = 2 + Math.floor(r() * (pts.length - 5)), p = pts[i], d = r() < 0.5 ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(...p);
      let x = p[0], y = p[1]; for (let k = 0; k < 4; k++) { x += d * (20 + r() * 30); y += 20 + r() * 30; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- set A: stormy porch ----------
  const RAIN = (() => { const r = mulberry(21); return Array.from({ length: 150 }, () => ({ x: r() * 1400 - 200, y: r() * 2400, v: 1500 + r() * 700, l: 26 + r() * 30 })); })();
  const CLOUDS = (() => { const r = mulberry(5); return Array.from({ length: 16 }, (_, i) => ({ x: -150 + i * 90 + r() * 60, y: 330 + r() * 170, rx: 150 + r() * 120, ry: 70 + r() * 50, p: r() * 6 })); })();
  function porch(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, 900, 0, 0);
    const F = s.flash;
    const g = ctx.createLinearGradient(0, 0, 0, HOR);
    g.addColorStop(0, mix('#080E1C', '#3A4E78', F * 0.8)); g.addColorStop(1, mix('#16263B', '#7A8FB8', F * 0.7));
    ctx.fillStyle = g; ctx.fillRect(-600, -400, W + 1300, HOR + 420);
    // clouds
    for (const c of CLOUDS) {
      const x = c.x + Math.sin(t * 0.15 + c.p) * 20;
      const cg = ctx.createRadialGradient(x, c.y + c.ry * 0.5, 10, x, c.y, c.rx);
      cg.addColorStop(0, mix('#2A3A50', '#C8D8F4', F * 0.8)); cg.addColorStop(1, hexA('#1A2438', 0));
      ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(x, c.y, c.rx, c.ry, 0, 0, 7); ctx.fill();
    }
    // bolts
    for (const st of s.strikes) {
      const a = flick(t - st.t); if (a <= 0) continue;
      const pts = boltPts(st.x - 40, 400, st.x, HOR - 6, st.seed, 13, 45);
      drawBolt(ctx, pts, a, 9, st.seed);
      bloom(ctx, st.x, HOR - 10, 160, C.white, 0.5 * a);
      // light reaches the man at once
      if (s.beam && t - st.t < 0.9) {
        const p = out(seg(t, st.t, st.t + 0.1));
        ctx.save(); ctx.globalAlpha = 0.85 * Math.min(1, a + 0.4) * (1 - seg(t, st.t + 0.5, st.t + 0.9)); ctx.strokeStyle = '#FFF6D8'; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(st.x - 20, 640); ctx.lineTo(lerp(st.x - 20, EAR[0] + 30, p), lerp(640, EAR[1], p)); ctx.stroke(); ctx.restore();
      }
    }
    // far hills + trees
    ctx.fillStyle = mix('#0D1828', '#33476A', F * 0.6); ctx.beginPath(); ctx.moveTo(-600, HOR);
    for (let x = -600; x <= 1700; x += 40) ctx.lineTo(x, HOR - 18 - Math.sin(x * 0.006) * 22 - Math.sin(x * 0.021) * 8);
    ctx.lineTo(1700, HOR + 10); ctx.lineTo(-600, HOR + 10); ctx.fill();
    for (const [tx, th] of [[560, 90], [700, 120], [980, 80]]) {
      ctx.fillStyle = mix('#0A1322', '#253652', F * 0.6); ctx.fillRect(tx - 5, HOR - th * 0.4, 10, th * 0.4);
      ctx.beginPath(); ctx.ellipse(tx, HOR - th * 0.6, th * 0.32, th * 0.42, 0, 0, 7); ctx.fill();
    }
    // field
    const fg = ctx.createLinearGradient(0, HOR, 0, 1500); fg.addColorStop(0, mix('#13243A', '#41587E', F * 0.5)); fg.addColorStop(1, '#070D18');
    ctx.fillStyle = fg; ctx.fillRect(-600, HOR, W + 1300, 900);
    for (let k = 0; k < 7; k++) { const fx = 420 + k * 95; ctx.fillStyle = mix('#0B1424', '#3A4E70', F * 0.5); ctx.fillRect(fx, HOR + 20 + k * 1.5, 7, 44); }
    ctx.fillStyle = mix('#0B1424', '#3A4E70', F * 0.5); ctx.fillRect(415, HOR + 32, 600, 5);
    // distance line
    if (s.dist > 0) {
      ctx.save(); ctx.globalAlpha = s.dist; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.setLineDash([16, 14]); ctx.shadowColor = C.amber; ctx.shadowBlur = 10;
      const p = out(s.dist); ctx.beginPath(); ctx.moveTo(330, 1100); ctx.lineTo(lerp(330, 870, p), 1100); ctx.stroke();
      ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(330, 1080); ctx.lineTo(330, 1120); ctx.moveTo(870, 1080); ctx.lineTo(870, 1120); ctx.stroke(); ctx.restore();
    }
    // sound rings: slow
    for (const st of s.strikes) {
      if (t < st.t || t > st.hit + 0.6) continue;
      const D = Math.hypot(st.x - EAR[0], (HOR - 60) - EAR[1]);
      const f = seg(t, st.t, st.hit), R = D * f + (t > st.hit ? (t - st.hit) * 300 : 0);
      const fade = 1 - seg(t, st.hit + 0.1, st.hit + 0.6);
      for (const [dr, aa] of [[0, 1], [-34, 0.45], [-68, 0.2]]) {
        if (R + dr <= 0) continue;
        ctx.save(); ctx.globalAlpha = aa * fade * 0.9; ctx.strokeStyle = SOUND; ctx.lineWidth = 7; ctx.shadowColor = SOUND; ctx.shadowBlur = 22;
        ctx.beginPath(); ctx.arc(st.x, HOR - 60, R + dr, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
    // house + porch
    const wall = mix('#1B2A40', '#4A5F84', F * 0.5);
    ctx.fillStyle = wall; ctx.fillRect(-300, 560, 470, FLOOR - 560);
    ctx.fillStyle = mix('#111C2E', '#33476A', F * 0.5); ctx.beginPath(); ctx.moveTo(-330, 570); ctx.lineTo(-60, 400); ctx.lineTo(230, 570); ctx.fill();
    // window
    ctx.fillStyle = '#F2B25C'; rr(ctx, -10, 760, 120, 150, 10); ctx.fill(); bloom(ctx, 50, 835, 220, C.amber, 0.35);
    ctx.strokeStyle = '#7A5A2C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(50, 760); ctx.lineTo(50, 910); ctx.moveTo(-10, 835); ctx.lineTo(110, 835); ctx.stroke();
    // porch roof + post
    ctx.fillStyle = mix('#101B2C', '#304464', F * 0.5); ctx.fillRect(130, 600, 300, 26);
    ctx.fillStyle = mix('#152238', '#3A5078', F * 0.5); ctx.fillRect(400, 626, 16, FLOOR - 626);
    ctx.fillStyle = mix('#1E2C42', '#4A5F84', F * 0.5); ctx.fillRect(-300, FLOOR, 740, 26); ctx.fillStyle = '#0A1220'; ctx.fillRect(-300, FLOOR + 26, 740, 300);
    // lamp
    const lf = s.lampFlicker;
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(160, 660, 16, 0, 7); ctx.fill(); bloom(ctx, 160, 660, 260, C.amber, 0.45 * lf);
    // man
    const fig = figure(ctx, MAN[0], MAN[1], { s: 0.95, body: C.teal, rim: F > 0.3 ? C.cyan : C.amber, rimSide: F > 0.3 ? 1 : -1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: s.arm });
    if (s.count > 0) {
      const h = fig.hand;
      bloom(ctx, h[0], h[1], 70, C.amber, 0.35 * s.count);
    }
    // rain
    ctx.strokeStyle = hexA('#9FB8DA', 0.35 + 0.3 * F); ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (const d of RAIN) { const y = ((d.y + t * d.v) % 2400) - 300, x = d.x - (y * 0.12); ctx.moveTo(x, y); ctx.lineTo(x - d.l * 0.12, y + d.l); }
    ctx.stroke();
    ctx.restore();
    // flash wash
    if (F > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = hexA('#DCE8FF', 0.22 * F); ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }

  // ---------- set B: bolt close-up, air heats and explodes ----------
  const MOL = (() => { const r = mulberry(33); const a = []; while (a.length < 30) { const x = 110 + r() * 860, y = 420 + r() * 760; if (Math.abs(x - 540) > 90) a.push([x, y, r() * 6]); } return a; })();
  const BPTS = boltPts(560, 360, 520, 2000, 44, 16, 40);
  function close(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 860 - 960);
    const g = ctx.createRadialGradient(540, 800, 80, 540, 860, 1200); g.addColorStop(0, mix('#1E2446', '#3A3060', s.heat)); g.addColorStop(1, '#05080F');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 3200);
    // shock rings
    if (s.blast > 0) {
      for (let k = 0; k < 3; k++) {
        const f = seg(s.blast, k * 0.12, 0.7 + k * 0.12); if (f <= 0 || f >= 1) continue;
        ctx.save(); ctx.globalAlpha = (1 - f) * 0.9; ctx.strokeStyle = SOUND; ctx.lineWidth = 10; ctx.shadowColor = SOUND; ctx.shadowBlur = 26;
        ctx.beginPath(); ctx.ellipse(540, 800, 80 + f * 700, 260 + f * 900, 0, 0, 7); ctx.stroke(); ctx.restore();
      }
    }
    // molecules
    MOL.forEach(([x, y, p], i) => {
      const a = seg(s.mol, (i % 8) / 12, (i % 8) / 12 + 0.3); if (a <= 0) return;
      const jit = 3 + 14 * s.heat, dir = Math.sign(x - 540), dx = dir * 420 * out(s.blast) * (0.7 + 0.3 * Math.sin(p * 3)), dy = (y - 800) * 0.4 * out(s.blast);
      const col = s.heat < 0.5 ? mix(C.slate2, C.coral, s.heat * 2) : mix(C.coral, '#FFE9B8', (s.heat - 0.5) * 2);
      ctx.globalAlpha = a;
      ion(ctx, x + dx + Math.sin(t * 17 + p * 5) * jit, y + dy + Math.cos(t * 19 + p * 3) * jit, 18 + (i % 3) * 3,
        { body: col, rim: s.heat > 0.4 ? C.amber : C.cyan, glow: s.heat > 0.4 ? C.amber : C.cyan, glowA: 0.12 + 0.3 * s.heat, t, look: dir, mood: s.heat > 0.6 ? 'worry' : undefined });
      ctx.globalAlpha = 1;
    });
    // storm cloud base the bolt drops from
    for (let k = 0; k < 7; k++) { const cx = 60 + k * 160, cy = 330 + (k % 2) * 30; const cg = ctx.createRadialGradient(cx, cy + 20, 10, cx, cy, 200);
      cg.addColorStop(0, mix('#3A3E66', '#B8C8F0', 0.5 * s.bolt)); cg.addColorStop(1, 'rgba(30,34,60,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, 200, 90, 0, 0, 7); ctx.fill(); }
    const fl = 0.75 + 0.25 * Math.abs(Math.sin(t * 23));
    bloom(ctx, 540, 860, 520, '#BFE2FF', 0.35 * fl * s.bolt);
    drawBolt(ctx, BPTS, s.bolt * fl, 22, 44);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aClose = seg(t, L(1) - 0.45, L(1) + 0.1) * (1 - seg(t, L(3) - 0.45, L(3) + 0.1));
    const strikes = STRIKES();
    let F = 0; for (const st of strikes) F = Math.max(F, flick(t - st.t));
    // camera shake on booms
    let shake = 0; for (const b of [E('boom'), E('boom2'), E('shorter') + 0.05]) shake = Math.max(shake, Math.exp(-Math.max(0, t - b) * 6) * (t >= b ? 1 : 0));
    const zA = t < L(1) ? lerp(1.0, 1.07, ease(seg(t, 0, L(1)))) : t < L(4) ? lerp(1.02, 1.06, ease(seg(t, L(3), L(4))))
      : t < L(5) ? lerp(1.06, 0.98, ease(seg(t, L(4), L(4) + 1.2))) : t < L(6) ? lerp(0.98, 1.1, ease(seg(t, L(5), L(6)))) : lerp(1.1, 1.18, ease(seg(t, L(6), TL.duration)));
    const cxA = t < L(5) ? 540 : lerp(540, 470, ease(seg(t, L(5), L(5) + 1.5)));
    const counting = t > E('count') - 0.2 && t < E('divide') + 0.3;
    const pS = {
      z: zA, cx: cxA + Math.sin(t * 61) * 10 * shake, flash: F, strikes, beam: t > L(3) - 0.3 && t < L(4),
      dist: seg(t, E('three') - 0.6, E('three') + 0.4) * (1 - seg(t, L(5) - 0.3, L(5))),
      lampFlicker: 1 - 0.4 * F, count: counting ? 1 : 0,
      look: t > L(6) ? (t > E('coming') ? -0.7 : 0.8) : 0.7,
      mood: t < E('boom') ? 'flat' : t < L(1) ? 'o' : t < L(5) ? 'flat' : t < L(6) ? 'smile' : 'worry',
      arm: counting ? [-40 + Math.sin(t * 9) * 6, -75] : (t > E('instantly') - 0.2 && t < L(4)) ? [-10, -20] : [70, 85]
    };
    if (aClose < 1) porch(ctx, t, pS);
    layer(ctx, aClose, c => close(c, t, {
      z: lerp(1.0, 1.08, ease(seg(t, L(1), L(3)))), mol: seg(t, L(1) - 0.2, L(1) + 0.6), bolt: seg(t, E('bolt') - 0.3, E('bolt')),
      heat: seg(t, E('heats') - 0.1, E('degrees') + 0.4), blast: seg(t, E('explodes') - 0.1, E('explodes') + 1.6)
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 420, 560, 'FLASH', C.white, off(1, seg(t, 0.05, 0.3)) * (1 - seg(t, E('boom') - 0.4, E('boom') - 0.2)), 50);
    badge(ctx, 420, 560, 'BOOM... LATE', SOUND, off(1, on('boom')), 50);
    badge(ctx, 540, 470, '30,000 DEGREES', C.amber, off(2, on('thirty')), 50);
    badge(ctx, 540, 470, 'AIR EXPLODES', C.coral, off(3, on('explodes')), 50);
    badge(ctx, 540, 1470, 'THUNDER', SOUND, off(3, on('thunder')), 52);
    badge(ctx, 560, 520, 'LIGHT: INSTANT', C.amber, off(4, on('instantly', 0.3)), 46);
    badge(ctx, 560, 520, 'SOUND: SLOW', SOUND, off(5, on('sound')) * (1 - seg(t, E('three') - 0.35, E('three') - 0.15)), 46);
    badge(ctx, 560, 520, '3 SECONDS', SOUND, off(5, on('three')), 50);
    badge(ctx, 600, 1010, '1 KM', C.amber, off(5, on('km', 0.3)), 50);
    meter(ctx, 380, 600, 360, seg(t, E('three'), E('km') + 0.3), SOUND, off(5, on('three')));
    // count dots
    const dots = [E('count'), E('fromflash'), E('boom2')];
    dots.forEach((d, k) => {
      const a = off(6, seg(t, d - 0.1, d + 0.15)) * (1 - seg(t, E('divide') - 0.3, E('divide') - 0.1));
      if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); bloom(ctx, 450 + k * 110, 520, 70, C.amber, 0.6);
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(450 + k * 110, 520, 24 * settle(a), 0, 7); ctx.fill(); ctx.restore();
    });
    badge(ctx, 560, 520, 'DIVIDE BY 3', C.amber, off(6, on('divide')), 50);
    badge(ctx, 560, 1440, 'KILOMETRES AWAY', C.cyan, off(6, on('kms')), 44);
    badge(ctx, 600, 520, 'SHORTER = CLOSER', C.coral, on('shorter'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
