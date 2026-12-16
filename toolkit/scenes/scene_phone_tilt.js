// Scene module: "How your phone knows which way is up" — sets: late-night sofa with a big floating phone →
// inside the accelerometer (weight on springs, comb fingers, gaps, charge, three axes) → sofa again (screen spins, steps).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Which way is up?', 'A tiny chip', 'A weight on springs', 'Comb fingers', 'Gravity pulls', 'Tilt = sag', 'Gaps change', 'Charge changes', 'Three directions', 'That way is down', 'Shake = steps'];
  HEAD[5] = 'Tilt it, it sags'; HEAD[10] = 'Shake it: steps';
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const FLOOR = 1150;

  // ---------- set A: sofa at night ----------
  function room(c, t) {
    const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0C1526'); g.addColorStop(1, '#16263B');
    c.fillStyle = g; c.fillRect(-400, -400, W + 800, FLOOR + 400);
    // lamp
    c.fillStyle = '#2A3A50'; c.fillRect(66, 640, 10, FLOOR - 640); c.fillRect(40, FLOOR - 10, 62, 10);
    c.fillStyle = '#3A2C1C'; c.beginPath(); c.moveTo(30, 640); c.lineTo(112, 640); c.lineTo(96, 570); c.lineTo(46, 570); c.closePath(); c.fill();
    bloom(c, 71, 640, 520, C.amber, 0.42); bloom(c, 71, 610, 120, '#FFE2A8', 0.5);
    // sofa
    c.fillStyle = '#22324A'; rr(c, 120, 900, 420, 180, 30); c.fill();
    c.fillStyle = '#2A3A50'; rr(c, 110, 1010, 460, 110, 26); c.fill();
    c.fillStyle = '#1A283C'; c.fillRect(140, 1120, 18, 30); c.fillRect(520, 1120, 18, 30);
    c.fillStyle = hexA(C.amber, 0.2); c.fillRect(110, 1010, 460, 3);
    // floor
    c.fillStyle = '#0F1828'; c.fillRect(-400, FLOOR, W + 800, 900);
    c.fillStyle = hexA(C.amber, 0.2); c.fillRect(-400, FLOOR, W + 800, 3);
  }
  // big floating phone; rot (rad), screen content rotation cr (rad, relative to phone), inner = board view amount
  function bigPhone(c, t, x, y, s) {
    const pw = 270, ph = 500;
    c.save(); c.translate(x, y); c.rotate(s.rot || 0);
    c.shadowColor = hexA(C.cyan, 0.5); c.shadowBlur = 40;
    rr(c, -pw / 2, -ph / 2, pw, ph, 38); c.fillStyle = '#121C2C'; c.fill(); c.shadowBlur = 0;
    c.strokeStyle = hexA(C.white, 0.7); c.lineWidth = 6; c.stroke();
    // screen
    c.save(); rr(c, -pw / 2 + 16, -ph / 2 + 16, pw - 32, ph - 32, 26); c.clip();
    const sg = c.createLinearGradient(0, -ph / 2, 0, ph / 2); sg.addColorStop(0, '#13355A'); sg.addColorStop(1, '#0B1E36');
    c.fillStyle = sg; c.fillRect(-pw, -ph, 2 * pw, 2 * ph);
    // content (a moon over hills) that stays upright via cr
    c.save(); c.rotate(s.cr || 0);
    c.fillStyle = '#E8EEF6'; c.beginPath(); c.arc(40, -80, 34, 0, 7); c.fill(); bloom(c, 40, -80, 120, '#CFE0F5', 0.3);
    c.fillStyle = '#1D3B2E'; c.beginPath(); c.moveTo(-200, 60); c.quadraticCurveTo(-60, -20, 40, 50); c.quadraticCurveTo(120, 0, 220, 40); c.lineTo(220, 300); c.lineTo(-200, 300); c.closePath(); c.fill();
    c.fillStyle = hexA(C.white, 0.85); rr(c, -80, 110, 160, 16, 8); c.fill(); c.fillStyle = hexA(C.white, 0.4); rr(c, -60, 140, 120, 12, 6); c.fill();
    c.restore();
    // board view (inside the phone)
    const iv = s.inner || 0;
    if (iv > 0) {
      c.globalAlpha = iv; c.fillStyle = '#0D2A22'; c.fillRect(-pw, -ph, 2 * pw, 2 * ph);
      c.strokeStyle = hexA(C.teal, 0.5); c.lineWidth = 3;
      for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(-pw / 2, -200 + k * 50); c.lineTo(-30, -200 + k * 50); c.lineTo(-10, -180 + k * 50); c.lineTo(pw / 2, -180 + k * 50); c.stroke(); }
      c.fillStyle = '#18263A'; rr(c, -90, 120, 70, 120, 8); c.fill(); rr(c, 20, -220, 90, 60, 8); c.fill();
      // the accelerometer chip
      const cg = s.chipGlow || 0;
      bloom(c, 30, 20, 160, C.amber, 0.5 * cg);
      c.fillStyle = '#0B111B'; rr(c, 6, -4, 48, 48, 6); c.fill();
      c.strokeStyle = hexA(C.amber, 0.4 + 0.6 * cg); c.lineWidth = 4; c.shadowColor = C.amber; c.shadowBlur = 16 * cg; c.stroke(); c.shadowBlur = 0;
      c.globalAlpha = 1;
    }
    c.restore();
    c.restore();
  }

  // ---------- set B: inside the accelerometer ----------
  const MF = [-72, -24, 24, 72], FF = [-96, -48, 0, 48, 96];
  function spring(c, x, y1, y2, n, w) {
    c.beginPath(); c.moveTo(x, y1);
    for (let k = 1; k < n; k++) c.lineTo(x + (k % 2 ? w : -w), lerp(y1, y2, k / n));
    c.lineTo(x, y2); c.stroke();
  }
  function mems(c, t, s) {
    // s: rot, gx, gy (mass offset in frame coords), combA, springA, gapHL (0..1), charge (0..1), sw (side weights)
    c.save(); c.translate(540, 760); c.rotate(s.rot || 0);
    // frame (substrate)
    c.fillStyle = '#121E30'; rr(c, -340, -280, 680, 560, 30); c.fill();
    c.strokeStyle = hexA(C.cyan, 0.45); c.lineWidth = 5; c.shadowColor = C.cyan; c.shadowBlur = 14; c.stroke(); c.shadowBlur = 0;
    c.fillStyle = '#0B1422'; rr(c, -310, -250, 620, 500, 22); c.fill();
    // anchors
    c.fillStyle = '#2A3A50'; c.fillRect(-40, -250, 80, 26); c.fillRect(-40, 224, 80, 26);
    const mx = s.gx || 0, my = s.gy || 0;
    // springs
    if (s.springA > 0) {
      c.save(); c.globalAlpha = s.springA; c.strokeStyle = C.cyan; c.lineWidth = 6; c.lineJoin = 'round'; c.shadowColor = C.cyan; c.shadowBlur = 12;
      for (const sx of [-22, 22]) { spring(c, sx + mx * 0.5, -224, -90 + my, 9, 14); spring(c, sx + mx * 0.5, 90 + my, 224, 9, 14); }
      c.restore();
    }
    // fixed comb fingers (from side walls)
    const ca = s.combA || 0;
    if (ca > 0) {
      c.save(); c.globalAlpha = ca;
      for (const sd of [-1, 1]) {
        c.fillStyle = '#2A3A50'; c.fillRect(sd < 0 ? -310 : 284, -118, 26, 236);
        for (const fy of FF) {
          c.fillStyle = '#3B5170';
          const x0 = sd < 0 ? -284 : 284 - 150 * ca;
          c.fillRect(x0, fy - 6, 150 * ca, 12);
        }
      }
      c.restore();
    }
    // gap highlights: for each moving finger, gap above / below
    const hl = s.gapHL || 0, ch = s.charge || 0;
    if (ca > 0) {
      for (const sd of [-1, 1]) {
        for (const fy of MF) {
          const y = fy + my;
          // neighbours: fixed fingers at fy-22 and fy+22 -> gaps
          const above = (y - 6) - (fy - 24 + 6), below = (fy + 24 - 6) - (y + 6);
          const x0 = sd < 0 ? -230 : 80, x1 = x0 + 150;
          if (hl > 0) {
            c.fillStyle = hexA(C.cyan, 0.55 * hl); c.fillRect(x0 + 40, fy - 18, 70, Math.max(0, above));
            c.fillStyle = hexA(C.coral, 0.95 * hl); c.fillRect(x0 + 40, y + 6, 70, Math.max(0, below));
          }
          if (ch > 0) {
            // charge sparks where the gap is small (below)
            const n = 4;
            for (let k = 0; k < n; k++) {
              const px = x0 + 30 + k * 30, fl = 0.5 + 0.5 * Math.sin(t * 9 + k + fy);
              c.fillStyle = hexA(C.amber, ch * fl); c.beginPath(); c.arc(px, fy + 18, 4, 0, 7); c.fill();
            }
          }
        }
      }
    }
    // the moving weight (proof mass) with its fingers
    c.save(); c.translate(mx, my);
    if (ca > 0) {
      c.fillStyle = C.mustard;
      for (const sd of [-1, 1]) for (const fy of MF) { const x0 = sd < 0 ? -110 - 150 * ca : 110; c.fillRect(x0, fy - 6, 150 * ca, 12); }
    }
    bloom(c, 0, 0, 240, C.amber, 0.25 + 0.15 * (s.massGlow || 0));
    c.fillStyle = C.mustard; rr(c, -110, -90, 220, 180, 18); c.fill();
    c.save(); rr(c, -110, -90, 220, 180, 18); c.clip();
    c.strokeStyle = C.cyan; c.lineWidth = 7; c.shadowColor = C.cyan; c.shadowBlur = 10; rr(c, -116, -86, 220, 180, 18); c.stroke(); c.restore();
    // little face so it reads as a character
    ion(c, 0, 4, 46, { body: C.mustard, rim: C.cyan, t, look: Math.sin(t * 0.7) * 0.4, glowA: 0, mood: s.worry ? 'worry' : undefined });
    c.restore();
    c.restore();
  }

  function draw(ctx, t) {
    const X = (k, d = 0.45) => seg(t, L(k) - d, L(k) + 0.05);
    const aA = 1 - X(2) + X(9), aB = X(2) - X(9);
    // -------- set A: sofa --------
    layer(ctx, clamp(aA), c => {
      const late = t > L(8);
      const z = late ? lerp(1.04, 1.0, seg(t, L(9), L(10))) : lerp(1, 1.06, seg(t, 0, L(2)));
      c.save(); camera(c, z, 540, 960);
      room(c, t);
      // the person
      if (!late || t < L(10) - 0.2) {
        figure(c, 300, 1060, { pose: 'sit', face: 1, body: C.violet, rim: C.amber, rimSide: -1, t, look: 0.8, mood: late ? 'smile' : (t > E('know') ? 'o' : 'flat'), armL: [110, 95], armR: [10, -40], holdPhone: true });
      } else {
        // standing and walking in place for the step count
        const w = t > E('steps') - 0.6 ? t * 9 : (t > E('shake') ? 0 : 0);
        const shake = t > E('shake') - 0.1 && t < E('swings') + 0.6 ? Math.sin(t * 40) * 10 : 0;
        figure(c, 300, FLOOR, { body: C.violet, rim: C.amber, rimSide: -1, t, look: 0.6, mood: 'smile', armL: [110, 95], armR: [-20 + shake, -60 + shake], holdPhone: true, step: w });
        // footprints
        const fp = seg(t, E('steps') - 0.4, TL.duration);
        for (let k = 0; k < 5; k++) {
          const a = clamp(fp * 6 - k);
          if (a <= 0) continue;
          bloom(c, 420 + k * 90, FLOOR + 40 + (k % 2) * 30, 60, C.cyan, 0.4 * a);
          c.fillStyle = hexA(C.cyan, 0.8 * a); c.beginPath(); c.ellipse(420 + k * 90, FLOOR + 40 + (k % 2) * 30, 22, 11, 0, 0, 7); c.fill();
        }
      }
      // big phone
      let rot = 0, cr = 0, inner = 0, chipGlow = 0, px = 700, py = 620;
      if (!late) {
        rot = -Math.PI / 2 * ease(seg(t, E('sideways') - 0.1, E('sideways') + 0.8)) * (1 - ease(seg(t, L(1) - 0.4, L(1) + 0.2)));
        cr = 0;
        inner = ease(seg(t, E('chip') - 0.3, E('chip') + 0.3));
        chipGlow = seg(t, E('accel') - 0.3, E('accel') + 0.2);
      } else if (t < L(10) - 0.2) {
        // line 9: phone turns sideways; content spins to match on "spins"
        rot = -Math.PI / 2 * ease(seg(t, L(9) - 0.2, E('points') + 0.3));
        cr = Math.PI / 2 * ease(seg(t, E('spins') - 0.1, E('spins') + 0.5));
      } else {
        const sh = t < E('swings') + 0.6 ? Math.sin(t * 40) * 0.08 * seg(t, E('shake') - 0.1, E('shake')) : 0;
        rot = sh;
      }
      const zin = !late ? ease(seg(t, E('accel') + 0.2, L(2) + 0.1)) : 0;
      c.save(); c.translate(px, py); c.scale(1 + 0.25 * zin, 1 + 0.25 * zin); c.translate(-px, -py);
      bigPhone(c, t, px, py, { rot, cr, inner, chipGlow });
      c.restore();
      // gravity arrow on line 9
      if (late && t < L(10) - 0.2) arrow(c, 700, 940, 700, 1080, seg(t, E('down9') - 0.25, E('down9') + 0.25), C.amber);
      // swinging mini-weight inset on line 10
      if (t > L(10) - 0.2) {
        const a = seg(t, E('swings') - 0.3, E('swings'));
        if (a > 0) {
          c.save(); c.globalAlpha = a; c.translate(700, 620);
          const sw = Math.sin(t * 9) * 28;
          c.strokeStyle = C.cyan; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -120); c.lineTo(sw * 0.5, -40 + sw * 0); c.stroke();
          ion(c, sw, 0, 40, { body: C.mustard, rim: C.cyan, t, glowA: 0.3 });
          c.restore();
        }
      }
      c.restore();
    });
    // -------- set B: inside the chip --------
    layer(ctx, clamp(aB), c => {
      const g = c.createRadialGradient(540, 760, 60, 540, 800, 1100); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#060B14');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      // camera: push in to the left comb on line 6-7, back out for line 8
      const zc = ease(seg(t, L(6) - 0.3, L(6) + 0.6)) * (1 - ease(seg(t, L(8) - 0.4, L(8) + 0.3)));
      const tilt = ease(seg(t, E('tilt') - 0.1, E('sags') + 0.3)) * (1 - ease(seg(t, L(6) - 0.35, L(6) + 0.35)));
      const rot = -0.42 * tilt;
      // gravity sag in frame coords
      const gOn = ease(seg(t, E('gravity') - 0.2, E('down4') + 0.3));
      const sag = 10 * gOn;
      let gx = sag * Math.sin(-rot) * 2.2, gy = sag * Math.cos(rot);
      if (t > L(6) - 0.3 && t < L(8)) { gy = 7 * gOn; gx = 0; }   // clear sag while zoomed on the gaps
      const jit = t > L(8) ? Math.sin(t * 23) * 3 : 0;
      c.save(); camera(c, lerp(1, 1.8, zc), lerp(540, 390, zc), lerp(960, 770, zc));
      mems(c, t, {
        rot, gx: gx + jit, gy: gy + jit * 0.6,
        springA: seg(t, E('springs') - 0.4, E('springs') + 0.2),
        combA: ease(seg(t, E('comb') - 0.2, E('comb') + 0.8)),
        gapHL: seg(t, E('shrink') - 0.3, E('shrink') + 0.2) * (1 - seg(t, L(8) - 0.3, L(8))),
        charge: seg(t, E('charge') - 0.3, E('charge') + 0.3) * (1 - seg(t, L(8) - 0.3, L(8))),
        massGlow: seg(t, E('weight') - 0.3, E('weight') + 0.2),
      });
      c.restore();
      // gravity arrow (world down)
      const ga = seg(t, E('gravity') - 0.25, E('gravity') + 0.3) * (1 - seg(t, L(6) - 0.4, L(6) - 0.1));
      arrow(c, 130, 640, 130, 880, ga, C.coral);
      // charge meter
      const cm = seg(t, E('measures') - 0.3, E('measures') + 0.1) * (1 - seg(t, L(8) - 0.3, L(8)));
      meter(c, 370, 1135, 340, 0.35 + 0.35 * ease(seg(t, E('measures'), E('measures') + 1.2)) + 0.03 * Math.sin(t * 13), C.amber, cm);
      // three axes on line 8
      const ax = seg(t, E('three') - 0.3, E('three') + 0.5) * (1 - seg(t, L(9) - 0.5, L(9)));
      if (ax > 0) {
        const p = out(ax);
        arrow(c, 540, 760, 540 + 330 * p, 760, ax, C.cyan);
        arrow(c, 540, 760, 540, 760 - 270 * p, ax, C.amber);
        arrow(c, 540, 760, 540 - 230 * p, 760 + 200 * p, ax, C.coral);
        c.save(); c.globalAlpha = ax; c.font = `700 48px ${FONT}`; c.fillStyle = C.white; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('X', 540 + 365 * p, 760); c.fillText('Y', 540, 760 - 305 * p); c.fillText('Z', 540 - 262 * p, 760 + 232 * p); c.restore();
        // "hundreds a second" pulses
        const hz = seg(t, E('hundreds') - 0.2, E('hundreds') + 0.2);
        if (hz > 0) for (let k = 0; k < 3; k++) { const ph = (t * 3 + k / 3) % 1; c.save(); c.globalAlpha = hz * (1 - ph) * 0.8; c.strokeStyle = C.cyan; c.lineWidth = 5; c.beginPath(); c.arc(540, 760, 120 + ph * 260, 0, 7); c.stroke(); c.restore(); }
      }
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // -------- badges --------
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    badge(ctx, 700, 960, 'HOW?', C.cyan, off(1, seg(t, E('know') - 0.25, E('know') + 0.1)), 50);
    badge(ctx, 610, 1010, 'ACCELEROMETER', C.amber, off(2, seg(t, E('accel') - 0.25, E('accel') + 0.1)), 40);
    badge(ctx, 540, 400, 'WEIGHT', C.amber, off(2, 1) * 0 + seg(t, E('weight') - 0.25, E('weight') + 0.1) * (1 - seg(t, E('springs') - 0.35, E('springs') - 0.15)), 44);
    badge(ctx, 540, 400, 'SPRINGS', C.cyan, off(3, seg(t, E('springs') - 0.25, E('springs') + 0.1)), 44);
    badge(ctx, 540, 400, 'COMB FINGERS', C.mustard, off(4, seg(t, E('comb') - 0.25, E('comb') + 0.1)), 42);
    badge(ctx, 540, 400, 'GRAVITY', C.coral, off(5, seg(t, E('gravity') - 0.25, E('gravity') + 0.1)), 44);
    badge(ctx, 540, 400, 'TILT', C.cyan, off(6, seg(t, E('tilt') - 0.25, E('tilt') + 0.1)) * (1 - seg(t, E('sags') - 0.35, E('sags') - 0.15)), 46);
    badge(ctx, 540, 400, 'SAGS', C.amber, off(6, seg(t, E('sags') - 0.25, E('sags') + 0.1)), 46);
    badge(ctx, 380, 400, 'SHRINK', C.coral, off(7, seg(t, E('shrink') - 0.25, E('shrink') + 0.1)), 42);
    badge(ctx, 700, 400, 'GROW', C.cyan, off(7, seg(t, E('grow') - 0.25, E('grow') + 0.1)), 42);
    badge(ctx, 540, 400, 'CHARGE', C.amber, off(8, seg(t, E('charge') - 0.25, E('charge') + 0.1)), 46);
    badge(ctx, 540, 1100, '3 DIRECTIONS', C.cyan, off(9, seg(t, E('three') - 0.25, E('three') + 0.1)) * (1 - seg(t, E('hundreds') - 0.35, E('hundreds') - 0.15)), 42);
    badge(ctx, 540, 1100, 'HUNDREDS A SECOND', C.amber, off(9, seg(t, E('hundreds') - 0.25, E('hundreds') + 0.1)), 36);
    badge(ctx, 560, 400, "THAT'S DOWN", C.amber, off(10, seg(t, E('down9') - 0.25, E('down9') + 0.1)), 44);
    badge(ctx, 400, 420, 'SWINGS', C.mustard, seg(t, E('swings') - 0.25, E('swings') + 0.1) * (1 - seg(t, E('steps') - 0.35, E('steps') - 0.15)), 44);
    badge(ctx, 400, 420, 'STEPS', C.cyan, seg(t, E('steps') - 0.25, E('steps') + 0.1), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
