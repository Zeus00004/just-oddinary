const THUMB = { lines: [['HOW DOES A', C.white], ['PHONE READ', C.cyan], ['YOUR', C.white], ['FINGER?', C.amber]], body: C.teal, mood: 'o',
  prop(ctx) {
    const x = 820, y = 1520;
    bloom(ctx, x, y, 420, C.amber, 0.5);
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.25); ctx.beginPath(); ctx.ellipse(0, 0, 220, 300, 0, 0, 7); ctx.clip();
    ctx.strokeStyle = '#FFC46E'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 20;
    for (let k = 1; k < 14; k++) { const r = k * 24; ctx.beginPath(); ctx.ellipse(8 * Math.sin(k), -20 + k * 2, r * 0.78, r, 0.1 * Math.sin(k * 0.7), 0.35 + 0.1 * (k % 3), Math.PI * 2 - 0.1 * (k % 4)); ctx.stroke(); }
    ctx.restore();
    // scan line
    ctx.save(); ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40; ctx.fillRect(x - 280, y + 20, 560, 10); ctx.restore();
  } };
