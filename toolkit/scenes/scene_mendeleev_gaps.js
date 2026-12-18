// Scene module: "How Mendeleev's table predicted missing elements" — sets: candlelit 1869 study with a wall board of element
// cards (table with gaps → line-up by weight → colours repeat → stacked into rows → gaps + prediction note) → French lab at
// night (new silvery metal) → study (card fits, density bars off then matching, two more gaps fill).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Holes on purpose', 'Line them up', 'A pattern repeats', 'Rows and columns', 'Leave a gap',
    'Predict the missing', 'A new metal', 'Fits... almost', 'He was right', 'Two more gaps'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const FAM = [C.coral, C.mustard, C.teal, C.violet, C.cyan, '#E07AA8'];
  const SILVER = '#C9D3E2';
  const GX = 290, GY = 380, CW = 96, CH = 110, PX = 108, PY = 124;
  const GAPS = [[3, 2], [3, 3], [2, 1]];          // gallium first, then the two later ones
  const isGap = (r, c) => GAPS.some(g => g[0] === r && g[1] === c);
  const CELLS = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) if (!isGap(r, c)) CELLS.push([r, c]);
  const cellXY = (r, c) => [GX + c * PX, GY + r * PY];

  function card(ctx, x, y, w, h, col, colAmt, a, label, glow = 0) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a);
    if (glow > 0) bloom(ctx, x + w / 2, y + h / 2, w * 1.4, col, 0.5 * glow);
    rr(ctx, x, y, w, h, 10); ctx.fillStyle = mix('#3A3428', mix('#2A3A50', col, 0.55), colAmt); ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, 10); ctx.clip();
    rr(ctx, x - 4, y + 3, w, h, 10); ctx.strokeStyle = hexA(colAmt > 0.3 ? col : C.amber, 0.8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    ctx.fillStyle = hexA('#F4EBD8', 0.75);
    if (label) { ctx.font = `700 ${Math.round(h * 0.38)}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(label, x + w / 2, y + h * 0.48); }
    else { ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.42, w * 0.14, 0, 7); ctx.fill(); ctx.fillRect(x + w * 0.25, y + h * 0.7, w * 0.5, h * 0.06); }
    ctx.restore();
  }
  function gapMark(ctx, r, c, a, q, t) {
    if (a <= 0) return;
    const [x, y] = cellXY(r, c);
    ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([12, 9]); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
    rr(ctx, x, y, CW, CH, 10); ctx.stroke(); ctx.setLineDash([]);
    if (q > 0) { ctx.globalAlpha = a * q; ctx.fillStyle = C.amber; ctx.font = `700 62px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', x + CW / 2, y + CH / 2 + 3 + Math.sin(t * 3 + c) * 4); }
    ctx.restore();
    bloom(ctx, x + CW / 2, y + CH / 2, 110, C.amber, 0.25 * a * (0.7 + 0.3 * Math.sin(t * 4 + r)));
  }

  // ---------- set A: candlelit study ----------
  function study(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120F18'); g.addColorStop(1, '#221A1A');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    for (let k = -4; k < 16; k++) { ctx.fillStyle = k % 2 ? 'rgba(255,220,170,0.025)' : 'rgba(0,0,0,0.06)'; ctx.fillRect(k * 90, -500, 90, 1650); }
    // window + moon
    rr(ctx, 40, 360, 190, 300, 90); ctx.fillStyle = '#0D1A2E'; ctx.fill();
    ctx.save(); rr(ctx, 40, 360, 190, 300, 90); ctx.clip(); bloom(ctx, 150, 450, 160, '#DCE6F5', 0.35); ctx.fillStyle = '#E6EDF7'; ctx.beginPath(); ctx.arc(150, 450, 30, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#3A2E26'; ctx.lineWidth = 10; rr(ctx, 40, 360, 190, 300, 90); ctx.stroke(); ctx.beginPath(); ctx.moveTo(135, 360); ctx.lineTo(135, 660); ctx.stroke();
    // board
    rr(ctx, GX - 34, GY - 34, 6 * PX + 56, 4 * PY + 56, 18); ctx.fillStyle = '#2B2420'; ctx.fill(); ctx.strokeStyle = '#4A3A2C'; ctx.lineWidth = 8; ctx.stroke();
    // candle light
    const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3);
    bloom(ctx, 900, 930, 700, C.amber, 0.28 * fl);
    // gaps
    GAPS.forEach(([r, c], k) => gapMark(ctx, r, c, s.gapA[k], s.gapQ, t));
    // cards: grid <-> line-up
    CELLS.forEach(([r, c], i) => {
      const [gx, gy] = cellXY(r, c);
      const lx = 120 + i * 74 - s.scroll, ly = 600;
      const st = clamp(s.stack * 1.6 - (i / CELLS.length) * 0.6), u = ease(s.lineUp * (1 - st) + (s.lineUp > 0 ? 0 : 0));
      const k = s.stack > 0 ? 1 - ease(st) : ease(s.lineUp);
      const x = lerp(gx, lx, k), y = lerp(gy, ly, k) - (s.stack > 0 ? Math.sin(Math.PI * ease(st)) * 60 : 0);
      const w = lerp(CW, 64, k), h = lerp(CH, 76, k);
      const pop = s.appear ? seg(s.appear, i / CELLS.length * 0.8, i / CELLS.length * 0.8 + 0.2) : 1;
      const hop = s.hop * Math.max(0, Math.sin(t * 6 - c * 0.9)) * 14;
      card(ctx, x, y - hop, w, h, FAM[c], s.colAmt, pop * s.dim + 0.001, null, s.allGlow);
    });
    // filled gaps
    GAPS.forEach(([r, c], k) => {
      const f = s.fill[k]; if (f <= 0) return;
      const [x, y] = cellXY(r, c), p = out(f);
      const sx = k === 0 ? 1100 : 600, sy = k === 0 ? 300 : 1300;
      card(ctx, lerp(sx, x, p), lerp(sy, y, p), CW, CH, k === 0 ? SILVER : FAM[c], 1, clamp(f * 3), k === 0 ? 'Ga' : null, s.fitGlow[k]);
    });
    // desk + candle
    ctx.fillStyle = '#3A2A1E'; ctx.fillRect(250, 1000, 760, 26); ctx.fillStyle = '#1C140F'; ctx.fillRect(270, 1026, 22, 300); ctx.fillRect(960, 1026, 22, 300);
    ctx.fillStyle = '#E9DFC8'; ctx.save(); ctx.translate(560, 990); ctx.rotate(-0.06); ctx.fillRect(-80, -8, 160, 10); ctx.restore();
    ctx.fillStyle = '#EDE3CC'; ctx.fillRect(888, 930, 24, 70); ctx.fillStyle = '#2A1F17'; ctx.fillRect(870, 994, 60, 8);
    ctx.save(); ctx.translate(900, 918); ctx.scale(1, 1 + 0.08 * Math.sin(t * 17)); ctx.fillStyle = '#FFD58A'; ctx.shadowColor = C.amber; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.ellipse(0, 0, 9, 18, 0, 0, 7); ctx.fill(); ctx.restore();
    // man
    figure(ctx, 150, 1150, { s: 0.8, body: C.mustard, rim: C.amber, rimSide: 1, t, look: s.look, mood: s.mood, armL: [110, 95], armR: s.arm });
    // prediction note
    if (s.note > 0) {
      const a = s.note, sc = settle(a), [nx, ny] = cellXY(3, 2);
      ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(lerp(nx + CW / 2, 600, out(a)), lerp(ny + CH / 2, 620, out(a))); ctx.scale(sc, sc); ctx.rotate(-0.03);
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; rr(ctx, -230, -170, 460, 340, 14); ctx.fillStyle = '#EADFC6'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = C.coral; ctx.font = `700 90px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, -88);
      ctx.fillStyle = '#3A2E26'; ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'left';
      const rows = [['WEIGHT', s.w1], ['DENSITY', s.w2]];
      rows.forEach(([lab, f], k) => {
        if (f <= 0) return; const yy = 10 + k * 90;
        ctx.globalAlpha = clamp(a * 2) * clamp(f * 3); ctx.fillText(lab, -195, yy);
        ctx.strokeStyle = '#3A2E26'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(30, yy + 4);
        for (let x = 30; x < 30 + 160 * out(f); x += 10) ctx.lineTo(x, yy + 4 + Math.sin(x * 0.3) * 5); ctx.stroke();
      });
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- set B: French lab, a new metal ----------
  const BOTT = (() => { const r = mulberry(17); return Array.from({ length: 14 }, (_, i) => ({ x: 120 + (i % 7) * 120 + r() * 30, y: i < 7 ? 520 : 720, h: 60 + r() * 60, c: [C.teal, C.violet, C.cyan, C.mustard][i % 4] })); })();
  function lab(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1530'); g.addColorStop(1, '#1A1A34');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    for (const yy of [520, 720]) { ctx.fillStyle = '#2A2A48'; ctx.fillRect(60, yy, 900, 14); }
    for (const b of BOTT) {
      ctx.fillStyle = hexA(b.c, 0.5); rr(ctx, b.x, b.y - b.h, 44, b.h, 10); ctx.fill(); ctx.fillStyle = '#2A2A48'; ctx.fillRect(b.x + 14, b.y - b.h - 16, 16, 18);
      bloom(ctx, b.x + 22, b.y - b.h / 2, 70, b.c, 0.15);
    }
    ctx.fillStyle = '#26223E'; ctx.fillRect(-200, 1000, W + 400, 26); ctx.fillStyle = '#100F1E'; ctx.fillRect(-200, 1026, W + 400, 600);
    // burner glow on bench
    bloom(ctx, 760, 960, 220, C.cyan, 0.35); ctx.fillStyle = '#3A3A5C'; ctx.fillRect(735, 940, 50, 60);
    const fig = figure(ctx, 360, 1150, { s: 0.85, body: C.teal, rim: C.cyan, rimSide: 1, t, look: 0.6, mood: s.found > 0.5 ? 'o' : 'flat', armL: [110, 95], armR: [-30 - 40 * s.lift, -70 - 20 * s.lift] });
    const [hx, hy] = fig.hand;
    // crucible with a silvery blob
    bloom(ctx, hx + 10, hy - 30, 260, SILVER, 0.35 + 0.45 * s.found);
    ctx.fillStyle = '#5A6378'; ctx.beginPath(); ctx.moveTo(hx - 40, hy - 46); ctx.lineTo(hx + 60, hy - 46); ctx.lineTo(hx + 44, hy + 6); ctx.lineTo(hx - 24, hy + 6); ctx.fill();
    const bg = ctx.createRadialGradient(hx, hy - 58, 2, hx + 10, hy - 50, 44); bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, SILVER);
    ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(hx + 10, hy - 50, 42, 16 + 3 * Math.sin(t * 3), 0, 0, 7); ctx.fill();
    ctx.restore();
  }

  // ---------- density comparison panel (screen space) ----------
  function bars(ctx, a, meas, ok) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    rr(ctx, 110, 360, 760, 190, 24); ctx.fillStyle = hexA(C.badge, 0.92); ctx.fill(); ctx.strokeStyle = hexA(ok ? C.teal : C.amber, 0.7); ctx.lineWidth = 3; ctx.stroke();
    ctx.font = `700 34px ${FONT}`; ctx.fillStyle = C.white; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillText('PREDICTED', 140, 415); ctx.fillText('MEASURED', 140, 495);
    ctx.restore();
    meter(ctx, 390, 402, 450, 0.82, C.amber, a);
    meter(ctx, 390, 482, 450, meas, ok ? C.teal : C.coral, a);
  }

  function draw(ctx, t) {
    const aLab = seg(t, L(6) - 0.45, L(6) + 0.05) * (1 - seg(t, L(7) - 0.45, L(7) + 0.05));
    const fillAt = (e, d = 0.7) => seg(t, E(e) - 0.5, E(e) - 0.5 + d);
    const sA = {
      z: t < L(1) ? lerp(1.04, 1.12, ease(seg(t, 0, L(1)))) : t < L(4) ? lerp(1.04, 1.08, ease(seg(t, L(1), L(4)))) : t < L(6) ? lerp(1.08, 1.2, ease(seg(t, L(4), L(6)))) : t < L(9) ? 1.14 : lerp(1.14, 1.0, ease(seg(t, L(9), TL.duration))),
      cx: t < L(4) ? 560 : t < L(6) ? lerp(560, 600, ease(seg(t, L(4), L(5)))) : 570, cy: t < L(4) ? 740 : t < L(6) ? lerp(740, 720, ease(seg(t, L(4), L(5)))) : 730,
      lineUp: seg(t, E('lined') - 0.4, E('lined') + 0.8), stack: seg(t, E('stacked') - 0.1, E('column') + 0.2),
      scroll: lerp(0, 560, ease(seg(t, E('weight') - 0.6, E('round') + 0.3))),
      colAmt: t < L(1) ? 1 : t < L(2) ? 1 - seg(t, E('lined') - 0.3, E('lined') + 0.3) : seg(t, E('similar') - 0.2, E('similar') + 0.4),
      hop: seg(t, E('similar'), E('similar') + 0.3) * (1 - seg(t, E('stacked') - 0.3, E('stacked'))),
      dim: 1, appear: 0, allGlow: seg(t, E('twenty') - 0.2, E('twenty') + 0.6) * 0.6,
      gapA: GAPS.map((_, k) => {
        const early = seg(t, E('holes') - 0.3, E('holes') + 0.2) * (1 - seg(t, E('lined') - 0.5, E('lined') - 0.1));
        const late = seg(t, E('nothing') - 0.2, E('nothing') + 0.3);
        return Math.max(early, late) * (1 - seg(t, [E('fit'), E('two'), E('filled')][k] - 0.3, [E('fit'), E('two'), E('filled')][k] + 0.1));
      }),
      gapQ: Math.max(seg(t, E('holes'), E('holes') + 0.3) * (1 - seg(t, E('lined') - 0.5, E('lined'))), seg(t, E('gap') - 0.2, E('gap') + 0.3)),
      fill: [fillAt('fit'), fillAt('two'), fillAt('filled')],
      fitGlow: [seg(t, E('fit'), E('fit') + 0.3) * (1 - seg(t, E('fit') + 1.0, E('fit') + 2.0)) + seg(t, E('right') - 0.2, E('right') + 0.3) * (1 - seg(t, L(9), L(9) + 0.5)),
        seg(t, E('two'), E('two') + 0.3), seg(t, E('filled'), E('filled') + 0.3)],
      note: seg(t, E('described') - 0.2, E('described') + 0.4) * (1 - seg(t, L(6) - 0.5, L(6) - 0.1)),
      w1: seg(t, E('weight2') - 0.15, E('weight2') + 0.5), w2: seg(t, E('density1') - 0.15, E('density1') + 0.5),
      look: t > E('said') - 0.2 && t < L(8) ? 0.9 : 0.6,
      mood: t < E('bet') ? 'flat' : t < L(1) ? 'smile' : t > E('off') - 0.1 && t < E('said') ? 'flat' : t > E('right') - 0.2 ? 'smile' : t > E('described') ? 'smile' : 'flat',
      arm: (t > E('gap') - 0.3 && t < L(6)) || (t > E('said') - 0.3 && t < L(8)) ? [-25, -15] : (t > E('stacked') - 0.2 && t < E('column') + 0.5) ? [-40 + 10 * Math.sin(t * 4), -30] : [70, 85]
    };
    if (aLab < 1) study(ctx, t, sA);
    layer(ctx, aLab, c => lab(c, t, { z: lerp(1.05, 1.15, ease(seg(t, L(6), L(7)))), lift: seg(t, E('found') - 0.4, E('found') + 0.3), found: seg(t, E('gallium') - 0.4, E('gallium')) }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    // density bars during lines 7-8
    const bA = seg(t, E('density2') - 0.3, E('density2') + 0.2) * (1 - seg(t, L(9) - 0.3, L(9)));
    const meas = lerp(0.62, 0.82, ease(seg(t, E('purer'), E('right') + 0.1)));
    bars(ctx, bA, meas, t > E('right') - 0.1);
    badge(ctx, 560, 440, '1869', C.amber, off(1, on('1869', 0.3)) * (1 - seg(t, E('holes') - 0.3, E('holes') - 0.1)), 54);
    badge(ctx, 560, 440, 'GAPS LEFT ON PURPOSE', C.amber, off(1, on('holes')), 44);
    badge(ctx, 560, 440, 'BY WEIGHT', C.amber, off(2, on('weight')), 50);
    badge(ctx, 560, 440, 'PATTERN!', C.teal, off(3, on('pattern')), 50);
    badge(ctx, 560, 440, 'SAME COLUMN', C.teal, off(4, on('column', 0.3)) * seg(t, E('rows'), E('rows') + 0.1), 48);
    badge(ctx, 560, 440, 'MISSING', C.coral, off(5, on('missing', 0.3)), 50);
    badge(ctx, 560, 440, '6 YEARS LATER', C.cyan, off(7, on('six', 0.2)) * (1 - seg(t, E('gallium') - 0.4, E('gallium') - 0.2)), 50);
    badge(ctx, 560, 440, 'GALLIUM', SILVER, off(7, on('gallium')), 54);
    badge(ctx, 560, 640, 'IT FITS', C.teal, on('fit') * (1 - seg(t, E('density2') - 0.4, E('density2') - 0.2)), 50);
    badge(ctx, 560, 640, 'DENSITY OFF', C.coral, on('off') * (1 - seg(t, E('measure') - 0.4, E('measure') - 0.2)), 50);
    badge(ctx, 560, 640, 'MEASURE AGAIN', C.amber, on('measure') * (1 - seg(t, E('purer') - 0.4, E('purer') - 0.2)), 50);
    badge(ctx, 560, 640, 'PURER SAMPLE', SILVER, on('purer') * (1 - seg(t, E('right') - 0.4, E('right') - 0.2)), 48);
    badge(ctx, 560, 640, 'HE WAS RIGHT', C.teal, off(9, on('right')), 50);
    badge(ctx, 560, 440, '2 MORE GAPS', C.amber, on('two') * (1 - seg(t, E('twenty') - 0.4, E('twenty') - 0.2)), 50);
    badge(ctx, 560, 440, 'WITHIN 20 YEARS', C.amber, on('twenty', 0.25), 48);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
