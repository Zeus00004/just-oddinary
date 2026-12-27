const THUMB = { lines: [['WHY DOES THE', C.white], ['MOON', C.cyan], ['NEVER TURN', C.white], ['AWAY?', C.amber]], body: C.coral,
  prop(ctx) {
    const x = 800, y = 1480, r = 230;
    bloom(ctx, x, y, r * 2.6, '#CFE0F5', 0.55);
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#F6F9FC'); g.addColorStop(1, '#B3BFCE');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = '#9AA6B8'; [[-0.25, -0.3, 0.28], [0.22, -0.15, 0.22], [0.05, 0.28, 0.2], [-0.35, 0.2, 0.14], [0.38, 0.3, 0.12]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.ellipse(x + dx * r, y + dy * r, k * r, k * r * 0.8, dx, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#C3CCD8'; [[0.3, -0.5, 0.07], [-0.55, -0.05, 0.06], [0.55, 0.05, 0.05], [-0.1, 0.6, 0.06]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, k * r, 0, 7); ctx.fill(); });
    // spin arrow
    ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(x, y, r + 50, -2.7, -0.95); ctx.stroke();
    const a = -0.95, ex = x + Math.cos(a) * (r + 50), ey = y + Math.sin(a) * (r + 50), n = a + Math.PI / 2;
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(ex + Math.cos(n) * 50, ey + Math.sin(n) * 50); ctx.lineTo(ex + Math.cos(n + 2.3) * 40, ey + Math.sin(n + 2.3) * 40); ctx.lineTo(ex + Math.cos(n - 2.3) * 40, ey + Math.sin(n - 2.3) * 40); ctx.fill(); ctx.restore();
  } };
