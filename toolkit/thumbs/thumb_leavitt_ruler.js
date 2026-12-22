const THUMB = { lines: [['HOW DO YOU', C.white], ['MEASURE', C.cyan], ['THE WHOLE', C.white], ['UNIVERSE?', C.amber]], body: C.coral,
  prop(ctx) {
    const sx = 880, sy = 1330;
    tkRings(ctx, sx, sy, 4, 90, 55, '#FFE9B8', 0.7, 6);
    tkSun(ctx, sx, sy, 70, '#FFE9B8', '#FFFFFF');
    // glowing tape measure rising to the star
    const x0 = 620, y0 = 1820, x1 = sx - 60, y1 = sy + 80, an = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(an);
    ctx.shadowColor = C.amber; ctx.shadowBlur = 30; ctx.fillStyle = '#E8C060'; ctx.fillRect(0, -24, len, 48); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#3A2A10'; ctx.lineWidth = 4; for (let d = 20; d < len; d += 34) { ctx.beginPath(); ctx.moveTo(d, -24); ctx.lineTo(d, d % 170 < 34 ? 10 : -6); ctx.stroke(); }
    ctx.restore();
    rr(ctx, x0 - 80, y0 - 70, 150, 140, 26); ctx.fillStyle = '#C9A24A'; ctx.fill(); ctx.beginPath(); ctx.arc(x0 - 5, y0, 30, 0, 7); ctx.fillStyle = '#8A6A20'; ctx.fill();
  } };
