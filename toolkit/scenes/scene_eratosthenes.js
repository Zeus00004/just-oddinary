// Scene module: "How a Greek measured Earth with a stick" — sets: Alexandria plaza, Syene well, globe diagram.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Measured with a stick', 'Eratosthenes', 'Syene: no shadow', 'Alexandria: a shadow', 'About 7°', 'Flat? No. Curved.', '7° = 1/50 of a circle', 'Distance × 50', 'Remarkably close', 'How close, exactly?', 'Just a good question'];
  const TILT = 18 * Math.PI / 180;   // drawn angle (exaggerated for visibility; labelled 7°)
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const STARS = (() => { const r = mulberry(31); return Array.from({ length: 70 }, () => [r() * W, 300 + r() * 1000, 1 + r() * 2.4, r() * 6]); })();

  function sky(ctx, t, night, y1 = 1120) {
    const g = ctx.createLinearGradient(0, 300, 0, y1);
    g.addColorStop(0, mix('#2A3A60', '#060C18', night)); g.addColorStop(0.6, mix('#C0704A', '#0F1B2D', night)); g.addColorStop(1, mix(C.amber, '#16263B', night));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, y1 + 600);
    if (night > 0) for (const [x, y, r, p] of STARS) { if (y > y1) continue; ctx.globalAlpha = night * (0.5 + 0.5 * Math.sin(t + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function plaza(ctx, t, s) {
    ctx.save(); camera(ctx, s.z || 1, s.cx || 540, s.cy || 900, s.px || 0);
    const night = s.night || 0;
    sky(ctx, t, night);
    // sun high on the left
    if (night < 1) { bloom(ctx, 250, 420, 320, C.amber, 0.6 * (1 - night)); ctx.fillStyle = hexA('#FFE6B0', 1 - night); ctx.beginPath(); ctx.arc(250, 420, 46, 0, 7); ctx.fill(); }
    if (night > 0) { ctx.fillStyle = hexA('#DDE8F5', night); ctx.beginPath(); ctx.arc(860, 460, 34, 0, 7); ctx.fill(); bloom(ctx, 860, 460, 200, '#6FA8DC', 0.3 * night); }
    // library colonnade (back layer)
    ctx.fillStyle = mix('#5A4A3A', '#1A2638', night); ctx.fillRect(-100, 660, 1280, 50); ctx.beginPath(); ctx.moveTo(-100, 660); ctx.lineTo(540, 560); ctx.lineTo(1180, 660); ctx.fill();
    for (let x = -40; x < 1160; x += 110) {
      ctx.fillStyle = mix('#7A6650', '#22324A', night); ctx.fillRect(x, 710, 46, 360);
      ctx.fillStyle = hexA(mix(C.amber, '#6FA8DC', night), 0.25); ctx.fillRect(x + 36, 710, 10, 360);
    }
    ctx.fillStyle = mix('#3A2E24', '#101A2A', night); ctx.fillRect(-100, 1060, 1280, 30);
    // windows glow at night
    if (night > 0) for (let x = 15; x < 1160; x += 110) { ctx.fillStyle = hexA(C.amber, 0.6 * night); ctx.fillRect(x + 8, 840, 40, 120); bloom(ctx, x + 28, 900, 90, C.amber, 0.25 * night); }
    // palms
    for (const [x, h] of [[60, 380], [1010, 420]]) {
      ctx.strokeStyle = '#0A0F18'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, 1120); ctx.quadraticCurveTo(x + 20, 1120 - h / 2, x + 6, 1120 - h); ctx.stroke();
      ctx.fillStyle = '#0A0F18'; for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(x + 6, 1120 - h); ctx.rotate(k * 1.05 + Math.sin(t + k) * 0.05); ctx.beginPath(); ctx.ellipse(70, 0, 80, 16, 0.3, 0, 7); ctx.fill(); ctx.restore(); }
    }
    // ground
    const gg = ctx.createLinearGradient(0, 1090, 0, 1400); gg.addColorStop(0, mix('#8A6A48', '#1A2638', night)); gg.addColorStop(1, '#0A0F18');
    ctx.fillStyle = gg; ctx.fillRect(-600, 1090, W + 1200, 900);
    // stick + shadow + wedge
    if (s.stick > 0) {
      const bx = 720, by = 1150, h = 270;
      ctx.save(); ctx.globalAlpha = s.stick;
      const sl = (s.shadow || 0) * h * Math.tan(TILT);
      ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sl, by + 6); ctx.stroke();
      ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - h); ctx.stroke();
      ctx.strokeStyle = hexA(C.amber, 0.9); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - 3, by); ctx.lineTo(bx - 3, by - h); ctx.stroke();
      if (s.ray > 0) {
        ctx.strokeStyle = hexA('#FFE6B0', 0.8 * s.ray); ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
        ctx.beginPath(); ctx.moveTo(bx - Math.tan(TILT) * 500, by - h - 500); ctx.lineTo(bx + sl, by); ctx.stroke(); ctx.setLineDash([]);
      }
      if (s.wedge > 0) {
        ctx.fillStyle = hexA(C.cyan, 0.35 * s.wedge); ctx.beginPath(); ctx.moveTo(bx, by - h);
        ctx.arc(bx, by - h, 120, -Math.PI / 2 - TILT * s.wedge + Math.PI, Math.PI / 2, false); ctx.closePath();
        ctx.beginPath(); ctx.moveTo(bx, by - h); ctx.lineTo(bx, by - h + 140); ctx.arc(bx, by - h, 140, Math.PI / 2, Math.PI / 2 - TILT * s.wedge, true); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.stroke();
      }
      ctx.restore();
    }
    if (s.figure) s.figure(ctx);
    ctx.restore();
  }
  function syene(ctx, t, s) {
    ctx.save(); camera(ctx, s.z || 1, 540, 900);
    sky(ctx, t, 0.15);
    // overhead sun
    bloom(ctx, 540, 330, 360, '#FFE6B0', 0.7); ctx.fillStyle = '#FFF1CC'; ctx.beginPath(); ctx.arc(540, 330, 50, 0, 7); ctx.fill();
    // dunes
    ctx.fillStyle = '#A07650'; ctx.beginPath(); ctx.moveTo(-100, 980); ctx.quadraticCurveTo(250, 880, 600, 960); ctx.quadraticCurveTo(900, 1010, 1180, 930); ctx.lineTo(1180, 1400); ctx.lineTo(-100, 1400); ctx.fill();
    ctx.fillStyle = '#8A6242'; ctx.fillRect(-100, 1080, 1280, 600);
    // vertical shaft of light down the well
    const sh = s.shaft || 0;
    const sg = ctx.createLinearGradient(0, 360, 0, 1120); sg.addColorStop(0, hexA('#FFF1CC', 0.0)); sg.addColorStop(1, hexA('#FFF1CC', 0.55 * sh));
    ctx.fillStyle = sg; ctx.fillRect(490, 360, 100, 760);
    // well
    ctx.fillStyle = '#5A4434'; rr(ctx, 420, 1020, 240, 120, 16); ctx.fill();
    ctx.fillStyle = '#6E5642'; ctx.beginPath(); ctx.ellipse(540, 1020, 120, 30, 0, 0, 7); ctx.fill();
    ctx.fillStyle = mix('#05070C', '#FFE6B0', 0.85 * sh); ctx.beginPath(); ctx.ellipse(540, 1022, 92, 20, 0, 0, 7); ctx.fill();
    bloom(ctx, 540, 1022, 170, '#FFE6B0', 0.6 * sh);
    // a figure with no shadow
    figure(ctx, 790, 1150, { body: C.teal, rim: '#FFE6B0', rimSide: 1, t, look: -1, mood: 'o', armL: [110, 95], armR: [-60, -100], s: 0.9 });
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(790, 1152, 40, 8, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // globe diagram (screen space, with its own stars)
  function globe(ctx, t, s) {
    ctx.fillStyle = '#060C18'; ctx.fillRect(0, 0, W, H);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.6 * (0.5 + 0.5 * Math.sin(t + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const cx = 470, cy = 870, R = 270, morph = s.curve;   // 0 flat -> 1 circle
    // sun rays (vertical, parallel)
    ctx.strokeStyle = hexA('#FFE6B0', 0.5); ctx.lineWidth = 4; ctx.setLineDash([16, 12]);
    for (const x of [cx - 140, cx, cx + 140]) { ctx.beginPath(); ctx.moveTo(x, 370); ctx.lineTo(x, 520); ctx.stroke(); }
    ctx.setLineDash([]);
    badge(ctx, cx + 300, 450, 'SUNLIGHT', C.amber, s.sunA, 34);
    // ground: flat line -> arc
    const pt = a => { // a: angle from top (radians), positive = to the left (north)
      const fx = cx - a * R, fy = cy - R;                         // flat
      const gx = cx - Math.sin(a) * R, gy = cy - Math.cos(a) * R;  // circle
      return [lerp(fx, gx, morph), lerp(fy, gy, morph)];
    };
    if (morph > 0.98) {
      const eg = ctx.createRadialGradient(cx - 80, cy - 100, 40, cx, cy, R); eg.addColorStop(0, '#2B5A7A'); eg.addColorStop(1, '#13263F');
      ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      bloom(ctx, cx, cy, R * 1.3, C.cyan, 0.12);
    }
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.beginPath();
    const span = lerp(0.9, Math.PI, morph);
    for (let k = 0; k <= 80; k++) { const a = -span + 2 * span * k / 80; const [x, y] = pt(a); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.shadowBlur = 0;
    // sticks at Syene (a=0) and Alexandria (a=TILT)
    const stick = (a, label, sh) => {
      const [x, y] = pt(a); const na = lerp(0, a, morph);   // normal direction tilt
      const tx = x - Math.sin(na) * 90, ty = y - Math.cos(na) * 90;
      ctx.strokeStyle = '#E9D2A8'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
      if (sh > 0) { ctx.strokeStyle = 'rgba(0,0,0,0.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sh * Math.cos(na) * 34, y - sh * Math.sin(na) * 34); ctx.stroke(); }
      ctx.fillStyle = C.white; ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(label, tx - (a > 0 ? 60 : -40), ty - 20);
    };
    stick(0, 'Syene', 0);
    stick(TILT, 'Alexandria', morph);
    // centre wedge
    if (s.wedge > 0 && morph > 0.98) {
      ctx.fillStyle = hexA(C.amber, 0.35 * s.wedge); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2 - TILT, -Math.PI / 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...pt(0)); ctx.moveTo(cx, cy); ctx.lineTo(...pt(TILT)); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 80, -Math.PI / 2 - TILT, -Math.PI / 2); ctx.stroke();
    }
    // fifty slices
    if (s.ticks > 0 && morph > 0.98) {
      const n = Math.floor(50 * s.ticks);
      ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = 3;
      for (let k = 0; k < n; k++) { const a = -Math.PI / 2 - TILT + k * TILT; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (R - 18), cy + Math.sin(a) * (R - 18)); ctx.lineTo(cx + Math.cos(a) * (R + 18), cy + Math.sin(a) * (R + 18)); ctx.stroke(); }
    }
    // arc between cities, then the whole circumference
    if (s.arc > 0 && morph > 0.98) {
      ctx.strokeStyle = C.amber; ctx.lineWidth = 14; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath();
      ctx.arc(cx, cy, R, -Math.PI / 2 - TILT * s.arc, -Math.PI / 2); ctx.stroke();
      if (s.ring > 0) { ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.ring); ctx.stroke(); }
      ctx.shadowBlur = 0;
    }
  }

  function draw(ctx, t) {
    const A1 = 1 - seg(t, L(2) - 0.3, L(2) + 0.2);
    const B = seg(t, L(2) - 0.3, L(2) + 0.2) * (1 - seg(t, L(3) - 0.3, L(3) + 0.2));
    const A2 = seg(t, L(3) - 0.3, L(3) + 0.2) * (1 - seg(t, L(5) - 0.3, L(5) + 0.2));
    const G = seg(t, L(5) - 0.3, L(5) + 0.2) * (1 - seg(t, L(10) - 0.3, L(10) + 0.2));
    const A3 = seg(t, L(10) - 0.3, L(10) + 0.2);
    const erato = (night) => c => figure(c, 480, 1150, { body: C.mustard, rim: night ? C.amber : '#FFE6B0', rimSide: -1, t, look: 0.8,
      mood: t > E('zero') && t < L(5) ? 'o' : 'smile', armL: [110, 95], armR: t > E('stick') - 0.3 && t < L(1) ? [-10, -20] : [20, 0] });
    if (A1 > 0) layer(ctx, A1, c => plaza(c, t, { z: lerp(1, 1.06, seg(t, 0, L(2))), stick: seg(t, E('stick') - 0.3, E('stick')), shadow: 0.6, figure: erato(false) }));
    if (B > 0) layer(ctx, B, c => syene(c, t, { z: lerp(1.08, 1.0, ease(seg(t, L(2) - 0.3, L(3)))), shaft: seg(t, E('well') - 0.4, E('well') + 0.3) }));
    if (A2 > 0) layer(ctx, A2, c => plaza(c, t, { z: lerp(1.0, 1.25, ease(seg(t, E('zero') - 0.5, E('seven') + 0.5))), cx: lerp(540, 690, ease(seg(t, E('zero') - 0.5, E('seven') + 0.5))), cy: lerp(900, 930, ease(seg(t, E('zero'), E('seven')))),
      stick: 1, shadow: ease(seg(t, E('shadow3') - 0.3, E('shadow3') + 0.5)), ray: seg(t, E('zero') - 0.3, E('zero') + 0.3), wedge: ease(seg(t, E('seven') - 0.3, E('seven') + 0.4)), figure: erato(false) }));
    if (G > 0) layer(ctx, G, c => globe(c, t, {
      curve: ease(seg(t, E('didnt') - 0.1, E('curved') + 0.3)), sunA: seg(t, L(5), L(5) + 0.4) * (1 - seg(t, L(6) - 0.3, L(6))),
      wedge: seg(t, E('seven2') - 0.3, E('seven2') + 0.3), ticks: seg(t, E('fiftieth') - 0.2, E('circle') + 0.4),
      arc: seg(t, E('distance') - 0.2, E('distance') + 0.6), ring: ease(seg(t, E('multiplied') - 0.2, E('planet')))
    }));
    if (A3 > 0) layer(ctx, A3, c => plaza(c, t, { night: ease(seg(t, L(10) - 0.3, L(10) + 1.5)), stick: 1, shadow: 0.6, figure: erato(true) }));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    badge(ctx, 640, 520, 'WITH A STICK', C.amber, off(1, seg(t, E('stick') - 0.15, E('stick') + 0.2)), 46);
    badge(ctx, 640, 520, 'ERATOSTHENES', C.amber, off(2, seg(t, E('name') - 0.15, E('name') + 0.2)), 44);
    badge(ctx, 640, 630, 'LIBRARY OF ALEXANDRIA', C.cyan, off(2, seg(t, E('library') - 0.15, E('library') + 0.2)), 34);
    badge(ctx, 780, 600, 'SYENE', C.amber, off(3, seg(t, E('syene') - 0.15, E('syene') + 0.2)), 44);
    badge(ctx, 780, 700, 'NO SHADOW', C.cyan, off(3, seg(t, E('noshadow') - 0.15, E('noshadow') + 0.2)), 42);
    badge(ctx, 700, 520, 'ALEXANDRIA', C.amber, off(4, seg(t, E('alex') - 0.15, E('alex') + 0.2)), 44);
    badge(ctx, 330, 520, 'NOT ZERO', C.coral, off(5, seg(t, E('zero') - 0.15, E('zero') + 0.2)), 44);
    badge(ctx, 780, 520, 'ABOUT 7°', C.cyan, off(5, seg(t, E('seven') - 0.15, E('seven') + 0.2)), 54);
    badge(ctx, 860, 760, 'FLAT?', C.amber, seg(t, E('flat') - 0.15, E('flat') + 0.2) * (1 - seg(t, E('curved') - 0.3, E('curved'))), 44);
    badge(ctx, 860, 760, 'CURVED', C.cyan, seg(t, E('curved') - 0.15, E('curved') + 0.2) * (1 - seg(t, L(6) - 0.25, L(6))), 46);
    badge(ctx, 820, 560, '7° = 1/50', C.amber, off(7, seg(t, E('fiftieth') - 0.15, E('fiftieth') + 0.2)), 50);
    badge(ctx, 820, 560, 'DISTANCE × 50', C.amber, off(8, seg(t, E('fiftieth2') - 0.15, E('fiftieth2') + 0.2)), 42);
    badge(ctx, 820, 560, 'REMARKABLY CLOSE', C.cyan, off(9, seg(t, E('close') - 0.15, E('close') + 0.2)), 38);
    badge(ctx, 820, 560, 'STADION = ?', C.amber, off(10, seg(t, E('stadion') - 0.15, E('stadion') + 0.2)), 44);
    badge(ctx, 360, 520, 'NO SATELLITES', C.coral, seg(t, E('satellites') - 0.15, E('satellites') + 0.2) * (1 - seg(t, E('question') - 0.6, E('question') - 0.3)), 38);
    badge(ctx, 740, 620, 'NO TELESCOPES', C.coral, seg(t, E('telescopes') - 0.15, E('telescopes') + 0.2) * (1 - seg(t, E('question') - 0.6, E('question') - 0.3)), 38);
    badge(ctx, 560, 560, 'A GOOD QUESTION', C.cyan, seg(t, E('question') - 0.2, E('question') + 0.15), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
