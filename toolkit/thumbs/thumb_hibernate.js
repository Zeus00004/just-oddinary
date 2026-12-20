const THUMB = { lines: [['WHAT IF', C.white], ['HUMANS COULD', C.white], ['SLEEP ALL', C.cyan], ['WINTER?', C.amber]], body: C.teal, top: '#0A1324', bot: '#1A2E48',
  prop(ctx) {
    tkSun(ctx, 870, 1300, 90, '#DDE8F5', '#FFFFFF');
    ctx.fillStyle = '#DCE7F3'; ctx.beginPath(); ctx.moveTo(380, 1920); ctx.lineTo(380, 1720); ctx.quadraticCurveTo(700, 1640, 1080, 1700); ctx.lineTo(1080, 1920); ctx.fill();
    const r = mulberry(5); ctx.fillStyle = C.white; for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.4 + r() * 0.6; ctx.beginPath(); ctx.arc(560 + r() * 520, 1150 + r() * 600, 3 + r() * 6, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    [[700, 1560, 110], [820, 1450, 80], [910, 1370, 56]].forEach(([x, y, s]) => tkText(ctx, 'Z', x, y, s, C.cyan, { glow: C.cyan }));
  } };
