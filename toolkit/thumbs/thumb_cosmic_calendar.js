const THUMB = { lines: [['IF ALL OF TIME', C.white], ['WAS ONE YEAR,', C.cyan], ['WHEN DID', C.white], ['WE ARRIVE?', C.amber]], body: C.violet,
  prop(ctx) {
    // calendar page: DEC 31
    const px = 640, py = 1170, pw = 380, ph = 300;
    bloom(ctx, px + pw / 2, py + ph / 2, 420, C.amber, 0.3);
    ctx.save(); ctx.translate(px + pw / 2, py + ph / 2); ctx.rotate(0.06); ctx.translate(-(px + pw / 2), -(py + ph / 2));
    rr(ctx, px, py, pw, ph, 26); ctx.fillStyle = '#EEF3FA'; ctx.fill();
    rr(ctx, px, py, pw, 90, 26); ctx.fillStyle = C.coral; ctx.fill(); ctx.fillRect(px, py + 60, pw, 30);
    ctx.font = `400 70px ${DISP}`; ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('DEC', px + pw / 2, py + 72);
    ctx.font = `400 190px ${DISP}`; ctx.fillStyle = C.ink; ctx.fillText('31', px + pw / 2, py + 272);
    ctx.restore();
    // clock near midnight
    const x = 830, y = 1715, R = 185;
    bloom(ctx, x, y, R * 2.1, C.cyan, 0.45);
    ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fillStyle = '#132238'; ctx.fill();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 - Math.PI / 2; ctx.strokeStyle = C.white; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (R - 40), y + Math.sin(a) * (R - 40)); ctx.lineTo(x + Math.cos(a) * (R - 18), y + Math.sin(a) * (R - 18)); ctx.stroke(); }
    ctx.fillStyle = hexA(C.amber, 0.35); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 30, -Math.PI / 2 - 0.35, -Math.PI / 2); ctx.closePath(); ctx.fill();
    const hand = (an, len, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * len, y + Math.sin(an) * len); ctx.stroke(); };
    hand(-Math.PI / 2 - 0.05, R * 0.5, 20, C.white); hand(-Math.PI / 2 - 0.35, R * 0.8, 12, C.amber);
    ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fillStyle = C.amber; ctx.fill();
  } };
