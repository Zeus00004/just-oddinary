// Scene module: "Imagine 16 sunrises a day" — sets: station window (Earth's limb, sunrise after sunrise, counter to 16) →
// orbit diagram (station 400 km up, 28,000 km/h, 90-minute lap; day side / night side) → module interior (floating, "always falling",
// water ball, sleeping bag on the wall, clock + window shade) → window again (asleep while five dawns sweep past).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['16 sunrises a day', 'The space station', 'Very, very fast', 'A lap in 90 minutes', 'Day, night, repeat', 'Always falling', 'Water floats', 'Bedtime', 'Earth time', 'Sleeping through dawn'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const SUN = '#FFD9A0';
  const SPST = (() => { const r = mulberry(13); return Array.from({ length: 160 }, () => [r() * W, r() * H, 0.6 + r() * 1.8, r() * 6]); })();
  const CLOUDS = (() => { const r = mulberry(21); return Array.from({ length: 26 }, () => [r() * 2400, r(), 60 + r() * 160, 14 + r() * 20]); })();
  const CITIES = (() => { const r = mulberry(33); return Array.from({ length: 70 }, () => [r() * 2400, r(), 2 + r() * 3]); })();

  function stars(ctx, t, a = 1) { for (const [x, y, r, p] of SPST) { ctx.globalAlpha = a * (0.3 + 0.4 * Math.sin(t + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  // Earth seen from orbit through a round window; day 0..1, sunrise flash 0..1
  function windowView(ctx, t, s) {
    const wx = 540, wy = 740, WR = 380;
    // module wall around the window
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A2638'); g.addColorStop(1, '#0C1420');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.strokeStyle = hexA('#33465F', 0.6); ctx.lineWidth = 3; for (let y = 120; y < 1700; y += 160) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(W + 600, y); ctx.stroke(); }
    for (let x = 60; x < W; x += 240) for (let y = 160; y < 1700; y += 160) { ctx.fillStyle = '#4A5A70'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, WR, 0, 7); ctx.clip();
    ctx.fillStyle = '#02050B'; ctx.fillRect(wx - WR, wy - WR, WR * 2, WR * 2);
    stars(ctx, t, 1 - 0.8 * s.day);
    // earth limb
    const ex = wx, ey = wy + 1880, ER = 1700, scroll = t * s.speed;
    const eg = ctx.createRadialGradient(ex, ey - ER, 50, ex, ey, ER);
    eg.addColorStop(0, mix('#0A1428', '#3A8AD8', s.day)); eg.addColorStop(0.5, mix('#081020', '#1E5A9A', s.day)); eg.addColorStop(1, mix('#050A14', '#0E2E58', s.day));
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, ER, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, ER, 0, 7); ctx.clip();
    for (const [x0, v, w, h] of CLOUDS) { const x = ((x0 - scroll * 300) % 2400 + 2400) % 2400 - 700, y = wy + 160 + v * 260; ctx.globalAlpha = 0.55 * s.day; ctx.fillStyle = '#EEF6FF'; ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, 7); ctx.fill(); }
    for (const [x0, v, r] of CITIES) { const x = ((x0 - scroll * 300) % 2400 + 2400) % 2400 - 700, y = wy + 150 + v * 280; ctx.globalAlpha = (1 - s.day) * 0.9; bloom(ctx, x, y, r * 5, C.amber, 0.5); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.restore();
    // atmosphere glow on the limb
    ctx.save(); ctx.strokeStyle = mix('#2A5A9A', '#7FD8FF', s.day); ctx.lineWidth = 16; ctx.shadowColor = '#7FD8FF'; ctx.shadowBlur = 30; ctx.globalAlpha = 0.5 + 0.5 * s.day; ctx.beginPath(); ctx.arc(ex, ey, ER + 6, 0, 7); ctx.stroke(); ctx.restore();
    // sunrise burst on the limb
    if (s.flash > 0) {
      const sx = wx - 150, sy = ey - Math.sqrt(ER * ER - (sx - ex) * (sx - ex)) - 10;
      ctx.save(); ctx.strokeStyle = '#FF9A4A'; ctx.lineWidth = 22; ctx.globalAlpha = s.flash * 0.8; ctx.shadowColor = '#FF9A4A'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(ex, ey, ER + 14, -Math.PI / 2 - 0.25, -Math.PI / 2 + 0.05); ctx.stroke(); ctx.restore();
      bloom(ctx, sx, sy, 520, SUN, 0.85 * s.flash); bloom(ctx, sx, sy, 160, '#FFFFFF', s.flash);
      ctx.save(); ctx.globalAlpha = 0.5 * s.flash; ctx.strokeStyle = '#FFF3D6'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * 420, sy + Math.sin(a) * 420); ctx.stroke(); } ctx.restore();
    }
    // shade over the window
    if (s.shade > 0) { ctx.fillStyle = '#26354A'; ctx.fillRect(wx - WR, wy - WR, WR * 2, WR * 2 * s.shade); ctx.strokeStyle = '#1A2638'; ctx.lineWidth = 4; for (let y = wy - WR + 40; y < wy - WR + WR * 2 * s.shade; y += 40) { ctx.beginPath(); ctx.moveTo(wx - WR, y); ctx.lineTo(wx + WR, y); ctx.stroke(); } }
    ctx.restore();
    // window frame
    ctx.save(); ctx.lineWidth = 46; ctx.strokeStyle = '#2E3E56'; ctx.beginPath(); ctx.arc(wx, wy, WR + 20, 0, 7); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(wx, wy, WR + 44, 0, 7); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; ctx.fillStyle = '#5A6A80'; ctx.beginPath(); ctx.arc(wx + Math.cos(a) * (WR + 20), wy + Math.sin(a) * (WR + 20), 8, 0, 7); ctx.fill(); }
    // light spilling into the module
    if (s.day > 0.2 || s.flash > 0) bloom(ctx, wx, wy, 900, SUN, 0.12 * Math.max(s.day, s.flash));
  }

  function sleeper(ctx, x, y, t, a, rot = 0) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + Math.sin(t * 1.2) * 6); ctx.rotate(rot);
    rr(ctx, -70, -60, 140, 330, 60); ctx.fillStyle = C.teal; ctx.fill();
    ctx.save(); rr(ctx, -70, -60, 140, 330, 60); ctx.clip(); rr(ctx, -63, -57, 140, 330, 60); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#1A2638'; for (const yy of [60, 180]) ctx.fillRect(-80, yy, 160, 14);
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, -90, 50, 0, 7); ctx.fill();
    ctx.strokeStyle = C.white; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 16, -96, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-8, -70); ctx.lineTo(8, -70); ctx.stroke();
    ctx.restore();
    // floating Zs
    ctx.save(); ctx.font = `700 40px ${FONT}`; ctx.fillStyle = C.white;
    for (let k = 0; k < 3; k++) { const ph = (t * 0.4 + k / 3) % 1; ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.8; ctx.fillText('z', x + 60 + ph * 60, y - 150 - ph * 140); }
    ctx.restore();
  }

  // ---------- set B: orbit diagram ----------
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820, 0, 0);
    ctx.fillStyle = '#03070F'; ctx.fillRect(-600, -600, W + 1200, H + 1200); stars(ctx, t, 0.8);
    const ex = 540, ey = 820, ER = 230, OR = 320;
    // sunlight from the left
    bloom(ctx, -200, 820, 900, SUN, 0.25);
    const eg = ctx.createLinearGradient(ex - ER, 0, ex + ER, 0); eg.addColorStop(0, '#3A8AD8'); eg.addColorStop(0.48, '#1E5A9A'); eg.addColorStop(0.52, '#081428'); eg.addColorStop(1, '#050A14');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, ER, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, ER, 0, 7); ctx.clip(); ctx.fillStyle = '#2F7A5A';
    ctx.beginPath(); ctx.ellipse(ex - 90, ey - 60, 80, 55, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ex + 60, ey + 80, 70, 45, -0.3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(3,7,15,0.55)'; ctx.fillRect(ex, ey - ER, ER, ER * 2);
    ctx.fillStyle = C.amber; for (const [dx, dy] of [[40, 70], [80, 100], [60, 50], [110, 70]]) { ctx.beginPath(); ctx.arc(ex + dx, ey + dy, 3, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = hexA('#7FD8FF', 0.6); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ex, ey, ER + 4, 0, 7); ctx.stroke();
    // orbit path: day arc + night arc highlighted on line 4
    ctx.save(); ctx.setLineDash([14, 14]); ctx.lineWidth = 4; ctx.strokeStyle = hexA(C.white, 0.35); ctx.beginPath(); ctx.arc(ex, ey, OR, 0, 7); ctx.stroke(); ctx.restore();
    if (s.dn > 0) {
      ctx.save(); ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.globalAlpha = s.dn; ctx.strokeStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(ex, ey, OR, Math.PI / 2 + 0.05, Math.PI * 1.5 - 0.05); ctx.stroke();
      ctx.globalAlpha = s.dn2; ctx.strokeStyle = '#6A7AE0'; ctx.shadowColor = '#6A7AE0'; ctx.beginPath(); ctx.arc(ex, ey, OR, -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05); ctx.stroke();
      ctx.restore();
    }
    // lap sweep (90 minutes)
    if (s.lap > 0) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 10; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(ex, ey, OR + 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.lap); ctx.stroke(); ctx.restore(); }
    // altitude marker
    if (s.alt > 0) { ctx.save(); ctx.globalAlpha = s.alt; arrow(ctx, ex, ey - ER - 6, ex, ey - OR + 14, s.alt, C.amber); ctx.restore(); }
    // station
    const a = s.ang, sx = ex + Math.cos(a) * OR, sy = ey + Math.sin(a) * OR;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(a + Math.PI / 2);
    bloom(ctx, 0, 0, 120, C.cyan, 0.45);
    ctx.fillStyle = '#9AA8BC'; ctx.fillRect(-60, -4, 120, 8); ctx.fillStyle = '#24406A'; for (const k of [-1, 1]) { ctx.fillRect(k * 44 - 14, -34, 28, 26); ctx.fillRect(k * 44 - 14, 8, 28, 26); }
    ctx.fillStyle = '#DDE4EE'; rr(ctx, -16, -12, 32, 24, 6); ctx.fill(); ctx.restore();
    // speed streaks
    if (s.fast > 0) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineCap = 'round'; for (let k = 1; k < 6; k++) { ctx.globalAlpha = s.fast * (1 - k / 6); ctx.lineWidth = 8 - k; ctx.beginPath(); ctx.arc(ex, ey, OR, a - 0.07 * k - 0.04, a - 0.07 * (k - 1) - 0.04); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
  }

  // ---------- set C: module interior ----------
  function module(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    const g = ctx.createLinearGradient(0, 200, 0, 1500); g.addColorStop(0, '#1C2A40'); g.addColorStop(0.5, '#24344C'); g.addColorStop(1, '#141E2E');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // perspective tunnel: back hatch and wall panels
    const bx = 540, by = 780;
    ctx.strokeStyle = hexA('#4A5A70', 0.7); ctx.lineWidth = 3;
    for (const [x, y] of [[-600, -200], [1680, -200], [-600, 1900], [1680, 1900]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(bx + (x - bx) * 0.22, by + (y - by) * 0.22); ctx.stroke(); }
    for (let k = 1; k < 5; k++) { const f = 1 - k * 0.17; ctx.strokeStyle = hexA('#4A5A70', 0.25 + k * 0.08); ctx.strokeRect(bx - 1150 * f, by - 980 * f, 2300 * f, 1960 * f); }
    ctx.fillStyle = '#0E1622'; rr(ctx, bx - 110, by - 110, 220, 220, 40); ctx.fill(); ctx.strokeStyle = '#4A5A70'; ctx.lineWidth = 10; ctx.stroke();
    bloom(ctx, bx, by, 160, C.cyan, 0.15);
    // stowage bags + panels with tiny lights
    const r = mulberry(4);
    for (let k = 0; k < 10; k++) { const x = r() < 0.5 ? 40 + r() * 140 : 880 + r() * 140, y = 360 + r() * 900; rr(ctx, x - 40, y - 30, 80, 60, 10); ctx.fillStyle = k % 3 ? '#3A4A60' : '#5A5040'; ctx.fill(); ctx.fillStyle = [C.cyan, C.amber, '#5FE0A8'][k % 3]; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + k); ctx.beginPath(); ctx.arc(x + 26, y - 16, 4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    // handrail
    ctx.strokeStyle = C.mustard; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(140, 1120); ctx.lineTo(940, 1120); ctx.stroke();
    // a small window on the right wall (for the shade beat)
    const wx = 860, wy = 520;
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, 90, 0, 7); ctx.clip(); ctx.fillStyle = mix('#02050B', '#3A8AD8', s.wday); ctx.fillRect(wx - 90, wy - 90, 180, 180);
    if (s.shade > 0) { ctx.fillStyle = '#26354A'; ctx.fillRect(wx - 90, wy - 90, 180, 180 * s.shade); }
    ctx.restore(); ctx.lineWidth = 16; ctx.strokeStyle = '#2E3E56'; ctx.beginPath(); ctx.arc(wx, wy, 96, 0, 7); ctx.stroke();
    if (s.wday > 0 && s.shade < 1) bloom(ctx, wx, wy, 260, SUN, 0.35 * s.wday * (1 - s.shade));
    // wall clock
    if (s.clock > 0) { ctx.save(); ctx.globalAlpha = s.clock; const cx = 200, cy = 480; ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(cx, cy, 78, 0, 7); ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
      ctx.strokeStyle = C.white; ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(-Math.PI / 2 + 0.5 + t * 0.05) * 40, cy + Math.sin(-Math.PI / 2 + 0.5 + t * 0.05) * 40); ctx.stroke();
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(t * 0.6) * 60, cy + Math.sin(t * 0.6) * 60); ctx.stroke();
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 64, cy + Math.sin(a) * 64, 3, 0, 7); ctx.fill(); } ctx.restore(); }
    // sleeping bag strapped to the wall (left)
    if (s.bagA > 0) { ctx.save(); ctx.globalAlpha = s.bagA; ctx.fillStyle = '#2E3E56'; rr(ctx, 120, 600, 200, 480, 30); ctx.fill(); ctx.restore(); sleeper(ctx, 220, 760, t, s.sleep, 0); if (s.bagA > 0 && s.sleep <= 0) { ctx.save(); ctx.globalAlpha = s.bagA; rr(ctx, 150, 700, 140, 330, 60); ctx.fillStyle = C.teal; ctx.fill(); ctx.fillStyle = '#1A2638'; ctx.fillRect(140, 820, 160, 14); ctx.fillRect(140, 940, 160, 14); ctx.restore(); } }
    // water ball
    if (s.water > 0) {
      const x = 700 + Math.sin(t * 0.7) * 20, y = 720 + Math.cos(t * 0.9) * 14, R = 52 * out(s.water);
      bloom(ctx, x, y, R * 3, C.cyan, 0.35 * s.water);
      ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = hexA('#7FD8FF', 0.55); ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2, rr2 = R * (1 + 0.09 * Math.sin(a * 3 + t * 5) + 0.05 * Math.sin(a * 5 - t * 7)); const px = x + Math.cos(a) * rr2, py = y + Math.sin(a) * rr2; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = hexA('#DDF6FF', 0.8); ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = hexA('#FFFFFF', 0.8); ctx.beginPath(); ctx.ellipse(x - R * 0.35, y - R * 0.35, R * 0.18, R * 0.1, -0.6, 0, 7); ctx.fill(); ctx.restore();
      // drink pouch
      ctx.save(); ctx.translate(620, 840); ctx.rotate(-0.4); rr(ctx, -26, -40, 52, 80, 10); ctx.fillStyle = '#9AA8BC'; ctx.globalAlpha = s.water; ctx.fill(); ctx.restore();
    }
    // the floating astronaut
    if (s.man > 0) {
      ctx.save(); ctx.globalAlpha = s.man; const fx = s.manX, fy = 1080 + Math.sin(t * 1.1) * 18; ctx.translate(fx, fy - 170); ctx.rotate(Math.sin(t * 0.6) * 0.08 + (s.tilt || 0)); ctx.translate(-fx, -(fy - 170));
      figure(ctx, fx, fy, { s: 0.9, body: C.coral, rim: C.cyan, rimSide: 1, t, look: s.look, mood: s.mood, step: 0.9, armL: [200, 170], armR: [-20, -30] });
      ctx.restore();
    }
    // falling-around arrows
    if (s.fall > 0) {
      const cx = s.manX, cy = 780;
      arrow(ctx, cx + 110, cy - 120, cx + 110, cy + 60, s.fall, C.amber);
      arrow(ctx, cx - 160, cy - 230, cx + 60, cy - 230, seg(s.fall, 0.3, 1), C.cyan);
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aOrb = seg(t, L(1) - 0.45, L(1) + 0.1) * (1 - seg(t, L(5) - 0.45, L(5) + 0.1));
    const aMod = seg(t, L(5) - 0.45, L(5) + 0.1) * (1 - seg(t, L(9) - 0.45, L(9) + 0.1));
    const late = t > L(9) - 0.45;
    // window state
    let day, flash;
    if (!late) {
      const u = seg(t, E('sun') - 0.1, E('sixteen') + 0.4), n = u * 15.99, ph = n % 1;
      flash = t < E('sun') - 0.1 ? 0 : (u >= 1 ? 0.3 : Math.max(0, 1 - ph * 2.2)); day = t < E('sun') - 0.1 ? 0.1 : (u >= 1 ? 0.75 : clamp(ph * 3) * 0.8);
    } else {
      const u = seg(t, E('sleep') - 0.6, E('miss') - 0.3), ph = (u * 5) % 1;
      flash = u > 0 && u < 1 ? Math.max(0, 1 - ph * 3) : 0; day = u > 0 && u < 1 ? (ph < 0.5 ? clamp(ph * 6) : clamp((1 - ph) * 6)) * 0.8 : 0.1;
    }
    if (aOrb < 1 && aMod < 1) {
      ctx.save(); camera(ctx, late ? lerp(1.02, 1.08, ease(seg(t, L(9), TL.duration))) : lerp(1.0, 1.08, ease(seg(t, 0, L(1)))), 540, 900, 0, 0);
      windowView(ctx, t, { day, flash, speed: 0.15, shade: 0 });
      if (!late) figure(ctx, 230, 1240 + Math.sin(t * 1.1) * 12, { s: 1.0, body: C.coral, rim: SUN, rimSide: 1, t, look: 0.7, mood: t > E('sixteen') ? 'o' : 'smile', step: 0.7, armL: [150, 120], armR: [-10, -40] });
      else sleeper(ctx, 200, 880, t, 1, -0.1);
      ctx.restore();
    }
    layer(ctx, aOrb, c => {
      const lapU = seg(t, E('circles') - 0.2, E('ninety') + 0.6);
      const ang = -Math.PI / 2 + (t - L(1)) * 0.35 + (t > E('races') ? (t - E('races')) * 0.9 : 0);
      orbit(c, t, { z: lerp(1.0, 1.08, ease(seg(t, L(1), L(5)))), ang, alt: seg(t, E('four') - 0.3, E('four') + 0.3) * (1 - seg(t, L(2) - 0.3, L(2))), fast: seg(t, E('races') - 0.2, E('races') + 0.4), lap: lapU * (1 - seg(t, L(4) - 0.3, L(4))), dn: seg(t, E('daylight') - 0.3, E('daylight') + 0.2), dn2: seg(t, E('night') - 0.3, E('night') + 0.2) });
    });
    layer(ctx, aMod, c => module(c, t, {
      z: lerp(1.0, 1.08, ease(seg(t, L(5), L(9)))),
      man: 1 - seg(t, E('bedtime') - 0.3, E('bedtime') + 0.3), manX: 340, look: t > L(6) ? 0.8 : 0.2, mood: t > E('ball') ? 'o' : 'smile', tilt: 0,
      fall: seg(t, E('falling') - 0.3, E('falling') + 0.4) * (1 - seg(t, L(6) - 0.3, L(6))),
      water: seg(t, E('water') - 0.2, E('ball') + 0.2) * (1 - seg(t, L(7) - 0.3, L(7) + 0.2)),
      bagA: seg(t, E('bedtime') - 0.3, E('bedtime') + 0.2), sleep: seg(t, E('bag') - 0.3, E('bag') + 0.3),
      clock: seg(t, E('clock') - 0.3, E('clock') + 0.2), wday: 0.9, shade: ease(seg(t, E('windows') - 0.2, E('windows') + 0.8))
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const cnt = Math.min(16, 1 + Math.floor(seg(t, E('sun') - 0.1, E('sixteen') + 0.4) * 15.99));
    badge(ctx, 540, 470, 'SUNRISE #' + cnt, C.amber, off(1, seg(t, E('sun') - 0.2, E('sun') + 0.1)) * (1 - seg(t, E('sixteen') + 0.6, E('sixteen') + 0.8)), 50);
    badge(ctx, 540, 470, '16 A DAY', C.amber, off(1, seg(t, E('sixteen') + 0.6, E('sixteen') + 0.9)), 56);
    badge(ctx, 540, 1460, 'SPACE STATION', C.cyan, off(2, on('station')), 46);
    badge(ctx, 540, 470, '400 KM UP', C.amber, off(2, on('four')), 50);
    badge(ctx, 540, 470, '28,000 KM/H', C.cyan, off(3, on('twenty', 0.25)), 54);
    badge(ctx, 540, 470, '90 MINUTES', C.cyan, off(4, on('ninety', 0.25)), 52);
    badge(ctx, 300, 1460, '45 MIN DAY', C.amber, off(5, on('daylight')), 42);
    badge(ctx, 780, 1460, '45 MIN NIGHT', '#8C9AF0', off(5, on('night')), 42);
    badge(ctx, 540, 470, 'FLOATING', C.cyan, off(6, on('float')) * (1 - seg(t, E('gravity') - 0.4, E('gravity') - 0.2)), 50);
    badge(ctx, 540, 470, 'GRAVITY: STILL THERE', C.amber, off(6, on('gravity')) * (1 - seg(t, E('falling') - 0.4, E('falling') - 0.2)), 40);
    badge(ctx, 540, 470, 'ALWAYS FALLING', C.amber, off(6, on('falling', 0.25)), 48);
    badge(ctx, 540, 1460, 'A FLOATING BALL', C.cyan, off(7, on('ball')), 44);
    badge(ctx, 540, 1460, 'STRAPPED TO THE WALL', C.teal, off(8, on('wall')), 40);
    badge(ctx, 540, 1460, 'NORMAL CLOCK', C.cyan, off(9, on('clock')) * (1 - seg(t, E('windows') - 0.4, E('windows') - 0.2)), 44);
    badge(ctx, 540, 1460, 'WINDOWS COVERED', C.amber, off(9, on('windows')), 42);
    const c5 = Math.min(5, 1 + Math.floor(seg(t, E('sleep') - 0.6, E('miss') - 0.3) * 4.99));
    badge(ctx, 540, 470, 'SUNRISE ' + c5 + ' OF 5', C.amber, on('five', 0.25) * (1 - seg(t, E('miss') - 0.2, E('miss'))), 46);
    badge(ctx, 540, 470, 'MISSED THEM ALL', C.coral, on('miss'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
