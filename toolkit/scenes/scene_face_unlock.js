// Scene module: "How your phone recognises your face in the dark" — sets: dark bedroom (lamp clicks off, phone glow) →
// face close-up (invisible infrared dot spray → camera view → pattern bends on the nose and cheeks → rotating 3D mesh) →
// a flat photo gets a flat grid and is refused → bedroom in the dark again, phone unlocks.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Face unlock, no light', 'Not a photo: a map', 'Invisible dots', 'Seen by the camera', 'The pattern bends', 'A 3D face', 'Photos fail', 'Darkness? No problem'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const IR = '#C2304A', GROUND = 1150, FX = 540, FY = 760, RX = 245, RY = 300;
  // face height map (0..~1.2), u,v in -1..1
  function hgt(u, v) {
    const r2 = u * u + v * v; if (r2 >= 1) return null;
    const dome = Math.sqrt(1 - r2);
    const nose = Math.exp(-Math.pow(u / 0.15, 2) - Math.pow((v - 0.08) / 0.3, 2));
    const brow = 0.25 * Math.exp(-Math.pow((v + 0.3) / 0.09, 2)) * (Math.abs(u) < 0.65 ? 1 : 0);
    const eyes = -0.3 * Math.exp(-Math.pow((Math.abs(u) - 0.38) / 0.15, 2) - Math.pow((v + 0.12) / 0.11, 2));
    const cheek = 0.18 * Math.exp(-Math.pow((Math.abs(u) - 0.42) / 0.2, 2) - Math.pow((v - 0.25) / 0.15, 2));
    const lips = 0.15 * Math.exp(-Math.pow(u / 0.25, 2) - Math.pow((v - 0.5) / 0.06, 2));
    return 0.55 * dome + 0.65 * nose + brow + eyes + cheek + lips;
  }
  const DOTS = (() => {
    const r = mulberry(41), a = [], N = 26;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const u = -1 + 2 * i / N + (r() - 0.5) * 0.035, v = -1 + 2 * j / N + (r() - 0.5) * 0.035;
      a.push({ i, j, u, v, z: hgt(u, v), z0: (u * u + v * v < 1) ? 0 : null, ph: r() });
    }
    return { a, N };
  })();
  // project a dot: bend = pattern shift from depth; rot = mesh rotation (radians); flat = photo plane
  function pt(d, bend, rot, flat) {
    const z = flat ? 0 : d.z;
    const x0 = FX + d.u * RX, y0 = FY + d.v * RY;
    const zx = z * 140;
    const x = x0 + bend * zx * 0.38;
    const xr = FX + (x - FX) * Math.cos(rot) + zx * Math.sin(rot) * (1 - bend * 0) ;
    return [rot ? xr : x, y0 + bend * zx * 0.12, z];
  }

  function phone(ctx, x, y, s, st, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -70, -130, 140, 260, 20); ctx.fillStyle = '#1C2A3E'; ctx.fill(); ctx.strokeStyle = '#4A5A70'; ctx.lineWidth = 5; ctx.stroke();
    rr(ctx, -60, -118, 120, 236, 12); ctx.fillStyle = st.unlock ? '#123A3A' : '#0F1E32'; ctx.fill();
    // notch with projector + camera
    rr(ctx, -30, -116, 60, 14, 7); ctx.fillStyle = C.ink; ctx.fill();
    ctx.fillStyle = st.proj ? IR : '#33465F'; ctx.beginPath(); ctx.arc(-12, -109, 4, 0, 7); ctx.fill();
    ctx.fillStyle = st.cam ? C.cyan : '#33465F'; ctx.beginPath(); ctx.arc(12, -109, 4, 0, 7); ctx.fill();
    // lock icon
    const col = st.unlock ? C.teal : st.deny ? C.coral : C.white;
    const sh = st.deny ? Math.sin(t * 50) * 6 * st.deny : 0;
    ctx.translate(sh, 0);
    ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(0, -10 - (st.unlock ? 12 : 0), 20, Math.PI, st.unlock ? Math.PI * 1.75 : 0); if (!st.unlock) ctx.lineTo(20, 0); ctx.moveTo(-20, -10 - (st.unlock ? 12 : 0)); ctx.lineTo(-20, 0); ctx.stroke();
    rr(ctx, -30, 0, 60, 46, 8); ctx.fillStyle = col; ctx.fill();
    ctx.restore();
  }

  // ---------- set A: bedroom ----------
  function bedroom(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 900, 0, 0);
    const lamp = s.lamp, glow = s.glow;
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, mix('#070C16', '#13223A', lamp)); g.addColorStop(1, mix('#0A1220', '#1C2C46', lamp));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, GROUND + 600);
    // window, moonlight
    ctx.save(); rr(ctx, 640, 380, 300, 380, 12); ctx.clip();
    const wg = ctx.createLinearGradient(0, 380, 0, 760); wg.addColorStop(0, '#081120'); wg.addColorStop(1, '#16284A'); ctx.fillStyle = wg; ctx.fillRect(640, 380, 300, 380);
    const r = mulberry(7); ctx.fillStyle = C.white; for (let i = 0; i < 18; i++) { ctx.globalAlpha = 0.3 + r() * 0.5; ctx.beginPath(); ctx.arc(640 + r() * 300, 380 + r() * 300, 1.5 + r() * 2, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.fillStyle = '#C8D4EA'; ctx.beginPath(); ctx.arc(860, 470, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#0B1426'; ctx.beginPath(); ctx.arc(872, 462, 24, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#26354B'; ctx.lineWidth = 12; rr(ctx, 640, 380, 300, 380, 12); ctx.stroke(); ctx.fillStyle = '#26354B'; ctx.fillRect(784, 380, 12, 380);
    // floor
    const fg = ctx.createLinearGradient(0, GROUND, 0, 1700); fg.addColorStop(0, '#141E30'); fg.addColorStop(1, '#060B14');
    ctx.fillStyle = fg; ctx.fillRect(-600, GROUND, W + 1200, 900);
    // bed
    ctx.fillStyle = '#1C2A40'; rr(ctx, 120, 990, 760, 120, 22); ctx.fill();
    ctx.fillStyle = '#243652'; rr(ctx, 120, 960, 760, 60, 22); ctx.fill();
    ctx.fillStyle = '#2E4262'; rr(ctx, 150, 920, 190, 70, 30); ctx.fill();
    ctx.fillStyle = '#141E30'; ctx.fillRect(130, 1100, 24, GROUND - 1100); ctx.fillRect(846, 1100, 24, GROUND - 1100);
    // bedside lamp
    ctx.fillStyle = '#2A3A50'; rr(ctx, 900, 980, 120, 170, 10); ctx.fill();
    ctx.fillStyle = '#3A4A60'; ctx.fillRect(955, 900, 10, 80);
    ctx.fillStyle = mix('#3A4A60', '#FFD9A0', lamp); ctx.beginPath(); ctx.moveTo(915, 900); ctx.lineTo(1005, 900); ctx.lineTo(985, 830); ctx.lineTo(935, 830); ctx.closePath(); ctx.fill();
    bloom(ctx, 960, 880, 520, C.amber, 0.55 * lamp);
    // man sitting on bed, phone up
    const f = figure(ctx, 470, 1040, { pose: 'sit', face: 1, s: 0.95, body: C.coral, rim: lamp > 0.5 ? C.amber : C.cyan, rimSide: 1, t, look: 0.5, mood: s.mood, armR: [-20, -100], armL: [110, 95], holdPhone: true, phoneGlow: s.unlock ? C.teal : C.cyan });
    bloom(ctx, f.head[0], f.head[1], 220, s.unlock ? C.teal : C.cyan, 0.25 * glow);
    // faint dot spray on his face
    if (s.spray > 0) {
      const rr2 = mulberry(9);
      for (let k = 0; k < 70; k++) { const a = rr2() * 7, d = Math.sqrt(rr2()) * 46; ctx.globalAlpha = s.spray * (0.5 + 0.5 * Math.sin(t * 7 + k)); ctx.fillStyle = s.irVis ? '#FF5A70' : IR;
        ctx.beginPath(); ctx.arc(f.head[0] + Math.cos(a) * d, f.head[1] + Math.sin(a) * d, 2.6, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // darkness overlay with lamp off
    ctx.fillStyle = `rgba(3,6,12,${0.45 * (1 - lamp)})`; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, f.hand[0], f.hand[1] - 20, 260, s.unlock ? C.teal : C.cyan, 0.35 * glow);
    ctx.restore();
  }

  // ---------- set B: face close-up ----------
  function close(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    const g = ctx.createRadialGradient(540, 760, 80, 540, 800, 1100); g.addColorStop(0, '#152238'); g.addColorStop(1, '#05090F');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const cam = s.cam;
    // shoulders + neck
    ctx.fillStyle = mix(C.coral, '#3A2A30', cam * 0.6); rr(ctx, 170, 1150, 740, 600, 170); ctx.fill();
    ctx.fillStyle = C.ink; rr(ctx, 490, 1020, 100, 140, 30); ctx.fill();
    // photo or face
    const ph = s.photo;
    if (ph < 1) {
      ctx.save(); ctx.globalAlpha = 1 - ph;
      ctx.fillStyle = mix(C.ink, '#2A3448', cam * 0.5); ctx.beginPath(); ctx.ellipse(FX, FY, RX, RY, 0, 0, 7); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.ellipse(FX, FY, RX, RY, 0, 0, 7); ctx.clip();
      ctx.beginPath(); ctx.ellipse(FX - 12, FY + 4, RX, RY, 0, 0, 7); ctx.strokeStyle = C.cyan; ctx.lineWidth = 9; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.stroke(); ctx.restore();
      if (s.mesh < 0.6) {
        ctx.globalAlpha = (1 - ph) * (1 - s.mesh / 0.6);
        ctx.fillStyle = C.white; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(FX + k * 92, FY - 30, 15, 18, 0, 0, 7); ctx.fill(); }
        ctx.strokeStyle = C.white; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath();
        if (s.mood === 'o') ctx.ellipse(FX, FY + 150, 16, 20, 0, 0, 7); else { ctx.moveTo(FX - 30, FY + 150); ctx.lineTo(FX + 30, FY + 150); } ctx.stroke();
      }
      ctx.restore();
    }
    if (ph > 0) {
      ctx.save(); ctx.globalAlpha = ph; const dx = (1 - out(ph)) * 500;
      ctx.translate(dx, 0); ctx.rotate(-0.03 * (1 - ph));
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; rr(ctx, FX - 270, FY - 330, 540, 660, 10); ctx.fillStyle = '#9AA6B8'; ctx.fill(); ctx.shadowBlur = 0;
      rr(ctx, FX - 250, FY - 310, 500, 620, 6); ctx.fillStyle = '#3A4660'; ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(FX, FY - 10, 170, 210, 0, 0, 7); ctx.fill();
      ctx.fillStyle = mix(C.coral, '#3A4660', 0.2); rr(ctx, FX - 200, FY + 210, 400, 120, 60); ctx.fill();
      ctx.fillStyle = C.white; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(FX + k * 62, FY - 40, 11, 13, 0, 0, 7); ctx.fill(); }
      ctx.strokeStyle = C.white; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(FX, FY + 50, 28, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
      // hand holding the photo
      limb(ctx, [[1100, 1250], [980, 1150], [FX + 250, FY + 260]], 16);
      ctx.restore();
    }
    // beam from the phone
    const px = 540, py = 1430;
    if (s.beam > 0) {
      ctx.save(); ctx.globalAlpha = s.beam * 0.22; const bg = ctx.createLinearGradient(0, py, 0, FY - RY);
      bg.addColorStop(0, hexA(cam > 0.5 ? C.cyan : IR, 0.9)); bg.addColorStop(1, hexA(cam > 0.5 ? C.cyan : IR, 0));
      ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(px - 8, py - 120); ctx.lineTo(FX - RX - 40, FY - RY); ctx.lineTo(FX + RX + 40, FY - RY); ctx.lineTo(px + 8, py - 120); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // dots
    if (s.dots > 0) {
      const rot = s.mesh * Math.sin((t - s.meshT0) * 1.3) * 0.55;
      const flat = ph > 0.5;
      const P = DOTS.a.map(d => (flat ? d.z0 : d.z) === null ? null : pt(d, s.bend, rot, flat));
      if (s.mesh > 0) {
        ctx.save(); ctx.globalAlpha = s.mesh * 0.7; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2; ctx.shadowColor = C.cyan; ctx.shadowBlur = 8; ctx.beginPath();
        const N = DOTS.N + 1;
        for (let k = 0; k < P.length; k++) { const p = P[k]; if (!p) continue; const i = k % N;
          if (i < N - 1 && P[k + 1]) { ctx.moveTo(p[0], p[1]); ctx.lineTo(P[k + 1][0], P[k + 1][1]); }
          if (P[k + N]) { ctx.moveTo(p[0], p[1]); ctx.lineTo(P[k + N][0], P[k + N][1]); } }
        ctx.stroke(); ctx.restore();
      }
      for (let k = 0; k < P.length; k++) {
        const p = P[k]; if (!p) continue; const d = DOTS.a[k];
        const rev = clamp((s.dots * 1.6 - (1 - (d.v + 1) / 2) * 0.6 - d.ph * 0.15) * 2);
        if (rev <= 0) continue;
        const col = cam > 0.5 ? mix(C.cyan, '#FFFFFF', clamp(p[2] * 0.7)) : IR;
        ctx.globalAlpha = rev * (cam > 0.5 ? 0.95 : 0.35 + 0.15 * Math.sin(t * 6 + k));
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], cam > 0.5 ? 5 + p[2] * 2 : 4, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    // camera viewfinder
    if (cam > 0) {
      ctx.save(); ctx.globalAlpha = cam; ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16;
      const x0 = 230, y0 = 400, x1 = 850, y1 = 1130, k = 70;
      for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + sy * k); ctx.lineTo(x, y); ctx.lineTo(x + sx * k, y); ctx.stroke(); }
      if (Math.sin(t * 6) > 0) { ctx.fillStyle = C.coral; ctx.shadowColor = C.coral; ctx.beginPath(); ctx.arc(x0 + 40, y0 + 40, 10, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    phone(ctx, px, py + 20, 0.62, { proj: s.beam > 0.1, cam: cam > 0.3, deny: s.deny, unlock: false }, t);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aClose = seg(t, L(2) - 0.5, L(2) + 0.05) * (1 - seg(t, L(7) - 0.45, L(7) + 0.05));
    if (aClose < 1) {
      const end = t > L(5);
      bedroom(ctx, t, {
        z: end ? lerp(1.15, 1.02, ease(seg(t, L(7) - 0.4, L(7) + 1.5))) : lerp(1.0, 1.6, ease(seg(t, E('look') - 0.3, L(2)))),
        cx: end ? 520 : lerp(540, 470, seg(t, E('look') - 0.3, L(2))), cy: end ? 880 : lerp(900, 740, seg(t, E('look') - 0.3, L(2))),
        lamp: end ? 0 : 1 - seg(t, E('dark') - 0.1, E('dark') + 0.15),
        glow: end ? 1 : seg(t, E('dark') - 0.1, E('dark') + 0.4),
        spray: end ? seg(t, E('own') - 0.3, E('own') + 0.3) * (1 - seg(t, E('matter') - 0.2, E('matter') + 0.3)) : seg(t, E('map') - 0.2, E('map') + 0.3),
        irVis: false,
        unlock: end && t > E('dark2') - 0.2, mood: end ? (t > E('dark2') - 0.2 ? 'smile' : 'flat') : (t > E('trick') ? 'o' : 'flat')
      });
    }
    layer(ctx, aClose, c => close(c, t, {
      z: t < L(4) ? lerp(1.0, 1.06, seg(t, L(2), L(4))) : t < L(6) ? lerp(1.06, 1.12, seg(t, L(4), L(6))) : 1.04,
      beam: seg(t, E('projector') - 0.2, E('projector') + 0.3) * (1 - 0.6 * seg(t, L(5), L(5) + 0.5)),
      dots: seg(t, E('projector'), E('infrared') + 0.4),
      cam: seg(t, E('camera') - 0.2, E('camera') + 0.15),
      bend: seg(t, E('curves'), E('bends') + 0.3) * (1 - 0) ,
      mesh: seg(t, E('shape') - 0.6, E('shape') + 0.2) * (1 - seg(t, L(6) - 0.4, L(6))) + seg(t, E('flat') - 0.3, E('flat') + 0.2),
      meshT0: E('shape') - 0.6,
      photo: seg(t, L(6) - 0.4, L(6) + 0.25),
      deny: seg(t, E('fails') - 0.1, E('fails') + 0.1) * (1 - seg(t, E('fails') + 0.7, E('fails') + 0.9)),
      mood: t > E('see') ? 'o' : 'flat'
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, 'TOTAL DARK', C.cyan, off(1, on('dark', 0.25)), 50);
    badge(ctx, 540, 470, 'IT MAPS YOU', C.amber, off(2, on('map')), 50);
    badge(ctx, 540, 470, '30,000 DOTS', C.amber, off(3, on('thirty', 0.25)) * (1 - seg(t, E('infrared') - 0.3, E('infrared') - 0.1)), 48);
    badge(ctx, 540, 470, 'INFRARED', IR, off(3, on('infrared')), 48);
    badge(ctx, 540, 470, 'INVISIBLE', C.white, off(4, on('see')) * (1 - seg(t, E('camera') - 0.3, E('camera') - 0.1)), 46);
    badge(ctx, 540, 470, 'CAMERA VIEW', C.cyan, off(4, on('camera')), 46);
    badge(ctx, 540, 470, 'BENDS', C.amber, off(5, on('bends')), 48);
    badge(ctx, 540, 470, '3D SHAPE', C.cyan, off(6, on('shape', 0.25)), 52);
    badge(ctx, 540, 470, 'FLAT', C.white, off(7, on('flat')) * (1 - seg(t, E('fails') - 0.3, E('fails') - 0.1)), 50);
    badge(ctx, 540, 470, 'NO MATCH', C.coral, off(7, on('fails')), 52);
    badge(ctx, 540, 470, 'OWN LIGHT', C.cyan, on('own') * (1 - seg(t, E('dark2') - 0.4, E('dark2') - 0.2)), 50);
    badge(ctx, 540, 470, 'UNLOCKED', C.teal, on('dark2', 0.2), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
