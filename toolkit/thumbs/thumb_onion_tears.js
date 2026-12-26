const THUMB = { lines: [['WHY DO', C.white], ['ONIONS', C.cyan], ['MAKE YOU', C.white], ['CRY?', C.amber]], body: C.coral, mood: 'sad',
  prop(ctx) {
    const x = 800, y = 1560, r = 190;
    // stinging gas rising
    for (let k = 0; k < 7; k++) { const gx = 720 + Math.sin(k * 1.7) * 90, gy = 1300 - k * 30, gr = 90 + k * 12;
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr); g.addColorStop(0, 'rgba(216,232,106,0.35)'); g.addColorStop(1, 'rgba(216,232,106,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.fill(); }
    bloom(ctx, x, y, 480, C.violet, 0.45);
    ctx.save(); ctx.translate(x, y);
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1); g.addColorStop(0, '#E2A07E'); g.addColorStop(0.6, '#B9785A'); g.addColorStop(1, '#7E3F62');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -r * 1.35); ctx.bezierCurveTo(r * 0.3, -r * 0.9, r * 1.1, -r * 0.6, r, r * 0.1);
    ctx.bezierCurveTo(r * 0.9, r * 0.8, r * 0.4, r, 0, r); ctx.bezierCurveTo(-r * 0.4, r, -r * 0.9, r * 0.8, -r, r * 0.1); ctx.bezierCurveTo(-r * 1.1, -r * 0.6, -r * 0.3, -r * 0.9, 0, -r * 1.35); ctx.fill();
    ctx.strokeStyle = 'rgba(60,20,40,0.35)'; ctx.lineWidth = 6; for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.moveTo(0, -r * 1.25); ctx.quadraticCurveTo(k * r * 1.6, 0, 0, r * 0.98); ctx.stroke(); }
    ctx.restore();
    // tear drops
    for (const [tx, ty, s] of [[600, 1250, 1.3], [990, 1300, 1], [620, 1420, 0.8]]) { bloom(ctx, tx, ty, 80 * s, '#7FD8FF', 0.6); ctx.fillStyle = '#7FD8FF';
      ctx.beginPath(); ctx.moveTo(tx, ty - 40 * s); ctx.quadraticCurveTo(tx + 26 * s, ty + 6 * s, tx, ty + 26 * s); ctx.quadraticCurveTo(tx - 26 * s, ty + 6 * s, tx, ty - 40 * s); ctx.fill(); }
  } };
