const THUMB = { lines: [['WHY IS THE', C.white], ['THUNDER', C.cyan], ['ALWAYS', C.white], ['LATE?', C.amber]], body: C.teal,
  prop(ctx) {
    ctx.fillStyle = hexA('#1E2C44', 0.9); ctx.beginPath(); ctx.ellipse(830, 1150, 330, 90, 0, 0, 7); ctx.fill();
    tkBolt(ctx, 840, 1170, 1880, 4, C.cyan);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 1150, W, 770); ctx.clip(); tkRings(ctx, 840, 1880, 6, 140, 120, '#B58CFF', 0.8, 9); ctx.restore();
  } };
