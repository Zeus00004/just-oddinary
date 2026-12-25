const THUMB = { lines: [['HOW DOES', C.white], ['STREAMING', C.cyan], ['SEND SO', C.white], ['LITTLE?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 600, y = 1260, w = 440, h = 300, cols = 6, rows = 4, tw = w / cols, th = h / rows;
    bloom(ctx, x + w / 2, y + h / 2, 520, C.cyan, 0.35);
    ctx.save(); ctx.shadowColor = C.cyan; ctx.shadowBlur = 50; rr(ctx, x - 16, y - 16, w + 32, h + 32, 20); ctx.fillStyle = '#0A0F18'; ctx.fill(); ctx.restore();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#14204A'); g.addColorStop(1, '#5A3A6A'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    bloom(ctx, x + 350, y + 70, 90, '#FFF1D0', 0.6); ctx.fillStyle = '#FFF4DC'; ctx.beginPath(); ctx.arc(x + 350, y + 70, 24, 0, 7); ctx.fill();
    ctx.fillStyle = '#16142E'; ctx.beginPath(); ctx.moveTo(x, y + h); for (let k = 0; k <= w; k += 20) ctx.lineTo(x + k, y + 220 - 14 * Math.sin(k * 0.02)); ctx.lineTo(x + w, y + h); ctx.fill();
    ion(ctx, x + 160, y + 200, 22, { body: C.coral, rim: C.amber, look: 0.8, glowA: 0.4 });
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const chg = Math.abs(i - 2) <= 0 && Math.abs(j - 2.5) <= 1; const tx = x + i * tw, ty = y + j * th;
      if (!chg) { ctx.fillStyle = 'rgba(20,28,42,0.55)'; ctx.fillRect(tx, ty, tw, th); ctx.strokeStyle = 'rgba(150,170,200,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2); }
      else { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.strokeRect(tx + 3, ty + 3, tw - 6, th - 6); ctx.restore(); } }
    // a thin stream of data trickling in
    for (let k = 0; k < 7; k++) { const yy = 1640 + k * 0, xx = 640 + k * 60; bloom(ctx, xx, 1700, 30, C.cyan, 0.8); ctx.fillStyle = C.white; ctx.fillRect(xx - 8, 1692, 16, 16); }
    ctx.strokeStyle = hexA(C.cyan, 0.4); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(600, 1700); ctx.lineTo(1060, 1700); ctx.stroke();
  } };
