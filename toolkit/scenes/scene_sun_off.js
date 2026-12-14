// Scene module: "Imagine the Sun switched off" — sets: city rooftop at sunset → light-travel diagram → black sky → orbit diagram → frost → frozen ocean cross-section → sunset again.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['The Sun goes out', 'Light is late', 'Then: black', 'No Moon either', 'Gravity is late too', 'Off into the dark', 'A frozen week', 'Ice on top', '8 minutes old'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const SUNC = '#FFB25C', GROUND = 1150;
  const STARS = (() => { const r = mulberry(51); return Array.from({ length: 160 }, () => [r() * W * 1.3 - W * 0.15, 150 + r() * 820, 0.7 + r() * 2, r() * 6]); })();
  const BLD = (() => { const r = mulberry(12); const a = []; let x = -260; while (x < 1400) { const w = 90 + r() * 120, h = 110 + r() * 250; a.push([x, w, h, r()]); x += w + 10 + r() * 30; } return a; })();

  // ---------- set A: rooftop ----------
  function roof(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const d = s.dark;
    const g = ctx.createLinearGradient(0, 100, 0, 1000);
    g.addColorStop(0, mix('#1A1838', '#03050A', d)); g.addColorStop(0.55, mix('#5A2848', '#060A14', d)); g.addColorStop(1, mix('#F08A3C', '#0A0F1C', d));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1700);
    for (const [x, y, r, p] of STARS) { const a = (0.15 + 0.85 * d) * (0.4 + 0.5 * Math.sin(t * 1.4 + p)); if (y > 900) continue; ctx.globalAlpha = a * (y < 700 ? 1 : 0.4); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // moon
    if (s.moon > 0) { const mx = 230, my = 480; bloom(ctx, mx, my, 200, '#CFE0F5', 0.35 * s.moon); ctx.globalAlpha = s.moon; ctx.fillStyle = '#E8EEF6'; ctx.beginPath(); ctx.arc(mx, my, 44, 0, 7); ctx.fill();
      ctx.fillStyle = '#C9D4E2'; ctx.beginPath(); ctx.arc(mx - 12, my - 8, 9, 0, 7); ctx.arc(mx + 14, my + 10, 7, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    if (s.moonGhost > 0) { ctx.strokeStyle = hexA(C.white, 0.35 * s.moonGhost); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(230, 480, 44, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    // sun, low behind the skyline
    if (s.sun > 0) { bloom(ctx, 740, 760, 560, SUNC, 0.7 * s.sun); ctx.globalAlpha = s.sun; ctx.fillStyle = '#FFD08A'; ctx.beginPath(); ctx.arc(740, 760, 92, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    // skyline
    const r = mulberry(4);
    for (const [x, w, h, q] of BLD) {
      const top = 1010 - h;
      ctx.fillStyle = mix('#2A1A2E', '#0B111C', d); ctx.fillRect(x, top, w, 1200 - top);
      for (let yy = top + 24; yy < 1000; yy += 40) for (let xx = x + 14; xx < x + w - 18; xx += 30) { if (r() < 0.55) continue; ctx.fillStyle = hexA(C.amber, 0.35 + 0.45 * r() * (0.6 + 0.4 * d)); ctx.fillRect(xx, yy, 12, 18); }
    }
    // rim of sunset light on the roof
    ctx.fillStyle = mix('#3A2A3A', '#141C2A', d); ctx.fillRect(-600, GROUND - 10, W + 1200, 1200);
    ctx.fillStyle = hexA(mix(SUNC, '#33465F', d), 0.7); ctx.fillRect(-600, GROUND - 10, W + 1200, 6);
    // chimney + antenna
    ctx.fillStyle = mix('#2E2234', '#101826', d); ctx.fillRect(760, GROUND - 170, 90, 170); ctx.fillRect(748, GROUND - 186, 114, 22);
    ctx.strokeStyle = mix('#3A2A3A', '#22324A', d); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, GROUND - 10); ctx.lineTo(150, GROUND - 260); ctx.moveTo(110, GROUND - 220); ctx.lineTo(190, GROUND - 220); ctx.moveTo(120, GROUND - 180); ctx.lineTo(180, GROUND - 180); ctx.stroke();
    figure(ctx, 420, GROUND - 10, { pose: 'sit', face: 1, body: C.teal, rim: mix(SUNC, '#9FC4E8', d), rimSide: 1, t, look: s.look ?? 0.6, headTilt: -6, mood: s.mood, armL: s.hug ? [20, 160] : [60, 20], armR: s.hug ? [10, 170] : [50, 10] });
    // frost creeping in
    if (s.frost > 0) {
      const fr = mulberry(9);
      ctx.save(); ctx.globalAlpha = 0.85 * s.frost;
      const fg = ctx.createRadialGradient(540, 900, 300 + 500 * (1 - s.frost), 540, 900, 1200); fg.addColorStop(0, 'rgba(190,225,255,0)'); fg.addColorStop(1, 'rgba(190,225,255,0.55)');
      ctx.fillStyle = fg; ctx.fillRect(-600, -600, W + 1200, 3000);
      ctx.strokeStyle = 'rgba(220,240,255,0.7)'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 40; i++) {
        const ang = fr() * Math.PI * 2, rad = 560 + fr() * 300, cx = 540 + Math.cos(ang) * rad * (1.1 - 0.5 * s.frost), cy = 860 + Math.sin(ang) * rad * 1.2 * (1.1 - 0.5 * s.frost), sz = 18 + fr() * 26;
        for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * sz, cy - Math.sin(a) * sz); ctx.lineTo(cx + Math.cos(a) * sz, cy + Math.sin(a) * sz); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(225,240,255,0.65)'; ctx.fillRect(-600, GROUND - 14, W + 1200, 10 * s.frost);
      ctx.restore();
    }
    ctx.restore();
  }
  // inset: the real Sun, far away
  function inset(ctx, t, a, off) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a * 2);
    const x = 590, y = 380, w = 330, h = 250;
    rr(ctx, x, y, w, h, 26); ctx.fillStyle = 'rgba(5,8,16,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.amber, 0.55); ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); rr(ctx, x, y, w, h, 26); ctx.clip();
    const cx = x + w / 2, cy = y + h / 2 + 6;
    const on = 1 - off;
    bloom(ctx, cx, cy, 200, SUNC, 0.8 * on);
    ctx.fillStyle = mix('#1A1F2A', '#FFD08A', on); ctx.beginPath(); ctx.arc(cx, cy, 62, 0, 7); ctx.fill();
    if (off > 0) { ctx.strokeStyle = hexA('#5A6B85', off); ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
    ctx.font = `700 26px ${FONT}`; ctx.fillStyle = hexA(C.white, 0.8); ctx.textAlign = 'left'; ctx.fillText('THE SUN', x + 22, y + 40);
    ctx.restore();
  }

  // ---------- set B: light on its way ----------
  function travel(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760, 0, 760 - 960);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-600, -600, W + 1200, 3000);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y + 100, r * 0.8, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const S = [140, 720], Eh = [900, 720];
    // dead sun
    ctx.fillStyle = '#1A1F2A'; ctx.beginPath(); ctx.arc(S[0], S[1], 120, 0, 7); ctx.fill(); ctx.strokeStyle = '#3A465A'; ctx.lineWidth = 4; ctx.stroke();
    // the last band of light, still travelling
    const f = s.f, bx0 = lerp(S[0] + 120, Eh[0], f * 0.55), bx1 = lerp(S[0] + 120, Eh[0], Math.min(1, 0.45 + f * 0.6));
    const lg = ctx.createLinearGradient(bx0, 0, bx1, 0); lg.addColorStop(0, hexA(SUNC, 0)); lg.addColorStop(0.3, hexA(SUNC, 0.75)); lg.addColorStop(1, hexA('#FFE0A8', 0.95));
    ctx.save(); ctx.fillStyle = lg; ctx.shadowColor = SUNC; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.moveTo(bx0, S[1] - 40); ctx.lineTo(bx1, S[1] - 70); ctx.lineTo(bx1, S[1] + 70); ctx.lineTo(bx0, S[1] + 40); ctx.closePath(); ctx.fill(); ctx.restore();
    // earth, still lit
    const lit = s.lit;
    bloom(ctx, Eh[0], Eh[1], 160, '#4F8DF0', 0.35 * lit);
    const eg = ctx.createRadialGradient(Eh[0] - 30, Eh[1] - 20, 10, Eh[0], Eh[1], 70); eg.addColorStop(0, mix('#1A2A40', '#5FA0E0', lit)); eg.addColorStop(1, '#0E1A2C');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(Eh[0], Eh[1], 70, 0, 7); ctx.fill();
    ctx.fillStyle = hexA(C.teal, 0.6 * lit + 0.15); ctx.beginPath(); ctx.ellipse(Eh[0] - 20, Eh[1] - 10, 26, 16, 0.4, 0, 7); ctx.fill();
    // timer ring
    if (s.ring > 0) {
      ctx.save(); ctx.globalAlpha = s.ring; ctx.lineWidth = 14; ctx.strokeStyle = hexA(C.white, 0.15); ctx.beginPath(); ctx.arc(540, 1000, 70, 0, 7); ctx.stroke();
      ctx.strokeStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(540, 1000, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set C: orbit ----------
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 700, 0, 700 - 960);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-600, -600, W + 1200, 3000);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = (0.3 + 0.4 * Math.sin(t + p)) * (1 - 0.5 * s.dim); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const O = [540, 700], R = 300;
    ctx.save(); ctx.setLineDash([12, 14]); ctx.strokeStyle = hexA(C.white, 0.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(O[0], O[1], R, 0, 7); ctx.stroke(); ctx.restore();
    // empty spot where the Sun was
    ctx.strokeStyle = hexA('#5A6B85', 0.8); ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(O[0], O[1], 60, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    // gravity ripple spreading at light speed
    if (s.rip > 0) for (let k = 0; k < 3; k++) {
      const p = clamp(s.rip - k * 0.12); if (p <= 0) continue;
      ctx.save(); ctx.globalAlpha = (1 - p) * 0.8; ctx.strokeStyle = C.violet; ctx.lineWidth = 6; ctx.shadowColor = C.violet; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(O[0], O[1], 60 + p * 500, 0, 7); ctx.stroke(); ctx.restore();
    }
    // earth: on the orbit, then off along the tangent
    const ang = s.ang;
    let ex = O[0] + Math.cos(ang) * R, ey = O[1] + Math.sin(ang) * R;
    if (s.fly > 0) {
      const a0 = s.flyAng, px = O[0] + Math.cos(a0) * R, py = O[1] + Math.sin(a0) * R, tx = -Math.sin(a0), ty = Math.cos(a0);
      const dist = s.fly * 700;
      ex = px + tx * dist; ey = py + ty * dist;
      ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
    }
    bloom(ctx, ex, ey, 110, '#4F8DF0', 0.35);
    ctx.fillStyle = '#2C5C8E'; ctx.beginPath(); ctx.arc(ex, ey, 38, 0, 7); ctx.fill();
    ctx.fillStyle = hexA(C.teal, 0.7); ctx.beginPath(); ctx.ellipse(ex - 10, ey - 6, 14, 9, 0.4, 0, 7); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, 38, 0, 7); ctx.stroke();
    ctx.restore();
  }

  // ---------- set D: frozen ocean ----------
  function ocean(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760, 0, 760 - 960);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-600, -600, W + 1200, 3000);
    for (const [x, y, r, p] of STARS) { if (y > 500) continue; ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const top = 520;
    const wg = ctx.createLinearGradient(0, top, 0, 1150); wg.addColorStop(0, '#0E2440'); wg.addColorStop(1, '#050B16');
    ctx.fillStyle = wg; ctx.fillRect(-600, top, W + 1200, 2000);
    // warm deep water glow
    bloom(ctx, 540, 1000, 520, '#2FB7A8', 0.25 * s.deep);
    // ice lid
    const th = 110 * s.ice;
    if (th > 0) {
      const ig = ctx.createLinearGradient(0, top - 20, 0, top + th); ig.addColorStop(0, '#E4F2FF'); ig.addColorStop(1, '#8FC0E8');
      ctx.fillStyle = ig; ctx.beginPath(); ctx.moveTo(-600, top - 20);
      for (let x = -600; x <= 1700; x += 60) ctx.lineTo(x, top - 20 - Math.sin(x * 0.02) * 6); ctx.lineTo(1700, top + th);
      for (let x = 1700; x >= -600; x -= 60) ctx.lineTo(x, top + th + Math.sin(x * 0.03 + 1) * 12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; for (let k = 0; k < 6; k++) { const x = 80 + k * 170; ctx.beginPath(); ctx.moveTo(x, top - 10); ctx.lineTo(x + 30, top + th * 0.6); ctx.lineTo(x + 10, top + th); ctx.stroke(); }
    }
    // fish below
    for (let k = 0; k < 3; k++) {
      const x = ((t * (40 + k * 15) + k * 330) % 1300) - 100, y = 820 + k * 90 + Math.sin(t + k) * 14;
      ion(ctx, x, y, 22 - k * 3, { body: [C.mustard, C.coral, C.violet][k], rim: C.teal, glowA: 0.2, t, look: 1 });
      ctx.fillStyle = [C.mustard, C.coral, C.violet][k]; ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.lineTo(x - 40, y - 14); ctx.lineTo(x - 40, y + 14); ctx.closePath(); ctx.fill();
    }
    // bubbles
    for (let k = 0; k < 14; k++) { const p = ((t * 0.2 + k / 14) % 1), x = 200 + (k * 61) % 700, y = 1100 - p * (1100 - top - th - 10); ctx.globalAlpha = 0.4 * (1 - p); ctx.strokeStyle = '#9FD8F0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.stroke(); }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function draw(ctx, t) {
    const aTr = seg(t, L(1) - 0.45, L(1) + 0.1) * (1 - seg(t, L(2) - 0.45, L(2) + 0.1));
    const aOr = seg(t, L(4) - 0.45, L(4) + 0.1) * (1 - seg(t, L(6) - 0.45, L(6) + 0.1));
    const aOc = seg(t, L(7) - 0.45, L(7) + 0.1) * (1 - seg(t, L(8) - 0.45, L(8) + 0.1));
    const back = t > L(8) - 0.45;   // the sunset is back for the last line
    const blackA = back ? 0 : ease(seg(t, E('black') - 0.05, E('black') + 0.15));
    const rS = {
      z: back ? lerp(1.0, 1.1, ease(seg(t, L(8), TL.duration))) : lerp(1.0, 1.12, ease(seg(t, 0, L(7)))), px: Math.sin(t * 0.3) * 10,
      dark: blackA, sun: 1 - blackA, moon: back ? 0 : seg(t, L(2) + 0.6, L(3) - 0.3) * (1 - seg(t, E('moon') + 0.3, E('moon') + 0.7)) + (t < E('black') ? 0.7 : 0) * (1 - blackA),
      moonGhost: back ? 0 : seg(t, E('moon') + 0.5, E('moon') + 1.0),
      frost: back ? 0 : ease(seg(t, L(6) - 0.2, E('freezing') + 0.5)), hug: !back && t > L(6) + 0.3,
      mood: back ? 'smile' : (t < E('switched') + 0.4 ? 'smile' : (t < E('black') - 0.1 ? 'flat' : (t > L(6) ? 'worry' : 'o'))), look: t > E('black') && !back ? 0.1 : 0.6
    };
    if (aTr < 1 && aOr < 1 && aOc < 1) roof(ctx, t, rS);
    if (t < L(1)) inset(ctx, t, seg(t, E('switched') - 0.6, E('switched') - 0.3) * (1 - seg(t, L(1) - 0.5, L(1) - 0.2)), seg(t, E('switched'), E('switched') + 0.15));
    layer(ctx, aTr, c => travel(c, t, { z: lerp(1.0, 1.06, ease(seg(t, L(1), L(2)))), f: seg(t, L(1) - 0.3, L(2)), lit: 1 - seg(t, L(2) - 0.6, L(2) - 0.2), ring: seg(t, E('eight2') - 0.3, E('eight2') + 0.2) }));
    const flyT = E('flies') - 0.1;
    const angAt = tt => -Math.PI / 2 + (tt - L(4)) * 0.35;
    layer(ctx, aOr, c => orbit(c, t, {
      z: lerp(1.0, 1.06, ease(seg(t, L(4), L(6)))), rip: seg(t, E('gravity') - 0.2, E('circling') + 0.3),
      ang: angAt(Math.min(t, flyT)), fly: ease(seg(t, flyT, E('dark') + 0.6)), flyAng: angAt(flyT), dim: seg(t, E('dark') - 0.3, E('dark') + 0.5)
    }));
    layer(ctx, aOc, c => ocean(c, t, { z: lerp(1.0, 1.06, ease(seg(t, L(7), L(8)))), ice: seg(t, E('oceans') - 0.3, E('oceans') + 0.8), deep: seg(t, E('underneath') - 0.2, E('liquid') + 0.4) }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 755, 680, 'OFF', C.coral, off(1, on('switched')), 46);
    badge(ctx, 540, 1060, '8 MINUTES', C.amber, off(1, on('eight')), 50);
    badge(ctx, 540, 470, 'ABOUT 8 MINUTES', C.amber, off(2, on('eight2')), 44);
    badge(ctx, 820, 900, 'STILL SHINING', C.cyan, off(2, on('shining')), 38);
    badge(ctx, 540, 1060, 'BLACK', C.white, off(3, on('black', 0.05)), 50);
    badge(ctx, 300, 600, 'GONE TOO', C.coral, off(4, seg(t, E('moon') + 0.4, E('moon') + 0.8)), 42);
    badge(ctx, 540, 1060, 'REFLECTED SUNLIGHT', C.cyan, off(4, on('reflected')), 40);
    badge(ctx, 540, 1100, 'GRAVITY', C.violet, off(5, on('gravity')) * (1 - seg(t, E('speed') - 0.4, E('speed') - 0.2)), 46);
    badge(ctx, 540, 1100, 'SPEED OF LIGHT', C.violet, off(5, on('speed')), 44);
    badge(ctx, 760, 420, 'CIRCLING NOTHING', C.cyan, off(5, on('circling')), 38);
    badge(ctx, 540, 1100, 'STRAIGHT LINE', C.cyan, off(6, on('straight')), 44);
    badge(ctx, 300, 470, 'ABOUT A WEEK', C.amber, off(7, on('week')), 42);
    badge(ctx, 540, 1060, 'BELOW FREEZING', C.cyan, off(7, on('freezing')), 44);
    badge(ctx, 760, 420, 'ICE ON TOP', C.white, off(8, on('oceans')), 42);
    badge(ctx, 540, 1100, 'LIQUID BELOW', C.teal, off(8, on('liquid', 0.3)), 44);
    badge(ctx, 540, 1060, '8 MINUTES OLD', C.amber, on('old', 0.3), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
