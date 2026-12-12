// Scene module: "The moldy dish that gave us penicillin" — sets: 1928 lab bench at night → the dish up close → Oxford flask → factory vats → glowing dish.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A messy bench', 'London, 1928', 'One spoiled dish', 'A clear ring', 'Penicillin', 'Then... nothing', 'Oxford', 'Made by millions', 'One spoiled dish'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const BENCH = 1060;
  const MOULD = '#7FB36A';
  const COLONIES = (() => { const r = mulberry(31), o = []; while (o.length < 150) { const a = r() * 7, d = Math.sqrt(r()) * 300; o.push([Math.cos(a) * d, Math.sin(a) * d, 5 + r() * 7, r() * 6]); } return o; })();
  const MC = [-70, -40];   // mould centre in dish coords

  // ---------- the lab room (shared backdrop) ----------
  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px, 0);
    const g = ctx.createLinearGradient(0, 0, 0, BENCH);
    g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#1A2840');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, BENCH + 600);
    // window with night city
    rr(ctx, 600, 330, 340, 420, 10); ctx.fillStyle = '#0A1A30'; ctx.fill();
    const r = mulberry(4); for (let k = 0; k < 26; k++) { ctx.fillStyle = hexA(C.amber, 0.25 + 0.3 * r()); ctx.fillRect(620 + r() * 300, 560 + r() * 170, 6, 8); }
    ctx.fillStyle = '#0E1828'; [[620, 600, 70], [700, 640, 60], [780, 580, 80], [870, 620, 60]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 750 - y));
    bloom(ctx, 840, 420, 60, '#CFE0F5', 0.5); ctx.fillStyle = '#DDE6F2'; ctx.beginPath(); ctx.arc(840, 420, 22, 0, 7); ctx.fill();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 14; ctx.strokeRect(600, 330, 340, 420); ctx.beginPath(); ctx.moveTo(770, 330); ctx.lineTo(770, 750); ctx.moveTo(600, 540); ctx.lineTo(940, 540); ctx.stroke();
    // shelf with bottles
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(60, 520, 420, 14);
    [[90, C.teal], [150, C.amber], [210, C.violet], [300, C.coral], [380, C.teal]].forEach(([x, c], k) => { rr(ctx, x, 440 - (k % 2) * 20, 46, 80 + (k % 2) * 20, 10); ctx.fillStyle = hexA(c, 0.45); ctx.fill(); });
    // bench
    ctx.fillStyle = '#3A2A20'; ctx.fillRect(-600, BENCH, W + 1200, 40); ctx.fillStyle = '#20160F'; ctx.fillRect(-600, BENCH + 40, W + 1200, 900);
    ctx.fillStyle = hexA(C.amber, 0.35); ctx.fillRect(-600, BENCH, W + 1200, 4);
    // lamp
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(180, BENCH); ctx.lineTo(220, 820); ctx.lineTo(340, 760); ctx.stroke();
    ctx.fillStyle = '#3A4A60'; ctx.beginPath(); ctx.moveTo(310, 730); ctx.lineTo(400, 760); ctx.lineTo(360, 820); ctx.closePath(); ctx.fill();
    bloom(ctx, 390, 880, 420, C.amber, 0.5 * s.lamp);
    // dish stack
    for (let k = 0; k < s.stack; k++) {
      const x = 470 + (k % 2) * 14 + Math.sin(k * 2.3) * 10, y = BENCH - 16 - k * 22;
      ctx.fillStyle = hexA('#CFE0F5', 0.25); ctx.beginPath(); ctx.ellipse(x, y, 90, 18, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = hexA('#CFE0F5', 0.6); ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = hexA('#E8D9A0', 0.35); ctx.beginPath(); ctx.ellipse(x, y + 2, 76, 12, 0, 0, 7); ctx.fill();
    }
    // the spoiled dish on the bench
    if (s.oneDish > 0) {
      const x = 700, y = BENCH - 18;
      ctx.globalAlpha = s.oneDish;
      bloom(ctx, x, y, 200, s.dishGlow ? C.amber : MOULD, 0.25 + 0.3 * (s.dishGlow || 0));
      ctx.fillStyle = hexA('#CFE0F5', 0.3); ctx.beginPath(); ctx.ellipse(x, y, 100, 20, 0, 0, 7); ctx.fill(); ctx.strokeStyle = hexA('#CFE0F5', 0.7); ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = hexA(MOULD, 0.9); ctx.beginPath(); ctx.ellipse(x - 20, y, 26, 7, 0, 0, 7); ctx.fill();
      if (s.dust > 0) { ctx.fillStyle = hexA('#9AA6B8', 0.5 * s.dust); for (let k = 0; k < 20; k++) ctx.fillRect(x - 90 + k * 9, y - 22 - (k % 3) * 3, 4, 3); }
      ctx.globalAlpha = 1;
    }
    if (s.who) s.who(ctx);
    ctx.restore();
  }

  // ---------- the dish up close ----------
  function dishClose(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 780, 0, 0);
    ctx.fillStyle = '#081020'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 780, 700, C.amber, 0.22);
    const cx = 540, cy = 780, R = 380;
    // dish
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 60;
    ctx.beginPath(); ctx.arc(cx, cy, R + 24, 0, 7); ctx.fillStyle = hexA('#CFE0F5', 0.16); ctx.fill(); ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = hexA('#CFE0F5', 0.7); ctx.beginPath(); ctx.arc(cx, cy, R + 24, 0, 7); ctx.stroke();
    const ag = ctx.createRadialGradient(cx - 80, cy - 80, 20, cx, cy, R); ag.addColorStop(0, '#E8D29A'); ag.addColorStop(1, '#B99A5A');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = ag; ctx.fill();
    // halo radius
    const halo = s.halo * 90;
    // colonies
    for (const [x, y, r, p] of COLONIES) {
      const d = Math.hypot(x - MC[0], y - MC[1]);
      let a = 1;
      if (halo > 0) a = clamp((d - 80 - halo) / 40);
      if (a <= 0) continue;
      ctx.globalAlpha = a; ctx.fillStyle = s.alive ? '#F4E9C8' : '#F4E9C8'; ctx.beginPath(); ctx.arc(cx + x, cy + y, r * (0.9 + 0.1 * Math.sin(t * 2 + p)), 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(120,90,40,0.5)'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
    }
    // clear ring highlight
    if (halo > 0) {
      ctx.strokeStyle = hexA(C.cyan, 0.6 * s.halo); ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 30;
      ctx.beginPath(); ctx.arc(cx + MC[0], cy + MC[1], 80 + halo, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    }
    // mould blob (fuzzy)
    const m = s.mould;
    if (m > 0) {
      const mx = cx + MC[0], my = cy + MC[1] - (1 - out(m)) * 500;
      for (let k = 0; k < 14; k++) { const a = k * 0.45 + t * 0.2, rr_ = (40 + (k % 4) * 10) * out(m); ctx.fillStyle = hexA(k % 2 ? MOULD : '#5E9450', 0.9); ctx.beginPath(); ctx.arc(mx + Math.cos(a) * rr_ * 0.6, my + Math.sin(a) * rr_ * 0.6, 34 * out(m), 0, 7); ctx.fill(); }
      ctx.fillStyle = '#DDEBC8'; for (let k = 0; k < 18; k++) { const a = k * 0.35; ctx.beginPath(); ctx.arc(mx + Math.cos(a) * 50 * out(m), my + Math.sin(a) * 50 * out(m), 4, 0, 7); ctx.fill(); }
    }
    // penicillin drops radiating
    if (s.juice > 0) {
      for (let k = 0; k < 18; k++) { const p = (t * 0.4 + k / 18) % 1, a = k * 2.399; const d = 70 + p * 200;
        ctx.globalAlpha = s.juice * (1 - p); bloom(ctx, cx + MC[0] + Math.cos(a) * d, cy + MC[1] + Math.sin(a) * d, 30, C.amber, 0.9);
        ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(cx + MC[0] + Math.cos(a) * d, cy + MC[1] + Math.sin(a) * d, 7, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // lives: little figures around the dish
    if (s.lives > 0) {
      const cols = [C.coral, C.violet, C.teal, C.mustard];
      for (let k = 0; k < 12; k++) {
        const a = seg(s.lives, k * 0.05, k * 0.05 + 0.4); if (a <= 0) continue;
        const an = -Math.PI / 2 + (k - 5.5) * 0.25 + (k % 2) * Math.PI, x = cx + Math.cos(an) * 560, y = cy + Math.sin(an) * 560 + 260;
        if (y > 1180 || y < 360) continue;
        ctx.globalAlpha = a; figure(ctx, x, y, { s: 0.58, body: cols[k % 4], rim: C.amber, rimSide: x < cx ? 1 : -1, t: t + k, look: x < cx ? 0.6 : -0.6, mood: 'smile', armL: [200, 220], armR: [-20, -40] }); ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  // ---------- Oxford: flask ----------
  function oxford(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, BENCH); g.addColorStop(0, '#0B1322'); g.addColorStop(1, '#1A2840');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, BENCH + 600);
    // arched window
    ctx.fillStyle = '#0A1A30'; ctx.beginPath(); ctx.moveTo(120, 760); ctx.lineTo(120, 480); ctx.arc(240, 480, 120, Math.PI, 0); ctx.lineTo(360, 760); ctx.fill();
    ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 12; ctx.stroke(); bloom(ctx, 240, 520, 200, '#CFE0F5', 0.15);
    ctx.fillStyle = '#3A2A20'; ctx.fillRect(-600, BENCH, W + 1200, 40); ctx.fillStyle = '#20160F'; ctx.fillRect(-600, BENCH + 40, W + 1200, 900);
    // glassware: tubes from a big jar to a flask
    const fx = 700, fy = BENCH;
    ctx.strokeStyle = hexA('#CFE0F5', 0.6); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(500, 760); ctx.lineTo(500, 640); ctx.lineTo(700, 640); ctx.lineTo(700, 820); ctx.stroke();
    rr(ctx, 400, 760, 200, 300, 20); ctx.fillStyle = hexA('#CFE0F5', 0.15); ctx.fill(); ctx.strokeStyle = hexA('#CFE0F5', 0.6); ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = hexA('#9A7A3A', 0.6); ctx.fillRect(404, 860, 192, 196);
    // flask
    ctx.beginPath(); ctx.moveTo(fx - 26, 820); ctx.lineTo(fx - 26, 900); ctx.lineTo(fx - 120, fy - 10); ctx.lineTo(fx + 120, fy - 10); ctx.lineTo(fx + 26, 900); ctx.lineTo(fx + 26, 820); ctx.closePath();
    ctx.fillStyle = hexA('#CFE0F5', 0.12); ctx.fill(); ctx.strokeStyle = hexA('#CFE0F5', 0.7); ctx.lineWidth = 4; ctx.stroke();
    const lv = s.fill;
    if (lv > 0) { ctx.save(); ctx.clip(); const top = lerp(fy - 10, 930, lv); ctx.fillStyle = hexA(C.amber, 0.85); ctx.fillRect(fx - 130, top, 260, fy - top); ctx.restore(); bloom(ctx, fx, fy - 60, 260, C.amber, 0.5 * lv); }
    // drip
    const p = (t * 1.4) % 1; if (s.fill > 0 && s.fill < 1) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(700, 830 + p * 80, 8, 0, 7); ctx.fill(); }
    // two scientists
    figure(ctx, 230, BENCH, { s: 1.0, body: C.violet, rim: C.amber, rimSide: 1, t, look: 0.8, mood: lv > 0.5 ? 'smile' : 'flat', armL: [110, 95], armR: [10, -10] });
    figure(ctx, 930, BENCH, { s: 1.0, body: C.mustard, rim: C.amber, rimSide: -1, t, look: -0.8, mood: lv > 0.5 ? 'o' : 'flat', armL: [110, 95], armR: [170, 190] });
    ctx.restore();
  }

  // ---------- factory vats ----------
  function factory(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px, 0);
    ctx.fillStyle = '#0C1424'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // girders
    ctx.strokeStyle = '#1E2C42'; ctx.lineWidth = 16; for (let x = -200; x < 1400; x += 260) { ctx.beginPath(); ctx.moveTo(x, 320); ctx.lineTo(x + 130, 420); ctx.lineTo(x + 260, 320); ctx.stroke(); }
    ctx.fillStyle = '#1E2C42'; ctx.fillRect(-600, 310, W + 1200, 16);
    // vats
    for (let k = 0; k < 4; k++) {
      const x = 60 + k * 260, a = seg(s.vats, k * 0.15, k * 0.15 + 0.4); if (a <= 0) continue;
      ctx.globalAlpha = a;
      rr(ctx, x, 560, 200, 380, 40); ctx.fillStyle = '#33465F'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.4); ctx.lineWidth = 4; ctx.stroke();
      rr(ctx, x + 70, 640, 60, 240, 20); ctx.fillStyle = '#121C2C'; ctx.fill();
      const lv = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8 + k));
      ctx.fillStyle = hexA(C.amber, 0.85); rr(ctx, x + 76, 880 - 230 * lv, 48, 230 * lv - 6, 16); ctx.fill();
      bloom(ctx, x + 100, 800, 160, C.amber, 0.25);
      ctx.fillStyle = '#2A3A50'; ctx.fillRect(x + 90, 420, 20, 140);
      ctx.globalAlpha = 1;
    }
    // conveyor with vials
    ctx.fillStyle = '#26354F'; ctx.fillRect(-600, 1010, W + 1200, 30); ctx.fillStyle = '#1A2436'; ctx.fillRect(-600, 1040, W + 1200, 600);
    for (let k = 0; k < 14; k++) { const x = ((k * 110 + t * 120) % 1540) - 230; rr(ctx, x, 950, 34, 60, 8); ctx.fillStyle = hexA(C.amber, 0.8); ctx.fill(); ctx.fillStyle = C.white; ctx.fillRect(x + 6, 940, 22, 12); }
    ctx.restore();
  }

  function walker(t) {
    return c => {
      const tin = seg(t, E('london') - 0.2, E('holiday') + 0.6), x = lerp(-120, 300, out(tin));
      const leave = t > L(5) - 0.4;
      if (!leave) figure(c, x, BENCH, { s: 1.05, body: C.coral, rim: C.amber, rimSide: -1, t, step: tin < 1 ? t * 6 : 0, look: 0.6, mood: t > E('dishes') ? 'flat' : 'smile', armL: [110, 95], armR: tin >= 1 ? [20, -20] : [70, 85] });
      else figure(c, 300, BENCH, { s: 1.05, body: C.coral, rim: C.amber, rimSide: -1, t, look: 0.6, mood: 'flat', armL: [200, 250], armR: [-20, -70] });
    };
  }

  function draw(ctx, t) {
    // which set: 0 room(intro), 1 dish, 2 room(nothing), 3 oxford, 4 factory, 5 dish(end)
    const sets = [[0, 0], [L(2) - 0.4, 1], [L(5) - 0.4, 2], [L(6) - 0.4, 3], [L(7) - 0.4, 4], [L(8) - 0.4, 5]];
    let i = 0; for (let k = 0; k < sets.length; k++) if (t >= sets[k][0]) i = k;
    const a = i === 0 ? 1 : seg(t, sets[i][0], sets[i][0] + 0.5);
    const drawSet = (k, c) => {
      if (k === 0) room(c, t, { z: lerp(1.0, 1.25, ease(seg(t, 0, L(2)))), px: lerp(40, -60, ease(seg(t, 0, L(2)))), lamp: 0.5 + 0.5 * seg(t, 0, 1.5), stack: Math.round(lerp(3, 9, seg(t, E('messy') - 0.2, E('messy') + 0.6)) + (t > E('dishes') - 0.2 ? 2 : 0)), oneDish: 0, who: t > E('london') - 0.3 ? walker(t) : null });
      if (k === 1) dishClose(c, t, { z: lerp(1.0, 1.12, ease(seg(t, L(2), L(5)))), mould: seg(t, E('blob') - 0.4, E('landed') + 0.2), halo: ease(seg(t, E('ring') - 0.6, E('gone') + 0.6)), juice: seg(t, E('kills') - 0.3, E('kills') + 0.3) });
      if (k === 2) room(c, t, { z: 1.05, px: -20, lamp: 0.4, stack: 6, oneDish: 1, dust: seg(t, E('falls') - 0.5, E('falls') + 0.5), who: walker(t) });
      if (k === 3) oxford(c, t, { z: lerp(1.0, 1.08, seg(t, L(6), L(7))), fill: ease(seg(t, E('oxford') - 0.3, E('purify') + 0.6)) });
      if (k === 4) factory(c, t, { z: lerp(1.1, 1.0, ease(seg(t, L(7), L(8)))), px: lerp(-40, 40, seg(t, L(7), L(8))), vats: seg(t, E('factories') - 0.4, E('factories') + 0.8) });
      if (k === 5) dishClose(c, t, { z: lerp(1.0, 0.82, ease(seg(t, L(8), E('lives') + 0.5))), mould: 1, halo: 1, juice: 1, lives: seg(t, E('lives') - 1.2, E('lives') + 0.4) });
    };
    if (i > 0 && a < 1) drawSet(i - 1, ctx);
    layer(ctx, a, c => drawSet(i, c));
    const off = (k, x) => x * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 420, 'GREATEST MEDICINE', C.amber, off(1, on('greatest')) * (1 - seg(t, E('messy') - 0.3, E('messy') - 0.1)), 40);
    badge(ctx, 540, 420, 'MESSY LAB BENCH', C.coral, off(1, on('messy')), 42);
    badge(ctx, 540, 420, 'LONDON, 1928', C.amber, off(2, on('year')), 46);
    badge(ctx, 620, 1150, 'OLD DISHES', C.cyan, off(2, on('dishes')), 40);
    badge(ctx, 760, 420, 'SPOILED', C.coral, off(3, on('spoiled')), 46);
    badge(ctx, 380, 1150, 'MOULD', C.teal, off(3, on('blob')), 44);
    badge(ctx, 720, 420, 'CLEAR RING', C.cyan, off(4, on('ring')), 44);
    badge(ctx, 540, 1150, 'BACTERIA GONE', C.coral, off(4, on('gone')), 42);
    badge(ctx, 540, 420, 'KILLS THEM', C.coral, off(5, on('kills')) * (1 - seg(t, E('penicillin') - 0.3, E('penicillin') - 0.1)), 46);
    badge(ctx, 540, 420, 'PENICILLIN', C.amber, off(5, on('penicillin')), 52);
    badge(ctx, 700, 450, 'TOO HARD TO MAKE', C.coral, off(6, on('hard')), 40);
    badge(ctx, 700, 560, 'FALLS APART', C.coral, off(6, on('falls')), 40);
    badge(ctx, 540, 420, 'OVER TEN YEARS LATER', C.cyan, off(7, on('ten')) * (1 - seg(t, E('oxford') - 0.3, E('oxford') - 0.1)), 38);
    badge(ctx, 540, 420, 'OXFORD', C.amber, off(7, on('oxford')), 48);
    badge(ctx, 700, 1150, 'PURIFIED', C.amber, off(7, on('purify')), 44);
    badge(ctx, 540, 420, '1944', C.amber, off(8, on('y1944')), 52);
    badge(ctx, 540, 1150, 'MILLIONS OF DOSES', C.cyan, off(8, on('millions')), 40);
    badge(ctx, 540, 420, 'MANY MILLIONS OF LIVES', C.amber, on('lives', 0.3), 38);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
