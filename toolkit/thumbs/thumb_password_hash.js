const THUMB = { lines: [['DOES THIS SITE', C.white], ['KNOW YOUR', C.white], ['PASSWORD?', C.cyan], ['NOPE.', C.amber]], body: C.mustard,
  prop(ctx) {
    const x = 830, y = 1500; bloom(ctx, x, y, 420, C.cyan, 0.3);
    ctx.save(); ctx.strokeStyle = C.slate2; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - 110, 110, Math.PI, 0); ctx.lineTo(x + 110, y - 40); ctx.moveTo(x - 110, y - 110); ctx.lineTo(x - 110, y - 40); ctx.stroke(); ctx.restore();
    rr(ctx, x - 180, y - 40, 360, 300, 40); ctx.fillStyle = C.slate; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y + 80, 34, 0, 7); ctx.fill(); ctx.fillRect(x - 12, y + 90, 24, 80);
    const r = mulberry(7), ch = 'a9f3e1c07b5d28e4';
    ctx.font = `700 44px ${FONT}`; ctx.textAlign = 'center';
    for (let i = 0; i < 4; i++) { let s = ''; for (let k = 0; k < 8; k++) s += ch[Math.floor(r() * ch.length)];
      ctx.fillStyle = hexA(C.cyan, 0.85 - i * 0.18); ctx.fillText(s, x, y + 330 + i * 60); }
  } };
