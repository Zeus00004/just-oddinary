const THUMB = { lines: [['WHY DOES', C.white], ['YOUR VOICE', C.cyan], ['SOUND SO', C.white], ['WEIRD?', C.amber]], body: C.coral, mood: 'worry',
  prop(ctx) {
    const x = 840, y = 1470; bloom(ctx, x, y, 460, C.cyan, 0.3);
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.9 - i * 0.2; ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(x - 60, y, 190 + i * 70, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(x + 40, y); ctx.rotate(0.12);
    rr(ctx, -120, -230, 240, 460, 36); ctx.fillStyle = '#1C2A3E'; ctx.fill(); ctx.strokeStyle = '#4A5A70'; ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, -100, -205, 200, 410, 22); ctx.fillStyle = '#12243A'; ctx.fill();
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(0, -120, 34, 0, 7); ctx.shadowColor = C.coral; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-12, -140); ctx.lineTo(18, -120); ctx.lineTo(-12, -100); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16;
    for (let i = 0; i < 9; i++) { const h = [30, 70, 110, 60, 140, 90, 50, 100, 40][i]; ctx.beginPath(); ctx.moveTo(-80 + i * 20, 40 - h / 2); ctx.lineTo(-80 + i * 20, 40 + h / 2); ctx.stroke(); }
    ctx.restore();
  } };
