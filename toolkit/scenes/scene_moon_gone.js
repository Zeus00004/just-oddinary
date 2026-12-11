// Scene module: "Imagine the Moon vanished tonight" — set: night beach.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['The Moon is gone', 'Darker nights', 'Smaller tides', 'A wobbling tilt', "We'd miss it"];
  const MOON = [760, 540];
  const STARS = (() => { const r = mulberry(17); return Array.from({ length: 220 }, (_, i) => [r() * W, 300 + r() * 620, 0.8 + r() * 2.2, r() * 6, i]); })();

  function beach(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0);
    const dark = s.dark || 0;
    const g = ctx.createLinearGradient(0, 300, 0, 920);
    g.addColorStop(0, mix('#0A1630', '#03060C', dark)); g.addColorStop(1, mix('#1E3456', '#070D1A', dark));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1520);
    // milky way band
    if (s.milky > 0) {
      ctx.save(); ctx.translate(540, 600); ctx.rotate(-0.5);
      const mg = ctx.createLinearGradient(0, -120, 0, 120); mg.addColorStop(0, 'rgba(160,180,230,0)'); mg.addColorStop(0.5, `rgba(160,180,230,${0.16 * s.milky})`); mg.addColorStop(1, 'rgba(160,180,230,0)');
      ctx.fillStyle = mg; ctx.fillRect(-900, -120, 1800, 240); ctx.restore();
    }
    // stars: a few always, many more as it darkens
    for (const [x, y, r, p, i] of STARS) {
      const vis = i < 40 ? 1 : seg(s.stars || 0, (i - 40) / 180 * 0.8, (i - 40) / 180 * 0.8 + 0.2);
      if (vis <= 0) continue;
      ctx.globalAlpha = vis * (0.45 + 0.55 * Math.sin(t * 1.5 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r * (i < 40 ? 1 : 0.7), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // moon
    const m = s.moon ?? 1;
    if (m > 0) {
      bloom(ctx, MOON[0], MOON[1], 300, '#CFE0F5', 0.35 * m);
      ctx.fillStyle = hexA('#E8EEF6', m); ctx.beginPath(); ctx.arc(MOON[0], MOON[1], 70 * (0.6 + 0.4 * m), 0, 7); ctx.fill();
      ctx.fillStyle = hexA('#C9D4E2', m); [[-20, -15, 14], [22, 10, 10], [-5, 25, 8]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(MOON[0] + dx, MOON[1] + dy, r, 0, 7); ctx.fill(); });
    }
    if (s.flash > 0) bloom(ctx, MOON[0], MOON[1], 420, C.white, 0.6 * s.flash);
    if (s.ghost > 0) { ctx.strokeStyle = hexA(C.white, 0.35 * s.ghost); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.arc(MOON[0], MOON[1], 70, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    // sea
    const tide = s.tide ?? 1;
    const lvl = 940 + Math.sin(t * 1.2) * 26 * tide;
    const sg = ctx.createLinearGradient(0, 900, 0, 1120); sg.addColorStop(0, mix('#14304E', '#060C18', dark)); sg.addColorStop(1, mix('#0C1E36', '#04080F', dark));
    ctx.fillStyle = sg; ctx.fillRect(-600, 900, W + 1200, 400);
    // moon path glitter
    if (m > 0) for (let k = 0; k < 14; k++) { const y = 915 + k * 13; const w = 40 + k * 14 + Math.sin(t * 3 + k) * 10; ctx.fillStyle = hexA('#E8EEF6', 0.35 * m * (1 - k / 16)); ctx.fillRect(MOON[0] - w / 2 + Math.sin(t * 2 + k * 1.7) * 12, y, w, 3); }
    // wave crests
    ctx.strokeStyle = hexA('#9FC4E8', 0.35); ctx.lineWidth = 4;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let x = -40; x <= 1120; x += 20) { const y = 960 + k * 30 + Math.sin(x * 0.02 + t * 2 + k) * (8 * tide + 2); x > -40 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    // sand + shoreline (moves with tide)
    const sand = ctx.createLinearGradient(0, 1040, 0, 1400); sand.addColorStop(0, mix('#3A3A48', '#161820', dark)); sand.addColorStop(1, '#0A0C12');
    ctx.fillStyle = sand; ctx.beginPath(); ctx.moveTo(-600, lvl + 120); for (let x = -600; x <= 1680; x += 40) ctx.lineTo(x, lvl + 110 + Math.sin(x * 0.01) * 10); ctx.lineTo(1680, 2000); ctx.lineTo(-600, 2000); ctx.fill();
    ctx.strokeStyle = hexA(C.white, 0.35); ctx.lineWidth = 4; ctx.beginPath(); for (let x = -100; x <= 1180; x += 30) { const y = lvl + 110 + Math.sin(x * 0.01) * 10; x > -100 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    // tide pole
    if (s.pole > 0) {
      ctx.save(); ctx.globalAlpha = s.pole;
      ctx.fillStyle = '#2A3A50'; ctx.fillRect(800, 860, 18, 280);
      for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? C.white : C.amber; ctx.fillRect(818, 880 + k * 36, 26, 6); }
      ctx.fillStyle = hexA(C.cyan, 0.8); ctx.fillRect(780, lvl + 100, 60, 6);
      ctx.restore();
    }
    if (s.figure) s.figure(ctx);
    if (dark > 0) { ctx.fillStyle = `rgba(2,4,8,${0.12 * dark})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
  }
  function wobbleCard(ctx, t, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a * 2);
    rr(ctx, 290, 400, 500, 420, 30); ctx.fillStyle = 'rgba(8,14,26,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(C.amber, 0.5); ctx.lineWidth = 3; ctx.stroke();
    const cx = 540, cy = 610, R = 120, tilt = 0.41 + Math.sin(t * 2.2) * 0.28 * a;
    const eg = ctx.createRadialGradient(cx - 40, cy - 40, 10, cx, cy, R); eg.addColorStop(0, '#3C7AA8'); eg.addColorStop(1, '#173050');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.fillStyle = hexA(C.teal, 0.7); ctx.beginPath(); ctx.ellipse(cx - 30, cy - 20, 40, 26, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx + 40, cy + 40, 30, 18, -0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - Math.sin(tilt) * 180, cy - Math.cos(tilt) * 180); ctx.lineTo(cx + Math.sin(tilt) * 180, cy + Math.cos(tilt) * 180); ctx.stroke();
    ctx.setLineDash([8, 8]); ctx.strokeStyle = hexA(C.white, 0.4); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy - 190); ctx.lineTo(cx, cy + 190); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  function draw(ctx, t) {
    const gone = E('gone');
    const moon = 1 - seg(t, gone - 0.1, gone + 0.15);
    const flash = t > gone - 0.1 && t < gone + 0.6 ? Math.sin(seg(t, gone - 0.1, gone + 0.6) * Math.PI) : 0;
    const dark = ease(seg(t, E('darker') - 0.3, E('way') + 0.5));
    const sit = t > L(4) - 0.2;
    beach(ctx, t, {
      z: lerp(1, 1.08, ease(seg(t, 0, TL.duration))), px: Math.sin(t * 0.3) * 10,
      moon, flash, ghost: seg(t, L(4), L(4) + 0.6), dark, stars: seg(t, E('darker'), E('stars') + 0.8), milky: seg(t, E('stars') - 0.2, E('stars') + 0.8),
      tide: 1 - 0.67 * ease(seg(t, E('oceans') - 0.2, E('third') + 0.3)), pole: seg(t, L(2) - 0.2, L(2) + 0.3) * (1 - seg(t, L(3) - 0.3, L(3))),
      figure: c => {
        if (!sit) figure(c, 360, 1150, { body: C.coral, rim: '#CFE0F5', rimSide: 1, t, look: 0.6, headTilt: -8, mood: t > gone - 0.1 ? 'o' : 'smile', armL: [120, 95], armR: t > gone && t < L(1) ? [-50, -90] : [70, 85] });
        else figure(c, 360, 1150, { pose: 'sit', face: 1, body: C.coral, rim: '#CFE0F5', rimSide: 1, t, look: 0.6, headTilt: -8, mood: 'flat', armL: [60, 20], armR: [50, 10] });
      }
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    wobbleCard(ctx, t, seg(t, L(3) - 0.2, L(3) + 0.4) * (1 - seg(t, L(4) - 0.3, L(4))));
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    badge(ctx, 760, 720, 'GONE', C.coral, off(1, seg(t, gone - 0.1, gone + 0.25)), 52);
    badge(ctx, 330, 470, 'DARKER', C.amber, off(2, seg(t, E('darker') - 0.15, E('darker') + 0.2)), 46);
    badge(ctx, 740, 600, 'MORE STARS', C.cyan, off(2, seg(t, E('stars') - 0.15, E('stars') + 0.2)), 44);
    badge(ctx, 330, 470, 'SUN STILL PULLS', C.amber, off(3, seg(t, E('sun') - 0.15, E('sun') + 0.2)), 40);
    badge(ctx, 740, 760, 'TIDES: ABOUT 1/3', C.cyan, off(3, seg(t, E('third') - 0.15, E('third') + 0.2)), 44);
    badge(ctx, 540, 880, 'MILLIONS OF YEARS', C.cyan, off(4, seg(t, E('millions') - 0.15, E('millions') + 0.2)), 36);
    badge(ctx, 540, 990, 'SEASONS SCRAMBLED', C.amber, off(4, seg(t, E('seasons') - 0.15, E('seasons') + 0.2)), 36);
    badge(ctx, 760, 720, "WE'D MISS IT", C.cyan, seg(t, E('miss') - 0.2, E('miss') + 0.15), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
