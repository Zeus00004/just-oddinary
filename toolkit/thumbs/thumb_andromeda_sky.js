const THUMB = { lines: [['WHAT IF', C.white], ['ANDROMEDA', C.cyan], ['FILLED', C.white], ['THE SKY?', C.amber]], body: C.coral, mood: 'o',
  prop(ctx) {
    const x = 810, y = 1480, R = 430;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.45); ctx.scale(1, 0.45);
    bloom(ctx, 0, 0, R * 1.3, '#C8B8FF', 0.4); bloom(ctx, 0, 0, R * 0.5, '#FFE3B8', 0.95);
    const r = mulberry(77);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 500; i++) { const th = i / 500 * 9.5, rad = 0.06 + 0.94 * th / 9.5, sp = (r() - 0.5) * 0.35 * (0.3 + rad), an = th * 0.62 + k * Math.PI + sp;
      ctx.globalAlpha = (0.4 + 0.6 * r()) * (1 - rad * 0.4); ctx.fillStyle = r() > 0.93 ? '#FFB3D1' : rad < 0.3 ? '#FFE3B8' : '#C8B8FF';
      ctx.beginPath(); ctx.arc(Math.cos(an) * (rad + sp * 0.4) * R, Math.sin(an) * (rad + sp * 0.4) * R, 2 + r() * 3.5, 0, 7); ctx.fill(); }
    ctx.restore();
  } };
