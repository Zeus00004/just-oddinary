const THUMB = { lines: [['A PAGE FOR', C.white], ['WEEKS', C.cyan], ['WITH NO', C.white], ['POWER?', C.amber]], body: C.violet,
  prop(ctx) {
    bloom(ctx, 800, 1480, 560, C.amber, 0.4);
    ctx.save(); ctx.translate(800, 1480); ctx.rotate(0.12);
    rr(ctx, -200, -280, 400, 560, 34); ctx.fillStyle = '#1C2433'; ctx.fill(); ctx.strokeStyle = '#4A5A72'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#D8D3C4'; ctx.fillRect(-168, -248, 336, 460);
    const r = mulberry(3); ctx.fillStyle = '#3A3F4A';
    for (let i = 0; i < 12; i++) { let x = -140; const end = i === 5 || i === 11 ? 20 : 140; while (x < end - 10) { const w = Math.min(end - x, 20 + r() * 60); rr(ctx, x, -225 + i * 36, w, 14, 7); ctx.fill(); x += w + 12; } }
    ctx.restore();
    // capsules spilling out of the corner
    const pts = [[620, 1240, 1], [690, 1190, 0], [600, 1330, 0], [560, 1210, 1], [660, 1290, 1]];
    for (const [x, y, w] of pts) { bloom(ctx, x, y, 90, C.cyan, 0.3); ctx.fillStyle = w ? '#F4F1E8' : '#20252F'; ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.fill();
      ctx.strokeStyle = '#9FB8D0'; ctx.lineWidth = 4; ctx.stroke(); }
  } };
