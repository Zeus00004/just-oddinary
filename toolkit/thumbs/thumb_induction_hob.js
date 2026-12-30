const THUMB = { lines: [['HOW CAN', C.white], ['COOL GLASS', C.cyan], ['BOIL', C.white], ['WATER?', C.amber]], body: C.teal,
  prop(ctx) {
    const cx = 830, gy = 1640;
    // coil glowing under the glass
    for (let k = 0; k < 5; k++) { ctx.save(); ctx.strokeStyle = '#E0894A'; ctx.lineWidth = 14; ctx.shadowColor = '#E0894A'; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.ellipse(cx, gy + 90 + k * 6, 60 + k * 45, 12 + k * 4, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    // field arcs
    for (let k = 1; k <= 3; k++) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.75 - k * 0.15; ctx.lineWidth = 8; ctx.setLineDash([24, 16]); ctx.shadowColor = C.cyan; ctx.shadowBlur = 20;
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + d * (40 + k * 50), gy + 80, 40 + k * 50, 170 + k * 70, 0, Math.PI, 2 * Math.PI); ctx.stroke(); } ctx.restore(); }
    // glass slab
    rr(ctx, 590, gy, 490, 40, 10); ctx.fillStyle = '#05080E'; ctx.fill(); ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore();
    // pan
    bloom(ctx, cx, gy - 20, 360, '#FF8A3A', 0.6);
    rr(ctx, cx - 170, gy - 230, 340, 228, 20); ctx.fillStyle = '#7A4A30'; ctx.fill();
    ctx.fillStyle = '#FF8A3A'; rr(ctx, cx - 162, gy - 34, 324, 28, 10); ctx.fill();
    ctx.fillStyle = '#5E7FA6'; ctx.beginPath(); ctx.ellipse(cx, gy - 228, 160, 22, 0, 0, 7); ctx.fill();
    for (let k = 0; k < 3; k++) { ctx.save(); ctx.strokeStyle = '#DDE6F2'; ctx.globalAlpha = 0.6; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath();
      for (let j = 0; j <= 14; j++) { const y = gy - 270 - j * 14, x = cx - 80 + k * 80 + Math.sin(j * 0.6 + k) * 18; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
  } };
