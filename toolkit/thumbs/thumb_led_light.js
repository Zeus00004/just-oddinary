const THUMB = { lines: [['HOW DOES AN', C.white], ['LED GLOW', C.cyan], ['WITH NO', C.white], ['FLAME?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 820, y = 1500;
    // colour rays fanning out
    const cols = ['#4A7DFF', '#4FD8F0', '#5BE38A', '#FFD84A', '#F2B25C', '#FF4A4A'];
    cols.forEach((c, i) => { const a = -Math.PI * 0.95 + i * 0.17; ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = c; ctx.shadowBlur = 30; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 230, y - 60 + Math.sin(a) * 230); ctx.lineTo(x + Math.cos(a) * 420, y - 60 + Math.sin(a) * 420); ctx.stroke(); ctx.restore(); });
    // legs
    ctx.fillStyle = '#AEB8C6'; ctx.fillRect(x - 60, y + 40, 22, 330); ctx.fillRect(x + 38, y + 40, 22, 260);
    rr(ctx, x - 130, y + 10, 260, 50, 12); ctx.fillStyle = '#8A94A6'; ctx.fill();
    // glowing dome
    bloom(ctx, x, y - 70, 620, '#EAF4FF', 0.6);
    const g = ctx.createRadialGradient(x - 30, y - 120, 10, x, y - 60, 170); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.6, '#DDEBFF'); g.addColorStop(1, '#9EC2FF');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 120, y + 10); ctx.lineTo(x - 120, y - 80); ctx.arc(x, y - 80, 120, Math.PI, 0); ctx.lineTo(x + 120, y + 10); ctx.closePath(); ctx.fill();
    rr(ctx, x - 30, y - 30, 60, 30, 6); ctx.fillStyle = '#4A7DFF'; ctx.fill(); bloom(ctx, x, y - 15, 120, '#4A7DFF', 0.8);
  } };
