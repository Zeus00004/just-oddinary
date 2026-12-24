const THUMB = { lines: [['WHY IS THERE', C.white], ['RADIOACTIVE', C.cyan], ['METAL IN', C.white], ['YOUR ALARM?', C.amber]], body: C.teal,
  prop(ctx) {
    const x = 800, y = 1330, s = 1.9;
    // smoke curling up from below
    ctx.save(); for (let k = 0; k < 7; k++) { ctx.globalAlpha = 0.28; ctx.fillStyle = '#8A94A6'; ctx.beginPath(); ctx.ellipse(700 + (k % 3) * 120, 1880 - k * 75, 120 - k * 6, 60, 0.2 * k, 0, 7); ctx.fill(); } ctx.restore();
    bloom(ctx, x, y + 60, 520, '#B8FF7A', 0.35);
    ctx.fillStyle = '#AEB8C6'; ctx.beginPath(); ctx.ellipse(x, y, 120 * s, 24 * s, 0, 0, 7); ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + 80 * s); g.addColorStop(0, '#EEF3FA'); g.addColorStop(1, '#7F8A9B');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 110 * s, 80 * s, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(40,50,70,0.5)'; ctx.lineWidth = 7; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(x + k * 40, y + 24); ctx.lineTo(x + k * 40, y + 66); ctx.stroke(); }
    bloom(ctx, x + 110, y + 90, 90, '#FF4A3A', 0.9); ctx.fillStyle = '#FF6A5A'; ctx.beginPath(); ctx.arc(x + 110, y + 90, 12, 0, 7); ctx.fill();
    // the glowing speck, magnified in a lens
    const lx = 830, ly = 1660, R = 130;
    ctx.save(); ctx.strokeStyle = '#C8D0DC'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(lx - 80, ly - 80); ctx.lineTo(x - 20, y + 140); ctx.stroke();
    ctx.fillStyle = '#0A1220'; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 7); ctx.fill(); ctx.stroke();
    bloom(ctx, lx, ly, 200, '#B8FF7A', 0.9); ctx.fillStyle = '#F4FFE8'; ctx.beginPath(); ctx.arc(lx, ly, 16, 0, 7); ctx.fill();
    ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; const r = mulberry(4);
    for (let i = 0; i < 12; i++) { const a = r() * 7, d1 = 30 + r() * 20, d2 = d1 + 30 + r() * 40; ctx.beginPath(); ctx.moveTo(lx + Math.cos(a) * d1, ly + Math.sin(a) * d1); ctx.lineTo(lx + Math.cos(a) * d2, ly + Math.sin(a) * d2); ctx.stroke(); }
    ctx.restore();
  } };
