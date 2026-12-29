// Scene module: "Why Earth is closest to the Sun in January" — sets: a snowy winter street at dusk, a shivering stickman
// under a low Sun → top view of Earth's slightly oval orbit (closest in January, farthest in July) → a big tilted Earth lit
// from the left: the north leans away, low thin beams spread over a long patch → split: north in snow, south on a summer
// beach → back on the snowy street, still shivering, at the closest point to the Sun.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Closest to the Sun', 'So why so cold?', 'A stretched orbit', '5 million km closer', 'More sunlight',
    "It's the tilt", 'A 23 degree lean', 'Low, thin sunlight', 'Summer down south', 'Shivering up close'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const SUNC = '#FFD27A', SNOW = '#DCE8F5', OCEAN = '#2F7FC8', LAND = '#3FA37A', ICE = '#BFD8EE';
  const STARS = (() => { const r = mulberry(8); return Array.from({ length: 90 }, () => ({ x: r() * 1400 - 160, y: r() * 1800, s: 1 + r() * 2.2, p: r() * 6 })); })();
  function stars(ctx, t, a = 1) { for (const st of STARS) { ctx.globalAlpha = a * (0.35 + 0.35 * Math.sin(t * 1.3 + st.p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  const FLAKES = (() => { const r = mulberry(31); return Array.from({ length: 110 }, () => ({ x: r() * 1300 - 100, y: r() * 1300, s: 2 + r() * 4, v: 40 + r() * 70, p: r() * 6 })); })();
  function snowfall(ctx, t, x0 = -100, x1 = 1200, a = 1) {
    ctx.fillStyle = SNOW;
    for (const f of FLAKES) { const x = x0 + ((f.x - x0 + Math.sin(t * 0.8 + f.p) * 30) % (x1 - x0) + (x1 - x0)) % (x1 - x0), y = (f.y + t * f.v) % 1300 + 100;
      ctx.globalAlpha = a * 0.75; ctx.beginPath(); ctx.arc(x, y, f.s, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function sunDisc(ctx, x, y, r, a = 1) {
    bloom(ctx, x, y, r * 4, C.amber, 0.55 * a); bloom(ctx, x, y, r * 2, SUNC, 0.7 * a);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#FFF6DE'); g.addColorStop(0.6, SUNC); g.addColorStop(1, C.amber);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  // shivering stickman with scarf
  function shiverer(ctx, x, y, t, o = {}) {
    const sh = (o.shiver ?? 1) * Math.sin(t * 38) * 3.5;
    const f = figure(ctx, x + sh, y, { s: o.s || 1, body: o.body || C.teal, rim: o.rim || C.cyan, rimSide: o.rimSide || 1, t, look: o.look ?? 0.5,
      mood: o.mood || 'worry', armL: o.armL || [60, -150], armR: o.armR || [120, -30] });
    const s = o.s || 1;
    if (o.scarf !== false) { ctx.save(); rr(ctx, f.head[0] - 40 * s, f.head[1] + 46 * s, 80 * s, 20 * s, 10 * s); ctx.fillStyle = C.coral; ctx.fill();
      rr(ctx, f.head[0] + 14 * s, f.head[1] + 56 * s, 18 * s, 56 * s, 8 * s); ctx.fill();
      ctx.fillStyle = C.coral; rr(ctx, f.head[0] - 46 * s, f.head[1] - 56 * s, 92 * s, 34 * s, 16 * s); ctx.fill(); // beanie
      ctx.beginPath(); ctx.arc(f.head[0], f.head[1] - 62 * s, 12 * s, 0, 7); ctx.fillStyle = SNOW; ctx.fill(); ctx.restore(); }
    if (o.breath > 0) { const k = (t * 0.7) % 1; ctx.save(); ctx.globalAlpha = o.breath * (1 - k) * 0.5; ctx.fillStyle = SNOW;
      ctx.beginPath(); ctx.arc(f.head[0] + 70 * s + k * 60 * s, f.head[1] + 10 * s - k * 30 * s, (14 + k * 30) * s, 0, 7); ctx.fill(); ctx.restore(); }
    return f;
  }

  // ---------- snowy street at dusk ----------
  function street(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 860);
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#0B1424'); g.addColorStop(0.65, '#16263B'); g.addColorStop(1, '#3A3F55');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1760);
    stars(ctx, t, 0.5);
    sunDisc(ctx, s.sunX ?? 610, s.sunY ?? 900, s.sunR ?? 70, s.sunA ?? 1);
    // far snowy hills
    ctx.fillStyle = '#2A3A50'; ctx.beginPath(); ctx.moveTo(-600, 1060); for (let x = -600; x <= 1700; x += 60) ctx.lineTo(x, 1040 - 30 * Math.sin(x * 0.006)); ctx.lineTo(1700, 1200); ctx.lineTo(-600, 1200); ctx.fill();
    // houses
    const hs = [[-40, 230, 300], [210, 190, 240], [730, 180, 200]];
    for (const [hx, hw, hh] of hs) { ctx.fillStyle = '#111C2C'; ctx.fillRect(hx, 1130 - hh, hw, hh);
      ctx.beginPath(); ctx.moveTo(hx - 20, 1130 - hh); ctx.lineTo(hx + hw / 2, 1130 - hh - 90); ctx.lineTo(hx + hw + 20, 1130 - hh); ctx.fill();
      ctx.fillStyle = SNOW; ctx.beginPath(); ctx.moveTo(hx - 22, 1130 - hh + 4); ctx.lineTo(hx + hw / 2, 1130 - hh - 92); ctx.lineTo(hx + hw + 22, 1130 - hh + 4); ctx.lineTo(hx + hw + 22, 1130 - hh - 10); ctx.lineTo(hx + hw / 2, 1130 - hh - 106); ctx.lineTo(hx - 22, 1130 - hh - 10); ctx.fill();
      for (let k = 0; k < 2; k++) { const wx = hx + 30 + k * (hw - 110); rr(ctx, wx, 1130 - hh + 60, 50, 60, 6); ctx.fillStyle = C.amber; ctx.fill(); bloom(ctx, wx + 25, 1130 - hh + 90, 70, C.amber, 0.35); } }
    // lamp
    ctx.fillStyle = '#1A2638'; ctx.fillRect(970, 760, 12, 370); rr(ctx, 950, 740, 52, 34, 8); ctx.fill();
    bloom(ctx, 976, 770, 220, C.amber, 0.5);
    // snowy ground
    const gg = ctx.createLinearGradient(0, 1120, 0, 1300); gg.addColorStop(0, '#C7D6E8'); gg.addColorStop(1, '#5A6E8C');
    ctx.fillStyle = gg; ctx.fillRect(-600, 1125, W + 1200, 1400);
    shiverer(ctx, 450, 1135, t, { mood: s.mood || 'worry', breath: 1, look: s.look ?? 0.6 });
    snowfall(ctx, t);
    ctx.restore();
  }

  // ---------- orbit, top view ----------
  function orbit(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-600, -600, W + 1200, H + 1200); stars(ctx, t, 0.7);
    const cx = 540, cy = 700, a = lerp(330, 345, s.oval), b = lerp(330, 300, s.oval), sx = cx - 70 * s.oval;
    // orbit path
    ctx.strokeStyle = hexA(C.cyan, 0.55); ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    if (s.circ > 0) { ctx.save(); ctx.globalAlpha = s.circ; ctx.setLineDash([12, 14]); ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 330, 0, 7); ctx.stroke(); ctx.restore(); }
    // rays toward January Earth
    if (s.rays > 0) { for (let k = -3; k <= 3; k++) { ctx.save(); ctx.globalAlpha = s.rays * 0.5; ctx.strokeStyle = SUNC; ctx.lineWidth = 6 + 4 * s.rays; ctx.shadowColor = SUNC; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(sx - 60, cy + k * 12); ctx.lineTo(cx - a + 30, cy + k * 7); ctx.stroke(); ctx.restore(); } }
    sunDisc(ctx, sx, cy, 62);
    const ep = th => [cx + a * Math.cos(th), cy + b * Math.sin(th)];
    // distance lines
    if (s.dist > 0) {
      const [jx, jy] = ep(Math.PI), [ux, uy] = ep(0);
      ctx.save(); ctx.globalAlpha = s.dist; ctx.lineWidth = 6; ctx.strokeStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(sx - 70, cy + 0); ctx.lineTo(jx + 30, jy); ctx.stroke();
      ctx.strokeStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(sx + 70, cy); ctx.lineTo(ux - 30, uy); ctx.stroke(); ctx.restore();
    }
    // July ghost
    if (s.july > 0) { const [ux, uy] = ep(0); ctx.save(); ctx.globalAlpha = s.july * 0.75; earthDot(ctx, ux, uy, 24); ctx.restore();
      txt(ctx, 'FARTHEST', ux - 40, uy - 120, 34, C.cyan, 'center', s.july); txt(ctx, 'JULY', ux - 40, uy - 76, 34, C.white, 'center', s.july); }
    const [ex, ey] = ep(s.th);
    earthDot(ctx, ex, ey, 26);
    txt(ctx, 'CLOSEST', 210, cy - 120, 34, C.amber, 'center', s.jan); txt(ctx, 'JANUARY', 210, cy - 76, 34, C.white, 'center', s.jan);
    ctx.restore();
  }
  function earthDot(ctx, x, y, r) {
    bloom(ctx, x, y, r * 3, OCEAN, 0.6);
    const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 2, x, y, r); g.addColorStop(0, '#9ED4FF'); g.addColorStop(1, '#1A4A86');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }

  // ---------- big tilted Earth ----------
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-600, -600, W + 1200, H + 1200); stars(ctx, t, 0.6);
    const cx = 620, cy = 720, R = 230, tilt = s.tilt * 23 * Math.PI / 180;
    // Sun off the left edge
    bloom(ctx, -120, cy, 700, C.amber, 0.45); bloom(ctx, -120, cy, 320, SUNC, 0.7);
    // general light rays
    for (let k = -4; k <= 4; k++) { ctx.save(); ctx.globalAlpha = 0.14 * s.rays; ctx.strokeStyle = SUNC; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, cy + k * 70); ctx.lineTo(cx - Math.sqrt(Math.max(0, R * R - (k * 70) ** 2)), cy + k * 70); ctx.stroke(); ctx.restore(); }
    // planet
    bloom(ctx, cx, cy, R * 1.6, OCEAN, 0.3);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.translate(cx, cy); ctx.rotate(tilt);
    const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#5AA8E8'); g.addColorStop(0.5, OCEAN); g.addColorStop(1, '#1E5FA8'); ctx.fillStyle = g; ctx.fillRect(-R, -R, 2 * R, 2 * R);
    ctx.fillStyle = ICE; ctx.fillRect(-R, -R, 2 * R, 50); ctx.fillRect(-R, R - 44, 2 * R, 44);
    const r = mulberry(9); ctx.fillStyle = LAND;
    for (let k = 0; k < 9; k++) { ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse((r() - 0.5) * 1.6 * R, (r() - 0.5) * 1.5 * R, 40 + r() * 70, 25 + r() * 45, r() * 3, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    // night side
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip(); const sh = ctx.createLinearGradient(cx - R * 0.2, 0, cx + R, 0); sh.addColorStop(0, 'rgba(3,6,14,0)'); sh.addColorStop(1, 'rgba(3,6,14,0.78)'); ctx.fillStyle = sh; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); ctx.restore();
    // axis
    const ax = Math.sin(tilt), ay = -Math.cos(tilt);
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.shadowColor = C.white; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(cx - ax * 300, cy - ay * 300); ctx.lineTo(cx + ax * 300, cy + ay * 300); ctx.stroke(); ctx.restore();
    txt(ctx, 'N', cx + ax * 340, cy + ay * 340, 44, C.cyan); txt(ctx, 'S', cx - ax * 340, cy - ay * 340, 44, C.amber);
    if (s.ang > 0) { ctx.save(); ctx.globalAlpha = s.ang; ctx.setLineDash([10, 10]); ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy - 230); ctx.lineTo(cx, cy - 320); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(cx, cy, 290, -Math.PI / 2, -Math.PI / 2 + tilt); ctx.stroke(); ctx.restore(); }
    // two beams of equal width: high north (long thin patch) vs centre (short, strong patch)
    if (s.beams > 0) {
      const beam = (yc, col, a) => {
        const y1 = yc - 40, y2 = yc + 40, hx = y => cx - Math.sqrt(R * R - (y - cy) ** 2);
        ctx.save(); ctx.globalAlpha = a * 0.5; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(hx(y1), y1); ctx.lineTo(hx(y2), y2); ctx.lineTo(0, y2); ctx.fill(); ctx.restore();
        const ang = y => (Math.atan2(y - cy, hx(y) - cx) + 2 * Math.PI) % (2 * Math.PI);
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.arc(cx, cy, R - 6, Math.min(ang(y1), ang(y2)), Math.max(ang(y1), ang(y2))); ctx.stroke(); ctx.restore();
      };
      beam(cy - 175, SUNC, s.beams); beam(cy + 20, C.amber, s.beams2);
      txt(ctx, 'LOW AND THIN', 230, cy - 260, 40, SUNC, 'center', s.lowLab);
    }
    ctx.restore();
  }

  // ---------- north vs south split ----------
  function split(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#060B18'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // north: snow
    ctx.save(); ctx.beginPath(); ctx.rect(0, 340, 536, 800); ctx.clip();
    let g = ctx.createLinearGradient(0, 340, 0, 1140); g.addColorStop(0, '#0E1A2E'); g.addColorStop(1, '#2A3A50'); ctx.fillStyle = g; ctx.fillRect(0, 340, 540, 800);
    sunDisc(ctx, 420, 990, 40, 0.8);
    ctx.fillStyle = '#C7D6E8'; ctx.fillRect(0, 1010, 540, 140);
    shiverer(ctx, 260, 1030, t, { s: 0.8, breath: 1, look: 0.4 });
    snowfall(ctx, t, 0, 540, 0.9);
    ctx.restore();
    // south: summer beach
    ctx.save(); ctx.beginPath(); ctx.rect(544, 340, 536, 800); ctx.clip();
    g = ctx.createLinearGradient(0, 340, 0, 1140); g.addColorStop(0, '#1C3A66'); g.addColorStop(1, '#C9874A'); ctx.fillStyle = g; ctx.fillRect(540, 340, 540, 800);
    sunDisc(ctx, 810, 500, 70, 1);
    ctx.fillStyle = '#2C6FA8'; ctx.fillRect(540, 940, 540, 80);
    ctx.fillStyle = '#E2B878'; ctx.fillRect(540, 1010, 540, 140);
    // umbrella
    ctx.fillStyle = '#2A1E14'; ctx.fillRect(668, 800, 8, 220);
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.moveTo(582, 820); ctx.quadraticCurveTo(672, 720, 762, 820); ctx.fill();
    figure(ctx, 830, 1030, { s: 0.8, body: C.mustard, rim: C.amber, rimSide: -1, t, look: -0.3, mood: 'smile', armL: [200, 250], armR: [-30, -70] });
    ctx.restore();
    ctx.fillStyle = '#0A1220'; ctx.fillRect(536, 340, 8, 800);
    txt(ctx, 'NORTH: WINTER', 268, 400, 36, C.cyan, 'center', s.labN);
    txt(ctx, 'SOUTH: SUMMER', 812, 400, 36, C.amber, 'center', s.labS);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aO = seg(t, L(2) - 0.4, L(2) + 0.1), aG = seg(t, L(5) - 0.4, L(5) + 0.1), aS = seg(t, L(8) - 0.4, L(8) + 0.1), aE = seg(t, L(9) - 0.4, L(9) + 0.1);
    if (aO < 1) street(ctx, t, { z: lerp(1.0, 1.12, ease(seg(t, 0, L(2)))), cy: lerp(860, 900, seg(t, 0, L(2))), sunR: lerp(60, 80, seg(t, E('close0') - 0.3, E('gets'))), look: t > E('winter') ? 0.2 : 0.7 });
    layerN(ctx, aO * (1 - aG), c => {
      const th = lerp(Math.PI * 0.35, Math.PI, ease(seg(t, L(2) - 0.4, E('january3') + 0.2)));
      orbit(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(2) - 0.4, L(3)))), oval: ease(seg(t, E('circle') - 0.3, E('circle') + 0.8)), circ: seg(t, E('orbit') - 0.3, E('orbit')) * (1 - seg(t, E('circle') + 0.8, E('circle') + 1.4)),
        th, jan: seg(t, E('january3') - 0.3, E('january3')), july: seg(t, E('july') - 0.3, E('july')), dist: seg(t, E('five') - 0.3, E('five')) * (1 - seg(t, E('seven') - 0.4, E('seven'))),
        rays: seg(t, E('seven') - 0.3, E('seven') + 0.3) });
    }, 0);
    layerN(ctx, aG * (1 - aS), c => globe(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(5) - 0.4, L(6)))), tilt: ease(seg(t, E('leans6') - 0.3, E('leans6') + 0.8)), rays: 1,
      ang: seg(t, E('twenty') - 0.3, E('twenty')) * (1 - seg(t, L(7) - 0.4, L(7))), beams: seg(t, E('low') - 0.4, E('low')), beams2: seg(t, E('low') + 0.1, E('low') + 0.5), lowLab: seg(t, E('low') - 0.2, E('low') + 0.2) }), 1);
    layerN(ctx, aS * (1 - aE), c => split(c, t, { z: lerp(1.06, 1.0, out(seg(t, L(8) - 0.4, L(9)))), labN: seg(t, L(8) - 0.2, L(8) + 0.2), labS: seg(t, E('south') - 0.3, E('south')) }), 2);
    layerN(ctx, aE, c => street(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(9) - 0.4, L(9) + 2))), cy: 880, sunR: lerp(80, 110, seg(t, E('closest') - 0.3, E('sun9') + 0.3)), mood: 'worry', look: 0.6 }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e, d = 0.2) => 1 - seg(t, E(e) - d - 0.2, E(e) - d);
    const tillL = k => 1 - seg(t, L(k) - 0.25, L(k));
    badge(ctx, 540, 1460, 'CLOSE TO THE SUN', C.amber, on('close0') * till('winter'), 48);
    badge(ctx, 540, 1460, 'WINTER UP NORTH', C.cyan, on('winter') * tillL(2), 48);
    badge(ctx, 540, 1460, 'NOT A PERFECT CIRCLE', C.cyan, on('circle') * tillL(3), 44);
    badge(ctx, 540, 1460, '5 MILLION KM CLOSER', C.amber, on('five') * tillL(4), 46);
    badge(ctx, 540, 1460, '7% MORE SUNLIGHT', C.amber, on('seven') * tillL(5), 48);
    badge(ctx, 540, 1460, 'NOT DISTANCE', C.coral, on('distance') * till('tilt'), 48);
    badge(ctx, 540, 1460, 'TILT', C.cyan, on('tilt') * till('twenty'), 56);
    badge(ctx, 540, 1460, '23 DEGREES', C.amber, on('twenty') * tillL(7), 52);
    badge(ctx, 540, 1460, 'NORTH TILTS AWAY', C.cyan, on('away') * till('low'), 46);
    badge(ctx, 540, 1460, 'LOW AND THIN', SUNC, on('low') * tillL(8), 48);
    badge(ctx, 540, 1460, 'SUMMER IN AUSTRALIA', C.amber, on('summer') * tillL(9), 44);
    badge(ctx, 540, 1460, 'CLOSEST POINT TO THE SUN', C.amber, on('closest'), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
