const THUMB = { lines: [['WHAT IF', C.white], ['JUPITER', C.cyan], ['REPLACED', C.white], ['THE MOON?', C.amber]], body: C.teal, mood: 'o',
  prop(ctx) {
    const x = 830, y = 1540, r = 300;
    bloom(ctx, x, y, r * 1.7, '#F2D2A0', 0.45);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = '#E2BE92'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const bands = [[-0.85, 0.12, '#B88A62'], [-0.6, 0.1, '#EBD6B6'], [-0.42, 0.13, '#A8724C'], [-0.2, 0.12, '#F0DDBF'], [0.0, 0.1, '#C99A6E'], [0.18, 0.14, '#9E6A46'], [0.38, 0.1, '#EBD3AF'], [0.55, 0.12, '#B4835A'], [0.75, 0.1, '#E4C8A0']];
    for (const [b, h, col] of bands) { ctx.fillStyle = col; ctx.beginPath(); const N = 30;
      for (let i = 0; i <= N; i++) ctx.lineTo(x - r + 2 * r * i / N, y + b * r + Math.sin(i * 0.7 + b * 9) * r * 0.015);
      for (let i = N; i >= 0; i--) ctx.lineTo(x - r + 2 * r * i / N, y + (b + h) * r + Math.sin(i * 0.9 + b * 7) * r * 0.015); ctx.fill(); }
    ctx.fillStyle = '#C45A3C'; ctx.beginPath(); ctx.ellipse(x + r * 0.3, y + r * 0.27, r * 0.17, r * 0.085, 0, 0, 7); ctx.fill();
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,14,24,0.7)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
    // the tiny Moon for scale
    bloom(ctx, 640, 1210, 60, '#FFE7B8', 0.6); ctx.fillStyle = '#F4EBD8'; ctx.beginPath(); ctx.arc(640, 1210, 12, 0, 7); ctx.fill();
  } };
