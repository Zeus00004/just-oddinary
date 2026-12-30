const THUMB = { lines: [['WHAT IF THE', C.white], ['ASTEROID', C.cyan], ['HAD', C.white], ['MISSED?', C.amber]], body: C.mustard,
  prop(ctx) {
    // Earth
    const gx = 860, gy = 1640, gr = 230;
    bloom(ctx, gx, gy, gr * 1.7, '#4FA8F0', 0.35);
    ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(gx - 80, gy - 80, 30, gx, gy, gr); g.addColorStop(0, '#3D7FC0'); g.addColorStop(1, '#173A66'); ctx.fillStyle = g; ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    ctx.fillStyle = '#3E7A4A'; ctx.beginPath(); ctx.ellipse(gx - 90, gy - 90, 100, 70, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(gx + 90, gy + 40, 80, 120, 0.2, 0, 7); ctx.fill();
    ctx.restore();
    // burning rock streaking past
    const x = 760, y = 1250, an = Math.atan2(140, -700);
    for (let k = 0; k < 16; k++) { const q = k / 16; bloom(ctx, x - Math.cos(an) * q * 420, y - Math.sin(an) * q * 420, 120 * (1 - q) + 30, k < 4 ? '#FFE2A8' : '#FF7A2E', 0.55 * (1 - q)); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, 62, 48, 0, 0, 7); ctx.fillStyle = '#5A4A40'; ctx.fill();
    ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 8; ctx.shadowColor = '#FF7A2E'; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore();
    // near-miss dashed path
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.setLineDash([24, 18]); ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.moveTo(700, 1262); ctx.quadraticCurveTo(560, 1300, 560, 1420); ctx.stroke(); ctx.restore();
  } };
