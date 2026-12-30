// Scene module: "How a falling cat always lands on its feet" — sets: moonlit rooftop garden, a cat dozing on its back slips off
// a ledge, rights itself and lands; the stickman scratches his head; a spin gauge reads zero → 1894: an old camera on a tripod
// and a film strip of the fall → slow-motion diagram: the cat bends at the waist, tucks its front legs and turns its front half
// while the stretched back half barely turns the other way, then swaps; the spin gauge never leaves zero → back on the roof:
// it lands and walks off, two kittens tumble and practise.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Always on its feet', 'A long puzzle', 'No spin... then spin?', 'Caught on camera', 'Bend in the middle', 'Front half first', 'Back half waits', 'Swap!', 'Spin still zero', 'Learned as kittens'];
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
  const FUR = '#E8A24B', FUR2 = '#B9772F', BELLY = '#F6DDAE', SEPIA = '#C9A877';

  // ---------- the cat: two halves that roll separately ----------
  // o: tf/tb roll of front/back half (0 = feet down, PI = feet up), lf/lb leg extension, bend (rad), walk phase, tint (0..1 colour the halves)
  function cat(ctx, x, y, s, o) {
    const tf = o.tf ?? 0, tb = o.tb ?? 0, bend = o.bend || 0, lf = o.lf ?? 1, lb = o.lb ?? 1, mono = o.mono;
    const fur = mono || FUR, fur2 = mono ? mix(mono, '#000000', 0.3) : FUR2, belly = mono ? mix(mono, '#FFFFFF', 0.35) : BELLY;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const half = (sign, th, ext, ang) => {
      // sign +1 = front (to the right), -1 = back
      const ux = sign * Math.cos(ang), uy = Math.sin(ang) * (sign > 0 ? -1 : 1);
      const nx = -uy * sign, ny = ux * sign; // normal pointing "down" when ang = 0
      const cx = ux * 62, cy = uy * 62, c = Math.cos(th), sn = Math.sin(th);
      const legs = (far) => {
        for (const k of [-1, 1]) {
          const off = k * 22 + (far ? 8 : -8);
          const rx = cx + ux * off + nx * c * 30, ry = cy + uy * off + ny * c * 30;
          const len = 78 * ext, ex = rx + nx * c * len + ux * sn * 10 * (far ? 1 : -1), ey = ry + ny * c * len + uy * sn * 10;
          ctx.strokeStyle = far ? fur2 : fur; ctx.lineWidth = 22; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(ex, ey); ctx.stroke();
          ctx.fillStyle = far ? fur2 : belly; ctx.beginPath(); ctx.arc(ex, ey, 12, 0, 7); ctx.fill();
        }
      };
      // far legs (behind the body) when legs point away: use sin to pick
      if (sn > 0.25) legs(true);
      const a = Math.atan2(uy, ux);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0, 0, 80, 50, 0, 0, 7); ctx.fillStyle = fur; ctx.fill();
      // belly band on the leg side, stripes on the back side
      ctx.save(); ctx.clip();
      const bs = c * (sign > 0 ? 1 : -1) * Math.sign(Math.cos(a) || 1);
      ctx.fillStyle = belly; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(0, 50 * c * sign * Math.sign(Math.cos(a) || 1) * 0 + 36 * bs, 74, 26, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = 1; ctx.strokeStyle = fur2; ctx.lineWidth = 9;
      for (const k of [-34, -8, 18, 44]) { ctx.beginPath(); ctx.moveTo(k, -60 * bs); ctx.lineTo(k + 10, -20 * bs); ctx.stroke(); }
      ctx.restore();
      if (o.tint > 0) { ctx.globalAlpha = o.tint; ctx.lineWidth = 7; ctx.strokeStyle = sign > 0 ? C.cyan : C.coral; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.ellipse(0, 0, 88, 58, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.shadowBlur = 0; }
      ctx.restore();
      if (sn <= 0.25) legs(false); else legs(false);
      return { cx, cy, ux, uy, nx, ny, c, sn };
    };
    const B = half(-1, tb, lb, bend), F = half(1, tf, lf, bend);
    // tail from the back end, curling to the back (non-leg) side
    { const bx = B.cx + B.ux * 70, by = B.cy + B.uy * 70, d = -B.c, sw = Math.sin((o.t || 0) * 3) * 12;
      ctx.strokeStyle = fur; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + B.ux * 70 + B.nx * d * 30, by + B.uy * 70 + B.ny * d * 30, bx + B.ux * 50 + B.nx * d * 110 + sw, by + B.uy * 50 + B.ny * d * 110); ctx.stroke(); }
    // head on the front end
    { const d = -F.c, hx = F.cx + F.ux * 92 + F.nx * d * 22, hy = F.cy + F.uy * 92 + F.ny * d * 22;
      ctx.fillStyle = fur;
      for (const k of [-1, 1]) { const ex = hx + F.ux * k * 26, ey = hy + F.uy * k * 26;
        ctx.beginPath(); ctx.moveTo(ex - F.ux * 16, ey - F.uy * 16); ctx.lineTo(ex + F.nx * d * 70, ey + F.ny * d * 70); ctx.lineTo(ex + F.ux * 16, ey + F.uy * 16); ctx.closePath(); ctx.fill(); }
      ctx.beginPath(); ctx.arc(hx, hy, 48, 0, 7); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, 48, 0, 7); ctx.clip(); ctx.strokeStyle = mono ? hexA(mono, 0) : C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(hx - 6, hy + 4, 48, 0, 7); ctx.stroke(); ctx.restore();
      // eyes facing forward (along u), slightly to the upper side
      const blink = (((o.t || 0) * 0.31) % 1) < 0.04 ? 0.15 : 1;
      for (const k of [-1, 1]) { const ex = hx + F.ux * (12 + k * 15) + F.nx * d * 4, ey = hy + F.uy * (12 + k * 15) + F.ny * d * 4;
        ctx.fillStyle = mono ? mix(mono, '#000000', 0.6) : '#DFF7C8'; ctx.beginPath(); ctx.ellipse(ex, ey, 7, 9 * blink, 0, 0, 7); ctx.fill();
        if (!mono) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(ex, ey, 2.6, 7 * blink, 0, 0, 7); ctx.fill(); } }
      ctx.fillStyle = mono ? fur2 : '#E86C7A'; ctx.beginPath(); ctx.arc(hx + F.ux * 40 - F.nx * d * 10, hy + F.uy * 40 - F.ny * d * 10, 6, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // the righting move, p in 0..1
  function righting(p) {
    const P = Math.PI;
    const bend = 0.42 * ease(seg(p, 0, 0.15)) * (1 - ease(seg(p, 0.88, 1)));
    let tf, tb, lf, lb;
    if (p < 0.15) { tf = P; tb = P; lf = lerp(1, 0.45, seg(p, 0.05, 0.15)); lb = 1; }
    else if (p < 0.5) { const q = ease(seg(p, 0.15, 0.5)); tf = lerp(P, 0, q); tb = P + 0.35 * q; lf = 0.45; lb = 1; }
    else if (p < 0.56) { const q = seg(p, 0.5, 0.56); tf = 0; tb = P + 0.35; lf = lerp(0.45, 1, q); lb = lerp(1, 0.45, q); }
    else { const q = ease(seg(p, 0.56, 0.9)); tf = -0.18 * Math.sin(q * P); tb = lerp(P + 0.35, 0, q); lf = 1; lb = lerp(0.45, 1, seg(p, 0.86, 0.96)); }
    return { tf, tb, lf, lb, bend };
  }
  // spin gauge: semicircle, needle for the total, small arcs for front (cyan) and back (coral)
  function gauge(ctx, x, y, r, a, fr = 0, bk = 0) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 4; ctx.stroke();
    for (let k = -4; k <= 4; k++) { const an = -Math.PI / 2 + k * 0.32; ctx.strokeStyle = k === 0 ? C.amber : 'rgba(255,255,255,0.35)'; ctx.lineWidth = k === 0 ? 6 : 3;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); ctx.lineTo(x + Math.cos(an) * r * 0.92, y + Math.sin(an) * r * 0.92); ctx.stroke(); }
    const arcs = [[fr, C.cyan, 0.62], [bk, C.coral, 0.46]];
    for (const [v, col, rr0] of arcs) { if (Math.abs(v) < 0.02) continue; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.beginPath();
      const a0 = -Math.PI / 2, a1 = a0 + v * 1.2; ctx.arc(x, y, r * rr0, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); ctx.shadowBlur = 0; }
    ctx.strokeStyle = C.amber; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - r * 0.8); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill();
    txt(ctx, 'TOTAL SPIN', x, y + 36, 30, C.white);
    ctx.restore();
  }

  // ---------- rooftop garden ----------
  const GROUND = 1150;
  function roof(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, -400, 0, GROUND); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#1A2C44'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    const r = mulberry(7); ctx.fillStyle = C.white; for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.2 + r() * 0.5; ctx.beginPath(); ctx.arc(r() * W, r() * 700, 1 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    // moon
    bloom(ctx, 830, 470, 360, '#DDE8FF', 0.3); ctx.fillStyle = '#E9EEF8'; ctx.beginPath(); ctx.arc(830, 470, 70, 0, 7); ctx.fill();
    // distant skyline
    ctx.fillStyle = '#121F33'; for (let i = 0; i < 9; i++) { const bw = 90 + (i * 37) % 60, bh = 160 + (i * 53) % 180; ctx.fillRect(-100 + i * 150, GROUND - 80 - bh, bw, bh + 80); }
    // ledge (brick wall) at left
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-300, 720, 700, 26); ctx.fillStyle = '#1E2C40'; ctx.fillRect(-300, 746, 640, GROUND - 746);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; for (let y = 790; y < GROUND; y += 50) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(340, y); ctx.stroke(); }
    // plant pots
    for (const px of [100, 250]) { rr(ctx, px - 40, 650, 80, 70, 10); ctx.fillStyle = '#7A4A3A'; ctx.fill();
      ctx.fillStyle = '#2D5A4A'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(px - 30 + k * 15, 620 - (k % 2) * 20, 14, 36, (k - 2) * 0.3, 0, 7); ctx.fill(); } }
    // floor
    ctx.fillStyle = '#121E30'; ctx.fillRect(-600, GROUND, W + 1200, 900); ctx.fillStyle = '#2A3A50'; ctx.fillRect(-600, GROUND, W + 1200, 8);
    // fairy lights
    for (let i = 0; i < 9; i++) { const lx = 380 + i * 80, ly = 620 + Math.sin(i * 0.8) * 20; bloom(ctx, lx, ly, 50, C.amber, 0.5); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(lx, ly, 6, 0, 7); ctx.fill(); }
    // stickman
    figure(ctx, 790, GROUND + 4, { s: 1.0, body: C.violet, rim: '#DDE8FF', rimSide: -1, t, look: -0.7, mood: s.mood || 'o', armL: [110, 95], armR: s.scratch ? [-120, -60 + Math.sin(t * 9) * 10] : [70, 85] });
    // question marks
    if (s.q > 0) for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; txt(ctx, '?', 700 + k * 70, 720 - ph * 120, 60, C.amber, 'center', s.q * Math.sin(ph * Math.PI)); }
    // cat
    s.drawCat(ctx);
    ctx.restore();
  }

  // ---------- 1894: camera and film strip ----------
  function film(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createRadialGradient(400, 900, 60, 400, 900, 1100); g.addColorStop(0, '#2A2218'); g.addColorStop(1, '#0B0A0C'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 260, 640, 500, C.amber, 0.25);
    // tripod + box camera
    ctx.strokeStyle = '#5A4632'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (const d of [-70, 0, 70]) { ctx.beginPath(); ctx.moveTo(250, 880); ctx.lineTo(250 + d, 1170); ctx.stroke(); }
    rr(ctx, 140, 720, 220, 160, 14); ctx.fillStyle = '#4A3826'; ctx.fill(); ctx.strokeStyle = '#8A6A44'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#2A2018'; ctx.fillRect(360, 760, 50, 80); ctx.beginPath(); ctx.arc(420, 800, 38, 0, 7); ctx.fillStyle = '#15110D'; ctx.fill();
    ctx.strokeStyle = '#B08A5A'; ctx.lineWidth = 5; ctx.stroke();
    if (s.shutter > 0) bloom(ctx, 420, 800, 160, '#FFF3D6', s.shutter);
    // film strip with frames revealed one by one
    const fx = 560, fw = 380, fh = 190, fy0 = 400;
    ctx.save(); ctx.globalAlpha = s.strip; rr(ctx, fx, fy0 - 20, fw, fh * 4 + 40, 10); ctx.fillStyle = '#16120E'; ctx.fill();
    for (let i = 0; i < 22; i++) { ctx.fillStyle = '#3A3026'; rr(ctx, fx + 12, fy0 - 10 + i * 36, 18, 22, 4); ctx.fill(); rr(ctx, fx + fw - 30, fy0 - 10 + i * 36, 18, 22, 4); ctx.fill(); }
    const ps = [0.02, 0.35, 0.7, 1.0];
    ps.forEach((p, i) => {
      const a = s.frames[i]; if (a <= 0) return;
      const y = fy0 + i * fh + 6;
      ctx.save(); ctx.globalAlpha = s.strip * a; rr(ctx, fx + 44, y, fw - 88, fh - 12, 6); ctx.fillStyle = '#D8C29A'; ctx.fill(); ctx.clip();
      ctx.strokeStyle = 'rgba(90,70,40,0.25)'; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(fx + 44 + k * 40, y); ctx.lineTo(fx + 44 + k * 40, y + fh); ctx.stroke(); }
      cat(ctx, fx + fw / 2 - 10, y + fh / 2 + 6, 0.5, { ...righting(p), mono: '#4A3622', t });
      ctx.restore();
    });
    ctx.restore();
    txt(ctx, '1894', 250, 620, 72, SEPIA, 'center', s.year);
    ctx.restore();
  }

  // ---------- slow-motion diagram ----------
  function slow(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createRadialGradient(540, 820, 60, 540, 820, 1100); g.addColorStop(0, '#1A2C44'); g.addColorStop(1, '#070C16'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // rising speed lines = falling
    const r = mulberry(9);
    for (let i = 0; i < 18; i++) { const x = 80 + r() * 860, len = 80 + r() * 140, y = ((r() * 1400 - t * 160) % 1400 + 1400) % 1400 + 300;
      ctx.strokeStyle = 'rgba(160,190,230,0.14)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.stroke(); }
    // slow-mo tag
    txt(ctx, 'SLOW MOTION', 540, 420, 34, hexA(C.white, 0.55), 'center');
    const st = righting(s.p);
    cat(ctx, 540, s.y, 1.35, { ...st, t, tint: s.tint });
    // labels for halves
    txt(ctx, 'FRONT', 760, s.y - 190, 36, C.cyan, 'center', s.tint);
    txt(ctx, 'BACK', 320, s.y - 190, 36, C.coral, 'center', s.tint);
    // bend marker
    if (s.bendMark > 0) { ctx.save(); ctx.globalAlpha = s.bendMark; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(540, s.y - 150); ctx.lineTo(540, s.y + 150); ctx.stroke(); ctx.restore(); }
    // spin gauge
    const P = Math.PI;
    gauge(ctx, 540, 1110, 130, s.gauge, (P - st.tf) / P * -1, (st.tb - P) / P * 1.4 + 0);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aF = seg(t, L(3) - 0.4, L(3) + 0.1), aS = seg(t, L(4) - 0.4, L(4) + 0.1), aR = seg(t, L(9) - 0.4, L(9) + 0.1);
    // set A: rooftop fall
    if (aF < 1) roof(ctx, t, { z: lerp(1.05, 1.16, seg(t, 0, L(3))), cx: 560, cy: 900, mood: t < E('feet') + 0.2 ? 'o' : (t < L(1) ? 'smile' : 'worry'), scratch: t > E('puzzled') - 0.3, q: seg(t, E('puzzled') - 0.3, E('puzzled') + 0.2),
      drawCat: c => {
        const t0 = 0.5, t1 = E('feet') - 0.05;
        if (t < t0) { cat(c, 320, 676, 0.8, { tf: Math.PI, tb: Math.PI, t }); return; }
        if (t < t1) { const q = seg(t, t0, t1), x = lerp(320, 520, q), y = lerp(676, GROUND - 100, q * q);
          cat(c, x, y, 0.8, { ...righting(seg(t, t0 + 0.5, t1 - 0.25)), t }); return; }
        const land = seg(t, t1, t1 + 0.35); if (land < 1) bloom(c, 500, GROUND, 180, C.amber, 0.4 * (1 - land));
        cat(c, 500, GROUND - 100 + Math.sin(land * Math.PI) * 8, 0.8, { t });
      } });
    if (aF < 1) gauge(ctx, 540, 560, 120, seg(t, E('spin') - 0.4, E('spin')) * (1 - seg(t, L(3) - 0.4, L(3))), 0, 0);
    // set B: film
    layerN(ctx, aF * (1 - aS), c => film(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(3) - 0.4, L(4)))), year: seg(t, E('y1894') - 0.3, E('y1894')), strip: seg(t, E('filmed') - 0.4, E('filmed')),
      shutter: [E('filmed'), E('filmed') + 0.9, E('camera'), E('camera') + 0.8].reduce((m, e) => Math.max(m, 1 - Math.abs(t - e) / 0.2), 0),
      frames: [0, 1, 2, 3].map(i => seg(t, E('filmed') + i * 0.85, E('filmed') + i * 0.85 + 0.3)) }), 0);
    // set C: slow motion
    const pAt = () => {
      if (t < E('bends')) return 0;
      if (t < E('tucks')) return 0.15 * seg(t, E('bends'), E('separately'));
      if (t < E('swaps')) return lerp(0.15, 0.5, seg(t, E('tucks') - 0.2, L(7) - 0.3));
      if (t < E('catches') + 0.8) return lerp(0.5, 0.9, seg(t, E('swaps') - 0.1, E('catches') + 0.8));
      return lerp(0.9, 1, seg(t, L(8), E('zero')));
    };
    layerN(ctx, aS * (1 - aR), c => slow(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(4) - 0.4, L(5)))), p: pAt(), y: lerp(640, 760, seg(t, L(4), L(9))),
      tint: seg(t, E('separately') - 0.4, E('separately')) * (1 - seg(t, L(8) + 0.5, L(8) + 1)), bendMark: seg(t, E('middle') - 0.3, E('middle')) * (1 - seg(t, E('tucks'), E('tucks') + 0.4)),
      gauge: seg(t, L(5) - 0.3, L(5) + 0.2) }), 1);
    // set D: rooftop again, landing, kittens
    layerN(ctx, aR, c => roof(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(9) - 0.4, L(9) + 2))), mood: 'smile',
      drawCat: cc => {
        const q = seg(t, L(9), L(9) + 0.6), x = lerp(500, 380, seg(t, L(9) + 0.6, TL.duration)), y = lerp(GROUND - 300, GROUND - 100, q * q);
        if (q < 1) cat(cc, 500, y, 0.8, { ...righting(lerp(0.5, 1, q)), t });
        else { const w = (t - L(9)) * 6; cat(cc, x, GROUND - 100, 0.8, { t, lf: 1 - 0.06 * Math.abs(Math.sin(w)), lb: 1 - 0.06 * Math.abs(Math.cos(w)), rot: 0 }); }
        if (t > E('kittens') - 0.3) for (const [kx, ph] of [[560, 0], [660, 0.5]]) {
          const k = ((t - E('kittens')) * 0.9 + ph) % 1, ky = GROUND - 44 - Math.sin(k * Math.PI) * 110;
          cat(cc, kx, ky, 0.32, { ...righting(k < 0.15 ? 0 : seg(k, 0.15, 0.9)), t: t + ph });
        }
      } }), 2);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'FEET FIRST', C.amber, on('feet') * till('nothing'), 52);
    badge(ctx, 540, 1460, 'NOTHING TO PUSH ON', C.cyan, off(1, on('nothing')), 46);
    badge(ctx, 540, 1460, 'A PUZZLE', C.amber, off(2, on('puzzled')), 52);
    badge(ctx, 540, 1460, 'NO SPIN', C.cyan, on('spin') * till('spinning'), 52);
    badge(ctx, 540, 1460, '...NO SPINNING?', C.coral, off(3, on('spinning')), 48);
    badge(ctx, 540, 1460, 'FAST CAMERA', C.amber, on('camera') * till('trick'), 50);
    badge(ctx, 540, 1460, 'THE TRICK', C.amber, off(4, on('trick')), 52);
    badge(ctx, 540, 1460, 'BENDS IN THE MIDDLE', C.amber, on('middle') * till('separately'), 44);
    badge(ctx, 540, 1460, 'TWO HALVES', C.cyan, off(5, on('separately')), 50);
    badge(ctx, 540, 1460, 'FRONT LEGS TUCKED', C.cyan, off(6, on('tucks')), 46);
    badge(ctx, 540, 1460, 'BACK BARELY TURNS', C.coral, off(7, on('barely')), 46);
    badge(ctx, 540, 1460, 'SWAP', C.amber, on('swaps') * till('catches'), 54);
    badge(ctx, 540, 1460, 'BACK CATCHES UP', C.coral, off(8, on('catches')), 46);
    badge(ctx, 540, 1460, 'TOTAL SPIN: ZERO', C.amber, on('zero') * till('down'), 46);
    badge(ctx, 540, 1460, 'FEET DOWN', C.cyan, off(9, on('down')), 52);
    badge(ctx, 540, 1460, 'A FRACTION OF A SECOND', C.amber, on('fraction') * till('kittens'), 42);
    badge(ctx, 540, 1460, 'FIRST FEW WEEKS', C.cyan, on('weeks'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
