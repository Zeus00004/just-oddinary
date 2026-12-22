const THUMB = { lines: [['A TEASPOON', C.white], ['HEAVIER', C.cyan], ['THAN ALL', C.white], ['HUMANITY?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 820, y = 1480;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
    ctx.fillStyle = '#AEB8C6'; rr(ctx, -330, -18, 260, 36, 18); ctx.fill();
    ctx.beginPath(); ctx.ellipse(40, 0, 120, 70, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#7A8698'; ctx.beginPath(); ctx.ellipse(40, 6, 96, 48, 0, 0, 7); ctx.fill();
    ctx.restore();
    const bx = x + Math.cos(-0.35) * 40, by = y + Math.sin(-0.35) * 40 - 30;
    tkRings(ctx, bx, by, 3, 80, 50, '#BFE8FF', 0.6, 5);
    bloom(ctx, bx, by, 420, '#BFE8FF', 0.8);
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, 46); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#7FD0FF');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 46, 0, 7); ctx.fill();
  } };
