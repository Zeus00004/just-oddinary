// Scene module: "Why ice floats (and why it matters)" — sets: two tanks, molecule lattice, frozen lake at night.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Ice breaks the rule', 'A roomy hexagon', 'Full of gaps', 'Frozen from the top', 'A lid of ice', 'Safe below', 'If ice sank...'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const STARS = (() => { const r = mulberry(5); return Array.from({ length: 90 }, () => [r() * W, 330 + r() * 440, 0.8 + r() * 2, r() * 6]); })();
  // honeycomb lattice for the molecules
  const LAT = (() => {
    const a = 78, pts = [], cen = [];
    for (let j = -1; j < 8; j++) for (let i = -1; i < 7; i++) {
      const cx = 180 + i * a * Math.sqrt(3) + (j % 2 ? a * Math.sqrt(3) / 2 : 0), cy = 440 + j * a * 1.5;
      if (cx > 120 && cx < 900 && cy > 420 && cy < 1110) cen.push([cx, cy]);
      for (let k = 0; k < 6; k++) {
        const x = cx + a * Math.cos(Math.PI / 6 + k * Math.PI / 3), y = cy + a * Math.sin(Math.PI / 6 + k * Math.PI / 3);
        if (x < 150 || x > 890 || y < 430 || y > 1100) continue;
        if (!pts.some(p => Math.hypot(p[0] - x, p[1] - y) < 5)) pts.push([x, y]);
      }
    }
    const r = mulberry(9);
    const mol = pts.map(p => ({ p, q: [170 + r() * 700, 440 + r() * 640], ph: r() * 6, v: 0.6 + r() }));
    const links = [];
    for (let i = 0; i < pts.length; i++) for (let k = i + 1; k < pts.length; k++) if (Math.abs(Math.hypot(pts[i][0] - pts[k][0], pts[i][1] - pts[k][1]) - a) < 4) links.push([i, k]);
    return { mol, links, cen, a };
  })();
  const FISH = [[0, 980, 1, C.coral], [0.35, 1060, -1, C.mustard], [0.6, 920, 1, C.teal], [0.8, 1110, -1, C.coral]];
  const CHUNKS = (() => { const r = mulberry(13); return Array.from({ length: 16 }, (_, i) => ({ x: 130 + r() * 800, w: 60 + r() * 70, d: i / 16, rot: r() - 0.5 })); })();

  // ---------- set A: two tanks ----------
  function tanks(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, -40);
    const bg = ctx.createLinearGradient(0, 300, 0, 1300); bg.addColorStop(0, '#0C1628'); bg.addColorStop(1, '#16263B'); ctx.fillStyle = bg; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 380, 700, C.amber, 0.18);
    ctx.fillStyle = '#121C2E'; ctx.fillRect(-600, 1130, W + 1200, 900); ctx.fillStyle = hexA(C.amber, 0.15); ctx.fillRect(-600, 1130, W + 1200, 4);
    const tk = (x0, liq, liqTop, drawObj) => {
      const w = 360, y0 = 540, h = 580;
      ctx.save(); rr(ctx, x0, y0, w, h, 26); ctx.clip();
      ctx.fillStyle = 'rgba(160,200,240,0.05)'; ctx.fillRect(x0, y0, w, h);
      const lg = ctx.createLinearGradient(0, liqTop, 0, y0 + h); lg.addColorStop(0, hexA(liq, 0.55)); lg.addColorStop(1, hexA(liq, 0.85));
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x0, liqTop); for (let x = x0; x <= x0 + w; x += 12) ctx.lineTo(x, liqTop + Math.sin(x * 0.04 + t * 2) * 4); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(x0, y0 + h); ctx.fill();
      drawObj(x0, w, liqTop, y0 + h);
      ctx.restore();
      ctx.strokeStyle = hexA(C.white, 0.45); ctx.lineWidth = 6; rr(ctx, x0, y0, w, h, 26); ctx.stroke();
      ctx.fillStyle = hexA(C.white, 0.08); ctx.fillRect(x0 + 24, y0 + 20, 14, h - 40);
    };
    // left: an ordinary solid sinks
    tk(130, '#B0703A', 660, (x0, w, top, bot) => {
      const y = lerp(560, bot - 130, ease(seg(t, s.sink - 0.4, s.sink + 1.0)));
      rr(ctx, x0 + w / 2 - 70, y, 140, 120, 14); ctx.fillStyle = C.mustard; ctx.fill();
      ctx.strokeStyle = hexA('#FFF0C8', 0.5); ctx.lineWidth = 4; ctx.stroke();
    });
    // right: ice floats
    tk(590, '#2D6FA8', 660, (x0, w, top) => {
      const y = lerp(540, top - 14, out(seg(t, 0.2, 1.2))) + Math.sin(t * 2) * 5;
      ctx.save(); rr(ctx, x0 + w / 2 - 70, y, 140, 120, 14); ctx.fillStyle = 'rgba(200,240,255,0.55)'; ctx.fill();
      ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
      bloom(ctx, x0 + w / 2, y + 60, 160, C.cyan, 0.35 * s.iceGlow);
    });
    ctx.restore();
  }

  // ---------- set B: molecules ----------
  function molecules(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, -70);
    const bg = ctx.createRadialGradient(540, 760, 50, 540, 760, 900); bg.addColorStop(0, '#16304E'); bg.addColorStop(1, '#0A1424'); ctx.fillStyle = bg; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const lock = s.lock, spread = s.spread;
    const P = m => {
      const jx = Math.sin(t * 2.6 * m.v + m.ph) * 30, jy = Math.cos(t * 2.1 * m.v + m.ph * 1.3) * 30;
      const liq = [m.q[0] + jx, m.q[1] + jy], sol = [m.p[0] + Math.sin(t * 6 + m.ph) * 3, m.p[1] + Math.cos(t * 5 + m.ph) * 3];
      const k = ease(lock);
      const x = lerp(liq[0], sol[0], k), y = lerp(liq[1], sol[1], k);
      return [540 + (x - 540) * spread, 770 + (y - 770) * spread];
    };
    const pos = LAT.mol.map(P);
    // gaps glow
    if (s.gaps > 0) for (const [cx, cy] of LAT.cen) { const x = 540 + (cx - 540) * spread, y = 770 + (cy - 770) * spread; bloom(ctx, x, y, 70, C.cyan, 0.35 * s.gaps); ctx.globalAlpha = s.gaps * 0.8; ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    // hands (hydrogen bonds)
    if (lock > 0.5) {
      const a = seg(lock, 0.5, 1);
      ctx.strokeStyle = hexA(C.white, 0.55 * a); ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (const [i, k] of LAT.links) { ctx.beginPath(); ctx.moveTo(pos[i][0], pos[i][1]); ctx.lineTo(pos[k][0], pos[k][1]); ctx.stroke(); }
    }
    // hex highlight
    if (s.hex > 0) {
      const [cx, cy] = LAT.cen.reduce((b, c) => Math.hypot(c[0] - 540, c[1] - 760) < Math.hypot(b[0] - 540, b[1] - 760) ? c : b);
      const x = 540 + (cx - 540) * spread, y = 770 + (cy - 770) * spread;
      ctx.save(); ctx.globalAlpha = s.hex; ctx.strokeStyle = C.amber; ctx.lineWidth = 8; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath();
      for (let k = 0; k <= 6; k++) { const an = Math.PI / 6 + k * Math.PI / 3; const px = x + LAT.a * spread * Math.cos(an), py = y + LAT.a * spread * Math.sin(an); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke(); ctx.restore();
    }
    LAT.mol.forEach((m, i) => ion(ctx, pos[i][0], pos[i][1], 22, { body: C.teal, rim: C.cyan, t, look: Math.sin(t + m.ph) * 0.5, glowA: 0.12 }));
    ctx.restore();
  }

  // ---------- set C: frozen lake ----------
  function lake(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, -40);
    const cold = s.cold || 0;
    const sky = ctx.createLinearGradient(0, 300, 0, 820); sky.addColorStop(0, '#060D1C'); sky.addColorStop(1, mix('#1B3050', '#101828', cold)); ctx.fillStyle = sky; ctx.fillRect(-600, -600, W + 1200, 1420);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.4 + 0.5 * Math.sin(t * 1.4 + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const moon = 1 - 0.6 * cold;
    bloom(ctx, 800, 470, 320, '#CFE0F5', 0.35 * moon); ctx.fillStyle = hexA('#E8EEF6', moon); ctx.beginPath(); ctx.arc(800, 470, 52, 0, 7); ctx.fill();
    // far pines
    ctx.fillStyle = '#0B1526';
    for (let k = 0; k < 14; k++) { const x = -40 + k * 85, h = 90 + (k * 37 % 60); ctx.beginPath(); ctx.moveTo(x, 820); ctx.lineTo(x + 40, 820 - h); ctx.lineTo(x + 80, 820); ctx.fill(); }
    // water body
    const SURF = 820, BED = 1170;
    const wg = ctx.createLinearGradient(0, SURF, 0, BED); wg.addColorStop(0, mix('#1D4E7A', '#132A44', cold)); wg.addColorStop(1, mix('#0C2440', '#08121F', cold));
    ctx.fillStyle = wg; ctx.fillRect(-600, SURF, W + 1200, BED - SURF);
    // light shafts through ice
    if (s.lid > 0 && !s.sank) for (let k = 0; k < 4; k++) { ctx.save(); ctx.globalAlpha = 0.06 * s.lid; ctx.fillStyle = '#CFE0F5'; ctx.beginPath(); const x = 200 + k * 210; ctx.moveTo(x, SURF); ctx.lineTo(x + 70, SURF); ctx.lineTo(x + 140, BED); ctx.lineTo(x + 20, BED); ctx.fill(); ctx.restore(); }
    // fish
    for (const [p0, y, dir, col] of FISH) {
      const a = s.fish * (1 - (s.sank || 0) * 0.7);
      if (a <= 0) continue;
      const u = ((t * 0.07 + p0) % 1), x = dir > 0 ? -80 + u * 1240 : 1160 - u * 1240, yy = y + Math.sin(t * 2 + p0 * 9) * 10;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, yy); ctx.scale(dir, 1);
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 44, 22, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(-70, -22 + Math.sin(t * 10) * 6); ctx.lineTo(-70, 22 + Math.sin(t * 10) * 6); ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(22, -5, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(-3, -3, 44, 22, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.restore();
    }
    // ice lid growing from the top down
    if (s.lid > 0 && !s.sank) {
      const th = 16 + 64 * s.lid;
      const ig = ctx.createLinearGradient(0, SURF - 8, 0, SURF + th); ig.addColorStop(0, 'rgba(225,245,255,0.95)'); ig.addColorStop(1, 'rgba(150,215,245,0.65)');
      ctx.fillStyle = ig; ctx.fillRect(-600, SURF - 8, W + 1200, th + 8);
      ctx.strokeStyle = hexA(C.cyan, 0.9); ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(-600, SURF + th); ctx.lineTo(W + 600, SURF + th); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.strokeStyle = hexA(C.white, 0.4); ctx.lineWidth = 2; for (const x of [120, 430, 760]) { ctx.beginPath(); ctx.moveTo(x, SURF); ctx.lineTo(x + 30, SURF + th * 0.6); ctx.lineTo(x + 10, SURF + th); ctx.stroke(); }
    }
    // if ice sank: chunks drop and pile up from the bottom
    if (s.sank > 0) {
      const fill = s.fill;
      ctx.fillStyle = 'rgba(190,230,250,0.75)'; ctx.fillRect(-600, BED - fill * (BED - SURF) * 0.8, W + 1200, fill * (BED - SURF) * 0.8);
      for (const c of CHUNKS) {
        const p = seg(s.sank, c.d * 0.6, c.d * 0.6 + 0.4); if (p <= 0) continue;
        const y = lerp(SURF - 20, BED - fill * (BED - SURF) * 0.8 - 40, ease(p));
        ctx.save(); ctx.translate(c.x, y); ctx.rotate(c.rot * p); rr(ctx, -c.w / 2, -30, c.w, 60, 10); ctx.fillStyle = 'rgba(215,240,255,0.85)'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      }
    }
    // lake bed and banks
    ctx.fillStyle = '#0A111D'; ctx.fillRect(-600, BED, W + 1200, 900);
    ctx.fillStyle = '#152238'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(60 + k * 125, BED + 4, 46, 20, 0, Math.PI, 0); ctx.fill(); }
    // skater on the ice
    if (s.skater > 0) {
      ctx.save(); ctx.globalAlpha = s.skater;
      const x = 300 + Math.sin(t * 0.6) * 160;
      figure(ctx, x, SURF - 8, { s: 0.8, body: C.coral, rim: '#CFE0F5', rimSide: 1, t, step: Math.sin(t * 3) * 0.8, mood: 'smile', look: 0.4, armL: [150, 170], armR: [30, 10] });
      ctx.restore();
    }
    if (cold > 0) { ctx.fillStyle = `rgba(4,8,16,${0.35 * cold})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const A = 1 - seg(t, L(1) - 0.35, L(1) + 0.15);
    const B = seg(t, L(1) - 0.35, L(1) + 0.15) * (1 - seg(t, L(3) - 0.35, L(3) + 0.15));
    const Cc = seg(t, L(3) - 0.35, L(3) + 0.15);
    if (A > 0) layer(ctx, A, c => tanks(c, t, { z: lerp(1, 1.06, seg(t, 0, L(1))), sink: E('sinks'), iceGlow: seg(t, E('ice0') - 0.2, E('ice0') + 0.3) }));
    if (B > 0) layer(ctx, B, c => molecules(c, t, {
      z: lerp(1.0, 1.08, seg(t, L(1), L(3))),
      lock: seg(t, E('freezes') - 0.1, E('lock') + 0.5), hex: seg(t, E('six') - 0.2, E('six') + 0.3) * (1 - seg(t, L(2) - 0.2, L(2) + 0.2)),
      gaps: seg(t, E('gaps') - 0.2, E('gaps') + 0.4), spread: lerp(1, 1.09, ease(seg(t, E('nine') - 0.3, E('dense') + 0.3)))
    }));
    if (Cc > 0) layer(ctx, Cc, c => lake(c, t, {
      z: lerp(1.0, 1.07, seg(t, L(3), TL.duration)), px: Math.sin(t * 0.3) * 10,
      lid: ease(seg(t, E('top') - 0.6, E('lid') + 0.3)) * (t < E('sank') - 0.3 ? 1 : 1 - seg(t, E('sank') - 0.3, E('sank'))),
      fish: seg(t, E('under') - 0.4, E('fish')), skater: seg(t, E('lid') - 0.3, E('lid') + 0.3) * (1 - seg(t, E('sank') - 0.4, E('sank'))),
      sank: t > E('sank') - 0.3 ? seg(t, E('sank') - 0.3, E('bottom') + 1.2) : 0, fill: ease(seg(t, E('sank'), E('bottom') + 1.4)),
      cold: ease(seg(t, E('sank') - 0.3, E('life') + 0.5))
    }));
    // L2 density bars
    const bars = seg(t, E('nine') - 0.3, E('nine') + 0.2) * (1 - seg(t, L(3) - 0.35, L(3)));
    if (bars > 0) {
      ctx.save(); ctx.globalAlpha = clamp(bars * 2); ctx.font = `700 36px ${FONT}`; ctx.fillStyle = C.white; ctx.textBaseline = 'middle';
      rr(ctx, 140, 1000, 720, 150, 26); ctx.fillStyle = 'rgba(8,14,26,0.88)'; ctx.fill();
      ctx.fillStyle = C.white; ctx.fillText('WATER', 170, 1043); ctx.fillText('ICE', 170, 1107);
      meter(ctx, 340, 1030, 490, 1, '#4C8FD0', 1); meter(ctx, 340, 1094, 490, lerp(1, 0.91, ease(seg(t, E('nine'), E('dense') + 0.3))), C.cyan, 1);
      ctx.restore();
    }
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    // L0 down/up arrows
    arrow(ctx, 310, 420, 310, 500, off(1, seg(t, E('sinks') - 0.1, E('sinks') + 0.4)), C.amber);
    arrow(ctx, 770, 500, 770, 420, off(1, seg(t, E('ice0') - 0.1, E('ice0') + 0.4)), C.cyan);
    badge(ctx, 310, 1060, 'SINKS', C.amber, off(1, on('sinks')), 44);
    badge(ctx, 770, 1060, 'ICE FLOATS', C.cyan, off(1, on('ice0')), 44);
    badge(ctx, 540, 1060, 'LOCKS HANDS', C.white, off(2, on('lock')) * (1 - seg(t, E('six') - 0.4, E('six') - 0.18)), 44);
    badge(ctx, 540, 1060, '6-SIDED', C.amber, off(2, on('six')), 48);
    badge(ctx, 540, 940, 'GAPS', C.cyan, off(3, on('gaps')) * (1 - seg(t, E('nine') - 0.4, E('nine') - 0.1)), 48);
    badge(ctx, 540, 930, 'ABOUT 9% LESS DENSE', C.cyan, off(3, on('nine')), 40);
    badge(ctx, 700, 640, 'FLOATS', C.cyan, off(4, on('floats')) * (1 - seg(t, E('top') - 0.3, E('top') - 0.1)), 44);
    badge(ctx, 700, 640, 'TOP DOWN', C.amber, off(4, on('top')), 44);
    badge(ctx, 700, 640, 'ICE LID', C.cyan, off(5, on('lid')) * (1 - seg(t, E('under') - 0.2, E('under'))), 44);
    badge(ctx, 540, 1000, 'STAYS LIQUID', C.cyan, off(5, on('solid')), 42);
    badge(ctx, 700, 640, 'ALL WINTER', C.amber, off(6, on('winter')), 44);
    badge(ctx, 700, 640, 'IF ICE SANK', C.coral, on('sank') * (1 - seg(t, E('bottom') - 0.3, E('bottom'))), 44);
    badge(ctx, 700, 640, 'BOTTOM UP', C.coral, on('bottom') * (1 - seg(t, E('life') - 0.3, E('life'))), 44);
    badge(ctx, 700, 640, 'LIFE?', C.coral, on('life'), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
