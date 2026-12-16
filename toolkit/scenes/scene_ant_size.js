// Scene module: "Imagine you shrank to the size of an ant" — sets: moonlit kitchen → crumb boulder on the floor →
// table-edge fall (air slows you) → giant water drop that grabs → sugar grain lifted overhead.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Ant-sized, tonight', 'Crumbs are boulders', 'Falling? Fine.', 'Air slows you down', 'Water is a trap', 'Sticky like glue', 'Sugar suitcase', 'Strong for your size'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const FLOOR = 1150;

  // ---------- set A: moonlit kitchen ----------
  function kitchen(c, t, s) {
    c.save(); camera(c, s.z, s.cx, s.cy);
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#16263B');
    c.fillStyle = g; c.fillRect(-600, -400, W + 1200, FLOOR + 400);
    // window with moon
    c.fillStyle = '#081020'; rr(c, 110, 380, 300, 340, 12); c.fill();
    bloom(c, 300, 470, 260, '#CFE0F5', 0.35);
    c.fillStyle = '#E8EEF6'; c.beginPath(); c.arc(300, 470, 40, 0, 7); c.fill();
    c.strokeStyle = '#2A3A50'; c.lineWidth = 14; rr(c, 110, 380, 300, 340, 12); c.stroke();
    c.beginPath(); c.moveTo(260, 380); c.lineTo(260, 720); c.moveTo(110, 550); c.lineTo(410, 550); c.stroke();
    // moonlight patch on floor
    c.fillStyle = 'rgba(207,224,245,0.07)'; c.beginPath(); c.moveTo(110, 720); c.lineTo(410, 720); c.lineTo(620, FLOOR); c.lineTo(180, FLOOR); c.closePath(); c.fill();
    // counter + table
    c.fillStyle = '#22324A'; c.fillRect(640, 770, 330, 26); c.fillStyle = '#1A283C'; c.fillRect(660, 796, 22, FLOOR - 796); c.fillRect(928, 796, 22, FLOOR - 796);
    // fridge glow
    bloom(c, 930, 620, 300, C.amber, 0.18);
    // floor
    c.fillStyle = '#0F1828'; c.fillRect(-600, FLOOR, W + 1200, 900);
    c.fillStyle = hexA(C.amber, 0.18); c.fillRect(-600, FLOOR, W + 1200, 3);
    // a crumb on the floor (normal scale)
    c.fillStyle = '#B9874A'; c.beginPath(); c.arc(470, FLOOR - 5, 6, 0, 7); c.fill();
    const sc = s.scale;
    if (s.spark > 0) bloom(c, 380, FLOOR - 170 * sc - 20, 260, C.cyan, 0.5 * s.spark);
    figure(c, 380, FLOOR, { s: sc, body: C.coral, rim: C.cyan, rimSide: -1, t, look: 0.3, mood: s.mood, armL: [110, 95], armR: [70, 85] });
    c.restore();
  }

  // ---------- ant world: floor-level set ----------
  function antFloor(c, t, warm) {
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0A1322'); g.addColorStop(1, '#152438');
    c.fillStyle = g; c.fillRect(-600, -600, W + 1200, FLOOR + 600);
    // giant baseboard in the distance
    c.fillStyle = '#111D2E'; c.fillRect(-600, 640, W + 1200, 320);
    c.fillStyle = hexA(C.cyan, 0.08); c.fillRect(-600, 640, W + 1200, 4);
    bloom(c, 160, 380, 520, '#CFE0F5', 0.16);
    bloom(c, 900, 900, 420, C.amber, 0.12 * (warm ?? 1));
    // floorboards (huge at this size): a single seam and grain
    c.fillStyle = '#0F1828'; c.fillRect(-600, FLOOR, W + 1200, 900);
    c.fillStyle = hexA(C.amber, 0.22); c.fillRect(-600, FLOOR, W + 1200, 3);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-600, FLOOR + 120, W + 1200, 10);
    c.strokeStyle = 'rgba(242,178,92,0.06)'; c.lineWidth = 3;
    for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-600, FLOOR + 30 + k * 16); c.bezierCurveTo(200, FLOOR + 20 + k * 18, 600, FLOOR + 44 + k * 14, W + 600, FLOOR + 28 + k * 16); c.stroke(); }
  }
  // giant crumb boulder
  const CR = (() => { const r = mulberry(4); return Array.from({ length: 22 }, (_, k) => 1 + (r() - 0.5) * 0.28); })();
  const PORES = (() => { const r = mulberry(8); return Array.from({ length: 16 }, () => [(r() - 0.5) * 1.3, -r() * 0.9, 4 + r() * 12]); })();
  function crumb(c, x, y, R) {
    c.save(); c.translate(x, y);
    c.beginPath();
    for (let k = 0; k <= 22; k++) { const a = Math.PI + Math.PI * (k / 22); const rr2 = R * CR[k % 22]; const px = Math.cos(a) * rr2, py = Math.sin(a) * rr2 * 0.85; k ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.closePath();
    const g = c.createLinearGradient(-R, -R, R, 0); g.addColorStop(0, '#D9A45C'); g.addColorStop(0.5, '#9A6A36'); g.addColorStop(1, '#4A3018');
    c.fillStyle = g; c.fill();
    c.save(); c.clip();
    for (const [px, py, pr] of PORES) { c.fillStyle = 'rgba(40,24,10,0.45)'; c.beginPath(); c.ellipse(px * R, py * R, pr, pr * 0.7, 0, 0, 7); c.fill(); }
    c.strokeStyle = hexA(C.cyan, 0.5); c.lineWidth = 8; c.shadowColor = C.cyan; c.shadowBlur = 14;
    c.beginPath(); c.arc(-R * 0.1, 0, R * 1.02, Math.PI * 1.05, Math.PI * 1.45); c.stroke();
    c.restore();
    c.restore();
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.ellipse(x, y + 6, R * 1.05, 18, 0, 0, 7); c.fill();
  }
  // giant table edge (top-left) and leg
  function tableEdge(c) {
    const top = 520;
    c.fillStyle = '#25364E'; c.fillRect(-600, top, 1020, 60);
    c.fillStyle = hexA(C.amber, 0.35); c.fillRect(-600, top, 1020, 4);
    c.fillStyle = '#1A2A40'; c.fillRect(-600, top + 60, 1020, 26);
    c.fillStyle = '#18263A'; c.fillRect(250, top + 86, 120, FLOOR - top - 86);
    c.fillStyle = hexA(C.cyan, 0.12); c.fillRect(250, top + 86, 8, FLOOR - top - 86);
    return top;
  }
  // water drop: wobbling dome
  function drop(c, t, x, y, R, s) {
    const wob = s.wob;
    c.save(); c.translate(x, y);
    const k = 1 + 0.05 * wob * Math.sin(t * 7.5), kh = 1 / k;
    const dent = s.dent || 0;
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = Math.PI + Math.PI * i / 48;
      let rx = R * k, ry = R * 0.82 * kh;
      let px = Math.cos(a) * rx, py = Math.sin(a) * ry;
      // dent where the hand pushes in (left side, mid height)
      const da = Math.abs(a - Math.PI * 1.12);
      if (da < 0.35) px += dent * 40 * (1 - da / 0.35);
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    const g = c.createRadialGradient(-R * 0.3, -R * 0.55, R * 0.1, 0, -R * 0.3, R * 1.1);
    g.addColorStop(0, 'rgba(160,230,255,0.55)'); g.addColorStop(0.6, 'rgba(60,150,210,0.32)'); g.addColorStop(1, 'rgba(30,90,150,0.5)');
    c.fillStyle = g; c.fill();
    c.strokeStyle = hexA(C.cyan, 0.8); c.lineWidth = 5; c.shadowColor = C.cyan; c.shadowBlur = 20; c.stroke(); c.shadowBlur = 0;
    // highlight
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(-R * 0.38 * k, -R * 0.52 * kh, R * 0.16, R * 0.07, -0.6, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(R * 0.3 * k, -R * 0.2 * kh, R * 0.05, R * 0.03, -0.6, 0, 7); c.fill();
    c.restore();
    bloom(c, x, y - R * 0.4, R * 1.6, C.cyan, 0.12);
  }
  // sugar grain: faceted crystal block
  function sugar(c, x, y, S, glow) {
    c.save(); c.translate(x, y);
    const d = S * 0.32;
    c.fillStyle = '#DCE8F5'; c.beginPath(); c.moveTo(-S / 2, -S); c.lineTo(-S / 2 + d, -S - d * 0.6); c.lineTo(S / 2 + d, -S - d * 0.6); c.lineTo(S / 2, -S); c.closePath(); c.fill();
    c.fillStyle = '#8FA6C2'; c.beginPath(); c.moveTo(S / 2, -S); c.lineTo(S / 2 + d, -S - d * 0.6); c.lineTo(S / 2 + d, -d * 0.6); c.lineTo(S / 2, 0); c.closePath(); c.fill();
    const g = c.createLinearGradient(-S / 2, -S, S / 2, 0); g.addColorStop(0, '#F4F8FF'); g.addColorStop(1, '#A9BCD6');
    c.fillStyle = g; c.fillRect(-S / 2, -S, S, S);
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-S / 2 + 12, -S + 20); c.lineTo(-S / 2 + S * 0.45, -S * 0.45); c.stroke();
    c.restore();
    bloom(c, x, y - S / 2, S * 1.6, C.white, 0.18 * (glow ?? 1));
  }

  function draw(ctx, t) {
    const X = (k, d = 0.45) => seg(t, L(k) - d, L(k) + 0.05);
    const a = [1 - X(1), X(1) - X(2), X(2) - X(4), X(4) - X(6), X(6)];
    // ---- A: kitchen, shrink ----
    layer(ctx, clamp(a[0]), c => {
      const sh = ease(seg(t, E('shrank') + 0.2, E('ant') + 0.4));
      const scale = lerp(1, 0.07, sh);
      const z = lerp(1, 1.05, seg(t, 0, E('ant'))) * lerp(1, 5.5, ease(seg(t, E('tonight') - 0.2, L(1))));
      kitchen(c, t, { z, cx: lerp(540, 390, ease(seg(t, E('tonight') - 0.6, L(1)))), cy: lerp(860, 1120, ease(seg(t, E('tonight') - 0.6, L(1)))), scale,
        spark: seg(t, E('shrank'), E('shrank') + 0.3) * (1 - seg(t, E('ant') + 0.3, E('ant') + 0.9)), mood: t > E('ant') ? 'o' : 'flat' });
    });
    // ---- B: crumb boulder ----
    layer(ctx, clamp(a[1]), c => {
      c.save(); const z = lerp(1.12, 1.0, ease(seg(t, L(1) - 0.4, L(1) + 1.2))); camera(c, z, 540, 900);
      antFloor(c, t);
      const grow = out(seg(t, E('boulder') - 0.35, E('boulder') + 0.4));
      crumb(c, 690, FLOOR, lerp(150, 230, grow));
      figure(c, 300, FLOOR, { s: 0.82, body: C.coral, rim: C.cyan, rimSide: -1, t, look: 0.8, mood: t > E('boulder') - 0.1 ? 'o' : 'flat', armL: [110, 95], armR: [20, -10] });
      c.restore();
    });
    // ---- C: table-edge fall, air slows you ----
    layer(ctx, clamp(a[2]), c => {
      c.save(); const z = 1.0 + 0.04 * seg(t, L(2), L(4)); camera(c, z, 540, 860);
      antFloor(c, t, 0.6);
      const top = tableEdge(c);
      crumb(c, 820, FLOOR, 120);
      // figure path: walk to edge, slip, slow fall, land, walk away
      const fStart = E('fall') - 0.15, fEnd = E('walk') - 0.05;
      let x, y, rot = 0, mood = 'flat', step = 0, s = 0.66;
      if (t < E('slip')) { x = lerp(150, 330, ease(seg(t, L(2) - 0.3, E('slip')))); y = top; step = t * 9; }
      else if (t < fStart) { const p = seg(t, E('slip'), fStart); x = 330 + 70 * out(p); y = top + 20 * p * p; rot = 0.5 * out(p); mood = 'o'; }
      else if (t < fEnd) { const p = seg(t, fStart, fEnd); x = 400 + 60 * p; y = lerp(top + 20, FLOOR, p); rot = 0.5 + 0.4 * Math.sin(p * 3); mood = 'o'; }
      else if (t < L(3)) { const p = seg(t, fEnd, L(3)); x = 460 + 150 * ease(seg(t, E('walk'), L(3))); y = FLOOR; rot = 0.5 * (1 - out(seg(t, fEnd, fEnd + 0.25))); mood = 'smile'; step = t > E('walk') ? t * 9 : 0; }
      else {
        // line 3: hop off the crumb and drift down slowly, air pushing up
        const p0 = seg(t, L(3) - 0.2, E('slows')), p1 = seg(t, E('slows'), E('down') + 0.6);
        x = lerp(610, 760, out(p0)); y = FLOOR - 120 - 120 * Math.sin(Math.PI * p0 * 0.5) * (1 - p1) + 0 * p1;
        y = lerp(lerp(FLOOR, FLOOR - 240, out(p0)), FLOOR, ease(p1));
        x = lerp(x, 640, ease(p1)); mood = 'smile';
      }
      c.save(); c.translate(x, y); c.rotate(rot);
      figure(c, 0, 0, { s, body: C.coral, rim: C.cyan, rimSide: -1, t, look: 0.6, mood, step, armL: t > fStart && t < fEnd || t > L(3) ? [-150, -120] : [110, 95], armR: t > fStart && t < fEnd || t > L(3) ? [-30, -60] : [70, 85] });
      c.restore();
      // air streaks pushing up while falling
      const air = Math.max(seg(t, fStart, fStart + 0.3) * (1 - seg(t, fEnd - 0.2, fEnd)), seg(t, E('air') - 0.3, E('air')) * (1 - seg(t, E('down') + 0.5, L(4) - 0.4)));
      if (air > 0) {
        c.save(); c.globalAlpha = air; c.strokeStyle = C.cyan; c.lineWidth = 5; c.lineCap = 'round'; c.shadowColor = C.cyan; c.shadowBlur = 12;
        for (let k = 0; k < 6; k++) {
          const ox = (k - 2.5) * 34, ph = (t * 1.6 + k * 0.37) % 1;
          const yy = y + 60 - ph * 220;
          c.globalAlpha = air * Math.sin(Math.PI * ph);
          c.beginPath(); c.moveTo(x + ox, yy + 50); c.lineTo(x + ox, yy); c.stroke();
        }
        c.restore();
        if (t > L(3)) arrow(c, x, y + 120, x, y + 10, seg(t, E('slows') - 0.2, E('slows') + 0.3) * (1 - seg(t, E('down') + 0.5, L(4) - 0.4)), C.cyan);
      }
      c.restore();
    });
    // ---- D: water drop ----
    layer(ctx, clamp(a[3]), c => {
      c.save(); const z = lerp(1.0, 1.08, seg(t, L(4), L(6))); camera(c, z, 560, 900);
      antFloor(c, t);
      const reach = ease(seg(t, E('grabs') - 0.3, E('grabs') + 0.2));
      const pull = ease(seg(t, E('glue'), L(6) - 0.4));
      drop(c, t, 640, FLOOR, 260, { wob: 0.4 + 0.6 * seg(t, E('wobbles') - 0.2, E('wobbles') + 0.3), dent: reach * (1 - 0.6 * pull) });
      const fx = lerp(250, 300, reach) - 40 * pull * (0.5 + 0.5 * Math.sin(t * 6));
      const f = figure(c, fx, FLOOR, { s: 0.82, body: C.coral, rim: C.cyan, rimSide: 1, t, look: 0.8,
        mood: t > E('glue') ? 'worry' : (t > E('trap') ? 'o' : 'flat'), armL: [110, 95], armR: reach > 0 ? [lerp(70, -5, reach), lerp(85, 0, reach)] : [70, 85] });
      if (reach > 0.5) bloom(c, f.hand[0], f.hand[1], 120, C.cyan, 0.35 * reach);
      // stretchy water strand from hand back to the drop
      if (pull > 0.02) {
        c.save(); c.strokeStyle = 'rgba(120,200,240,0.6)'; c.lineWidth = 14 * (1 - 0.4 * pull); c.lineCap = 'round';
        c.beginPath(); c.moveTo(f.hand[0], f.hand[1]); c.quadraticCurveTo(f.hand[0] + 50, f.hand[1] + 10, 640 - 255, f.hand[1] + 6); c.stroke(); c.restore();
      }
      c.restore();
    });
    // ---- E: sugar grain lifted ----
    layer(ctx, clamp(a[4]), c => {
      c.save(); const z = lerp(1.08, 1.0, ease(seg(t, L(6) - 0.4, L(6) + 1.2))) * lerp(1, 0.94, seg(t, L(7), TL.duration)); camera(c, z, 540, 900);
      antFloor(c, t);
      bloom(c, 540, 760, 520, C.amber, 0.14);
      const lift = ease(seg(t, E('lift') - 0.15, E('head') + 0.1));
      const arms = lift > 0;
      const f = figure(c, 470, FLOOR, { s: 0.82, body: C.coral, rim: C.amber, rimSide: 1, t, look: arms ? 0 : 0.8, mood: arms ? 'smile' : 'o',
        armL: arms ? [lerp(110, -112, lift), lerp(95, -78, lift)] : [110, 95], armR: arms ? [lerp(70, -68, lift), lerp(85, -102, lift)] : [70, 85] });
      const S = 190, gx = lerp(720, 470, lift), gy = lerp(FLOOR, f.head[1] - 70, lift);
      sugar(c, gx, gy, S, 0.6 + 0.6 * seg(t, E('suitcase') - 0.2, E('suitcase') + 0.3));
      // suitcase outline ghost to show the size
      const sc = seg(t, E('suitcase') - 0.25, E('suitcase') + 0.2) * (1 - seg(t, E('lift') - 0.4, E('lift')));
      if (sc > 0) {
        c.save(); c.globalAlpha = sc; c.strokeStyle = C.amber; c.lineWidth = 5; c.setLineDash([16, 12]); c.shadowColor = C.amber; c.shadowBlur = 12;
        rr(c, 720 - 125, FLOOR - 200, 250, 200, 20); c.stroke(); rr(c, 720 - 40, FLOOR - 232, 80, 32, 10); c.stroke(); c.restore();
      }
      c.restore();
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // ---- badges ----
    const off = (k, v) => v * (1 - seg(t, L(k) - 0.25, L(k)));
    badge(ctx, 620, 960, 'ANT-SIZED', C.cyan, off(1, seg(t, E('ant') - 0.25, E('ant') + 0.1)), 46);
    badge(ctx, 690, 600, 'BOULDER', C.amber, off(2, seg(t, E('boulder') - 0.25, E('boulder') + 0.1)), 46);
    badge(ctx, 700, 420, 'NO SCRATCH', C.cyan, off(3, seg(t, E('scratch') - 0.25, E('scratch') + 0.1)), 42);
    badge(ctx, 700, 420, 'AIR SLOWS YOU', C.cyan, off(4, seg(t, E('air') - 0.25, E('air') + 0.1)), 40);
    badge(ctx, 640, 520, 'A TRAP', C.coral, off(5, seg(t, E('trap') - 0.25, E('trap') + 0.1)), 46);
    badge(ctx, 640, 520, 'LIKE GLUE', C.coral, off(6, seg(t, E('glue') - 0.25, E('glue') + 0.1)), 46);
    badge(ctx, 690, 560, 'SUITCASE-SIZED', C.amber, off(7, seg(t, E('suitcase') - 0.25, E('suitcase') + 0.1)), 40);
    badge(ctx, 720, 520, 'EASY', C.amber, seg(t, E('easily') - 0.25, E('easily') + 0.1), 50);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
