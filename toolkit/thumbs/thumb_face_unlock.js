const THUMB = { lines: [['HOW DOES', C.white], ['FACE UNLOCK', C.cyan], ['WORK IN', C.white], ['THE DARK?', C.amber]], body: C.coral, mood: 'o',
  top: '#05090F', bot: '#0E1A2C',
  prop(ctx) {
    const cx = 830, cy = 1380, rx = 175, ry = 215;
    bloom(ctx, cx, cy, 460, C.cyan, 0.28);
    // beam from the phone up to the face
    const g = ctx.createLinearGradient(0, 1800, 0, cy - ry); g.addColorStop(0, hexA('#C2304A', 0.55)); g.addColorStop(1, hexA('#C2304A', 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(810, 1700); ctx.lineTo(cx - rx - 30, cy - ry + 40); ctx.lineTo(cx + rx + 30, cy - ry + 40); ctx.lineTo(850, 1700); ctx.fill();
    ctx.fillStyle = '#0B111B'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.stroke(); ctx.shadowBlur = 0;
    const N = 18;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const u = -1 + 2 * i / N, v = -1 + 2 * j / N, r2 = u * u + v * v; if (r2 > 0.92) continue;
      const nose = Math.exp(-Math.pow(u / 0.17, 2) - Math.pow((v - 0.08) / 0.3, 2));
      const z = 0.6 * Math.sqrt(1 - r2) + 0.7 * nose;
      const x = cx + u * rx + z * 30, y = cy + v * ry;
      ctx.fillStyle = mix(C.cyan, '#FFFFFF', clamp(z * 0.6)); ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(x, y, 4.5 + z * 2.5, 0, 7); ctx.fill();
    }
    ctx.shadowBlur = 0;
    // phone
    ctx.save(); ctx.translate(830, 1790); ctx.rotate(-0.05);
    rr(ctx, -80, -100, 160, 300, 26); ctx.fillStyle = '#1C2A3E'; ctx.fill(); ctx.strokeStyle = '#4A5A70'; ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, -34, -94, 68, 18, 9); ctx.fillStyle = C.ink; ctx.fill();
    bloom(ctx, -14, -85, 50, '#FF4A66', 0.9); ctx.fillStyle = '#FF6A80'; ctx.beginPath(); ctx.arc(-14, -85, 6, 0, 7); ctx.fill();
    ctx.restore();
  } };
