const THUMB = { lines: [['WHAT DO', C.white], ['STRIPES', C.cyan], ['SECRETLY', C.white], ['SAY?', C.amber]], body: C.violet, mood: 'o',
  prop(ctx) {
    const x = 600, y = 1260, w = 440, h = 300, RED = '#FF3B3B';
    // the snack box
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-0.08); ctx.translate(-(x + w / 2), -(y + h / 2));
    rr(ctx, x - 30, y - 60, w + 60, h + 120, 24); ctx.fillStyle = '#C6603F'; ctx.fill();
    rr(ctx, x, y, w, h, 14); ctx.fillStyle = '#E9EEF4'; ctx.fill();
    const r = mulberry(17); let bx = x + 30;
    while (bx < x + w - 40) { const bw = 4 + Math.floor(r() * 4) * 5; ctx.fillStyle = '#0B111B'; ctx.fillRect(bx, y + 30, bw, h - 60); bx += bw + 5 + Math.floor(r() * 3) * 5; }
    ctx.restore();
    // laser fan from below + glowing line
    ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(760, 1900); ctx.lineTo(900, 1900); ctx.lineTo(x + w + 20, y + 150); ctx.lineTo(x - 20, y + 185); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.shadowColor = RED; ctx.shadowBlur = 40; ctx.beginPath(); ctx.moveTo(x - 40, y + 186); ctx.lineTo(x + w + 40, y + 148); ctx.stroke(); ctx.restore();
    bloom(ctx, x + w * 0.6, y + 160, 200, RED, 0.8);
  } };
