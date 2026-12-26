const THUMB = { lines: [['WHAT IF YOU', C.white], ['FELL', C.cyan], ['THROUGH', C.white], ['THE EARTH?', C.amber]], body: C.mustard,
  prop(ctx) {
    const x = 810, y = 1530, R = 300;
    bloom(ctx, x, y, R * 1.8, C.coral, 0.35);
    ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = '#2F6B8E'; ctx.fill();
    let g = ctx.createRadialGradient(x, y, R * 0.55, x, y, R * 0.96); g.addColorStop(0, '#C2552E'); g.addColorStop(1, '#6E2C1E'); ctx.beginPath(); ctx.arc(x, y, R * 0.96, 0, 7); ctx.fillStyle = g; ctx.fill();
    g = ctx.createRadialGradient(x, y, R * 0.2, x, y, R * 0.55); g.addColorStop(0, '#F2A64A'); g.addColorStop(1, '#D06A2A'); ctx.beginPath(); ctx.arc(x, y, R * 0.55, 0, 7); ctx.fillStyle = g; ctx.fill();
    bloom(ctx, x, y, R * 0.7, C.amber, 0.6); ctx.beginPath(); ctx.arc(x, y, R * 0.2, 0, 7); ctx.fillStyle = '#FFE3A0'; ctx.fill();
    ctx.fillStyle = '#05080E'; ctx.fillRect(x - 22, y - R - 10, 44, 2 * R + 20);
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(x - 22, y - R); ctx.lineTo(x - 22, y + R); ctx.moveTo(x + 22, y - R); ctx.lineTo(x + 22, y + R); ctx.stroke(); ctx.restore();
    const fy = y - 120; bloom(ctx, x, fy - 40, 120, C.cyan, 0.6);
    figure(ctx, x, fy, { s: 0.3, body: C.mustard, rim: C.cyan, mood: 'o', armL: [-120, -100], armR: [-60, -80] });
    for (let k = 1; k < 6; k++) { ctx.globalAlpha = 0.6 - k * 0.1; ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(x, fy - 120 - k * 26, 7, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  } };
