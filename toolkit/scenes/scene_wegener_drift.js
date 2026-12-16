// Scene module: "The weatherman who said continents move" — sets: lamp-lit research hut → glowing world map
// (puzzle fit, fossils, rocks, drift) → scoffing lecture hall → lone Greenland night → ocean-floor cross-section → map again.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Continents move?', 'A weatherman', 'Look at the map', 'Puzzle pieces', 'Same fossils', 'No ocean swimmer', 'Rocks match too', 'Once joined', 'What pushes them?', 'No answer', 'The ocean floor', 'Seafloor spreads', 'He was right'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const FLOOR = 1150;

  // ---------- continents ----------
  const SA = [[-60, -250], [20, -262], [80, -222], [150, -162], [172, -100], [160, -60], [112, 0], [90, 60], [40, 120], [0, 190], [-30, 262], [-52, 272], [-62, 200], [-82, 120], [-112, 40], [-142, -40], [-152, -120], [-122, -192]];
  const AF = [[-120, -250], [40, -272], [140, -242], [172, -172], [232, -112], [252, -90], [202, -20], [172, 60], [122, 150], [62, 240], [22, 262], [-8, 200], [-28, 110], [-38, 40], [-60, -20], [-142, -40], [-202, -80], [-212, -160], [-182, -222]];
  function poly(c, P) { c.beginPath(); P.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); }
  // reptile glyph (side view), centred at 0,0
  function reptile(c, s, col) {
    c.save(); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
    c.beginPath(); c.ellipse(0, 0, 34, 11, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(28, -2); c.lineTo(62, -4); c.lineTo(28, 6); c.closePath(); c.fill();
    c.lineWidth = 7; c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-60, 10, -90, -4); c.stroke();
    c.lineWidth = 5; for (const lx of [-16, 16]) { c.beginPath(); c.moveTo(lx, 6); c.lineTo(lx - 8, 20); c.stroke(); }
    c.restore();
  }
  // world map: d = 0 joined, 1 apart. opts: fossil, bands, glow
  function worldMap(c, t, d, o = {}) {
    const g = c.createLinearGradient(0, 380, 0, 1150); g.addColorStop(0, '#0B2238'); g.addColorStop(1, '#0E2C47');
    c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400);
    c.strokeStyle = 'rgba(79,216,240,0.07)'; c.lineWidth = 2;
    for (let x = -40; x < W + 40; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const s = 0.78;
    const sa = [lerp(392, 250, d), 770], af = [lerp(392 + 380 * s, 735, d), 770 - 20 * s];
    const draw1 = (P, at, col, fos, band) => {
      c.save(); c.translate(at[0], at[1]); c.scale(s, s);
      c.shadowColor = col; c.shadowBlur = 30 * (o.glow ?? 0.6); poly(c, P); c.fillStyle = col; c.fill(); c.shadowBlur = 0;
      c.save(); poly(c, P); c.clip();
      c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-300, 60, 600, 400);
      if (o.bands > 0) {
        c.globalAlpha = o.bands;
        c.fillStyle = '#5A3A7A'; c.fillRect(-300, band - 70, 600, 34);
        c.fillStyle = '#8B6CF0'; c.fillRect(-300, band - 30, 600, 18);
        c.fillStyle = '#3B5170'; c.fillRect(-300, band + 4, 600, 26);
        c.globalAlpha = 1;
      }
      c.restore();
      c.strokeStyle = hexA(C.white, 0.35); c.lineWidth = 4; poly(c, P); c.stroke();
      if (o.fossil > 0) {
        c.save(); c.translate(fos[0], fos[1]); c.globalAlpha = o.fossil;
        bloom(c, 0, 0, 150, C.amber, 0.6);
        reptile(c, 1.4, '#FFE2A8'); c.restore();
      }
      c.restore();
    };
    draw1(SA, sa, C.teal, [60, -10], -40);
    draw1(AF, af, C.coral, [-90, -40], -20);
    return { sa, af, s };
  }

  // ---------- set A: research hut ----------
  function hut(c, t, s) {
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0D1626'); g.addColorStop(1, '#1A2A40');
    c.fillStyle = g; c.fillRect(-400, -400, W + 800, FLOOR + 400);
    // plank wall lines
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let y = 380; y < FLOOR; y += 70) { c.beginPath(); c.moveTo(-400, y); c.lineTo(W + 400, y); c.stroke(); }
    // window with snowy night + weather vane
    c.fillStyle = '#071326'; rr(c, 80, 420, 260, 300, 10); c.fill();
    bloom(c, 200, 470, 200, C.teal, 0.25);
    c.save(); rr(c, 80, 420, 260, 300, 10); c.clip();
    c.strokeStyle = hexA(C.teal, 0.5); c.lineWidth = 10; c.beginPath(); c.moveTo(60, 500 + Math.sin(t) * 10); c.bezierCurveTo(150, 440, 250, 560, 360, 470 + Math.cos(t) * 10); c.stroke();
    c.fillStyle = '#DCE8F5'; c.fillRect(80, 660, 260, 60);
    const r = mulberry(5); for (let k = 0; k < 30; k++) { const x = 80 + ((r() * 260 + t * 15 * (0.5 + r())) % 260), y = 420 + ((r() * 300 + t * 40) % 300); c.globalAlpha = 0.7; c.fillStyle = '#EEF3FA'; c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); }
    c.globalAlpha = 1;
    // weather vane / anemometer
    c.strokeStyle = '#2A3A50'; c.lineWidth = 6; c.beginPath(); c.moveTo(260, 660); c.lineTo(260, 560); c.stroke();
    const sp = t * 4; for (let k = 0; k < 3; k++) { const a = sp + k * 2.09; c.beginPath(); c.moveTo(260, 560); c.lineTo(260 + Math.cos(a) * 34, 560 + Math.sin(a) * 10); c.stroke(); c.fillStyle = '#3B5170'; c.beginPath(); c.arc(260 + Math.cos(a) * 34, 560 + Math.sin(a) * 10, 9, 0, 7); c.fill(); }
    c.restore();
    c.strokeStyle = '#2A3A50'; c.lineWidth = 12; rr(c, 80, 420, 260, 300, 10); c.stroke();
    if (s.wx > 0) bloom(c, 260, 560, 160, C.cyan, 0.5 * s.wx);
    // wall map
    c.save(); rr(c, 470, 430, 440, 330, 12); c.clip();
    c.translate(470, 430); c.scale(440 / W, 330 / 640); c.translate(0, -440);
    worldMap(c, t, 1, { glow: s.mapGlow });
    c.restore();
    c.strokeStyle = hexA(C.amber, 0.4 + 0.5 * s.mapGlow); c.lineWidth = 6; rr(c, 470, 430, 440, 330, 12); c.stroke();
    if (s.mapGlow > 0) bloom(c, 690, 595, 380, C.cyan, 0.25 * s.mapGlow);
    // desk + lamp
    c.fillStyle = '#2A3A50'; c.fillRect(520, 930, 380, 24); c.fillStyle = '#1C2A3E'; c.fillRect(540, 954, 20, FLOOR - 954); c.fillRect(860, 954, 20, FLOOR - 954);
    c.fillStyle = '#3A2C1C'; c.beginPath(); c.moveTo(800, 930); c.lineTo(840, 930); c.lineTo(830, 870); c.lineTo(810, 870); c.closePath(); c.fill();
    c.fillStyle = '#E8B04B'; c.beginPath(); c.moveTo(780, 875); c.lineTo(860, 875); c.lineTo(840, 840); c.lineTo(800, 840); c.closePath(); c.fill();
    bloom(c, 820, 880, 420, C.amber, 0.45);
    c.fillStyle = '#DCE8F5'; c.save(); c.translate(640, 922); c.rotate(-0.05); c.fillRect(-60, -8, 120, 10); c.restore();
    c.fillStyle = '#0F1828'; c.fillRect(-400, FLOOR, W + 800, 900); c.fillStyle = hexA(C.amber, 0.22); c.fillRect(-400, FLOOR, W + 800, 3);
    figure(c, 330, FLOOR, { body: C.teal, rim: C.amber, rimSide: 1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: s.point ? [-25, -20] : [70, 85] });
  }

  // ---------- set C: lecture hall + Greenland ----------
  function hall(c, t) {
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0C1424'); g.addColorStop(1, '#1A2638');
    c.fillStyle = g; c.fillRect(-400, -400, W + 800, FLOOR + 400);
    bloom(c, 540, 380, 700, C.amber, 0.18);
    c.fillStyle = '#2A3A50'; for (const x of [140, 940]) c.fillRect(x - 30, 380, 60, FLOOR - 380);
    c.fillStyle = '#0F1828'; c.fillRect(-400, FLOOR, W + 800, 900); c.fillStyle = hexA(C.amber, 0.2); c.fillRect(-400, FLOOR, W + 800, 3);
    // small map on an easel
    c.save(); rr(c, 620, 560, 280, 200, 10); c.clip(); c.translate(620, 560); c.scale(280 / W, 200 / 640); c.translate(0, -440); worldMap(c, t, 0, { glow: 0.3 }); c.restore();
    c.strokeStyle = hexA(C.amber, 0.5); c.lineWidth = 5; rr(c, 620, 560, 280, 200, 10); c.stroke();
    c.strokeStyle = '#2A3A50'; c.lineWidth = 8; c.beginPath(); c.moveTo(660, 760); c.lineTo(630, FLOOR); c.moveTo(860, 760); c.lineTo(890, FLOOR); c.stroke();
  }
  const AUR = (() => { const r = mulberry(31); return Array.from({ length: 80 }, () => [r() * W, 300 + r() * 500, 1 + r() * 1.8]); })();
  function greenland(c, t, walk) {
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#050A14'); g.addColorStop(1, '#13233A');
    c.fillStyle = g; c.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (const [x, y, s] of AUR) { c.globalAlpha = 0.4 + 0.4 * Math.sin(t * 1.3 + x); c.fillStyle = C.white; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
    c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = hexA(k === 1 ? C.teal : C.cyan, 0.22); c.lineWidth = 60 - k * 14; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-100, 560 + k * 40 + Math.sin(t * 0.6 + k) * 20); c.bezierCurveTo(300, 420 + k * 30, 600, 700 - k * 20, 1180, 480 + Math.cos(t * 0.5 + k) * 20); c.stroke();
    }
    c.fillStyle = '#C9D6E6'; c.beginPath(); c.moveTo(-400, 980); c.quadraticCurveTo(300, 900, 700, 960); c.quadraticCurveTo(900, 990, W + 400, 940); c.lineTo(W + 400, H); c.lineTo(-400, H); c.closePath(); c.fill();
    c.fillStyle = '#8FA6C2'; c.fillRect(-400, FLOOR, W + 800, 900);
    c.fillStyle = 'rgba(15,27,45,0.35)'; c.fillRect(-400, 900, W + 800, H);
    const x = lerp(560, 760, walk);
    c.save(); c.translate(x, 1100); c.scale(0.55, 0.55);
    figure(c, 0, 0, { body: C.teal, rim: C.cyan, rimSide: -1, t, look: 0.6, mood: 'flat', step: t * 6 });
    c.restore();
    // footprints behind
    for (let k = 1; k < 7; k++) { c.fillStyle = 'rgba(15,27,45,0.45)'; c.beginPath(); c.ellipse(x - k * 34, 1104 + (k % 2) * 8, 10, 5, 0, 0, 7); c.fill(); }
  }

  // ---------- set D: ocean-floor cross-section ----------
  function section(c, t, s) {
    const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#08111F'); g.addColorStop(1, '#0E1C30');
    c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400);
    const sea = 470, floorY = 820;
    // water
    const wg = c.createLinearGradient(0, sea, 0, floorY); wg.addColorStop(0, '#12406A'); wg.addColorStop(1, '#0A2440');
    c.fillStyle = wg; c.fillRect(-200, sea, W + 400, floorY - sea + 200);
    c.strokeStyle = hexA(C.cyan, 0.4); c.lineWidth = 3; c.beginPath(); for (let x = -200; x < W + 200; x += 10) c.lineTo(x, sea + Math.sin(x * 0.03 + t * 2) * 5); c.stroke();
    // mantle glow below
    const mg = c.createLinearGradient(0, 940, 0, 1300); mg.addColorStop(0, '#3A1A14'); mg.addColorStop(1, '#5A2418');
    c.fillStyle = mg; c.fillRect(-200, 940, W + 400, 600);
    // plates with stripes moving outward
    const flow = s.flow;
    for (const sd of [-1, 1]) {
      c.save();
      c.beginPath();
      if (sd < 0) { c.moveTo(-200, floorY); c.lineTo(470, floorY - 40); c.lineTo(530, floorY - 130); c.lineTo(530, 950); c.lineTo(-200, 950); }
      else { c.moveTo(W + 200, floorY); c.lineTo(610, floorY - 40); c.lineTo(550, floorY - 130); c.lineTo(550, 950); c.lineTo(W + 200, 950); }
      c.closePath(); c.fillStyle = '#2A3A50'; c.fill(); c.clip();
      for (let k = -2; k < 14; k++) {
        const off = ((k * 70 + flow * 70) % 980 + 980) % 980;
        const x = sd < 0 ? 530 - off : 550 + off;
        c.fillStyle = k % 2 ? 'rgba(79,216,240,0.16)' : 'rgba(0,0,0,0.12)'; c.fillRect(x - 35, floorY - 140, 70, 300);
      }
      c.restore();
    }
    // continents at the edges
    c.fillStyle = C.teal; c.beginPath(); c.moveTo(-200, sea - 60); c.lineTo(80 - 40 * s.drift, sea - 60); c.lineTo(150 - 40 * s.drift, floorY - 10); c.lineTo(-200, floorY + 10); c.closePath(); c.fill();
    c.fillStyle = C.coral; c.beginPath(); c.moveTo(W + 200, sea - 60); c.lineTo(1000 + 40 * s.drift, sea - 60); c.lineTo(930 + 40 * s.drift, floorY - 10); c.lineTo(W + 200, floorY + 10); c.closePath(); c.fill();
    // magma rising at the ridge
    const m = s.magma;
    if (m > 0) {
      bloom(c, 540, 860, 260, C.coral, 0.6 * m); bloom(c, 540, floorY - 120, 120, C.amber, 0.7 * m);
      c.fillStyle = hexA(C.amber, 0.9 * m); c.beginPath(); c.moveTo(530, 950); c.quadraticCurveTo(540 + Math.sin(t * 3) * 6, 860, 540, floorY - 130); c.quadraticCurveTo(544, 860, 550, 950); c.closePath(); c.fill();
      for (let k = 0; k < 6; k++) { const ph = (t * 0.7 + k / 6) % 1; c.fillStyle = hexA(C.amber, m * (1 - ph)); c.beginPath(); c.arc(540 + Math.sin(k * 2 + t) * 8, 1000 - ph * 160, 7, 0, 7); c.fill(); }
    }
    // ridge highlight
    if (s.ridge > 0) { c.save(); c.strokeStyle = hexA(C.cyan, s.ridge); c.lineWidth = 6; c.shadowColor = C.cyan; c.shadowBlur = 18; c.beginPath(); c.moveTo(380, floorY - 20); c.lineTo(470, floorY - 40); c.lineTo(530, floorY - 130); c.moveTo(550, floorY - 130); c.lineTo(610, floorY - 40); c.lineTo(700, floorY - 20); c.stroke(); c.restore(); }
    // survey ship + sonar
    const sx = lerp(260, 820, s.ship);
    c.fillStyle = '#1C2A3E'; c.beginPath(); c.moveTo(sx - 60, sea - 6); c.lineTo(sx + 60, sea - 6); c.lineTo(sx + 44, sea + 18); c.lineTo(sx - 44, sea + 18); c.closePath(); c.fill();
    c.fillRect(sx - 14, sea - 40, 28, 34); bloom(c, sx, sea - 30, 60, C.amber, 0.5);
    if (s.sonar > 0) for (let k = 0; k < 3; k++) { const ph = (t * 1.2 + k / 3) % 1; c.save(); c.globalAlpha = s.sonar * (1 - ph); c.strokeStyle = C.cyan; c.lineWidth = 4; c.beginPath(); c.arc(sx, sea + 18, 30 + ph * 300, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); c.restore(); }
  }

  function draw(ctx, t) {
    const X = (k, d = 0.45) => seg(t, L(k) - d, L(k) + 0.05);
    const a = { hut: 1 - X(3), map: X(3) - X(8) + X(12), hall: X(8) - X(9), gl: X(9) - X(10), sec: X(10) - X(12) };
    // ---- hut ----
    layer(ctx, clamp(a.hut), c => {
      const push = ease(seg(t, E('map') - 0.3, L(3) + 0.1));
      c.save(); camera(c, lerp(1.0, 1.05, seg(t, 0, E('map'))) * lerp(1, 2.3, push), lerp(540, 690, push), lerp(960, 595, push));
      hut(c, t, { mapGlow: seg(t, E('map') - 0.3, E('map') + 0.2), wx: seg(t, E('weather') - 0.3, E('weather')) * (1 - seg(t, E('rocks'), E('rocks') + 0.4)),
        look: t > E('map') - 0.6 ? 0.9 : (t > E('weather') - 0.2 && t < E('rocks') ? -0.8 : 0.3), mood: t > E('nobody') && t < L(1) ? 'worry' : (t > E('map') ? 'o' : 'flat'), point: t > E('map') - 0.3 });
      c.restore();
    });
    // ---- map ----
    layer(ctx, clamp(a.map), c => {
      let d = 1;
      if (t < L(4)) d = 1 - ease(seg(t, E('fit') - 0.2, E('fit') + 0.9));
      else if (t < L(6)) d = 1 - (1 - ease(seg(t, L(4) - 0.3, L(4) + 0.6)));
      else if (t < L(7)) d = 1 - ease(seg(t, E('coast') - 0.6, E('coast') + 0.5));
      else if (t < L(8)) d = ease(seg(t, E('drifted') - 0.2, E('drifted') + 1.8));
      else d = 1 + 0.06 * seg(t, L(12), TL.duration);
      const late = t > L(12) - 0.5;
      const z = late ? lerp(1.0, 1.08, seg(t, L(12), TL.duration)) : lerp(1.04, 1.0, seg(t, L(3), L(8)));
      c.save(); camera(c, z, 540, 960);
      const m = worldMap(c, t, d, {
        glow: 0.6 + 0.4 * seg(t, E('puzzle') - 0.3, E('puzzle')) * (1 - seg(t, L(4) - 0.3, L(4))),
        fossil: t < L(7) ? seg(t, E('fossils') - 0.3, E('fossils') + 0.2) : 0,
        bands: t < L(8) ? seg(t, E('rocks6') - 0.3, E('rocks6') + 0.3) : 0,
      });
      // the little swimmer tries to cross on line 5
      if (t > L(5) - 0.3 && t < L(6)) {
        const p = seg(t, E('swam') - 0.2, E('never'));
        const x = lerp(400, 470, p) + Math.sin(t * 6) * 4, y = 780 + Math.sin(t * 3) * 6;
        c.save(); c.translate(x, y); c.globalAlpha = seg(t, L(5) - 0.3, L(5) + 0.2); reptile(c, 1.3, C.mustard); c.restore();
        // dotted path across
        const dp = seg(t, E('never') - 0.3, E('ocean5'));
        c.save(); c.globalAlpha = dp; c.strokeStyle = C.white; c.lineWidth = 5; c.setLineDash([12, 14]); c.beginPath(); c.moveTo(480, 780); c.lineTo(lerp(480, 600, dp), 780); c.stroke(); c.restore();
        const xa = seg(t, E('never') - 0.1, E('never') + 0.25);
        if (xa > 0) { c.save(); c.globalAlpha = xa; c.strokeStyle = C.coral; c.lineWidth = 12; c.lineCap = 'round'; c.shadowColor = C.coral; c.shadowBlur = 16; const r = 34 * settle(xa); c.beginPath(); c.moveTo(560 - r, 740 - r); c.lineTo(560 + r, 740 + r); c.moveTo(560 + r, 740 - r); c.lineTo(560 - r, 740 + r); c.stroke(); c.restore(); }
      }
      // drift arrows
      const da = t < L(8) ? seg(t, E('drifted') - 0.2, E('drifted') + 0.3) * (1 - seg(t, L(8) - 0.5, L(8))) : seg(t, E('still') - 0.25, E('still') + 0.3);
      if (da > 0) { arrow(c, m.sa[0] - 40, 1080, m.sa[0] - 170, 1080, da, C.teal); arrow(c, m.af[0] + 20, 1080, m.af[0] + 150, 1080, da, C.coral); }
      c.restore();
    });
    // ---- lecture hall ----
    layer(ctx, clamp(a.hall), c => {
      c.save(); camera(c, lerp(1.0, 1.05, seg(t, L(8), L(9))), 540, 960);
      hall(c, t);
      const laugh = t > E('scoffed') - 0.1;
      const bob = laugh ? Math.abs(Math.sin(t * 8)) * 8 : 0;
      [[150, C.violet], [330, C.slate2 === undefined ? C.mustard : '#7A8AA6']].forEach(([x, col], k) => {
        c.save(); c.translate(0, -bob * (k ? 1 : 0.6));
        figure(c, x, FLOOR, { s: 0.85, body: k ? C.mustard : C.violet, rim: C.amber, rimSide: 1, t, look: 0.8, mood: laugh ? 'smile' : 'flat', armL: laugh ? [-130, -100] : [110, 95], armR: laugh && k ? [-50, -80] : [70, 85] });
        c.restore();
      });
      figure(c, 520, FLOOR, { s: 0.85, body: C.coral, rim: C.amber, rimSide: 1, t, look: 0.8, mood: t > E('push') - 0.2 ? 'o' : 'flat', armL: [110, 95], armR: t > E('push') ? [-40, -70] : [70, 85] });
      figure(c, 780, FLOOR, { s: 0.85, body: C.teal, rim: C.amber, rimSide: -1, t, look: -0.8, mood: t > E('push') ? 'worry' : 'flat', armL: [110, 95], armR: [70, 85] });
      c.restore();
    });
    // ---- Greenland ----
    layer(ctx, clamp(a.gl), c => {
      c.save(); camera(c, lerp(1.08, 1.0, seg(t, L(9) - 0.4, L(10))), 540, 960);
      greenland(c, t, seg(t, L(9), L(10)));
      c.restore();
    });
    // ---- ocean-floor section ----
    layer(ctx, clamp(a.sec), c => {
      c.save(); camera(c, lerp(1.0, 1.06, seg(t, L(10), L(12))), 540, 900);
      section(c, t, { ship: seg(t, L(10) - 0.4, E('ridge')), sonar: seg(t, E('floor') - 0.4, E('floor')) * (1 - seg(t, L(11) - 0.4, L(11))),
        ridge: seg(t, E('ridge') - 0.3, E('ridge') + 0.2) * (1 - 0.6 * seg(t, L(11), L(11) + 0.5)),
        magma: seg(t, E('rises') - 0.4, E('rises') + 0.3), flow: Math.max(0, t - E('rises')) * 0.5, drift: seg(t, E('apart') - 0.2, L(12)) });
      const ap = seg(t, E('apart') - 0.25, E('apart') + 0.3);
      arrow(c, 470, 720, 300, 720, ap, C.cyan); arrow(c, 610, 720, 780, 720, ap, C.cyan);
      c.restore();
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // ---- badges ----
    const off = (k, v) => v * (1 - seg(t, L(k) - 0.25, L(k)));
    const sw = (e1, e2) => 1 - seg(t, E(e2) - 0.35, E(e2) - 0.15);
    badge(ctx, 690, 1000, '1912', C.amber, off(1, seg(t, E('y1912') - 0.1, E('y1912') + 0.25)) * sw('y1912', 'move'), 56);
    badge(ctx, 690, 1000, 'CONTINENTS MOVE', C.cyan, off(1, seg(t, E('move') - 0.25, E('move') + 0.1)) * sw('move', 'nobody'), 38);
    badge(ctx, 690, 1000, 'NOBODY BELIEVED', C.coral, off(1, seg(t, E('nobody') - 0.25, E('nobody') + 0.1)), 38);
    badge(ctx, 690, 1000, 'WEATHER', C.cyan, off(2, seg(t, E('weather') - 0.25, E('weather') + 0.1)) * sw('weather', 'rocks'), 44);
    badge(ctx, 690, 1000, 'NOT ROCKS', C.coral, off(2, seg(t, E('rocks') - 0.25, E('rocks') + 0.1)), 44);
    badge(ctx, 540, 420, 'PUZZLE PIECES', C.amber, off(4, seg(t, E('puzzle') - 0.25, E('puzzle') + 0.1)), 42);
    badge(ctx, 540, 420, 'SAME FOSSILS', C.amber, off(5, seg(t, E('fossils') - 0.25, E('fossils') + 0.1)) * sw('fossils', 'both'), 42);
    badge(ctx, 540, 420, 'BOTH SIDES', C.amber, off(5, seg(t, E('both') - 0.25, E('both') + 0.1)), 42);
    badge(ctx, 540, 420, 'SHALLOW WATER', C.cyan, off(6, seg(t, E('swam') - 0.25, E('swam') + 0.1)) * sw('swam', 'never'), 40);
    badge(ctx, 540, 420, 'NEVER CROSSED', C.coral, off(6, seg(t, E('never') - 0.25, E('never') + 0.1)), 40);
    badge(ctx, 540, 420, 'ROCKS MATCH', C.violet, off(7, seg(t, E('rocks6') - 0.25, E('rocks6') + 0.1)), 42);
    badge(ctx, 540, 420, 'ONCE JOINED', C.amber, off(8, seg(t, E('joined') - 0.25, E('joined') + 0.1)) * sw('joined', 'drifted'), 42);
    badge(ctx, 540, 420, 'DRIFTED APART', C.cyan, off(8, seg(t, E('drifted') - 0.25, E('drifted') + 0.1)), 42);
    badge(ctx, 620, 450, 'SCOFFED', C.coral, off(9, seg(t, E('scoffed') - 0.25, E('scoffed') + 0.1)) * sw('scoffed', 'push'), 44);
    badge(ctx, 620, 450, 'WHAT PUSHES IT?', C.amber, off(9, seg(t, E('push') - 0.25, E('push') + 0.1)), 40);
    badge(ctx, 620, 450, 'NO ANSWER', C.coral, off(10, seg(t, E('answer') - 0.25, E('answer') + 0.1)) * sw('answer', 'y1930'), 42);
    badge(ctx, 620, 450, '1930', C.cyan, off(10, seg(t, E('y1930') - 0.25, E('y1930') + 0.1)), 54);
    badge(ctx, 540, 405, 'OCEAN FLOOR', C.cyan, off(11, seg(t, E('floor') - 0.25, E('floor') + 0.1)) * sw('floor', 'ridge'), 42);
    badge(ctx, 540, 405, 'GIANT RIDGE', C.cyan, off(11, seg(t, E('ridge') - 0.25, E('ridge') + 0.1)), 42);
    badge(ctx, 540, 405, 'NEW SEAFLOOR', C.amber, off(12, seg(t, E('rises') - 0.35, E('rises'))) * sw('rises', 'apart'), 42);
    badge(ctx, 540, 405, 'PUSHED APART', C.cyan, off(12, seg(t, E('apart') - 0.25, E('apart') + 0.1)), 42);
    badge(ctx, 540, 420, 'HE WAS RIGHT', C.amber, seg(t, E('right') - 0.25, E('right') + 0.1) * sw('right', 'still'), 44);
    badge(ctx, 540, 420, 'STILL MOVING', C.cyan, seg(t, E('still') - 0.25, E('still') + 0.1) * sw('still', 'fingernails'), 44);
    badge(ctx, 540, 420, 'FINGERNAIL SPEED', C.amber, seg(t, E('fingernails') - 0.25, E('fingernails') + 0.1), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
