const THUMB = { lines: [['HOW DOES A', C.white], ['FALLING CAT', C.cyan], ['ALWAYS LAND', C.white], ['ON ITS FEET?', C.amber]], body: C.violet,
  prop(ctx) {
    const x = 815, y = 1330, FUR = '#E8A24B', FUR2 = '#B9772F', BELLY = '#F6DDAE';
    bloom(ctx, x, y, 520, C.amber, 0.35);
    // twist arrows around the cat
    for (const [r0, col, a0, a1] of [[250, C.cyan, -2.6, -0.6], [250, C.coral, 0.5, 2.5]]) {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 26;
      ctx.beginPath(); ctx.ellipse(x, y, r0, r0 * 0.55, 0, a0, a1); ctx.stroke();
      const ex = x + Math.cos(a1) * r0, ey = y + Math.sin(a1) * r0 * 0.55, an = a1 + Math.PI / 2;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * 30, ey + Math.sin(an) * 18); ctx.lineTo(ex + Math.cos(an + 2.4) * 30, ey + Math.sin(an + 2.4) * 30); ctx.lineTo(ex + Math.cos(an - 2.4) * 30, ey + Math.sin(an - 2.4) * 30); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.25); ctx.scale(0.78, 0.78);
    // back half upside down (legs up), front half turned (legs down)
    ctx.strokeStyle = FUR; ctx.lineWidth = 34; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-190, -10); ctx.quadraticCurveTo(-300, 40, -280, 150); ctx.stroke();
    for (const lx of [-150, -100]) { ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx - 10, -170); ctx.stroke(); }
    for (const lx of [70, 120]) { ctx.beginPath(); ctx.moveTo(lx, 40); ctx.lineTo(lx + 20, 120); ctx.stroke(); }
    ctx.fillStyle = FUR; ctx.beginPath(); ctx.ellipse(-110, 0, 120, 75, 0.15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(90, 0, 120, 72, -0.15, 0, 7); ctx.fill();
    ctx.fillStyle = BELLY; ctx.beginPath(); ctx.ellipse(-110, -40, 100, 30, 0.15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(90, 40, 100, 28, -0.15, 0, 7); ctx.fill();
    ctx.strokeStyle = FUR2; ctx.lineWidth = 12; for (const k of [40, 80, 120]) { ctx.beginPath(); ctx.moveTo(k, -70); ctx.lineTo(k + 14, -25); ctx.stroke(); }
    // head
    const hx = 230, hy = -30; ctx.fillStyle = FUR;
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + d * 50 - 22, hy - 30); ctx.lineTo(hx + d * 40, hy - 125); ctx.lineTo(hx + d * 50 + 22, hy - 30); ctx.fill(); }
    ctx.beginPath(); ctx.arc(hx, hy, 78, 0, 7); ctx.fill();
    for (const d of [-1, 1]) { ctx.fillStyle = '#DFF7C8'; ctx.beginPath(); ctx.ellipse(hx + d * 28, hy - 8, 15, 19, 0, 0, 7); ctx.fill(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(hx + d * 28, hy - 8, 5, 15, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#E86C7A'; ctx.beginPath(); ctx.arc(hx, hy + 20, 9, 0, 7); ctx.fill();
    ctx.restore();
  } };
