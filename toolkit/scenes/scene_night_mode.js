// Scene module: "How night mode photos see in the dark" — sets: night street with a phone → stack of frames up close → street again.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Not one photo', 'Too dark = grainy', 'A quick burst', 'Line them up', 'Average them', 'Details stay', 'Noise cancels', 'Hold still'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const SPECK = ['#EEF3FA', '#FF7A7A', '#7AFFB0', '#7AB0FF'];
  const OFFS = (() => { const r = mulberry(9); return Array.from({ length: 12 }, () => [(r() - 0.5) * 2, (r() - 0.5) * 2, (r() - 0.5) * 2]); })();

  // the photo itself: a little night scene (house, moon, tree), drawn around (0,0)
  function shot(c, w, h, s) {
    const b = s.bright ?? 1;
    c.save(); rr(c, -w / 2, -h / 2, w, h, 18); c.clip();
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
    g.addColorStop(0, mix('#04070D', '#0D1C36', b)); g.addColorStop(1, mix('#070B12', '#1E3354', b));
    c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
    const mx = w * 0.22, my = -h * 0.27, mr = w * 0.08;
    bloom(c, mx, my, mr * 4, '#CFE0F5', 0.35 * b);
    c.fillStyle = mix('#3A4250', '#E8EEF6', b); c.beginPath(); c.arc(mx, my, mr, 0, 7); c.fill();
    // ground
    c.fillStyle = mix('#05080D', '#122036', b); c.fillRect(-w / 2, h * 0.2, w, h);
    // house
    const hx = -w * 0.32, hy = -h * 0.02, hw = w * 0.36, hh = h * 0.22;
    c.fillStyle = mix('#080C14', '#2A3A50', b); c.fillRect(hx, hy, hw, hh);
    c.beginPath(); c.moveTo(hx - 14, hy); c.lineTo(hx + hw / 2, hy - h * 0.12); c.lineTo(hx + hw + 14, hy); c.closePath(); c.fill();
    c.fillStyle = mix('#4A3820', '#F2B25C', b); c.fillRect(hx + hw * 0.18, hy + hh * 0.25, hw * 0.24, hh * 0.3); c.fillRect(hx + hw * 0.58, hy + hh * 0.25, hw * 0.24, hh * 0.3);
    bloom(c, hx + hw / 2, hy + hh * 0.4, hw * 0.8, C.amber, 0.25 * b);
    // tree
    const tx = w * 0.26, ty = h * 0.2;
    c.fillStyle = mix('#06090F', '#1B2B22', b); c.fillRect(tx - 8, ty - h * 0.12, 16, h * 0.12);
    c.beginPath(); c.arc(tx, ty - h * 0.17, w * 0.11, 0, 7); c.fill();
    // highlight what stays (details)
    if (s.hl > 0) {
      c.save(); c.strokeStyle = hexA(C.amber, s.hl); c.lineWidth = 5; c.shadowColor = C.amber; c.shadowBlur = 16;
      c.beginPath(); c.arc(mx, my, mr + 10, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(hx - 14, hy); c.lineTo(hx + hw / 2, hy - h * 0.12); c.lineTo(hx + hw + 14, hy); c.lineTo(hx + hw, hy); c.lineTo(hx + hw, hy + hh); c.lineTo(hx, hy + hh); c.lineTo(hx, hy); c.closePath(); c.stroke();
      c.beginPath(); c.arc(tx, ty - h * 0.17, w * 0.11 + 8, 0, 7); c.stroke();
      c.restore();
    }
    // speckles (random each frame and each card)
    const n = s.noise || 0;
    if (n > 0.01) {
      const r = mulberry(s.seed | 0), cnt = Math.round(w * h / 380);
      for (let k = 0; k < cnt; k++) {
        const x = (r() - 0.5) * w, y = (r() - 0.5) * h, a = r() * n, z = 3 + r() * 5, col = SPECK[(r() * 4) | 0];
        if (s.split && x < 0 && s.splitL !== undefined) { c.globalAlpha = r() * s.splitL; } else c.globalAlpha = a;
        c.fillStyle = col; c.fillRect(x, y, z, z);
      }
      c.globalAlpha = 1;
    }
    c.restore();
    // print border
    c.save(); rr(c, -w / 2, -h / 2, w, h, 18); c.strokeStyle = hexA(C.white, 0.85); c.lineWidth = 8; c.shadowColor = hexA(C.cyan, 0.6); c.shadowBlur = 24; c.stroke(); c.restore();
  }
  // stack of n cards, spread (fan offset), jitter (misalignment) and top card noise
  function stack(c, t, cx, cy, w, h, s) {
    const n = Math.max(1, Math.floor(s.n));
    const fr = Math.floor(t * 12);
    for (let k = n - 1; k >= 0; k--) {
      const o = OFFS[k];
      const dx = k * s.spread * 14 + o[0] * s.jit * 60, dy = -k * s.spread * 14 + o[1] * s.jit * 50, rot = o[2] * s.jit * 0.12;
      c.save(); c.translate(cx + dx, cy + dy); c.rotate(rot);
      c.globalAlpha = k === 0 ? 1 : (s.backA ?? 1) * (0.55 + 0.45 * (1 - k / 12));
      if (k === 0) shot(c, w, h, { bright: s.bright, noise: s.noise, seed: fr * 31 + 7, hl: s.hl });
      else shot(c, w, h, { bright: s.bright * 0.8, noise: s.noise * 0.6, seed: fr * 31 + k * 101 });
      c.restore();
    }
    c.globalAlpha = 1;
  }

  // ---------- set A: night street ----------
  const WIN = (() => { const r = mulberry(21); return Array.from({ length: 34 }, () => [r() * 1080, 640 + r() * 380, r()]); })();
  function street(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 900, s.px || 0, 0);
    const g = ctx.createLinearGradient(0, -200, 0, 1150); g.addColorStop(0, '#08101E'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, 1850);
    const r = mulberry(3); for (let k = 0; k < 60; k++) { ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t + k)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(r() * 1080, 320 + r() * 300, 1 + r() * 1.6, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // buildings
    ctx.fillStyle = '#0C1626';
    [[-120, 640, 240], [110, 700, 180], [300, 600, 200], [520, 680, 170], [700, 620, 220], [930, 700, 260]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 1150 - y));
    for (const [x, y, p] of WIN) { ctx.fillStyle = hexA(C.amber, 0.12 + 0.35 * p); ctx.fillRect(x, y, 10, 14); }
    // street lamp
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(872, 720, 14, 430); ctx.fillRect(820, 712, 70, 12);
    bloom(ctx, 826, 740, 360, C.amber, 0.45); bloom(ctx, 826, 1150, 300, C.amber, 0.2);
    ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(826, 730, 22, 10, 0, 0, 7); ctx.fill();
    // ground
    ctx.fillStyle = '#0D1522'; ctx.fillRect(-700, 1150, W + 1400, 900);
    ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(-700, 1150, W + 1400, 3);
    const f = figure(ctx, 270, 1150, { body: C.teal, rim: C.amber, rimSide: 1, t, look: 0.7, headTilt: 4, mood: s.mood || 'flat', armL: [110, 95], armR: [-38, -62], holdPhone: true, phoneGlow: s.flash > 0 ? C.white : C.cyan });
    if (s.flash > 0) bloom(ctx, f.hand[0], f.hand[1] - 10, 260, C.white, 0.7 * s.flash);
    ctx.restore();
    return f.hand;
  }

  // ---------- set B: the stack up close ----------
  function desk(ctx, t) {
    const g = ctx.createRadialGradient(540, 700, 50, 540, 800, 1100); g.addColorStop(0, '#1A2B45'); g.addColorStop(1, '#070C16');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    bloom(ctx, 540, 700, 700, C.cyan, 0.1);
  }

  function draw(ctx, t) {
    const toB = seg(t, L(3) - 0.45, L(3) + 0.05), toA = seg(t, L(7) - 0.45, L(7) + 0.05);
    const aA = 1 - toB + toA, aB = toB - toA;
    // -------- set A --------
    layer(ctx, clamp(aA), c => {
      const late = t > L(5);
      // shutter flashes during the burst
      const b0 = E('fires') - 0.1, b1 = L(3) - 0.5;
      let flash = 0;
      if (!late && t > b0 && t < b1) { const ph = ((t - b0) * 5) % 1; flash = ph < 0.25 ? 1 - ph / 0.25 : 0; }
      const z = late ? lerp(1.0, 1.05, seg(t, L(7), TL.duration)) : lerp(1, 1.1, ease(seg(t, L(1) - 0.3, L(1) + 0.8))) * (1 - 0.06 * ease(seg(t, L(2) - 0.3, L(2) + 0.5)));
      const hand = street(c, t, { z, cx: 600, cy: 760, px: Math.sin(t * 0.4) * 8, flash, mood: late ? 'smile' : (t > E('grainy') ? 'worry' : 'flat') });
      c.save(); camera(c, z, 600, 760, Math.sin(t * 0.4) * 8, 0);
      if (!late) {
        // the card(s) above the street
        const app = out(seg(t, E('one') - 0.3, E('one') + 0.3));
        const fan = ease(seg(t, E('stack') - 0.2, E('stack') + 0.5)) * (1 - ease(seg(t, L(1) - 0.3, L(1) + 0.3)));
        let n = 1 + fan * 7;
        // burst: frames fly out of the phone one by one
        const bt = seg(t, b0, b1);
        const nb = t > b0 ? Math.min(12, 1 + Math.floor((t - b0) * 5)) : 0;
        if (t > b0) n = nb;
        c.save(); c.globalAlpha = app;
        const sc = 0.6 + 0.4 * out(seg(t, E('one') - 0.3, E('one') + 0.4));
        c.translate(640, 600); c.scale(sc, sc);
        stack(c, t, 0, 0, 400, 500, { n, spread: t > b0 ? 0.9 : fan, jit: t > b0 ? 0.35 : 0, noise: t > E('single') - 0.4 ? 1 : 0.5, bright: t > E('single') - 0.4 ? 0.55 : 0.75 });
        c.restore();
        // a frame in flight
        if (t > b0 && nb < 12 && t < b1) {
          const ph = ((t - b0) * 5) % 1, p = out(ph);
          const x = lerp(hand[0], 640, p), y = lerp(hand[1] - 20, 600, p), s2 = lerp(0.12, 0.9, p);
          c.save(); c.translate(x, y); c.scale(s2, s2); c.globalAlpha = 0.9; shot(c, 400, 500, { bright: 0.55, noise: 1, seed: Math.floor(t * 12) * 7 + 3 }); c.restore();
        }
      } else {
        // final: one clean photo, glowing
        const p = out(seg(t, L(7) - 0.2, L(7) + 0.5));
        bloom(c, 640, 600, 420, C.cyan, 0.25 * p);
        c.save(); c.globalAlpha = p; c.translate(640, 600); shot(c, 400, 500, { bright: 1, noise: 0.06, seed: 5 }); c.restore();
      }
      c.restore();
    });
    // -------- set B --------
    layer(ctx, clamp(aB), c => {
      desk(c, t);
      const z = lerp(1.0, 1.06, seg(t, L(3), L(7)));
      c.save(); camera(c, z, 540, 700, 0, 0);
      const al = ease(seg(t, E('lines') + 0.1, E('shake') + 0.6));
      const shake = t < E('shake') + 0.6 ? 1 : 0;
      const jit = (1 - al) * (1 + 0.15 * Math.sin(t * 9) * shake);
      const merge = ease(seg(t, E('avg') - 0.1, E('together') + 0.5));
      const noise = lerp(1, 0.4, merge) * (1 - 0.9 * ease(seg(t, E('random'), E('cancel') + 0.4)));
      const bright = lerp(0.55, 0.85, merge) + 0.15 * ease(seg(t, E('real'), E('stay')));
      const hl = seg(t, E('every') - 0.3, E('every') + 0.2) * (1 - seg(t, L(6) - 0.3, L(6)));
      const split = t > L(6) - 0.2;
      if (!split) {
        stack(c, t, 540, 650, 560, 690, { n: 12, spread: 0.25 * (1 - merge), jit, noise, bright, hl, backA: 1 - merge });
      } else {
        // split comparison: single shot (left) vs stack (right)
        const sp = out(seg(t, L(6) - 0.2, L(6) + 0.4));
        c.save(); c.translate(540, 650);
        c.save(); c.beginPath(); c.rect(-400, -500, 400, 1000); c.clip();
        shot(c, 560, 690, { bright: 0.55, noise: 1, seed: Math.floor(t * 12) * 13 }); c.restore();
        c.save(); c.beginPath(); c.rect(0, -500, 400, 1000); c.clip();
        shot(c, 560, 690, { bright: 1, noise, seed: Math.floor(t * 12) * 17 }); c.restore();
        c.strokeStyle = C.cyan; c.lineWidth = 6; c.shadowColor = C.cyan; c.shadowBlur = 16; c.globalAlpha = sp;
        c.beginPath(); c.moveTo(0, -345 * sp); c.lineTo(0, 345 * sp); c.stroke();
        c.restore();
        badge(c, 390, 370, 'SINGLE', C.coral, sp, 34);
        badge(c, 690, 370, 'STACK', C.cyan, sp, 34);
      }
      c.restore();
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // -------- badges --------
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    badge(ctx, 640, 950, 'NOT ONE PHOTO', C.coral, off(0, seg(t, E('one') - 0.2, E('one') + 0.15)) * (1 - seg(t, E('stack') - 0.3, E('stack') - 0.1)), 40);
    badge(ctx, 640, 950, 'A STACK', C.cyan, off(1, seg(t, E('stack') - 0.15, E('stack') + 0.2)), 46);
    badge(ctx, 640, 950, 'GRAINY', C.coral, off(2, seg(t, E('grainy') - 0.2, E('grainy') + 0.15)), 46);
    badge(ctx, 640, 950, 'BURST', C.amber, off(3, seg(t, E('burst') - 0.2, E('burst') + 0.15)), 46);
    badge(ctx, 540, 1075, 'LINED UP', C.cyan, off(4, seg(t, E('lines') - 0.2, E('lines') + 0.15)), 40);
    badge(ctx, 540, 1075, 'AVERAGED', C.amber, off(5, seg(t, E('avg') - 0.2, E('avg') + 0.15)), 40);
    badge(ctx, 540, 1075, 'DETAILS STAY', C.amber, off(6, seg(t, E('stay') - 0.25, E('stay') + 0.1)), 40);
    badge(ctx, 540, 1075, 'NOISE CANCELS', C.cyan, off(7, seg(t, E('cancel') - 0.2, E('cancel') + 0.15)), 40);
    const hs = seg(t, E('hold2') - 0.2, E('hold2') + 0.15);
    badge(ctx, 640, 960, 'HOLD STILL', C.cyan, hs, 40);
    meter(ctx, 470, 1035, 340, ease(seg(t, E('hold2'), TL.duration - 0.3)), C.cyan, hs);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
