const THUMB = { lines: [['IMAGINE', C.white], ['16 SUNRISES', C.cyan], ['EVERY', C.white], ['DAY', C.amber]], body: C.mustard,
  prop(ctx) {
    const wx = 830, wy = 1460, WR = 230;
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, WR, 0, 7); ctx.clip(); ctx.fillStyle = '#02050B'; ctx.fillRect(wx - WR, wy - WR, WR * 2, WR * 2);
    const ex = wx, ey = wy + 1040, ER = 1000;
    const g = ctx.createRadialGradient(ex, ey - ER, 40, ex, ey, ER); g.addColorStop(0, '#3A8AD8'); g.addColorStop(0.5, '#1E5A9A'); g.addColorStop(1, '#0E2E58');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, ER, 0, 7); ctx.fill();
    ctx.strokeStyle = '#FF9A4A'; ctx.lineWidth = 16; ctx.shadowColor = '#FF9A4A'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(ex, ey, ER + 8, -Math.PI / 2 - 0.3, -Math.PI / 2 + 0.1); ctx.stroke(); ctx.shadowBlur = 0;
    const sx = wx - 70, sy = ey - ER - 6; bloom(ctx, sx, sy, 380, '#FFD9A0', 0.95); bloom(ctx, sx, sy, 120, '#FFFFFF', 1);
    ctx.globalAlpha = 0.6; ctx.strokeStyle = '#FFF3D6'; ctx.lineWidth = 5; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * 300, sy + Math.sin(a) * 300); ctx.stroke(); }
    ctx.restore();
    ctx.lineWidth = 40; ctx.strokeStyle = '#2E3E56'; ctx.beginPath(); ctx.arc(wx, wy, WR + 18, 0, 7); ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(wx, wy, WR + 40, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; ctx.fillStyle = '#5A6A80'; ctx.beginPath(); ctx.arc(wx + Math.cos(a) * (WR + 18), wy + Math.sin(a) * (WR + 18), 7, 0, 7); ctx.fill(); }
  } };
