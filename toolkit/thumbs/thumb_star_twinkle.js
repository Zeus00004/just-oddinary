const THUMB = { lines: [['WHY DON\'T', C.white], ['PLANETS', C.cyan], ['TWINKLE?', C.amber]], body: C.mustard, mood: 'o',
  prop(ctx) {
    // the twinkling star
    const sx = 760, sy = 1400;
    bloom(ctx, sx, sy, 380, '#BFE9FF', 0.6);
    ctx.save(); ctx.strokeStyle = '#EAF8FF'; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40;
    for (const [len, w, a] of [[230, 22, 0], [150, 14, Math.PI / 4]]) { ctx.lineWidth = w; ctx.beginPath();
      for (const k of [0, Math.PI / 2]) { const an = a + k; ctx.moveTo(sx - Math.cos(an) * len, sy - Math.sin(an) * len); ctx.lineTo(sx + Math.cos(an) * len, sy + Math.sin(an) * len); } ctx.stroke(); }
    ctx.restore(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(sx, sy, 34, 0, 7); ctx.fill();
    // the steady planet
    const px = 900, py = 1730, pr = 95;
    bloom(ctx, px, py, 300, '#FFD9A0', 0.55);
    const g = ctx.createRadialGradient(px - 30, py - 30, 10, px, py, pr); g.addColorStop(0, '#FFF1D8'); g.addColorStop(1, '#D8A76A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill();
    ctx.strokeStyle = hexA('#A8743E', 0.6); ctx.lineWidth = 10; for (const dy of [-30, 10, 45]) { ctx.beginPath(); ctx.moveTo(px - Math.sqrt(pr * pr - dy * dy), py + dy); ctx.lineTo(px + Math.sqrt(pr * pr - dy * dy), py + dy); ctx.stroke(); }
  } };
