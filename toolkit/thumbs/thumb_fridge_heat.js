const THUMB = { lines: [['DOES YOUR', C.white], ['FRIDGE', C.cyan], ['REALLY MAKE', C.white], ['COLD?', C.amber]], body: C.teal,
  prop(ctx) {
    const x = 640, y = 1210, w = 270, h = 660;
    bloom(ctx, x + w + 30, y + 300, 520, '#FF9A4A', 0.75);
    ctx.save(); ctx.strokeStyle = 'rgba(255,154,74,0.7)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = '#FF9A4A'; ctx.shadowBlur = 25;
    for (let k = 0; k < 3; k++) { const xx = x + w + 50 + k * 45; ctx.beginPath(); for (let j = 0; j < 14; j++) { const yy = y + 520 - j * 30; ctx.lineTo(xx + Math.sin(j * 0.9 + k) * 14, yy); } ctx.stroke(); } ctx.restore();
    rr(ctx, x, y, w, h, 30); ctx.fillStyle = '#C9D2DE'; ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#F0FBFF'); g.addColorStop(1, '#8ED2EE');
    rr(ctx, x + 18, y + 18, w - 36, h - 36, 18); ctx.fillStyle = g; ctx.fill();
    bloom(ctx, x + w / 2, y + h / 2, 420, '#7FE3FF', 0.55);
    ctx.fillStyle = '#B6D6E6'; for (const yy of [y + 230, y + 450]) ctx.fillRect(x + 18, yy, w - 36, 10);
    ctx.fillStyle = '#E8EEF5'; rr(ctx, x + 60, y + 120, 56, 100, 8); ctx.fill(); ctx.fillStyle = '#4F8FD0'; ctx.fillRect(x + 60, y + 160, 56, 24);
    ctx.fillStyle = '#D2463A'; ctx.beginPath(); ctx.arc(x + 180, y + 410, 34, 0, 7); ctx.fill();
    ctx.fillStyle = '#7FE3FF'; ctx.globalAlpha = 0.9; ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; ctx.shadowColor = '#7FE3FF'; ctx.shadowBlur = 30;
    const sx = x + 135, sy = y + 570; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(sx - Math.cos(a) * 46, sy - Math.sin(a) * 46); ctx.lineTo(sx + Math.cos(a) * 46, sy + Math.sin(a) * 46); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  } };
