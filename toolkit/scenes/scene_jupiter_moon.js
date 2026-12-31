// Scene module: "Imagine Jupiter where the Moon is" — sets: night meadow, the stickman looks up; the small Moon slides away and
// a giant striped Jupiter rises; a 1x vs 40x size bar → his outstretched fist can't cover it → close-up: storm stripes and a red
// storm with a tiny Earth beside it for scale → Jupiter with its four bright moons hopping around it → the night brightens
// like a cloudy day, he sits reading a book under it, a brightness meter climbs → a coast where the sea heaves up in a huge
// tide → top view: Earth circling Jupiter as one of its moons.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Tonight\'s sky', 'Forty times wider', 'Bigger than a fist', 'Storms and stripes', 'Its own moons', 'A glowing night',
    'Bright enough to read', 'The catch'];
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
  const JUP = '#E2BE92';
  function jupiter(ctx, x, y, r, t, o = {}) {
    bloom(ctx, x, y, r * 1.6, '#F2D2A0', 0.28 * (o.glow ?? 1));
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = JUP; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const bands = [[-0.85, 0.12, '#B88A62'], [-0.6, 0.1, '#EBD6B6'], [-0.42, 0.13, '#A8724C'], [-0.2, 0.12, '#F0DDBF'], [0.0, 0.1, '#C99A6E'],
      [0.18, 0.14, '#9E6A46'], [0.38, 0.1, '#EBD3AF'], [0.55, 0.12, '#B4835A'], [0.75, 0.1, '#E4C8A0']];
    for (const [b, h, col] of bands) {
      ctx.fillStyle = col; ctx.beginPath();
      const y0 = y + b * r, N = 40;
      for (let i = 0; i <= N; i++) { const xx = x - r + 2 * r * i / N; ctx.lineTo(xx, y0 + Math.sin(i * 0.7 + t * 0.6 + b * 9) * r * 0.012); }
      for (let i = N; i >= 0; i--) { const xx = x - r + 2 * r * i / N; ctx.lineTo(xx, y0 + h * r + Math.sin(i * 0.9 + t * 0.5 + b * 7) * r * 0.014); }
      ctx.fill();
    }
    // great red spot
    const sx = x + r * 0.32, sy = y + r * 0.27;
    ctx.fillStyle = '#C45A3C'; ctx.beginPath(); ctx.ellipse(sx, sy, r * 0.17, r * 0.085, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#E9C49A'; ctx.lineWidth = r * 0.015; ctx.beginPath(); ctx.ellipse(sx, sy, r * 0.19, r * 0.1, 0, 0, 7); ctx.stroke();
    if (o.spotGlow > 0) { ctx.save(); ctx.globalAlpha = o.spotGlow; ctx.strokeStyle = C.amber; ctx.lineWidth = r * 0.02; ctx.shadowColor = C.amber; ctx.shadowBlur = 24; ctx.beginPath(); ctx.ellipse(sx, sy, r * 0.23, r * 0.13, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    // limb shading
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.75, 'rgba(10,14,24,0.15)'); g.addColorStop(1, 'rgba(10,14,24,0.7)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
    return [sx, sy];
  }
  function moon(ctx, x, y, r) { bloom(ctx, x, y, r * 4, '#FFE7B8', 0.35); ctx.fillStyle = '#F4EBD8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  function stars(ctx, a, seed = 3) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < 90; i++) { ctx.globalAlpha = a * (0.2 + r() * 0.6); ctx.beginPath(); ctx.arc(r() * W, r() * 1000, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  // ---------- meadow ----------
  function meadow(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const day = s.day || 0;
    const sky = ctx.createLinearGradient(0, -200, 0, 1100); sky.addColorStop(0, mix('#0A1424', '#3A4E6E', day)); sky.addColorStop(1, mix('#1A2D47', '#7A8CA8', day)); ctx.fillStyle = sky; ctx.fillRect(-700, -700, W + 1400, 1800);
    stars(ctx, 1 - day);
    // moon slides out, jupiter rises
    if (s.moon > 0) { ctx.save(); ctx.globalAlpha = s.moon; moon(ctx, lerp(560, 1250, 1 - s.moon), 560 + (1 - s.moon) * 80, 9.5); ctx.restore(); }
    if (s.jr > 0) {
      const jy = lerp(1400, 690, out(s.jr));
      jupiter(ctx, 560, jy, 380, t, { glow: 1 + day });
      // moons hopping
      if (s.moons > 0) {
        const ph = s.hop;
        [[0.0, 1.1], [0.9, 1.28], [2.1, 1.48], [3.4, 1.75]].forEach(([p0, rad], i) => {
          const an = p0 + ph * (4 - i) * 1.3;
          const mx = 560 + Math.cos(an) * 380 * rad, my = jy + Math.sin(an) * 380 * rad * 0.12;
          if (Math.sin(an) < 0 && Math.abs(Math.cos(an)) < 1 / rad) return; // behind the planet
          ctx.save(); ctx.globalAlpha = s.moons; bloom(ctx, mx, my, 40, C.white, 0.6); ctx.fillStyle = '#F4F0E6'; ctx.beginPath(); ctx.arc(mx, my, 8, 0, 7); ctx.fill(); ctx.restore();
        });
      }
    }
    // hills
    ctx.fillStyle = mix('#0F1C2C', '#36485E', day); ctx.beginPath(); ctx.moveTo(-700, 1060); for (let x = -700; x <= W + 700; x += 40) ctx.lineTo(x, 1010 + Math.sin(x * 0.006) * 40 + Math.sin(x * 0.017) * 14); ctx.lineTo(W + 700, 2200); ctx.lineTo(-700, 2200); ctx.fill();
    ctx.fillStyle = mix('#0B1522', '#2A3A4C', day); ctx.fillRect(-700, 1120, W + 1400, 1100);
    // grass tufts
    const r = mulberry(12); ctx.strokeStyle = mix('#1E3040', '#4A6070', day); ctx.lineWidth = 4;
    for (let i = 0; i < 60; i++) { const gx = r() * W, gy = 1130 + r() * 300; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 6, gy - 22); ctx.moveTo(gx, gy); ctx.lineTo(gx + 7, gy - 18); ctx.stroke(); }
    // figure
    if (s.reading > 0) {
      rr(ctx, 200, 1200, 220, 80, 36); ctx.fillStyle = mix('#1A2636', '#3A4A5E', day); ctx.fill();
      figure(ctx, 290, 1330, { s: 1.15, body: C.violet, rim: '#F2D2A0', rimSide: 1, t, pose: 'sit', face: 1, look: 0.4, mood: 'smile', armL: [30, -40], armR: [20, -50] });
      ctx.save(); ctx.translate(430, 1085); ctx.rotate(-0.25);
      ctx.fillStyle = '#EEF3FA'; rr(ctx, -70, -50, 70, 96, 6); ctx.fill(); rr(ctx, 2, -50, 70, 96, 6); ctx.fill();
      ctx.fillStyle = 'rgba(11,17,27,0.4)'; for (let k = 0; k < 6; k++) { ctx.fillRect(-60, -36 + k * 13, 52, 4); ctx.fillRect(12, -36 + k * 13, 52, 4); }
      ctx.restore(); bloom(ctx, 430, 1085, 140, '#F2D2A0', 0.35);
    } else {
      figure(ctx, 300, 1330, { s: 1.2, body: C.violet, rim: '#F2D2A0', rimSide: 1, t, look: 0.6, mood: s.mood || 'flat', armL: [115, 95], armR: s.fist > 0 ? [lerp(70, -40, out(s.fist)), lerp(85, -40, out(s.fist))] : [70, 85] });
    }
    ctx.restore();
    // POV fist silhouette (screen space)
    if (s.fist > 0) {
      const p = out(s.fist), fx = 560, fy = lerp(1500, 640, p);
      ctx.save(); ctx.globalAlpha = clamp(s.fist * 2); ctx.beginPath(); ctx.rect(0, 0, W, 1150); ctx.clip();
      ctx.fillStyle = '#05080E'; ctx.shadowColor = '#F2D2A0'; ctx.shadowBlur = 30;
      rr(ctx, fx - 190, fy - 140, 380, 280, 100); ctx.fill();
      rr(ctx, fx - 120, fy + 90, 220, 900, 80); ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = '#1A2638'; ctx.lineWidth = 6;
      for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(fx - 190 + k * 95, fy - 130); ctx.lineTo(fx - 190 + k * 95, fy - 40); ctx.stroke(); }
      ctx.restore();
    }
  }

  // ---------- size comparison overlay ----------
  function sizes(ctx, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const y = 690, x0 = 180, x1 = 940; // Jupiter's full width in the meadow is 760 px, the moon's is 19 px (40x)
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, out(a)), y); ctx.moveTo(x0, y - 20); ctx.lineTo(x0, y + 20); ctx.moveTo(x1, y - 20); ctx.lineTo(x1, y + 20); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = a; moon(ctx, 120, 400, 9.5); ctx.restore();
    txt(ctx, 'MOON', 145, 402, 32, '#F4EBD8', 'left', a);
  }

  // ---------- close-up of the red storm ----------
  function storm(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    ctx.fillStyle = '#060A12'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 1, 8);
    const [sx, sy] = jupiter(ctx, 300, 600, 1200, t, { spotGlow: s.spot });
    // the spot centre is at (300+448, 600+378) = (748, 978); earth beside it, same width as the spot
    if (s.earth > 0) {
      const er = 1200 * 0.17, ex = lerp(1400, sx, out(s.earth)), ey = sy - 1200 * 0.085 - 40 - er;
      ctx.save(); ctx.globalAlpha = clamp(s.earth * 2);
      bloom(ctx, ex, ey, er * 1.6, C.cyan, 0.4);
      const g = ctx.createRadialGradient(ex - er * 0.3, ey - er * 0.3, er * 0.1, ex, ey, er); g.addColorStop(0, '#5DA9E8'); g.addColorStop(1, '#173E6E');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 7); ctx.fill();
      ctx.fillStyle = '#3F8A5A'; ctx.beginPath(); ctx.ellipse(ex - er * 0.2, ey - er * 0.1, er * 0.35, er * 0.22, 0.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ex + er * 0.35, ey + er * 0.3, er * 0.2, er * 0.3, -0.4, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(ex + er * 0.1, ey - er * 0.55, er * 0.5, er * 0.08, 0.2, 0, 7); ctx.fill();
      ctx.restore();
      // width brackets
      ctx.save(); ctx.globalAlpha = s.bracket; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.setLineDash([20, 12]);
      for (const xx of [ex - er, ex + er]) { ctx.beginPath(); ctx.moveTo(xx, ey - er - 30); ctx.lineTo(xx, sy + 120); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- tides, then Earth orbiting Jupiter ----------
  function tides(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const sky = ctx.createLinearGradient(0, -200, 0, 1000); sky.addColorStop(0, '#2C3C58'); sky.addColorStop(1, '#5E6E88'); ctx.fillStyle = sky; ctx.fillRect(-700, -700, W + 1400, 1800);
    jupiter(ctx, 700, 540, 320, t, { glow: 1.6 });
    // lighthouse on cliff
    ctx.fillStyle = '#1B2636'; ctx.beginPath(); ctx.moveTo(-700, 980); ctx.lineTo(260, 980); ctx.lineTo(330, 1250); ctx.lineTo(-700, 1250); ctx.fill();
    rr(ctx, 120, 760, 60, 220, 8); ctx.fillStyle = '#C9D3E0'; ctx.fill(); ctx.fillStyle = '#E8603C'; ctx.fillRect(120, 820, 60, 30); ctx.fillRect(120, 900, 60, 30);
    bloom(ctx, 150, 760, 160, C.amber, 0.6);
    // sea level rising
    const lvl = lerp(1180, 870, ease(s.rise));
    ctx.fillStyle = '#1C3A5C'; ctx.beginPath(); ctx.moveTo(-700, lvl);
    for (let x = -700; x <= W + 700; x += 20) ctx.lineTo(x, lvl + Math.sin(x * 0.012 + t * 2.4) * (14 + 36 * s.rise) + Math.sin(x * 0.03 - t * 3) * 8);
    ctx.lineTo(W + 700, 2200); ctx.lineTo(-700, 2200); ctx.fill();
    ctx.strokeStyle = hexA('#DDEBFA', 0.5); ctx.lineWidth = 5; ctx.beginPath();
    for (let x = -700; x <= W + 700; x += 20) { const yy = lvl + Math.sin(x * 0.012 + t * 2.4) * (14 + 36 * s.rise) + Math.sin(x * 0.03 - t * 3) * 8; x === -700 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
    figure(ctx, 60, 985, { s: 0.7, body: C.violet, rim: '#F2D2A0', rimSide: 1, t, look: 0.9, mood: s.rise > 0.4 ? 'worry' : 'o', armL: [200, 220], armR: [-30, -60] });
    ctx.restore();
  }
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#060A12'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 1, 21);
    jupiter(ctx, 540, 780, 190, t);
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 4; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.ellipse(540, 780, 360, 360, 0, 0, 7); ctx.stroke(); ctx.restore();
    const an = -1.2 + t * 0.9, ex = 540 + Math.cos(an) * 360, ey = 780 + Math.sin(an) * 360;
    bloom(ctx, ex, ey, 80, C.cyan, 0.6); ctx.fillStyle = '#4A90D8'; ctx.beginPath(); ctx.arc(ex, ey, 26, 0, 7); ctx.fill();
    ctx.fillStyle = '#3F8A5A'; ctx.beginPath(); ctx.arc(ex - 6, ey - 4, 10, 0, 7); ctx.fill();
    txt(ctx, 'EARTH', ex, ey - 56, 32, C.cyan);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aS = seg(t, L(3) - 0.4, L(3) + 0.1), aM = seg(t, L(4) - 0.4, L(4) + 0.1), aT = seg(t, E('catch') - 0.4, E('catch') + 0.1), aO = seg(t, E('orbiting') - 0.5, E('orbiting'));
    const fist = seg(t, E('fist') - 0.3, E('fist') + 0.4) * (1 - seg(t, L(3) - 0.6, L(3) - 0.3));
    const day = seg(t, E('sunlight'), E('brighter') + 0.6);
    const mead = (z, extra) => c => meadow(c, t, Object.assign({ z, moon: 1 - seg(t, E('moon') - 0.2, E('moon') + 0.8), jr: seg(t, E('jupiter') - 0.4, E('moon') + 0.6), mood: t > E('jupiter') ? 'o' : 'flat' }, extra));
    if (aS < 1) { mead(lerp(1.0, 1.04, ease(seg(t, 0, L(3)))), { fist })(ctx); sizes(ctx, seg(t, E('forty') - 0.3, E('forty') + 0.4) * (1 - seg(t, L(2) - 0.4, L(2)))); }
    layerN(ctx, aS * (1 - aM), c => storm(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(3) - 0.4, L(3) + 1.5))), spot: seg(t, E('red') - 0.3, E('red')), earth: seg(t, E('earth') - 0.6, E('earth') + 0.2), bracket: seg(t, E('earth') + 0.1, E('earth') + 0.5) }), 0);
    layerN(ctx, aM * (1 - aT), c => mead(lerp(1.1, 1.0, out(seg(t, L(4) - 0.4, L(5)))), { moons: seg(t, E('moons') - 0.3, E('moons')), hop: seg(t, E('moons'), L(7)) * 3, day,
      reading: t > L(5) + 0.5 ? 1 : 0, mood: 'o' })(c), 1);
    layerN(ctx, aT * (1 - aO), c => tides(c, t, { z: lerp(1.06, 1.0, out(seg(t, E('catch') - 0.4, E('tides') + 1))), rise: seg(t, E('tides') - 0.3, E('tides') + 1.6) }), 2);
    layerN(ctx, aO, c => orbit(c, t, { z: lerp(1.15, 1.0, out(seg(t, E('orbiting') - 0.5, TL.duration))) }), 3);
    // brightness meter during the glowing night
    const mA = seg(t, E('thousands') - 0.3, E('thousands')) * (1 - seg(t, L(7) - 0.3, L(7)));
    if (mA > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); txt(ctx, 'NIGHT LIGHT', 540, 1100, 34, '#F2D2A0', 'left', mA); meter(ctx, 540, 1130, 380, 0.08 + 0.9 * day, '#F2D2A0', mA); ctx.restore(); }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'JUPITER', '#F2D2A0', off(1, on('jupiter')), 54);
    badge(ctx, 540, 1460, '40 X WIDER', C.cyan, off(2, on('forty')), 52);
    badge(ctx, 540, 1460, 'FIST: TOO SMALL', C.amber, off(3, on('cover')), 48);
    badge(ctx, 540, 1460, 'STORM STRIPES', '#F2D2A0', on('stripes') * till('red'), 48);
    badge(ctx, 540, 1460, 'RED STORM = EARTH', C.coral, off(4, on('earth')), 46);
    badge(ctx, 540, 1460, 'BRIGHT MOONS', C.white, off(5, on('moons')), 50);
    badge(ctx, 540, 1460, 'THOUSANDS X BRIGHTER', C.amber, off(6, on('thousands')), 42);
    badge(ctx, 540, 1460, 'READING LIGHT', C.amber, off(7, on('read')), 48);
    badge(ctx, 540, 1460, 'ENORMOUS TIDES', C.cyan, on('tides') * till('orbiting'), 46);
    badge(ctx, 540, 1460, 'EARTH ORBITS JUPITER', C.cyan, on('orbiting'), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
