const THUMB = { lines: [['HOW DO', C.white], ['SWITCHES', C.cyan], ['MAKE YOUR', C.white], ['PHONE THINK?', C.amber]], body: C.teal, mood: 'o',
  prop(ctx) {
    const cx = 850, cy = 1570, s = 330;
    bloom(ctx, cx, cy, 560, C.cyan, 0.45);
    ctx.fillStyle = '#9AA8BE';
    for (let k = 0; k < 8; k++) { const p = -s / 2 + s * (k + 0.5) / 8 - 9;
      ctx.fillRect(cx + p, cy - s / 2 - 44, 18, 44); ctx.fillRect(cx + p, cy + s / 2, 18, 44); ctx.fillRect(cx - s / 2 - 44, cy + p, 44, 18); ctx.fillRect(cx + s / 2, cy + p, 44, 18); }
    rr(ctx, cx - s / 2, cy - s / 2, s, s, 22); ctx.fillStyle = '#121C2C'; ctx.fill();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore();
    const n = 10, c = s * 0.86 / n, r = mulberry(8);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const on = r() < 0.5, amb = r() < 0.18;
      ctx.save(); ctx.fillStyle = on ? (amb ? C.amber : C.cyan) : '#22324A'; if (on) { ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14; }
      ctx.fillRect(cx - s * 0.43 + i * c + c * 0.15, cy - s * 0.43 + j * c + c * 0.15, c * 0.7, c * 0.7); ctx.restore(); }
    // big 1 / 0
    tkText(ctx, '1', 660, 1250, 140, C.cyan, { glow: C.cyan, align: 'center' });
    tkText(ctx, '0', 1010, 1250, 120, hexA(C.white, 0.6), { align: 'center' });
  } };
