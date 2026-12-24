const THUMB = { lines: [['IF STARS ARE', C.white], ['EVERYWHERE', C.cyan], ['WHY IS NIGHT', C.white], ['DARK?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 810, y = 1470, R = 250, r = mulberry(12);
    bloom(ctx, x, y, 620, '#FFE7B0', 0.6);
    ctx.fillStyle = '#FFF8E8'; for (let i = 0; i < 420; i++) { const a = r() * 7, d = R + 20 + r() * 300; if (y + Math.sin(a) * d < 1170) continue; ctx.globalAlpha = 0.5 + r() * 0.5; ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + r() * 6, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#02040A'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.white; for (let i = 0; i < 7; i++) { const a = r() * 7, d = r() * R * 0.8; ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.5, 0, 7); ctx.fill(); }
  } };
