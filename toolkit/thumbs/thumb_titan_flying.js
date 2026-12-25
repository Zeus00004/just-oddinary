const THUMB = { lines: [['COULD YOU', C.white], ['FLY', C.cyan], ['BY FLAPPING', C.white], ['YOUR ARMS?', C.amber]], body: C.mustard,
  prop(ctx) {
    const x = 820, y = 1600, R = 250;
    bloom(ctx, x, y, R * 2, '#E8913A', 0.5);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x - 80, y - 90, 20, x, y, R * 1.1); g.addColorStop(0, '#F2B25C'); g.addColorStop(0.6, '#C8742A'); g.addColorStop(1, '#6A3A18'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFE2A8'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(x, y - 120 + k * 120, R * 1.2, 40, 0, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(20,10,4,0.55)'; ctx.beginPath(); ctx.ellipse(x - 70, y - 120, 70, 34, 0.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x - 20, y - 70, 40, 18, 0.2, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = hexA('#FFE2A8', 0.6); ctx.lineWidth = 18; ctx.shadowColor = '#E8913A'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(x, y, R + 14, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    // a tiny winged flyer above the moon
    const fx = 790, fy = 1280; ctx.save(); ctx.fillStyle = hexA(C.amber, 0.95); ctx.shadowColor = C.amber; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx - 90, fy - 70, fx - 170, fy - 40); ctx.quadraticCurveTo(fx - 100, fy + 10, fx - 10, fy + 40); ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + 90, fy - 70, fx + 170, fy - 40); ctx.quadraticCurveTo(fx + 100, fy + 10, fx + 10, fy + 40); ctx.fill(); ctx.restore();
    ctx.fillStyle = C.mustard; rr(ctx, fx - 18, fy - 20, 36, 70, 14); ctx.fill(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(fx, fy - 46, 24, 0, 7); ctx.fill();
    ctx.strokeStyle = hexA('#DDEEFF', 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(fx, fy - 46, 32, 0, 7); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx - 8, fy + 48); ctx.lineTo(fx - 14, fy + 100); ctx.moveTo(fx + 8, fy + 48); ctx.lineTo(fx + 14, fy + 100); ctx.stroke();
  } };
