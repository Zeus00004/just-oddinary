// Scene module: "How noise-cancelling headphones erase sound" — set: night train carriage + wave panel.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Noise vs noise', 'Sound is a wave', 'Mics listen', 'The opposite wave', 'They cancel', 'Interference', 'Best on steady hums', 'Voices slip through', 'Music on top'];
  const LIGHTS = (() => { const r = mulberry(12); return Array.from({ length: 18 }, () => ({ x: r() * 1400, y: 470 + r() * 260, r: 3 + r() * 6, c: r() < 0.6 ? C.amber : C.cyan, d: 0.3 + r() * 0.7 })); })();

  function train(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, s.px || 0, s.py || 0);
    ctx.fillStyle = '#0E1828'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // ceiling strip
    ctx.fillStyle = '#16233A'; ctx.fillRect(-600, 330, W + 1200, 80);
    bloom(ctx, 540, 380, 520, '#BFEFFF', 0.16); ctx.fillStyle = hexA('#BFEFFF', 0.8); rr(ctx, 160, 372, 760, 12, 6); ctx.fill();
    // windows with passing city
    for (const wx of [70, 590]) {
      const ww = 420, wy = 450, wh = 300;
      ctx.save(); rr(ctx, wx, wy, ww, wh, 30); ctx.clip();
      const g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#060C18'); g.addColorStop(1, '#13223A'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
      for (const l of LIGHTS) {
        const x = ((l.x - t * 260 * l.d) % 1400 + 1400) % 1400 - 160;
        ctx.fillStyle = hexA(l.c, 0.8 * l.d); ctx.fillRect(x, l.y, 18 + 60 * l.d, l.r);
      }
      ctx.fillStyle = '#0A1220'; for (let k = 0; k < 4; k++) { const x = ((k * 380 - t * 520) % 1520 + 1520) % 1520 - 200; ctx.fillRect(x, wy, 14, wh); }
      ctx.restore();
      ctx.strokeStyle = C.slate; ctx.lineWidth = 14; rr(ctx, wx, wy, ww, wh, 30); ctx.stroke();
    }
    // wall & seats
    ctx.fillStyle = '#1A2840'; ctx.fillRect(-600, 760, W + 1200, 300);
    ctx.fillStyle = hexA(C.amber, 0.2); ctx.fillRect(-600, 780, W + 1200, 4);
    for (const x of [140, 660]) { rr(ctx, x, 900, 300, 150, 24); ctx.fillStyle = '#2B3B5A'; ctx.fill(); rr(ctx, x, 820, 300, 90, 20); ctx.fillStyle = '#33476A'; ctx.fill(); }
    // floor
    ctx.fillStyle = '#0B1424'; ctx.fillRect(-600, 1060, W + 1200, 900);
    ctx.fillStyle = hexA('#BFEFFF', 0.05); ctx.fillRect(-600, 1060, W + 1200, 6);
    // rumble lines on floor
    if (s.rumble > 0) {
      ctx.strokeStyle = hexA(C.amber, 0.5 * s.rumble); ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let k = 0; k < 5; k++) { const y = 1100 + k * 22; ctx.beginPath(); for (let x = 0; x <= 1080; x += 20) { const yy = y + Math.sin(x * 0.04 + t * 12 + k) * 6; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); }
    }
    if (s.figure) s.figure(ctx);
    ctx.restore();
  }
  function headphones(ctx, head, s, glow) {
    const [hx, hy] = head;
    ctx.strokeStyle = '#2E3A50'; ctx.lineWidth = 14 * s; ctx.beginPath(); ctx.arc(hx, hy - 4 * s, 60 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    for (const k of [-1, 1]) {
      rr(ctx, hx + k * 58 * s - 18 * s, hy - 28 * s, 36 * s, 60 * s, 14 * s); ctx.fillStyle = C.coral; ctx.fill();
      if (glow > 0) { bloom(ctx, hx + k * 72 * s, hy - 20 * s, 60 * s, C.cyan, glow); ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(hx + k * 72 * s, hy - 20 * s, 7 * s, 0, 7); ctx.fill(); }
    }
  }
  // wave panel (screen space)
  function wavePanel(ctx, t, o) {
    if (o.a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(o.a * 2);
    const x0 = 90, y0 = 430, w = 760, h = 330;
    rr(ctx, x0, y0, w, h, 26); ctx.fillStyle = 'rgba(10,18,32,0.88)'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 3; ctx.stroke();
    const mid = y0 + h / 2;
    ctx.strokeStyle = hexA(C.white, 0.15); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 20, mid); ctx.lineTo(x0 + w - 20, mid); ctx.stroke();
    const wave = (col, amp, ph, draw, jag = 0) => {
      if (draw <= 0) return;
      ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath();
      const end = x0 + 30 + (w - 60) * draw;
      for (let x = x0 + 30; x <= end; x += 6) {
        const u = (x - x0) / w;
        let y = Math.sin(u * 14 + t * 5 + ph) * amp;
        if (jag) y += Math.sin(u * 47 + t * 9) * amp * 0.45 * jag + (Math.sin(u * 9 + t * 2) > 0.7 ? amp * 0.6 * jag : 0);
        x === x0 + 30 ? ctx.moveTo(x, mid + y) : ctx.lineTo(x, mid + y);
      }
      ctx.stroke(); ctx.shadowBlur = 0;
    };
    const A = 95;
    const merge = o.merge || 0;
    wave(C.amber, A * (1 - merge), 0, o.noise, o.jag);
    wave(C.cyan, -A * (1 - merge), 0, o.anti);
    if (merge > 0) {
      // residual: flat for steady noise, leftover spikes for voices
      ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.beginPath();
      for (let x = x0 + 30; x <= x0 + w - 30; x += 6) { const u = (x - x0) / w; const y = (o.jag || 0) * (Math.sin(u * 47 + t * 9) * A * 0.45 + (Math.sin(u * 9 + t * 2) > 0.7 ? A * 0.6 : 0)) * merge; x === x0 + 30 ? ctx.moveTo(x, mid + y) : ctx.lineTo(x, mid + y); }
      ctx.globalAlpha = clamp(o.a * 2) * merge; ctx.stroke(); ctx.globalAlpha = clamp(o.a * 2);
    }
    if (o.peaks > 0) {
      for (let k = 0; k < 3; k++) {
        const u = (Math.PI / 2 - t * 5 + k * 2 * Math.PI) / 14; const uu = ((u % (2 * Math.PI / 14)) + 2 * Math.PI / 14) % (2 * Math.PI / 14) + k * 2 * Math.PI / 14 + 0.05;
        const x = x0 + uu * w; if (x > x0 + w - 40) continue;
        arrow(ctx, x, mid - A - 10, x, mid + A - 10, o.peaks, C.white);
      }
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const panelA = seg(t, E('wave') - 0.4, E('wave')) * (1 - seg(t, L(8) - 0.3, L(8) + 0.1));
    const z = lerp(1.0, 1.12, ease(seg(t, 0, L(1)))) * (t > L(8) - 0.3 ? lerp(1, 0.94, ease(seg(t, L(8) - 0.3, L(8) + 1))) : 1);
    const quiet = seg(t, E('cancel') - 0.2, E('cancel') + 0.8) * (1 - seg(t, E('sudden') - 0.2, E('sudden'))) + (t > L(8) ? 1 : 0);
    const shake = (1 - clamp(quiet)) * 3;
    train(ctx, t, {
      z, cx: 540, cy: 900 - (panelA > 0 ? 0 : 0), px: Math.sin(t * 31) * shake, py: Math.cos(t * 23) * shake,
      rumble: 1 - 0.85 * clamp(quiet),
      figure: c => {
        const f = figure(c, 290, 1060, { pose: 'sit', face: 1, body: C.violet, rim: C.cyan, rimSide: -1, t,
          mood: t > L(8) ? 'smile' : (quiet > 0.5 ? 'smile' : 'worry'), look: 0.3, armL: [70, 20], armR: [60, 10] });
        headphones(c, f.head, 1, seg(t, E('micro') - 0.2, E('micro') + 0.2) * (1 - seg(t, L(3), L(3) + 0.4)) * 0.8 + (t > E('listen') && t < L(3) ? 0.2 : 0));
        // talker (L7)
        if (t > L(7) - 0.3 && t < L(8) + 0.5) {
          const a = seg(t, L(7) - 0.3, L(7) + 0.2) * (1 - seg(t, L(8), L(8) + 0.5));
          c.save(); c.globalAlpha = a;
          figure(c, 820, 1060, { pose: 'sit', face: -1, body: C.mustard, rim: C.amber, rimSide: 1, t, look: -1, mood: Math.sin(t * 14) > 0 ? 'o' : 'flat', armL: [110, 90], armR: [-30, -60] });
          c.restore();
        }
        // music notes (L8)
        if (t > E('music') - 0.3) {
          for (let k = 0; k < 4; k++) {
            const p = ((t - E('music')) * 0.5 + k / 4) % 1;
            c.globalAlpha = Math.sin(p * Math.PI) * seg(t, E('music') - 0.3, E('music') + 0.3); c.fillStyle = k % 2 ? C.cyan : C.amber; c.font = `700 ${50 + k * 6}px ${FONT}`;
            c.fillText(k % 2 ? '♪' : '♫', 360 + k * 70 + Math.sin(p * 6) * 20, 640 - p * 200); c.globalAlpha = 1;
          }
        }
      }
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // wave panel
    const voices = t > E('sudden') - 0.3 && t < L(8);
    wavePanel(ctx, t, {
      a: panelA, noise: seg(t, E('wave') - 0.3, E('rising') + 0.3), anti: seg(t, E('opposite') - 0.3, E('opposite') + 0.6),
      merge: voices ? seg(t, E('voices'), E('slips')) : seg(t, E('meet') - 0.1, E('cancel') + 0.4) * (t < E('sudden') - 0.3 ? 1 : 0),
      jag: voices ? seg(t, E('sudden') - 0.3, E('sudden')) : 0,
      peaks: seg(t, E('peak') - 0.2, E('dip')) * (1 - seg(t, L(4) - 0.2, L(4)))
    });
    badge(ctx, 760, 880, 'NOISE', C.amber, seg(t, E('noise') - 0.15, E('noise') + 0.2) * (1 - seg(t, L(1) - 0.2, L(1))), 46);
    badge(ctx, 760, 990, 'MORE NOISE', C.cyan, seg(t, E('more') - 0.15, E('more') + 0.2) * (1 - seg(t, L(1) - 0.2, L(1))), 46);
    badge(ctx, 760, 900, 'AIR PRESSURE', C.amber, seg(t, E('wave') - 0.15, E('wave') + 0.2) * (1 - seg(t, L(2) - 0.2, L(2))), 42);
    badge(ctx, 760, 900, 'MICROPHONES', C.cyan, seg(t, E('micro') - 0.15, E('micro') + 0.2) * (1 - seg(t, L(3) - 0.2, L(3))), 42);
    badge(ctx, 760, 900, 'OPPOSITE WAVE', C.cyan, seg(t, E('opposite') - 0.15, E('opposite') + 0.2) * (1 - seg(t, L(4) - 0.2, L(4))), 42);
    badge(ctx, 760, 900, 'CANCEL', C.cyan, seg(t, E('cancel') - 0.15, E('cancel') + 0.2) * (1 - seg(t, L(5) - 0.2, L(5))), 50);
    // L5 equation chips
    const eq = t > L(5) - 0.2 && t < L(6);
    if (eq) {
      badge(ctx, 600, 900, 'DESTRUCTIVE INTERFERENCE', C.cyan, seg(t, E('destructive') - 0.15, E('destructive') + 0.2) * (1 - seg(t, E('noise2') - 0.3, E('noise2'))), 36);
      badge(ctx, 760, 860, 'NOISE', C.amber, seg(t, E('noise2') - 0.15, E('noise2') + 0.2) * (1 - seg(t, L(6) - 0.2, L(6))), 38);
      badge(ctx, 760, 960, 'ANTI-NOISE', C.cyan, seg(t, E('anti') - 0.15, E('anti') + 0.2) * (1 - seg(t, L(6) - 0.2, L(6))), 38);
      badge(ctx, 760, 1060, 'SILENCE', C.white, seg(t, E('silence') - 0.15, E('silence') + 0.2) * (1 - seg(t, L(6) - 0.2, L(6))), 38);
    }
    badge(ctx, 760, 880, 'ENGINES', C.cyan, seg(t, E('engines') - 0.15, E('engines') + 0.2) * (1 - seg(t, L(7) - 0.2, L(7))), 42);
    badge(ctx, 760, 990, 'AIR CON', C.cyan, seg(t, E('air') - 0.15, E('air') + 0.2) * (1 - seg(t, L(7) - 0.2, L(7))), 42);
    badge(ctx, 560, 880, 'VOICES: HARDER', C.amber, seg(t, E('voices') - 0.15, E('voices') + 0.2) * (1 - seg(t, L(8) - 0.2, L(8))), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
