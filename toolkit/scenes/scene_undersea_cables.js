// Scene module: "How the internet crosses the ocean" — sets: night harbour (a message pulse runs from the phone into a cable;
// a satellite gets crossed out; camera sinks under the water) → deep seabed (cable vs garden hose) → cable cross-section (glass strands) →
// inside one glass strand (on/off flashes, bouncing beam, many colours) → seabed long view (signal fades, repeater boosts it) →
// stylised globe (cables drawn on, ring around Earth) → seabed dangers (shark passes, anchor snags, net) → globe (a cable breaks,
// data reroutes) → harbour again (pulse rises back to the phone).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Across the ocean', 'Not satellites', 'Thick as a hose', 'Strands of glass', 'Messages of light', 'Trapped in the glass',
    'Many colours at once', 'Boosted on the way', 'Over a million km', 'The real danger', 'Another route', 'It came as light'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const LIGHT = '#7FF0FF', SEA0 = '#0B2236', SEA1 = '#030A14';
  function along(pts, u) {
    const ls = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(d); tot += d; }
    let d = clamp(u) * tot; for (let i = 0; i < ls.length; i++) { if (d <= ls[i] || i === ls.length - 1) { const f = ls[i] ? clamp(d / ls[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= ls[i]; }
    return pts[pts.length - 1];
  }
  function pulse(ctx, x, y, a = 1, r = 16) { if (a <= 0) return; bloom(ctx, x, y, r * 7, LIGHT, 0.75 * a); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#F4FDFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  function cross(ctx, x, y, s, p) {
    if (p <= 0) return; ctx.save(); ctx.strokeStyle = C.coral; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 18;
    const a = out(seg(p, 0, 0.5)), b = out(seg(p, 0.5, 1));
    ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore();
  }
  const SNOW = (() => { const r = mulberry(5); return Array.from({ length: 90 }, () => [r() * W, r() * H, 1 + r() * 2.5, 8 + r() * 18, r() * 6]); })();
  function snow(ctx, t, a = 0.5) { ctx.fillStyle = '#BFE8F0'; for (const [x, y, s, v, p] of SNOW) { ctx.globalAlpha = a * (0.4 + 0.4 * Math.sin(t + p)); ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.5 + p) * 12, (y + t * v) % H, s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  function fish(ctx, x, y, s, dir, col, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 60, 26, 0, 0, 7); ctx.fill();
    const w = Math.sin(t * 8) * 8; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-95, -26 + w); ctx.lineTo(-95, 26 + w); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(32, -6, 6, 0, 7); ctx.fill(); ctx.restore();
  }

  // ---------- set A: harbour ----------
  const STARS = (() => { const r = mulberry(31); return Array.from({ length: 120 }, () => [r() * 1600 - 260, r() * 900 - 120, 0.7 + r() * 2, r() * 6]); })();
  const SKY = (() => { const r = mulberry(4); const a = []; let x = 560; while (x < 1500) { const w = 30 + r() * 60; a.push([x, w, 50 + r() * 200, r()]); x += w + 6; } return a; })();
  const CABLE = [[540, 1010], [640, 1200], [820, 1500], [1000, 1800], [1300, 2100]];
  function harbour(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy, 0, 0);
    const g = ctx.createLinearGradient(0, -600, 0, 1000); g.addColorStop(0, '#070E1C'); g.addColorStop(1, '#1C2E4C');
    ctx.fillStyle = g; ctx.fillRect(-600, -800, W + 1200, 1800);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t * 1.2 + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    bloom(ctx, 200, 420, 240, '#DDE8FF', 0.3); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(200, 420, 46, 0, 7); ctx.fill();
    // satellite
    if (s.sat > 0) {
      const sx = 760 + Math.sin(t * 0.3) * 20, sy = 470; ctx.save(); ctx.globalAlpha = s.sat; ctx.translate(sx, sy); ctx.rotate(-0.25);
      ctx.fillStyle = '#3A4A60'; rr(ctx, -34, -24, 68, 48, 8); ctx.fill();
      ctx.fillStyle = '#24406A'; for (const k of [-1, 1]) { ctx.fillRect(k > 0 ? 44 : -134, -18, 90, 36); }
      ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 2; for (const k of [-1, 1]) for (let i = 1; i < 4; i++) { const x0 = k > 0 ? 44 : -134; ctx.beginPath(); ctx.moveTo(x0 + i * 22.5, -18); ctx.lineTo(x0 + i * 22.5, 18); ctx.stroke(); }
      ctx.fillStyle = C.coral; ctx.globalAlpha = s.sat * (Math.sin(t * 5) > 0 ? 1 : 0.2); ctx.beginPath(); ctx.arc(0, -32, 6, 0, 7); ctx.fill();
      ctx.restore(); cross(ctx, sx, sy, 110, s.x);
    }
    // far city across the bay
    for (const [x, w, h, r] of SKY) { ctx.fillStyle = '#0D1628'; ctx.fillRect(x, 1000 - h, w, h); for (let k = 0; k < 4; k++) if (r * 7 % 1 > 0.3 + k * 0.15) { ctx.fillStyle = hexA(C.amber, 0.6); ctx.fillRect(x + 8 + k * 10 % w, 1010 - h + k * 30, 6, 8); } }
    // water
    const wg = ctx.createLinearGradient(0, 1000, 0, 2400); wg.addColorStop(0, SEA0); wg.addColorStop(1, SEA1);
    ctx.fillStyle = wg; ctx.fillRect(-600, 1000, W + 1200, 1800);
    ctx.strokeStyle = hexA('#DDE8FF', 0.25); ctx.lineWidth = 3;
    for (let k = 0; k < 9; k++) { const y = 1012 + k * 14, x = 60 + ((k * 137 + t * 30) % 300); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 80 - k * 4, y); ctx.stroke(); }
    // light rays under water
    ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = '#9FD8FF';
    for (let k = 0; k < 4; k++) { const x = 100 + k * 260 + Math.sin(t * 0.4 + k) * 30; ctx.beginPath(); ctx.moveTo(x, 1000); ctx.lineTo(x + 80, 1000); ctx.lineTo(x + 300, 2200); ctx.lineTo(x + 160, 2200); ctx.fill(); }
    ctx.restore();
    // seabed slope + cable
    ctx.fillStyle = '#101A24'; ctx.beginPath(); ctx.moveTo(-600, 1000); ctx.lineTo(500, 1000);
    for (const [x, y] of CABLE) ctx.lineTo(x, y + 26); ctx.lineTo(1700, 2400); ctx.lineTo(-600, 2400); ctx.fill();
    ctx.save(); ctx.strokeStyle = '#1C2632'; ctx.lineWidth = 22; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); CABLE.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    ctx.strokeStyle = hexA(C.cyan, 0.35 + 0.3 * s.glow); ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 3; k++) fish(ctx, 200 + ((t * 40 + k * 300) % 900) - 200, 1350 + k * 220, 0.5, 1, '#16324A', t + k);
    // pier + landing hut
    ctx.fillStyle = '#1C2A3E'; ctx.fillRect(-600, 980, 1160, 26); for (let x = -100; x < 560; x += 120) ctx.fillRect(x, 1006, 14, 120);
    ctx.fillStyle = '#24344C'; rr(ctx, 440, 860, 120, 120, 8); ctx.fill(); ctx.fillStyle = C.amber; ctx.fillRect(468, 890, 30, 26); bloom(ctx, 483, 903, 120, C.amber, 0.35);
    // the man
    const f = figure(ctx, 290, 980, { s: 0.95, body: C.teal, rim: C.cyan, rimSide: -1, t, look: s.look, mood: s.mood, holdPhone: true, phoneGlow: s.phone > 0.5 ? '#BFF6FF' : C.cyan, armR: [40, -70] });
    if (s.phone > 0) bloom(ctx, f.hand[0], f.hand[1] - 12, 220, LIGHT, 0.5 * s.phone);
    const path = [[f.hand[0], f.hand[1] - 20], [500, 850], [540, 1010], ...CABLE.slice(1)];
    if (s.pu >= 0 && s.pu <= 1) { const [px, py] = along(path, s.pu); pulse(ctx, px, py, s.pa); }
    ctx.restore();
  }

  // ---------- set B: seabed (hose / long / danger) ----------
  function seabed(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960, s.shx || 0, 0);
    const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#04101E'); g.addColorStop(1, '#0B2034');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.save(); ctx.globalAlpha = 0.06; ctx.fillStyle = '#9FD8FF'; for (let k = 0; k < 3; k++) { const x = 160 + k * 330; ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x + 70, -400); ctx.lineTo(x + 260, 1100); ctx.lineTo(x + 120, 1100); ctx.fill(); } ctx.restore();
    snow(ctx, t, 0.45);
    if (s.fish) fish(ctx, lerp(1250, -200, ((t * 0.08) % 1)), 640, 0.9, -1, '#183A54', t);
    // shark silhouette
    if (s.shark > 0) { const x = lerp(-300, 1400, s.shark); ctx.save(); ctx.translate(x, 600); ctx.fillStyle = '#1A2E44';
      ctx.beginPath(); ctx.ellipse(0, 0, 200, 52, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(40, -120); ctx.lineTo(70, -40); ctx.fill();
      const w = Math.sin(t * 6) * 14; ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(-270, -70 + w); ctx.lineTo(-250, 0); ctx.lineTo(-270, 70 + w); ctx.fill();
      ctx.beginPath(); ctx.moveTo(40, 30); ctx.lineTo(0, 100); ctx.lineTo(90, 40); ctx.fill(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(150, -10, 7, 0, 7); ctx.fill(); ctx.restore(); }
    // seabed
    const fy = 1070; ctx.fillStyle = '#131E2A'; ctx.beginPath(); ctx.moveTo(-600, fy); for (let x = -600; x <= 1700; x += 40) ctx.lineTo(x, fy + Math.sin(x * 0.01) * 10); ctx.lineTo(1700, 2200); ctx.lineTo(-600, 2200); ctx.fill();
    ctx.fillStyle = '#1A2838'; for (const [x, r] of [[120, 40], [880, 60], [980, 30], [330, 24]]) { ctx.beginPath(); ctx.ellipse(x, fy + 6, r * 1.4, r * 0.7, 0, Math.PI, 0); ctx.fill(); }
    // net drifting in
    if (s.net > 0) { ctx.save(); ctx.globalAlpha = 0.7 * s.net; ctx.strokeStyle = '#9AA8BC'; ctx.lineWidth = 2.5; const ox = lerp(-700, -80, out(s.net));
      for (let i = 0; i <= 14; i++) { ctx.beginPath(); for (let j = 0; j <= 10; j++) { const x = ox + i * 50 + Math.sin(j * 0.5 + t) * 12, y = 700 + j * 36 + Math.sin(i * 0.4 + t) * 10; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      for (let j = 0; j <= 10; j++) { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const x = ox + i * 50 + Math.sin(j * 0.5 + t) * 12, y = 700 + j * 36 + Math.sin(i * 0.4 + t) * 10; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore(); }
    // cable (bent by the anchor if it snags)
    const cy = 1040, bend = s.snag || 0, ax = s.ax || 640;
    const cpts = []; for (let x = -300; x <= 1400; x += 20) cpts.push([x, cy + Math.sin(x * 0.006) * 8 - bend * 120 * Math.exp(-Math.pow((x - ax) / 160, 2))]);
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#34475F'; ctx.lineWidth = 34; ctx.beginPath(); cpts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); cpts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] - 10) : ctx.moveTo(p[0], p[1] - 8)); ctx.stroke(); ctx.restore();
    // garden hose for scale
    if (s.hose > 0) { ctx.save(); ctx.globalAlpha = s.hose; const hy = lerp(820, 900, out(s.hose)); ctx.lineCap = 'round';
      ctx.strokeStyle = '#2E8A6A'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(180, hy); ctx.lineTo(860, hy); ctx.stroke();
      ctx.strokeStyle = hexA('#9FF0C8', 0.5); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(180, hy - 8); ctx.lineTo(860, hy - 8); ctx.stroke();
      ctx.fillStyle = '#C8A040'; rr(ctx, 860, hy - 24, 60, 48, 8); ctx.fill(); ctx.fillStyle = '#9AA8BC'; rr(ctx, 918, hy - 14, 30, 28, 4); ctx.fill(); ctx.restore();
      arrow(ctx, 540, hy + 30, 540, cy - 30, s.hose, C.amber); }
    // repeater + travelling pulse
    if (s.rep) {
      const rx = 640; ctx.save(); ctx.fillStyle = '#2A3A50'; rr(ctx, rx - 80, cy - 40, 160, 80, 36); ctx.fill();
      const fl = s.flash || 0; ctx.strokeStyle = mix('#4A5A70', LIGHT, fl); ctx.lineWidth = 6; ctx.shadowColor = LIGHT; ctx.shadowBlur = 30 * fl;
      for (const k of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(rx + k, cy - 36); ctx.lineTo(rx + k, cy + 36); ctx.stroke(); } ctx.restore();
      bloom(ctx, rx, cy, 260, LIGHT, 0.5 * fl);
      if (s.px !== undefined) pulse(ctx, s.px, cy - 6, s.pa, 14);
    }
    // anchor on a chain
    if (s.anchor > 0) {
      const ay = lerp(-300, cy - 60, out(s.anchor)) - bend * 90;
      ctx.save(); ctx.strokeStyle = '#6A7A90'; ctx.lineWidth = 8; ctx.setLineDash([22, 10]); ctx.beginPath(); ctx.moveTo(ax + 120, -400); ctx.lineTo(ax, ay - 110); ctx.stroke(); ctx.setLineDash([]);
      ctx.translate(ax, ay); ctx.rotate(-0.25 * bend); ctx.strokeStyle = '#7C8CA2'; ctx.lineWidth = 22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(0, 60); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 80, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-60, -70); ctx.lineTo(60, -70); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -126, 18, 0, 7); ctx.stroke(); ctx.restore();
      if (s.spark > 0) { const r = mulberry(Math.floor(t * 14)); bloom(ctx, ax, cy - bend * 100, 200, C.coral, 0.6 * s.spark);
        ctx.strokeStyle = '#FFD9A0'; ctx.lineWidth = 4; for (let k = 0; k < 8; k++) { const a = r() * 6.3, l = 30 + r() * 60; ctx.globalAlpha = s.spark; ctx.beginPath(); ctx.moveTo(ax, cy - bend * 100); ctx.lineTo(ax + Math.cos(a) * l, cy - bend * 100 + Math.sin(a) * l); ctx.stroke(); } ctx.globalAlpha = 1; }
    }
    ctx.restore();
  }

  // ---------- set C: cross-section ----------
  function section(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820, 0, 0);
    const g = ctx.createRadialGradient(540, 820, 50, 540, 820, 1000); g.addColorStop(0, '#13243A'); g.addColorStop(1, '#050B16');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200); snow(ctx, t, 0.3);
    const cx = 540, cy = 820, R = 300;
    // body of the cable going back
    ctx.fillStyle = '#0E1520'; ctx.beginPath(); ctx.moveTo(cx - R * 0.71, cy - R * 0.71); ctx.lineTo(-200, 200); ctx.lineTo(60, -40); ctx.lineTo(cx + R * 0.71, cy - R * 0.71 - 10); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = '#141C28'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.stroke();
    for (let k = 0; k < 26; k++) { const a = k / 26 * Math.PI * 2; ctx.fillStyle = '#5A6A80'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 245, cy + Math.sin(a) * 245, 26, 0, 7); ctx.fill(); ctx.fillStyle = hexA('#DDE8FF', 0.25); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 245 - 8, cy + Math.sin(a) * 245 - 8, 8, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.arc(cx, cy, 205, 0, 7); ctx.fillStyle = '#B87333'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 180, 0, 7); ctx.fillStyle = '#0E1622'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 80, 0, 7); ctx.fillStyle = '#1A2A3C'; ctx.fill(); ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 6; ctx.stroke();
    const gl = s.glass;
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2, x = cx + Math.cos(a) * 42, y = cy + Math.sin(a) * 42;
      bloom(ctx, x, y, 40, LIGHT, 0.7 * gl * (0.7 + 0.3 * Math.sin(t * 7 + k))); ctx.fillStyle = mix('#3A5068', '#E8FDFF', gl); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); }
    // hair comparison (thin wavy line beside a strand, at high zoom)
    if (s.hair > 0) { ctx.save(); ctx.globalAlpha = s.hair; ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath();
      for (let k = 0; k <= 30; k++) { const x = cx - 140 + k * 10, y = cy + 120 + Math.sin(k * 0.4 + t) * 6; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = hexA(C.amber, 0.5); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- set D: inside the glass strand ----------
  const BITS = '1011001110100101110010110100111010010111';
  const BOKEH = (() => { const r = mulberry(77); return Array.from({ length: 26 }, () => [r() * W, 300 + r() * 1300, 20 + r() * 60, r() * 6]); })();
  function fibre(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820, 0, 0);
    ctx.fillStyle = '#050A14'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    for (const [x, y, r, p] of BOKEH) bloom(ctx, x, y, r, '#3A6A9A', 0.12 + 0.06 * Math.sin(t + p));
    const y0 = 690, y1 = 950, cyy = (y0 + y1) / 2;
    const gg = ctx.createLinearGradient(0, y0 - 40, 0, y1 + 40); gg.addColorStop(0, hexA('#BFE8FF', 0.2)); gg.addColorStop(0.15, hexA('#7FC8E8', 0.08)); gg.addColorStop(0.5, hexA('#7FC8E8', 0.04)); gg.addColorStop(0.85, hexA('#7FC8E8', 0.08)); gg.addColorStop(1, hexA('#BFE8FF', 0.2));
    ctx.fillStyle = gg; ctx.fillRect(-600, y0 - 40, W + 1200, y1 - y0 + 80);
    ctx.strokeStyle = hexA('#DDF6FF', 0.55); ctx.lineWidth = 4; for (const y of [y0, y1]) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(W + 600, y); ctx.stroke(); }
    ctx.strokeStyle = hexA('#DDF6FF', 0.18); ctx.lineWidth = 3; for (const y of [y0 - 40, y1 + 40]) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(W + 600, y); ctx.stroke(); }
    // mode 1: on/off flashes
    if (s.bits > 0) {
      const cw = 90, off = (t * 420) % (cw * BITS.length);
      ctx.save(); ctx.globalAlpha = s.bits;
      for (let i = -2; i < 18; i++) {
        const idx = ((i - Math.floor(off / cw)) % BITS.length + BITS.length) % BITS.length, x = i * cw + (off % cw) - 100;
        if (BITS[idx] === '1') { bloom(ctx, x + cw / 2, cyy, 110, LIGHT, 0.45); ctx.fillStyle = hexA('#E8FDFF', 0.85); rr(ctx, x + 12, cyy - 60, cw - 24, 120, 18); ctx.fill(); }
        ctx.font = `700 46px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = BITS[idx] === '1' ? LIGHT : '#33465F'; ctx.fillText(BITS[idx], x + cw / 2, y0 - 80);
      }
      ctx.restore();
    }
    // mode 2/3: zigzag beams
    const beams = [[LIGHT, 170, 0]].concat(s.cols > 0 ? [[C.amber, 230, 0.3], [C.coral, 130, 0.55], ['#B58CFF', 290, 0.8]] : []);
    if (s.zig > 0) beams.forEach(([col, sp, ph], bi) => {
      const a = bi === 0 ? s.zig : s.cols; if (a <= 0) return;
      const head = ((t - s.t0) * 520 + ph * 600) % 1700 - 300, tail = head - 1100;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = bi === 0 && s.cols <= 0 ? 10 : 7; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 22;
      ctx.beginPath(); let first = true; const yy = x => { const u = ((x + ph * sp * 2) / sp) % 2, v = u < 0 ? u + 2 : u; return v < 1 ? lerp(y0 + 8, y1 - 8, v) : lerp(y1 - 8, y0 + 8, v - 1); };
      for (let x = Math.max(tail, -300); x <= head; x += 6) { const y = yy(x); first ? ctx.moveTo(x, y) : ctx.lineTo(x, y); first = false; }
      ctx.stroke(); ctx.restore();
      ctx.globalAlpha = a; pulse(ctx, head, yy(head), a, 12);
      for (let x = Math.ceil(Math.max(tail, -300) / sp) * sp; x <= head; x += sp) { const xb = x - ph * sp * 2 % sp; if (xb < tail || xb > head) continue; const yb = yy(xb + 0.01); bloom(ctx, xb, yb, 50, col, 0.5 * a * (bi === 0 ? 1 : 0.6)); }
    });
    ctx.restore();
  }

  // ---------- set E: globe ----------
  const N = { A: [350, 650], B: [740, 600], C: [720, 990], D: [380, 980] };
  const ARCS = [['A', 'B', [550, 540]], ['B', 'C', [860, 800]], ['C', 'D', [550, 1060]], ['D', 'A', [240, 820]], ['A', 'C', [500, 840]], ['B', 'D', [620, 760]]];
  const qpt = (p, c, q, u) => [(1 - u) * (1 - u) * p[0] + 2 * (1 - u) * u * c[0] + u * u * q[0], (1 - u) * (1 - u) * p[1] + 2 * (1 - u) * u * c[1] + u * u * q[1]];
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z * 0.9, 540, 815 + 200 / (s.z * 0.9), 0, 0);
    ctx.fillStyle = '#03070F'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const r = mulberry(9); ctx.fillStyle = C.white; for (let i = 0; i < 140; i++) { ctx.globalAlpha = 0.15 + r() * 0.4; ctx.beginPath(); ctx.arc(r() * W, r() * H, 0.7 + r() * 1.6, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const gx = 545, gy = 815, R = 350;
    const ringStyle = () => { ctx.translate(gx, gy); ctx.rotate(-0.35); ctx.globalAlpha = s.ring; ctx.strokeStyle = C.amber; ctx.lineWidth = 7; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.setLineDash([40, 18]); ctx.lineDashOffset = -t * 200; };
    if (s.ring > 0) { ctx.save(); ringStyle(); ctx.beginPath(); ctx.ellipse(0, 0, 470, 130, 0, Math.PI, Math.PI + Math.PI * out(seg(s.ring, 0, 0.5))); ctx.stroke(); ctx.restore(); }
    bloom(ctx, gx, gy, R * 1.5, '#2A6FB8', 0.35);
    const og = ctx.createRadialGradient(gx - 120, gy - 140, 40, gx, gy, R); og.addColorStop(0, '#1E4C7A'); og.addColorStop(1, '#0A1E36');
    ctx.fillStyle = og; ctx.beginPath(); ctx.arc(gx, gy, R, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#1F4A44';
    for (const [k, rx, ry, rot] of [['A', 150, 110, 0.4], ['B', 120, 150, -0.3], ['C', 100, 90, 0.2], ['D', 120, 80, -0.5]]) { const [x, y] = N[k]; ctx.beginPath(); ctx.ellipse(x + (x < gx ? -60 : 60), y + (y < gy ? -40 : 40), rx, ry, rot, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(gx, gy, R, 0, 7); ctx.stroke();
    // cables
    ARCS.forEach(([p, q, c], i) => {
      const prog = out(seg(s.draw, i / ARCS.length * 0.6, i / ARCS.length * 0.6 + 0.4)); if (prog <= 0) return;
      const broken = s.brk > 0 && i === 0;
      ctx.save(); ctx.strokeStyle = broken ? mix(C.cyan, C.coral, s.brk) : C.cyan; ctx.lineWidth = 6; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 16; ctx.lineCap = 'round';
      if (broken) { ctx.globalAlpha = 1 - 0.5 * s.brk; ctx.setLineDash([16, 14]); }
      ctx.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40 * prog; if (broken && s.brk > 0.5 && u > 0.45 && u < 0.55) { ctx.stroke(); ctx.beginPath(); continue; } const [x, y] = qpt(N[p], c, N[q], u); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    });
    for (const k in N) { const [x, y] = N[k]; bloom(ctx, x, y, 60, C.amber, 0.6); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); }
    if (s.brk > 0) { const [x, y] = qpt(N.A, ARCS[0][2], N.B, 0.5); bloom(ctx, x, y, 140, C.coral, 0.6 * s.brk * (0.7 + 0.3 * Math.sin(t * 10))); }
    // data pulse: A → B, or rerouted A → C → B after the break
    if (s.data > 0) {
      const u = ((t * 0.7) % 1);
      let p;
      if (s.re < 0.5) p = qpt(N.A, ARCS[0][2], N.B, u);
      else p = u < 0.5 ? qpt(N.A, ARCS[4][2], N.C, u * 2) : qpt(N.C, ARCS[1][2], N.B, (u - 0.5) * 2);
      if (!(s.re < 0.5 && s.brk > 0.5 && u > 0.45)) pulse(ctx, p[0], p[1], s.data, 13);
    }
    if (s.ring > 0.5) { ctx.save(); ringStyle(); ctx.beginPath(); ctx.ellipse(0, 0, 470, 130, 0, 0, Math.PI * out(seg(s.ring, 0.5, 1))); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  const SEGS = [
    [0, (c, t) => {
      const desc = ease(seg(t, E('cables') - 0.2, L(2) + 0.2));
      harbour(c, t, { z: lerp(1.0, 1.06, ease(seg(t, 0, L(1)))), cy: lerp(880, 1600, desc), sat: seg(t, L(1) - 0.6, E('sats') - 0.2), x: seg(t, E('sats') + 0.1, E('sats') + 0.6),
        pu: seg(t, E('overseas') - 0.4, E('sea') + 1.4), pa: 1, phone: seg(t, 0.2, 0.8) * (1 - seg(t, E('overseas') - 0.2, E('overseas') + 0.4)), glow: seg(t, E('cables') - 0.2, E('cables') + 0.4), look: 0.3, mood: 'flat' });
    }],
    [2, (c, t) => seabed(c, t, { z: lerp(1.0, 1.12, ease(seg(t, L(2), L(3)))), fish: true, hose: seg(t, E('hose') - 0.5, E('hose') + 0.2) })],
    [3, (c, t) => section(c, t, { z: lerp(1.0, 1.0, 0) + 0.5 * ease(seg(t, E('strands') - 0.3, E('hair') - 0.2)), glass: seg(t, E('strands') - 0.3, E('glass') + 0.3), hair: seg(t, E('hair') - 0.4, E('hair') + 0.1) })],
    [4, (c, t) => fibre(c, t, { z: lerp(1.0, 1.08, ease(seg(t, L(4), L(7)))), bits: 1 - seg(t, L(5) - 0.3, L(5) + 0.2), zig: seg(t, L(5) - 0.2, L(5) + 0.3), cols: seg(t, E('colours') - 0.3, E('colours') + 0.3), t0: L(5) - 0.6 })],
    [7, (c, t) => {
      const u1 = seg(t, L(7) + 0.2, E('repeater')), u2 = seg(t, E('repeater') + 0.2, E('boosts') + 1.6);
      const px = t < E('repeater') + 0.1 ? lerp(-100, 640, u1) : lerp(640, 1200, u2);
      const pa = t < E('repeater') + 0.1 ? lerp(1, 0.18, u1) : 1;
      seabed(c, t, { z: lerp(1.0, 1.05, ease(seg(t, L(7), L(8)))), rep: true, px, pa, flash: seg(t, E('repeater') - 0.15, E('repeater') + 0.1) * (1 - 0.6 * seg(t, E('repeater') + 0.4, E('boosts') + 1)) });
    }],
    [8, (c, t) => globe(c, t, { z: lerp(1.0, 1.05, ease(seg(t, L(8), L(9)))), draw: seg(t, L(8) - 0.3, E('million') + 0.8), ring: seg(t, E('circle') - 0.2, E('twentyfive') + 0.8), data: 0, brk: 0, re: 0 })],
    [9, (c, t) => {
      const sn = seg(t, E('anchors') + 0.5, E('nets') + 0.2);
      seabed(c, t, { z: 1.04, shx: sn > 0 && sn < 1 ? Math.sin(t * 50) * 6 : 0, shark: seg(t, L(9) - 0.3, E('anchors') + 0.2), anchor: seg(t, E('anchors') - 0.4, E('anchors') + 0.5), snag: ease(sn), ax: 640, spark: seg(t, E('anchors') + 0.4, E('anchors') + 0.6) * (1 - seg(t, E('nets') + 0.4, L(10))), net: seg(t, E('nets') - 0.3, E('nets') + 0.8) });
    }],
    [10, (c, t) => globe(c, t, { z: lerp(1.06, 1.0, ease(seg(t, L(10), L(11)))), draw: 1, ring: 0, data: 1, brk: seg(t, E('breaks') - 0.1, E('breaks') + 0.3), re: seg(t, E('route') - 0.3, E('route')) })],
    [11, (c, t) => {
      const asc = ease(seg(t, L(11) - 0.4, E('world') + 0.2));
      harbour(c, t, { z: 1.02, cy: lerp(1600, 880, asc), sat: 0, x: 0, pu: 1 - seg(t, E('video') - 0.6, E('crossed') + 0.3), pa: 1 - seg(t, E('crossed') + 0.2, E('crossed') + 0.4), phone: seg(t, E('crossed') + 0.2, E('crossed') + 0.6), glow: 1, look: 0.2, mood: t > E('crossed') + 0.3 ? 'smile' : 'flat' });
    }]
  ];

  function draw(ctx, t) {
    let k = 0; for (let i = 0; i < SEGS.length; i++) if (t >= L(SEGS[i][0]) - 0.45) k = i;
    const a = k === 0 ? 1 : seg(t, L(SEGS[k][0]) - 0.45, L(SEGS[k][0]) + 0.1);
    if (a < 1) SEGS[k - 1][1](ctx, t);
    layer(ctx, a, c => SEGS[k][1](c, t));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, 'OVERSEAS', C.cyan, off(1, on('overseas')) * (1 - seg(t, E('bottom') - 0.4, E('bottom') - 0.2)), 50);
    badge(ctx, 540, 470, 'UNDER THE SEA', C.cyan, off(1, on('bottom', 0.25)), 48);
    badge(ctx, 540, 1460, 'NOT SATELLITES', C.coral, off(2, on('sats')), 44);
    badge(ctx, 540, 470, 'ON THE OCEAN FLOOR', C.cyan, off(2, on('floor')), 42);
    badge(ctx, 540, 470, 'GARDEN HOSE', '#5FE0A8', off(3, on('hose', 0.25)), 48);
    badge(ctx, 540, 470, 'GLASS', LIGHT, off(4, on('glass')) * (1 - seg(t, E('hair') - 0.4, E('hair') - 0.2)), 52);
    badge(ctx, 540, 470, 'THINNER THAN A HAIR', C.amber, off(4, on('hair', 0.25)), 42);
    badge(ctx, 540, 1460, 'FLASHES OF LIGHT', LIGHT, off(5, on('flashes')), 44);
    badge(ctx, 540, 470, 'BILLIONS / SECOND', C.amber, off(5, on('billions', 0.25)), 44);
    badge(ctx, 540, 470, 'BOUNCING', LIGHT, off(6, on('bouncing')), 48);
    badge(ctx, 540, 1460, 'CAN\'T ESCAPE', C.cyan, off(6, on('escape')), 44);
    badge(ctx, 540, 470, 'MANY COLOURS', C.amber, off(7, on('colours')), 48);
    badge(ctx, 540, 1460, 'ONE STRAND', LIGHT, off(7, on('stream', 0.6)), 44);
    badge(ctx, 540, 470, 'LIGHT FADES', C.coral, off(8, on('fades')) * (1 - seg(t, E('fifty') - 0.4, E('fifty') - 0.2)), 48);
    badge(ctx, 540, 470, 'EVERY 50-100 KM', C.amber, off(8, on('fifty', 0.25)), 46);
    badge(ctx, 540, 1460, 'REPEATER', LIGHT, off(8, on('repeater')), 48);
    badge(ctx, 540, 470, '1,000,000+ KM', C.cyan, off(9, on('million', 0.25)), 50);
    badge(ctx, 540, 1460, '25+ TIMES AROUND', C.amber, off(9, on('twentyfive', 0.25)), 44);
    badge(ctx, 540, 470, 'NOT SHARKS', C.coral, off(10, on('sharks')) * (1 - seg(t, E('anchors') - 0.4, E('anchors') - 0.2)), 48);
    badge(ctx, 540, 470, 'SHIP ANCHORS', C.amber, off(10, on('anchors', 0.25)), 48);
    badge(ctx, 540, 1460, 'FISHING NETS', C.amber, off(10, on('nets')), 46);
    badge(ctx, 540, 470, 'CABLE BREAKS', C.coral, off(11, on('breaks')) * (1 - seg(t, E('route') - 0.4, E('route') - 0.2)), 48);
    badge(ctx, 540, 470, 'ANOTHER ROUTE', C.cyan, off(11, on('route', 0.25)), 48);
    badge(ctx, 540, 470, 'ACROSS THE WORLD', C.cyan, on('world') * (1 - seg(t, E('crossed') - 0.4, E('crossed') - 0.2)), 44);
    badge(ctx, 540, 470, 'AS LIGHT', LIGHT, on('lightend', 0.3), 54);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
