const THUMB = { lines: [['A DAY', C.white], ['LONGER', C.cyan], ['THAN A', C.white], ['YEAR?', C.amber]], body: C.mustard,
  prop(ctx) {
    const x = 790, y = 1480, R = 220;
    bloom(ctx, x, y, R * 2.4, '#F2C27A', 0.65);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R); g.addColorStop(0, '#FDEBC0'); g.addColorStop(0.6, '#E0A860'); g.addColorStop(1, '#7A4A22');
    ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.globalAlpha = 0.3; for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#FFF2D8' : '#B8742A'; ctx.beginPath(); ctx.ellipse(x - 40 + k * 15, y - R + (k + 0.5) * 2 * R / 7, R, R * 0.07, 0.1, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 10; ctx.shadowColor = C.cyan; ctx.shadowBlur = 25; ctx.beginPath(); ctx.ellipse(x, y, R + 50, 56, -0.15, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = C.cyan; const ax = x - (R + 50) * Math.cos(0.2) - 6, ay = y + 2; ctx.beginPath(); ctx.moveTo(ax - 22, ay - 30); ctx.lineTo(ax + 26, ay - 24); ctx.lineTo(ax - 4, ay + 18); ctx.fill(); ctx.restore();
  } };
