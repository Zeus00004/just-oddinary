const THUMB = { lines: [['WHY ARE', C.white], ['FIREWORKS', C.cyan], ['SO MANY', C.white], ['COLOURS?', C.amber]], body: C.teal,
  prop(ctx) {
    const bursts = [[760, 1420, 190, '#FF4A4A'], [960, 1600, 150, '#4A7DFF'], [720, 1730, 130, '#5BE38A'], [940, 1310, 110, '#FFD84A']];
    for (const [x, y, R, col] of bursts) {
      bloom(ctx, x, y, R * 2.2, col, 0.45);
      ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.lineCap = 'round';
      const n = 26; for (let k = 0; k < n; k++) { const an = k / n * 6.283; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * R * 0.35, y + Math.sin(an) * R * 0.35); ctx.lineTo(x + Math.cos(an) * R, y + Math.sin(an) * R); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + Math.cos(an) * R * 1.08, y + Math.sin(an) * R * 1.08, 9, 0, 7); ctx.fill(); }
      bloom(ctx, x, y, R * 0.5, '#FFFFFF', 0.8); ctx.restore();
    }
  } };
