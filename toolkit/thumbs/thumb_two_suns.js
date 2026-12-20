const THUMB = { lines: [['WHAT IF', C.white], ['YOUR SKY', C.cyan], ['HAD TWO', C.white], ['SUNS?', C.amber]], body: C.violet, top: '#120F24', bot: '#3A1F2E',
  prop(ctx) {
    tkSun(ctx, 760, 1430, 150, '#F29A3C'); tkSun(ctx, 960, 1560, 90, '#E8503C', '#FFC9B0');
    const g = ctx.createLinearGradient(0, 1620, 0, 1920); g.addColorStop(0, '#2B1A22'); g.addColorStop(1, '#120B12');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(380, 1920); ctx.lineTo(380, 1660); ctx.quadraticCurveTo(700, 1600, 1080, 1650); ctx.lineTo(1080, 1920); ctx.fill();
  } };
