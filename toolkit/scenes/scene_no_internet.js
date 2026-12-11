// Scene module: "Imagine a day with no internet" — set: one city street from dawn to night to dawn, a new vignette per line.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['The internet is gone', 'Every app spins', 'Paper maps are back', 'Cash only', 'Everything slows', 'The radio wakes up', 'Door-to-door news', 'Letters again', 'Look up', 'We did it before', 'Just slowly'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const BLD = [[-200, 560, 240], [60, 460, 200], [280, 600, 180], [480, 420, 230], [730, 540, 200], [950, 470, 260], [1230, 590, 220]];
  const WIN = (() => { const r = mulberry(19), o = []; for (const [x, y, w] of BLD) for (let yy = y + 40; yy < 1080; yy += 64) for (let xx = x + 26; xx < x + w - 30; xx += 52) if (r() < 0.38) o.push([xx, yy, r() < 0.85 ? C.amber : C.cyan]); return o; })();
  const NODES = BLD.map(([x, y, w]) => [x + w / 2, y - 30]);
  const STARS = (() => { const r = mulberry(3); return Array.from({ length: 120 }, () => [r() * W, 320 + r() * 500, 0.8 + r() * 2, r() * 6]); })();
  const SPOT = 1150;   // street level

  function street(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px, -20);
    const dawn = s.dawn, night = s.night;
    const g = ctx.createLinearGradient(0, 300, 0, 1150);
    g.addColorStop(0, mix('#0A1426', '#03070F', night)); g.addColorStop(0.65, mix(mix('#16263B', '#5A3A48', dawn), '#0A1222', night)); g.addColorStop(1, mix(mix('#1E2E48', '#E0884A', dawn), '#101A2C', night));
    ctx.fillStyle = g; ctx.fillRect(-800, -600, W + 1600, 1760);
    if (night > 0) for (const [x, y, r, p] of STARS) { ctx.globalAlpha = night * (0.45 + 0.5 * Math.sin(t * 1.3 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (dawn > 0 && night < 1) bloom(ctx, 760, 1080, 700, C.amber, 0.45 * dawn * (1 - night));
    // buildings
    BLD.forEach(([x, y, w], k) => { ctx.fillStyle = k % 2 ? '#172539' : '#1C2C44'; ctx.fillRect(x, y, w, 900); ctx.fillStyle = hexA(C.amber, 0.12 * dawn * (1 - night)); ctx.fillRect(x, y, 5, 900); });
    for (const [x, y, c] of WIN) { ctx.fillStyle = hexA(c === C.cyan ? (s.net > 0.5 ? C.cyan : '#2A3A50') : C.amber, 0.55); ctx.fillRect(x, y, 22, 30); }
    // the network web over the rooftops
    if (s.net > 0) {
      for (let i = 0; i < NODES.length; i++) for (let k = i + 1; k < NODES.length; k++) {
        if (k - i > 2) continue;
        const fl = s.net * (s.flicker ? (Math.sin(t * 40 + i * 3 + k) > 0 ? 1 : 0.2) : 1);
        ctx.strokeStyle = hexA(s.netCol || C.cyan, 0.55 * fl); ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
        const [x1, y1] = NODES[i], [x2, y2] = NODES[k];
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 90, x2, y2); ctx.stroke();
      }
      ctx.shadowBlur = 0;
      for (const [x, y] of NODES) bloom(ctx, x, y, 40, C.cyan, 0.6 * s.net);
      // packets
      for (let n = 0; n < 10; n++) { const i = n % (NODES.length - 1), p = (t * 0.8 + n * 0.37) % 1; const [x1, y1] = NODES[i], [x2, y2] = NODES[i + 1]; const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 90; const x = (1 - p) ** 2 * x1 + 2 * (1 - p) * p * mx + p * p * x2, y = (1 - p) ** 2 * y1 + 2 * (1 - p) * p * my + p * p * y2; ctx.globalAlpha = s.net; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    }
    // street
    ctx.fillStyle = mix('#232F44', '#121A28', night); ctx.fillRect(-800, SPOT, W + 1600, 900);
    ctx.fillStyle = hexA(C.amber, 0.25 * (1 - night)); ctx.fillRect(-800, SPOT, W + 1600, 5);
    ctx.restore();
  }

  // ---- vignettes (screen space; each is drawn into a layer) ----
  const P = {};
  P[0] = (c, t) => {
    const f = figure(c, 540, SPOT, { s: 1.25, body: C.teal, rim: C.amber, rimSide: -1, t, mood: t > E('gone') ? 'o' : 'flat', look: 0.2, holdPhone: true, phoneGlow: t > E('gone') ? '#3A4A66' : C.cyan, armL: [110, 95], armR: [60, 230] });
  };
  P[1] = (c, t) => {
    const x0 = 270, y0 = 400, w = 540, h = 720;
    c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 50; rr(c, x0 - 20, y0 - 20, w + 40, h + 40, 60); c.fillStyle = '#1A2436'; c.fill(); c.restore();
    rr(c, x0, y0, w, h, 42); c.fillStyle = '#0C1626'; c.fill();
    const cols = [C.coral, C.teal, C.violet, C.mustard];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
      const x = x0 + 70 + i * 160, y = y0 + 80 + j * 150, k = i + j * 3;
      const a = seg(t, L(1) + k * 0.06, L(1) + 0.3 + k * 0.06);
      c.globalAlpha = a; rr(c, x, y, 110, 110, 28); c.fillStyle = hexA(cols[k % 4], 0.35); c.fill();
      if (t > E('app') - 0.3) { const an = t * 6 + k; c.strokeStyle = C.white; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(x + 55, y + 55, 26, an, an + 4.2); c.stroke(); }
      c.globalAlpha = 1;
    }
    bloom(c, 540, 760, 420, C.cyan, 0.12);
  };
  P[2] = (c, t) => {
    figure(c, 250, SPOT, { s: 0.9, body: C.violet, rim: C.amber, rimSide: -1, t, step: t * 4, look: 0.8, mood: 'flat', armL: [110, 95], armR: [70, 85] });
    const f = figure(c, 600, SPOT, { s: 1.25, body: C.teal, rim: C.amber, rimSide: -1, t, mood: 'worry', look: -0.3, headTilt: -6, armL: [150, 220], armR: [30, -40] });
    const u = out(seg(t, E('paper') - 0.3, E('paper') + 0.6));
    if (u > 0) {
      const cx = 600, cy = 890, w = 120 + 360 * u, h = 240;
      c.save(); c.translate(cx, cy); c.rotate(-0.05);
      rr(c, -w / 2, -h / 2, w, h, 8); c.fillStyle = '#E9D9A8'; c.fill();
      c.strokeStyle = hexA('#8A6420', 0.6); c.lineWidth = 3; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-w / 2 + w * k / 4, -h / 2); c.lineTo(-w / 2 + w * k / 4, h / 2); c.stroke(); }
      c.strokeStyle = hexA(C.teal, 0.8); c.lineWidth = 8; c.beginPath(); c.moveTo(-w / 2 + 20, 60); c.bezierCurveTo(-w / 4, -80, w / 4, 80, w / 2 - 20, -60); c.stroke();
      c.setLineDash([12, 10]); c.strokeStyle = C.coral; c.lineWidth = 5; c.beginPath(); c.moveTo(-w / 3, 80); c.lineTo(0, -10); c.lineTo(w / 3, -70); c.stroke(); c.setLineDash([]);
      c.restore();
      bloom(c, cx, cy, 300, C.amber, 0.15);
    }
  };
  P[3] = (c, t) => {
    // bank front
    c.fillStyle = '#26354F'; c.fillRect(560, 560, 460, 590); c.fillStyle = '#1A273B'; c.fillRect(540, 520, 500, 60);
    for (let k = 0; k < 4; k++) { c.fillStyle = '#31445F'; c.fillRect(590 + k * 110, 600, 30, 550); }
    c.fillStyle = '#0D1626'; rr(c, 740, 860, 130, 290, 10); c.fill(); bloom(c, 805, 980, 200, C.amber, 0.3);
    c.fillStyle = hexA(C.amber, 0.7); c.fillRect(760, 880, 90, 260);
    // card terminal
    const tx = 360, ty = 560;
    rr(c, tx - 70, ty - 100, 140, 200, 20); c.fillStyle = '#1A2436'; c.fill(); c.strokeStyle = hexA(C.cyan, 0.5); c.lineWidth = 3; c.stroke();
    rr(c, tx - 50, ty - 80, 100, 70, 10); c.fillStyle = t > E('stall') - 0.2 ? hexA(C.coral, 0.8) : hexA(C.cyan, 0.6); c.fill();
    if (t > E('stall') - 0.2) { c.strokeStyle = C.white; c.lineWidth = 7; c.beginPath(); c.moveTo(tx - 18, ty - 63); c.lineTo(tx + 18, ty - 27); c.moveTo(tx + 18, ty - 63); c.lineTo(tx - 18, ty - 27); c.stroke(); }
    for (let k = 0; k < 6; k++) { c.fillStyle = '#33465F'; rr(c, tx - 45 + (k % 3) * 32, ty + 5 + Math.floor(k / 3) * 34, 26, 26, 6); c.fill(); }
    // queue
    const q = seg(t, E('line') - 0.4, E('line') + 0.8), cols = [C.coral, C.mustard, C.violet, C.teal, C.coral];
    for (let k = 0; k < 5; k++) {
      const a = seg(q, k * 0.15, k * 0.15 + 0.4); if (a <= 0) continue;
      c.globalAlpha = a; figure(c, 690 - k * 120 - (1 - a) * 80, SPOT, { s: 0.8, body: cols[k], rim: C.amber, rimSide: 1, t, look: 0.8, mood: k % 2 ? 'flat' : 'worry', armL: [110, 95], armR: [70, 85] }); c.globalAlpha = 1;
    }
  };
  P[4] = (c, t) => {
    figure(c, 760, SPOT, { s: 1.15, body: C.teal, rim: C.amber, rimSide: 1, t, look: -0.6, mood: 'worry', armL: [200, 250], armR: [-20, -70] });
    // three stalled systems: ship, plane, cart
    const icons = [['shipping', 560], ['flights', 760], ['shops', 960]];
    icons.forEach(([e, y], k) => {
      const a = seg(t, E(e) - 0.2, E(e) + 0.2); if (a <= 0) return;
      c.save(); c.globalAlpha = a; c.translate(220, y);
      rr(c, -110, -80, 220, 160, 30); c.fillStyle = 'rgba(8,14,26,0.85)'; c.fill(); c.strokeStyle = C.coral; c.lineWidth = 4; c.stroke();
      c.fillStyle = C.white; c.strokeStyle = C.white; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
      if (k === 0) { c.beginPath(); c.moveTo(-60, 10); c.lineTo(60, 10); c.lineTo(40, 40); c.lineTo(-40, 40); c.closePath(); c.fill(); c.fillRect(-30, -30, 50, 40); }
      else if (k === 1) { c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.moveTo(-5, 0); c.lineTo(-25, -40); c.moveTo(-5, 0); c.lineTo(-25, 40); c.moveTo(-55, 0); c.lineTo(-65, -18); c.stroke(); }
      else { c.beginPath(); c.moveTo(-60, -35); c.lineTo(-40, -35); c.lineTo(-25, 20); c.lineTo(45, 20); c.lineTo(55, -20); c.lineTo(-35, -20); c.stroke(); c.beginPath(); c.arc(-15, 38, 8, 0, 7); c.arc(35, 38, 8, 0, 7); c.fill(); }
      // pause mark
      c.fillStyle = C.coral; c.fillRect(70, -60, 10, 30); c.fillRect(88, -60, 10, 30);
      c.restore();
    });
  };
  P[5] = (c, t) => {
    figure(c, 360, SPOT, { pose: 'sit', face: 1, s: 1.1, body: C.violet, rim: C.amber, rimSide: 1, t, look: 0.7, mood: t > E('radio') ? 'smile' : 'flat', armL: [60, 20], armR: [50, 10] });
    // crate + radio
    c.fillStyle = '#3A2E26'; c.fillRect(560, 1000, 300, 150); c.strokeStyle = '#2A2019'; c.lineWidth = 5; c.strokeRect(560, 1000, 300, 150);
    rr(c, 590, 860, 240, 140, 24); c.fillStyle = C.mustard; c.fill();
    c.fillStyle = '#2A2019'; c.beginPath(); c.arc(660, 930, 42, 0, 7); c.fill();
    c.fillStyle = hexA(C.amber, t > E('crackles') ? 0.9 : 0.2); rr(c, 720, 900, 80, 24, 8); c.fill();
    c.strokeStyle = '#B0B8C8'; c.lineWidth = 5; c.beginPath(); c.moveTo(800, 860); c.lineTo(860, 700); c.stroke();
    if (t > E('crackles') - 0.2) {
      const a = seg(t, E('crackles') - 0.2, E('crackles') + 0.3);
      for (let k = 0; k < 3; k++) { const p = (t * 0.8 + k / 3) % 1; c.globalAlpha = a * (1 - p); c.strokeStyle = C.amber; c.lineWidth = 6; c.beginPath(); c.arc(860, 700, 30 + p * 150, -1.2, 0.2); c.stroke(); }
      c.globalAlpha = 1; bloom(c, 710, 930, 260, C.amber, 0.35 * a);
    }
  };
  P[6] = (c, t) => {
    c.fillStyle = '#2A3A50'; c.fillRect(620, 700, 300, 450);
    const open = out(seg(t, E('knock') - 0.1, E('knock') + 0.6));
    c.fillStyle = hexA('#FFD9A0', 0.9); c.fillRect(660, 760, 220, 390); bloom(c, 770, 950, 320, C.amber, 0.45 * open);
    c.fillStyle = '#4A3424'; c.fillRect(660, 760, 220 * (1 - 0.8 * open), 390);
    figure(c, 760, SPOT, { s: 1.0, body: C.mustard, rim: C.amber, rimSide: -1, t, look: -0.8, mood: 'smile', armL: [120, 95], armR: [70, 85] });
    const knock = t > E('knock') - 0.4 && t < E('knock') + 0.3 ? Math.sin(t * 30) * 15 : 0;
    figure(c, 400, SPOT, { s: 1.1, body: C.teal, rim: C.amber, rimSide: 1, t, look: 0.8, mood: 'smile', armL: [110, 95], armR: [-10 + knock, -20] });
    const b = seg(t, E('swap') - 0.2, E('swap') + 0.2);
    if (b > 0) { c.save(); c.globalAlpha = b; rr(c, 450, 560, 220, 110, 40); c.fillStyle = C.white; c.fill(); c.beginPath(); c.moveTo(500, 660); c.lineTo(480, 710); c.lineTo(540, 665); c.fill();
      c.fillStyle = C.ink; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(510 + k * 50, 615, 10, 0, 7); c.fill(); } c.restore(); }
  };
  P[7] = (c, t) => {
    figure(c, 300, SPOT, { s: 1.1, body: C.coral, rim: C.amber, rimSide: 1, t, look: 0.8, mood: 'smile', armL: [110, 95], armR: [-30, -30] });
    // mailbox
    c.fillStyle = '#2E3A50'; c.fillRect(800, 900, 22, 250); rr(c, 730, 780, 160, 130, 30); c.fillStyle = C.coral; c.fill();
    // envelope flight
    const p = seg(t, E('letters') - 0.2, E('letters') + 1.2);
    if (p > 0 && p < 1) {
      const x = lerp(420, 810, p), y = 780 - Math.sin(p * Math.PI) * 260;
      c.save(); c.translate(x, y); c.rotate(Math.sin(p * 6) * 0.3);
      c.fillStyle = '#F2E6C8'; rr(c, -60, -40, 120, 80, 6); c.fill(); c.strokeStyle = '#8A6420'; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, -40); c.lineTo(0, 8); c.lineTo(60, -40); c.stroke();
      c.restore();
    }
    // days ticking
    const d = seg(t, E('days') - 0.2, E('days') + 0.2);
    if (d > 0) for (let k = 0; k < 3; k++) { const a = seg(t, E('days') + k * 0.25, E('days') + k * 0.25 + 0.2); c.globalAlpha = a; rr(c, 610 + k * 90, 470, 70, 80, 12); c.fillStyle = '#1A2436'; c.fill(); c.strokeStyle = C.amber; c.lineWidth = 3; c.stroke(); c.fillStyle = C.amber; c.fillRect(610 + k * 90, 470, 70, 18); c.globalAlpha = 1; }
  };
  P[8] = (c, t) => {
    // rooftop: three friends sit and look up
    c.fillStyle = '#121C2C'; c.fillRect(-20, 1060, 1120, 120); c.fillStyle = hexA(C.cyan, 0.15); c.fillRect(-20, 1060, 1120, 4);
    const up = seg(t, E('look') - 0.3, E('look') + 0.3);
    [[260, C.coral, 1], [520, C.violet, 1], [790, C.teal, -1]].forEach(([x, col, d], k) => figure(c, x, 1060, { pose: 'sit', face: d, s: 0.95, body: col, rim: '#CFE0F5', rimSide: -d, t, look: (k === 1 ? 0 : d * 0.5), headTilt: -up * 8 * d, mood: t > E('talk') - 0.2 ? (Math.sin(t * 12 + k * 2) > 0.2 ? 'o' : 'smile') : 'smile', armL: [60, 20], armR: [50, 10] }));
    bloom(c, 540, 900, 400, '#CFE0F5', 0.08);
  };
  P[9] = (c, t) => {
    // a lantern-lit street: people getting on with it
    for (let k = 0; k < 5; k++) {
      const x = ((k * 260 + t * 70) % 1400) - 160;
      figure(c, x, SPOT, { s: 0.85, body: [C.coral, C.mustard, C.violet, C.teal, C.coral][k], rim: C.amber, rimSide: 1, t, step: t * 5 + k, look: 0.6, mood: t > E('managed') ? 'smile' : 'worry', armL: [110, 95], armR: [70, 85] });
    }
    bloom(c, 540, 700, 300, C.amber, 0.18);
  };
  P[10] = (c, t) => {
    const f = figure(c, 540, SPOT, { s: 1.25, body: C.teal, rim: C.amber, rimSide: -1, t, mood: 'smile', look: 0.3, armL: [150, 220], armR: [60, 230] });
    // folded map in hand
    c.save(); c.translate(f.hand[0] + 10, f.hand[1] - 20); c.rotate(-0.2); rr(c, -45, -30, 90, 60, 6); c.fillStyle = '#E9D9A8'; c.fill(); c.strokeStyle = hexA(C.teal, 0.8); c.lineWidth = 4; c.beginPath(); c.moveTo(-35, 15); c.lineTo(35, -15); c.stroke(); c.restore();
  };

  function draw(ctx, t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= L(k) - 0.35) i = k;
    const a = seg(t, L(i) - 0.35, L(i) + 0.1);
    const nightK = ease(seg(t, L(8) - 0.5, L(8) + 0.8)) * (1 - ease(seg(t, L(9) + 2.5, L(10) + 0.5)));
    const dawn = t < L(8) ? lerp(0.55, 0.35, seg(t, 0, L(8))) : lerp(0.35, 1, ease(seg(t, L(9) + 1.5, L(10) + 1)));
    const gone = E('gone');
    const net = t < gone - 0.15 ? 1 : (t < gone + 0.6 ? (Math.sin(t * 50) > 0 ? 0.7 : 0.1) * (1 - seg(t, gone, gone + 0.6)) : 0);
    street(ctx, t, { z: lerp(1.0, 1.08, ((t - L(i)) / 6) % 1 * 0 + seg(t, L(i), L(i) + 6)), px: Math.sin(t * 0.2) * 20 - (i % 2 ? 30 : -30) * seg(t, L(i), L(i) + 5), dawn, night: nightK, net, flicker: false });
    if (i > 0 && a < 1) layer(ctx, 1, c => P[i - 1](c, t));
    layer(ctx, a, c => P[i](c, t));
    const off = (k, x) => x * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 400, 'INTERNET', C.cyan, on('internet') * (1 - seg(t, gone - 0.3, gone - 0.1)), 46);
    badge(ctx, 540, 400, 'GONE', C.coral, off(1, on('gone')), 52);
    badge(ctx, 540, 1060, 'EVERY APP: SPINNING', C.coral, off(2, on('spins')), 38);
    badge(ctx, 760, 420, 'NO MAPS', C.coral, off(3, on('maps')) * (1 - seg(t, E('paper') - 0.3, E('paper') - 0.1)), 44);
    badge(ctx, 760, 420, 'PAPER MAPS', C.amber, off(3, on('paper')), 44);
    badge(ctx, 360, 420, 'PAYMENTS STALL', C.coral, off(4, on('stall')), 38);
    badge(ctx, 700, 420, 'LONG LINE', C.amber, off(4, on('line')), 40);
    badge(ctx, 640, 1060, 'IT ALL RUNS ON IT', C.cyan, off(5, on('quietly')), 38);
    badge(ctx, 700, 560, 'RADIO', C.amber, off(6, on('radio')), 50);
    badge(ctx, 540, 420, 'SWAP THE NEWS', C.amber, off(7, on('news')), 42);
    badge(ctx, 560, 420, 'LETTERS', C.amber, off(8, on('letters')) * (1 - seg(t, E('days') - 0.3, E('days') - 0.1)), 44);
    badge(ctx, 400, 420, 'DAYS', C.amber, off(8, on('days')), 44);
    badge(ctx, 540, 480, 'LOOK UP', C.cyan, off(9, on('look')) * (1 - seg(t, E('talk') - 0.3, E('talk') - 0.1)), 46);
    badge(ctx, 540, 480, 'AND TALK', C.amber, off(9, on('talk')), 46);
    badge(ctx, 540, 480, 'CHAOS', C.coral, off(10, on('chaos')) * (1 - seg(t, E('thousands') - 0.3, E('thousands') - 0.1)), 52);
    badge(ctx, 540, 480, 'THOUSANDS OF YEARS', C.amber, off(10, on('thousands')), 40);
    badge(ctx, 540, 480, 'JUST SLOWLY', C.cyan, on('slowly'), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
