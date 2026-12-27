const THUMB = { lines: [['WHAT IF', C.white], ['1 YEAR', C.cyan], ['FOR YOU IS', C.white], ['10 ON EARTH?', C.amber]], body: C.teal,
  prop(ctx) {
    // star streaks
    const r = mulberry(9); ctx.save(); ctx.strokeStyle = '#BFD4FF'; ctx.lineCap = 'round';
    for (let i = 0; i < 40; i++) { const x = 560 + r() * 520, y = 1170 + r() * 720, l = 60 + r() * 160; ctx.globalAlpha = 0.3 + r() * 0.5; ctx.lineWidth = 2 + r() * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l, y + l * 0.45); ctx.stroke(); }
    ctx.restore();
    // ship flying up-right
    ctx.save(); ctx.translate(850, 1600); ctx.rotate(-0.42); ctx.scale(0.92, 0.92);
    bloom(ctx, -200, 0, 260, C.amber, 0.8); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.moveTo(-150, -26); ctx.lineTo(-300, 0); ctx.lineTo(-150, 26); ctx.fill();
    ctx.fillStyle = '#5A6678'; ctx.beginPath(); ctx.moveTo(-120, -45); ctx.lineTo(-175, -100); ctx.lineTo(-150, -40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, 45); ctx.lineTo(-175, 100); ctx.lineTo(-150, 40); ctx.fill();
    const g = ctx.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#EEF3FA'); g.addColorStop(1, '#7F8A9B');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-150, -48); ctx.lineTo(80, -48); ctx.quadraticCurveTo(190, -40, 210, 0); ctx.quadraticCurveTo(190, 40, 80, 48); ctx.lineTo(-150, 48); ctx.closePath(); ctx.fill();
    for (const wx of [-60, 10, 80]) { bloom(ctx, wx, 0, 40, C.cyan, 0.6); ctx.fillStyle = '#BFF4FF'; ctx.beginPath(); ctx.arc(wx, 0, 15, 0, 7); ctx.fill(); }
    ctx.restore();
    // a clock spinning fast
    const cx = 700, cy = 1260, R = 85;
    bloom(ctx, cx, cy, 240, C.cyan, 0.4); ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.stroke(); ctx.restore();
    ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, R - 22, -1.6, 1.6); ctx.stroke();
    ctx.strokeStyle = C.white; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 40, cy + 40); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 55); ctx.stroke();
  } };
