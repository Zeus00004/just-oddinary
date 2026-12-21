const THUMB = { lines: [['IN 1895,', C.white], ['SOMETHING', C.cyan], ['INVISIBLE', C.white], ['GOT OUT...', C.amber]], body: C.mustard, mood: 'o',
  top: '#060A12', bot: '#0F1A2A',
  prop(ctx) {
    const GRN = '#8CFFA0', x = 640, y = 1200, w = 400, h = 600;
    bloom(ctx, x + w / 2, y + h / 2, 560, GRN, 0.45);
    rr(ctx, x - 22, y - 22, w + 44, h + 44, 16); ctx.fillStyle = '#2B2420'; ctx.fill();
    const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 40, x + w / 2, y + h / 2, 380); g.addColorStop(0, '#B8FFC4'); g.addColorStop(1, '#3FB860');
    rr(ctx, x, y, w, h, 10); ctx.fillStyle = g; ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, 10); ctx.clip(); ctx.translate(x + w / 2 + 10, y + 380); ctx.scale(1.05, 1.05);
    ctx.fillStyle = hexA('#1F4A2A', 0.4);
    const F = [[-78, -40, 150, 0.28], [-34, -60, 205, 0.08], [10, -64, 220, 0], [54, -58, 200, -0.08], [-120, 40, 130, 0.9]];
    rr(ctx, -105, -60, 200, 230, 60); ctx.fill(); rr(ctx, -80, 120, 150, 260, 40); ctx.fill();
    for (const [fx, fy, len, rot] of F) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(-rot); rr(ctx, -21, -len, 42, len + 20, 21); ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = '#0F2416'; ctx.lineCap = 'round';
    for (const [fx, fy, len, rot] of F) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(-rot); ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(fx > -100 ? -fx * 0.45 : 40, 150 - fy); ctx.stroke();
      const n = fx < -100 ? 2 : 3; let yy = -6; for (let k = 0; k < n; k++) { const l = (len - 24) / n; ctx.lineWidth = 12 - k * 2; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(0, yy - l + 10); ctx.stroke(); yy -= l; } ctx.restore(); }
    ctx.restore();
  } };
