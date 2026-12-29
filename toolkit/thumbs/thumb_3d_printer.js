const THUMB = { lines: [['HOW DOES A', C.white], ['3D PRINTER', C.cyan], ['BUILD', C.white], ['ANYTHING?', C.amber]], body: C.teal,
  prop(ctx) {
    const x = 820, by = 1820;
    // bed
    rr(ctx, 600, by, 440, 34, 10); ctx.fillStyle = '#38485F'; ctx.fill();
    // half-printed vase in layers
    const NL = 16, lh = 22;
    for (let i = 0; i < NL; i++) { const u = i / NL, w = lerp(170, 100, u) + 18 * Math.sin(u * 7), y = by - (i + 1) * lh;
      ctx.fillStyle = i >= NL - 1 ? C.amber : mix(C.teal, '#1C6E66', (i % 2) * 0.35); rr(ctx, x - w, y, 2 * w, lh - 4, 8); ctx.fill(); }
    const top = by - NL * lh;
    bloom(ctx, x, top, 320, C.amber, 0.6);
    // hot end
    ctx.fillStyle = '#5A6E8C'; for (let i = 0; i < 3; i++) rr(ctx, x - 110, top - 290 + i * 34, 220, 18, 6), ctx.fill();
    rr(ctx, x - 90, top - 190, 180, 90, 14); ctx.fillStyle = '#E07A2A'; ctx.fill();
    bloom(ctx, x, top - 120, 260, C.amber, 0.7);
    ctx.fillStyle = '#FFC07A'; ctx.beginPath(); ctx.moveTo(x - 50, top - 100); ctx.lineTo(x + 50, top - 100); ctx.lineTo(x + 10, top - 40); ctx.lineTo(x - 10, top - 40); ctx.closePath(); ctx.fill();
    // molten thread
    ctx.strokeStyle = C.amber; ctx.lineWidth = 12; ctx.shadowColor = C.amber; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(x, top - 40); ctx.lineTo(x, top - 4); ctx.stroke(); ctx.shadowBlur = 0;
    // filament from above
    ctx.strokeStyle = C.teal; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(x, top - 290); ctx.lineTo(x, top - 300); ctx.stroke();
  } };
