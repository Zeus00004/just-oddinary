const THUMB = { lines: [['HOW LONG IS', C.white], ['A YEAR', C.cyan], ['ON', C.white], ['NEPTUNE?', C.amber]], body: C.mustard,
  prop(ctx) {
    const x = 830, y = 1560, R = 240;
    bloom(ctx, x, y, R * 2.2, '#3E6FE0', 0.55);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x - 90, y - 90, 20, x, y, R * 1.1); g.addColorStop(0, '#9FC0FF'); g.addColorStop(0.55, '#3E6FE0'); g.addColorStop(1, '#14245A'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.fillStyle = 'rgba(221,232,255,0.16)'; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.ellipse(x, y + k * 52, R * 1.3, 12 + (k % 2 ? 6 : 0), 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(10,20,60,0.55)'; ctx.beginPath(); ctx.ellipse(x - 60, y + 40, 60, 28, 0, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(159,192,255,0.7)'; ctx.lineWidth = 12; ctx.shadowColor = '#7FA8FF'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(x, y, R + 10, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    // birthday candle on top
    const cx = 830, cy = y - R - 10;
    rr(ctx, cx - 14, cy - 110, 28, 110, 8); ctx.fillStyle = C.cyan; ctx.fill();
    bloom(ctx, cx, cy - 140, 120, C.amber, 0.8); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(cx, cy - 140, 16, 30, 0, 0, 7); ctx.fill();
  } };
