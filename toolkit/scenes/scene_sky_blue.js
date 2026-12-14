// Scene module: "Why the sky is blue, and sunsets are red" — sets: dusk hilltop → light split → air close-up → path-length diagram → sunset hilltop.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Why is the sky blue?', 'Every colour at once', 'Blue scatters most', 'Blue from everywhere', 'Sunset: more air', 'Only reds get through'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const RAINBOW = ['#E8503C', '#F08A3C', '#F2C14E', '#5CC98A', '#4F8DF0', '#8B6CF0'];
  const BLUE = '#5FA8FF';
  const GROUND = 1150, EYE = [440, 830];

  // ---------- set A: hilltop (dusk blue ↔ sunset) ----------
  const ZIG = (() => { const r = mulberry(41); return Array.from({ length: 11 }, (_, k) => {
    const a = -Math.PI * (0.05 + 0.9 * (k / 10)), d = 560 + r() * 160;
    const p0 = [EYE[0] + Math.cos(a) * d, EYE[1] + Math.sin(a) * d];
    const p1 = [lerp(p0[0], EYE[0], 0.4) + (r() - 0.5) * 220, lerp(p0[1], EYE[1], 0.4) + (r() - 0.5) * 160];
    const p2 = [lerp(p0[0], EYE[0], 0.75) + (r() - 0.5) * 160, lerp(p0[1], EYE[1], 0.75) + (r() - 0.5) * 120];
    return { pts: [p0, p1, p2, EYE], ph: r() };
  }); })();
  function along(pts, f) {
    const segs = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); tot += l; }
    let d = f * tot; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const q = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]; } d -= segs[i]; }
    return pts[pts.length - 1];
  }
  function hill(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const k = s.sunset;
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, mix('#0B1E3E', '#120F2A', k)); g.addColorStop(0.55, mix(mix('#163F75', '#2E72B8', s.blue), '#5A2440', k)); g.addColorStop(1, mix(mix('#24578F', '#4C94D8', s.blue), '#E07A3A', k));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 700);
    // stars fade in a little at sunset top
    const r = mulberry(3); for (let i = 0; i < 50; i++) { const x = r() * W, y = 200 + r() * 400; ctx.globalAlpha = 0.5 * k * (0.5 + 0.5 * Math.sin(t * 1.5 + i)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 1.5, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // sun
    const sx = lerp(820, 880, k), sy = lerp(430, 1040, k);
    const scol = mix('#FFFFFF', '#FF9A4A', k);
    bloom(ctx, sx, sy, lerp(360, 560, k), scol, lerp(0.55, 0.75, k));
    ctx.fillStyle = scol; ctx.beginPath(); ctx.arc(sx, sy, lerp(60, 92, k), 0, 7); ctx.fill();
    // white beam
    if (s.beam > 0) {
      ctx.save(); ctx.globalAlpha = s.beam * 0.8; ctx.strokeStyle = C.white; ctx.lineWidth = 10; ctx.shadowColor = C.white; ctx.shadowBlur = 24; ctx.lineCap = 'round';
      const p = out(s.beam); ctx.beginPath(); ctx.moveTo(sx - 50, sy + 40); ctx.lineTo(lerp(sx - 50, EYE[0] + 60, p), lerp(sy + 40, EYE[1] + 40, p)); ctx.stroke(); ctx.restore();
    }
    // far hills
    ctx.fillStyle = mix('#14294A', '#2A1A2E', k); ctx.beginPath(); ctx.moveTo(-600, 1060);
    for (let x = -600; x <= 1700; x += 50) ctx.lineTo(x, 1040 + Math.sin(x * 0.007) * 30 + Math.sin(x * 0.019) * 12); ctx.lineTo(1700, 1400); ctx.lineTo(-600, 1400); ctx.fill();
    // zigzag blue light from all over the sky
    if (s.zig > 0) {
      ZIG.forEach((z, i) => {
        const a = seg(s.zig, i / 14, i / 14 + 0.3); if (a <= 0) return;
        ctx.save(); ctx.globalAlpha = 0.45 * a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 50;
        ctx.beginPath(); ctx.moveTo(...z.pts[0]); for (const p of z.pts.slice(1)) ctx.lineTo(...p); ctx.stroke(); ctx.restore();
        const f = ((t * 0.45 + z.ph) % 1), [x, y] = along(z.pts, f);
        ctx.globalAlpha = a; bloom(ctx, x, y, 40, BLUE, 0.6); ctx.fillStyle = '#CFE4FF'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      });
    }
    // sunset: the long low ray; blue peels away, reds arrive
    if (s.ray > 0) {
      const A = [sx - 60, sy - 10], B = [EYE[0] + 40, EYE[1] + 30];
      ctx.save(); ctx.globalAlpha = 0.5 * s.ray; ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 8; ctx.shadowColor = '#FF9A4A'; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(lerp(A[0], B[0], out(s.ray)), lerp(A[1], B[1], out(s.ray))); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 12; i++) {
        const f = ((t * 0.35 + i / 12) % 1); if (f > out(s.ray)) continue;
        const x = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f);
        if (i % 3 === 0) {   // blue: knocked out of the beam
          const up = s.peel * f * 260; ctx.globalAlpha = s.ray * (1 - f * s.peel);
          bloom(ctx, x + up * 0.2, y - up, 34, BLUE, 0.6); ctx.fillStyle = '#CFE4FF'; ctx.beginPath(); ctx.arc(x + up * 0.2, y - up, 6, 0, 7); ctx.fill();
        } else {
          const col = i % 3 === 1 ? RAINBOW[0] : RAINBOW[1]; ctx.globalAlpha = s.ray;
          bloom(ctx, x, y, 38, col, 0.6); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    // near hill
    ctx.fillStyle = mix('#0D1A2E', '#140E1C', k); ctx.beginPath(); ctx.moveTo(-600, GROUND + 40);
    ctx.bezierCurveTo(100, GROUND - 60, 700, GROUND - 20, 1700, GROUND + 120); ctx.lineTo(1700, 2600); ctx.lineTo(-600, 2600); ctx.fill();
    figure(ctx, 400, GROUND - 10, { s: 1.05, body: C.coral, rim: mix('#BFD8FF', '#FFB070', k), rimSide: 1, t, look: 0.5, headTilt: 8, mood: s.mood, armL: [110, 95], armR: s.point ? [-40, -50] : [70, 85] });
    if (s.eye > 0) bloom(ctx, EYE[0], EYE[1], 120, BLUE, 0.4 * s.eye * (0.6 + 0.4 * Math.sin(t * 8)));
    ctx.restore();
  }

  // ---------- set B: white light splits into colours ----------
  function split(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760, 0, 760 - 960);
    const g = ctx.createRadialGradient(540, 700, 80, 540, 800, 1100); g.addColorStop(0, '#18243C'); g.addColorStop(1, '#060A14');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 3000);
    const O = [380, 700], fan = s.fan;
    // incoming white beam
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 14; ctx.shadowColor = C.white; ctx.shadowBlur = 30; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-100, O[1]); ctx.lineTo(O[0], O[1]); ctx.stroke(); ctx.restore();
    bloom(ctx, O[0], O[1], 160, C.white, 0.5);
    // fan of colours (closes back to white when "mixed")
    RAINBOW.forEach((col, i) => {
      const ang = (i - 2.5) * 0.15 * fan, len = 620;
      const ex = O[0] + Math.cos(ang) * len, ey = O[1] + Math.sin(ang) * len;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(...O); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
      // a little light character riding each colour
      const f = 0.35 + 0.5 * ((t * 0.25 + i * 0.07) % 1);
      if (fan > 0.2) ion(ctx, lerp(O[0], ex, f), lerp(O[1], ey, f), 24, { body: col, rim: C.white, glow: col, glowA: 0.3 * fan, t, look: 0.6 });
    });
    if (fan < 0.95) { ctx.save(); ctx.globalAlpha = 1 - fan; ctx.strokeStyle = C.white; ctx.lineWidth = 14; ctx.shadowColor = C.white; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(...O); ctx.lineTo(O[0] + 620, O[1]); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- set C: air close-up ----------
  const MOL = (() => { const r = mulberry(77); const a = []; for (let i = 0; i < 26; i++) a.push([80 + r() * 860, 420 + r() * 620, r() * 6]); a.push([520, 830, 1]); return a; })();
  const BPATH = [[-60, 830], [520, 830], [300, 520], [760, 450], [960, 980], [1200, 760]];
  function air(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760, 0, 760 - 960);
    const g = ctx.createRadialGradient(540, 720, 80, 540, 800, 1100); g.addColorStop(0, '#172C4C'); g.addColorStop(1, '#070C18');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 3000);
    MOL.forEach(([x, y, p], i) => {
      const a = seg(s.mol, (i % 9) / 12, (i % 9) / 12 + 0.3); if (a <= 0) return;
      ctx.globalAlpha = a; ion(ctx, x + Math.sin(t * 1.2 + p) * 8, y + Math.cos(t * 1.0 + p) * 8, i === MOL.length - 1 ? 22 : 16 + (i % 3) * 3, { body: C.slate2, rim: C.cyan, glowA: 0.12, t, look: Math.sin(t + p) }); ctx.globalAlpha = 1;
    });
    // red: straight through
    if (s.red > 0) {
      const y = 600, p = out(s.red), x = lerp(-60, 1140, p);
      ctx.save(); ctx.strokeStyle = RAINBOW[0]; ctx.lineWidth = 7; ctx.shadowColor = RAINBOW[0]; ctx.shadowBlur = 16; ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
      ion(ctx, Math.min(x, 1000), y, 26, { body: RAINBOW[0], rim: C.white, glow: RAINBOW[0], glowA: 0.35, t, look: 1 });
    }
    // blue: hits a molecule and bounces around
    if (s.blue > 0) {
      const f = s.blue, pts = BPATH;
      let tot = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); tot += l; }
      let d = f * tot; const drawn = [pts[0]];
      for (let i = 0; i < ls.length; i++) { if (d >= ls[i]) { drawn.push(pts[i + 1]); d -= ls[i]; } else { const q = d / ls[i]; drawn.push([lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]); break; } }
      ctx.save(); ctx.strokeStyle = BLUE; ctx.lineWidth = 7; ctx.shadowColor = BLUE; ctx.shadowBlur = 16; ctx.globalAlpha = 0.85; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(...drawn[0]); for (const p of drawn.slice(1)) ctx.lineTo(...p); ctx.stroke(); ctx.restore();
      const h = drawn[drawn.length - 1];
      ion(ctx, clamp(h[0], 60, 1000), h[1], 26, { body: '#4F8DF0', rim: C.white, glow: BLUE, glowA: 0.35, t, look: -0.5, mood: 'worry' });
      // hit flashes
      [1, 2, 3].forEach(i => { const at = ls.slice(0, i).reduce((a, b) => a + b, 0) / tot; const fl = f > at ? Math.max(0, 1 - (f - at) * 6) : 0; bloom(ctx, pts[i][0], pts[i][1], 120, C.white, 0.6 * fl); });
    }
    ctx.restore();
  }

  // ---------- set D: how much air the light crosses ----------
  function path(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    ctx.fillStyle = '#060A14'; ctx.fillRect(-600, -600, W + 1200, 3200);
    const r = mulberry(8); for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.25 + 0.3 * r(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(r() * W, 300 + r() * 600, 1.4, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const cx = 540, cy = 2300, R = 1300, A = 1470, top = cy - R;
    // atmosphere shell
    const ag = ctx.createRadialGradient(cx, cy, R, cx, cy, A); ag.addColorStop(0, 'rgba(79,141,240,0.55)'); ag.addColorStop(1, 'rgba(79,141,240,0)');
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(cx, cy, A, 0, 7); ctx.fill();
    const eg = ctx.createLinearGradient(0, top, 0, top + 500); eg.addColorStop(0, '#1F4A6E'); eg.addColorStop(1, '#0C1A2A');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.fillStyle = hexA(C.teal, 0.5); ctx.beginPath(); ctx.ellipse(cx - 300, top + 120, 180, 50, 0.1, 0, 7); ctx.fill();
    // observer
    figure(ctx, cx, top + 6, { s: 0.45, body: C.coral, rim: C.amber, rimSide: -1, t, look: -0.6, mood: 'flat' });
    // noon ray: short trip
    if (s.noon > 0) {
      const p = out(s.noon), y0 = top - (A - R) - 140;
      bloom(ctx, cx, y0 - 40, 120, C.white, 0.6 * s.noon); ctx.globalAlpha = s.noon; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(cx, y0 - 40, 30, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.globalAlpha = s.noon; ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.shadowColor = C.white; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(cx + 40, y0); ctx.lineTo(cx + 40, lerp(y0, top - 60, p)); ctx.stroke(); ctx.restore();
      // bracket: air crossed
      ctx.save(); ctx.globalAlpha = s.noon * s.lens; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 90, top - (A - R)); ctx.lineTo(cx + 90, top - 10); ctx.stroke(); ctx.restore();
    }
    // sunset ray: grazing, long trip
    if (s.low > 0) {
      const p = out(s.low), half = Math.sqrt(A * A - R * R), x0 = cx - half - 60, y = top - 50;
      bloom(ctx, x0 - 20, y, 160, '#FF9A4A', 0.7 * s.low); ctx.globalAlpha = s.low; ctx.fillStyle = '#FF9A4A'; ctx.beginPath(); ctx.arc(x0 - 20, y, 36, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.globalAlpha = s.low; ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 8; ctx.shadowColor = '#FF9A4A'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(x0 + 20, y); ctx.lineTo(lerp(x0 + 20, cx - 40, p), y); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = s.low * s.lens; ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - half, y + 40); ctx.lineTo(cx - 40, y + 40); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aSplit = seg(t, L(1) - 0.45, L(1) + 0.1) * (t < L(2) + 0.1 ? 1 : 0);
    const aAir = seg(t, L(2) - 0.45, L(2) + 0.1) * (1 - seg(t, L(3) - 0.45, L(3) + 0.1));
    const aPath = seg(t, L(4) - 0.45, L(4) + 0.1) * (1 - seg(t, L(5) - 0.45, L(5) + 0.1));
    const sunset = ease(seg(t, L(5) - 0.4, E('scattered')));
    const hillS = {
      z: t < L(4) ? lerp(1.0, 1.08, ease(seg(t, 0, L(4)))) : lerp(1.02, 1.12, ease(seg(t, L(5), TL.duration))), px: Math.sin(t * 0.3) * 10,
      sunset, blue: seg(t, E('blue') - 0.2, E('blue') + 0.4), beam: seg(t, E('white') - 0.1, E('white') + 0.4) * (1 - seg(t, L(1) - 0.5, L(1))),
      zig: seg(t, E('bounces') - 0.3, E('direction') + 0.5) * (1 - seg(t, L(4) - 0.4, L(4))), eye: seg(t, E('eyes') - 0.2, E('eyes') + 0.3) * (1 - seg(t, L(4) - 0.4, L(4))),
      ray: seg(t, L(5) - 0.2, L(5) + 0.8), peel: seg(t, E('scattered') - 0.3, E('scattered') + 0.8),
      mood: t < E('blue') - 0.1 ? 'flat' : (t < L(5) ? 'o' : 'smile'), point: t > E('blue') - 0.1 && t < L(1)
    };
    if (aSplit < 1 && aAir < 1 && aPath < 1) hill(ctx, t, hillS);
    layer(ctx, aSplit, c => split(c, t, { z: lerp(1.0, 1.06, ease(seg(t, L(1), L(2)))), fan: ease(seg(t, E('every') - 0.3, E('every') + 0.4)) * (1 - 0.25 * Math.sin(Math.PI * seg(t, E('mixed') - 0.1, E('mixed') + 0.7))) }));
    layer(ctx, aAir, c => air(c, t, { z: lerp(1.0, 1.06, ease(seg(t, L(2), L(3)))), mol: seg(t, E('molecules') - 0.4, E('molecules') + 0.6),
      blue: clamp(seg(t, E('blue2') - 0.3, E('blue2') + 2.4)), red: seg(t, E('red') - 0.4, E('red') + 1.0) }));
    layer(ctx, aPath, c => path(c, t, { z: lerp(1.3, 1.38, ease(seg(t, L(4), L(5)))), noon: seg(t, L(4) - 0.2, L(4) + 0.6), low: seg(t, E('sunset') - 0.1, E('more') + 0.3), lens: seg(t, E('more') - 0.2, E('more') + 0.3) }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 760, 620, 'WHITE', C.white, off(1, on('white')), 46);
    badge(ctx, 300, 470, 'BLUE?', C.cyan, off(1, on('blue')), 50);
    badge(ctx, 540, 1060, 'EVERY COLOUR', C.amber, off(2, on('every')), 46);
    badge(ctx, 540, 1060, 'TINY MOLECULES', C.cyan, off(3, on('molecules')) * (1 - seg(t, E('blue2') - 0.4, E('blue2') - 0.2)), 42);
    badge(ctx, 320, 1060, 'BLUE SCATTERS', C.cyan, off(3, on('blue2')), 40);
    badge(ctx, 780, 1060, 'RED PASSES', C.coral, off(3, on('red')), 40);
    badge(ctx, 540, 1060, 'FROM EVERY DIRECTION', C.cyan, off(4, on('direction', 0.3)), 38);
    badge(ctx, 760, 470, 'NOON', C.white, off(5, seg(t, L(4) - 0.1, L(4) + 0.3)), 42);
    badge(ctx, 300, 760, 'SUNSET', C.amber, off(5, on('sunset')), 42);
    badge(ctx, 540, 1060, 'MUCH MORE AIR', C.coral, off(5, on('more')), 44);
    badge(ctx, 720, 560, 'BLUE SCATTERED AWAY', C.cyan, on('scattered') * (1 - seg(t, E('reds') - 0.3, E('reds') - 0.1)), 36);
    badge(ctx, 700, 560, 'REDS + ORANGES', C.coral, on('reds'), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
