// Scene module: "How a touchscreen feels your finger" — sets: snowy street at night + the glass grid inside the phone.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Gloves? Ignored.', 'A hidden grid', 'Rows and columns', 'Always scanning', 'Fingers conduct', 'Stealing the field', 'Found you', 'Multi-touch', 'Wool blocks it', 'Cheat gloves', 'It feels you'];
  const SNOW = (() => { const r = mulberry(41); return Array.from({ length: 90 }, () => ({ x: r() * 1400 - 160, y: r() * 1500, s: 2 + r() * 5, v: 40 + r() * 70, p: r() * 6 })); })();
  const BLD = [[-80, 520, 260], [190, 430, 210], [400, 580, 190], [590, 470, 200], [800, 560, 330]];
  const WIN = (() => { const r = mulberry(7), out = []; for (const [x, y, w] of BLD) for (let yy = y + 40; yy < 1100; yy += 70) for (let xx = x + 30; xx < x + w - 40; xx += 56) if (r() < 0.4) out.push({ x: xx, y: yy, c: r() < 0.85 ? C.amber : C.cyan }); return out; })();
  const TEN = (() => { const r = mulberry(23); return Array.from({ length: 10 }, (_, i) => [270 + (i % 5) * 120 + r() * 40, 520 + Math.floor(i / 5) * 330 + r() * 120]); })();
  // grid geometry (screen space, phone at x 170..870, y 360..1170)
  const PX = 170, PY = 360, PW = 700, PH = 810, PC = [PX + PW / 2, PY + PH / 2];
  const NC = 7, NR = 8;
  const gx = i => 245 + i * 92, gy = j => 435 + j * 100;
  const TIP = [gx(3) + 10, gy(3) + 30];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }

  // ---------- set A: snowy street ----------
  function street(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const g = ctx.createLinearGradient(0, 200, 0, 1200); g.addColorStop(0, '#08111F'); g.addColorStop(1, '#1A2A42');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1800);
    // far buildings
    BLD.forEach(([x, y, w], k) => { ctx.fillStyle = k % 2 ? '#1B2A42' : '#16233A'; ctx.fillRect(x, y, w, 900); ctx.fillStyle = hexA(C.cyan, 0.12); ctx.fillRect(x + w - 6, y, 6, 900); });
    for (const w of WIN) { ctx.fillStyle = hexA(w.c, 0.5 + 0.12 * Math.sin(t + w.x)); ctx.fillRect(w.x, w.y, 24, 32); }
    // street lamp
    ctx.fillStyle = '#1F2D44'; ctx.fillRect(842, 520, 16, 700); rr(ctx, 790, 505, 90, 22, 10); ctx.fill();
    const lamp = s.lamp ?? 1;
    bloom(ctx, 835, 540, 520, C.amber, 0.42 * lamp);
    ctx.fillStyle = hexA('#FFE3B0', 0.9 * lamp); rr(ctx, 800, 524, 70, 10, 5); ctx.fill();
    // light cone
    ctx.save(); ctx.globalAlpha = 0.10 * lamp; ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(800, 530); ctx.lineTo(870, 530); ctx.lineTo(1040, 1200); ctx.lineTo(480, 1200); ctx.closePath(); ctx.fill(); ctx.restore();
    // ground with snow
    const gg = ctx.createLinearGradient(0, 1150, 0, 1500); gg.addColorStop(0, '#2E3E58'); gg.addColorStop(1, '#141E30');
    ctx.fillStyle = gg; ctx.fillRect(-600, 1150, W + 1200, 900);
    ctx.fillStyle = hexA(C.white, 0.08); ctx.fillRect(-600, 1150, W + 1200, 5);
    bloom(ctx, 700, 1190, 380, C.amber, 0.12 * lamp);
    let hand = null;
    if (s.figure) hand = s.figure(ctx);
    // snow
    for (const f of SNOW) {
      const y = (f.y + t * f.v) % 1500 + 200, x = f.x + Math.sin(t * 0.7 + f.p) * 24;
      ctx.globalAlpha = 0.55; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, f.s, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    return hand ? [W / 2 + (s.px || 0) + (hand[0] - 540) * s.z, H / 2 + (hand[1] - 900) * s.z] : null;
  }

  // gloved / smart-gloved hand blob drawn over the phone hand
  function mitten(ctx, x, y, kind, s = 1) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = kind === 'bare' ? C.coral : C.mustard;
    ctx.beginPath(); ctx.ellipse(0, 0, 30 * s, 24 * s, -0.3, 0, 7); ctx.fill();
    if (kind !== 'bare') { ctx.strokeStyle = hexA('#8A6420', 0.8); ctx.lineWidth = 3 * s; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(-24 * s, k * 9 * s); ctx.lineTo(24 * s, k * 9 * s - 6 * s); ctx.stroke(); } }
    if (kind === 'smart') { ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(22 * s, -14 * s, 9 * s, 0, 7); ctx.fill(); }
    ctx.restore();
  }

  // ---------- set B: the glass grid ----------
  function strengthAt(x, y, touches) {
    let k = 1;
    for (const tc of touches) { const d2 = (x - tc.x) ** 2 + (y - tc.y) ** 2; k -= tc.str * Math.exp(-d2 / (2 * 85 * 85)); }
    return clamp(k);
  }
  function finger(ctx, tip, kind, lift, t) {
    // capsule entering from lower right; lift raises it off the glass (shadow shows the gap)
    const ang = -2.25, len = 900, wdt = 140;
    const [x, y] = [tip[0] - lift * 30, tip[1] - lift * 60];
    // shadow on glass
    ctx.save(); ctx.globalAlpha = 0.35 * (1 - lift * 0.6); ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(tip[0] + 20, tip[1] + 18, 60 + lift * 30, 44 + lift * 20, -0.6, 0, 7); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI);
    // body of finger along +x
    const col = kind === 'bare' ? C.coral : C.mustard;
    rr(ctx, -wdt / 2, -wdt / 2, len, wdt, wdt / 2); ctx.fillStyle = col; ctx.fill();
    ctx.save(); rr(ctx, -wdt / 2, -wdt / 2, len, wdt, wdt / 2); ctx.clip();
    if (kind !== 'bare') {
      ctx.strokeStyle = hexA('#8A6420', 0.75); ctx.lineWidth = 5;
      for (let k = 0; k < 22; k++) { const xx = -40 + k * 40; ctx.beginPath(); ctx.moveTo(xx, -wdt / 2); ctx.lineTo(xx + 20, 0); ctx.lineTo(xx, wdt / 2); ctx.stroke(); }
    } else {
      ctx.strokeStyle = hexA('#7A2A16', 0.5); ctx.lineWidth = 4;
      for (const xx of [150, 300]) { ctx.beginPath(); ctx.moveTo(xx, -30); ctx.quadraticCurveTo(xx + 12, 0, xx, 30); ctx.stroke(); }
      // nail
      rr(ctx, 6, -34, 70, 68, 26); ctx.fillStyle = hexA('#F6B39A', 0.55); ctx.fill();
    }
    if (kind === 'smart') {
      ctx.fillStyle = hexA(C.cyan, 0.9); ctx.fillRect(-wdt / 2, -wdt / 2, 70, wdt);
      ctx.strokeStyle = C.white; ctx.lineWidth = 3; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-50 + k * 14, -wdt / 2); ctx.lineTo(-50 + k * 14 + 8, wdt / 2); ctx.stroke(); }
    }
    // rim light
    rr(ctx, -wdt / 2 + 6, -wdt / 2 - 6, len, wdt, wdt / 2); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.stroke();
    ctx.restore();
    ctx.restore();
    if (kind === 'smart') bloom(ctx, x, y, 120, C.cyan, 0.35);
  }
  function glass(ctx, t, o) {
    // phone body
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 60;
    rr(ctx, PX - 26, PY - 26, PW + 52, PH + 52, 70); ctx.fillStyle = '#1A2436'; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.stroke();
    rr(ctx, PX, PY, PW, PH, 48); ctx.fillStyle = '#0A1322'; ctx.fill();
    ctx.save(); rr(ctx, PX, PY, PW, PH, 48); ctx.clip();
    // glass sheen
    const sh = ctx.createLinearGradient(PX, PY, PX + PW, PY + PH); sh.addColorStop(0, 'rgba(120,170,230,0.10)'); sh.addColorStop(0.5, 'rgba(120,170,230,0)'); sh.addColorStop(1, 'rgba(120,170,230,0.06)');
    ctx.fillStyle = sh; ctx.fillRect(PX, PY, PW, PH);
    // rows (cyan) and columns (amber)
    ctx.lineCap = 'round';
    for (let j = 0; j < NR; j++) {
      const p = seg(o.rows, j / NR * 0.7, j / NR * 0.7 + 0.3); if (p <= 0) continue;
      const hi = o.scanRow === j ? 1 : 0;
      ctx.strokeStyle = hexA(C.cyan, 0.35 + 0.5 * hi); ctx.lineWidth = hi ? 6 : 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = hi ? 20 : 8;
      ctx.beginPath(); ctx.moveTo(PX + 20, gy(j)); ctx.lineTo(PX + 20 + (PW - 40) * out(p), gy(j)); ctx.stroke();
    }
    for (let i = 0; i < NC; i++) {
      const p = seg(o.cols, i / NC * 0.7, i / NC * 0.7 + 0.3); if (p <= 0) continue;
      ctx.strokeStyle = hexA(C.amber, 0.35); ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.moveTo(gx(i), PY + 20); ctx.lineTo(gx(i), PY + 20 + (PH - 40) * out(p)); ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // crossings with their little fields
    if (o.dots > 0) {
      for (let j = 0; j < NR; j++) for (let i = 0; i < NC; i++) {
        const x = gx(i), y = gy(j);
        const a = seg(o.dots, (i + j) / (NC + NR) * 0.6, (i + j) / (NC + NR) * 0.6 + 0.4);
        if (a <= 0) continue;
        const k = strengthAt(x, y, o.touches || []);
        const col = mix(C.coral, C.cyan, k);
        const pulse = 0.5 + 0.5 * Math.sin(t * 3 + i * 0.7 + j * 1.1);
        bloom(ctx, x, y, 42 * (0.5 + 0.5 * k), col, a * (0.25 + 0.35 * o.field * k * (0.7 + 0.3 * pulse)) + (1 - k) * 0.3 * a);
        ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 6 + 3 * k, 0, 7); ctx.fill();
        if (k < 0.55 && o.marks) { ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.stroke(); }
        ctx.globalAlpha = 1;
      }
    }
    // stolen-field particles streaming into each touch
    for (const tc of (o.touches || [])) {
      if (!tc.flow) continue;
      for (let n = 0; n < 18; n++) {
        const ph = ((t * 0.9 + n / 18) % 1), an = n * 2.4, r0 = 150 * (1 - ph);
        ctx.globalAlpha = tc.flow * Math.sin(ph * Math.PI) * 0.9; ctx.fillStyle = C.cyan;
        ctx.beginPath(); ctx.arc(tc.x + Math.cos(an) * r0, tc.y + Math.sin(an) * r0, 5, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    // scanning sweep
    if (o.scan > 0) {
      const yy = PY + ((t * 1.6) % 1) * PH;
      const sg = ctx.createLinearGradient(0, yy - 80, 0, yy + 6); sg.addColorStop(0, hexA(C.cyan, 0)); sg.addColorStop(1, hexA(C.cyan, 0.35 * o.scan));
      ctx.fillStyle = sg; ctx.fillRect(PX, yy - 80, PW, 86);
      ctx.fillStyle = hexA(C.white, 0.7 * o.scan); ctx.fillRect(PX, yy, PW, 3);
    }
    // multi-touch rings
    for (const r of (o.rings || [])) {
      if (r.a <= 0) continue;
      ctx.globalAlpha = r.a; ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.shadowColor = C.coral; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(r.x, r.y, 34 + 6 * Math.sin(t * 6 + r.x), 0, 7); ctx.stroke();
      ctx.fillStyle = hexA(C.coral, 0.85); ctx.beginPath(); ctx.arc(r.x, r.y, 14, 0, 7); ctx.fill();
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    // crosshair
    if (o.target > 0) {
      const [x, y] = o.targetAt, a = o.target, R = lerp(160, 60, out(a));
      ctx.globalAlpha = clamp(a * 2); ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.shadowColor = C.coral; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * (R - 20), y + dy * (R - 20)); ctx.lineTo(x + dx * (R + 30), y + dy * (R + 30)); ctx.stroke(); }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    if (o.cold > 0) { ctx.fillStyle = `rgba(10,20,40,${0.25 * o.cold})`; ctx.fillRect(PX, PY, PW, PH); }
    ctx.restore();
    ctx.restore();
  }

  function draw(ctx, t) {
    const inA = seg(t, E('grid') - 0.9, E('grid') - 0.1), outA = seg(t, L(10) - 0.3, L(10) + 0.5);
    const P = ease(inA) * (1 - ease(outA));          // 0 = street, 1 = glass close-up
    const end = t > L(10) - 0.3;
    const glovesOn = end ? 'smart' : 'wool';
    // street (always underneath)
    const hand = street(ctx, t, {
      z: end ? lerp(1.12, 1.18, seg(t, L(10), TL.duration)) : lerp(1.0, 1.12, ease(seg(t, 0, E('grid')))), px: Math.sin(t * 0.25) * 12,
      lamp: 1,
      figure: c => {
        const tap = !end && t < E('grid') ? (Math.sin(t * 9) > 0.3 ? 1 : 0) : 0;
        const happy = end && t > E('press') - 0.4;
        const f = figure(c, 420, 1200, { s: 1.3, body: C.violet, rim: C.amber, rimSide: 1, t, look: 0.3, headTilt: 10,
          mood: happy ? 'smile' : (end ? 'flat' : 'worry'), holdPhone: true, phoneGlow: happy ? C.cyan : '#3A4A66',
          armL: tap ? [40, -60] : [60, -10], armR: [60, 230] });
        // gloved hands
        mitten(c, f.hand[0], f.hand[1] + 8, glovesOn, 1.3);
        if (happy) { bloom(c, f.hand[0], f.hand[1] - 20, 160, C.cyan, 0.4); }
        return f.hand;
      }
    });
    // street-level overlays (L0 tap marks, end)
    if (hand && P < 0.5) {
      const tapA = t < E('grid') - 0.9 ? seg(t, 0.4, 0.8) : 0;
      if (tapA > 0) {
        const ph = (t * 1.6) % 1;
        ctx.globalAlpha = tapA * (1 - ph); ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hand[0], hand[1] - 30, 30 + ph * 50, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
    // dim street behind the glass
    if (P > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(5,9,16,${0.72 * P})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    // glass close-up, grown from the phone in hand
    if (P > 0.001) {
      const from = hand || [600, 900];
      const sc = lerp(0.1, 1, P), cx = lerp(from[0], PC[0], P), cy = lerp(from[1], PC[1], P);
      // touches over time
      const touches = [];
      const pressSkin = seg(t, E('touches') - 0.2, E('touches') + 0.15) * (1 - seg(t, L(7) - 0.4, L(7)));
      if (pressSkin > 0) touches.push({ x: TIP[0], y: TIP[1], str: 0.9 * seg(t, E('touches'), E('steals') + 0.4) * (1 - seg(t, L(7) - 0.4, L(7))), flow: seg(t, E('steals') - 0.1, E('steals') + 0.3) * (1 - seg(t, L(6), L(6) + 0.6)) });
      // pinch
      const pinchA = seg(t, E('two') - 0.25, E('two') + 0.1) * (1 - seg(t, E('ten') - 0.3, E('ten')));
      const sp = lerp(40, 170, ease(seg(t, E('two'), E('two') + 1.2)));
      const rings = [];
      if (pinchA > 0) { const c0 = [gx(3), gy(4)]; rings.push({ x: c0[0] - sp * 0.7, y: c0[1] + sp * 0.7, a: pinchA }, { x: c0[0] + sp * 0.7, y: c0[1] - sp * 0.7, a: pinchA }); for (const r of rings) touches.push({ x: r.x, y: r.y, str: 0.85 * pinchA }); }
      const tenA = seg(t, E('ten') - 0.2, E('ten') + 0.5) * (1 - seg(t, L(8) - 0.3, L(8)));
      if (tenA > 0) TEN.forEach(([x, y], k) => { const a = seg(t, E('ten') - 0.2 + k * 0.05, E('ten') + k * 0.05) * (1 - seg(t, L(8) - 0.3, L(8))); rings.push({ x, y, a }); touches.push({ x, y, str: 0.8 * a }); });
      const smartPress = seg(t, E('thread') - 0.2, E('thread') + 0.2) * (1 - seg(t, L(10) - 0.4, L(10)));
      if (smartPress > 0) touches.push({ x: TIP[0], y: TIP[1], str: 0.9 * smartPress, flow: smartPress });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = clamp(P * 1.5);
      ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-PC[0], -PC[1]);
      glass(ctx, t, {
        rows: seg(t, E('rows') - 0.3, E('rows') + 0.9) + (t < E('rows') - 0.3 ? 0.35 * seg(t, E('grid') - 0.2, E('grid') + 0.5) : 0),
        cols: seg(t, E('columns') - 0.3, E('columns') + 0.9) + (t < E('columns') - 0.3 ? 0.35 * seg(t, E('grid') - 0.2, E('grid') + 0.5) : 0),
        dots: seg(t, E('crossing') - 0.3, E('crossing') + 0.8), field: seg(t, E('field') - 0.3, E('field') + 0.4),
        scanRow: t > E('checks') - 0.2 && t < L(4) ? Math.floor((t * 1.6 % 1) * NR) : -1,
        scan: seg(t, E('checks') - 0.2, E('checks') + 0.2) * (1 - seg(t, L(4) - 0.3, L(4))),
        touches, rings,
        marks: t > E('weak') - 0.2 && t < L(7) - 0.4,
        target: t > E('exactly') - 0.2 && t < L(7) - 0.3 ? seg(t, E('exactly') - 0.2, E('exactly') + 0.4) : 0, targetAt: TIP,
        cold: seg(t, E('wool') - 0.2, E('wool') + 0.4) * (1 - seg(t, E('tgloves') - 0.2, E('tgloves') + 0.3))
      });
      // fingers
      const bareIn = seg(t, E('finger') - 0.3, E('finger') + 0.5) * (1 - seg(t, L(7) - 0.4, L(7) - 0.05));
      if (bareIn > 0) {
        const lift = 1 - seg(t, E('touches') - 0.2, E('touches') + 0.1);
        ctx.save(); ctx.translate((1 - out(bareIn)) * 500, (1 - out(bareIn)) * 600); finger(ctx, TIP, 'bare', lift, t); ctx.restore();
      }
      const woolIn = seg(t, E('wool') - 0.3, E('wool') + 0.4) * (1 - seg(t, L(10) - 0.4, L(10) - 0.05));
      if (woolIn > 0) {
        const lift = 1 - seg(t, E('insulator') - 0.3, E('insulator'));
        const kind = t > E('tgloves') - 0.1 ? 'smart' : 'wool';
        const swap = t > E('tgloves') - 0.5 && t < E('tgloves') + 0.4 ? Math.sin(seg(t, E('tgloves') - 0.5, E('tgloves') + 0.4) * Math.PI) : 0;
        ctx.save(); ctx.translate((1 - out(woolIn)) * 500 + swap * 260, (1 - out(woolIn)) * 600 + swap * 320);
        finger(ctx, TIP, kind, t > E('tgloves') - 0.5 && t < E('thread') - 0.2 ? Math.max(swap, 1 - seg(t, E('thread') - 0.5, E('thread') - 0.2)) : lift, t);
        ctx.restore();
      }
      ctx.restore();
    }
    // badges (screen space)
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 700, 700, 'GLOVES', C.coral, off(1, on('gloves')), 50);
    badge(ctx, 520, 1080, 'INVISIBLE GRID', C.cyan, off(2, on('grid')), 44);
    badge(ctx, 330, 1090, 'ROWS', C.cyan, off(3, on('rows')), 40);
    badge(ctx, 720, 1090, 'COLUMNS', C.amber, off(3, on('columns')), 40);
    badge(ctx, 520, 410, 'ELECTRIC FIELD', C.cyan, off(3, on('field')), 40);
    badge(ctx, 520, 1080, '100+ TIMES A SECOND', C.cyan, off(4, on('hundred')), 38);
    badge(ctx, 360, 480, 'SALTY WATER', C.coral, off(5, on('salty')), 40);
    badge(ctx, 360, 590, 'CONDUCTS', C.cyan, off(5, on('conducts')), 40);
    badge(ctx, 360, 480, 'STEALS FIELD', C.cyan, off(6, on('steals')), 40);
    badge(ctx, 360, 480, 'WENT WEAK', C.coral, off(7, on('weak')), 40);
    badge(ctx, 360, 590, 'EXACTLY HERE', C.white, off(7, on('exactly')), 40);
    badge(ctx, 520, 420, '2 FINGERS', C.coral, off(8, on('two')) * (1 - seg(t, E('ten') - 0.3, E('ten'))), 40);
    badge(ctx, 520, 420, '10 AT ONCE', C.coral, off(8, on('ten')), 42);
    badge(ctx, 360, 480, 'WOOL', C.mustard, off(9, on('wool')), 42);
    badge(ctx, 360, 590, 'INSULATOR', C.amber, off(9, on('insulator')), 40);
    badge(ctx, 360, 700, 'FEELS NOTHING', C.white, off(9, on('feels')), 38);
    badge(ctx, 400, 480, 'CONDUCTIVE THREAD', C.cyan, off(10, on('thread')), 36);
    badge(ctx, 690, 560, 'NOT PRESSURE', C.amber, on('press') * (1 - seg(t, E('you') - 0.3, E('you'))), 42);
    badge(ctx, 690, 560, 'IT FEELS YOU', C.cyan, seg(t, E('you') - 0.25, E('you') + 0.1), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
