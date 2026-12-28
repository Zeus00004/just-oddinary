const THUMB = { lines: [['HOW DO ALL', C.white], ['PHONES', C.cyan], ['HIT MIDNIGHT', C.white], ['AT ONCE?', C.amber]], body: C.coral,
  prop(ctx) {
    const x = 820, y = 1520;
    // firework bursts behind
    [[680, 1330, '#FF4A4A'], [970, 1390, '#5BE38A'], [880, 1260, '#FFD84A']].forEach(([bx, by, col]) => {
      bloom(ctx, bx, by, 260, col, 0.45); ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let k = 0; k < 20; k++) { const an = k / 20 * 6.283; ctx.beginPath(); ctx.moveTo(bx + Math.cos(an) * 60, by + Math.sin(an) * 60); ctx.lineTo(bx + Math.cos(an) * 130, by + Math.sin(an) * 130); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx + Math.cos(an) * 142, by + Math.sin(an) * 142, 7, 0, 7); ctx.fill(); } ctx.restore(); });
    // phone
    bloom(ctx, x, y, 420, C.cyan, 0.45);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.08);
    rr(ctx, -150, -260, 300, 520, 44); ctx.fillStyle = '#121C2C'; ctx.fill(); ctx.strokeStyle = '#4A6080'; ctx.lineWidth = 8; ctx.stroke();
    rr(ctx, -132, -242, 264, 484, 30); const g = ctx.createLinearGradient(0, -242, 0, 242); g.addColorStop(0, '#1F3A5E'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fill();
    ctx.shadowColor = C.amber; ctx.shadowBlur = 30; ctx.fillStyle = C.white; ctx.font = `700 92px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('00:00', 0, -20);
    ctx.shadowBlur = 0; ctx.fillStyle = C.amber; ctx.font = `700 36px ${FONT}`; ctx.fillText('JAN 1', 0, 60);
    ctx.restore();
  } };
