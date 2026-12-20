// Scene module: "Why your voice sounds weird on recordings" — sets: late-night bedroom studio (playback, cringe) →
// side-view head diagram (air path outside, bone path through the skull to the inner ear, "you hear" wave) →
// studio (mic catches only the air rings; two wave panels compare) → friend: "that's how you sound".
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Your recorded voice', 'Two paths', 'Through the air', 'Through your skull', 'Deeper, to you', 'Mic: air only', 'Thinner, higher', 'The voice we hear'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const AIR = C.cyan, BONE = C.amber, GROUND = 1150;
  const CITY = (() => { const r = mulberry(23); const a = []; let x = 130; while (x < 420) { const w = 26 + r() * 40; a.push([x, w, 60 + r() * 170, r()]); x += w + 4; } return a; })();

  // expanding arcs from (x, y) toward angle dir; spacing per, colour col
  function arcs(ctx, x, y, t, o) {
    if (o.a <= 0) return;
    const n = o.n || 5, per = o.per || 0.5, maxR = o.max || 300;
    for (let k = 0; k < n; k++) {
      const ph = ((t / per + k / n * n) % n) / n, R = 20 + ph * maxR;
      ctx.save(); ctx.globalAlpha = clamp((1 - ph) * o.a) * 0.9; ctx.strokeStyle = o.col; ctx.lineWidth = o.lw || 6; ctx.lineCap = 'round';
      ctx.shadowColor = o.col; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(x, y, R, o.dir - (o.spread || 0.6), o.dir + (o.spread || 0.6)); ctx.stroke(); ctx.restore();
    }
  }

  function wavePanel(ctx, x, y, w, h, label, col, kind, t, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a);
    const dy = (1 - out(a)) * 30;
    rr(ctx, x, y + dy, w, h, 26); ctx.fillStyle = hexA(C.badge, 0.92); ctx.fill();
    ctx.strokeStyle = hexA(col, 0.9); ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.font = `700 30px ${FONT}`; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, x + 26, y + dy + 34);
    ctx.beginPath(); ctx.rect(x + 16, y + dy + 56, w - 32, h - 70); ctx.clip();
    ctx.strokeStyle = col; ctx.lineWidth = kind === 'rich' ? 7 : 4; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.beginPath();
    const cy = y + dy + 56 + (h - 70) / 2, amp = (h - 80) / 2;
    for (let i = 0; i <= w - 32; i += 3) {
      const u = i / (w - 32), ph = u * Math.PI * 2;
      const v = kind === 'rich' ? 0.62 * Math.sin(ph * 2.2 - t * 6) + 0.28 * Math.sin(ph * 5 - t * 9) + 0.1 * Math.sin(ph * 11 - t * 14)
        : 0.45 * Math.sin(ph * 6.5 - t * 13) + 0.12 * Math.sin(ph * 14 - t * 21);
      const yy = cy + v * amp; i ? ctx.lineTo(x + 16 + i, yy) : ctx.moveTo(x + 16 + i, yy);
    }
    ctx.stroke(); ctx.restore();
  }

  // ---------- set A: studio ----------
  function studio(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#0E1A2C'); g.addColorStop(1, '#1A2A44');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // window with moon and city
    ctx.save(); rr(ctx, 120, 380, 310, 400, 14); ctx.clip();
    const wg = ctx.createLinearGradient(0, 380, 0, 780); wg.addColorStop(0, '#0A1426'); wg.addColorStop(1, '#22365A'); ctx.fillStyle = wg; ctx.fillRect(120, 380, 310, 400);
    bloom(ctx, 340, 470, 140, '#DDE8FF', 0.35); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(340, 470, 34, 0, 7); ctx.fill();
    for (const [x, w, h, r] of CITY) { ctx.fillStyle = '#0B1322'; ctx.fillRect(x, 780 - h, w, h); if (r > 0.4) { ctx.fillStyle = hexA(C.amber, 0.7); ctx.fillRect(x + 8, 790 - h, 6, 8); } }
    ctx.restore();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 14; rr(ctx, 120, 380, 310, 400, 14); ctx.stroke(); ctx.fillStyle = '#2A3A50'; ctx.fillRect(268, 380, 12, 400);
    // acoustic foam
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = 640 + c * 88, y = 360 + r * 88; rr(ctx, x, y, 80, 80, 10);
      ctx.fillStyle = (r + c) % 2 ? '#1E2E46' : '#24365220'; ctx.fill(); ctx.fillStyle = hexA('#33465F', 0.55); ctx.fill();
      ctx.fillStyle = hexA(C.ink, 0.35); for (let k = 0; k < 3; k++) ctx.fillRect(x + 10 + (r + c) % 2 * 0, y + 16 + k * 22, 60, 6);
    }
    // floor
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#1A2438'); fg.addColorStop(1, '#070D18');
    ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // desk
    ctx.fillStyle = '#2A3A50'; rr(ctx, 600, 960, 420, 26, 8); ctx.fill(); ctx.fillStyle = '#1C2A3E'; ctx.fillRect(630, 986, 20, GROUND - 986); ctx.fillRect(970, 986, 20, GROUND - 986);
    ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(600, 960, 420, 5);
    // lamp
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(950, 960); ctx.lineTo(930, 860); ctx.lineTo(880, 800); ctx.stroke();
    ctx.fillStyle = '#3A4A60'; ctx.beginPath(); ctx.moveTo(850, 770); ctx.lineTo(920, 790); ctx.lineTo(890, 850); ctx.lineTo(830, 830); ctx.closePath(); ctx.fill();
    bloom(ctx, 860, 850, 420, C.amber, 0.5); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(860, 842, 14, 0, 7); ctx.fill();
    // phone on a little stand
    const px = 700, py = 880;
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px, py + 40); ctx.lineTo(px - 24, 960); ctx.moveTo(px, py + 40); ctx.lineTo(px + 24, 960); ctx.stroke();
    rr(ctx, px - 30, py - 50, 60, 100, 10); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, px - 24, py - 44, 48, 88, 6); ctx.fillStyle = s.rec ? '#16324A' : '#122238'; ctx.fill();
    if (s.rec) { ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(px, py - 20, 9 + Math.sin(t * 6) * 1.5, 0, 7); ctx.fill(); }
    if (s.play) { ctx.fillStyle = AIR; ctx.beginPath(); ctx.moveTo(px - 8, py - 30); ctx.lineTo(px + 12, py - 20); ctx.lineTo(px - 8, py - 10); ctx.fill(); }
    ctx.strokeStyle = hexA(AIR, 0.8); ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const hh = 6 + Math.abs(Math.sin(t * 9 + i)) * 18 * (s.play || s.rec ? 1 : 0.2); ctx.beginPath(); ctx.moveTo(px - 15 + i * 6, py + 22 - hh / 2); ctx.lineTo(px - 15 + i * 6, py + 22 + hh / 2); ctx.stroke(); }
    bloom(ctx, px, py, 160 + 60 * s.catchA, AIR, 0.18 + 0.4 * s.catchA);
    // friend
    if (s.friend > 0) {
      ctx.globalAlpha = s.friend;
      figure(ctx, lerp(40, 150, out(s.friend)), GROUND, { s: 0.9, body: C.violet, rim: C.cyan, rimSide: -1, t, look: 0.8, mood: 'smile', armL: [120, 100], armR: [20, -40] });
      ctx.globalAlpha = 1;
    }
    // the man
    const f = figure(ctx, 400, GROUND, { s: 0.98, body: C.coral, rim: C.amber, rimSide: 1, t, look: s.look, mood: s.mood, armL: s.cringe ? [200, -60] : [110, 95], armR: s.cringe ? [-30, -120] : [60, 80], headTilt: s.cringe ? -6 : 0 });
    const mx = f.head[0] + 40, my = f.head[1] + 22;
    // bone glow inside his head
    if (s.bone > 0) { bloom(ctx, f.head[0], f.head[1], 150, BONE, 0.55 * s.bone * (0.75 + 0.25 * Math.sin(t * 8))); }
    arcs(ctx, mx, my, t, { a: s.talk, col: AIR, dir: 0.15, max: 300, per: 0.45, lw: 6 });
    arcs(ctx, px - 40, py - 10, t, { a: s.play, col: AIR, dir: Math.PI + 0.25, max: 240, per: 0.3, lw: 4, spread: 0.5 });
    ctx.restore();
  }

  // ---------- set B: head diagram ----------
  function diagram(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    const g = ctx.createRadialGradient(540, 820, 100, 540, 820, 1100); g.addColorStop(0, '#1A2C48'); g.addColorStop(1, '#0A1322');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // faint grid
    ctx.strokeStyle = hexA('#33465F', 0.25); ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 1600); ctx.stroke(); }
    for (let y = 300; y <= 1600; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const hx = 500, hy = 820, R = 250;
    // neck
    ctx.fillStyle = C.coral; rr(ctx, hx - 70, hy + 200, 140, 260, 40); ctx.fill();
    // head profile (facing right): skull circle + jaw + nose
    ctx.fillStyle = '#121C2C';
    ctx.beginPath(); ctx.arc(hx, hy, R, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx + 150, hy + 120); ctx.quadraticCurveTo(hx + 290, hy + 110, hx + 270, hy + 200); ctx.quadraticCurveTo(hx + 200, hy + 280, hx + 40, hy + 240); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx + 235, hy - 20); ctx.lineTo(hx + 300, hy + 60); ctx.lineTo(hx + 240, hy + 70); ctx.closePath(); ctx.fill();
    // skull bone band
    const bg = s.boneA;
    ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = mix('#2A3A50', '#B88442', bg); if (bg > 0) { ctx.shadowColor = BONE; ctx.shadowBlur = 30 * bg; }
    ctx.beginPath(); ctx.arc(hx, hy, R - 30, -2.9, 1.2); ctx.stroke(); ctx.restore();
    // rim light
    ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, R, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(hx - 10, hy + 4, R, 0, 7); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
    // eye + mouth
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(hx + 190, hy - 40, 10, 13, 0, 0, 7); ctx.fill();
    const mx = hx + 255, my = hy + 150;
    ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(mx - 10, my, 10, 7 + 5 * Math.abs(Math.sin(t * 9)) * s.talk, 0, 0, 7); ctx.stroke();
    // ear (outer) and inner ear spiral
    const ex = hx - 40, ey = hy + 20;
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex - 10, ey, 50, 1.9, 4.6, false); ctx.stroke();
    const ia = s.inner;
    ctx.save(); ctx.strokeStyle = mix('#3A4A60', '#FFD9A0', ia); ctx.lineWidth = 7; if (ia > 0) { ctx.shadowColor = BONE; ctx.shadowBlur = 24 * ia; }
    ctx.beginPath(); for (let k = 0; k < 60; k++) { const a = k * 0.2, r = 4 + k * 0.6; const x = ex + 60 + Math.cos(a) * r, y = ey - 10 + Math.sin(a) * r; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    if (ia > 0) bloom(ctx, ex + 60, ey - 10, 130, BONE, 0.45 * ia);
    // air path: rings out of the mouth + a dotted route around to the ear
    arcs(ctx, mx, my, t, { a: s.air, col: AIR, dir: 0.1, max: 260, per: 0.45, lw: 7 });
    if (s.route > 0) {
      ctx.save(); ctx.strokeStyle = AIR; ctx.lineWidth = 7; ctx.setLineDash([2, 22]); ctx.lineDashOffset = -t * 60; ctx.lineCap = 'round'; ctx.shadowColor = AIR; ctx.shadowBlur = 12; ctx.globalAlpha = s.route;
      ctx.beginPath(); ctx.moveTo(mx + 30, my + 20);
      const p = out(s.route);
      // curve below the jaw, round the back of the neck, up to the ear
      const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40 * p; const a = lerp(0.5, 3.05, u); pts.push([hx + 30 + Math.cos(a) * 380, hy + 60 + Math.sin(a) * 300]); }
      for (const q of pts) ctx.lineTo(q[0], q[1]);
      ctx.stroke(); ctx.restore();
      if (p > 0.97) arrow(ctx, hx - 340, hy + 90, ex - 70, ey + 10, seg(s.route, 0.97, 1) * 1, AIR);
    }
    // bone path: amber pulses travelling from the jaw through the skull to the inner ear
    if (s.bone > 0) {
      for (let k = 0; k < 6; k++) {
        const u = ((t * 0.9 + k / 6) % 1);
        const a = lerp(0.9, 2.95, u), rr2 = R - 30;
        // from jaw (angle ~0.9) along bone band toward ear
        const x = hx + Math.cos(-a + 1.8) * 0 + Math.cos(lerp(0.75, 0.15, 0) ) * 0;
        const px = lerp(mx - 40, ex + 60, u), py = lerp(my - 20, ey - 10, u) - Math.sin(u * Math.PI) * 60;
        ctx.globalAlpha = s.bone * Math.sin(u * Math.PI); bloom(ctx, px, py, 60, BONE, 0.7); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, R - 16, 0, 7); ctx.clip();
      for (let k = 0; k < 4; k++) { const ph = ((t / 0.7 + k) % 4) / 4; ctx.globalAlpha = (1 - ph) * s.bone * 0.6; ctx.strokeStyle = BONE; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(mx - 60, my - 30, 30 + ph * 340, 0, 7); ctx.stroke(); }
      ctx.restore(); ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aDiag = seg(t, L(1) - 0.45, L(1) + 0.1) * (1 - seg(t, L(5) - 0.45, L(5) + 0.1));
    const sec = t < L(5) ? 0 : 1;
    const st = {
      z: sec === 0 ? lerp(1.0, 1.08, ease(seg(t, 0, L(1)))) : (t < L(7) ? lerp(1.02, 1.1, ease(seg(t, L(5), L(7)))) : lerp(1.0, 0.96, ease(seg(t, L(7) - 0.4, L(7) + 0.6)))),
      px: t >= L(7) - 0.4 ? lerp(0, 60, ease(seg(t, L(7) - 0.4, L(7) + 0.6))) : 0,
      rec: sec === 1 && t < L(6) - 0.2, play: sec === 0 ? seg(t, E('recording') - 0.3, E('recording') + 0.2) : (t > L(6) - 0.2 && t < L(7) ? 1 : 0),
      talk: sec === 1 && t < L(6) - 0.3 ? seg(t, L(5) - 0.2, L(5) + 0.3) : 0,
      bone: sec === 1 && t < L(6) - 0.3 ? seg(t, E('mic'), E('mic') + 0.5) : 0,
      catchA: sec === 1 && t < L(6) - 0.3 ? seg(t, E('airpart') - 0.3, E('airpart') + 0.2) : 0,
      cringe: (sec === 0 && t > E('recording') + 0.2) || (t > E('thinner') - 0.2 && t < L(7) + 0.4),
      friend: t > L(7) - 0.4 ? seg(t, L(7) - 0.4, L(7) + 0.4) : 0,
      look: t > L(7) + 0.4 ? -0.7 : 0.7,
      mood: t > E('along') - 0.6 ? 'smile' : t > L(7) + 0.4 ? 'o' : (sec === 0 && t > E('recording') + 0.2) || t > E('thinner') - 0.2 ? 'worry' : 'flat'
    };
    if (aDiag < 1) studio(ctx, t, st);
    layer(ctx, aDiag, c => diagram(c, t, {
      z: lerp(1.1, 1.18, ease(seg(t, L(1), L(5)))),
      talk: 1, air: seg(t, E('air') - 0.3, E('air') + 0.3) * (1 - 0.6 * seg(t, E('bones') - 0.3, E('bones') + 0.3)) + 0.4 * seg(t, L(1), L(1) + 0.5) * (1 - seg(t, E('air') - 0.3, E('air'))),
      route: seg(t, E('air') - 0.1, E('everyone2') + 0.3),
      bone: seg(t, E('bones') - 0.3, E('bones') + 0.4), boneA: seg(t, E('bones') - 0.3, E('skull') + 0.3),
      inner: seg(t, E('inner') - 0.3, E('inner') + 0.3)
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, 'PLAYBACK...', C.cyan, off(1, on('recording')) * (1 - seg(t, E('real') - 0.4, E('real') - 0.2)), 46);
    badge(ctx, 540, 470, 'THE REAL YOU', C.coral, off(1, on('real', 0.25)), 50);
    badge(ctx, 540, 470, 'TWO WAYS IN', C.white, off(2, on('two')), 48);
    badge(ctx, 260, 1460, 'AIR', AIR, off(5, on('air')), 50);
    badge(ctx, 760, 1460, 'BONE', BONE, off(5, on('bones', 0.25)), 50);
    badge(ctx, 540, 470, 'INNER EAR', BONE, off(4, on('inner')), 48);
    wavePanel(ctx, 300, 380, 480, 200, 'YOU HEAR', BONE, 'rich', t, off(5, seg(t, E('deep') - 0.3, E('deep') + 0.2)));
    badge(ctx, 540, 470, 'AIR ONLY', AIR, off(6, on('airpart')), 50);
    // compare panels during line 6
    const cmp = off(7, seg(t, L(6) - 0.2, L(6) + 0.3));
    wavePanel(ctx, 60, 380, 460, 190, 'IN YOUR HEAD', BONE, 'rich', t, cmp);
    wavePanel(ctx, 560, 380, 460, 190, 'RECORDING', AIR, 'thin', t, cmp * seg(t, E('thinner') - 0.3, E('thinner') + 0.1));
    badge(ctx, 300, 1460, 'THINNER', AIR, off(7, on('thinner')), 46);
    badge(ctx, 780, 1460, 'HIGHER', AIR, off(7, on('higher')), 46);
    badge(ctx, 540, 470, 'EVERYONE ELSE', C.violet, on('everyone') * (1 - seg(t, E('along') - 0.4, E('along') - 0.2)), 46);
    badge(ctx, 540, 470, 'ALL ALONG', C.amber, on('along', 0.25), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
