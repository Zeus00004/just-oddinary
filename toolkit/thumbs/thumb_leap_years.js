const THUMB = { lines: [['WHY DOES', C.white], ['FEBRUARY', C.cyan], ['GET A', C.white], ['29TH?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 610, y = 1260, w = 400, h = 520;
    bloom(ctx, x + w / 2, y + h / 2, 560, C.cyan, 0.45);
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(0.06);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; rr(ctx, -w / 2, -h / 2, w, h, 30); ctx.fillStyle = '#E9EDF3'; ctx.fill(); ctx.shadowBlur = 0;
    ctx.save(); rr(ctx, -w / 2, -h / 2, w, h, 30); ctx.clip(); ctx.fillStyle = '#2F6FA8'; ctx.fillRect(-w / 2, -h / 2, w, 110); ctx.restore();
    ctx.font = `700 64px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('FEB', 0, -h / 2 + 58);
    ctx.shadowColor = C.cyan; ctx.shadowBlur = 50; rr(ctx, -130, -100, 260, 280, 36); ctx.fillStyle = C.cyan; ctx.fill(); ctx.shadowBlur = 0;
    ctx.font = `400 230px ${DISP}`; ctx.fillStyle = C.ink; ctx.fillText('29', 0, 48);
    ctx.restore();
  } };
