const THUMB = { lines: [['WHAT IF', C.white], ['THE OCEANS', C.cyan], ['JUST', C.white], ['DRAINED?', C.amber]], body: C.teal, mood: 'o',
  top: '#060A14', bot: '#101C30',
  prop(ctx) {
    // whirlpool of the last water, draining into a plug hole
    const cx = 820, cy = 1430;
    bloom(ctx, cx, cy, 480, '#4FA8FF', 0.35);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.42);
    const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 250); g.addColorStop(0, '#05101E'); g.addColorStop(0.35, '#0E3A6A'); g.addColorStop(1, '#2A78C8');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 250, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(191,230,255,0.85)'; ctx.lineWidth = 8; ctx.shadowColor = '#9FD8FF'; ctx.shadowBlur = 16;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let a = 0; a < 11; a += 0.12) { const r = 10 + a * 22, an = a + k * 1.57; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.stroke(); }
    ctx.restore();
    // sea floor ground around it
    ctx.fillStyle = '#2A3446'; ctx.beginPath(); ctx.moveTo(560, 1560); ctx.quadraticCurveTo(820, 1700, 1080, 1560); ctx.lineTo(1080, 1920); ctx.lineTo(560, 1920); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(560, 1560); ctx.quadraticCurveTo(820, 1700, 1080, 1560); ctx.stroke(); ctx.shadowBlur = 0;
    // the plug, pulled, with its chain
    ctx.strokeStyle = '#B8C4D4'; ctx.lineWidth = 6; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(900 + i * 18, 1250 - i * 34, 9, 16, 0.5, 0, 7); ctx.stroke(); }
    ctx.save(); ctx.translate(890, 1285); ctx.rotate(0.4); rr(ctx, -44, -18, 88, 36, 12); ctx.fillStyle = '#E8603C'; ctx.shadowColor = '#E8603C'; ctx.shadowBlur = 24; ctx.fill(); ctx.restore();
    const r = mulberry(4); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 30; i++) { const x = 580 + r() * 480, y = 1640 + r() * 250; ctx.globalAlpha = 0.3 + r() * 0.6; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  } };
