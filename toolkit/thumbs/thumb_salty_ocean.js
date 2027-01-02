const THUMB = { lines: [['WHY IS THE', C.white], ['SEA', C.cyan], ['SALTY?', C.amber]], body: C.violet, mood: 'o',
  prop(ctx) {
    // a glowing wave
    const x0 = 560, y0 = 1560;
    bloom(ctx, 820, 1600, 420, C.cyan, 0.4);
    ctx.save(); const g = ctx.createLinearGradient(0, 1380, 0, 1900); g.addColorStop(0, '#4FA8D8'); g.addColorStop(1, '#123152'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x0, 1900); ctx.lineTo(x0, y0);
    ctx.bezierCurveTo(700, 1500, 800, 1300, 960, 1360); ctx.bezierCurveTo(1060, 1400, 1000, 1500, 920, 1480); ctx.bezierCurveTo(980, 1560, 1080, 1540, 1080, 1540); ctx.lineTo(1080, 1900); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#DFF6FF'; ctx.lineWidth = 10; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(700, 1500, 800, 1300, 960, 1360); ctx.bezierCurveTo(1060, 1400, 1000, 1500, 920, 1480); ctx.stroke(); ctx.restore();
    // salt crystals
    for (const [x, y, s, a] of [[700, 1250, 70, 0.3], [880, 1200, 50, -0.4], [960, 1700, 60, 0.6], [760, 1760, 45, 0.1]]) {
      bloom(ctx, x, y, s * 2.4, '#FFFFFF', 0.45); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#F4F7FF'; ctx.shadowColor = C.amber; ctx.shadowBlur = 25; ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.fillStyle = hexA(C.amber, 0.35); ctx.fillRect(-s / 2, -s / 2, s, s * 0.3); ctx.restore(); }
  } };
