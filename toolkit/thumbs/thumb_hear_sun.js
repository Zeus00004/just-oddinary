const THUMB = { lines: [['WHAT IF', C.white], ['YOU COULD', C.white], ['HEAR THE', C.cyan], ['SUN?', C.amber]], body: C.violet,
  prop(ctx) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 1150, W, 770); ctx.clip(); tkRings(ctx, 900, 1560, 7, 220, 95, C.amber, 0.8, 10); ctx.restore();
    tkSun(ctx, 900, 1560, 190, '#F2B25C');
  } };
