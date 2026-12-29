const THUMB = { lines: [['CLOSEST TO', C.white], ['THE SUN...', C.cyan], ['SO WHY IS IT', C.white], ['WINTER?', C.amber]], body: C.teal, mood: 'worry',
  prop(ctx) {
    // big glowing Sun, upper part of the prop area
    tkSun(ctx, 840, 1370, 165, C.amber);
    // small snowy Earth close by, lower left of the prop area
    const x = 800, y = 1730, R = 95;
    bloom(ctx, x, y, R * 2.4, '#4FB0E8', 0.45);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x + 30, y - 30, 10, x, y, R * 1.1); g.addColorStop(0, '#8FD0FF'); g.addColorStop(1, '#1A4A86'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.fillStyle = '#3FA37A'; ctx.beginPath(); ctx.ellipse(x - 20, y + 10, 40, 26, 0.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#EAF3FF'; ctx.fillRect(x - R, y - R, 2 * R, 62);   // snowy north cap
    ctx.restore();
    ctx.strokeStyle = 'rgba(234,243,255,0.8)'; ctx.lineWidth = 6; ctx.shadowColor = '#EAF3FF'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, R + 4, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    // snowflakes around the Earth
    ctx.strokeStyle = '#EAF3FF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const [fx, fy, s] of [[940, 1640, 20], [690, 1860, 16], [950, 1840, 20], [700, 1640, 16]]) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(fx - Math.cos(a) * s, fy - Math.sin(a) * s); ctx.lineTo(fx + Math.cos(a) * s, fy + Math.sin(a) * s); ctx.stroke(); } }
  } };
