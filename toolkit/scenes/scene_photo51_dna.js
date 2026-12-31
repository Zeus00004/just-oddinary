// Scene module: "The X-ray photo that revealed DNA's shape" — sets: 1950s lab at night, a scientist at a lightbox holding up
// a glowing X-shaped film (push-in) → apparatus: X-ray tube, a thin DNA fibre, film; rays scatter and the pattern builds up
// over hours (spinning clock) → close-up of the X on film; it unfolds into a turning double helix, rungs light up like a
// staircase; a ruler links the smudge spacing to one full turn → the photo passes to a rival while she looks away; a model
// helix clicks together → a quiet lamp-lit desk (1958, 37) → a prize stage with three lit figures and one empty, dim chair →
// the X framed on a gallery wall.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['The secret of life', 'The X-ray expert', 'Beam through DNA', 'Hours of exposure', 'A striking X', 'X means helix',
    'One turn: 3.4 nm', 'Shown in secret', 'The double helix', 'Gone at 37', 'The prize', 'One famous photo'];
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
  const FILM = '#BFE9FF';
  function bg(ctx, c0 = '#16263B', c1 = '#070C16', cx = 540, cy = 900) {
    const g = ctx.createRadialGradient(cx, cy, 60, cx, cy, 1150); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, H + 1400);
  }

  // the X pattern on a film plate. build 0..1 = how many smudges have appeared
  function xFilm(ctx, cx, cy, w, h, o = {}) {
    const build = o.build ?? 1, a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.frame !== false) { rr(ctx, cx - w / 2 - 16, cy - h / 2 - 16, w + 32, h + 32, 14); ctx.fillStyle = '#2B2622'; ctx.fill(); }
    rr(ctx, cx - w / 2, cy - h / 2, w, h, 8); ctx.fillStyle = '#0C1420'; ctx.fill();
    bloom(ctx, cx, cy, Math.max(w, h) * 0.75, FILM, 0.25 * build);
    ctx.save(); rr(ctx, cx - w / 2, cy - h / 2, w, h, 8); ctx.clip();
    const dy = h * 0.052, dx = w * 0.047, s = w / 600;
    let n = 0;
    for (let k = -8; k <= 8; k++) {
      if (k === 0 || Math.abs(k) === 4) continue; // missing 4th layer, a real feature of the pattern
      n++;
      const vis = clamp(build * 15 - (Math.abs(k) * 1.4 + (k > 0 ? 0.5 : 0)));
      if (vis <= 0) continue;
      for (const side of [-1, 1]) {
        const x = cx + side * Math.abs(k) * dx, y = cy + k * dy;
        ctx.save(); ctx.globalAlpha *= vis * (o.hiRow && Math.abs(k) <= 2 ? 1 : 0.85);
        const col = o.hiRow && Math.abs(k) <= 2 ? C.amber : FILM;
        bloom(ctx, x, y, 34 * s, col, 0.6);
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, 20 * s, 8 * s, 0, 0, 7); ctx.fill(); ctx.restore();
      }
    }
    // meridional arcs top and bottom + central spot
    const va = clamp(build * 2 - 1);
    ctx.save(); ctx.globalAlpha *= va * 0.9; ctx.strokeStyle = FILM; ctx.lineWidth = 14 * s; ctx.shadowColor = FILM; ctx.shadowBlur = 20;
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx, cy + d * h * 0.47, w * 0.16, h * 0.05, 0, d < 0 ? 0 : Math.PI, d < 0 ? Math.PI : 2 * Math.PI); ctx.stroke(); }
    ctx.restore();
    bloom(ctx, cx, cy, 50 * s, '#FFFFFF', 0.6 * va);
    ctx.restore(); ctx.restore();
  }

  // a double helix, vertical, with depth shading
  function helix(ctx, cx, cy, hgt, r, phase, o = {}) {
    const a = o.a ?? 1; if (a <= 0) return;
    const turns = o.turns || 2.2, top = cy - hgt / 2, N = 120, pitch = hgt / turns;
    const P = (y, off) => { const an = phase + (y - top) / pitch * Math.PI * 2 + off; return [cx + r * Math.sin(an), Math.cos(an)]; };
    const build = o.build ?? 1;
    ctx.save(); ctx.globalAlpha *= a;
    const strand = (off, col, front) => {
      for (let i = 0; i < N; i++) {
        const y0 = top + i / N * hgt, y1 = top + (i + 1) / N * hgt;
        if ((i + 1) / N > (o.reveal ?? 1)) break;
        const [x0, d0] = P(y0, off), [x1] = P(y1, off);
        if ((d0 > 0) !== front) continue;
        ctx.strokeStyle = front ? col : mix(col, '#0B111B', 0.55); ctx.lineWidth = (front ? 16 : 11) * (o.lw || 1); ctx.lineCap = 'round';
        ctx.shadowColor = col; ctx.shadowBlur = front ? 18 : 0;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
    };
    strand(0, C.cyan, false); strand(Math.PI, C.coral, false);
    // rungs
    const nr = Math.round(turns * 10);
    for (let k = 0; k < nr; k++) {
      const y = top + (k + 0.5) / nr * hgt; if ((k + 1) / nr > build || (k + 1) / nr > (o.reveal ?? 1)) continue;
      const [x0] = P(y, 0), [x1] = P(y, Math.PI);
      const glow = o.rungGlow || 0;
      ctx.shadowBlur = 0; ctx.strokeStyle = mix('#5A6E88', C.amber, glow); ctx.lineWidth = 8 * (o.lw || 1);
      if (glow > 0) { ctx.shadowColor = C.amber; ctx.shadowBlur = 14 * glow; }
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    }
    ctx.shadowBlur = 0;
    strand(0, C.cyan, true); strand(Math.PI, C.coral, true);
    ctx.restore();
  }

  // ---------- 1: lab at night, the scientist with the film ----------
  function lab(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const wg = ctx.createLinearGradient(0, 0, 0, 1150); wg.addColorStop(0, '#0E1828'); wg.addColorStop(1, '#17263A'); ctx.fillStyle = wg; ctx.fillRect(-700, -700, W + 1400, 1850);
    // window with night sky, shelves of bottles
    rr(ctx, 90, 380, 300, 380, 10); ctx.fillStyle = '#0A1424'; ctx.fill(); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 12; ctx.stroke();
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(234, 380, 12, 380); ctx.fillRect(90, 564, 300, 12);
    const r = mulberry(7); ctx.fillStyle = C.white; for (let i = 0; i < 18; i++) { ctx.globalAlpha = 0.3 + r() * 0.5; ctx.beginPath(); ctx.arc(110 + r() * 260, 400 + r() * 340, 1.5 + r() * 1.5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.fillStyle = '#26354A'; ctx.fillRect(520, 640, 520, 12);
    for (let i = 0; i < 7; i++) { const bx = 540 + i * 70, bh = 50 + (i * 37 % 40); rr(ctx, bx, 640 - bh, 40, bh, 8); ctx.fillStyle = hexA(['#2FB7A8', '#8B6CF0', '#E8B04B'][i % 3], 0.35); ctx.fill(); }
    // desk lamp
    bloom(ctx, 760, 900, 520, C.amber, 0.3);
    // scientist
    figure(ctx, 330, 1330, { s: 1.25, body: C.coral, rim: C.amber, rimSide: 1, t, look: 0.9, mood: s.mood || 'flat', armL: [110, 95], armR: [-25, -45] });
    // bench
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-700, 1130, W + 1400, 36); ctx.fillStyle = '#121E30'; ctx.fillRect(-700, 1166, W + 1400, 900);
    // lightbox on bench with the film
    rr(ctx, 520, 760, 400, 360, 16); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    bloom(ctx, 720, 940, 420, FILM, 0.35 * s.glow);
    xFilm(ctx, 720, 935, 320, 300, { build: s.build, frame: false });
    ctx.restore();
  }

  // ---------- 2: apparatus ----------
  function rig(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 880); bg(ctx);
    const by = 820;
    // tube
    rr(ctx, 70, by - 90, 200, 180, 40); ctx.fillStyle = '#2A3A50'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.4); ctx.lineWidth = 4; ctx.stroke();
    bloom(ctx, 250, by, 140, C.cyan, 0.4 * s.beam);
    txt(ctx, 'X-RAYS', 170, by + 140, 36, C.cyan, 'center', s.lab);
    // beam
    if (s.beam > 0) { ctx.save(); ctx.globalAlpha = s.beam; ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.setLineDash([30, 16]); ctx.lineDashOffset = -t * 300;
      ctx.beginPath(); ctx.moveTo(270, by); ctx.lineTo(lerp(270, 520, out(s.beam)), by); ctx.stroke(); ctx.restore(); }
    // fibre in a holder
    ctx.fillStyle = '#33465F'; rr(ctx, 500, by - 230, 60, 20, 6); ctx.fill(); rr(ctx, 500, by + 210, 60, 20, 6); ctx.fill();
    ctx.save(); ctx.strokeStyle = mix('#8FA3BD', C.amber, s.fibreGlow); ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 16 * s.fibreGlow;
    ctx.beginPath(); ctx.moveTo(530, by - 212); ctx.lineTo(530, by + 212); ctx.stroke(); ctx.restore();
    txt(ctx, 'DNA FIBRE', 530, by + 280, 36, C.amber, 'center', s.fibreGlow);
    // scattered rays
    if (s.scatter > 0) {
      const angs = [-0.55, -0.38, -0.22, -0.1, 0, 0.1, 0.22, 0.38, 0.55];
      angs.forEach((an, i) => { const ph = (t * 1.3 + i * 0.17) % 1; const L2 = 380;
        ctx.save(); ctx.globalAlpha = s.scatter * (0.4 + 0.6 * (1 - ph)); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(540, by); ctx.lineTo(540 + Math.cos(an) * L2 * ph, by + Math.sin(an) * L2 * ph * 1.6); ctx.stroke(); ctx.restore(); });
    }
    // film plate (side-on panel showing the build-up)
    xFilm(ctx, 870, by, 220, 470, { build: s.build, a: s.filmA });
    txt(ctx, 'FILM', 870, by + 300, 36, FILM, 'center', s.filmA * s.lab);
    // student helper at the back
    ctx.restore();
    // exposure clock
    if (s.clock > 0) {
      const x = 540, y = 470; ctx.save(); ctx.globalAlpha = s.clock;
      ctx.beginPath(); ctx.arc(x, y, 80, 0, 7); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.stroke();
      ctx.shadowBlur = 0; ctx.strokeStyle = C.white; ctx.lineCap = 'round';
      const hr = s.spin * Math.PI * 2 * 1.5, mn = s.spin * Math.PI * 2 * 18;
      ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(hr) * 40, y - Math.cos(hr) * 40); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(mn) * 62, y - Math.cos(mn) * 62); ctx.stroke(); ctx.restore();
    }
  }

  // ---------- 3: the X, the helix, the ruler ----------
  function xray(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 840); bg(ctx, '#132235');
    const k = ease(s.side || 0);
    xFilm(ctx, lerp(540, 290, k), 760, lerp(540, 400, k), lerp(600, 480, k), { a: s.film, hiRow: s.ruler > 0.3 });
    helix(ctx, lerp(540, 730, k), 760, 600, lerp(150, 120, k), t * 1.2, { a: s.hel, rungGlow: s.rung, reveal: s.reveal, turns: 2 });
    // ruler: smudge spacing on film <-> one turn on helix
    if (s.ruler > 0) {
      ctx.save(); ctx.globalAlpha = s.ruler; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
      const x = 905, y0 = 760 - 300, y1 = 760; // one turn = half the helix height (2 turns)
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, lerp(y0, y1, out(s.ruler))); ctx.moveTo(x - 24, y0); ctx.lineTo(x + 24, y0);
      if (s.ruler > 0.95) { ctx.moveTo(x - 24, y1); ctx.lineTo(x + 24, y1); } ctx.stroke(); ctx.restore();
      txt(ctx, '1 TURN', 880, 420, 34, C.amber, 'center', s.ruler);
    }
    ctx.restore();
  }

  // ---------- 4: shown without her knowing / the model ----------
  function rivals(ctx, t, s) {
    ctx.save(); camera(ctx, s.z * 1.15, 540, 1000);
    const wg = ctx.createLinearGradient(0, 0, 0, 1150); wg.addColorStop(0, '#0E1828'); wg.addColorStop(1, '#17263A'); ctx.fillStyle = wg; ctx.fillRect(-700, -700, W + 1400, 1850);
    // wall split: her lab (left, coral lamp) and a corridor door (right)
    bloom(ctx, 230, 600, 420, C.amber, 0.22); bloom(ctx, 800, 600, 420, C.cyan, 0.16);
    rr(ctx, 840, 560, 180, 570, 8); ctx.fillStyle = '#0B1422'; ctx.fill(); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 8; ctx.stroke();
    // she works with her back turned, at the far left
    figure(ctx, 150, 1330, { s: 1.05, body: C.coral, rim: C.amber, rimSide: 1, t, look: -0.9, mood: 'flat', armL: [150, 170], armR: [140, 160] });
    // the visitor and the colleague showing the photo
    const p = out(s.pass);
    figure(ctx, 560, 1330, { s: 1.15, body: C.violet, rim: C.cyan, rimSide: -1, t, look: 0.8, mood: 'flat', armL: [110, 95], armR: [-10, -20] });
    figure(ctx, 860, 1330, { s: 1.15, body: C.mustard, rim: C.cyan, rimSide: -1, t, look: -0.8, mood: s.wow > 0.5 ? 'o' : 'flat', armL: [70, 85], armR: [100, 95] });
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-700, 1130, W + 1400, 36); ctx.fillStyle = '#121E30'; ctx.fillRect(-700, 1166, W + 1400, 900);
    // the photo floats from his hand toward the visitor
    const px = lerp(680, 720, p), py = lerp(880, 800, p);
    bloom(ctx, px, py, 220, FILM, 0.4 * s.pass);
    xFilm(ctx, px, py, 110, 140, { a: clamp(s.pass * 2) });
    // a dashed "she doesn't know" line: dim
    ctx.restore();
  }
  function model(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900); bg(ctx, '#17263B');
    bloom(ctx, 540, 820, 560, C.amber, 0.22);
    // stand
    ctx.fillStyle = '#33465F'; rr(ctx, 520, 380, 40, 900, 10); ctx.fill(); rr(ctx, 380, 1270, 320, 30, 10); ctx.fill();
    helix(ctx, 540, 820, 820, 170, t * 0.9, { build: s.build, lw: 1.2, rungGlow: 0.6 });
    figure(ctx, 170, 1330, { s: 1.0, body: C.mustard, rim: C.cyan, rimSide: -1, t, look: 0.8, mood: 'smile', armL: [110, 95], armR: [-20, -40] });
    figure(ctx, 900, 1330, { s: 1.0, body: C.teal, rim: C.cyan, rimSide: 1, t, look: -0.8, mood: 'smile', armL: [70, 85], armR: [100, 95] });
    // her measurements: a small film pinned beside
    xFilm(ctx, 870, 520, 130, 160, { a: s.pin });
    if (s.pin > 0) { ctx.save(); ctx.globalAlpha = s.pin; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(800, 560); ctx.lineTo(700, 640); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- 5: quiet desk, then the prize stage ----------
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960); bg(ctx, '#121F31', '#05080F', 540, 900);
    bloom(ctx, 540, 900, 380, C.amber, 0.3 * s.lamp);
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-700, 1060, W + 1400, 30); ctx.fillStyle = '#0F1928'; ctx.fillRect(-700, 1090, W + 1400, 900);
    // lamp
    ctx.strokeStyle = '#33465F'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 1060); ctx.lineTo(360, 820); ctx.lineTo(470, 760); ctx.stroke();
    ctx.fillStyle = '#33465F'; ctx.beginPath(); ctx.moveTo(430, 730); ctx.lineTo(540, 790); ctx.lineTo(500, 830); ctx.fill();
    // empty chair, notebook, the photo
    rr(ctx, 600, 960, 260, 100, 10); ctx.fillStyle = '#1A2638'; ctx.fill();
    xFilm(ctx, 470, 980, 120, 150, { a: 1 });
    ctx.restore();
  }
  function stage(ctx, t, s) {
    ctx.save(); camera(ctx, s.z * 1.2, 560, 960); bg(ctx, '#1A1424', '#06040A', 540, 700);
    // curtains
    for (const d of [-1, 1]) { const g = ctx.createLinearGradient(540 + d * 540, 0, 540 + d * 380, 0); g.addColorStop(0, '#4A1E2A'); g.addColorStop(1, '#2A1018'); ctx.fillStyle = g; ctx.fillRect(d < 0 ? -200 : 920, 0, 360, 1200); }
    ctx.fillStyle = '#2E2430'; ctx.fillRect(-700, 1130, W + 1400, 40); ctx.fillStyle = '#120C14'; ctx.fillRect(-700, 1170, W + 1400, 900);
    // three lit figures
    [[250, C.mustard], [440, C.teal], [630, C.violet]].forEach(([x, b], i) => {
      const a = seg(t, E('three') - 0.2 + i * 0.25, E('three') + 0.1 + i * 0.25);
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * a;
      ctx.fillStyle = hexA('#FFE7B8', 0.12 * a); ctx.beginPath(); ctx.moveTo(x - 30, 0); ctx.lineTo(x + 30, 0); ctx.lineTo(x + 130, 1140); ctx.lineTo(x - 130, 1140); ctx.fill();
      figure(ctx, x, 1135, { s: 0.85, body: b, rim: C.amber, rimSide: 1, t, look: 0, mood: 'smile', armL: [110, 95], armR: [70, 85] });
      bloom(ctx, x, 830, 60, C.amber, 0.7 * a); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, 830, 14, 0, 7); ctx.fill();
      ctx.restore();
    });
    // the empty chair, dim cold light
    const ea = s.empty;
    ctx.save(); ctx.globalAlpha = 0.4 + 0.6 * ea;
    ctx.fillStyle = hexA(C.cyan, 0.07 * ea); ctx.beginPath(); ctx.moveTo(800, 0); ctx.lineTo(850, 0); ctx.lineTo(930, 1140); ctx.lineTo(720, 1140); ctx.fill();
    ctx.strokeStyle = '#5A6E88'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(780, 1130); ctx.lineTo(780, 1010); ctx.lineTo(880, 1010); ctx.lineTo(880, 1130); ctx.moveTo(880, 1010); ctx.lineTo(880, 870); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  function gallery(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860); bg(ctx, '#18283E', '#060B14', 540, 800);
    bloom(ctx, 540, 820, 600, FILM, 0.25);
    rr(ctx, 260, 420, 560, 700, 10); ctx.fillStyle = '#3A3028'; ctx.fill();
    xFilm(ctx, 540, 770, 470, 620, { frame: false });
    figure(ctx, 150, 1150, { s: 0.75, body: C.teal, rim: C.cyan, rimSide: 1, t, look: 0.9, mood: 'o', armL: [110, 95], armR: [70, 85] });
    ctx.restore();
  }

  function draw(ctx, t) {
    const a2 = seg(t, L(2) - 0.4, L(2) + 0.1), a3 = seg(t, L(4) - 0.4, L(4) + 0.1), a4 = seg(t, L(7) - 0.4, L(7) + 0.1), a5 = seg(t, L(8) - 0.4, L(8) + 0.1),
      a6 = seg(t, L(9) - 0.4, L(9) + 0.1), a7 = seg(t, L(10) - 0.4, L(10) + 0.1), a8 = seg(t, L(11) - 0.4, L(11) + 0.1);
    if (a2 < 1) lab(ctx, t, { z: lerp(1.0, 1.35, ease(seg(t, 0.2, L(2)))), cx: lerp(540, 650, ease(seg(t, 0.2, L(2)))), cy: lerp(960, 960, 0),
      build: seg(t, 0.1, E('xshaped') + 0.2), glow: seg(t, 0, E('xshaped')), mood: t > E('rosalind') ? 'smile' : 'flat' });
    layerN(ctx, a2 * (1 - a3), c => rig(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(2) - 0.4, L(2) + 1.5))), beam: seg(t, E('beam') - 0.3, E('beam') + 0.3),
      lab: seg(t, L(2), L(2) + 0.4), fibreGlow: seg(t, E('fibre') - 0.3, E('fibre')), scatter: seg(t, E('scattered') - 0.3, E('scattered')),
      filmA: seg(t, E('scattered') - 0.2, E('film') - 0.2), build: seg(t, E('film'), L(4) - 0.1), clock: seg(t, E('hours') - 0.4, E('hours') - 0.1), spin: seg(t, E('hours') - 0.4, L(4)) }), 0);
    const hx = lerp(540, 540, 0);
    layerN(ctx, a3 * (1 - a4), c => xray(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(4) - 0.4, L(4) + 1.5))) - 0.06 * ease(seg(t, L(6) - 0.3, L(6) + 0.5)),
      film: 1 - 0.75 * seg(t, E('helix') - 0.2, E('helix') + 0.6) + 0.75 * seg(t, L(6) - 0.2, L(6) + 0.6), side: seg(t, L(6) - 0.2, L(6) + 0.8), hel: seg(t, E('helix') - 0.3, E('helix') + 0.4) * (1 - 0.0),
      reveal: seg(t, E('helix') - 0.3, E('helix') + 0.9), rung: seg(t, E('staircase') - 0.2, E('staircase') + 0.3), hx,
      ruler: seg(t, E('turn') - 0.3, E('nm') + 0.1) }), 1);
    layerN(ctx, a4 * (1 - a5), c => rivals(c, t, { z: lerp(1.06, 1.0, out(seg(t, L(7) - 0.4, L(7) + 1.5))), pass: seg(t, E('watson') - 0.4, E('watson') + 0.5), wow: seg(t, E('knowing'), E('knowing') + 0.1) }), 2);
    layerN(ctx, a5 * (1 - a6), c => model(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(8) - 0.4, L(8) + 2))), build: seg(t, E('crick') - 0.2, E('measurements')), pin: seg(t, E('measurements') - 0.3, E('measurements')) }), 3);
    layerN(ctx, a6 * (1 - a7), c => desk(c, t, { z: lerp(1.0, 1.12, ease(seg(t, L(9), L(10)))), lamp: 1 - 0.7 * seg(t, E('age37'), L(10)) }), 4);
    layerN(ctx, a7 * (1 - a8), c => stage(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(10) - 0.4, L(10) + 2))), empty: seg(t, E('death') - 0.4, E('death')) }), 5);
    layerN(ctx, a8, c => gallery(c, t, { z: lerp(1.0, 1.15, ease(seg(t, L(11) - 0.4, TL.duration))) }), 6);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, '1952', C.amber, on('y1952') * till('secret'), 54);
    badge(ctx, 540, 1460, 'THE SECRET OF LIFE', C.cyan, on('secret') * till('credit'), 46);
    badge(ctx, 540, 1460, 'BARELY CREDITED', C.coral, off(1, on('credit')), 46);
    badge(ctx, 540, 1460, 'ROSALIND FRANKLIN', C.amber, on('rosalind') * till('xrays'), 46);
    badge(ctx, 540, 1460, 'X-RAY EXPERT', C.cyan, off(2, on('xrays')), 50);
    badge(ctx, 540, 1460, 'X-RAY BEAM', C.cyan, on('beam') * till('fibre'), 50);
    badge(ctx, 540, 1460, 'DNA FIBRE', C.amber, off(3, on('fibre')), 50);
    badge(ctx, 540, 1460, 'SCATTERED', C.cyan, on('scattered') * till('hours'), 50);
    badge(ctx, 540, 1460, 'HOURS', C.amber, off(4, on('hours')), 52);
    badge(ctx, 540, 1460, 'AN X', C.white, off(5, on('striking')), 54);
    badge(ctx, 540, 1460, 'X = HELIX', C.cyan, on('helix') * till('staircase'), 52);
    badge(ctx, 540, 1460, 'SPIRAL STAIRCASE', C.amber, off(6, on('staircase')), 46);
    badge(ctx, 540, 1460, '3.4 NM PER TURN', C.amber, off(7, on('nm')), 48);
    badge(ctx, 540, 1460, '1953', C.amber, on('y1953') * till('knowing'), 54);
    badge(ctx, 540, 1460, 'WITHOUT HER KNOWING', C.coral, off(8, on('knowing')), 44);
    badge(ctx, 540, 1460, 'DOUBLE HELIX', C.cyan, on('double') * till('measurements'), 50);
    badge(ctx, 540, 1460, 'HER MEASUREMENTS', C.amber, off(9, on('measurements')), 46);
    badge(ctx, 540, 1460, '1958', C.amber, on('y1958') * till('age37'), 54);
    badge(ctx, 540, 1460, 'AGED 37', C.coral, off(10, on('age37')), 52);
    badge(ctx, 540, 1460, '1962 NOBEL PRIZE', C.amber, on('y1962') * till('death'), 46);
    badge(ctx, 540, 1460, 'NOT AFTER DEATH', C.cyan, off(11, on('death')), 46);
    badge(ctx, 540, 1460, 'FAMOUS IN SCIENCE', C.cyan, on('famous'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
