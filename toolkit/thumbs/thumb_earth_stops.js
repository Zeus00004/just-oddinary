const THUMB = { lines: [['WHAT IF', C.white], ['EARTH', C.cyan], ['STOPPED', C.white], ['SPINNING?', C.amber]], body: C.coral,
  prop(ctx) {
    const x = 780, y = 1510, R = 230;
    bloom(ctx, x - 300, y, 500, C.amber, 0.5); bloom(ctx, x, y, R * 1.8, C.cyan, 0.3);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const og = ctx.createRadialGradient(x - 80, y - 80, 20, x, y, R * 1.1); og.addColorStop(0, '#4A8AD0'); og.addColorStop(1, '#16386A'); ctx.fillStyle = og; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.fillStyle = '#8A7A4A'; for (const [u, v, w, h] of [[-0.4, -0.3, 0.35, 0.25], [0.2, 0.1, 0.3, 0.4], [-0.1, 0.55, 0.3, 0.15], [0.55, -0.45, 0.2, 0.2]]) { ctx.beginPath(); ctx.ellipse(x + u * R, y + v * R, w * R, h * R, 0.3, 0, 7); ctx.fill(); }
    const dg = ctx.createLinearGradient(x - R, 0, x + R, 0); dg.addColorStop(0, 'rgba(255,122,58,0.55)'); dg.addColorStop(0.48, 'rgba(255,122,58,0.12)'); dg.addColorStop(0.52, 'rgba(10,22,48,0.55)'); dg.addColorStop(1, 'rgba(10,22,48,0.8)');
    ctx.fillStyle = dg; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.restore();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke();
    // a spin arrow that has ground to a halt
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(x, y, R + 50, 60, -0.12, 0.25, Math.PI - 0.6); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.coral; ctx.shadowColor = '#000'; ctx.shadowBlur = 30; rr(ctx, x - 60, y - 75, 44, 150, 12); ctx.fill(); rr(ctx, x + 16, y - 75, 44, 150, 12); ctx.fill(); ctx.shadowBlur = 0;
  } };
