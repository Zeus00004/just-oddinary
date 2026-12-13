// Scene module: "Imagine you could see heat" — sets: living room at night (normal → heat vision), forest floor with a pit viper.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Lights off...', 'Seeing heat', 'Glowing people', 'Cold windows', 'Warm footprints', 'A tiny sun', 'Pit vipers', 'Never dark'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  // heat palette: cold → hot
  const RAMP = ['#07061A', '#24104F', '#6A1A80', '#B8306A', '#E8603C', '#F2B25C', '#FFF2C4'];
  function heatCol(T) { T = clamp(T) * (RAMP.length - 1); const i = Math.min(RAMP.length - 2, Math.floor(T)); return mix(RAMP[i], RAMP[i + 1], T - i); }
  // colour of an object: normal colour, its night-dark version when the lights go out, its heat colour in heat vision
  let H_ = 0, DARK = 0;
  const col = (normal, T) => mix(mix(normal, '#05080F', DARK * 0.8), heatCol(T), H_);
  function glowFigure(ctx, x, y, o, T) {
    const saved = C.ink; C.ink = mix(mix(saved, '#05080F', DARK * 0.5), heatCol(T + 0.08), H_);
    if (H_ > 0) bloom(ctx, x, y - 190 * (o.s || 1), 330 * (o.s || 1), C.amber, 0.45 * H_);
    const f = figure(ctx, x, y, { ...o, body: col(o.body, T), rim: mix(o.rim, '#FFF2C4', H_) });
    C.ink = saved; return f;
  }
  const PRINTS = (() => { const a = []; for (let k = 0; k < 9; k++) a.push({ x: 120 + k * 85, y: 1030 + (k % 2) * 22, k }); return a; })();
  function cat(ctx, x, y, step, T) {
    const c = col('#2A2F3A', T);
    if (H_ > 0) bloom(ctx, x, y - 50, 170, C.amber, 0.35 * H_);
    ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(x, y - 50, 70, 32, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 12; for (const [dx, ph] of [[-45, 0], [-25, Math.PI], [35, Math.PI], [55, 0]]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 40); ctx.lineTo(x + dx + Math.sin(step + ph) * 12, y); ctx.stroke(); }
    ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(x - 66, y - 58); ctx.quadraticCurveTo(x - 120, y - 70, x - 110, y - 130 + Math.sin(step * 0.5) * 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 78, y - 82, 30, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 58, y - 100); ctx.lineTo(x + 64, y - 134); ctx.lineTo(x + 80, y - 108); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 84, y - 108); ctx.lineTo(x + 100, y - 134); ctx.lineTo(x + 104, y - 98); ctx.fill();
    ctx.fillStyle = mix(C.white, C.ink, H_ * 0.8); for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + 84 + k * 11, y - 86, 4, 6, 0, 0, 7); ctx.fill(); }
  }

  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    // wall
    ctx.fillStyle = col('#1E2C44', 0.22); ctx.fillRect(-600, -600, W + 1200, 1600);
    // window (cold)
    const wx = 70, wy = 400, ww = 300, wh = 330, wT = lerp(0.3, 0.0, s.coldWin || 0);
    ctx.fillStyle = col('#0A1426', wT); rr(ctx, wx, wy, ww, wh, 16); ctx.fill();
    if (H_ < 1) { ctx.save(); ctx.globalAlpha = 1 - H_; ctx.fillStyle = '#DDE8F5'; ctx.beginPath(); ctx.arc(wx + 220, wy + 90, 26, 0, 7); ctx.fill(); bloom(ctx, wx + 220, wy + 90, 120, '#9FC4E8', 0.35); ctx.restore(); }
    ctx.strokeStyle = col('#2A3A50', 0.18); ctx.lineWidth = 14; rr(ctx, wx, wy, ww, wh, 16); ctx.stroke(); ctx.fillStyle = col('#2A3A50', 0.18); ctx.fillRect(wx + ww / 2 - 5, wy, 10, wh);
    if ((s.coldWin || 0) > 0 && H_ > 0) { ctx.strokeStyle = hexA(C.cyan, 0.5 * s.coldWin); ctx.lineWidth = 4; ctx.setLineDash([12, 10]); rr(ctx, wx - 16, wy - 16, ww + 32, wh + 32, 22); ctx.stroke(); ctx.setLineDash([]); }
    // picture frame + switch
    ctx.fillStyle = col('#2E3F5C', 0.24); rr(ctx, 520, 430, 220, 160, 10); ctx.fill();
    ctx.fillStyle = col('#C8D2E0', 0.3); rr(ctx, 880, 700, 40, 64, 8); ctx.fill();
    // lamp
    const lampOn = 1 - (s.off || 0);
    ctx.fillStyle = col('#33465F', 0.3 + 0.25 * (1 - s.cool || 0)); ctx.fillRect(480, 720, 10, 280);
    ctx.fillStyle = col(C.amber, 0.45 * (1 - (s.cool || 0)) + 0.2); ctx.beginPath(); ctx.moveTo(430, 720); ctx.lineTo(520, 720); ctx.lineTo(495, 650); ctx.lineTo(455, 650); ctx.fill();
    if (lampOn > 0) { bloom(ctx, 475, 700, 520, C.amber, 0.5 * lampOn); }
    // sofa
    ctx.fillStyle = col('#3A3060', 0.3); rr(ctx, 60, 840, 380, 170, 30); ctx.fill(); ctx.fillStyle = col('#463A72', 0.32); rr(ctx, 60, 780, 380, 90, 26); ctx.fill();
    // side table + mug
    ctx.fillStyle = col('#3A2E24', 0.25); ctx.fillRect(560, 900, 180, 20); ctx.fillRect(576, 920, 14, 90); ctx.fillRect(710, 920, 14, 90);
    const teaT = s.tea || 0.55;
    if (H_ > 0) bloom(ctx, 650, 860, lerp(120, 420, s.blaze || 0), '#FFE6A0', H_ * lerp(0.4, 0.95, s.blaze || 0));
    ctx.fillStyle = col(C.coral, teaT); rr(ctx, 620, 830, 60, 70, 10); ctx.fill();
    ctx.strokeStyle = col(C.coral, teaT * 0.9); ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(682, 862, 16, -1.2, 1.2); ctx.stroke();
    for (let k = 0; k < 3; k++) { const p = (t * 0.5 + k / 3) % 1; ctx.strokeStyle = hexA(mix('#FFFFFF', '#FFE6A0', H_), (0.3 + 0.5 * H_) * Math.sin(p * Math.PI)); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(635 + k * 16, 820 - p * 110); ctx.quadraticCurveTo(655 + k * 16, 790 - p * 110, 635 + k * 16, 760 - p * 110); ctx.stroke(); }
    // floor
    ctx.fillStyle = col('#141E30', 0.14); ctx.fillRect(-600, 1000, W + 1200, 900);
    // warm footprints
    if (s.catX !== undefined) {
      for (const p of PRINTS) {
        if (p.x > s.catX - 40) continue;
        const age = (s.catX - 40 - p.x) / 85 * 0.32 + (t - s.catEnd > 0 ? t - s.catEnd : 0);
        const a = H_ * Math.exp(-age / 1.1);
        if (a < 0.02) continue;
        bloom(ctx, p.x, p.y, 50, '#F2B25C', 0.5 * a); ctx.fillStyle = hexA('#FFD48A', a); ctx.beginPath(); ctx.ellipse(p.x, p.y, 16, 9, 0, 0, 7); ctx.fill();
      }
      cat(ctx, s.catX, 1050, s.catX * 0.08, 0.82);
    }
    // people
    glowFigure(ctx, 260, 980, { pose: 'sit', face: 1, body: C.violet, rim: C.cyan, rimSide: -1, t, look: 0.5, mood: s.mood || 'flat', s: 0.9, armL: [70, 30], armR: [60, 20] }, 0.85);
    glowFigure(ctx, 840, 1060, { body: C.teal, rim: C.amber, rimSide: 1, t, look: -0.4, mood: s.mood || 'flat', s: 0.95, armL: [100, 95], armR: s.reach ? [-40, -20] : [80, 90] }, 0.85);
    if (DARK > 0) { ctx.fillStyle = `rgba(2,4,8,${0.25 * DARK * (1 - H_)})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
  }

  // ---------- forest floor / pit viper ----------
  const TREES = [[-80, 0.9], [150, 1.1], [980, 1.0], [1160, 0.8]];
  const CRIT = (() => { const r = mulberry(9); return Array.from({ length: 9 }, () => ({ x: 40 + r() * 1000, y: 620 + r() * 420, r: 10 + r() * 14, p: r() * 6 })); })();
  function forest(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 200, 0, 1100); g.addColorStop(0, heatCol(0.02)); g.addColorStop(1, heatCol(0.1));
    ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const [x, sc] of TREES) { ctx.fillStyle = heatCol(0.14); ctx.fillRect(x, 200, 90 * sc, 900); ctx.beginPath(); ctx.arc(x + 45 * sc, 260, 220 * sc, 0, 7); ctx.fillStyle = heatCol(0.08); ctx.fill(); }
    ctx.fillStyle = heatCol(0.18); ctx.beginPath(); ctx.moveTo(-800, 1040); for (let x = -800; x <= 1900; x += 60) ctx.lineTo(x, 1030 + Math.sin(x * 0.02) * 10); ctx.lineTo(1900, 2200); ctx.lineTo(-800, 2200); ctx.fill();
    for (let k = 0; k < 14; k++) { ctx.fillStyle = heatCol(0.24); ctx.beginPath(); ctx.ellipse(-200 + k * 110, 1040, 46, 14, 0, 0, 7); ctx.fill(); }
    // other warm critters (L7)
    if (s.crit > 0) for (const c of CRIT) { const a = s.crit * (0.6 + 0.4 * Math.sin(t * 2 + c.p)); bloom(ctx, c.x, c.y, c.r * 5, '#F2B25C', 0.45 * a); ctx.fillStyle = hexA(heatCol(0.85), a); ctx.beginPath(); ctx.arc(c.x + Math.sin(t + c.p) * 6, c.y, c.r, 0, 7); ctx.fill(); }
    // mouse (warm)
    const mx = s.mouseX, my = 1030 - s.hop * 70;
    bloom(ctx, mx, my - 30, 190, '#F2B25C', 0.55);
    ctx.fillStyle = heatCol(0.9); ctx.beginPath(); ctx.ellipse(mx, my - 28, 44, 28, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(mx - 40, my - 38, 20, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(mx - 38, my - 62, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = heatCol(0.7); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 42, my - 26); ctx.quadraticCurveTo(mx + 90, my - 10, mx + 110, my - 50); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(mx - 50, my - 42, 4, 0, 7); ctx.fill();
    // snake: cool body (reptiles run near the air temperature), S-curve, head toward mouse
    const lunge = s.lunge, hx = lerp(330, 560, lunge), hy = lerp(930, 960, lunge);
    ctx.strokeStyle = heatCol(0.34); ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-120, 1080); ctx.bezierCurveTo(60, 900, 150, 1120, 220, 1010); ctx.quadraticCurveTo(lerp(260, 420, lunge), lerp(930, 960, lunge), hx - 30, hy); ctx.stroke();
    ctx.fillStyle = heatCol(0.38); ctx.beginPath(); ctx.ellipse(hx + 10, hy, 54, 32, 0.1, 0, 7); ctx.fill();
    // heat pits glow (sensing)
    const pg = s.pits || 0;
    for (const dy of [-6]) { bloom(ctx, hx + 46, hy + dy, 70, C.cyan, 0.7 * pg); ctx.fillStyle = mix(C.ink, C.cyan, pg); ctx.beginPath(); ctx.arc(hx + 46, hy + dy, 7, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#FFE6A0'; ctx.beginPath(); ctx.ellipse(hx + 22, hy - 14, 8, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = C.ink; ctx.fillRect(hx + 21, hy - 19, 2.5, 10);
    // sensing rings from mouse toward snake
    if (pg > 0) for (let k = 0; k < 3; k++) { const p = ((t * 0.8) + k / 3) % 1; ctx.strokeStyle = hexA('#F2B25C', 0.5 * pg * (1 - p)); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(mx, my - 30, 40 + p * 260, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const F = seg(t, L(6) - 0.35, L(6) + 0.05);
    // global heat-vision state for the room
    DARK = seg(t, E('lights') + 0.2, E('lights') + 0.5);
    H_ = seg(t, E('glows') - 0.3, E('glows') + 0.6) * 0.75 + seg(t, E('heat1'), E('shine')) * 0.25;
    if (F < 1) layer(ctx, 1 - F, c => {
      const z = t < L(1) ? lerp(1.2, 1.25, seg(t, 0, L(1))) : t < L(3) ? lerp(1.25, 1.35, ease(seg(t, L(2), L(3)))) : t < L(4) ? lerp(1.4, 1.45, seg(t, L(3), L(4))) : t < L(5) ? 1.25 : lerp(1.3, 1.5, ease(seg(t, L(5), L(6))));
      const cx = t < L(2) ? 540 : t < L(3) ? lerp(540, 560, seg(t, L(2), L(2) + 1)) : t < L(4) ? lerp(560, 300, ease(seg(t, L(3) - 0.2, L(3) + 0.8))) : t < L(5) ? lerp(300, 480, ease(seg(t, L(4) - 0.3, L(4) + 0.6))) : lerp(480, 620, ease(seg(t, L(5) - 0.3, L(5) + 0.7)));
      const cy = t < L(3) ? 860 : t < L(4) ? lerp(820, 640, ease(seg(t, L(3) - 0.2, L(3) + 0.8))) : t < L(5) ? lerp(640, 960, ease(seg(t, L(4) - 0.3, L(4) + 0.6))) : lerp(960, 830, ease(seg(t, L(5) - 0.3, L(5) + 0.7)));
      const catX = t < L(4) - 0.2 ? undefined : lerp(-80, 760, seg(t, L(4) - 0.2, L(5) - 0.3));
      room(c, t, { z, cx, cy, off: seg(t, E('lights'), E('lights') + 0.25), cool: seg(t, E('lights'), L(1)), reach: t < E('lights') + 0.4,
        mood: t > E('people') ? 'smile' : (t > E('lights') + 0.3 && t < E('glows') ? 'o' : 'flat'), coldWin: seg(t, E('cold') - 0.3, E('black') + 0.3),
        catX, catEnd: L(5) - 0.3, tea: 0.55 + 0.4 * seg(t, E('tea') - 0.2, E('sun')), blaze: seg(t, E('sun') - 0.3, E('sun') + 0.4) });
    });
    if (F > 0) layer(ctx, F, c => {
      const wide = t > L(7) - 0.3;
      forest(c, t, { z: wide ? lerp(1.4, 1.0, ease(seg(t, L(7) - 0.3, L(7) + 2))) : lerp(1.25, 1.4, seg(t, L(6), L(7))), cx: 540, cy: wide ? 860 : 920,
        lunge: seg(t, E('strike') - 0.05, E('strike') + 0.25) * (1 - seg(t, E('strike') + 1.2, E('darkness') + 0.4)),
        mouseX: 780 + seg(t, E('strike') + 0.05, E('strike') + 0.5) * 120, hop: Math.sin(Math.PI * seg(t, E('strike') + 0.05, E('strike') + 0.5)),
        pits: seg(t, E('heat6') - 0.3, E('heat6') + 0.3), crit: seg(t, L(7) - 0.3, E('never')) });
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const until = (k, b) => seg(t, E(k) - 0.15, E(k) + 0.2) * (1 - seg(t, b - 0.25, b));
    badge(ctx, 540, 470, 'LIGHTS OFF', C.cyan, until('lights', E('glows') - 0.1), 44);
    badge(ctx, 540, 470, 'STILL GLOWING', C.amber, until('glows', L(1)), 44);
    badge(ctx, 540, 470, 'SEE HEAT', C.amber, until('heat1', L(2)), 48);
    badge(ctx, 600, 440, 'LIKE LANTERNS', C.amber, until('lanterns', L(3)), 44);
    badge(ctx, 640, 900, 'COLD', C.cyan, until('cold', E('black') - 0.1), 48);
    badge(ctx, 640, 900, 'BLACK', C.cyan, until('black', L(4)), 48);
    badge(ctx, 540, 470, 'WARM FOOTPRINTS', C.amber, until('footprints', E('fade') - 0.1), 42);
    badge(ctx, 540, 470, 'FADING', C.coral, until('fade', L(5)), 46);
    badge(ctx, 540, 470, 'TINY SUN', C.amber, until('sun', L(6)), 50);
    badge(ctx, 540, 470, 'PIT VIPERS', C.cyan, until('vipers', E('strike') - 0.2), 46);
    badge(ctx, 540, 470, 'WARM PREY', C.amber, until('prey', E('darkness') - 0.05), 46);
    badge(ctx, 540, 470, 'TOTAL DARKNESS', C.cyan, until('darkness', L(7)), 44);
    badge(ctx, 540, 470, 'NEVER DARK', C.amber, seg(t, E('never') - 0.15, E('never') + 0.2), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
