// Scene module: "How your phone remembers with the power off" — sets: dark bedroom (phone switched off on a dresser,
// a wall calendar races through a year, the phone wakes with its photos) → push into the chip (a twinkling grid of cells) →
// one memory cell close-up (insulated cage over a channel; electrons pushed through the wall; power off, they're trapped) →
// two cells read as 0 and 1 → four cells with charge levels (00/01/10/11) → a photo made of cells → worn, cracked wall
// with a leak; a write cursor spreading writes over the grid → back to the bedroom, years flip, the photo slowly fades.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Off for a year', 'Flash memory', 'A tiny cage', 'Saving = pushing in', 'Power off: trapped', 'Full = 0, empty = 1', 'More levels', 'One photo', 'The catch', 'Spread the wear', 'Not forever'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  const GROUND = 1150, WALLC = C.amber;

  // a tiny "photo": night mountains and a moon, drawn into a rect
  function photo(ctx, x, y, w, h, a, hue = 0) {
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, mix('#1B3A6B', '#4A2A6B', hue)); g.addColorStop(1, mix('#E8916A', '#F2B25C', hue));
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#FFF3D6'; ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.3, w * 0.1, 0, 7); ctx.fill();
    ctx.fillStyle = '#152238'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.3, y + h * 0.45); ctx.lineTo(x + w * 0.55, y + h * 0.75);
    ctx.lineTo(x + w * 0.8, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.7); ctx.lineTo(x + w, y + h); ctx.fill();
    ctx.restore();
  }

  // ---------- set A: bedroom ----------
  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 860);
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // window with moon
    rr(ctx, 90, 380, 260, 330, 12); ctx.fillStyle = '#0A1830'; ctx.fill(); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 14; ctx.stroke();
    ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(260, 470, 34, 0, 7); ctx.fill(); bloom(ctx, 260, 470, 260, '#CFE0FF', 0.35);
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(214, 380, 12, 330); ctx.fillRect(90, 540, 260, 12);
    // calendar
    ctx.save(); ctx.translate(-150, 170); rr(ctx, 600, 380, 220, 250, 12); ctx.fillStyle = '#D8D2C0'; ctx.fill(); ctx.fillStyle = C.coral; rr(ctx, 600, 380, 220, 62, 12); ctx.fill(); ctx.fillRect(600, 420, 220, 22);
    ctx.fillStyle = C.ink; ctx.font = `700 30px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(s.calTop, 710, 424);
    ctx.font = `700 96px ${FONT}`; ctx.fillText(s.calNum, 710, 560);
    if (s.flip > 0 && s.flip < 1) { ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#EDE8D8'; const k = (s.flip * 40) % 1; rr(ctx, 600, 442, 220, 188 * (1 - k), 8); ctx.fill(); ctx.restore(); }
    ctx.restore();
    // floor
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // dresser
    rr(ctx, 520, 930, 460, 220, 10); ctx.fillStyle = '#2B2420'; ctx.fill(); ctx.fillStyle = '#1C1714'; rr(ctx, 545, 1010, 410, 50, 6); ctx.fill(); rr(ctx, 545, 1075, 410, 50, 6); ctx.fill();
    ctx.fillStyle = '#8A7050'; ctx.fillRect(735, 1030, 30, 8); ctx.fillRect(735, 1095, 30, 8);
    // phone lying on the dresser, screen angled up
    const px = 740, py = 860;
    ctx.save(); ctx.translate(px, py); rr(ctx, -70, -110, 140, 240, 20); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, -60, -100, 120, 220, 14); ctx.fillStyle = '#0A0F18'; ctx.fill();
    if (s.screen > 0) {
      for (let i = 0; i < 6; i++) photo(ctx, -54 + (i % 2) * 56, -92 + Math.floor(i / 2) * 70, 52, 64, s.screen * s.fade, i * 0.18);
      bloom(ctx, 0, 0, 300, C.cyan, 0.3 * s.screen * s.fade);
    }
    ctx.restore();
    ctx.fillStyle = '#1C1714'; ctx.fillRect(px - 80, 925, 160, 8);
    figure(ctx, 300, GROUND, { s: 1, body: C.teal, rim: s.screen > 0.3 ? C.cyan : '#CFE0FF', rimSide: 1, t, look: 0.8, mood: s.mood, armL: [110, 95], armR: s.reach ? [-10, 10] : [70, 85] });
    ctx.fillStyle = `rgba(3,6,12,${s.dim})`; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.restore();
  }

  // ---------- set B: chip ----------
  function chip(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    ctx.fillStyle = '#071410'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.strokeStyle = hexA('#C9A24A', 0.35); ctx.lineWidth = 6;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-100, 380 + i * 110); ctx.lineTo(200, 380 + i * 110); ctx.lineTo(260, 440 + i * 100); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(1180, 400 + i * 100); ctx.lineTo(880, 400 + i * 100); ctx.stroke(); }
    rr(ctx, 220, 480, 640, 680, 26); ctx.fillStyle = '#141A22'; ctx.fill(); ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 6; ctx.stroke();
    const n = 26, cw = 560 / n, r = mulberry(4);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = r(), on = 0.5 + 0.5 * Math.sin(t * 3 + v * 40);
      ctx.fillStyle = mix('#1E2C42', v > 0.5 ? C.cyan : C.amber, s.grid * (0.25 + 0.6 * on * (v > 0.3 ? 1 : 0.2)));
      ctx.fillRect(260 + i * cw + 2, 540 + j * cw + 2, cw - 4, cw - 4);
    }
    bloom(ctx, 540, 820, 600, C.cyan, 0.25 * s.grid);
    ctx.restore();
  }

  // ---------- memory cell ----------
  // o: {n electrons inside, wear 0..1, glow, dark, label, lw}
  function cell(ctx, t, x, y, sc, o) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    // channel
    rr(ctx, -300, 230, 600, 90, 20); ctx.fillStyle = '#1E2C42'; ctx.fill(); ctx.strokeStyle = '#33465F'; ctx.lineWidth = 4; ctx.stroke();
    // control gate plate
    rr(ctx, -230, -250, 460, 50, 14); ctx.fillStyle = mix('#3A4A60', C.cyan, o.gate || 0); ctx.fill();
    if (o.gate > 0) bloom(ctx, 0, -225, 300, C.cyan, 0.5 * o.gate);
    // insulating wall (thick glowing frame)
    const wc = mix(WALLC, C.coral, o.wear || 0);
    ctx.save(); ctx.shadowColor = wc; ctx.shadowBlur = 30 * (1 - (o.dark || 0) * 0.6);
    rr(ctx, -240, -170, 480, 370, 40); ctx.fillStyle = hexA(wc, 0.85 - 0.3 * (o.dark || 0)); ctx.fill(); ctx.restore();
    rr(ctx, -195, -125, 390, 280, 26); ctx.fillStyle = '#0D1626'; ctx.fill();
    // cracks
    if (o.wear > 0) {
      ctx.save(); ctx.strokeStyle = '#0D1626'; ctx.lineWidth = 6; ctx.lineCap = 'round'; const rc = mulberry(9);
      for (let k = 0; k < Math.floor(o.wear * 7); k++) { let cx = -240 + rc() * 480, cy = rc() > 0.5 ? 200 : -170; ctx.beginPath(); ctx.moveTo(cx, cy);
        for (let q = 0; q < 3; q++) { cx += (rc() - 0.5) * 40; cy += (cy > 0 ? -1 : 1) * 16; ctx.lineTo(cx, cy); } ctx.stroke(); }
      ctx.restore();
    }
    // electrons inside: arranged in a grid, jiggling
    const n = o.n || 0;
    for (let k = 0; k < Math.floor(n + 0.999); k++) {
      const col = k % 3, row = Math.floor(k / 3), a = clamp(n - k);
      const ex = -110 + col * 110 + Math.sin(t * 5 + k * 2) * (o.jig || 6), ey = -50 + row * 110 + Math.cos(t * 4 + k) * (o.jig || 6);
      ctx.save(); ctx.globalAlpha = a; ion(ctx, ex, ey, 34, { body: C.cyan, rim: '#FFFFFF', glow: C.cyan, glowA: 0.25 * (1 - (o.dark || 0) * 0.5), t, look: o.look || 0, mood: o.worry ? 'worry' : null }); ctx.restore();
    }
    if (o.label) {
      ctx.font = `700 ${o.ls || 120}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.shadowColor = o.lcol || C.cyan; ctx.shadowBlur = 30 * (o.la ?? 1);
      ctx.globalAlpha = o.la ?? 1; ctx.fillText(o.label, 0, 300 + (o.ls || 120) * 1.2); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    ctx.restore();
  }
  function cellBg(ctx, dark) {
    const g = ctx.createRadialGradient(540, 760, 80, 540, 760, 1100); g.addColorStop(0, mix('#1A2A44', '#0A111E', dark)); g.addColorStop(1, '#060A12');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
  }
  // channel electrons flowing below the cell (world coords around cell at 540,760 scale 1)
  function flow(ctx, t, a, upAt, n = 6) {
    for (let k = 0; k < 8; k++) {
      const x = 240 + ((k * 90 + t * 160) % 640), y = 1035;
      ctx.save(); ctx.globalAlpha = a * 0.8; ion(ctx, x, y, 22, { body: C.cyan, rim: '#FFFFFF', glowA: 0.15, t }); ctx.restore();
    }
  }

  // ---------- set D: photo made of cells ----------
  function mosaic(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 780);
    ctx.fillStyle = '#060A12'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const nx = 30, ny = 38, cw = 22, x0 = 540 - nx * cw / 2, y0 = 780 - ny * cw / 2;
    if (!mosaic.img) { const off = document.createElement('canvas'); off.width = nx; off.height = ny; const oc = off.getContext('2d'); photo(oc, 0, 0, nx, ny, 1, 0.1); mosaic.img = oc.getImageData(0, 0, nx, ny).data; }
    const d = mosaic.img;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const p = (j * nx + i) * 4, rev = clamp((s.rev * (ny + 8) - j - (i % 3)) / 4);
      const col = '#' + ((1 << 24) | (d[p] << 16) | (d[p + 1] << 8) | d[p + 2]).toString(16).slice(1);
      ctx.fillStyle = mix('#1E2C42', col, rev); ctx.fillRect(x0 + i * cw + 1.5, y0 + j * cw + 1.5, cw - 3, cw - 3);
    }
    bloom(ctx, 540, 780, 700, C.amber, 0.15 * s.rev);
    ctx.restore();
  }

  // ---------- set E2: write cursor spreading over a grid ----------
  function spread(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    cellBg(ctx, 0);
    const nx = 6, ny = 7, cw = 120, x0 = 540 - nx * cw / 2, y0 = 800 - ny * cw / 2;
    const steps = Math.floor(s.p * 60), counts = new Array(nx * ny).fill(0), r = mulberry(21);
    let cur = 0; for (let k = 0; k <= steps; k++) { cur = Math.floor(r() * nx * ny); counts[cur]++; }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = counts[j * nx + i], x = x0 + i * cw, y = y0 + j * cw;
      rr(ctx, x + 8, y + 8, cw - 16, cw - 16, 14); ctx.fillStyle = mix('#1E2C42', C.amber, Math.min(0.75, c * 0.22)); ctx.fill();
      if (j * nx + i === cur && s.p > 0) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; rr(ctx, x + 4, y + 4, cw - 8, cw - 8, 16); ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aChip = seg(t, L(1) - 0.1, L(1) + 0.5);
    const aCell = seg(t, L(2) - 0.4, L(2) + 0.1);
    const aTwo = seg(t, L(5) - 0.3, L(5) + 0.2);
    const aFour = seg(t, L(6) - 0.3, L(6) + 0.2);
    const aMos = seg(t, L(7) - 0.35, L(7) + 0.05);
    const aWear = seg(t, L(8) - 0.35, L(8) + 0.05);
    const aSpr = seg(t, E('spreads') - 0.5, E('spreads') - 0.1);
    const aRoom2 = seg(t, L(10) - 0.35, L(10) + 0.05);

    // A: bedroom (opening)
    if (aChip < 1) {
      const yr = seg(t, E('year') - 0.1, E('photos') - 0.2);
      const day = Math.max(1, Math.round(1 + 364 * ease(yr)));
      room(ctx, t, { z: 1.05 + 0.08 * seg(t, 0, L(1)) + 1.6 * ease(aChip), cx: lerp(540, 740, ease(aChip)), cy: lerp(860, 860, 0),
        calTop: 'DAY', calNum: String(day), flip: yr, screen: seg(t, E('photos') - 0.2, E('photos') + 0.3), fade: 1,
        dim: 0.35 * (1 - seg(t, E('photos') - 0.2, E('photos') + 0.3)), mood: t > E('photos') ? 'o' : 'flat', reach: t > E('how') - 0.3 });
    }
    layerN(ctx, aChip * (1 - aCell), c => chip(c, t, { z: lerp(1.0, 1.25, seg(t, L(1), L(2))), grid: seg(t, E('billions') - 0.4, E('billions') + 0.6) }), 0);

    // C: single cell (lines 2–4)
    layerN(ctx, aCell * (1 - aTwo), c => {
      const pk = t < E('power') ? 0 : seg(t, E('power') - 0.2, E('power') + 0.3);
      cellBg(c, pk);
      c.save(); camera(c, lerp(1.1, 1.2, seg(t, L(2), L(5))), 540, 920);
      // electrons travelling up from the channel through the wall
      const push = seg(t, E('through') - 0.4, E('into') + 0.5);
      const inside = 6 * clamp((push - 0.55) / 0.45);
      if (t < E('electrons') + 0.2 || push < 1) flow(c, t, seg(t, L(3), E('electrons')) * (1 - pk), 0);
      cell(c, t, 540, 760, 1, { n: inside, gate: push > 0 && push < 1 ? 1 : 0.15 * (1 - pk), dark: pk, worry: t > E('stuck') - 0.2, look: t > E('easy') ? Math.sin(t * 3) : 0, jig: t > E('stuck') ? 14 : 6 });
      if (push > 0 && push < 1) for (let k = 0; k < 6; k++) {
        const pk2 = clamp((push - k * 0.07) / 0.55), x = 430 + (k % 3) * 110, y = lerp(1035, 710 + Math.floor(k / 3) * 110, out(pk2));
        if (pk2 > 0 && pk2 < 1) ion(c, x, y, 30, { body: C.cyan, rim: '#FFFFFF', glowA: 0.35, t });
      }
      arrow(c, 920, 1080, 920, 640, seg(t, E('through') - 0.3, E('through') + 0.3) * (1 - seg(t, E('power') - 0.3, E('power'))), C.cyan);
      c.restore();
      c.fillStyle = `rgba(2,4,9,${0.45 * pk})`; c.fillRect(0, 0, W, H);
    }, 1);

    // two cells: full = 0, empty = 1
    layerN(ctx, aTwo * (1 - aFour), c => {
      cellBg(c, 0); c.save(); camera(c, lerp(0.98, 1.03, seg(t, L(5), L(6))), 540, 800);
      const probe = seg(t, E('checks') - 0.2, E('checks') + 0.5);
      cell(c, t, 300, 760, 0.5, { n: 6, ls: 220, label: '0', la: seg(t, E('zero') - 0.15, E('zero') + 0.2), gate: E('full') <= t ? 0.6 : 0 });
      cell(c, t, 780, 760, 0.5, { n: 0, ls: 220, label: '1', la: seg(t, E('one') - 0.15, E('one') + 0.2), gate: E('empty') <= t ? 0.6 : 0 });
      if (probe > 0) { const sx = lerp(80, 1000, (t * 0.35) % 1); c.save(); c.globalAlpha = probe * 0.6; const g = c.createLinearGradient(sx - 60, 0, sx + 60, 0);
        g.addColorStop(0, hexA(C.cyan, 0)); g.addColorStop(0.5, hexA(C.cyan, 0.5)); g.addColorStop(1, hexA(C.cyan, 0)); c.fillStyle = g; c.fillRect(sx - 60, 600, 120, 330); c.restore(); }
      c.restore();
    }, 2);

    // four cells with charge levels
    layerN(ctx, aFour * (1 - aMos), c => {
      cellBg(c, 0); c.save(); camera(c, lerp(0.98, 1.03, seg(t, L(6), L(7))), 540, 930);
      const lv = seg(t, E('levels') - 0.3, E('levels') + 1.2), lb = seg(t, E('bits') - 0.5, E('bits') + 0.1);
      const P = [[310, 470, 6, '00'], [770, 470, 4, '01'], [310, 870, 2, '10'], [770, 870, 0, '11']];
      P.forEach(([x, y, n, lab], k) => cell(c, t, x, y, 0.42, { n: n * clamp(lv * 1.5 - k * 0.15), ls: 190, label: lab, la: lb, lcol: C.amber }));
      c.restore();
    }, 3);

    layerN(ctx, aMos * (1 - aWear), c => mosaic(c, t, { z: lerp(3.2, 1.0, ease(seg(t, L(7), L(7) + 2.2))), rev: seg(t, L(7) + 0.2, E('photo') + 0.4) }), 4);

    // wear: cracked wall, then leak
    layerN(ctx, aWear * (1 - aSpr), c => {
      cellBg(c, 0); c.save(); camera(c, lerp(1.0, 1.12, seg(t, L(8), E('spreads'))), 540, 800);
      const wear = seg(t, E('rewrite'), E('leak'));
      const cyc = (t - E('rewrite')) * 2.2, ph = cyc - Math.floor(cyc);
      const leak = seg(t, E('leak') - 0.2, E('spreads'));
      cell(c, t, 540, 760, 1, { n: t > E('rewrite') ? (ph < 0.5 ? 6 : 6 - 6 * clamp((ph - 0.5) * 4)) * (1 - 0.5 * leak) : 6, wear, gate: t > E('rewrite') && ph < 0.3 ? 1 : 0.1, worry: leak > 0 });
      if (leak > 0) for (let k = 0; k < 3; k++) { const p = ((t - E('leak')) * 0.6 + k / 3) % 1; c.save(); c.globalAlpha = leak * (1 - p);
        ion(c, 640 + k * 30, lerp(960, 1150, p), 20, { body: C.cyan, rim: '#FFFFFF', glowA: 0.2, t, mood: 'worry' }); c.restore(); }
      c.restore();
    }, 5);
    layerN(ctx, aSpr * (1 - aRoom2), c => spread(c, t, { z: lerp(1.0, 1.06, seg(t, E('spreads'), L(10))), p: seg(t, E('spreads') - 0.2, L(10)) }), 6);

    // back to the bedroom, years pass, photo fades
    layerN(ctx, aRoom2, c => {
      const yr = seg(t, E('years') - 0.2, E('away'));
      room(c, t, { z: lerp(1.25, 1.1, seg(t, L(10), TL.duration)), cx: 640, cy: 820, calTop: 'YEARS', calNum: String(1 + Math.floor(yr * 9.99)), flip: yr,
        screen: 1, fade: 1 - 0.75 * seg(t, E('years'), TL.duration), dim: 0.15 + 0.25 * yr, mood: t > E('away') - 0.3 ? 'worry' : 'flat', reach: false });
    }, 7);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 470, 'POWER OFF', C.coral, on('off') * till('year'), 48);
    badge(ctx, 540, 470, '1 YEAR', C.amber, on('year') * till('photos'), 52);
    badge(ctx, 540, 470, 'STILL THERE', C.cyan, off(1, on('photos')), 48);
    badge(ctx, 540, 470, 'FLASH MEMORY', C.cyan, on('flash') * till('billions'), 48);
    badge(ctx, 540, 1460, 'BILLIONS OF CELLS', C.amber, off(2, on('billions')), 46);
    badge(ctx, 540, 470, 'CAGE', C.cyan, on('cage') * till('insulating'), 50);
    badge(ctx, 540, 470, 'INSULATING WALL', C.amber, off(3, on('insulating')), 46);
    badge(ctx, 540, 470, 'ELECTRONS', C.cyan, off(4, on('electrons')), 48);
    badge(ctx, 540, 470, 'POWER OFF', C.coral, on('power') * till('stuck'), 48);
    badge(ctx, 540, 470, 'TRAPPED', C.amber, off(5, on('stuck')), 52);
    badge(ctx, 300, 1460, 'FULL', C.cyan, off(6, on('full')), 44);
    badge(ctx, 780, 1460, 'EMPTY', C.white, off(6, on('empty')), 44);
    badge(ctx, 540, 1460, 'SEVERAL BITS', C.amber, off(7, on('several')), 46);
    badge(ctx, 540, 1460, 'MILLIONS', C.amber, off(8, on('millions')), 50);
    badge(ctx, 540, 470, 'THE CATCH', C.coral, on('catch') * till('rewrite'), 48);
    badge(ctx, 540, 470, 'WEARS DOWN', C.coral, on('wears') * till('thousands'), 48);
    badge(ctx, 540, 470, 'THOUSANDS', C.amber, on('thousands') * till('leak'), 48);
    badge(ctx, 540, 470, 'LEAKS', C.coral, on('leak') * till('spreads'), 50);
    badge(ctx, 540, 1460, 'SPREAD IT AROUND', C.cyan, off(10, on('spreads')), 46);
    badge(ctx, 540, 1460, 'MANY YEARS', C.amber, on('years'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
