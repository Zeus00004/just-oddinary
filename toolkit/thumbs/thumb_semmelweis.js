const THUMB = { lines: [['WHY DID', C.white], ['DOCTORS', C.cyan], ['REFUSE TO', C.white], ['WASH HANDS?', C.amber]], body: C.coral, top: '#14110E', bot: '#22180F',
  prop(ctx) {
    bloom(ctx, 830, 1520, 460, C.amber, 0.25);
    ctx.fillStyle = '#B9C6D4'; ctx.beginPath(); ctx.ellipse(830, 1560, 250, 60, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(580, 1560); ctx.quadraticCurveTo(600, 1760, 830, 1770); ctx.quadraticCurveTo(1060, 1760, 1080, 1560); ctx.fill();
    ctx.fillStyle = '#4FA8C8'; ctx.beginPath(); ctx.ellipse(830, 1565, 220, 44, 0, 0, 7); ctx.fill();
    const r = mulberry(9); for (let i = 0; i < 9; i++) { const x = 620 + r() * 420, y = 1200 + r() * 260, s = 24 + r() * 26;
      bloom(ctx, x, y, s * 3, '#8BE05A', 0.35); ctx.fillStyle = '#8BE05A'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
      ctx.strokeStyle = '#8BE05A'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = k * 1.05; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s); ctx.lineTo(x + Math.cos(a) * s * 1.5, y + Math.sin(a) * s * 1.5); ctx.stroke(); } }
  } };
