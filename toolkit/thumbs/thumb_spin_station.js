const THUMB = { lines: [['WHAT IF', C.white], ['SPINNING', C.cyan], ['WAS YOUR', C.white], ['GRAVITY?', C.amber]], body: C.coral, mood: 'o',
  prop(ctx) {
    const cx = 790, cy = 1440, R = 215, ry = 105;
    bloom(ctx, cx, cy, 480, C.cyan, 0.35);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.35);
    ctx.strokeStyle = '#8F9DB3'; ctx.lineWidth = 16; for (let k = 0; k < 4; k++) { const a = 0.4 + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * ry); ctx.stroke(); }
    ctx.strokeStyle = '#C9D3E0'; ctx.lineWidth = 46; ctx.beginPath(); ctx.ellipse(0, 0, R, ry, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.beginPath(); ctx.ellipse(0, 0, R + 26, ry + 26, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.shadowBlur = 0;
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; ctx.fillStyle = hexA(C.amber, Math.sin(a) > 0 ? 1 : 0.5); ctx.fillRect(Math.cos(a) * R - 7, Math.sin(a) * ry - 5, 14, 10); }
    bloom(ctx, 0, 0, 80, C.cyan, 0.6); ctx.fillStyle = '#E4ECF6'; ctx.beginPath(); ctx.ellipse(0, 0, 34, 26, 0, 0, 7); ctx.fill();
    // spin arrow
    ctx.strokeStyle = C.amber; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 24; ctx.beginPath(); ctx.ellipse(0, 0, R + 80, ry + 70, 0, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke();
    const a = Math.PI * 0.8, x = Math.cos(a) * (R + 80), y = Math.sin(a) * (ry + 70); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(x - 40, y - 14); ctx.lineTo(x + 18, y - 40); ctx.lineTo(x + 12, y + 28); ctx.fill();
    ctx.restore();
  } };
