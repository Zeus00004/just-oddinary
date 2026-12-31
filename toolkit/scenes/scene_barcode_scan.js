// Scene module: "How a barcode scanner reads the stripes" — sets: late-night corner shop, the stickman holds a snack box over
// the counter scanner and a red line sweeps its barcode (push-in) → close-up: a giant barcode, a red spot sweeps across; white
// gaps bounce light up into a sensor, black bars swallow it; a pulse trace draws underneath like Morse → diagram: the four
// widths, one digit = two bars + two gaps, twelve digits under the code, the last one a check digit that catches a misread →
// moonlit beach: dots and dashes drawn in the sand stretch down into bars → a 1970s checkout: a pack of gum, the first beep.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A number in stripes', 'The scan', 'Bounce or swallow', 'Light Morse code', 'Four widths', 'Two bars, two gaps',
    'Twelve digits', 'The check digit', 'Lines in the sand', 'The first beep'];
  const RED = '#FF3B3B';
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

  // ---------- a real UPC-A pattern for an invented number ----------
  const D = [4, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const CHK = (10 - ((3 * D.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0) + D.filter((_, i) => i % 2 === 1).reduce((a, b) => a + b, 0)) % 10)) % 10;
  const DIG = [...D, CHK];
  const LC = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
  let MOD = '101';
  DIG.forEach((d, i) => { if (i === 6) MOD += '01010'; MOD += i < 6 ? LC[d] : LC[d].split('').map(b => b === '1' ? '0' : '1').join(''); });
  MOD += '101'; // 95 modules
  const isGuard = i => i < 3 || i >= 92 || (i >= 45 && i < 50);
  // runs (for widths): [startModule, len, isBar]
  const RUNS = []; for (let i = 0; i < 95;) { let j = i; while (j < 95 && MOD[j] === MOD[i]) j++; RUNS.push([i, j - i, MOD[i] === '1']); i = j; }

  function barcode(ctx, x, y, w, h, o = {}) {
    const m = w / 95, pad = m * 9;
    ctx.save(); ctx.globalAlpha *= (o.a ?? 1);
    rr(ctx, x - pad, y - pad * 0.8, w + 2 * pad, h + pad * (o.digits ? 2.6 : 1.6), 10 * w / 840); ctx.fillStyle = '#E9EEF4'; ctx.fill();
    for (let i = 0; i < 95; i++) if (MOD[i] === '1') {
      const hh = h + (isGuard(i) ? m * 5 : 0);
      ctx.fillStyle = o.hiDigit != null && Math.floor(digitOf(i)) === o.hiDigit ? (o.hiCol || C.amber) : '#0B111B';
      ctx.fillRect(x + i * m - 0.3, y, m + 0.6, hh);
    }
    if (o.digits) {
      ctx.font = `700 ${m * 5.6}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      DIG.forEach((d, i) => {
        const vis = o.digits(i); if (vis <= 0) return;
        const cx = x + (i < 6 ? 3 + i * 7 + 3.5 : 50 + (i - 6) * 7 + 3.5) * m;
        ctx.globalAlpha = (o.a ?? 1) * vis;
        let s = String(d), col = '#0B111B';
        if (o.wrong && i === 3) { s = '?'; col = C.coral; }
        if (i === 11 && o.chk > 0) col = mix('#0B111B', '#C77A12', o.chk);
        ctx.fillStyle = col; ctx.fillText(s, cx, y + h + m * 7.2);
      });
    }
    ctx.restore();
  }
  // module -> digit index (fractional), or -1 for guards
  function digitOf(i) { if (i < 3 || i >= 92 || (i >= 45 && i < 50)) return -1; return i < 45 ? (i - 3) / 7 : 6 + (i - 50) / 7; }

  // ---------- shop ----------
  function shop(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const wg = ctx.createLinearGradient(0, 0, 0, 1150); wg.addColorStop(0, '#0F1B2D'); wg.addColorStop(1, '#16263B'); ctx.fillStyle = wg; ctx.fillRect(-600, -600, W + 1200, 1760);
    // shelves of goods
    const r = mulberry(4);
    for (let row = 0; row < 3; row++) {
      const sy = 470 + row * 190;
      ctx.fillStyle = '#26354A'; ctx.fillRect(-200, sy + 120, W + 400, 14);
      for (let x = -180; x < W + 200; x += 70 + r() * 30) {
        const bh = 60 + r() * 55, bw = 46 + r() * 22;
        ctx.fillStyle = mix(['#2A3A50', '#3A3550', '#2D4048', '#463A3A'][Math.floor(r() * 4)], '#000000', 0.15); rr(ctx, x, sy + 120 - bh, bw, bh, 6); ctx.fill();
      }
    }
    // hanging lamp
    ctx.strokeStyle = '#1B2738'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(720, -100); ctx.lineTo(720, 380); ctx.stroke();
    ctx.fillStyle = '#2C3B52'; ctx.beginPath(); ctx.moveTo(660, 420); ctx.lineTo(780, 420); ctx.lineTo(750, 380); ctx.lineTo(690, 380); ctx.fill();
    bloom(ctx, 720, 440, 620, C.amber, 0.32); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(720, 422, 50, 9, 0, 0, 7); ctx.fill();
    // figure behind the counter, arm out holding the box
    const fig = figure(ctx, 300, 1330, { s: 1.25, body: C.violet, rim: C.amber, rimSide: 1, t, look: 0.9, mood: s.mood || 'flat', armL: [115, 95], armR: [-20, -30] });
    // counter
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-600, 1130, W + 1200, 36); ctx.fillStyle = '#121E30'; ctx.fillRect(-600, 1166, W + 1200, 900);
    // scanner window in counter
    rr(ctx, 560, 1124, 300, 20, 6); ctx.fillStyle = '#300A0E'; ctx.fill();
    bloom(ctx, 710, 1130, 260, RED, 0.35 + 0.15 * (s.beam || 0));
    // the box at the hand
    const bx = fig.hand[0] + 6, by = fig.hand[1] - 150;
    rr(ctx, bx, by, 300, 200, 14); ctx.fillStyle = '#C6603F'; ctx.fill();
    ctx.fillStyle = hexA('#FFFFFF', 0.12); rr(ctx, bx + 10, by + 10, 280, 28, 8); ctx.fill();
    barcode(ctx, bx + 60, by + 72, 180, 82);
    // laser fan + sweeping line
    if (s.beam > 0) {
      const lx = bx + 60 + 180 * (0.5 + 0.5 * Math.sin(t * 5)), ly = by + 112;
      ctx.save(); ctx.globalAlpha = s.beam * 0.35; ctx.fillStyle = RED;
      ctx.beginPath(); ctx.moveTo(660, 1130); ctx.lineTo(760, 1130); ctx.lineTo(bx + 245, ly + 4); ctx.lineTo(bx + 55, ly - 4); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = s.beam; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.shadowColor = RED; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(bx + 50, ly); ctx.lineTo(bx + 250, ly); ctx.stroke(); ctx.restore();
      bloom(ctx, lx, ly, 50, RED, s.beam * 0.9);
    }
    ctx.restore();
  }

  // ---------- close-up of the giant barcode ----------
  const BX = 120, BY = 470, BW = 840, BH = 430, M = BW / 95;
  function close(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createRadialGradient(540, 800, 60, 540, 800, 1100); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    barcode(ctx, BX, BY, BW, BH);
    // scanning spot position in modules
    const p = s.p, mi = clamp(Math.floor(p * 95), 0, 94), sx = BX + p * BW, sy = BY + BH * 0.55;
    ctx.save(); ctx.globalAlpha = s.beam; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.shadowColor = RED; ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.moveTo(BX - 40, sy); ctx.lineTo(BX + BW + 40, sy); ctx.stroke(); ctx.restore();
    bloom(ctx, sx, sy, 70, RED, s.beam);
    ctx.fillStyle = hexA('#FFFFFF', s.beam); ctx.beginPath(); ctx.arc(sx, sy, 8, 0, 7); ctx.fill();
    // sensor above
    const sen = s.sensor;
    if (sen > 0) {
      ctx.save(); ctx.globalAlpha = sen; rr(ctx, 440, 330, 200, 70, 18); ctx.fillStyle = C.badge; ctx.fill();
      const lit = MOD[mi] === '0' && s.p > 0 && s.p < 1;
      ctx.strokeStyle = lit ? C.cyan : '#3A4C66'; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = lit ? 26 : 0; ctx.stroke();
      ctx.fillStyle = lit ? C.cyan : '#22324A'; ctx.beginPath(); ctx.arc(540, 365, 18, 0, 7); ctx.fill(); ctx.restore();
    }
    // bounce (white) vs swallow (black)
    if (s.bounce > 0 && MOD[mi] === '0') {
      ctx.save(); ctx.globalAlpha = s.bounce; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 80;
      ctx.beginPath(); ctx.moveTo(sx, sy - 10); ctx.lineTo(540, 405); ctx.stroke(); ctx.restore();
      bloom(ctx, sx, sy, 110, C.cyan, 0.5 * s.bounce);
    }
    if (s.swallow > 0 && MOD[mi] === '1') bloom(ctx, sx, sy, 90, '#000000', 0.9 * s.swallow);
    // pulse trace under the code
    if (s.trace > 0) {
      const ty = 1080, hi = 60;
      ctx.save(); ctx.globalAlpha = s.trace; rr(ctx, BX - 30, ty - 90, BW + 60, 130, 20); ctx.fillStyle = hexA(C.badge, 0.9); ctx.fill();
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath();
      const n = Math.floor(clamp(p) * 95);
      ctx.moveTo(BX, ty);
      for (let i = 0; i < n; i++) { const yy = MOD[i] === '0' ? ty - hi : ty; ctx.lineTo(BX + i * M, yy); ctx.lineTo(BX + (i + 1) * M, yy); }
      ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- diagram: widths, one digit, twelve digits, check ----------
  function diagram(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createRadialGradient(540, 800, 60, 540, 800, 1100); g.addColorStop(0, '#17283E'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // four widths
    if (s.widths > 0) {
      ctx.save(); ctx.globalAlpha = s.widths;
      rr(ctx, 120, 420, 840, 560, 24); ctx.fillStyle = '#E9EEF4'; ctx.fill();
      const u = 46; let x = 200;
      for (let k = 1; k <= 4; k++) {
        const t0 = Math.min(E('four') - 0.2, L(4) + 0.1) + (k - 1) * 0.35, a = seg(t, t0, t0 + 0.3);
        ctx.globalAlpha = s.widths * a; ctx.fillStyle = k === 1 ? '#0B111B' : k === 4 ? '#0B111B' : '#0B111B'; ctx.fillRect(x, 480 + (1 - out(a)) * 60, k * u, 360);
        txt(ctx, ['THIN', '2', '3', 'THICK'][k - 1], x + k * u / 2, 910, 44, k === 1 ? '#2A6FA0' : k === 4 ? '#C77A12' : '#33465F');
        x += k * u + 60;
      }
      ctx.restore();
    }
    // one digit: 7 modules = bar gap bar gap
    if (s.one > 0) {
      ctx.save(); ctx.globalAlpha = s.one;
      const d = 5, code = LC[d], u = 100, x0 = 190, y0 = 470;
      rr(ctx, x0 - 40, y0 - 50, 7 * u + 80, 520, 24); ctx.fillStyle = '#E9EEF4'; ctx.fill();
      for (let i = 0; i < 7; i++) if (code[i] === '1') { ctx.fillStyle = '#0B111B'; ctx.fillRect(x0 + i * u, y0, u, 340); }
      // labels of runs
      let i = 0, k = 0;
      while (i < 7) { let j = i; while (j < 7 && code[j] === code[i]) j++;
        const a = seg(t, E('digit') + 0.3 + k * 0.3, E('digit') + 0.6 + k * 0.3);
        txt(ctx, code[i] === '1' ? 'BAR' : 'GAP', x0 + (i + j) / 2 * u, y0 + 395, 34, code[i] === '1' ? '#C77A12' : '#2A6FA0', 'center', a);
        i = j; k++; }
      ctx.restore();
      badge(ctx, 540, 1030, 'DIGIT 5', C.amber, s.one, 50);
    }
    // full code with the twelve digits
    if (s.full > 0) {
      const z = 1; ctx.save(); ctx.globalAlpha = s.full;
      barcode(ctx, BX, 470, BW, 380, { digits: i => seg(t, E('twelve') - 0.4 + i * 0.07, E('twelve') - 0.2 + i * 0.07), chk: s.chk, wrong: s.wrong > 0.5,
        hiDigit: s.chk > 0.3 ? 11 : null, hiCol: '#C77A12' });
      ctx.restore();
      if (s.chk > 0) { const cx = BX + (50 + 5 * 7 + 3.5) * M; ctx.save(); ctx.globalAlpha = s.chk; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.arc(cx, 470 + 380 + M * 7.2, 48, 0, 7); ctx.stroke(); ctx.restore(); }
      if (s.wrongA > 0) { const cx = BX + (3 + 3 * 7 + 3.5) * M; ctx.save(); ctx.globalAlpha = s.wrongA; ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.shadowColor = C.coral; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.arc(cx, 470 + 380 + M * 7.2, 48, 0, 7); ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
  }

  // ---------- beach: Morse in the sand ----------
  const MORSE = '.-.. .. -. . ...'; // marks drawn in the sand
  function beach(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const sky = ctx.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#0B1526'); sky.addColorStop(1, '#1A2D47'); ctx.fillStyle = sky; ctx.fillRect(-600, -600, W + 1200, 1500);
    const r = mulberry(9); ctx.fillStyle = C.white; for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.2 + r() * 0.5; ctx.beginPath(); ctx.arc(r() * W, r() * 700, 1 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    tkMoon(ctx, 820, 330);
    // sea
    ctx.fillStyle = '#132640'; ctx.fillRect(-600, 760, W + 1200, 120);
    ctx.strokeStyle = hexA('#BFD8F0', 0.25); ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let x = -100; x <= W + 100; x += 20) { const y = 790 + k * 26 + Math.sin(x * 0.02 + t * 1.5 + k) * 5; x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.fillStyle = hexA('#FFE7B8', 0.12); ctx.fillRect(780, 760, 80, 120);
    // sand
    const sg = ctx.createLinearGradient(0, 880, 0, 1500); sg.addColorStop(0, '#5A4A3A'); sg.addColorStop(1, '#2E2620'); ctx.fillStyle = sg; ctx.fillRect(-600, 880, W + 1200, 1200);
    // figure kneeling-ish (sit pose) drawing with a finger
    figure(ctx, 190, 1150, { s: 1.05, body: C.mustard, rim: C.cyan, rimSide: -1, t, pose: 'sit', face: 1, look: 0.6, mood: s.mood || 'flat', armL: [120, 100], armR: [55, 70] });
    // marks in the sand
    let x = 330; const y = 1090, marks = [];
    for (const ch of MORSE) { if (ch === ' ') { x += 34; continue; } const w = ch === '.' ? 30 : 96; marks.push([x, w]); x += w + 22; }
    const sc = 620 / (x - 330); // fit
    marks.forEach(([mx, w], i) => {
      const a = seg(t, E('sand') - 0.6 + i * 0.09, E('sand') - 0.4 + i * 0.09); if (a <= 0) return;
      const X = 330 + (mx - 330) * sc, Wd = w * sc, st = s.stretch;
      const h = lerp(26, 380, ease(st)), top = y - 13 - (h - 26) * 0.85;
      const bw = lerp(Wd, Wd * 0.55, ease(st));
      ctx.save(); ctx.globalAlpha = a;
      rr(ctx, X + (Wd - bw) / 2, top, bw, h, Math.min(13, bw / 2)); ctx.fillStyle = mix('#2A211A', '#0B111B', st); ctx.fill();
      ctx.strokeStyle = hexA(C.amber, 0.25 + 0.5 * st); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    });
    ctx.restore();
  }
  function tkMoon(ctx, x, y) { bloom(ctx, x, y, 300, '#FFE7B8', 0.35); ctx.fillStyle = '#F4EBD8'; ctx.beginPath(); ctx.arc(x, y, 60, 0, 7); ctx.fill();
    ctx.fillStyle = hexA('#C9BFA8', 0.6); for (const [dx, dy, rr2] of [[-18, -10, 12], [16, 14, 9], [8, -24, 6]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, rr2, 0, 7); ctx.fill(); } }

  // ---------- 1970s checkout ----------
  function checkout(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 600, 1040);
    const wg = ctx.createLinearGradient(0, 0, 0, 1150); wg.addColorStop(0, '#1A1A22'); wg.addColorStop(1, '#2A2230'); ctx.fillStyle = wg; ctx.fillRect(-600, -600, W + 1200, 1760);
    // wood panel wall
    ctx.strokeStyle = 'rgba(242,178,92,0.06)'; ctx.lineWidth = 6; for (let x = -560; x < W + 600; x += 80) { ctx.beginPath(); ctx.moveTo(x, -600); ctx.lineTo(x, 1130); ctx.stroke(); }
    bloom(ctx, 540, 420, 700, C.amber, 0.3);
    // clock badge on wall
    // cashier
    figure(ctx, 820, 1330, { s: 1.2, body: C.teal, rim: C.amber, rimSide: -1, t, look: -0.9, mood: t > E('gum') + 0.3 ? 'smile' : 'flat', armL: [70, 95], armR: [150, 160] });
    ctx.fillStyle = '#3A2E28'; ctx.fillRect(-600, 1130, W + 1200, 36); ctx.fillStyle = '#1C1614'; ctx.fillRect(-600, 1166, W + 1200, 900);
    rr(ctx, 380, 1124, 300, 20, 6); ctx.fillStyle = '#300A0E'; ctx.fill();
    const beep = seg(t, E('gum'), E('gum') + 0.8);
    bloom(ctx, 530, 1110, 300, RED, 0.3 + 0.6 * Math.sin(Math.PI * beep));
    // pack of gum slides over the window
    const gx = lerp(80, 450, out(seg(t, L(9) - 0.2, E('gum') + 0.1)));
    ctx.save(); ctx.translate(gx, 1048); ctx.rotate(-0.04);
    rr(ctx, 0, 0, 170, 76, 10); ctx.fillStyle = '#E8B04B'; ctx.fill(); ctx.fillStyle = '#C24A36'; ctx.fillRect(0, 26, 170, 16);
    ctx.fillStyle = '#EEF3FA'; rr(ctx, 104, 8, 56, 60, 4); ctx.fill(); ctx.fillStyle = '#0B111B'; for (let i = 0; i < 9; i++) ctx.fillRect(108 + i * 5.6, 14, i % 3 ? 2.4 : 3.6, 48);
    ctx.restore();
    if (beep > 0) tkRings0(ctx, 530, 1080, beep);
    ctx.restore();
  }
  function tkRings0(ctx, x, y, a) { for (let i = 0; i < 3; i++) { const p = clamp(a * 1.4 - i * 0.2); if (p <= 0) continue; ctx.save(); ctx.globalAlpha = (1 - p) * 0.8; ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(x, y, 60 + p * 260, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.restore(); } }

  function draw(ctx, t) {
    const aC = seg(t, L(2) - 0.4, L(2) + 0.1), aD = seg(t, L(4) - 0.4, L(4) + 0.1), aB = seg(t, L(8) - 0.4, L(8) + 0.1), aK = seg(t, L(9) - 0.4, L(9) + 0.1);
    if (aC < 1) shop(ctx, t, { z: lerp(1.0, 1.4, ease(seg(t, 0.2, L(2)))), cx: lerp(540, 600, ease(seg(t, 0.2, L(2)))), cy: lerp(960, 1010, ease(seg(t, 0.2, L(2)))),
      beam: seg(t, E('red') - 0.3, E('red')), mood: t > E('sweeps') ? 'o' : 'flat' });
    // spot sweeps: slow in L2, fast loops during L3
    const p2 = seg(t, L(2) + 0.1, L(3) - 0.1), p3 = ((t - L(3)) / 1.4) % 1;
    const p = t < L(3) ? p2 : p3;
    layerN(ctx, aC * (1 - aD), c => close(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(2) - 0.4, L(2) + 1))), p, beam: 1,
      bounce: seg(t, E('bounce') - 0.3, E('bounce')), swallow: seg(t, E('swallow') - 0.3, E('swallow')),
      sensor: seg(t, E('white') - 0.3, E('white')), trace: seg(t, E('flicker') - 0.4, E('flicker')) }), 0);
    const aOne = seg(t, L(5) - 0.3, L(5) + 0.1), aFull = seg(t, L(6) - 0.3, L(6) + 0.1);
    layerN(ctx, aD * (1 - aB), c => diagram(c, t, { z: lerp(1.06, 1.0, out(seg(t, L(4) - 0.4, L(4) + 1))) + 0.04 * ease(seg(t, L(7), L(8))),
      widths: 1 - aOne, one: aOne * (1 - aFull), full: aFull,
      chk: seg(t, E('check') - 0.3, E('check') + 0.1), wrong: seg(t, E('misread') - 0.1, E('misread')) * (1 - seg(t, E('misread') + 0.9, E('misread') + 1)),
      wrongA: seg(t, E('misread') - 0.1, E('misread')) * (1 - seg(t, E('misread') + 0.9, E('misread') + 1.1)) }), 1);
    layerN(ctx, aB * (1 - aK), c => beach(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(8) - 0.4, L(8) + 2))) + 0.1 * ease(seg(t, E('stretched') - 0.5, L(9))),
      stretch: seg(t, E('stretched') - 0.1, E('lines') + 0.2), mood: t > E('lines') ? 'smile' : 'flat' }), 2);
    layerN(ctx, aK, c => checkout(c, t, { z: lerp(1.25, 1.35, ease(seg(t, L(9), TL.duration))) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'A NUMBER', C.cyan, off(1, on('number')), 52);
    badge(ctx, 540, 1460, 'RED LIGHT SWEEP', '#FF5A5A', off(2, on('red')), 48);
    badge(ctx, 540, 1460, 'WHITE: BOUNCES', C.cyan, on('bounce') * till('black'), 48);
    badge(ctx, 540, 1460, 'BLACK: SWALLOWED', C.coral, off(3, on('swallow')), 46);
    badge(ctx, 540, 1460, 'ON / OFF / ON', C.cyan, off(4, on('flicker')), 50);
    badge(ctx, 540, 1460, '4 WIDTHS', C.amber, off(5, on('four')), 52);
    badge(ctx, 540, 1460, '2 BARS + 2 GAPS', C.amber, off(6, on('bars')), 48);
    badge(ctx, 540, 1460, '12 DIGITS', C.cyan, on('twelve') * till('check'), 52);
    badge(ctx, 540, 1460, 'CHECK DIGIT', C.amber, on('check') * till('misread'), 50);
    badge(ctx, 540, 1460, 'MISREAD CAUGHT', C.coral, off(8, on('misread')), 48);
    badge(ctx, 540, 1460, '1940s', C.amber, on('y1940') * till('stretched'), 54);
    badge(ctx, 540, 1460, 'DOTS + DASHES = BARS', C.cyan, off(9, on('stretched')), 44);
    badge(ctx, 540, 1460, '1974: FIRST SCAN', C.amber, on('y1974'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
