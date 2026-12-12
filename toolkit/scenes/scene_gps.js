// Scene module: "How GPS knows where you are" — sets: night road under satellite clocks → top-down map where circles cross.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Clocks in space', 'About 30 satellites', 'Time + place', 'A tiny bit late', 'Delay = distance', 'Four circles cross', 'A billionth off'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const STARS = (() => { const r = mulberry(23); return Array.from({ length: 150 }, () => [r() * W * 1.4 - W * 0.2, 180 + r() * 760, 0.8 + r() * 2, r() * 6]); })();
  // satellites in the sky set: [x, y, scale, appear order]
  const SATS = [[230, 470, 0.9], [540, 380, 1.0], [850, 480, 0.9], [300, 640, 0.65], [790, 640, 0.65], [90, 720, 0.5], [990, 720, 0.5]];
  const GROUND = 1150;

  function sat(c, x, y, s, t, glow, k) {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 0.5 + k) * 0.06);
    bloom(c, 0, 0, 160, C.cyan, 0.18 * glow);
    // panels
    for (const d of [-1, 1]) {
      c.fillStyle = '#1D3A66'; c.fillRect(d > 0 ? 52 : -152, -26, 100, 52);
      c.strokeStyle = hexA(C.cyan, 0.55); c.lineWidth = 2.5;
      for (let i = 1; i < 4; i++) { const xx = (d > 0 ? 52 : -152) + i * 25; c.beginPath(); c.moveTo(xx, -26); c.lineTo(xx, 26); c.stroke(); }
      c.beginPath(); c.moveTo(d > 0 ? 52 : -152, 0); c.lineTo(d > 0 ? 152 : -52, 0); c.stroke();
      c.fillStyle = '#5A6B85'; c.fillRect(d > 0 ? 40 : -52, -4, 12, 8);
    }
    // body
    rr(c, -40, -48, 80, 96, 14); c.fillStyle = C.mustard; c.fill();
    c.save(); rr(c, -40, -48, 80, 96, 14); c.clip(); c.strokeStyle = C.cyan; c.lineWidth = 6; c.shadowColor = C.cyan; c.shadowBlur = 10; rr(c, -46, -44, 80, 96, 14); c.stroke(); c.restore();
    // clock face
    c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fillStyle = C.ink; c.fill();
    c.strokeStyle = hexA(C.cyan, 0.5 + 0.5 * glow); c.lineWidth = 3; c.stroke();
    const an = t * 3 + k; c.strokeStyle = C.white; c.lineWidth = 3.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * 18, Math.sin(an) * 18); c.moveTo(0, 0); c.lineTo(Math.cos(an / 12) * 11, Math.sin(an / 12) * 11); c.stroke();
    c.restore();
  }

  // ---------- set A: night road under the sky ----------
  function road(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px, s.py);
    const g = ctx.createLinearGradient(0, 150, 0, GROUND);
    g.addColorStop(0, '#070E1C'); g.addColorStop(0.7, C.bg0); g.addColorStop(1, '#1E3050');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.35 + 0.45 * Math.sin(t * 1.4 + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // distant hills + town lights
    ctx.fillStyle = '#121E31'; ctx.beginPath(); ctx.moveTo(-600, 1040);
    for (let x = -600; x <= 1700; x += 60) ctx.lineTo(x, 1010 + Math.sin(x * 0.006) * 40 + Math.sin(x * 0.017) * 14);
    ctx.lineTo(1700, 1200); ctx.lineTo(-600, 1200); ctx.fill();
    const r = mulberry(5); for (let k = 0; k < 40; k++) { const x = r() * 1400 - 160, y = 1050 + r() * 60; ctx.fillStyle = hexA(C.amber, 0.35 + 0.3 * r()); ctx.fillRect(x, y, 4, 4); }
    // road
    ctx.fillStyle = '#1A2638'; ctx.fillRect(-600, GROUND - 40, W + 1200, 900);
    ctx.fillStyle = hexA(C.amber, 0.3); ctx.fillRect(-600, GROUND - 40, W + 1200, 4);
    for (let k = -2; k < 10; k++) { const x = ((k * 200 - t * 40) % 2000 + 2000) % 2000 - 400; ctx.fillStyle = hexA(C.white, 0.35); ctx.fillRect(x, GROUND + 60, 90, 8); }
    // streetlamp
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(170, 760, 14, GROUND - 760); ctx.fillRect(170, 760, 90, 12);
    bloom(ctx, 255, 780, 320, C.amber, 0.35); ctx.fillStyle = C.amber; ctx.fillRect(235, 770, 40, 10);
    // satellites
    SATS.forEach(([x, y, sc], k) => {
      const a = k < 3 ? s.sat3 : seg(s.satAll, (k - 3) * 0.2, (k - 3) * 0.2 + 0.3);
      if (a <= 0) return;
      ctx.globalAlpha = a; sat(ctx, x + Math.sin(t * 0.25 + k) * 14, y, sc * (0.85 + 0.15 * out(a)), t, s.glow, k); ctx.globalAlpha = 1;
    });
    // signals: rings from the three main satellites toward the phone
    if (s.sig > 0) {
      for (let k = 0; k < 3; k++) {
        const [sx, sy] = SATS[k];
        for (let n = 0; n < 4; n++) {
          const p = ((t - s.sigT0) * 0.45 + n / 4 + k * 0.13) % 1; if (p < 0) continue;
          const R = 40 + p * 720;
          ctx.globalAlpha = s.sig * (1 - p) * 0.7; ctx.strokeStyle = [C.cyan, C.amber, C.teal][k]; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(sx, sy, R, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
    // person
    const f = figure(ctx, 540, GROUND, { s: 1.15, body: C.teal, rim: C.amber, rimSide: -1, t, look: s.look, headTilt: s.tilt, mood: s.mood, holdPhone: true, phoneGlow: s.pglow > 0.5 ? C.white : C.cyan, armL: [110, 95], armR: [60, 230] });
    s.phone[0] = f.hand[0]; s.phone[1] = f.hand[1] - 14;
    // distance lines from phone to satellites
    if (s.lines > 0) {
      [[C.cyan, 0], [C.amber, 1], [C.teal, 2]].forEach(([col, k]) => {
        const a = seg(s.lines, k * 0.25, k * 0.25 + 0.4); if (a <= 0) return;
        const [sx, sy] = SATS[k], [px, py] = s.phone;
        ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 40;
        ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lerp(px, sx, out(a)), lerp(py, sy, out(a))); ctx.stroke(); ctx.restore();
      });
    }
    if (s.pglow > 0) bloom(ctx, f.hand[0], f.hand[1] - 14, 160, C.white, 0.5 * s.pglow);
    ctx.restore();
  }

  // ---------- set B: top-down map, circles cross ----------
  const P = [560, 760];
  const MS = [[170, 360], [910, 420], [140, 1060], [930, 1110]];
  const MCOL = [C.cyan, C.amber, C.teal, C.violet];
  function map(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, P[0], P[1] + 60, 0, -60 * 0);
    ctx.fillStyle = '#0B1424'; ctx.fillRect(-600, -400, W + 1200, H + 800);
    // blocks + roads
    const r = mulberry(9);
    for (let y = 150; y < 1500; y += 130) for (let x = -60; x < 1140; x += 150) { ctx.fillStyle = r() < 0.15 ? '#10302A' : '#13203A'; rr(ctx, x + 14, y + 14, 122, 102, 10); ctx.fill(); }
    ctx.strokeStyle = hexA(C.amber, 0.35); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-100, 1300); ctx.bezierCurveTo(300, 900, 700, 900, 1200, 300); ctx.stroke();
    ctx.strokeStyle = hexA(C.amber, 0.7); ctx.lineWidth = 3; ctx.setLineDash([18, 16]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(5,9,16,0.35)'; ctx.fillRect(-600, -400, W + 1200, H + 800);
    // circles
    MS.forEach(([x, y], k) => {
      const a = seg(t, s.c0 + k * 0.35, s.c0 + k * 0.35 + 0.8); if (a <= 0) return;
      let R = Math.hypot(P[0] - x, P[1] - y);
      if (k === 1) R += s.err * 70;
      ctx.save(); ctx.globalAlpha = Math.min(1, a * 2);
      ctx.strokeStyle = MCOL[k]; ctx.lineWidth = 6; ctx.shadowColor = MCOL[k]; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(x, y, R * out(a), 0, 7); ctx.stroke();
      ctx.fillStyle = hexA(MCOL[k], 0.05); ctx.fill(); ctx.restore();
      ctx.globalAlpha = Math.min(1, a * 3); sat(ctx, x, y, 0.5, t, 1, k); ctx.globalAlpha = 1;
    });
    // pin
    const pa = s.pin;
    if (pa > 0) {
      const pulse = (t * 0.9) % 1;
      ctx.globalAlpha = pa * (1 - pulse); ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(P[0], P[1], 20 + pulse * 70, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
      bloom(ctx, P[0], P[1], 180, C.white, 0.5 * pa);
      ctx.beginPath(); ctx.arc(P[0], P[1], 22 * settle(pa), 0, 7); ctx.fillStyle = C.coral; ctx.fill(); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.stroke();
    }
    if (s.err > 0) {
      const gx = P[0] + 95 * s.err, gy = P[1] - 45 * s.err;
      ctx.save(); ctx.globalAlpha = s.err; ctx.setLineDash([10, 8]); ctx.strokeStyle = C.white; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(gx, gy); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(gx, gy, 18, 0, 7); ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const toMap = seg(t, L(5) - 0.45, L(5) + 0.15);
    const phone = [0, 0];
    const sA = {
      z: lerp(1.0, 1.12, ease(seg(t, 0, L(5)))), px: Math.sin(t * 0.25) * 14,
      py: lerp(70, 10, ease(seg(t, L(0) + 1, L(1) + 1.5))) + lerp(0, 80, ease(seg(t, L(3) - 0.5, L(3) + 1))),
      sat3: seg(t, E('clocks') - 0.5, E('clocks') + 0.3), satAll: seg(t, E('thirty') - 0.3, E('thirty') + 1.6),
      glow: 0.4 + 0.6 * seg(t, E('atomic') - 0.2, E('atomic') + 0.3),
      sig: seg(t, E('shout') - 0.3, E('shout') + 0.4), sigT0: E('shout') - 0.3,
      lines: seg(t, E('delay') - 0.2, E('far') + 0.4),
      pglow: t > E('hears') - 0.1 && t < L(5) ? 0.6 + 0.4 * Math.sin(t * 10) : 0,
      look: t < L(1) - 0.3 ? 0.3 : (t < L(3) ? 0.2 : 0.4), tilt: t > L(1) - 0.3 && t < L(3) ? -10 : 0,
      mood: t < E('late') - 0.2 ? (t < L(1) ? 'flat' : 'o') : 'smile', phone
    };
    if (toMap < 1) road(ctx, t, sA);
    layer(ctx, toMap, c => map(c, t, {
      z: lerp(1.05, 1.0, ease(seg(t, L(5), L(6)))) * lerp(1, 1.18, ease(seg(t, E('billionth') - 0.5, E('foot')))),
      c0: E('four') - 0.25, pin: seg(t, E('spot') - 0.3, E('spot') + 0.3), err: ease(seg(t, E('billionth'), E('foot') + 0.2))
    }));
    const off = (k, x) => x * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 1060, 'CLOCKS IN SPACE', C.cyan, off(1, on('clocks')), 44);
    badge(ctx, 820, 960, 'ABOUT 30', C.amber, off(2, on('thirty')), 48);
    badge(ctx, 280, 1000, 'ATOMIC CLOCKS', C.cyan, off(2, on('atomic')), 42);
    badge(ctx, 270, 1000, 'TIME', C.cyan, off(3, on('time')), 48);
    badge(ctx, 820, 1000, 'PLACE', C.amber, off(3, on('where')), 48);
    badge(ctx, 780, 840, 'A TINY BIT LATE', C.coral, off(4, on('late')), 40);
    badge(ctx, 540, 1060, 'DELAY = DISTANCE', C.amber, off(5, on('far', 0.3)), 42);
    badge(ctx, 540, 400, 'FOUR SATELLITES', C.cyan, off(6, on('four')), 44);
    badge(ctx, 400, 640, 'YOU', C.coral, off(6, on('spot')), 50);
    badge(ctx, 540, 400, 'A BILLIONTH OF A SECOND', C.amber, on('billionth'), 36);
    badge(ctx, 560, 1060, 'ABOUT A FOOT', C.coral, on('foot'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
