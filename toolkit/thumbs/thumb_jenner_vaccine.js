const THUMB = { lines: [['HOW DID', C.white], ['MILKMAIDS', C.cyan], ['BEAT', C.white], ['SMALLPOX?', C.amber]], body: C.teal,
  prop(ctx) {
    const x = 800, y = 1660, s = 1.2;
    bloom(ctx, x, y - 150, 560, C.amber, 0.32);
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 10; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40; ctx.beginPath(); ctx.ellipse(x, y - 150, 300, 260, 0, 0, 7); ctx.stroke(); ctx.restore();
    // red specks bouncing off the shield
    const r = mulberry(6); for (let k = 0; k < 9; k++) { const a = -2.8 + r() * 2.2, d = 300 + r() * 40, gx = x + Math.cos(a) * d, gy = y - 150 + Math.sin(a) * d * 0.9;
      bloom(ctx, gx, gy, 50, '#FF5A4A', 0.5); ctx.fillStyle = '#FF5A4A'; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, 7); ctx.fill(); }
    ctx.save(); ctx.translate(x - 20, y); ctx.scale(-s, s);
    ctx.fillStyle = '#3A3530'; for (const lx of [-90, -60, 60, 90]) { rr(ctx, lx - 12, -110, 24, 110, 10); ctx.fill(); }
    ctx.fillStyle = '#CFC6B4'; rr(ctx, -130, -230, 260, 140, 60); ctx.fill();
    ctx.fillStyle = '#3A3530'; ctx.beginPath(); ctx.ellipse(-40, -190, 46, 30, 0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(60, -130, 36, 22, -0.2, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(150, -230); ctx.rotate(0.25);
    ctx.fillStyle = '#CFC6B4'; rr(ctx, -40, -40, 90, 110, 36); ctx.fill(); ctx.fillStyle = '#E8B8A8'; rr(ctx, -32, 40, 76, 40, 18); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-8, 5, 7, 0, 7); ctx.arc(28, 5, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#CFC6B4'; ctx.beginPath(); ctx.ellipse(-52, -24, 24, 12, -0.4, 0, 7); ctx.ellipse(62, -24, 24, 12, 0.4, 0, 7); ctx.fill();
    ctx.strokeStyle = '#EDE6D6'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -38); ctx.lineTo(-32, -62); ctx.moveTo(30, -38); ctx.lineTo(42, -62); ctx.stroke();
    ctx.restore(); ctx.restore();
    // milk pail
    const px = 640, py = 1700; ctx.fillStyle = '#8A96A8'; ctx.beginPath(); ctx.moveTo(px - 60, py - 110); ctx.lineTo(px + 60, py - 110); ctx.lineTo(px + 46, py); ctx.lineTo(px - 46, py); ctx.fill();
    ctx.strokeStyle = '#8A96A8'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(px, py - 106, 56, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#F4F0E6'; ctx.beginPath(); ctx.ellipse(px, py - 110, 58, 12, 0, 0, 7); ctx.fill();
  } };
