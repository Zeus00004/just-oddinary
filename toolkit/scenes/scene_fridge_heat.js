// Scene module: "How your fridge makes cold" — sets: late-night kitchen (the fridge glows; amber heat motes leave the food
// and pour out of the back) → cut-away diagram: a loop of pipe with coolant motes; the cold coil in the fridge walls
// (motes boil, warmth drifts up from the food), the humming compressor squeezing them hot, the coils at the back glowing
// amber and spilling heat, the valve letting them spread out again → kitchen: warm sides, the door left open, the motor
// straining and the wall thermometer creeping up.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['It moves heat', 'Cold is missing heat', 'A heat pump', 'A sponge for heat', 'Boiling, yet cold', 'Heat leaves the food', 'The compressor', 'Squeeze = hot', 'Heat out the back', 'Round and round', 'Feel the warmth', 'Door open?', 'Warmer, not cooler'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const COLD = '#7FE3FF', HEAT = '#FF9A4A';

  // ---------- kitchen ----------
  const FLOOR = 1160, FX = 540, FW = 330, FT = 400;
  function food(ctx, x, y, kind, warmA) {
    if (warmA > 0) bloom(ctx, x, y, 70, HEAT, 0.5 * warmA);
    if (kind === 0) { ctx.fillStyle = '#E8EEF5'; rr(ctx, x - 22, y - 50, 44, 70, 6); ctx.fill(); ctx.fillStyle = '#4F8FD0'; ctx.fillRect(x - 22, y - 20, 44, 18); }
    else if (kind === 1) { ctx.fillStyle = '#D2463A'; ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.fill(); ctx.fillStyle = '#3FA060'; ctx.fillRect(x - 2, y - 34, 6, 12); }
    else { ctx.fillStyle = '#E8C27A'; rr(ctx, x - 40, y - 26, 80, 44, 8); ctx.fill(); ctx.fillStyle = '#F4E6D0'; ctx.fillRect(x - 40, y - 26, 80, 10); }
  }
  function kitchen(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 860);
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#17263B'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, FLOOR + 600);
    // window with moon
    rr(ctx, 90, 420, 230, 260, 12); ctx.fillStyle = '#081226'; ctx.fill(); bloom(ctx, 250, 490, 120, '#DDE8FF', 0.4); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(250, 490, 26, 0, 7); ctx.fill();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 12; rr(ctx, 90, 420, 230, 260, 12); ctx.stroke();
    const fg = ctx.createLinearGradient(0, FLOOR, 0, 1800); fg.addColorStop(0, '#161E2C'); fg.addColorStop(1, '#060B14'); ctx.fillStyle = fg; ctx.fillRect(-600, FLOOR, W + 1200, 1000);
    // thermometer on the wall
    if (s.thermo > 0) { ctx.save(); ctx.globalAlpha = s.thermo; const tx = 160, ty0 = 760, ty1 = 1000;
      rr(ctx, tx - 16, ty0, 32, ty1 - ty0, 16); ctx.fillStyle = '#1C2A3E'; ctx.fill(); ctx.strokeStyle = '#5A6A80'; ctx.lineWidth = 3; ctx.stroke();
      const lv = lerp(0.35, 0.85, s.temp), col = mix(C.cyan, C.coral, s.temp); rr(ctx, tx - 8, ty1 - 8 - (ty1 - ty0 - 16) * lv, 16, (ty1 - ty0 - 16) * lv, 8); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fill();
      ctx.beginPath(); ctx.arc(tx, ty1 + 14, 26, 0, 7); ctx.fill(); ctx.restore(); }
    // heat glow behind the fridge
    const shake = s.shake ? Math.sin(t * 60) * 2.5 * s.shake : 0;
    if (s.backHeat > 0) { bloom(ctx, FX + FW / 2 + 10, 700, 380 + 260 * s.backHeat, HEAT, 0.7 * s.backHeat);
      ctx.save(); ctx.strokeStyle = hexA(HEAT, 0.55 * s.backHeat); ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1, x = FX + FW / 2 + 20 + k * 22, y = lerp(900, 380, ph); ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.beginPath(); for (let j = 0; j < 8; j++) { const yy = y - j * 14; ctx.lineTo(x + Math.sin(yy * 0.05 + t * 3) * 10, yy); } ctx.stroke(); } ctx.restore(); }
    // fridge body
    ctx.save(); ctx.translate(shake, 0);
    rr(ctx, FX - FW / 2, FT, FW, FLOOR - FT, 26); ctx.fillStyle = '#C9D2DE'; ctx.fill();
    ctx.save(); rr(ctx, FX - FW / 2, FT, FW, FLOOR - FT, 26); ctx.clip(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; rr(ctx, FX - FW / 2 - 6, FT + 4, FW, FLOOR - FT, 26); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#AAB5C4'; ctx.fillRect(FX - FW / 2, 640, FW, 8);
    if (s.door > 0) {
      // open interior
      const ix = FX - FW / 2 + 16, iy = FT + 16, iw = FW - 32, ih = FLOOR - FT - 40;
      ctx.save(); ctx.globalAlpha = s.door; rr(ctx, ix, iy, iw, ih, 14); const ig = ctx.createLinearGradient(0, iy, 0, iy + ih); ig.addColorStop(0, '#E6F8FF'); ig.addColorStop(1, '#9ED8F0'); ctx.fillStyle = ig; ctx.fill();
      ctx.fillStyle = '#C2DCE8'; for (const y of [610, 800, 980]) ctx.fillRect(ix, y, iw, 8);
      food(ctx, ix + 60, 590, 0, s.foodWarm); food(ctx, ix + 170, 780, 1, s.foodWarm); food(ctx, ix + 110, 960, 2, s.foodWarm);
      ctx.restore();
      // door panel swung open to the right
      const dw = lerp(FW, 70, out(s.door)); ctx.fillStyle = '#B8C3D2'; ctx.beginPath(); ctx.moveTo(FX + FW / 2, FT); ctx.lineTo(FX + FW / 2 + dw * 0.25, FT - 20 * s.door); ctx.lineTo(FX + FW / 2 + dw * 0.25, FLOOR + 10 * s.door); ctx.lineTo(FX + FW / 2, FLOOR - 10); ctx.closePath(); ctx.fill();
      // cold spill
      bloom(ctx, FX, 800, 520, COLD, 0.45 * s.door * (s.spill ?? 1));
      if (s.motes > 0) { const r = mulberry(8); for (let k = 0; k < 14; k++) { const ph = (t * 0.25 + r()) % 1, x0 = ix + r() * iw, y0 = iy + 60 + r() * (ih - 120);
        const x = lerp(x0, FX + FW / 2 + 60 + r() * 120, ease(ph)), y = lerp(y0, 420 + r() * 200, ease(ph)); ctx.globalAlpha = s.motes * Math.sin(ph * Math.PI); bloom(ctx, x, y, 26, HEAT, 0.9); ctx.fillStyle = '#FFD2A0'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    } else {
      ctx.fillStyle = '#8A96A8'; rr(ctx, FX - FW / 2 + 26, 470, 14, 120, 7); ctx.fill(); rr(ctx, FX - FW / 2 + 26, 700, 14, 160, 7); ctx.fill();
    }
    ctx.restore();
    const f = figure(ctx, s.fx || 290, FLOOR + 20, { s: 0.95, body: C.teal, rim: C.cyan, rimSide: 1, t, look: s.look ?? 0.7, mood: s.mood, armL: [110, 95], armR: s.reach ? [-15, -5] : [70, 85] });
    if (s.reach && s.warmHand > 0) bloom(ctx, f.hand[0], f.hand[1], 120, HEAT, 0.6 * s.warmHand);
    ctx.restore();
  }

  // ---------- diagram: the loop ----------
  const BOX = [220, 400, 520, 620];   // x, y, w, h of the fridge cabinet
  const PTS = (() => {
    const p = [[250, 470]];
    for (let k = 0; k <= 8; k++) p.push([290 + k * 50, 470 + (k % 2 ? 34 : -6)]);   // evaporator zigzag inside (top)
    p.push([700, 470], [700, 1000], [660, 1075]);                                    // down the inner wall to the compressor
    p.push([800, 1075]);                                                              // out of the compressor
    for (let k = 0; k < 7; k++) p.push([k % 2 ? 800 : 900, 1000 - k * 85]);          // condenser serpentine up the back
    p.push([860, 360], [250, 360], [250, 470]);                                       // along the top, back to the valve
    return p;
  })();
  const SEGL = []; let TOT = 0; for (let i = 1; i < PTS.length; i++) { const d = Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]); SEGL.push(d); TOT += d; }
  const uAt = idx => { let s = 0; for (let i = 0; i < idx; i++) s += SEGL[i]; return s / TOT; };
  const U_EVAP0 = uAt(1), U_EVAP1 = uAt(10), U_COMP = uAt(12), U_COND0 = uAt(13), U_COND1 = uAt(19);
  function posAt(u) {
    u = ((u % 1) + 1) % 1; let d = u * TOT;
    for (let i = 0; i < SEGL.length; i++) { if (d <= SEGL[i]) { const k = d / SEGL[i]; return [lerp(PTS[i][0], PTS[i + 1][0], k), lerp(PTS[i][1], PTS[i + 1][1], k)]; } d -= SEGL[i]; }
    return PTS[PTS.length - 1];
  }
  function moteCol(u, hotA) {
    if (u >= U_EVAP0 && u < U_COMP) return C.cyan;
    if (u >= U_COMP && u < U_COND0) return mix(C.cyan, C.coral, hotA);
    if (u >= U_COND0 && u < U_COND1) return mix(mix(C.cyan, C.coral, hotA), C.teal, seg(u, U_COND0, U_COND1));
    return C.teal;
  }
  function diagram(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#08101E'); g.addColorStop(1, '#13223A'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // faint blueprint grid
    ctx.strokeStyle = 'rgba(79,216,240,0.06)'; ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 60) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2300); ctx.stroke(); } for (let y = -400; y < 2300; y += 60) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); }
    // cabinet (inside = cold)
    const [bx, by, bw, bh] = BOX;
    bloom(ctx, bx + bw / 2, by + bh / 2, 420, COLD, 0.18 + 0.25 * s.inGlow);
    rr(ctx, bx, by, bw, bh, 28); ctx.fillStyle = 'rgba(160,220,245,0.08)'; ctx.fill(); ctx.strokeStyle = hexA('#C9D2DE', 0.7); ctx.lineWidth = 6; ctx.stroke();
    txt(ctx, 'INSIDE', bx + 90, by + bh - 40, 30, hexA('#C9D2DE', 0.6));
    txt(ctx, 'ROOM', 870, 1150, 30, hexA('#C9D2DE', 0.6));
    // shelves & food
    ctx.fillStyle = hexA('#C9D2DE', 0.25); ctx.fillRect(bx + 20, 760, bw - 40, 6); ctx.fillRect(bx + 20, 930, bw - 40, 6);
    food(ctx, 320, 740, 0, s.foodWarm); food(ctx, 470, 735, 1, s.foodWarm); food(ctx, 400, 910, 2, s.foodWarm); food(ctx, 590, 912, 1, s.foodWarm);
    // warmth drifting from food up to the cold coil
    if (s.drift > 0) { const r = mulberry(21); for (let k = 0; k < 16; k++) { const ph = (t * 0.45 + r()) % 1, x0 = 300 + r() * 320, y0 = 900 - r() * 180, x = x0 + Math.sin(ph * 6 + k) * 14, y = lerp(y0, 490, ease(ph));
      ctx.globalAlpha = s.drift * Math.sin(ph * Math.PI); bloom(ctx, x, y, 24, HEAT, 0.9); ctx.fillStyle = '#FFD2A0'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    // compressor box
    ctx.save(); const sh = s.hum ? Math.sin(t * 70) * 2.2 * s.hum : 0; ctx.translate(sh, 0);
    rr(ctx, 600, 1030, 150, 100, 18); ctx.fillStyle = '#33465F'; ctx.fill(); ctx.strokeStyle = s.compGlow > 0 ? hexA(C.coral, s.compGlow) : '#5A6A80'; ctx.lineWidth = 5; ctx.shadowColor = C.coral; ctx.shadowBlur = 20 * s.compGlow; ctx.stroke(); ctx.shadowBlur = 0;
    // piston
    const pz = 0.5 + 0.5 * Math.sin(t * 9) * s.squeeze; ctx.fillStyle = '#8A96A8'; ctx.fillRect(620, 1045 + 30 * pz, 110, 10);
    ctx.restore();
    // condenser coils glow
    if (s.coilGlow > 0) { bloom(ctx, 850, 700, 380, HEAT, 0.45 * s.coilGlow);
      ctx.save(); ctx.strokeStyle = hexA(HEAT, 0.6 * s.coilGlow); ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (let k = 0; k < 4; k++) { const ph = (t * 0.7 + k / 4) % 1, x = 930 + k * 6, y0 = lerp(980, 480, k / 4); ctx.globalAlpha = Math.sin(ph * Math.PI) * s.coilGlow;
        ctx.beginPath(); for (let j = 0; j < 10; j++) { const xx = x + ph * 60 + j * 10; ctx.lineTo(xx, y0 + Math.sin(j * 0.9 + t * 4) * 12 - ph * 40); } ctx.stroke(); } ctx.restore(); }
    // the pipe
    const drawPipe = (col, w, a, upTo) => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
      let d = upTo * TOT; ctx.moveTo(PTS[0][0], PTS[0][1]); for (let i = 1; i < PTS.length; i++) { if (d >= SEGL[i - 1]) { ctx.lineTo(PTS[i][0], PTS[i][1]); d -= SEGL[i - 1]; } else { const k = d / SEGL[i - 1]; ctx.lineTo(lerp(PTS[i - 1][0], PTS[i][0], k), lerp(PTS[i - 1][1], PTS[i][1], k)); break; } } ctx.stroke(); ctx.restore(); };
    drawPipe('#2A3A50', 26, 1, s.pipe); drawPipe('#3E5270', 14, 1, s.pipe);
    // zone highlights
    if (s.evapHi > 0) { ctx.save(); ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.globalAlpha = s.evapHi; ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 1; i <= 10; i++) ctx.lineTo(PTS[i][0], PTS[i][1]); ctx.stroke(); ctx.restore(); }
    if (s.condHi > 0) { ctx.save(); ctx.shadowColor = HEAT; ctx.shadowBlur = 30; ctx.globalAlpha = s.condHi; ctx.strokeStyle = HEAT; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 13; i <= 19; i++) ctx.lineTo(PTS[i][0], PTS[i][1]); ctx.stroke(); ctx.restore(); }
    // valve
    ctx.save(); ctx.fillStyle = s.valveHi > 0 ? mix('#5A6A80', C.cyan, s.valveHi) : '#5A6A80'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24 * (s.valveHi || 0); ctx.beginPath(); ctx.moveTo(232, 400); ctx.lineTo(268, 400); ctx.lineTo(250, 430); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(232, 460); ctx.lineTo(268, 460); ctx.lineTo(250, 430); ctx.closePath(); ctx.fill(); ctx.restore();
    // coolant motes
    if (s.motes > 0) {
      const N = 46;
      for (let k = 0; k < N; k++) {
        let u = (k / N + t * 0.035) % 1;
        // bunch up through the compressor when squeezing
        if (u > U_COMP - 0.03 && u < U_COND0 + 0.02) u = lerp(u, (U_COMP + U_COND0) / 2, 0.35 * s.squeeze);
        const [x, y] = posAt(u), col = moteCol(u, s.hot);
        ctx.globalAlpha = s.motes; bloom(ctx, x, y, 30, col, 0.6); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
        // bubbles while boiling in the cold coil
        if (s.boil > 0 && u >= U_EVAP0 && u < U_EVAP1) { const ph = (t * 1.6 + k * 0.37) % 1; ctx.globalAlpha = s.boil * (1 - ph); ctx.strokeStyle = '#E6F8FF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + Math.sin(k) * 10, y - 14 - ph * 40, 5 + ph * 5, 0, 7); ctx.stroke(); }
      }
      ctx.globalAlpha = 1;
    }
    // loop arrow
    if (s.loopArrow > 0) { ctx.save(); ctx.globalAlpha = s.loopArrow; ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20;
      const a0 = t * 2; ctx.beginPath(); ctx.arc(480, 640, 70, a0, a0 + 4.6); ctx.stroke(); const ex = 480 + Math.cos(a0 + 4.6) * 70, ey = 640 + Math.sin(a0 + 4.6) * 70, an = a0 + 4.6 + Math.PI / 2;
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * 22, ey + Math.sin(an) * 22); ctx.lineTo(ex + Math.cos(an + 2.3) * 20, ey + Math.sin(an + 2.3) * 20); ctx.lineTo(ex + Math.cos(an - 2.3) * 20, ey + Math.sin(an - 2.3) * 20); ctx.fill(); ctx.restore(); }
    // sponge
    if (s.sponge > 0) { ctx.save(); ctx.globalAlpha = s.sponge; const sx = 480, sy = 640, sq = s.wring;
      ctx.translate(sx, sy); ctx.scale(1 + 0.15 * sq, 1 - 0.35 * sq);
      rr(ctx, -110, -70, 220, 140, 26); ctx.fillStyle = mix('#E8C64A', C.coral, sq * 0.4); ctx.shadowColor = sq > 0.2 ? HEAT : C.cyan; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(120,80,20,0.45)'; const r = mulberry(4); for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(-90 + r() * 180, -50 + r() * 100, 6 + r() * 8, 0, 7); ctx.fill(); }
      ctx.restore();
      if (sq > 0.1) { const r = mulberry(9); for (let k = 0; k < 10; k++) { const ph = (t * 0.9 + r()) % 1, a = -0.6 + r() * 1.2, d = 60 + ph * 260; ctx.globalAlpha = s.sponge * sq * (1 - ph); bloom(ctx, sx + Math.cos(a) * (120 + d), sy + Math.sin(a) * d * 0.5, 30, HEAT, 0.9); } ctx.globalAlpha = 1; }
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aD = seg(t, L(2) - 0.4, L(2) + 0.1), aK = seg(t, L(10) - 0.4, L(10) + 0.1);
    if (aD < 1) kitchen(ctx, t, { z: lerp(1.0, 1.08, seg(t, 0, L(2))), door: seg(t, 0.4, 1.4), foodWarm: 1 - seg(t, E('taken') - 0.5, E('taken') + 1), motes: seg(t, E('moves') - 0.3, E('moves') + 0.4),
      backHeat: seg(t, E('dumps') - 0.2, E('kitchen')), look: 0.6, mood: t > E('dumps') ? 'o' : 'flat' });
    layerN(ctx, aD * (1 - aK), c => {
      // camera path
      let z = 1.0, cx = 560, cy = 760;
      const k4 = ease(seg(t, L(4) - 0.3, L(4) + 0.5)) * (1 - ease(seg(t, L(5) - 0.2, L(5) + 0.6)));
      const k6 = ease(seg(t, L(6) - 0.3, L(6) + 0.5)) * (1 - ease(seg(t, L(8) - 0.3, L(8) + 0.4)));
      const k8 = ease(seg(t, L(8) - 0.3, L(8) + 0.5)) * (1 - ease(seg(t, L(9) - 0.2, L(9) + 0.6)));
      z = 1.0 + 0.45 * k4 + 0.15 * k6 + 0.3 * k8 + 0.05 * seg(t, L(5), L(6)) * (1 - k6);
      cx = lerp(lerp(lerp(560, 470, k4), 640, k6), 800, k8); cy = lerp(lerp(lerp(760, 520, k4), 930, k6), 660, k8);
      diagram(c, t, { z, cx, cy, pipe: seg(t, E('fluid') - 0.3, E('loop') + 0.4), motes: seg(t, E('loop') - 0.2, E('loop') + 0.4),
        inGlow: seg(t, E('soaks') - 0.2, E('soaks') + 0.3) * (1 - seg(t, E('wrings') - 0.2, E('wrings'))), sponge: seg(t, E('sponge') - 0.3, E('sponge') + 0.2) * (1 - seg(t, L(4) - 0.4, L(4))), wring: seg(t, E('wrings') - 0.1, E('wrings') + 0.4),
        evapHi: seg(t, E('walls') - 0.3, E('walls')) * (1 - seg(t, L(5) + 0.5, L(5) + 1)), valveHi: seg(t, E('spread') - 0.2, E('spread') + 0.2) * (1 - seg(t, E('boil'), E('boil') + 0.4)) + seg(t, E('liquid'), E('liquid') + 0.3) * (1 - seg(t, L(10) - 0.6, L(10))),
        boil: seg(t, E('boil') - 0.2, E('boil') + 0.3) * (1 - seg(t, L(6), L(6) + 0.5)), foodWarm: 1 - seg(t, E('warmth'), E('food') + 0.8), drift: seg(t, L(5) - 0.2, L(5) + 0.3) * (1 - seg(t, L(6) - 0.3, L(6))),
        hum: seg(t, E('motor') - 0.2, E('motor')) * (1 - seg(t, L(8), L(8) + 0.5)), squeeze: seg(t, E('squeezes') - 0.2, E('squeezes') + 0.3) * (1 - seg(t, L(8), L(8) + 0.5)), compGlow: seg(t, E('compressor') - 0.2, E('compressor') + 0.2) * (1 - seg(t, L(9), L(9) + 0.5)),
        hot: seg(t, E('hot') - 0.4, E('hot') + 0.2), condHi: seg(t, E('coils') - 0.3, E('coils')) * (1 - seg(t, L(9) + 0.5, L(9) + 1)), coilGlow: seg(t, E('spills') - 0.3, E('spills') + 0.4),
        loopArrow: seg(t, E('again') - 0.3, E('again') + 0.2) }); }, 0);
    layerN(ctx, aK, c => kitchen(c, t, { z: lerp(1.08, 1.0, ease(seg(t, L(10), L(11)))) + 0.06 * seg(t, L(12), TL.duration), fx: 290 + 40 * ease(seg(t, L(10), E('sides'))) * (1 - seg(t, E('door') - 0.3, E('door'))),
      reach: t < E('door') - 0.2, warmHand: seg(t, E('warm') - 0.4, E('warm')), door: seg(t, E('door') - 0.1, E('door') + 0.6), spill: 1 - 0.5 * seg(t, L(12), E('warmer')), foodWarm: 0, motes: 0,
      backHeat: 0.35 + 0.65 * seg(t, E('door'), E('warmer') + 0.3), shake: seg(t, E('harder') - 0.3, E('harder')), thermo: seg(t, L(11) - 0.2, L(11) + 0.3), temp: seg(t, E('harder') - 0.5, E('warmer') + 0.8),
      look: t > L(12) ? -0.5 : 0.6, mood: t > E('warmer') ? 'worry' : t > E('door') ? 'smile' : t > E('warm') ? 'o' : 'flat' }), 1);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'NOT MAKING COLD', C.cyan, on('make') * till('moves'), 46);
    badge(ctx, 540, 1460, 'MOVING HEAT', C.amber, off(1, on('moves')), 48);
    badge(ctx, 540, 1460, 'COLD = LESS HEAT', C.cyan, off(2, on('taken', 0.3)), 48);
    badge(ctx, 540, 1460, 'HEAT PUMP', C.amber, on('pump') * till('loop'), 48);
    badge(ctx, 540, 1460, 'A LOOP OF PIPES', C.cyan, off(3, on('loop')), 46);
    badge(ctx, 540, 1460, 'SOAKS UP INSIDE', C.cyan, on('soaks') * till('wrings'), 46);
    badge(ctx, 540, 1460, 'WRINGS OUT OUTSIDE', C.amber, off(4, on('wrings')), 44);
    badge(ctx, 540, 1460, 'SPREADS OUT', C.cyan, on('spread') * till('boil'), 46);
    badge(ctx, 540, 1460, 'BOILS, FREEZING COLD', C.cyan, off(5, on('boil')), 44);
    badge(ctx, 540, 1460, 'HEAT OUT OF THE FOOD', C.amber, off(6, on('warmth')), 44);
    badge(ctx, 540, 1460, 'COMPRESSOR', C.coral, on('compressor') * till('squeezes'), 48);
    badge(ctx, 540, 1460, 'SQUEEZE', C.coral, off(7, on('squeezes')), 48);
    badge(ctx, 540, 1460, 'HOTTER THAN THE KITCHEN', C.coral, off(8, on('hotter')), 40);
    badge(ctx, 540, 430, 'COILS', C.amber, on('coils') * till('spills'), 48);
    badge(ctx, 540, 430, 'HEAT INTO THE ROOM', C.amber, off(9, on('spills')), 44);
    badge(ctx, 540, 1460, 'BACK TO LIQUID', C.cyan, on('liquid') * till('again'), 46);
    badge(ctx, 540, 1460, 'AGAIN AND AGAIN', C.cyan, off(10, on('again')), 46);
    badge(ctx, 540, 1460, 'WARM', C.amber, off(11, on('warm', 0.25)), 50);
    badge(ctx, 540, 1460, "WON'T COOL THE ROOM", C.cyan, off(12, on('cool2')), 44);
    badge(ctx, 540, 1460, 'MOTOR WORKS HARDER', C.coral, on('harder') * till('warmer'), 44);
    badge(ctx, 540, 1460, 'ROOM GETS WARMER', C.coral, on('warmer'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
