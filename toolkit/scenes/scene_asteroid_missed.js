// Scene module: "What if the asteroid missed the dinosaurs?" — sets: space, a burning rock heads for Earth and hits near
// Mexico, dust darkens the globe, three quarters of a species grid goes dark → rewind: the rock sails past into the dark →
// a dusk forest where a T. rex walks and a Triceratops grazes; push down into a burrow where a small furry mammal peeks out at
// night → real history: small mammals scatter and grow big; whale, horse, ape and a stickman appear, then fade to question marks
// → dinosaurs with 66 million more years: a dinosaur stands taller, a glowing bigger brain with a question mark → a city window
// at night: birds land on the sill, a pigeon stares, a dinosaur's shadow rises on the wall behind it.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['What if it missed?', '66 million years ago', 'The great vanishing', 'Rewind... and miss', 'Giants keep ruling', 'Our tiny ancestors', 'What really happened', 'No whales? No us?', '66 million more years', 'A bigger brain?', 'Some survived', 'It made it'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const FIRE = '#FF7A2E', LAVA = '#FF5A2A';
  // fill the current path, then a soft rim stroke
  function paint(ctx, fill, rim, ra = 0.7) {
    ctx.fillStyle = fill; ctx.fill();
    if (rim) { ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.shadowColor = rim; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore(); }
  }
  function poly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); }

  // ---------- creatures ----------
  // biped dinosaur facing right; kind 'trex' | 'raptor'; up 0..1 raises the posture; brain 0..1 enlarges the head
  function biped(ctx, x, y, s, o = {}) {
    const st = o.step || 0, up = o.up || 0, raptor = o.kind === 'raptor', fill = o.fill || C.ink, rim = o.rim;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
    const hipY = raptor ? -200 - up * 60 : -260, tilt = -0.12 - up * 0.7;
    // legs (far then near)
    for (const [k, col] of [[1, mix(fill, '#000000', 0.35)], [-1, fill]]) {
      const sw = Math.sin(st + (k > 0 ? Math.PI : 0)) * 40;
      ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = raptor ? 26 : 52;
      ctx.beginPath(); ctx.moveTo(0, hipY + 10); ctx.lineTo(30 + sw * 0.5, hipY * 0.5); ctx.lineTo(-10 + sw, -40); ctx.lineTo(40 + sw, -6); ctx.stroke();
    }
    ctx.save(); ctx.translate(0, hipY); ctx.rotate(tilt); ctx.translate(0, -hipY);
    // tail
    const tl = raptor ? 300 : 340;
    poly(ctx, [[-20, hipY - 40], [-tl, hipY + 20 + up * 40], [-20, hipY + 50]]); paint(ctx, fill, rim);
    // body
    ctx.beginPath(); ctx.ellipse(50, hipY - 20, raptor ? 120 : 160, raptor ? 55 : 85, 0, 0, 7); paint(ctx, fill, rim);
    // neck + head
    const hs = raptor ? 0.6 + 0.5 * (o.brain || 0) : 1, hx = raptor ? 200 : 230, hy = hipY - (raptor ? 90 : 90);
    poly(ctx, [[120, hipY - 70], [hx - 10, hy - 30 * hs], [hx, hy + 30 * hs], [150, hipY + 10]]); paint(ctx, fill, rim);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-tilt * (raptor ? 0.9 : 0.4)); ctx.scale(hs, hs);
    if (raptor && o.brain > 0) { ctx.beginPath(); ctx.ellipse(-10, -40, 70 * (0.6 + 0.4 * o.brain), 60 * (0.6 + 0.4 * o.brain), 0, 0, 7); paint(ctx, fill, rim); }
    rr(ctx, -40, -50, raptor ? 130 : 170, raptor ? 60 : 85, 26); paint(ctx, fill, rim);
    ctx.strokeStyle = hexA(rim || C.amber, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, raptor ? 0 : 10); ctx.lineTo(raptor ? 85 : 125, raptor ? -4 : 6); ctx.stroke();
    ctx.fillStyle = o.eye || C.amber; ctx.shadowColor = o.eye || C.amber; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(raptor ? 20 : 30, -28, raptor ? 8 : 9, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.restore();
    // arms
    ctx.strokeStyle = fill; ctx.lineWidth = raptor ? 14 : 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(150, hipY - 10); ctx.lineTo(raptor ? 200 + up * 20 : 185, hipY + (raptor ? 50 : 30)); ctx.lineTo(raptor ? 215 + up * 20 : 200, hipY + (raptor ? 60 : 30)); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  function trike(ctx, x, y, s, o = {}) {
    const fill = o.fill || C.ink, rim = o.rim, nod = Math.sin((o.t || 0) * 1.3) * 0.08;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const [lx, k] of [[-120, 1], [110, 1], [-90, 0], [140, 0]]) { ctx.strokeStyle = k ? mix(fill, '#000000', 0.35) : fill; ctx.lineWidth = 56; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx, -170); ctx.lineTo(lx + 6, -20); ctx.stroke(); }
    poly(ctx, [[-180, -230], [-420, -150], [-170, -150]]); paint(ctx, fill, rim);
    ctx.beginPath(); ctx.ellipse(0, -210, 210, 115, 0, 0, 7); paint(ctx, fill, rim);
    ctx.save(); ctx.translate(210, -200); ctx.rotate(0.25 + nod);
    ctx.beginPath(); ctx.arc(-10, -40, 110, Math.PI * 1.05, Math.PI * 2.0); ctx.closePath(); paint(ctx, mix(fill, '#2A3A50', 0.4), rim);
    rr(ctx, -20, -60, 160, 100, 40); paint(ctx, fill, rim);
    poly(ctx, [[130, -20], [185, 20], [130, 30]]); paint(ctx, fill, rim);
    ctx.strokeStyle = '#DCCFB0'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(40, -50); ctx.lineTo(150, -150); ctx.moveTo(70, -40); ctx.lineTo(175, -120); ctx.moveTo(130, -30); ctx.lineTo(150, -70); ctx.stroke();
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(40, -20, 9, 0, 7); ctx.fill();
    ctx.restore(); ctx.restore();
  }
  function shrew(ctx, x, y, r, o = {}) {
    const fur = o.fur || '#8A6A50', t = o.t || 0, rim = o.rim || C.cyan, d = o.face || 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(d, 1);
    ctx.strokeStyle = fur; ctx.lineWidth = r * 0.18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 1.2, 0); ctx.quadraticCurveTo(-r * 2.2, -r * 0.2, -r * 2.4, r * 0.5 + Math.sin(t * 3) * r * 0.2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r, 0, 0, 7); paint(ctx, fur, rim, 0.8);
    poly(ctx, [[r * 0.9, -r * 0.6], [r * 2.0, r * 0.1], [r * 0.9, r * 0.6]]); paint(ctx, fur, null);
    ctx.fillStyle = '#E8A0A8'; ctx.beginPath(); ctx.arc(r * 2.0, r * 0.1, r * 0.13, 0, 7); ctx.fill();
    ctx.fillStyle = mix(fur, '#FFFFFF', 0.2); ctx.beginPath(); ctx.arc(r * 0.5, -r * 0.85, r * 0.32, 0, 7); ctx.fill();
    const blink = ((t * 0.43) % 1) < 0.05 ? 0.15 : 1;
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(r * 1.0, -r * 0.2, r * 0.13, r * 0.16 * blink, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(r * 1.04, -r * 0.26, r * 0.04, 0, 7); ctx.fill();
    ctx.restore();
  }
  function horse(ctx, x, y, s, o = {}) {
    const fill = o.fill || C.mustard, rim = o.rim || C.cyan;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const lx of [-80, -55, 70, 95]) { ctx.strokeStyle = lx % 2 ? fill : mix(fill, '#000000', 0.3); ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx, -170); ctx.lineTo(lx, -10); ctx.stroke(); }
    ctx.strokeStyle = fill; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(-120, -190); ctx.quadraticCurveTo(-175, -150, -165, -90); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -190, 130, 55, 0, 0, 7); paint(ctx, fill, rim);
    poly(ctx, [[80, -230], [150, -320], [185, -300], [125, -180]]); paint(ctx, fill, rim);
    ctx.beginPath(); ctx.ellipse(195, -295, 60, 26, 0.5, 0, 7); paint(ctx, fill, rim);
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(170, -318, 6, 0, 7); ctx.fill();
    ctx.restore();
  }
  function whale(ctx, x, y, s, o = {}) {
    const fill = o.fill || '#4A7DB0', rim = o.rim || C.cyan, t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 0.8) * 0.05);
    ctx.beginPath(); ctx.moveTo(170, 0); ctx.bezierCurveTo(170, -80, -60, -80, -200, -10); ctx.lineTo(-200, 10); ctx.bezierCurveTo(-60, 60, 170, 70, 170, 0); paint(ctx, fill, rim);
    poly(ctx, [[-195, 0], [-270, -55], [-245, 0], [-270, 55]]); paint(ctx, fill, rim);
    ctx.fillStyle = mix(fill, '#FFFFFF', 0.45); ctx.beginPath(); ctx.ellipse(60, 30, 100, 18, 0.05, 0, 7); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(110, -5, 7, 0, 7); ctx.fill();
    ctx.restore();
  }
  function pigeon(ctx, x, y, s, o = {}) {
    const t = o.t || 0, look = o.look || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.face || 1), s);
    ctx.strokeStyle = '#E08A8A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-6, -20); ctx.lineTo(-10, 0); ctx.moveTo(10, -20); ctx.lineTo(12, 0); ctx.stroke();
    poly(ctx, [[-50, -55], [-110, -40], [-50, -30]]); paint(ctx, '#56607A', null);
    ctx.beginPath(); ctx.ellipse(0, -55, 58, 38, -0.15, 0, 7); paint(ctx, '#7C879E', C.cyan, 0.5);
    ctx.fillStyle = '#5F6A82'; ctx.beginPath(); ctx.ellipse(-12, -58, 40, 20, -0.2, 0, 7); ctx.fill();
    const hx = 42 + look * 6, hy = -105 + Math.sin(t * 4) * 2 * (1 - look);
    ctx.beginPath(); ctx.ellipse(28, -82, 22, 30, 0.3, 0, 7); paint(ctx, '#4E8A86', null);
    ctx.beginPath(); ctx.arc(hx, hy, 24, 0, 7); paint(ctx, '#6E7A92', C.cyan, 0.5);
    poly(ctx, [[hx + 20, hy - 2], [hx + 40, hy + 4], [hx + 20, hy + 8]]); paint(ctx, '#D8C9A8', null);
    ctx.fillStyle = '#FF9A3A'; ctx.shadowColor = '#FF9A3A'; ctx.shadowBlur = 10 * look; ctx.beginPath(); ctx.arc(hx + 6, hy - 6, 7 + 2 * look, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(hx + 7 + look * 2, hy - 6, 3.5, 0, 7); ctx.fill();
    ctx.restore();
  }

  // ---------- space ----------
  const GX = 540, GY = 830, GR = 250, IMP = [430, 720];
  function globe(ctx, dim) {
    bloom(ctx, GX, GY, GR * 1.6, '#4FA8F0', 0.25 * (1 - dim));
    ctx.save(); ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(GX - 80, GY - 80, 30, GX, GY, GR); g.addColorStop(0, '#3D7FC0'); g.addColorStop(1, '#173A66'); ctx.fillStyle = g; ctx.fillRect(GX - GR, GY - GR, GR * 2, GR * 2);
    ctx.fillStyle = '#3E7A4A';
    ctx.beginPath(); ctx.ellipse(400, 690, 110, 70, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(470, 800, 50, 90, -0.3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(650, 740, 90, 120, 0.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(690, 940, 70, 60, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; for (const [cx, cy] of [[520, 640], [600, 880], [380, 900]]) { ctx.beginPath(); ctx.ellipse(cx, cy, 90, 18, 0.2, 0, 7); ctx.fill(); }
    // night side
    const sh = ctx.createLinearGradient(GX - GR, 0, GX + GR, 0); sh.addColorStop(0.55, 'rgba(5,9,16,0)'); sh.addColorStop(1, 'rgba(5,9,16,0.7)'); ctx.fillStyle = sh; ctx.fillRect(GX - GR, GY - GR, GR * 2, GR * 2);
    if (dim > 0) { ctx.fillStyle = `rgba(40,30,25,${0.75 * dim})`; ctx.fillRect(GX - GR, GY - GR, GR * 2, GR * 2); }
    ctx.restore();
  }
  function rock(ctx, x, y, dx, dy, a = 1) {
    const an = Math.atan2(dy, dx);
    ctx.save(); ctx.globalAlpha = a;
    for (let k = 0; k < 14; k++) { const q = k / 14; bloom(ctx, x - Math.cos(an) * q * 260, y - Math.sin(an) * q * 260, 70 * (1 - q) + 20, k < 4 ? '#FFE2A8' : FIRE, 0.5 * (1 - q)); }
    ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, 34, 26, 0, 0, 7); ctx.fillStyle = '#5A4A40'; ctx.fill();
    ctx.strokeStyle = '#FFB070'; ctx.lineWidth = 5; ctx.shadowColor = FIRE; ctx.shadowBlur = 20; ctx.stroke();
    ctx.restore();
  }
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.shake ? Math.sin(t * 70) * 14 * s.shake : 0, s.shake ? Math.cos(t * 63) * 10 * s.shake : 0);
    ctx.fillStyle = '#050A14'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const r = mulberry(21); ctx.fillStyle = C.white; for (let i = 0; i < 140; i++) { ctx.globalAlpha = 0.15 + r() * 0.6; ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    globe(ctx, s.dim || 0);
    if (s.mark > 0) { ctx.save(); ctx.globalAlpha = s.mark; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(IMP[0], IMP[1], 26 + 6 * Math.sin(t * 6), 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'MEXICO', IMP[0] - 10, IMP[1] - 60, 34, C.amber, 'center', s.mark * (1 - (s.flash || 0))); }
    // asteroid on its path
    if (s.miss === undefined) {
      if (s.hit < 1) { const p = s.hit, x = lerp(1120, IMP[0], p), y = lerp(120, IMP[1], p); rock(ctx, x, y, IMP[0] - 1120, IMP[1] - 120); }
    } else if (s.miss > 0 && s.miss < 1) {
      const p = s.miss, x = lerp(1120, -300, p), y = lerp(400, 480, p) + Math.sin(p * Math.PI) * -30; rock(ctx, x, y, -1420, 80);
    }
    if (s.flash > 0) { bloom(ctx, IMP[0], IMP[1], 700 * s.flash + 100, '#FFF3D6', 0.9 * (1 - s.flash)); bloom(ctx, IMP[0], IMP[1], 300, LAVA, 0.7 * (1 - s.flash * 0.6));
      ctx.save(); ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.clip(); ctx.strokeStyle = hexA('#FFB070', 1 - s.flash); ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(IMP[0], IMP[1], 40 + s.flash * 420, 0, 7); ctx.stroke(); ctx.restore(); }
    // species grid: 20 dots, 15 go dark
    if (s.grid > 0) {
      for (let i = 0; i < 20; i++) { const gx = 252 + (i % 10) * 64, gy = 440 + Math.floor(i / 10) * 64, dark = i % 4 !== 0 ? s.gone : 0;
        ctx.save(); ctx.globalAlpha = s.grid; const col = mix(['#5BE38A', C.cyan, C.mustard, C.violet][i % 4], '#2A3A50', dark);
        if (dark < 0.5) bloom(ctx, gx, gy, 40, col, 0.4); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(gx, gy, 18, 0, 7); ctx.fill(); ctx.restore(); }
    }
    ctx.restore();
  }

  // ---------- forest at dusk + burrow ----------
  const GRD = 1150, BX = 300;
  function forest(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const nt = s.night || 0;
    const g = ctx.createLinearGradient(0, -300, 0, GRD); g.addColorStop(0, mix('#1A2240', '#070C18', nt)); g.addColorStop(0.7, mix('#5A3A48', '#101A2E', nt)); g.addColorStop(1, mix('#C0663A', '#1A2A40', nt));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GRD + 600);
    if (nt > 0) { bloom(ctx, 800, 480, 260, '#DDE8FF', 0.3 * nt); ctx.fillStyle = hexA('#E9EEF8', nt); ctx.beginPath(); ctx.arc(800, 480, 50, 0, 7); ctx.fill(); }
    // volcano
    ctx.fillStyle = mix('#2A2030', '#101826', nt); poly(ctx, [[560, GRD - 120], [760, 760], [840, 760], [1100, GRD - 120]]); ctx.fill();
    bloom(ctx, 800, 760, 220, LAVA, 0.5 * (1 - nt * 0.5));
    for (let k = 0; k < 4; k++) { const ph = (t * 0.15 + k / 4) % 1; ctx.fillStyle = `rgba(60,50,60,${0.35 * (1 - ph)})`; ctx.beginPath(); ctx.arc(800 + ph * 120, 740 - ph * 260, 40 + ph * 80, 0, 7); ctx.fill(); }
    // far trees
    ctx.fillStyle = mix('#1E2A2C', '#0C1420', nt);
    for (let i = 0; i < 8; i++) { const tx = -60 + i * 160, th = 300 + (i * 71) % 160; ctx.fillRect(tx - 8, GRD - th, 16, th); for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(tx + (k - 2.5) * 22, GRD - th + 10, 70, 16, (k - 2.5) * 0.4, 0, 7); ctx.fill(); } }
    // dinosaurs
    const tr = s.trexX ?? 300;
    biped(ctx, tr, GRD - 30, 0.95, { step: t * 3.4, fill: mix('#0E1520', '#090E16', nt), rim: mix(C.amber, C.cyan, nt), eye: C.amber });
    trike(ctx, 820, GRD - 10, 0.7, { t, fill: mix('#121A26', '#090E16', nt), rim: mix(C.amber, C.cyan, nt) });
    // ground
    ctx.fillStyle = mix('#1C1A20', '#0C1424', nt); ctx.fillRect(-600, GRD - 20, W + 1200, 1000);
    // burrow mound + hole
    ctx.fillStyle = mix('#3A2A26', '#1A2232', nt); ctx.beginPath(); ctx.ellipse(BX, GRD - 10, 170, 60, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#05070C'; ctx.beginPath(); ctx.ellipse(BX, GRD - 14, 70, 44, 0, Math.PI, 0); ctx.fill();
    if (s.peek > 0) { ctx.save(); ctx.beginPath(); ctx.rect(BX - 200, GRD - 300, 400, 286); ctx.clip(); shrew(ctx, BX + 6, GRD - 14 - 40 * out(s.peek), 32, { t, rim: C.cyan, fur: '#9A7A5C' }); ctx.restore(); }
    // ferns in front
    for (const [fx, sc] of [[60, 1.1], [520, 0.9], [980, 1.2]]) { ctx.save(); ctx.translate(fx, GRD + 10); ctx.scale(sc, sc); ctx.strokeStyle = mix('#2A4A3A', '#14262A', nt); ctx.lineWidth = 10; ctx.lineCap = 'round';
      for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(k * 30, -120, k * 70 + Math.sin(t + k) * 6, -150 + Math.abs(k) * 25); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
  }

  // ---------- real history: mammals grow, then the what-if ghosts ----------
  function mammals(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createRadialGradient(540, 800, 60, 540, 800, 1100); g.addColorStop(0, '#1A2C44'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    if (s.spread > 0 && s.grid < 1) {
      ctx.save(); ctx.globalAlpha = 1 - s.grid;
      ctx.fillStyle = '#16263B'; ctx.fillRect(-600, 1000, W + 1200, 900);
      const furs = ['#9A7A5C', C.coral, C.violet, C.teal, C.mustard];
      furs.forEach((f, i) => { const tx = 150 + i * 195, x = lerp(540, tx, out(s.spread)), r = lerp(24, 26 + 16 * (i % 3 + 1), ease(s.grow));
        shrew(ctx, x, 990 - r, r, { t: t + i, fur: f, face: i < 2 ? -1 : 1 }); });
      ctx.restore();
    }
    if (s.grid > 0) {
      const cells = [[300, 540, 'WHALES', s.c[0]], [790, 540, 'HORSES', s.c[1]], [300, 930, 'APES', s.c[2]], [790, 930, 'US', s.c[3]]];
      cells.forEach(([cx, cy, lab, a], i) => {
        if (a <= 0) return; const gh = s.ghost;
        ctx.save(); ctx.globalAlpha = a * (1 - 0.72 * gh);
        rr(ctx, cx - 210, cy - 190, 420, 360, 30); ctx.fillStyle = 'rgba(14,23,38,0.8)'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.3); ctx.lineWidth = 3; ctx.stroke();
        if (i === 0) whale(ctx, cx, cy - 10, 0.85, { t });
        if (i === 1) horse(ctx, cx - 30, cy + 140, 0.8, {});
        if (i === 2) figure(ctx, cx, cy + 150, { s: 0.78, body: '#8A6448', rim: C.cyan, t, mood: 'flat', armL: [100, 98], armR: [82, 86], look: 0.3 });
        if (i === 3) figure(ctx, cx, cy + 150, { s: 0.78, body: C.teal, rim: C.cyan, t, mood: 'smile', look: -0.2 });
        txt(ctx, lab, cx, cy + 192, 34, C.white, 'center');
        ctx.restore();
        if (gh > 0) txt(ctx, '?', cx, cy - 10, 160, C.amber, 'center', a * gh);
      });
    }
    ctx.restore();
  }

  // ---------- dinosaurs keep evolving ----------
  function evolve(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#0C1426'); g.addColorStop(1, '#3A2A3A'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.fillStyle = '#121A26'; ctx.fillRect(-600, 1120, W + 1200, 900);
    // progress bar
    ctx.save(); ctx.globalAlpha = s.bar; rr(ctx, 140, 430, 800, 30, 15); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 3; ctx.stroke();
    if (s.prog > 0.01) { rr(ctx, 146, 436, 788 * s.prog, 18, 9); ctx.fillStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 14; ctx.fill(); } ctx.restore();
    txt(ctx, '+66 MILLION YEARS', 540, 510, 38, C.amber, 'center', s.bar);
    // ghost trail of older forms
    for (let k = 0; k < 3; k++) { const q = k / 3; if (s.prog < q + 0.1) continue; ctx.save(); ctx.globalAlpha = 0.18; biped(ctx, 260 + k * 60, 1120, 0.9, { kind: 'raptor', up: q * s.up, fill: '#2A3A50' }); ctx.restore(); }
    biped(ctx, 460, 1120, 1.05, { kind: 'raptor', up: s.up, brain: s.brain, step: s.walk ? t * 3 : 0, fill: '#1A2433', rim: C.cyan, eye: C.amber });
    if (s.brain > 0) { const hx = 460 + 210 * 1.05 * 0.9, hy = 1120 - 400 * 1.05; bloom(ctx, hx, hy, 220, C.cyan, 0.45 * s.brain); txt(ctx, '?', hx + 120, hy - 120 - Math.sin(t * 2) * 8, 110, C.amber, 'center', s.q); }
    ctx.restore();
  }

  // ---------- city window ----------
  function windowSet(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    ctx.fillStyle = '#16263B'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // window opening
    const wx = 300, wy = 420, ww = 640, wh = 640;
    ctx.save(); rr(ctx, wx, wy, ww, wh, 16); ctx.clip();
    const sky = ctx.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, '#0B1630'); sky.addColorStop(1, '#2A3A5A'); ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = '#0E1828'; for (let i = 0; i < 7; i++) { const bh = 180 + (i * 61) % 220; ctx.fillRect(wx + i * 100 - 20, wy + wh - bh, 90, bh); }
    const r = mulberry(4); for (let i = 0; i < 40; i++) { ctx.fillStyle = r() > 0.5 ? hexA(C.amber, 0.7) : hexA(C.amber, 0.25); ctx.fillRect(wx + r() * ww, wy + wh - r() * 360, 10, 14); }
    bloom(ctx, wx + 500, wy + 140, 140, '#DDE8FF', 0.4); ctx.fillStyle = '#E9EEF8'; ctx.beginPath(); ctx.arc(wx + 500, wy + 140, 36, 0, 7); ctx.fill();
    // raptor shadow on the far wall (seen through window) rising behind the pigeon
    if (s.shadow > 0) { ctx.save(); ctx.globalAlpha = 0.7 * s.shadow; biped(ctx, wx + 230, wy + wh + 20, 1.0 + 0.1 * s.shadow, { kind: 'raptor', up: 0.2, fill: '#05070C', eye: '#FF9A3A' }); ctx.restore(); }
    ctx.restore();
    // frame + sill
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 22; rr(ctx, wx, wy, ww, wh, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.fillStyle = '#33465F'; ctx.fillRect(wx - 40, wy + wh, ww + 80, 34);
    // birds on the sill
    const land = (a, x0) => [lerp(x0 + 300, x0, out(a)), lerp(wy + 100, wy + wh, out(a)) - Math.sin(a * Math.PI) * 60];
    if (s.b1 > 0) { const [x, y] = land(s.b1, wx + 140); pigeon(ctx, x, y, 1.2, { t, face: 1 }); }
    if (s.b2 > 0) { const [x, y] = land(s.b2, wx + 430); pigeon(ctx, x, y, 1.5, { t: t + 1, face: -1, look: s.look }); }
    // lamp light + stickman inside
    bloom(ctx, 120, 600, 500, C.amber, 0.25);
    figure(ctx, 150, 1180, { s: 1.0, body: C.coral, rim: C.amber, rimSide: -1, t, look: 0.8, mood: s.mood || 'smile', armL: [110, 95], armR: [70, 85] });
    ctx.restore();
  }

  function draw(ctx, t) {
    const aB = seg(t, L(3) - 0.4, L(3) + 0.1), aC = seg(t, L(4) - 0.4, L(4) + 0.1), aD = seg(t, L(6) - 0.4, L(6) + 0.1), aE = seg(t, L(8) - 0.4, L(8) + 0.1), aF = seg(t, L(10) - 0.4, L(10) + 0.1);
    const fl = seg(t, E('slammed'), E('slammed') + 1.2);
    if (aB < 1) space(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, E('slammed')))), hit: t < E('missed') + 0.4 ? 0.62 * out(seg(t, 0, E('missed') + 0.4)) : lerp(0.62, 1, seg(t, E('sixty'), E('slammed'))),
      flash: t > E('slammed') ? fl : 0, shake: t > E('slammed') ? 1 - seg(t, E('slammed'), E('slammed') + 0.8) : 0, mark: seg(t, E('mexico') - 1.6, E('mexico') - 1.2),
      dim: seg(t, E('slammed') + 0.3, L(2) + 1), grid: seg(t, L(2) - 0.2, L(2) + 0.3), gone: seg(t, E('quarters') - 0.3, E('species')) });
    layerN(ctx, aB * (1 - aC), c => space(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(3) - 0.4, L(4)))), miss: seg(t, E('sailing') - 0.3, E('dark') + 0.6), dim: 0 }), 0);
    layerN(ctx, aC * (1 - aD), c => forest(c, t, { z: lerp(1.0, 1.9, ease(seg(t, E('ancestors') - 0.2, E('hundred') + 0.6))), cx: lerp(540, BX + 40, ease(seg(t, E('ancestors') - 0.2, E('hundred') + 0.6))), cy: lerp(960, GRD - 120, ease(seg(t, E('ancestors') - 0.2, E('hundred') + 0.6))),
      trexX: lerp(120, 480, seg(t, L(4) - 0.4, L(6))), night: seg(t, E('burrows'), E('night') + 0.4), peek: seg(t, E('furry') - 0.4, E('furry') + 0.2) }), 1);
    layerN(ctx, aD * (1 - aE), c => mammals(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(6) - 0.4, L(7)))), spread: seg(t, E('rushed') - 0.2, E('rushed') + 0.8), grow: seg(t, E('big') - 0.6, E('big') + 0.3),
      grid: seg(t, L(7) - 0.4, L(7)), c: ['whales', 'horses', 'apes', 'us'].map(e => seg(t, E(e) - 0.3, E(e))), ghost: seg(t, E('us') + 0.4, E('us') + 1.0) }), 2);
    layerN(ctx, aE * (1 - aF), c => evolve(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(8) - 0.4, L(9)))) + 0.08 * ease(seg(t, L(9), L(10))), bar: seg(t, E('sixty8') - 0.4, E('sixty8')) * (1 - seg(t, E('wondered') - 0.4, E('wondered'))), prog: ease(seg(t, E('sixty8'), E('evolve') + 0.8)),
      up: ease(seg(t, E('sixty8'), E('evolve') + 0.8)), walk: t < E('sixty8'), brain: ease(seg(t, E('wondered') - 0.2, E('brain'))), q: seg(t, E('brain') - 0.3, E('brain')) }), 3);
    layerN(ctx, aF, c => windowSet(c, t, { z: lerp(1.06, 1.0, out(seg(t, L(10) - 0.4, L(11)))) + 0.14 * ease(seg(t, E('stares'), E('dinosaur'))),
      b1: seg(t, E('birds') - 0.7, E('birds') + 0.2), b2: seg(t, E('window') - 0.4, E('window') + 0.5), look: seg(t, E('stares') - 0.2, E('stares') + 0.2),
      shadow: seg(t, E('dinosaur') - 0.4, E('dinosaur') + 0.4), mood: t > E('stares') ? 'o' : 'smile' }), 4);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'WHAT IF IT MISSED?', C.amber, off(1, on('missed')), 46);
    badge(ctx, 540, 1460, '66 MILLION YEARS AGO', C.amber, on('sixty') * till('ten'), 44);
    badge(ctx, 540, 1460, 'ABOUT 10 KM WIDE', FIRE, on('ten') * till('mexico'), 46);
    badge(ctx, 540, 1460, 'MEXICO', C.amber, off(2, on('mexico')), 52);
    badge(ctx, 540, 1460, 'GIANTS GONE', C.coral, on('vanished') * till('quarters'), 50);
    badge(ctx, 540, 1460, 'ABOUT 3 IN 4 SPECIES', C.coral, off(3, on('quarters')), 44);
    badge(ctx, 540, 1460, 'MISSED!', C.cyan, off(4, on('sailing')), 54);
    badge(ctx, 540, 1460, 'TYRANNOSAURUS', C.amber, on('trex') * till('trike'), 46);
    badge(ctx, 540, 1460, 'TRICERATOPS', C.amber, off(5, on('trike')), 48);
    badge(ctx, 540, 1460, '100+ MILLION YEARS', C.cyan, on('hundred') * till('furry'), 44);
    badge(ctx, 540, 1460, 'SMALL & FURRY', C.cyan, on('furry') * till('night'), 48);
    badge(ctx, 540, 1460, 'OUT AT NIGHT', C.cyan, off(6, on('night')), 48);
    badge(ctx, 540, 1460, 'REAL HISTORY', C.amber, on('real') * till('rushed'), 48);
    badge(ctx, 540, 1460, 'MAMMALS GROW BIG', C.amber, off(7, on('big')), 46);
    badge(ctx, 540, 1460, 'MIGHT NEVER EXIST', C.coral, off(8, on('us')), 46);
    badge(ctx, 540, 1460, 'DINOSAURS EVOLVE TOO', C.cyan, off(9, on('evolve')), 44);
    badge(ctx, 540, 1460, 'A BIGGER BRAIN?', C.amber, off(10, on('brain')), 48);
    badge(ctx, 540, 1460, 'SOME SURVIVED', C.cyan, on('survive') * till('birds'), 48);
    badge(ctx, 540, 1460, 'BIRDS = DINOSAURS', C.amber, off(11, on('birds')), 46);
    badge(ctx, 540, 1460, 'A DINOSAUR THAT MADE IT', C.amber, on('made'), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
