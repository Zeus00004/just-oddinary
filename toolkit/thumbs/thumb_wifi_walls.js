const THUMB = { lines: [['HOW DOES', C.white], ['WI-FI GO', C.cyan], ['THROUGH', C.white], ['WALLS?', C.amber]], body: C.coral,
  prop(ctx) {
    tkBricks(ctx, 620, 1160, 460, 760);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 1120, W, 800); ctx.clip(); tkRings(ctx, 820, 1500, 7, 90, 110, C.cyan); ctx.restore();
    bloom(ctx, 820, 1500, 420, C.cyan, 0.35); ctx.fillStyle = hexA(C.cyan, 0.25); ctx.fillRect(620, 1160, 14, 760);
  } };
