// Scene module: "How a farm boy found Pluto" — sets: Kansas farm at night → observatory dome → blink machine viewer → Pluto in deep space → a cosy English room.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A new world', 'Mailed to Arizona', 'Planet hunter', 'Same sky, twice', 'The blink machine', 'Stars stay put', 'Dots... for months', 'One dot hopped', 'Pluto', 'Who named it?'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const win = (t, a, b) => (a <= 0 ? 1 : seg(t, a - 0.45, a + 0.05)) * (b >= TL.duration ? 1 : 1 - seg(t, b - 0.45, b + 0.05));
  const SKY = (() => { const r = mulberry(5); return Array.from({ length: 160 }, () => [r() * 1080, 200 + r() * 900, 0.8 + r() * 2, r() * 6]); })();
  function stars(ctx, t, a = 1) {
    for (const [x, y, r, p] of SKY) { ctx.globalAlpha = a * (0.4 + 0.5 * Math.abs(Math.sin(t * 0.9 + p))); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function night(ctx, top = '#070E1C', bot = '#16263B') {
    const g = ctx.createLinearGradient(0, -300, 0, 1200); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, H + 1400);
  }

  // ---------- A: farm at night ----------
  function farm(ctx, t) {
    const z = lerp(1, 1.08, ease(seg(t, 0, L(2)))), px = Math.sin(t * 0.3) * 10;
    ctx.save(); camera(ctx, z, 540, 900, px, 0);
    night(ctx); stars(ctx, t);
    bloom(ctx, 840, 430, 160, '#CFE0F5', 0.3); ctx.fillStyle = '#E3EAF3'; ctx.beginPath(); ctx.arc(840, 430, 34, 0, 7); ctx.fill();
    // distant mesa with observatory dome (Arizona)
    const az = seg(t, E('obs') - 0.6, E('obs'));
    ctx.fillStyle = '#0E1828'; ctx.beginPath(); ctx.moveTo(720, 1150); ctx.lineTo(780, 1040); ctx.lineTo(1000, 1040); ctx.lineTo(1080, 1150); ctx.fill();
    ctx.fillStyle = '#2A3A50'; ctx.beginPath(); ctx.arc(890, 1040, 34, Math.PI, 0); ctx.fill();
    bloom(ctx, 890, 1030, 150, C.amber, 0.15 + 0.4 * az);
    // fields
    ctx.fillStyle = '#121C2A'; ctx.fillRect(-700, 1100, W + 1400, 900);
    ctx.strokeStyle = '#2B3A30'; ctx.lineWidth = 4;
    for (let x = -100; x < 1180; x += 22) { const sw = Math.sin(t * 1.4 + x * 0.05) * 6; ctx.beginPath(); ctx.moveTo(x, 1160); ctx.lineTo(x + sw, 1112); ctx.stroke(); }
    // farmhouse
    ctx.fillStyle = '#0B1320'; ctx.fillRect(40, 940, 240, 180); ctx.beginPath(); ctx.moveTo(20, 940); ctx.lineTo(160, 840); ctx.lineTo(300, 940); ctx.fill();
    ctx.fillStyle = C.amber; ctx.fillRect(90, 990, 50, 60); bloom(ctx, 115, 1020, 200, C.amber, 0.35);
    // homemade telescope
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(610, 1150); ctx.lineTo(640, 1010); ctx.lineTo(670, 1150); ctx.moveTo(640, 1010); ctx.lineTo(640, 1150); ctx.stroke();
    ctx.save(); ctx.translate(640, 1000); ctx.rotate(-0.75); rr(ctx, -70, -22, 230, 44, 12); ctx.fillStyle = '#5A6B84'; ctx.fill(); ctx.fillStyle = '#2A3A50'; ctx.fillRect(150, -26, 14, 52); ctx.restore();
    figure(ctx, 500, 1150, { body: C.mustard, rim: C.amber, rimSide: -1, t, look: 0.8, headTilt: 6, mood: t > E('world') ? 'smile' : 'flat', armL: [100, 95], armR: [-20, -10] });
    ctx.restore();
  }
  function plateCard(c, x, y, w, h, shift, a, tag) {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.translate(x, y);
    rr(c, -w / 2, -h / 2, w, h, 14); c.fillStyle = '#0C1424'; c.fill(); c.strokeStyle = hexA('#CFE0F5', 0.8); c.lineWidth = 5; c.stroke();
    const r = mulberry(77);
    c.fillStyle = C.white; for (let k = 0; k < 40; k++) { c.beginPath(); c.arc((r() - 0.5) * (w - 30), (r() - 0.5) * (h - 30), 1.5 + r() * 2.5, 0, 7); c.fill(); }
    c.fillStyle = C.amber; c.beginPath(); c.arc(w * 0.12 + shift, h * 0.15, 5, 0, 7); c.fill();
    if (tag) { c.font = `700 30px ${FONT}`; c.fillStyle = hexA(C.white, 0.85); c.textAlign = 'center'; c.fillText(tag, 0, h / 2 + 46); }
    c.restore();
  }
  function letter(c, x, y, s, a) {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.rotate(-0.06);
    rr(c, -110, -140, 220, 280, 10); c.fillStyle = '#E9DFC6'; c.fill();
    c.strokeStyle = '#6B5A40'; c.lineWidth = 4; c.beginPath(); c.arc(0, -30, 62, 0, 7); c.stroke();
    for (const dy of [-60, -35, -10, 10]) { c.beginPath(); c.moveTo(-58, -30 + dy * 0.5 + 10); c.quadraticCurveTo(0, -30 + dy * 0.5 + 18, 58, -30 + dy * 0.5 + 10); c.stroke(); }
    c.beginPath(); c.ellipse(-110 + 220 * 0.5, -30, 100, 22, -0.2, 0, 7); c.stroke();
    for (let k = 0; k < 3; k++) { c.fillStyle = '#9A8A6C'; c.fillRect(-80, 70 + k * 18, 160 - k * 30, 6); }
    c.restore();
  }

  // ---------- B: observatory dome ----------
  function dome(ctx, t) {
    const z = lerp(1.02, 1.1, seg(t, L(2), L(4))), px = Math.sin(t * 0.3) * 8;
    ctx.save(); camera(ctx, z, 540, 900, px, 0);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    // dome with open slit
    ctx.fillStyle = '#16263B'; ctx.beginPath(); ctx.arc(540, 1150, 720, Math.PI, 0); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(430, 1150); ctx.lineTo(430, 450); ctx.quadraticCurveTo(540, 410, 650, 450); ctx.lineTo(650, 1150); ctx.clip();
    night(ctx, '#050A16', '#0F1B2D'); stars(ctx, t, 1); ctx.restore();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(430, 1150); ctx.lineTo(430, 450); ctx.moveTo(650, 1150); ctx.lineTo(650, 450); ctx.stroke();
    for (let k = 0; k < 6; k++) { ctx.strokeStyle = hexA('#2A3A50', 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(540, 1150, 260 + k * 80, Math.PI, Math.PI * 1.33); ctx.stroke(); ctx.beginPath(); ctx.arc(540, 1150, 260 + k * 80, Math.PI * 1.67, 0); ctx.stroke(); }
    // telescope
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(500, 960, 80, 190);
    ctx.save(); ctx.translate(540, 950); ctx.rotate(-1.25); rr(ctx, -120, -55, 520, 110, 20); ctx.fillStyle = '#4A5B74'; ctx.fill();
    ctx.fillStyle = hexA(C.cyan, 0.5); ctx.fillRect(380, -55, 14, 110); ctx.restore();
    bloom(ctx, 540, 950, 300, C.amber, 0.25);
    // floor
    ctx.fillStyle = '#0D1522'; ctx.fillRect(-700, 1150, W + 1400, 900); ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(-700, 1150, W + 1400, 3);
    figure(ctx, 790, 1150, { body: C.mustard, rim: C.amber, rimSide: -1, t, look: -0.5, headTilt: -6, mood: 'flat', armL: [110, 95], armR: [60, 80] });
    ctx.restore();
    // plates
    const pa = out(seg(t, E('photo') - 0.2, E('photo') + 0.4)), pb = out(seg(t, E('days') - 0.2, E('days') + 0.4));
    plateCard(ctx, 270, 520, 260, 260, 0, pa, 'PLATE A');
    plateCard(ctx, 810, 520, 260, 260, 22, pb, 'PLATE B');
  }

  // ---------- C: blink machine viewer ----------
  const FIELD = (() => { const r = mulberry(1930), o = []; while (o.length < 420) { const x = (r() - 0.5) * 760, y = (r() - 0.5) * 760; if (x * x + y * y < 380 * 380) o.push([x, y, 0.8 + r() * r() * 3.2]); } return o; })();
  const VC = [540, 650], VR = 330, PL = [96, 120];
  function viewer(ctx, t) {
    ctx.fillStyle = '#0A1220'; ctx.fillRect(0, 0, W, H);
    bloom(ctx, 540, 650, 700, C.amber, 0.12);
    // machine body
    rr(ctx, 120, 250, 840, 860, 60); ctx.fillStyle = '#1B2A40'; ctx.fill(); ctx.strokeStyle = '#33465F'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(VC[0], VC[1], VR + 26, 0, 7); ctx.fillStyle = '#0B1220'; ctx.fill(); ctx.strokeStyle = hexA(C.amber, 0.6); ctx.lineWidth = 6; ctx.stroke();
    const blinking = t > E('flick') - 0.2;
    const plate = blinking ? Math.floor(t * 2.6) % 2 : 0;
    // zoom onto the faint dot
    const zz = 1 + 1.6 * ease(seg(t, E('feb') - 0.2, E('hopped') - 0.1));
    ctx.save(); ctx.beginPath(); ctx.arc(VC[0], VC[1], VR, 0, 7); ctx.clip();
    ctx.fillStyle = '#E9E4D8'; ctx.fillRect(VC[0] - VR, VC[1] - VR, 2 * VR, 2 * VR);   // photographic plate: negative (dark dots on light)
    ctx.translate(VC[0], VC[1]); ctx.scale(zz, zz); ctx.translate(-PL[0] * (zz - 1) / zz, -PL[1] * (zz - 1) / zz);
    ctx.fillStyle = '#141820';
    for (const [x, y, r] of FIELD) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    // the moving dot: two positions on the two plates
    const px = PL[0] + (plate ? 14 : -14), py = PL[1] + (plate ? -4 : 4);
    ctx.beginPath(); ctx.arc(px, py, 2.2, 0, 7); ctx.fill();
    // demo jumper (L5)
    const dj = seg(t, E('moving') - 0.2, E('moving') + 0.2) * (1 - seg(t, L(6) - 0.3, L(6)));
    if (dj > 0) {
      const jx = -150 + (plate ? 50 : 0), jy = -90;
      ctx.globalAlpha = dj; ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(jx, jy, 9, 0, 7); ctx.fill();
      ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(-125, jy, 50, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    // stars-stay-put rings (L5)
    const sp = seg(t, E('stars') - 0.2, E('stars') + 0.3) * (1 - seg(t, E('moving') - 0.3, E('moving')));
    if (sp > 0) { ctx.strokeStyle = hexA(C.teal, sp); ctx.lineWidth = 3; for (const k of [3, 40, 77, 150, 222]) { const [x, y] = FIELD[k]; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.stroke(); } }
    // highlight of the hop
    const hl = seg(t, E('hopped') - 0.2, E('hopped') + 0.2);
    if (hl > 0) { ctx.strokeStyle = hexA(C.amber, hl); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(PL[0], PL[1], 26, 0, 7); ctx.stroke(); }
    ctx.restore();
    // scanning square (months of searching)
    const sc = seg(t, E('hundreds') - 0.2, E('feb') - 0.2);
    if (sc > 0 && sc < 1) {
      const k = sc * 9, row = Math.floor(k / 3), col = row % 2 ? 2 - Math.floor(k % 3) : Math.floor(k % 3);
      const tx = VC[0] - 220 + col * 220, ty = VC[1] - 220 + row * 220;
      const fx = lerp(tx, VC[0] + PL[0], seg(sc, 0.85, 1)), fy = lerp(ty, VC[1] + PL[1], seg(sc, 0.85, 1));
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.strokeRect(fx - 80, fy - 80, 160, 160); ctx.shadowBlur = 0;
    }
    // lamps A / B
    for (const [k, x] of [[0, 440], [1, 640]]) {
      const on = blinking && plate === k;
      ctx.beginPath(); ctx.arc(x, 1040, 18, 0, 7); ctx.fillStyle = on ? C.amber : '#3A3020'; ctx.fill();
      if (on) bloom(ctx, x, 1040, 70, C.amber, 0.5);
      ctx.font = `700 30px ${FONT}`; ctx.fillStyle = hexA(C.white, 0.8); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(k ? 'B' : 'A', x + 46, 1042);
    }
  }

  // ---------- D: Pluto in deep space ----------
  function deep(ctx, t) {
    const z = lerp(1, 1.1, seg(t, L(8) - 0.5, L(9))), px = -lerp(0, 30, seg(t, L(8), L(9)));
    ctx.save(); camera(ctx, z, 540, 760, px, 0);
    ctx.fillStyle = '#040810'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, t, 0.7);
    bloom(ctx, 90, 380, 120, '#FFE2A8', 0.7); ctx.fillStyle = '#FFF4D8'; ctx.beginPath(); ctx.arc(90, 380, 9, 0, 7); ctx.fill();
    const cx = 620, cy = 700, R = 200;
    const g = ctx.createRadialGradient(cx - 100, cy - 110, 20, cx, cy, R); g.addColorStop(0, '#E7D2B4'); g.addColorStop(0.6, '#A98B6E'); g.addColorStop(1, '#4A3A30');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.fillStyle = hexA('#F4EDE2', 0.7); ctx.beginPath(); ctx.ellipse(cx + 40, cy + 50, 70, 90, -0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx + 120, cy + 40, 60, 70, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = hexA('#5A3A2A', 0.5); ctx.beginPath(); ctx.ellipse(cx - 120, cy + 110, 90, 50, 0.4, 0, 7); ctx.fill();
    const sh = ctx.createLinearGradient(cx - R, cy, cx + R, cy); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(2,4,10,0.75)'); ctx.fillStyle = sh; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(cx + 8, cy + 4, R, 0, 7); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
    // distance line
    const d = out(seg(t, E('billions') - 0.3, E('billions') + 0.6));
    if (d > 0) { ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 4; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(110, 400); ctx.lineTo(lerp(110, cx - R * 0.7, d), lerp(400, cy - R * 0.7, d)); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
  }

  // ---------- E: cosy room in England ----------
  function room(ctx, t) {
    const z = lerp(1, 1.06, seg(t, L(9), TL.duration));
    ctx.save(); camera(ctx, z, 540, 900, Math.sin(t * 0.3) * 6, 0);
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#0E1828'); g.addColorStop(1, '#1E2C42'); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, 1850);
    // rainy window
    rr(ctx, 560, 380, 360, 440, 12); ctx.fillStyle = '#0A1628'; ctx.fill();
    ctx.save(); rr(ctx, 560, 380, 360, 440, 12); ctx.clip(); const r = mulberry(8);
    ctx.strokeStyle = hexA('#9FB8D8', 0.35); ctx.lineWidth = 2; for (let k = 0; k < 40; k++) { const x = 560 + r() * 360, y = (380 + ((r() * 440 + t * 300) % 440)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 24); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#3A2A20'; ctx.lineWidth = 14; ctx.strokeRect(560, 380, 360, 440); ctx.beginPath(); ctx.moveTo(740, 380); ctx.lineTo(740, 820); ctx.moveTo(560, 600); ctx.lineTo(920, 600); ctx.stroke();
    // lamp + table
    ctx.fillStyle = '#3A2A20'; ctx.fillRect(140, 960, 300, 20); ctx.fillRect(160, 980, 16, 170); ctx.fillRect(404, 980, 16, 170);
    ctx.fillStyle = '#4A3A2A'; ctx.fillRect(196, 880, 10, 80); ctx.fillStyle = '#B2783A'; ctx.beginPath(); ctx.moveTo(160, 880); ctx.lineTo(240, 880); ctx.lineTo(220, 830); ctx.lineTo(180, 830); ctx.fill();
    bloom(ctx, 200, 900, 380, C.amber, 0.5);
    rr(ctx, 260, 935, 120, 26, 4); ctx.fillStyle = '#D9CDB0'; ctx.fill();   // newspaper on the table
    ctx.fillStyle = '#1A1410'; ctx.fillRect(-700, 1150, W + 1400, 900); ctx.fillStyle = hexA(C.amber, 0.3); ctx.fillRect(-700, 1150, W + 1400, 3);
    figure(ctx, 560, 1150, { body: C.violet, rim: C.amber, rimSide: -1, s: 0.72, t, look: -0.4, mood: t > E('suggested') - 0.2 ? 'smile' : 'o', armL: [110, 95], armR: t > E('suggested') - 0.2 ? [-60, -80] : [70, 85] });
    figure(ctx, 330, 1150, { pose: 'sit', face: 1, body: C.coral, rim: C.amber, rimSide: -1, s: 0.95, t, look: 0.6, headTilt: 6, mood: t > E('suggested') ? 'smile' : 'flat', armL: [40, -20], armR: [40, -30] });
    ctx.restore();
  }

  function draw(ctx, t) {
    layer(ctx, win(t, 0, L(2)), c => {
      farm(c, t);
      // two plates flipping (line 0), drawings mailed (line 1)
      const fl = seg(t, E('flip') - 0.2, E('flip') + 0.3) * (1 - seg(t, L(1) - 0.3, L(1)));
      if (fl > 0) { const p = Math.floor(t * 3) % 2; plateCard(c, 760, 560, 260, 260, p ? 18 : 0, fl, p ? 'PHOTO B' : 'PHOTO A'); }
      const la = seg(t, E('drawings') - 0.3, E('drawings') + 0.2);
      const fly = ease(seg(t, E('obs') - 0.5, E('az') + 0.1));
      if (la > 0) {
        const x = lerp(560, 890, fly), y = lerp(620, 1000, fly) - Math.sin(fly * Math.PI) * 220;
        letter(c, x, y, lerp(0.9, 0.12, fly), la * (1 - seg(fly, 0.9, 1)));
      }
    });
    layer(ctx, win(t, L(2), L(4)), c => dome(c, t));
    layer(ctx, win(t, L(4), L(8)), c => viewer(c, t));
    layer(ctx, win(t, L(8), L(9)), c => deep(c, t));
    layer(ctx, win(t, L(9), TL.duration), c => room(c, t));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (k, s, d = 0.15) => seg(t, E(k) - s, E(k) + d);
    badge(ctx, 300, 430, '1930', C.amber, off(1, on('y1930', 0.2)), 50);
    badge(ctx, 300, 560, 'AGE 24', C.cyan, off(1, on('age', 0.2)), 44);
    badge(ctx, 300, 690, 'A NEW WORLD', C.coral, off(1, on('world', 0.2)), 40);
    badge(ctx, 860, 900, 'ARIZONA', C.amber, off(2, on('az', 0.25)), 40);
    badge(ctx, 540, 380, 'HIRED', C.cyan, off(3, on('hired', 0.2)) * (1 - seg(t, E('nobody') - 0.3, E('nobody') - 0.1)), 46);
    badge(ctx, 540, 380, 'UNSEEN PLANET', C.coral, off(3, on('nobody', 0.2)), 42);
    badge(ctx, 540, 760, 'DAYS APART', C.amber, off(4, on('days', 0.25)), 42);
    badge(ctx, 540, 1120, 'BLINK!', C.amber, off(5, on('blink', 0.2)), 44);
    badge(ctx, 540, 1120, 'STARS STAY PUT', C.teal, off(5, on('put', 0.3)) * (1 - seg(t, E('jumps') - 0.4, E('jumps') - 0.2)), 40);
    badge(ctx, 540, 1120, 'MOVERS JUMP', C.coral, off(6, on('jumps', 0.2)), 40);
    badge(ctx, 540, 1120, 'FOR MONTHS', C.cyan, off(7, on('months', 0.2)), 40);
    badge(ctx, 540, 1120, 'FEB 18TH', C.amber, off(8, on('feb', 0.2)), 44);
    badge(ctx, 820, 470, 'PLUTO', C.cyan, off(9, on('pluto', 0.2)), 52);
    badge(ctx, 600, 985, 'BILLIONS OF MILES', C.amber, off(9, on('billions', 0.2)), 38);
    badge(ctx, 740, 920, 'AGE 11', C.cyan, on('eleven', 0.2), 42);
    badge(ctx, 400, 380, 'ENGLAND', C.amber, on('england', 0.2), 40);
    badge(ctx, 740, 1040, '"PLUTO"', C.coral, on('suggested', 0.2), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
