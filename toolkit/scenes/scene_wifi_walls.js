// Scene module: "How Wi-Fi gets through your walls" — sets: apartment cutaway at night (router rings pass through walls,
// invisible colour, wavelength) → wave close-up (data as shape/strength changes, phone turns it into 1s and 0s)
// → apartment again (fridge bounces rings, fish tank + crowd soak them, dim room).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Light through walls', "Colour you can't see", 'Long, lazy waves', 'Data rides the wave', 'Millions a second',
    'Back to 1s and 0s', 'Things fight back', 'Metal bounces', 'Water soaks it up', 'Find the blocker'];
  let OFF = null, OC = null, RC = null, RX = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const CEIL = 560, FLOOR = 1150, WALLS = [360, 660], ROOMS = [[40, 360], [360, 660], [660, 1040]];
  const P = [200, 930];            // router antenna centre
  const SPEED = 230, SP = 140, MAXR = 1250;
  const FR = [560, 800, 100, 350]; // fridge x, top, w, h
  const TK = [690, 960, 130, 120]; // fish tank x, top, w, h (on a stand to the floor)

  // ---------- set A: apartment cutaway ----------
  const STARS = (() => { const r = mulberry(4); return Array.from({ length: 50 }, () => [r() * W, 120 + r() * 300, r() * 2 + 0.8, r() * 6]); })();
  const SKY = (() => { const r = mulberry(8); const a = []; let x = -100; while (x < 1200) { const w = 60 + r() * 90; a.push([x, w, 60 + r() * 170, r()]); x += w + 6; } return a; })();
  function rooms(ctx, t, s) {
    const g = ctx.createLinearGradient(0, 0, 0, CEIL); g.addColorStop(0, '#070C18'); g.addColorStop(1, '#111D30');
    ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, CEIL + 300);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 1.3 + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // skyline silhouettes with a few lit windows
    for (const [x, w, h, q] of SKY) {
      ctx.fillStyle = '#0B1424'; ctx.fillRect(x, CEIL - 40 - h, w, h + 40);
      const r = mulberry(Math.floor(x + 500));
      for (let yy = CEIL - 30 - h; yy < CEIL - 50; yy += 26) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (r() < 0.12) { ctx.fillStyle = hexA(C.amber, 0.55); ctx.fillRect(xx, yy, 9, 12); }
    }
    // ceiling slab
    ctx.fillStyle = '#1B2738'; ctx.fillRect(-300, CEIL - 34, W + 600, 34);
    // room interiors
    ROOMS.forEach(([a, b], i) => {
      const rg = ctx.createLinearGradient(0, CEIL, 0, FLOOR); rg.addColorStop(0, ['#16263B', '#142238', '#132136'][i]); rg.addColorStop(1, '#0F1B2D');
      ctx.fillStyle = rg; ctx.fillRect(a, CEIL, b - a, FLOOR - CEIL);
    });
    // outer walls + inner walls
    ctx.fillStyle = '#2A3A50';
    ctx.fillRect(-300, CEIL - 34, 340, FLOOR - CEIL + 34); ctx.fillRect(1040, CEIL - 34, 340, FLOOR - CEIL + 34);
    for (const wx of WALLS) {
      ctx.fillStyle = '#2A3A50'; ctx.fillRect(wx - 14, CEIL, 28, FLOOR - CEIL);
      if (s.wallGlow > 0) { ctx.save(); ctx.globalAlpha = s.wallGlow; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.strokeRect(wx - 14, CEIL, 28, FLOOR - CEIL); ctx.restore(); }
    }
    // floor slab
    ctx.fillStyle = '#1E2C42'; ctx.fillRect(-300, FLOOR, W + 600, 24); ctx.fillStyle = '#0C1524'; ctx.fillRect(-300, FLOOR + 24, W + 600, 900);
    // the flat below: dim rooms, a neighbour's warm lamp
    for (const [a, b] of [[40, 520], [548, 1040]]) { const lg = ctx.createLinearGradient(0, FLOOR + 24, 0, 1900); lg.addColorStop(0, '#111D30'); lg.addColorStop(1, '#0A1220'); ctx.fillStyle = lg; ctx.fillRect(a, FLOOR + 24, b - a, 900); }
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(520, FLOOR + 24, 28, 900);
    ctx.fillStyle = '#1E2C42'; ctx.fillRect(-300, 1720, W + 600, 24);
    ctx.fillStyle = hexA(C.amber, 0.85); ctx.beginPath(); ctx.arc(800, 1290, 14, 0, 7); ctx.fill(); bloom(ctx, 800, 1300, 300, C.amber, 0.22);
    ctx.fillStyle = '#16233A'; rr(ctx, 130, 1600, 300, 120, 24); ctx.fill(); rr(ctx, 130, 1560, 60, 160, 20); ctx.fill();
    ctx.fillStyle = '#16233A'; ctx.fillRect(700, 1620, 220, 16); ctx.fillRect(716, 1636, 12, 84); ctx.fillRect(892, 1636, 12, 84);
    // room 1: lamp + low table with router
    ctx.fillStyle = '#33465F'; ctx.fillRect(110, 1000, 190, 16); ctx.fillRect(126, 1016, 12, FLOOR - 1016); ctx.fillRect(272, 1016, 12, FLOOR - 1016);
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(84, 760, 8, FLOOR - 760);
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(62, 760); ctx.lineTo(114, 760); ctx.lineTo(100, 720); ctx.lineTo(76, 720); ctx.fill();
    bloom(ctx, 88, 770, 240, C.amber, 0.33);
    // router body
    const rg = s.routerGlow;
    ctx.fillStyle = '#1C2A3E'; rr(ctx, 140, 958, 120, 42, 10); ctx.fill();
    ctx.strokeStyle = '#1C2A3E'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(160, 962); ctx.lineTo(150, 900); ctx.moveTo(240, 962); ctx.lineTo(250, 900); ctx.stroke();
    for (let k = 0; k < 4; k++) { ctx.fillStyle = k < 3 ? C.cyan : C.teal; ctx.globalAlpha = 0.5 + 0.5 * rg * (0.6 + 0.4 * Math.sin(t * 9 + k * 2)); ctx.beginPath(); ctx.arc(172 + k * 19, 980, 5, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; bloom(ctx, P[0], P[1] + 40, 200, C.cyan, 0.3 * rg);
    // room 2: window with moon
    ctx.fillStyle = '#0A1426'; rr(ctx, 410, 650, 130, 150, 8); ctx.fill(); ctx.fillStyle = hexA('#DDE6F5', 0.8); ctx.beginPath(); ctx.arc(500, 690, 16, 0, 7); ctx.fill();
    bloom(ctx, 500, 690, 70, '#DDE6F5', 0.3);
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 6; ctx.strokeRect(410, 650, 130, 150); ctx.beginPath(); ctx.moveTo(475, 650); ctx.lineTo(475, 800); ctx.stroke();
    // room 3: plant + small shelf
    ctx.fillStyle = '#2A3A50'; rr(ctx, 975, 1080, 44, 70, 8); ctx.fill();
    ctx.fillStyle = '#1F4A44'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(997 + (k - 2) * 12, 1050 - (k % 2) * 20, 12, 34, (k - 2) * 0.35, 0, 7); ctx.fill(); }
  }
  function wedge(c, A, B, far = 3) {
    // shadow region behind segment AB as seen from P
    c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(P[0] + (A[0] - P[0]) * far, P[1] + (A[1] - P[1]) * far);
    c.lineTo(P[0] + (B[0] - P[0]) * far, P[1] + (B[1] - P[1]) * far); c.lineTo(B[0], B[1]); c.closePath();
  }
  function rings(ctx, t, s, cam) {
    if (s.rings <= 0) return;
    if (!RC) { RC = document.createElement('canvas'); RC.width = W; RC.height = H; RX = RC.getContext('2d'); }
    RX.setTransform(1, 0, 0, 1, 0, 0); RX.clearRect(0, 0, W, H); cam(RX);
    const el = (t - s.t0) * SPEED;
    const att = [1, 0.8, 0.64 * (1 - 0.7 * s.dim)];
    RX.save(); RX.beginPath(); RX.rect(-400, FLOOR + 24, 1800, 900); RX.clip(); RX.lineWidth = 9; RX.strokeStyle = C.cyan;
    for (let k = 0; k < 10; k++) { const R = (el % SP) + k * SP; if (R > el || R < 4 || R > MAXR) continue; RX.globalAlpha = s.rings * 0.3 * (1 - R / MAXR); RX.beginPath(); RX.arc(P[0], P[1], R, 0, 7); RX.stroke(); }
    RX.restore();
    RX.lineWidth = 9; RX.strokeStyle = C.cyan; RX.shadowColor = C.cyan; RX.shadowBlur = 18;
    ROOMS.forEach(([a, b], i) => {
      RX.save(); RX.beginPath(); RX.rect(i === 0 ? -400 : a, CEIL - 34, (i === 2 ? 1400 : b) - (i === 0 ? -400 : a), FLOOR - CEIL + 60); RX.clip();
      for (let k = 0; k < 10; k++) {
        const R = (el % SP) + k * SP; if (R > el || R < 4 || R > MAXR) continue;
        RX.globalAlpha = s.rings * att[i] * 0.85 * (1 - R / MAXR) * clamp(R / 60);
        RX.beginPath(); RX.arc(P[0], P[1], R, 0, 7); RX.stroke();
      }
      RX.restore();
    });
    // reflection off the fridge face (mirror image source)
    if (s.fridge > 0.05 && s.bounce > 0) {
      const Q = [2 * FR[0] - P[0], P[1]];
      RX.save(); RX.beginPath(); RX.rect(WALLS[0] + 14, FR[1] - 40, FR[0] - WALLS[0] - 14, FR[3] + 40); RX.clip();
      RX.strokeStyle = C.amber; RX.shadowColor = C.amber;
      for (let k = 0; k < 10; k++) {
        const R = (el % SP) + k * SP; if (R > el || R < FR[0] - P[0]) continue;
        RX.globalAlpha = s.bounce * s.fridge * 0.9 * (1 - R / MAXR);
        RX.beginPath(); RX.arc(Q[0], Q[1], R, 0, 7); RX.stroke();
      }
      RX.restore();
    }
    // shadows (erase rings behind blockers)
    RX.shadowBlur = 0; RX.globalCompositeOperation = 'destination-out';
    if (s.fridge > 0) { RX.globalAlpha = 0.9 * s.fridge; wedge(RX, [FR[0], FR[1]], [FR[0] + FR[2], FLOOR]); RX.fill(); RX.fillRect(FR[0], FR[1], FR[2], FR[3]); }
    if (s.tank > 0) { RX.globalAlpha = 0.8 * s.soak; wedge(RX, [TK[0], TK[1]], [TK[0] + TK[2], TK[1] + TK[3]]); RX.fill(); }
    if (s.crowd > 0) { RX.globalAlpha = 0.55 * s.soak * s.crowd; wedge(RX, [820, 880], [880, FLOOR]); RX.fill(); }
    RX.globalCompositeOperation = 'source-over'; RX.globalAlpha = 1;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(RC, 0, 0); ctx.restore();
  }
  function fridge(ctx, a, sheen) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const [x, y, w, h] = FR;
    const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#5C6E88'); g.addColorStop(0.5, '#8A9AB2'); g.addColorStop(1, '#4A5A72');
    ctx.fillStyle = g; rr(ctx, x, y, w, h, 10); ctx.fill();
    ctx.fillStyle = '#3A4A60'; ctx.fillRect(x, y + 120, w, 5); ctx.fillRect(x + 12, y + 40, 6, 50); ctx.fillRect(x + 12, y + 150, 6, 70);
    if (sheen > 0) { ctx.globalAlpha = a * sheen; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.shadowColor = C.amber; ctx.shadowBlur = 24; rr(ctx, x, y, w, h, 10); ctx.stroke(); }
    ctx.restore();
  }
  function tank(ctx, t, a, glow) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const [x, y, w, h] = TK;
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(x + 8, y + h, w - 16, FLOOR - y - h);
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, hexA('#2FB7A8', 0.55)); g.addColorStop(1, hexA('#1A5A8A', 0.8));
    ctx.fillStyle = g; ctx.fillRect(x, y + 14, w, h - 14);
    ctx.strokeStyle = hexA('#BFE6F0', 0.7); ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
    // fish + bubbles
    const fx = x + w / 2 + Math.sin(t * 1.1) * 34, fy = y + 70 + Math.sin(t * 1.7) * 8, d = Math.cos(t * 1.1) > 0 ? 1 : -1;
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.ellipse(fx, fy, 16, 9, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx - d * 14, fy); ctx.lineTo(fx - d * 28, fy - 9); ctx.lineTo(fx - d * 28, fy + 9); ctx.fill();
    for (let k = 0; k < 4; k++) { const by = y + h - ((t * 40 + k * 30) % (h - 20)); ctx.fillStyle = hexA(C.white, 0.5); ctx.beginPath(); ctx.arc(x + 24 + k * 6, by, 3, 0, 7); ctx.fill(); }
    if (glow > 0) { ctx.globalAlpha = a * glow; ctx.strokeStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h); }
    ctx.restore();
  }
  function apt(ctx, t, s) {
    const cam = c => camera(c, s.z, s.cx, s.cy, 0, s.cy - 960 + s.py);
    ctx.save(); cam(ctx);
    rooms(ctx, t, s);
    ctx.restore();
    rings(ctx, t, s, cam);
    ctx.save(); cam(ctx);
    fridge(ctx, s.fridge, s.sheen);
    tank(ctx, t, s.tank, s.tankGlow);
    // crowd in room 3
    if (s.crowd > 0) {
      ctx.save(); ctx.globalAlpha = s.crowd;
      [[860, C.violet], [910, C.mustard], [960, C.coral]].forEach(([x, col], k) =>
        figure(ctx, x, FLOOR, { s: 0.52, body: col, t: t + k, look: -0.6, mood: 'flat', rimSide: -1, armL: [100, 95], armR: [80, 90] }));
      ctx.restore();
    }
    // the man
    const m = s.man;
    figure(ctx, m.x, FLOOR, { s: 0.78, body: C.teal, t, look: m.look, mood: m.mood, rimSide: -1, holdPhone: true, phoneGlow: m.phone, armR: [40, -70], step: m.step });
    // signal bars over phone
    if (s.bars > 0) {
      ctx.save(); ctx.globalAlpha = s.bars;
      for (let k = 0; k < 4; k++) { const on = k < s.barN; ctx.fillStyle = on ? (s.barN < 2 ? C.coral : C.cyan) : hexA(C.white, 0.2); rr(ctx, m.x + 40 + k * 20, 660 - k * 16, 14, 30 + k * 16, 4); ctx.fill(); }
      ctx.restore();
    }
    // dim room 3
    if (s.dim > 0) { ctx.fillStyle = hexA('#05090F', 0.4 * s.dim); ctx.fillRect(660, CEIL, 380, FLOOR - CEIL); }
    // flash on room 1 when router "speaks"
    ctx.restore();
  }

  // overlays on set A
  function spectrum(ctx, a, vis) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const x0 = 140, x1 = 940, y = 400, sx = lerp(x0, x1, 0.78);
    rr(ctx, x0, y, x1 - x0, 34, 17); ctx.fillStyle = C.badge; ctx.fill();
    ctx.save(); rr(ctx, x0, y, x1 - x0, 34, 17); ctx.clip();
    // invisible part: faint hatch
    ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 3;
    for (let x = x0; x < sx; x += 18) { ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.lineTo(x + 18, y); ctx.stroke(); }
    const g = ctx.createLinearGradient(sx, 0, x1, 0);
    ['#E8603C', '#F2B25C', '#E8D84B', '#2FB7A8', '#4F8DF0', '#8B6CF0'].forEach((c, i) => g.addColorStop(i / 5, c));
    ctx.fillStyle = g; ctx.globalAlpha = a * vis; ctx.fillRect(sx, y, x1 - sx, 34);
    ctx.restore();
    ctx.font = `600 30px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = hexA(C.white, 0.75);
    ctx.fillText('WHAT YOU SEE', (sx + x1) / 2, y + 78); ctx.fillText('RADIO', (x0 + sx) / 2, y + 78);
    ctx.restore();
  }
  function wavelength(ctx, t, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; const y = 490, lam = 250, x0 = 160, x1 = 920;
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath();
    for (let x = x0; x <= x1; x += 4) { const yy = y + 34 * Math.sin((x - x0) / lam * 2 * Math.PI - t * 3); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
    ctx.stroke(); ctx.shadowBlur = 0;
    // bracket over one wavelength
    const bx = 415, p = out(seg(a, 0.3, 1));
    ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(bx, 432); ctx.lineTo(bx, 448); ctx.moveTo(bx, 440); ctx.lineTo(bx + lam * p, 440); ctx.moveTo(bx + lam * p, 432); ctx.lineTo(bx + lam * p, 448); ctx.stroke();
    ctx.restore();
  }

  // ---------- set B: wave close-up ----------
  const AMPS = [1, 0.45, 1, 0.7, 0.45, 1, 0.7, 0.45, 1, 1, 0.7, 0.45];
  const PHS = [0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0];
  const BITS = (() => { const r = mulberry(17); return Array.from({ length: 120 }, () => (r() < 0.5 ? '0' : '1')); })();
  function wave(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 860 - 960);
    const g = ctx.createRadialGradient(400, 800, 50, 540, 860, 1200); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#070C16');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    // faint grid
    ctx.strokeStyle = hexA(C.cyan, 0.06); ctx.lineWidth = 2;
    for (let x = -200; x < 1300; x += 90) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 1500); ctx.stroke(); }
    for (let y = 300; y < 1500; y += 90) { ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(1300, y); ctx.stroke(); }
    const y0 = 860, segW = 110, x0 = 40, x1 = s.phone > 0 ? lerp(1000, 720, out(s.phone)) : 1040;
    const u0 = s.scroll;
    const shapeAt = x => {
      const u = x - x0 + u0, i = Math.floor(u / segW), f = (u / segW) - i;
      const n = AMPS.length, ia = ((i % n) + n) % n, ib = (ia + 1) % n;
      const sm = f < 0.85 ? 0 : ease((f - 0.85) / 0.15);
      const amp = lerp(1, lerp(AMPS[ia], AMPS[ib], sm), s.mod);
      const ph = Math.PI * s.mod * lerp(PHS[ia], PHS[ib], sm);
      return y0 - 180 * amp * Math.sin(u / segW * 2 * Math.PI + ph);
    };
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 26;
    ctx.beginPath(); for (let x = x0; x <= x1; x += 3) { const y = shapeAt(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    ctx.shadowBlur = 0;
    // data riders: little glowing packets on the crests
    if (s.riders > 0) {
      for (let k = 0; k < 4; k++) {
        const x = x0 + 60 + ((k * 230 + s.scroll * 0.0) % 900);
        if (x > x1 - 30) continue;
        const y = shapeAt(x);
        ctx.globalAlpha = s.riders; bloom(ctx, x, y - 34, 70, C.amber, 0.5);
        ctx.fillStyle = C.amber; rr(ctx, x - 22, y - 56, 44, 44, 10); ctx.fill();
        ctx.fillStyle = C.ink; ctx.font = `700 30px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(BITS[k], x, y - 33);
        ctx.globalAlpha = 1;
      }
    }
    // segment markers when modulation is shown
    if (s.marks > 0) {
      ctx.strokeStyle = hexA(C.amber, 0.35 * s.marks); ctx.lineWidth = 3; ctx.setLineDash([10, 12]);
      for (let k = 0; k < 12; k++) { const x = x0 + k * segW - (u0 % segW); if (x < x0 || x > x1) continue; ctx.beginPath(); ctx.moveTo(x, y0 - 210); ctx.lineTo(x, y0 + 210); ctx.stroke(); }
      ctx.setLineDash([]);
    }
    // phone
    if (s.phone > 0) {
      const px = lerp(1150, 830, out(s.phone)), py = 860;
      ctx.save(); ctx.translate(px, py);
      ctx.fillStyle = '#1C2A3E'; rr(ctx, -110, -200, 220, 400, 30); ctx.fill();
      ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.stroke();
      rr(ctx, -94, -180, 188, 360, 20); ctx.fillStyle = '#0A1426'; ctx.fill();
      ctx.save(); rr(ctx, -94, -180, 188, 360, 20); ctx.clip();
      if (s.bits > 0) {
        ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const sc = t * 90;
        for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) {
          const yy = 200 - ((r * 44 + sc) % 616) ; const b = BITS[(r * 4 + c + Math.floor((r * 44 + sc) / 616) * 7) % BITS.length];
          ctx.globalAlpha = s.bits * (0.45 + 0.55 * clamp((200 - Math.abs(yy)) / 120));
          ctx.fillStyle = b === '1' ? C.cyan : C.amber; ctx.fillText(b, -60 + c * 40, yy);
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      bloom(ctx, 0, 0, 260, C.cyan, 0.18 * s.phone);
      ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aB = seg(t, L(3) - 0.45, L(3) + 0.1) * (1 - seg(t, L(6) - 0.45, L(6) + 0.1));
    const D = TL.duration;
    // apartment camera
    let z, cx, cy;
    if (t < L(6)) { z = lerp(1.0, 1.06, ease(seg(t, 0, L(3)))); cx = 540; cy = 860; }
    else if (t < L(8)) { z = lerp(1.06, 1.16, ease(seg(t, L(6), L(7) + 1))); cx = lerp(540, 470, ease(seg(t, L(6), L(7) + 1))); cy = 880; }
    else if (t < L(9)) { z = lerp(1.16, 1.14, ease(seg(t, L(8), L(8) + 1))); cx = lerp(470, 640, ease(seg(t, L(8) - 0.3, L(8) + 0.9))); cy = 880; }
    else { z = lerp(1.14, 1.04, ease(seg(t, L(9), L(9) + 1.5))); cx = lerp(640, 560, ease(seg(t, L(9), L(9) + 1.5))); cy = 870; }
    const walk = seg(t, L(9) - 0.2, L(9) + 1.4);
    const fridgeA = seg(t, E('fridge') - 0.4, E('fridge')) * (1 - 0.65 * seg(t, L(8) - 0.3, L(8) + 0.2)) + 0.65 * seg(t, E('look'), E('look') + 0.4) * seg(t, L(8), L(8) + 0.1);
    const tankA = seg(t, E('tank') - 0.5, E('tank'));
    const crowdA = seg(t, E('crowd') - 0.4, E('crowd')) * (1 - seg(t, L(9) - 0.3, L(9) + 0.3));
    const sA = {
      z, cx, cy, py: 0,
      routerGlow: seg(t, 0.2, E('light')),
      rings: seg(t, E('light') - 0.1, E('light') + 0.5),
      t0: E('light') - 0.3,
      wallGlow: seg(t, E('through') - 0.1, E('through') + 0.2) * (1 - seg(t, E('through') + 0.9, L(1))) + 0.9 * seg(t, E('wood') - 0.1, E('wood') + 0.2) * (1 - seg(t, E('barely') + 0.5, L(3) - 0.3)),
      fridge: clamp(fridgeA), sheen: seg(t, E('bounces') - 0.2, E('bounces')) * (1 - seg(t, L(8) - 0.5, L(8))) + seg(t, E('look'), E('look') + 0.3),
      bounce: seg(t, E('bounces') - 0.3, E('bounces') + 0.3),
      tank: tankA, tankGlow: seg(t, E('soaks') - 0.2, E('soaks')) * (1 - seg(t, E('crowd'), E('crowd') + 0.4)) + seg(t, E('look') + 0.3, E('look') + 0.6),
      crowd: crowdA, soak: seg(t, E('soaks') - 0.2, E('tank') + 0.3),
      dim: seg(t, E('shadow') - 0.2, E('shadow') + 0.8) * 0.6 + 0.4 * seg(t, E('room'), E('bad')),
      man: {
        x: t < L(9) ? 500 : lerp(500, 900, ease(walk)), step: t < L(9) ? 0 : walk * 14,
        look: t < L(2) ? -0.8 : t < L(7) ? -0.5 : t < L(9) ? 0.3 : (t > E('look') ? -0.8 : 0.4),
        mood: t < L(6) ? 'smile' : t < L(9) ? 'o' : (t > E('bad') ? 'worry' : 'flat'),
        phone: t > E('bad') - 0.2 ? C.coral : C.cyan
      },
      bars: seg(t, E('bad') - 0.4, E('bad')) , barN: 1
    };
    if (aB < 1) {
      apt(ctx, t, sA);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      spectrum(ctx, seg(t, E('colour') - 0.4, E('colour')) * (1 - seg(t, L(2) - 0.4, L(2))), seg(t, E('colour') + 0.3, E('colour') + 0.8));
      wavelength(ctx, t, seg(t, L(2) - 0.3, E('twelve')) * (1 - seg(t, L(3) - 0.6, L(3) - 0.3)));
    }
    layer(ctx, aB, c => wave(c, t, {
      z: lerp(1.0, 1.06, ease(seg(t, L(3), L(6)))),
      scroll: t * 170 + seg(t, E('millions') - 0.3, L(5)) * 0 + Math.max(0, Math.min(t, L(5) + 0.5) - E('millions')) * 520,
      mod: seg(t, E('changes') - 0.2, E('shape') + 0.2),
      marks: seg(t, E('shape') - 0.3, E('shape')) * (1 - seg(t, L(5) - 0.4, L(5))),
      riders: seg(t, E('data') - 0.2, E('data') + 0.3) * (1 - seg(t, E('changes') - 0.2, E('changes') + 0.3)),
      phone: seg(t, L(5) - 0.4, E('reads')), bits: seg(t, E('reads') + 0.1, E('ones'))
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (k, lead = 0.25) => seg(t, E(k) - lead, E(k) - lead + 0.3);
    badge(ctx, 540, 1460, 'A KIND OF LIGHT', C.cyan, off(1, on('light')), 48);
    badge(ctx, 540, 1460, 'RADIO', C.cyan, off(2, on('radio')), 54);
    badge(ctx, 540, 380, '12 CM', C.amber, off(3, on('twelve', 0.3)), 48);
    badge(ctx, 540, 1460, 'WOOD + PLASTER: EASY', C.teal, off(3, on('wood')), 42);
    badge(ctx, 300, 1460, 'SHAPE', C.amber, off(4, on('shape')), 48);
    badge(ctx, 740, 1460, 'STRENGTH', C.amber, off(4, on('strength')), 48);
    badge(ctx, 540, 1460, 'MILLIONS / SECOND', C.cyan, off(5, on('millions')), 46);
    badge(ctx, 540, 1460, '1s AND 0s', C.cyan, off(6, on('ones')), 52);
    badge(ctx, 540, 1460, 'METAL BOUNCES', C.amber, off(8, on('bounces')), 48);
    badge(ctx, 540, 1460, 'WATER SOAKS IT UP', C.teal, off(8, on('soaks')) * (1 - seg(t, E('shadow') - 0.35, E('shadow') - 0.15)), 44);
    badge(ctx, 540, 1460, 'SHADOW', C.coral, off(9, on('shadow')), 50);
    badge(ctx, 540, 1460, 'BAD WI-FI', C.coral, on('bad') * (1 - seg(t, E('look') - 0.35, E('look') - 0.15)), 50);
    badge(ctx, 540, 1460, "WHAT'S IN THE WAY?", C.amber, on('look'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
