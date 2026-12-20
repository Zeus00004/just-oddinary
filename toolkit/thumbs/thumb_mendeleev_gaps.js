const THUMB = { lines: [['HE PREDICTED', C.white], ['ELEMENTS', C.cyan], ['NO ONE HAD', C.white], ['FOUND YET', C.amber]], body: C.violet, top: '#14110E', bot: '#241A12',
  prop(ctx) {
    bloom(ctx, 820, 1500, 500, C.amber, 0.3);
    const sym = ['Al', 'Si', 'P', '?', '?', 'As', 'In', 'Sn', 'Sb'];
    sym.forEach((s, i) => { const x = 600 + (i % 3) * 160, y = 1230 + Math.floor(i / 3) * 190, gap = s === '?';
      rr(ctx, x, y, 140, 170, 16); ctx.fillStyle = gap ? '#1A1410' : '#E9D9B8'; ctx.fill();
      if (gap) { ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore(); }
      ctx.font = `700 ${gap ? 100 : 64}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = gap ? C.amber : '#3A2A18';
      if (gap) { ctx.shadowColor = C.amber; ctx.shadowBlur = 30; } ctx.fillText(s, x + 70, y + (gap ? 120 : 108)); ctx.shadowBlur = 0; });
  } };
