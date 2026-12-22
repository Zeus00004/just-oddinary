const THUMB = { lines: [['HOW DO', C.white], ['PHOTOS', C.cyan], ['SURVIVE', C.white], ['POWER OFF?', C.amber]], body: C.teal,
  prop(ctx) {
    const cx = 830, cy = 1500;
    bloom(ctx, cx, cy, 480, C.amber, 0.35);
    // control gate
    rr(ctx, cx - 190, cy - 300, 380, 40, 12); ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0;
    // insulating cage
    ctx.save(); ctx.shadowColor = C.amber; ctx.shadowBlur = 40; rr(ctx, cx - 210, cy - 230, 420, 380, 40); ctx.fillStyle = C.amber; ctx.fill(); ctx.restore();
    rr(ctx, cx - 170, cy - 190, 340, 300, 26); ctx.fillStyle = '#0D1626'; ctx.fill();
    for (let k = 0; k < 6; k++) ion(ctx, cx - 100 + (k % 3) * 100, cy - 110 + Math.floor(k / 3) * 120, 36, { body: C.cyan, rim: '#FFFFFF', glow: C.cyan, glowA: 0.35, mood: 'worry', look: k % 2 ? 0.5 : -0.5 });
    // channel
    rr(ctx, cx - 250, cy + 190, 500, 70, 18); ctx.fillStyle = '#1E2C42'; ctx.fill(); ctx.strokeStyle = '#33465F'; ctx.lineWidth = 4; ctx.stroke();
  } };
