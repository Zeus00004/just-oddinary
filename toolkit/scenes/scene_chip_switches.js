// Scene module: "How a computer chip thinks with billions of tiny switches" — sets: late-night desk, the stickman with his
// phone, push-in → a glowing silicon chip whose cells flicker → one big transistor: a channel with a gate on top, electrons
// flow (1) or pile up (0), a finger presses the gate like a tap → two switches wired in a line to a bulb: it only lights when
// both are on → gate blocks wired into an adder (A + B → SUM), then slabs of circuitry stacking up → a mosaic of millions
// of cells lighting up screen, music and voice icons → a fingertip with the chip on its nail, a ticking clock wave →
// back to the desk, the phone shows a photo, a message, a game, and we dive into the flickering switches.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Billions of switches', 'The transistor', 'One or zero', 'A tap for electrons', 'Wire them up', 'Both, or nothing',
    'Gates that add', 'Stacked higher', 'Millions of gates', 'Twenty billion', 'Ticking clock', 'On and off'];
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
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  function bg(ctx, top = '#0C1626', bot = '#15253A') {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
  }
  // grid of flickering switch cells inside a square
  function cells(ctx, x, y, size, n, t, rate, a = 1, hot = 0.5) {
    const c = size / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const on = hash(i + Math.floor(t * rate + hash(j, i) * 7) * 13, j) < hot;
      ctx.fillStyle = on ? (hash(i, j) < 0.2 ? C.amber : C.cyan) : '#1D2C42';
      ctx.globalAlpha = a * (on ? 0.95 : 0.8);
      ctx.fillRect(x + i * c + c * 0.14, y + j * c + c * 0.14, c * 0.72, c * 0.72);
    }
    ctx.globalAlpha = 1;
  }
  function chip(ctx, cx, cy, size, t, rate, n = 24) {
    bloom(ctx, cx, cy, size * 1.1, C.cyan, 0.3);
    // pins
    ctx.fillStyle = '#8C9AB0';
    for (let k = 0; k < 10; k++) { const p = cx - size / 2 + size * (k + 0.5) / 10 - 8;
      ctx.fillRect(p, cy - size / 2 - 34, 16, 34); ctx.fillRect(p, cy + size / 2, 16, 34); ctx.fillRect(cx - size / 2 - 34, p - cx + cy, 34, 16); ctx.fillRect(cx + size / 2, p - cx + cy, 34, 16); }
    rr(ctx, cx - size / 2, cy - size / 2, size, size, size * 0.05); ctx.fillStyle = '#121C2C'; ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 4; ctx.stroke();
    cells(ctx, cx - size * 0.44, cy - size * 0.44, size * 0.88, n, t, rate);
  }

  // ---------- desk ----------
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    bg(ctx, '#0B1424', '#162740');
    // window with stars
    rr(ctx, 600, 330, 380, 480, 14); ctx.fillStyle = '#0A1830'; ctx.fill(); ctx.strokeStyle = C.slate; ctx.lineWidth = 14; ctx.stroke();
    const r = mulberry(4); ctx.fillStyle = C.white; for (let i = 0; i < 30; i++) { ctx.globalAlpha = 0.3 + r() * 0.6; ctx.beginPath(); ctx.arc(615 + r() * 350, 345 + r() * 450, 1 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.fillStyle = C.slate; ctx.fillRect(783, 330, 14, 480); ctx.fillRect(600, 563, 380, 14);
    // lamp
    bloom(ctx, 180, 700, 520, C.amber, 0.35);
    ctx.fillStyle = '#25344A'; ctx.beginPath(); ctx.moveTo(110, 640); ctx.lineTo(250, 640); ctx.lineTo(210, 570); ctx.lineTo(150, 570); ctx.fill();
    ctx.fillStyle = '#FFE3B0'; ctx.fillRect(130, 636, 100, 8); ctx.fillStyle = '#25344A'; ctx.fillRect(174, 640, 12, 420);
    // desk
    ctx.fillStyle = '#22324A'; ctx.fillRect(-800, 1060, W + 1600, 40); ctx.fillStyle = '#121E30'; ctx.fillRect(-800, 1100, W + 1600, 900);
    const f = figure(ctx, 420, 1180, { s: 1.1, body: C.teal, rim: C.amber, rimSide: -1, t, pose: 'sit', face: 1, look: 0.5, mood: s.mood || 'flat',
      armL: [40, -20], armR: [10, -60], holdPhone: true, phoneGlow: s.glow || C.cyan });
    ctx.restore();
    return f;
  }
  function phoneScreen(ctx, t, s) {
    // big phone held up close (screen-space)
    ctx.save(); ctx.translate(540, 740 + (1 - out(s.in)) * 900); ctx.scale(0.84, 0.84);
    rr(ctx, -250, -430, 500, 860, 60); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, -225, -400, 450, 800, 42); ctx.fillStyle = '#0C1424'; ctx.fill();
    ctx.save(); rr(ctx, -225, -400, 450, 800, 42); ctx.clip();
    const k = s.k; // 0 photo, 1 message, 2 game
    if (k === 0) {
      const g = ctx.createLinearGradient(0, -400, 0, 400); g.addColorStop(0, '#3A2A5C'); g.addColorStop(1, '#E8874B'); ctx.fillStyle = g; ctx.fillRect(-225, -400, 450, 800);
      tkSunLite(ctx, 60, -40, 70); ctx.fillStyle = '#1B2638'; ctx.beginPath(); ctx.moveTo(-225, 200); ctx.lineTo(-60, -20); ctx.lineTo(60, 120); ctx.lineTo(150, 40); ctx.lineTo(225, 140); ctx.lineTo(225, 400); ctx.lineTo(-225, 400); ctx.fill();
    } else if (k === 1) {
      ctx.fillStyle = '#101A2C'; ctx.fillRect(-225, -400, 450, 800);
      [[-180, -300, 260, C.slate2], [-60, -170, 240, C.teal], [-180, -40, 300, C.slate2], [-20, 90, 200, C.teal]].forEach(([x, y, w, c], i) => {
        const a = clamp((t - s.t0) * 3 - i * 0.6); if (a <= 0) return; ctx.globalAlpha = a; rr(ctx, x, y, w, 90, 40); ctx.fillStyle = c; ctx.fill(); ctx.globalAlpha = 1; });
    } else {
      ctx.fillStyle = '#0E1430'; ctx.fillRect(-225, -400, 450, 800);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = hexA(C.violet, 0.5); ctx.fillRect(-225 + i * 80, 200 - (i % 3) * 60, 60, 20); }
      const bx = Math.sin(t * 3) * 120; ion(ctx, bx, 100 - Math.abs(Math.sin(t * 5)) * 160, 40, { body: C.coral, t, look: Math.sign(Math.cos(t * 3)) });
    }
    ctx.restore(); ctx.restore();
  }
  function tkSunLite(ctx, x, y, r) { bloom(ctx, x, y, r * 3, '#FFD39A', 0.6); ctx.fillStyle = '#FFE9C2'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }

  // ---------- chip close-up ----------
  function chipSet(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 680);
    bg(ctx, '#070C16', '#0E1828');
    chip(ctx, 540, 680, 620, t, s.rate || 3);
    if (s.mag > 0) { // one cell magnified
      ctx.save(); ctx.globalAlpha = s.mag; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 18;
      ctx.strokeRect(540 - 13, 680 - 13, 26, 26); ctx.beginPath(); ctx.arc(540, 680, 60 + 30 * Math.sin(t * 4), 0, 7); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- one transistor ----------
  function transistor(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx);
    const y = 800, on = s.on;
    // substrate
    rr(ctx, 90, y - 40, 900, 260, 30); ctx.fillStyle = '#1A2840'; ctx.fill();
    // source & drain
    for (const [x, l] of [[110, 'IN'], [790, 'OUT']]) { rr(ctx, x, y - 60, 180, 150, 20); ctx.fillStyle = C.slate2; ctx.fill(); txt(ctx, l, x + 90, y + 150, 34, hexA(C.white, 0.7)); }
    // channel
    rr(ctx, 290, y - 20, 500, 70, 20); ctx.fillStyle = mix('#18243A', '#1F4E63', on); ctx.fill();
    if (on > 0.05) { ctx.save(); ctx.globalAlpha = on; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; rr(ctx, 290, y - 20, 500, 70, 20); ctx.stroke(); ctx.restore(); }
    // gate
    const gp = s.press || 0;
    rr(ctx, 330, y - 170 + gp * 18, 420, 100, 24); ctx.fillStyle = mix('#33465F', '#9A6A2E', on); ctx.fill();
    bloom(ctx, 540, y - 120, 320, C.amber, 0.5 * on);
    txt(ctx, 'GATE', 540, y - 120 + gp * 18, 44, mix('#9FB0C8', '#FFF1D8', on));
    // electrons
    const r = mulberry(9);
    for (let i = 0; i < 26; i++) {
      const ph = r(), ly = y + 15 + (r() - 0.5) * 40;
      let x;
      if (on > 0.5) x = 150 + ((ph + t * 0.45) % 1) * 800;
      else x = 150 + ph * 130 + Math.sin(t * 3 + i) * 6; // pile up at the source
      const a = on > 0.5 ? 1 : 0.9;
      ctx.globalAlpha = a; bloom(ctx, x, ly, 26, C.cyan, 0.5); ctx.fillStyle = '#CFF6FF'; ctx.beginPath(); ctx.arc(x, ly, 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (on < 0.5 && s.barrier > 0) { ctx.save(); ctx.globalAlpha = s.barrier; ctx.strokeStyle = C.coral; ctx.lineWidth = 8; ctx.shadowColor = C.coral; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.moveTo(300, y - 30); ctx.lineTo(300, y + 60); ctx.stroke(); ctx.restore(); }
    // digit
    if (s.digit > 0) txt(ctx, on > 0.5 ? '1' : '0', 540, 470, 210, on > 0.5 ? C.cyan : hexA(C.white, 0.55), 'center', s.digit);
    // finger pressing the gate (tap)
    if (s.finger > 0) {
      const fy = lerp(300, y - 320 + gp * 18, out(s.finger));
      ctx.save(); ctx.fillStyle = '#05080E'; ctx.shadowColor = C.amber; ctx.shadowBlur = 24;
      rr(ctx, 490, fy - 700, 100, 760, 50); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#2A3A50'; rr(ctx, 505, fy - 10, 70, 50, 20); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- two switches in a line: AND ----------
  function sw(ctx, x, y, on, label, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    rr(ctx, x - 80, y - 80, 160, 160, 26); ctx.fillStyle = '#1A2840'; ctx.fill(); ctx.strokeStyle = on ? C.cyan : C.slate2; ctx.lineWidth = 6;
    if (on) { ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; } ctx.stroke(); ctx.shadowBlur = 0;
    // lever
    ctx.strokeStyle = on ? C.cyan : '#7D8DA6'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 50, y + 20);
    ctx.lineTo(x + 50, on ? y + 20 : y - 40); ctx.stroke();
    ctx.fillStyle = '#C9D4E4'; ctx.beginPath(); ctx.arc(x - 50, y + 20, 12, 0, 7); ctx.arc(x + 50, y + 20, 12, 0, 7); ctx.fill();
    ctx.restore();
    txt(ctx, label, x, y - 125, 46, on ? C.cyan : C.white, 'center', a);
    txt(ctx, on ? 'ON' : 'OFF', x, y + 120, 36, on ? C.cyan : hexA(C.white, 0.6), 'center', a);
  }
  function andGate(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx);
    const y = 760, lit = s.A && s.B ? 1 : 0;
    // battery
    rr(ctx, 60, y - 60, 90, 120, 14); ctx.fillStyle = C.mustard; ctx.fill(); ctx.fillStyle = C.ink; ctx.fillRect(140, y - 20, 20, 40);
    // wires
    const segs = [[160, 310], [450, 590], [730, 820]];
    const flowTo = s.A ? (s.B ? 3 : 2) : 1;
    segs.forEach(([x0, x1], i) => { ctx.strokeStyle = i < flowTo && s.w2 > 0 ? C.cyan : '#4A5A72'; ctx.lineWidth = 10; if (i < flowTo) { ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; }
      ctx.beginPath(); ctx.moveTo(x0, y + 20); ctx.lineTo(x1, y + 20); ctx.stroke(); ctx.shadowBlur = 0; });
    sw(ctx, 380, y, s.A, 'A', 1);
    sw(ctx, 660, y, s.B, 'B', s.w2);
    // bulb
    const bx = 900, by = y - 20;
    bloom(ctx, bx, by, 360, C.amber, 0.7 * lit);
    ctx.beginPath(); ctx.arc(bx, by, 64, 0, 7); ctx.fillStyle = lit ? '#FFE3A8' : '#2A3A50'; ctx.fill(); ctx.strokeStyle = lit ? C.amber : '#5B6B82'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#5B6B82'; ctx.fillRect(bx - 30, by + 60, 60, 44);
    // gate box label
    if (s.box > 0) { ctx.save(); ctx.globalAlpha = s.box; ctx.setLineDash([22, 14]); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
      rr(ctx, 270, y - 230, 500, 420, 40); ctx.stroke(); ctx.restore(); txt(ctx, 'AND GATE', 520, y - 280, 52, C.amber, 'center', s.box); }
    ctx.restore();
  }

  // ---------- adder, then stacked layers ----------
  function gateBlock(ctx, x, y, a, glow) {
    rr(ctx, x - 60, y - 45, 120, 90, 18); ctx.fillStyle = '#1A2840'; ctx.fill(); ctx.strokeStyle = glow ? C.cyan : C.slate2; ctx.lineWidth = 5; ctx.stroke();
    // D-shaped AND symbol
    ctx.strokeStyle = glow ? C.cyan : '#8C9AB0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 25, y - 25); ctx.lineTo(x, y - 25); ctx.arc(x, y, 25, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x - 25, y + 25); ctx.closePath(); ctx.stroke();
  }
  function tile(ctx, x, y, s, col, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a * 2); rr(ctx, x - 90, y - 60, 180, 120, 24); ctx.fillStyle = C.badge; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); txt(ctx, s, x, y + 3, 60, C.white, 'center', clamp(a * 2)); }
  function adder(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx);
    const pos = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) pos.push([300 + i * 240, 620 + j * 170]);
    // wires
    ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 5;
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(240, 620 + j * 170); ctx.lineTo(840, 620 + j * 170); ctx.stroke(); }
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(300 + i * 240, 560); ctx.lineTo(300 + i * 240, 1020); ctx.stroke(); }
    const wave = s.run; // pulse down the grid
    pos.forEach(([x, y], k) => { const a = clamp(s.build * 9 - k); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; gateBlock(ctx, x, y, a, wave > 0 && Math.abs(wave * 4 - (y - 620) / 170 - 0.5) < 0.6); ctx.restore(); });
    // inputs and output
    tile(ctx, 300 + lerp(-200, 0, out(s.inp)), 430, 'A', C.cyan, s.inp);
    tile(ctx, 780 + lerp(200, 0, out(s.inp)), 430, 'B', C.cyan, s.inp);
    txt(ctx, '+', 540, 432, 80, C.white, 'center', s.inp);
    tile(ctx, 540, lerp(980, 1090, out(s.sum)), 'SUM', C.amber, s.sum);
    ctx.restore();
  }
  function slabs(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx, '#0A1322', '#14233A');
    const n = Math.floor(1 + s.stack * 7), fr = (1 + s.stack * 7) % 1;
    for (let k = 0; k < Math.min(8, n + 1); k++) {
      const a = k < n ? 1 : fr; if (a <= 0) continue;
      const y = 880 - k * 66 - (k === n ? (1 - out(fr)) * -60 : 0);
      ctx.save(); ctx.globalAlpha = a;
      ctx.beginPath(); ctx.moveTo(540, y - 110); ctx.lineTo(880, y); ctx.lineTo(540, y + 110); ctx.lineTo(200, y); ctx.closePath();
      ctx.fillStyle = mix('#1A2840', '#22395A', k / 8); ctx.fill(); ctx.strokeStyle = k % 2 ? C.cyan : C.amber; ctx.lineWidth = 4; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
      // circuit traces
      ctx.strokeStyle = hexA(k % 2 ? C.cyan : C.amber, 0.45); ctx.lineWidth = 3;
      for (let i = 1; i < 5; i++) { const f = i / 5; ctx.beginPath(); ctx.moveTo(lerp(540, 880, f), lerp(y - 110, y, f)); ctx.lineTo(lerp(200, 540, f), lerp(y, y + 110, f)); ctx.stroke(); }
      // side thickness
      ctx.fillStyle = '#0D1626'; ctx.beginPath(); ctx.moveTo(200, y); ctx.lineTo(540, y + 110); ctx.lineTo(880, y); ctx.lineTo(880, y + 18); ctx.lineTo(540, y + 128); ctx.lineTo(200, y + 18); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- millions: mosaic with app icons ----------
  function apps(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx, '#070C16', '#0E1828');
    cells(ctx, 90, 380, 900, 40, t, 6, 0.7, 0.35);
    const icon = (x, a, fn) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a * 2); const sc = settle(a);
      ctx.translate(x, 760); ctx.scale(sc, sc); rr(ctx, -120, -120, 240, 240, 50); ctx.fillStyle = 'rgba(8,13,24,0.88)'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0; fn(); ctx.restore(); };
    icon(230, s.i1, () => { rr(ctx, -70, -60, 140, 100, 12); ctx.strokeStyle = C.cyan; ctx.lineWidth = 10; ctx.stroke(); ctx.fillStyle = C.cyan; ctx.fillRect(-10, 40, 20, 30); ctx.fillRect(-40, 66, 80, 10); });
    icon(540, s.i2, () => { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.ellipse(-30, 50, 32, 24, -0.4, 0, 7); ctx.fill(); ctx.fillRect(-4, -70, 14, 124); ctx.beginPath(); ctx.moveTo(10, -70); ctx.quadraticCurveTo(70, -50, 60, 0); ctx.quadraticCurveTo(50, -30, 10, -30); ctx.fill(); });
    icon(850, s.i3, () => { ctx.strokeStyle = C.coral; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (let k = -3; k <= 3; k++) { const h = 20 + 60 * Math.abs(Math.sin(k * 1.3 + t * 6)); ctx.beginPath(); ctx.moveTo(k * 26, -h / 2); ctx.lineTo(k * 26, h / 2); ctx.stroke(); } });
    ctx.restore();
  }

  // ---------- fingertip with the chip, clock wave ----------
  function finger(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 760);
    bg(ctx, '#0B1424', '#162740');
    bloom(ctx, 540, 700, 600, C.cyan, 0.12);
    // finger from bottom
    ctx.save(); ctx.fillStyle = C.coral; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30;
    rr(ctx, 380, 520, 320, 1400, 160); ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, 380, 520, 320, 1400, 160); ctx.clip(); ctx.strokeStyle = hexA(C.cyan, 0.8); ctx.lineWidth = 10; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; rr(ctx, 392, 530, 320, 1400, 160); ctx.stroke(); ctx.restore();
    // nail
    rr(ctx, 440, 560, 200, 230, 90); ctx.fillStyle = '#F4B59E'; ctx.fill();
    // chip on the nail
    const cs = 150 * s.chipIn;
    if (cs > 1) {
      bloom(ctx, 540, 680, 260, C.cyan, 0.5);
      rr(ctx, 540 - cs / 2, 680 - cs / 2, cs, cs, 10); ctx.fillStyle = '#121C2C'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.stroke();
      const tick = s.clock > 0 ? Math.floor(t * 4) : Math.floor(t * 3);
      cells(ctx, 540 - cs * 0.44, 680 - cs * 0.44, cs * 0.88, 12, tick / 4 + 0.001, 4, 1, s.clock > 0 ? (tick % 2 ? 0.7 : 0.3) : 0.5);
    }
    ctx.restore();
    // clock square wave (screen space), above the captions
    if (s.clock > 0) {
      ctx.save(); ctx.globalAlpha = s.clock; ctx.strokeStyle = C.amber; ctx.lineWidth = 7; ctx.shadowColor = C.amber; ctx.shadowBlur = 18;
      ctx.beginPath(); const y0 = 1040, per = 120, off = (t * 240) % per;
      for (let x = 60 - off; x < 1020; x += per) { ctx.lineTo(x, y0); ctx.lineTo(x, y0 - 70); ctx.lineTo(x + per / 2, y0 - 70); ctx.lineTo(x + per / 2, y0); }
      ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = s.clock; ctx.fillStyle = 'rgba(8,13,24,0.9)'; ctx.fillRect(0, 930, 60, 140); ctx.fillRect(1020, 930, 60, 140); ctx.restore();
    }
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const sChip0 = E('switches') + 0.3, sT = L(1), sAnd = L(4), sAdd = L(6), sSlab = E('everything'), sApps = L(8), sFin = L(9), sEnd = L(11), sDive = E('unimaginable');
    // 1. desk, push toward the phone
    if (t < sChip0 + 0.2) desk(ctx, t, { z: lerp(1.0, 1.7, ease(seg(t, 0.2, sChip0 + 0.2))), cx: lerp(540, 470, seg(t, 0, sChip0)), cy: lerp(960, 900, seg(t, 0, sChip0)), mood: 'o' });
    layerN(ctx, fade(sChip0, sT), c => chipSet(c, t, { z: lerp(0.8, 1.0, out(seg(t, sChip0 - 0.4, E('billions') + 0.6))) * lerp(1, 5, ease(seg(t, E('viruses') - 0.3, sT))), mag: seg(t, E('viruses') - 0.5, E('viruses')), rate: 4 }), 0);
    // 2. transistor
    const on = t < E('through') - 0.1 ? 0 : t < E('block') - 0.1 ? 1 : t < E('one') - 0.1 ? 0 : t < E('zero') - 0.1 ? 1 : t < E('voltage') ? 0 : t < E('tap') ? 1 : (Math.floor((t - E('tap')) * 1.6) % 2 === 0 ? 1 : 0);
    const onS = on; // crisp switch
    const press = t > E('tap') ? onS : 0;
    layerN(ctx, fade(sT, sAnd), c => transistor(c, t, { z: lerp(1.08, 1.0, out(seg(t, sT - 0.4, sT + 2))), on: onS, barrier: seg(t, E('block') - 0.1, E('block') + 0.2),
      digit: seg(t, E('one') - 0.3, E('one')), finger: seg(t, E('tap') - 0.5, E('tap')), press }), 1);
    // 3. AND
    const A = t > E('wire') + 0.3 ? (t < E('decision') ? 1 : t < L(5) ? 0 : 1) : 1;
    const B = t > E('both') ? 1 : t > E('decision') && t < L(5) ? 1 : 0;
    layerN(ctx, fade(sAnd, sAdd), c => andGate(c, t, { z: lerp(1.06, 1.0, out(seg(t, sAnd - 0.4, sAnd + 2))), A, B, w2: seg(t, E('wire') - 0.3, E('wire') + 0.2), box: seg(t, E('decision') - 0.3, E('decision') + 0.2) }), 2);
    // 4. adder, then slabs
    layerN(ctx, fade(sAdd, sSlab), c => adder(c, t, { z: lerp(1.05, 1.0, out(seg(t, sAdd - 0.4, sAdd + 2))), build: seg(t, sAdd - 0.2, E('add') - 0.3), inp: seg(t, E('add') - 0.5, E('add')), run: seg(t, E('add'), E('add') + 1.2), sum: seg(t, E('add') + 0.8, E('add') + 1.3) }), 3);
    layerN(ctx, fade(sSlab, sApps), c => slabs(c, t, { z: lerp(1.1, 0.95, seg(t, sSlab - 0.4, sApps)), stack: seg(t, sSlab, E('stacked') + 1.2) }), 4);
    // 5. apps
    layerN(ctx, fade(sApps, sFin), c => apps(c, t, { z: lerp(1.25, 1.0, out(seg(t, sApps - 0.4, E('screen')))), i1: seg(t, E('screen') - 0.2, E('screen') + 0.3), i2: seg(t, E('music') - 0.2, E('music') + 0.3), i3: seg(t, E('voice') - 0.2, E('voice') + 0.3) }), 5);
    // 6. fingertip
    layerN(ctx, fade(sFin, sEnd), c => finger(c, t, { z: lerp(1.2, 1.0, out(seg(t, sFin - 0.4, E('fingernail') + 0.5))), chipIn: out(seg(t, E('twenty') - 0.5, E('twenty') + 0.3)), clock: seg(t, E('clock') - 1.2, E('clock') - 0.6) }), 6);
    // 7. back to the desk → phone apps → dive into switches
    const k = t < E('message') - 0.1 ? 0 : t < E('game') - 0.1 ? 1 : 2;
    layerN(ctx, fade(sEnd, sDive), c => { desk(c, t, { z: 1.0, mood: 'smile', glow: C.amber }); c.save(); c.fillStyle = 'rgba(5,9,16,0.55)'; c.fillRect(0, 0, W, H); c.restore();
      phoneScreen(c, t, { in: seg(t, sEnd - 0.2, E('photo') + 0.1), k, t0: E('message') }); }, 7);
    layerN(ctx, seg(t, sDive - 0.4, sDive + 0.1), c => chipSet(c, t, { z: lerp(1.0, 3.2, ease(seg(t, sDive, TL.duration))), rate: 10 }), 8);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'BILLIONS', C.cyan, onE('billions') * till('viruses'), 54);
    badge(ctx, 540, 1460, 'SMALLER THAN A VIRUS', C.amber, off(1, onE('viruses')), 44);
    badge(ctx, 540, 1460, 'TRANSISTOR', C.cyan, onE('transistor') * till('through'), 52);
    badge(ctx, 540, 1460, 'LET THROUGH', C.cyan, onE('through') * till('block'), 50);
    badge(ctx, 540, 1460, 'BLOCKED', C.coral, off(2, onE('block')), 50);
    badge(ctx, 540, 1460, 'ON = 1', C.cyan, onE('one') * till('zero'), 54);
    badge(ctx, 540, 1460, 'OFF = 0', C.white, off(3, onE('zero')), 54);
    badge(ctx, 540, 1460, 'TINY VOLTAGE', C.amber, off(4, onE('voltage')), 50);
    badge(ctx, 540, 1460, 'ONE SWITCH', C.white, onE('dumb') * till('wire'), 50);
    badge(ctx, 540, 1460, 'A DECISION', C.amber, off(5, onE('decision')), 50);
    badge(ctx, 540, 1460, 'BOTH ON = LIGHT', C.amber, off(6, onE('both')), 46);
    badge(ctx, 540, 1460, 'ADD TWO NUMBERS', C.amber, off(7, onE('add')), 46);
    badge(ctx, 540, 1460, 'STACKED UP', C.cyan, off(8, onE('stacked')), 50);
    badge(ctx, 540, 1460, 'MILLIONS OF GATES', C.cyan, onE('millions') * till('screen'), 46);
    badge(ctx, 540, 1460, '20 BILLION', C.cyan, onE('twenty') * till('fingernail'), 54);
    badge(ctx, 540, 1460, 'FINGERNAIL-SIZED', C.amber, off(10, onE('fingernail')), 46);
    badge(ctx, 540, 1460, 'BILLIONS A SECOND', C.amber, off(11, onE('flip')), 46);
    badge(ctx, 540, 1460, 'ON. OFF. ON. OFF.', C.cyan, onE('flicking'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
