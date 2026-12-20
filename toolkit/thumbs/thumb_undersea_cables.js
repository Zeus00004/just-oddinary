const THUMB = { lines: [['HOW DOES', C.white], ['THE INTERNET', C.cyan], ['CROSS THE', C.white], ['OCEAN?', C.amber]], body: C.teal,
  prop(ctx) {
    ctx.save(); ctx.beginPath(); ctx.rect(560, 1150, 520, 770); ctx.clip();
    bloom(ctx, 820, 1780, 420, '#1E5A9A', 0.35);
    ctx.fillStyle = '#131E2A'; ctx.beginPath(); ctx.moveTo(560, 1820); ctx.quadraticCurveTo(820, 1760, 1080, 1800); ctx.lineTo(1080, 1920); ctx.lineTo(560, 1920); ctx.fill();
    ctx.lineCap = 'round'; ctx.strokeStyle = '#34475F'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(540, 1800); ctx.quadraticCurveTo(800, 1740, 1100, 1770); ctx.stroke();
    ctx.strokeStyle = '#7FF0FF'; ctx.lineWidth = 8; ctx.shadowColor = '#7FF0FF'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(540, 1790); ctx.quadraticCurveTo(800, 1730, 1100, 1760); ctx.stroke(); ctx.shadowBlur = 0;
    bloom(ctx, 700, 1772, 160, '#7FF0FF', 0.8); ctx.fillStyle = '#F4FDFF'; ctx.beginPath(); ctx.arc(700, 1772, 16, 0, 7); ctx.fill();
    ctx.restore();
    const cx = 830, cy = 1420, R = 200; bloom(ctx, cx, cy, 420, C.cyan, 0.3);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = '#141C28'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.stroke(); ctx.shadowBlur = 0;
    for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; ctx.fillStyle = '#5A6A80'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 160, cy + Math.sin(a) * 160, 20, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.arc(cx, cy, 132, 0, 7); ctx.fillStyle = '#B87333'; ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, 114, 0, 7); ctx.fillStyle = '#0E1622'; ctx.fill();
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, x = cx + Math.cos(a) * 46, y = cy + Math.sin(a) * 46; bloom(ctx, x, y, 60, '#7FF0FF', 0.9); ctx.fillStyle = '#F4FDFF'; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); }
  } };
