const THUMB = { lines: [['IN 1952,', C.white], ['ONE PHOTO', C.cyan], ["HELD LIFE'S", C.white], ['SECRET...', C.amber]], body: C.coral, mood: 'o',
  top: '#060A12', bot: '#0F1A2A',
  prop(ctx) {
    const FILM = '#BFE9FF', cx = 820, cy = 1500, w = 400, h = 520;
    bloom(ctx, cx, cy, 520, FILM, 0.45);
    rr(ctx, cx - w / 2 - 22, cy - h / 2 - 22, w + 44, h + 44, 16); ctx.fillStyle = '#2B2622'; ctx.fill();
    rr(ctx, cx - w / 2, cy - h / 2, w, h, 8); ctx.fillStyle = '#0C1420'; ctx.fill();
    const dy = h * 0.052, dx = w * 0.047;
    for (let k = -8; k <= 8; k++) { if (k === 0 || Math.abs(k) === 4) continue;
      for (const s of [-1, 1]) { const x = cx + s * Math.abs(k) * dx, y = cy + k * dy; bloom(ctx, x, y, 30, FILM, 0.7); ctx.fillStyle = FILM; ctx.beginPath(); ctx.ellipse(x, y, 15, 6, 0, 0, 7); ctx.fill(); } }
    ctx.save(); ctx.strokeStyle = FILM; ctx.lineWidth = 10; ctx.shadowColor = FILM; ctx.shadowBlur = 24;
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx, cy + d * h * 0.46, w * 0.16, h * 0.05, 0, d < 0 ? 0 : Math.PI, d < 0 ? Math.PI : 2 * Math.PI); ctx.stroke(); } ctx.restore();
    bloom(ctx, cx, cy, 60, '#FFFFFF', 0.8);
  } };
