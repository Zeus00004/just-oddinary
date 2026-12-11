// Scene module: "Why AI makes things up" — set: improv theatre at night (stage, spotlight, audience).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['It guesses', 'Best improv actor', 'Trained on text', 'No lookup', 'Next word, next word', 'Likely = usually true', 'Then: a gap', 'The show goes on', 'Sounds right', 'Hallucination', 'Search & "not sure"', 'Double-check it'];
  const ACT = [540, 1080];   // actor feet
  const AUD = (() => { const r = mulberry(4); return Array.from({ length: 11 }, (_, i) => ({ x: 20 + i * 100 + r() * 30, y: 1290 + (i % 2) * 40 + r() * 20, s: 0.9 + r() * 0.25, p: r() * 6 })); })();
  const PAGES = (() => { const r = mulberry(9); return Array.from({ length: 26 }, () => ({ a: r() * Math.PI * 2, d: 0.2 + r() * 0.8, sp: 0.6 + r() * 0.6, rot: r() * 6 })); })();

  function chip(ctx, x, y, text, col, a, w = null, level = null) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a * 2.5);
    const sc = settle(a); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.font = `700 40px ${FONT}`;
    const tw = w || ctx.measureText(text).width + 50, h = 70;
    rr(ctx, -tw / 2, -h / 2, tw, h, 16); ctx.fillStyle = C.badge; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
    if (level !== null) {
      rr(ctx, -tw / 2 + 10, h / 2 + 10, tw - 20, 12, 6); ctx.fillStyle = hexA(col, 0.2); ctx.fill();
      rr(ctx, -tw / 2 + 10, h / 2 + 10, (tw - 20) * clamp(level), 12, 6); ctx.fillStyle = col; ctx.fill();
    }
    ctx.restore();
  }

  function stage(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, s.px || 0);
    const dim = s.dim || 0, warm = s.warm || 0;
    ctx.fillStyle = '#0A0F1A'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // back wall + curtains
    const cg = ctx.createLinearGradient(0, 300, 0, 1100); cg.addColorStop(0, '#2A1420'); cg.addColorStop(1, '#4A1E2A');
    ctx.fillStyle = cg; ctx.fillRect(60, 330, 960, 760);
    ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = 10;
    for (let x = 80; x < 1020; x += 46) { ctx.beginPath(); ctx.moveTo(x + Math.sin(t * 0.6 + x) * 3, 330); ctx.lineTo(x, 1090); ctx.stroke(); }
    // side curtains
    for (const k of [0, 1]) {
      ctx.fillStyle = '#5A2230'; ctx.beginPath();
      if (!k) { ctx.moveTo(0, 300); ctx.lineTo(200, 300); ctx.quadraticCurveTo(120, 700, 170, 1100); ctx.lineTo(0, 1100); }
      else { ctx.moveTo(1080, 300); ctx.lineTo(880, 300); ctx.quadraticCurveTo(960, 700, 910, 1100); ctx.lineTo(1080, 1100); }
      ctx.fill();
    }
    ctx.fillStyle = '#3A1620'; ctx.fillRect(0, 290, 1080, 70);
    ctx.fillStyle = hexA(C.amber, 0.7); for (let x = 40; x < 1080; x += 70) { ctx.beginPath(); ctx.arc(x, 360, 6, 0, 7); ctx.fill(); }
    // stage floor
    const fl = ctx.createLinearGradient(0, 1080, 0, 1220); fl.addColorStop(0, '#3A2A22'); fl.addColorStop(1, '#1E1612');
    ctx.fillStyle = fl; ctx.beginPath(); ctx.moveTo(40, 1080); ctx.lineTo(1040, 1080); ctx.lineTo(1080, 1220); ctx.lineTo(0, 1220); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; for (let i = 1; i < 6; i++) { const y = 1080 + i * 24; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
    // gap / trapdoor
    if (s.gap > 0) {
      const gw = 220 * s.gap;
      ctx.fillStyle = '#05070C'; ctx.beginPath(); ctx.ellipse(ACT[0] + 230, 1140, gw / 2, 22 * s.gap, 0, 0, 7); ctx.fill();
      bloom(ctx, ACT[0] + 230, 1140, 160, C.amber, 0.25 * s.gap);
    }
    // spotlight
    const sp = s.spot ?? 1;
    const col = mix('#FFE8B8', C.cyan, s.cool || 0);
    ctx.fillStyle = hexA(col, 0.10 * sp); ctx.beginPath(); ctx.moveTo(ACT[0] - 50, 250); ctx.lineTo(ACT[0] + 50, 250); ctx.lineTo(ACT[0] + 260, 1120); ctx.lineTo(ACT[0] - 260, 1120); ctx.fill();
    ctx.fillStyle = hexA(col, 0.18 * sp); ctx.beginPath(); ctx.ellipse(ACT[0], 1110, 250, 46, 0, 0, 7); ctx.fill();
    bloom(ctx, ACT[0], 760, 500, col, 0.16 * sp);
    if (s.figure) s.figure(ctx);
    // audience (foreground silhouettes)
    for (const a of AUD) {
      const bob = Math.sin(t * 2 + a.p) * 4 + (s.clap ? Math.abs(Math.sin(t * 14 + a.p)) * 8 * s.clap : 0);
      ctx.fillStyle = '#05080E';
      ctx.beginPath(); ctx.arc(a.x, a.y - 70 * a.s + bob, 40 * a.s, 0, 7); ctx.fill();
      rr(ctx, a.x - 55 * a.s, a.y - 30 * a.s + bob, 110 * a.s, 140, 40 * a.s); ctx.fill();
      ctx.strokeStyle = hexA(col, 0.35 * sp); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(a.x, a.y - 70 * a.s + bob, 40 * a.s, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
    }
    if (dim > 0) { ctx.fillStyle = `rgba(5,9,16,${0.55 * dim})`; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const push = t < L(4) ? lerp(1, 1.08, ease(seg(t, 0, L(4)))) : t < L(9) ? lerp(1.08, 1.16, ease(seg(t, L(4), L(9)))) : lerp(1.16, 1.02, ease(seg(t, L(9), TL.duration)));
    const freeze = seg(t, E('hallucination') - 0.35, E('hallucination')) * (1 - seg(t, L(10) - 0.3, L(10)));
    const gap = ease(seg(t, E('gap') - 0.3, E('gap') + 0.4)) * (1 - seg(t, L(9) + 1.5, L(10)));
    const bow = t > E('improv') - 0.3 && t < E('improv') + 0.9 ? Math.sin(seg(t, E('improv') - 0.3, E('improv') + 0.9) * Math.PI) : 0;
    const shrug = t > E('show') - 0.2 && t < L(8) ? Math.sin(seg(t, E('show') - 0.2, L(8)) * Math.PI) : 0;
    const talk = TL.words.some(w => t >= w.start && t <= w.end) ? Math.abs(Math.sin(t * 16)) : 0;
    const confident = t > E('fills') - 0.2 && t < L(9) + 0.3;
    stage(ctx, t, {
      z: push, cx: 540 + Math.sin(t * 0.2) * 20, cy: 860,
      spot: 1 + 0.3 * (confident ? 1 : 0), dim: freeze * 0.7, gap,
      cool: seg(t, L(10), L(10) + 0.8), clap: confident ? 1 : (t > E('true') && t < L(6) ? 0.6 : 0),
      figure: c => {
        const look = t > E('gap') && t < E('show') ? 0.8 : Math.sin(t * 0.5) * 0.4;
        figure(c, ACT[0], ACT[1], {
          body: C.teal, rim: C.cyan, rimSide: -1, t, look,
          mood: freeze > 0.5 ? 'flat' : (t > E('gap') && t < E('show') ? 'o' : (talk > 0.5 ? 'o' : 'smile')),
          armL: bow > 0 ? [120 - bow * 40, 90] : shrug > 0 ? [200 - shrug * 40, 260] : confident ? [210, 250] : [115, 95],
          armR: bow > 0 ? [60 + bow * 40, 90] : shrug > 0 ? [-20 + shrug * 40, -80] : confident ? [-30, -70] : [65, 80],
          headTilt: bow * 16, holdPhone: t > E('search') - 0.2 && t < L(11), phoneGlow: C.cyan
        });
      }
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hy = 560;  // chips row above the actor
    // L0
    badge(ctx, 540, 470, 'GUESSES', C.amber, seg(t, E('guesses') - 0.15, E('guesses') + 0.2) * (1 - seg(t, L(1) - 0.2, L(1))), 52);
    badge(ctx, 540, 590, 'CONFIDENTLY', C.cyan, seg(t, E('confidently') - 0.15, E('confidently') + 0.2) * (1 - seg(t, L(1) - 0.2, L(1))), 46);
    badge(ctx, 540, 470, 'IMPROV', C.amber, seg(t, E('improv') - 0.15, E('improv') + 0.2) * (1 - seg(t, L(2) - 0.2, L(2))), 52);
    // L2 pages swirl into head
    const pr = seg(t, E('read') - 0.3, L(3) - 0.2);
    if (pr > 0 && pr < 1) {
      for (const p of PAGES) {
        const k = (pr * p.sp * 2 + p.d) % 1, rad = (1 - k) * 520;
        const x = 540 + Math.cos(p.a + k * 3) * rad, y = 700 + Math.sin(p.a + k * 3) * rad * 0.7;
        ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI) * seg(pr, 0, 0.1) * (1 - seg(pr, 0.9, 1));
        ctx.translate(x, y); ctx.rotate(p.rot + k * 4); ctx.fillStyle = '#E9E2CF'; ctx.fillRect(-22, -28, 44, 56);
        ctx.fillStyle = '#9A8C78'; for (let i = 0; i < 4; i++) ctx.fillRect(-14, -16 + i * 10, 28, 3); ctx.restore();
      }
    }
    badge(ctx, 540, 470, 'MASSIVE TEXT', C.cyan, seg(t, E('massive') - 0.15, E('massive') + 0.2) * (1 - seg(t, L(3) - 0.2, L(3))), 46);
    // L3 no lookup
    const nl = seg(t, E('look') - 0.3, E('look')) * (1 - seg(t, L(4) - 0.2, L(4)));
    if (nl > 0) {
      ctx.save(); ctx.globalAlpha = nl; ctx.translate(790, 620);
      ctx.strokeStyle = C.white; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(36, 36); ctx.lineTo(80, 80); ctx.stroke();
      ctx.strokeStyle = C.coral; ctx.lineWidth = 14; ctx.shadowColor = C.coral; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(-70, -70); ctx.lineTo(100, 100); ctx.stroke();
      ctx.restore();
    }
    badge(ctx, 400, 470, 'NO LOOKUP', C.amber, seg(t, E('look') - 0.15, E('look') + 0.2) * (1 - seg(t, L(4) - 0.2, L(4))), 46);
    // L4-L5 next-word prediction: prompt + candidates
    const pa = seg(t, L(4) - 0.2, L(4) + 0.2) * (1 - seg(t, L(6) - 0.3, L(6)));
    if (pa > 0) {
      const steps = [E('next1'), E('then1'), E('then2')];
      const words = ['The Eiffel', 'Tower is', 'in Paris'];
      ctx.save(); ctx.globalAlpha = pa;
      let x = 160;
      ctx.font = `700 40px ${FONT}`;
      steps.forEach((st, i) => {
        const a = seg(t, st - 0.15, st + 0.2);
        if (a > 0) { chip(ctx, 200 + i * 340, 470, words[i], i === 2 && t > E('true') - 0.2 ? C.cyan : C.white, a, 300); }
      });
      // candidates for the current step
      const cur = steps.filter(s => t >= s - 0.6).length - 1;
      if (cur >= 0 && t < E('likely') - 0.2) {
        const cands = [['Tower', 'Hotel', 'Ring'], ['is', 'was', 'has'], ['Paris', 'Rome', 'Lyon']][cur];
        const lv = [[0.86, 0.1, 0.04], [0.8, 0.15, 0.05], [0.93, 0.04, 0.03]][cur];
        const base = steps[cur] - 0.6;
        cands.forEach((w, k) => chip(ctx, 220 + k * 320, 620, w, k === 0 ? C.cyan : C.slate2, seg(t, base + k * 0.08, base + 0.25 + k * 0.08), 240, lv[k] * seg(t, base + 0.2, base + 0.5)));
      }
      ctx.restore();
    }
    badge(ctx, 820, 640, 'TRUE', C.cyan, seg(t, E('true') - 0.15, E('true') + 0.2) * (1 - seg(t, L(6) - 0.3, L(6))), 46);
    badge(ctx, 300, 640, 'MOST LIKELY', C.cyan, seg(t, E('likely') - 0.15, E('likely') + 0.2) * (1 - seg(t, L(6) - 0.3, L(6))), 40);
    // L6 gap: unknown book, flat candidates
    const ga = seg(t, L(6) - 0.1, L(6) + 0.3) * (1 - seg(t, L(10) - 0.3, L(10)));
    if (ga > 0) {
      ctx.save(); ctx.globalAlpha = ga;
      chip(ctx, 360, 470, 'The book', C.white, seg(t, E('book') - 0.3, E('book')), 280);
      chip(ctx, 720, 470, 'was written by', C.white, seg(t, E('book') + 0.1, E('book') + 0.4), 360);
      if (t < E('fills') - 0.1) ['?', '?', '?'].forEach((w, k) => chip(ctx, 220 + k * 320, 620, w, C.amber, seg(t, E('book') + 0.5 + k * 0.1, E('book') + 0.8 + k * 0.1), 240, 0.3 + 0.03 * k));
      else chip(ctx, 540, 620, 'J. Smith', C.amber, seg(t, E('sounds') - 0.3, E('sounds') + 0.1), 300, 1);
      ctx.restore();
    }
    badge(ctx, 820, 760, 'GAP', C.amber, seg(t, E('gap') - 0.15, E('gap') + 0.2) * (1 - seg(t, L(7) - 0.2, L(7))), 48);
    badge(ctx, 540, 760, 'SOUNDS RIGHT', C.amber, seg(t, E('sounds') - 0.15, E('sounds') + 0.2) * (1 - seg(t, L(9) - 0.2, L(9))), 44);
    // L9 freeze & point
    if (freeze > 0) {
      arrow(ctx, 780, 820, 620, 660, seg(t, E('hallucination') - 0.2, E('hallucination') + 0.3), C.coral);
      badge(ctx, 540, 900, 'HALLUCINATION', C.coral, seg(t, E('hallucination') - 0.15, E('hallucination') + 0.2), 48);
      badge(ctx, 540, 1010, 'NOT A GLITCH', C.cyan, seg(t, E('glitch') - 0.15, E('glitch') + 0.2), 38);
    }
    // L10 search / not sure
    badge(ctx, 330, 500, 'SEARCH', C.cyan, seg(t, E('search') - 0.15, E('search') + 0.2) * (1 - seg(t, L(11) - 0.2, L(11))), 46);
    badge(ctx, 740, 620, '"NOT SURE"', C.cyan, seg(t, E('sure') - 0.15, E('sure') + 0.2) * (1 - seg(t, L(11) - 0.2, L(11))), 44);
    // L11 double-check: audience member stands with magnifier
    const dc = seg(t, L(11) - 0.1, L(11) + 0.5);
    if (dc > 0) {
      ctx.save(); ctx.globalAlpha = dc;
      const f = figure(ctx, 860, 1420 - 80 * out(dc), { body: C.coral, rim: C.amber, rimSide: -1, t, look: -1, mood: 'flat', armL: [110, 95], armR: [-60, -100], s: 0.9 });
      ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(f.hand[0], f.hand[1] - 30, 30, 0, 7); ctx.stroke();
      bloom(ctx, f.hand[0], f.hand[1] - 30, 60, C.cyan, 0.5);
      ctx.restore();
    }
    badge(ctx, 540, 470, 'SPECIFIC CLAIM?', C.amber, seg(t, E('specific') - 0.15, E('specific') + 0.2) * (1 - seg(t, E('double') - 0.3, E('double') - 0.1)), 42);
    badge(ctx, 540, 470, 'DOUBLE-CHECK', C.cyan, seg(t, E('double') - 0.15, E('double') + 0.2), 50);
  }

  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15;
    return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
