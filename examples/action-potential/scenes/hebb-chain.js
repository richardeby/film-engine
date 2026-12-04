/* scenes/hebb-chain.js: 1949, HEBB, THE CHAIN.
   Shot 102.03-105.50. The words that land in it:
     32 (tail) "...leaves a PRINT in the maze"           a 1949 writing desk at dusk: the typewriter strikes on the beats
     33 "nineteen forty-nine, Donald Hebb wrote it plain"  "1949" is typed on the page as it is sung (a sung number), then a
                                                         new line of the manuscript runs out (scribbles only, nothing readable)
     34 "cells that keep firin' together keep strengthenin' the chain"
                                                         two cells float in the lamp-lit air. Before: they fire APART (one
                                                         on each beat, in turn) and the chain between them stays dull and
                                                         slack. From the beat before "cells" they fire TOGETHER on every beat:
                                                         both sparks meet in the chain, it forges hotter, thicker and tighter
   Science: Hebb (1949): when one cell repeatedly helps fire another, the connection between them strengthens. Firing
   apart changes nothing; firing together does. No portrait, no readable writing; the only text is the sung "1949". */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, BP = window.BLUEPRINT;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- story times (from the sung words) */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c;
    const shot0 = B[V.beatIdx(B, b.T.sections.find((s) => s.id === 'verse2').start + 0.02) + 8];   // verse bar 2 = this shot
    const c = {
      shot0,
      n19: b.cue(33, 'nineteen'), n49: b.cue(33, 'forty-nine'), hebb: b.cue(33, 'Hebb'), wrote: b.cue(33, 'wrote'), plain: b.cue(33, 'plain'),
      cells: b.cue(34, 'cells'), together: b.cue(34, 'together'),
    };
    // firing: apart (A on even beats, B on odd) until the beat before "cells", then together on every beat
    const i0 = V.beatIdx(B, shot0 + 0.02), iS = V.beatIdx(B, c.cells - 0.3) + 1;
    c.sync = B[iS];
    c.fireA = []; c.fireB = []; c.joint = [];
    for (let i = i0 - 4; i < i0 + 16; i++) {
      if (i < iS) ((i - i0) % 2 === 0 ? c.fireA : c.fireB).push(B[i]);
      else { c.fireA.push(B[i]); c.fireB.push(B[i]); c.joint.push(B[i]); }
    }
    // the typewriter: strikes on the beats (the "print"), the four digits as they are sung, then a run of letters
    c.digits = [c.n19, c.n19 + 0.07, c.n49 + 0.03, c.n49 + 0.2];
    c.strikes = [];
    for (let i = i0 - 2; i < i0 + 3; i++) c.strikes.push(B[i]);
    c.digits.forEach((x) => c.strikes.push(x));
    for (let x = c.hebb - 0.12; x < c.sync - 0.05; x += 0.072) c.strikes.push(x);
    c.strikes.sort((a, z) => a - z);
    c.ret = [c.n19 - 0.16, c.sync + 0.05];            // the carriage returns before 1949 and after the line
    return c;
  })());
  const decay = (t, list, tau = 0.22) => { let v = 0; for (const x of list) if (t >= x) v = Math.max(v, Math.exp(-(t - x) / tau)); return v; };
  const count = (t, list, ramp = 0.12) => { let v = 0; for (const x of list) v += K.smooth((t - x) / ramp); return v; };

  /* ---------------------------------------------------------------- the room: wallpaper, window at dusk, the desk */
  function room(ctx, b) {
    // 1940s striped wallpaper, warm-lit from the lamp at the left
    ctx.fillStyle = K.lin(ctx, 0, 0, W, 0, [[0, '#5a2446'], [0.45, '#3c1640'], [1, '#2a1034']]); ctx.fillRect(0, 0, W, 440);
    ctx.fillStyle = 'rgba(255,190,150,0.05)';
    for (let x = 12; x < W; x += 46) ctx.fillRect(x, 0, 14, 440);
    // the picture rail
    ctx.fillStyle = '#2a0e26'; ctx.fillRect(0, 54, W, 8); ctx.fillStyle = 'rgba(255,170,120,0.25)'; ctx.fillRect(0, 54, W, 2);
    // the window: dusk over a 1940s skyline, blinds half down
    const wx = 690, wy = 92, ww = 520, wh = 300;
    ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, '#24103e'], [0.55, '#6a2450'], [0.85, '#c8504f'], [1, '#ff9a5e']]); ctx.fillRect(wx, wy, ww, wh);
    K.glow(ctx, wx + ww * 0.62, wy + wh - 10, 210, '#ff8a4a', 0.5 + 0.15 * b.hit);
    const r = K.rng(1949);
    let x = wx - 10;
    while (x < wx + ww) {
      const bw = 34 + r() * 46, bh = 40 + r() * 120, top = wy + wh - bh;
      ctx.fillStyle = '#2a1238';
      ctx.beginPath(); ctx.moveTo(x, wy + wh); ctx.lineTo(x, top + 8); ctx.lineTo(x + bw * 0.2, top); ctx.lineTo(x + bw * 0.8, top); ctx.lineTo(x + bw, top + 8); ctx.lineTo(x + bw, wy + wh); ctx.fill();
      if (r() < 0.4) { ctx.fillRect(x + bw * 0.42, top - 18, bw * 0.16, 18); }
      for (let yy = top + 12; yy < wy + wh - 8; yy += 13) for (let xx = x + 6; xx < x + bw - 7; xx += 10) {
        const on = K.hash(Math.round(xx * 7 + yy * 13), 5);
        if (on < 0.3) { ctx.fillStyle = K.rgba('#ffd27a', 0.55 + 0.4 * Math.sin(b.t * 1.3 + on * 40)); ctx.fillRect(xx, yy, 4, 6); }
      }
      x += bw + 6;
    }
    // blinds over the top, and the frame
    for (let k = 0; k < 9; k++) {
      const y = wy + k * 12;
      ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 11, [[0, '#e8a880'], [1, '#9a5260']]); ctx.fillRect(wx, y, ww, 10);
    }
    ctx.strokeStyle = '#1e0a1c'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh);
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,170,120,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(wx - 8, wy - 8, ww + 16, wh + 16);
    // the desk: dark polished wood, lit by the lamp
    ctx.fillStyle = K.lin(ctx, 0, 428, 0, H, [[0, '#6a2e34'], [0.3, '#4a1c2c'], [1, '#2a0e1c']]); ctx.fillRect(0, 428, W, H - 428);
    ctx.fillStyle = 'rgba(255,200,150,0.35)'; ctx.fillRect(0, 428, W, 3);
    ctx.strokeStyle = 'rgba(20,4,14,0.25)'; ctx.lineWidth = 2;
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(0, 470 + k * 44); ctx.bezierCurveTo(400, 460 + k * 46, 800, 490 + k * 40, W, 468 + k * 46); ctx.stroke(); }
  }
  /* a banker's lamp: emerald shade, brass stem, a warm pool on the desk that breathes with the beat */
  function lamp(ctx, b) {
    const x = 150, br = 0.8 + 0.2 * b.hit + 0.1 * b.beat.kick;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K.rad(ctx, 330, 470, 0, 420, [[0, K.rgba('#ffb066', 0.8 * br)], [1, 'rgba(255,150,90,0)']]);
    ctx.save(); ctx.translate(330, 470); ctx.scale(1, 0.3); ctx.fillRect(-420, -420, 840, 840); ctx.restore();
    ctx.fillStyle = K.rad(ctx, x, 270, 0, 380, [[0, K.rgba('#ff9a5a', 0.25 * br)], [1, 'rgba(255,120,80,0)']]); ctx.fillRect(0, 0, 560, 560);
    ctx.restore();
    // base and stem
    ctx.fillStyle = K.lin(ctx, x - 60, 0, x + 60, 0, [[0, '#8a5a2a'], [0.4, '#ffd27a'], [1, '#6a3a1a']]);
    ctx.beginPath(); ctx.ellipse(x, 446, 58, 14, 0, 0, K.TAU); ctx.fill();
    ctx.fillRect(x - 6, 300, 12, 146);
    ctx.fillStyle = 'rgba(255,240,200,0.6)'; ctx.fillRect(x - 3, 300, 3, 146);
    // the shade: a half cylinder, glowing underneath
    ctx.fillStyle = K.rad(ctx, x, 300, 0, 130, [[0, K.rgba('#fff0c0', 0.95)], [1, 'rgba(255,200,120,0)']]);
    ctx.save(); ctx.translate(x, 300); ctx.scale(1, 0.32); ctx.beginPath(); ctx.arc(0, 0, 100, 0, K.TAU); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 104, 300); ctx.bezierCurveTo(x - 100, 232, x + 100, 232, x + 104, 300); ctx.closePath();
    ctx.fillStyle = K.lin(ctx, 0, 240, 0, 300, [[0, '#2fd29a'], [0.5, '#12805e'], [1, '#0a4a3a']]); ctx.fill();
    ctx.strokeStyle = '#ffd27a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 104, 300); ctx.lineTo(x + 104, 300); ctx.stroke();
    ctx.strokeStyle = 'rgba(220,255,240,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 70, 262); ctx.bezierCurveTo(x - 40, 244, x + 10, 242, x + 30, 245); ctx.stroke();
  }

  /* ---------------------------------------------------------------- the typewriter and its page */
  const SCRIB = (() => { const r = K.rng(33), rows = []; for (let k = 0; k < 9; k++) { const w = []; let x = 0; while (x < 160) { const l = 8 + r() * 26; w.push([x, l]); x += l + 6; } rows.push(w); } return rows; })();
  function typewriter(ctx, b, c, back) {
    const t = b.t;
    // the carriage steps left one letter per strike and slides home on a return
    let n = 0, lastRet = -1e9;
    for (const x of c.ret) if (t >= x) lastRet = x;
    for (const x of c.strikes) if (x > lastRet && t >= x) n += K.ease.out((t - x) / 0.06);
    const home = K.ease.inOut(K.seg(t, lastRet, lastRet + 0.14));
    const dx = -n * 4.2 * home - (1 - home) * 36;
    const strike = decay(t, c.strikes, 0.07);
    const cx = 455;
    // the page (moves with the carriage)
    const px = cx - 112 + dx, py = 84, pw = 224, ph = 262;
    ctx.save(); ctx.shadowColor = 'rgba(20,4,20,0.45)'; ctx.shadowBlur = 18; ctx.fillStyle = '#f7ecd6'; ctx.fillRect(px, py, pw, ph); ctx.restore();
    ctx.fillStyle = K.lin(ctx, 0, py, 0, py + 60, [[0, 'rgba(200,150,120,0.35)'], [1, 'rgba(200,150,120,0)']]); ctx.fillRect(px, py, pw, 60);
    // the lamp warms the page from the left
    ctx.fillStyle = K.lin(ctx, px, 0, px + pw, 0, [[0, 'rgba(255,170,90,0.28)'], [1, 'rgba(255,170,90,0)']]); ctx.fillRect(px, py, pw, ph);
    // the manuscript so far: scribbles, never letters
    ctx.fillStyle = '#4a2a3a';
    const lineY = (k) => py + 120 + k * 18;
    for (let k = 0; k < 5; k++) for (const [x, l] of SCRIB[k]) K.rr(ctx, px + 30 + x * 1.0, lineY(k), Math.min(l, 164 - x), 5, 2.5), ctx.fill();
    // the new line, typed out after "Hebb"
    const run = K.seg(t, c.hebb - 0.12, c.sync - 0.05);
    if (run > 0) for (const [x, l] of SCRIB[6]) { const e = K.clamp((run * 170 - x) / l); if (e > 0) { K.rr(ctx, px + 30 + x, lineY(5), l * e, 5, 2.5); ctx.fill(); } }
    // 1949, typed big at the head of the page as it is sung
    ctx.save(); ctx.font = BP.font(50, 800); ctx.textBaseline = 'alphabetic';
    const digs = '1949';
    let x0 = px + 34;
    for (let k = 0; k < 4; k++) {
      const at = c.digits[k];
      ctx.font = BP.font(50, 800);
      const w = ctx.measureText(digs[k]).width;
      if (t >= at) {
        const pop = 1 + 0.25 * Math.exp(-(t - at) / 0.08);
        ctx.save(); ctx.translate(x0 + w / 2, py + 82); ctx.scale(pop, pop);
        ctx.shadowColor = K.rgba('#ff8a3d', 0.6 * Math.exp(-(t - at) / 0.3)); ctx.shadowBlur = 16;
        ctx.fillStyle = '#2a0f26'; ctx.fillText(digs[k], -w / 2, 0); ctx.restore();
      }
      x0 += w + 6;
    }
    ctx.restore();
    // the platen and its knobs (on the carriage), the paper bail
    ctx.fillStyle = K.lin(ctx, 0, 318, 0, 350, [[0, '#3a2440'], [0.35, '#8a6a8a'], [0.5, '#2a1530'], [1, '#160818']]);
    K.rr(ctx, 290 + dx, 318, 330, 32, 14); ctx.fill();
    [[282 + dx], [628 + dx]].forEach(([kx]) => { ctx.fillStyle = K.rad(ctx, kx - 4, 330, 2, 20, [[0, '#7a6a8a'], [1, '#1a0a20']]); ctx.beginPath(); ctx.arc(kx, 334, 18, 0, K.TAU); ctx.fill(); });
    ctx.strokeStyle = '#d8c0a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(330 + dx, 312); ctx.lineTo(580 + dx, 312); ctx.stroke();
    // the body: a rounded glossy shell
    ctx.beginPath(); ctx.moveTo(300, 470); ctx.lineTo(332, 356); ctx.quadraticCurveTo(455, 342, 578, 356); ctx.lineTo(610, 470); ctx.closePath();
    ctx.fillStyle = K.lin(ctx, 0, 350, 0, 470, [[0, '#4a2a50'], [0.5, '#24122c'], [1, '#14081a']]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,130,0.55)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(332, 356); ctx.quadraticCurveTo(455, 342, 578, 356); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(300, 470); ctx.lineTo(332, 356); ctx.stroke();
    // the type bars' basket and the one that strikes
    ctx.strokeStyle = 'rgba(200,180,200,0.45)'; ctx.lineWidth = 2;
    for (let k = -7; k <= 7; k++) { const a = Math.PI * 1.5 + k * 0.17; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 10, 392 + Math.sin(a) * 10); ctx.lineTo(cx + Math.cos(a) * 30, 392 + Math.sin(a) * 30); ctx.stroke(); }
    if (strike > 0.05) {
      ctx.strokeStyle = '#e8e0f0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, 372); ctx.lineTo(cx + 2, K.lerp(360, 318, strike)); ctx.stroke();
      K.glow(ctx, cx, 314, 40, '#ffd27a', 0.7 * strike);
    }
    // three banks of round keys; the struck key sinks
    const sk = c.strikes.reduce((m, x, i) => (t >= x ? i : m), -1);
    for (let row = 0; row < 3; row++) {
      const n2 = 9 - row, y = 448 - row * 22;
      for (let k = 0; k < n2; k++) {
        const kx = 455 + (k - (n2 - 1) / 2) * 29, id = row * 10 + k;
        const down = sk >= 0 && Math.floor(K.hash(sk, 77) * 27) === id ? strike : 0;
        ctx.fillStyle = '#120612'; ctx.beginPath(); ctx.ellipse(kx, y + 4, 11, 6, 0, 0, K.TAU); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, y - 8, 0, y + 8, [[0, '#fff4dc'], [1, '#d8c4a4']]);
        ctx.beginPath(); ctx.ellipse(kx, y + 2 * down, 10, 7, 0, 0, K.TAU); ctx.fill();
        ctx.strokeStyle = '#3a1a30'; ctx.lineWidth = 2; ctx.stroke();
      }
    }
    K.rr(ctx, 380, 462, 150, 9, 4.5); ctx.fillStyle = '#e8d8bc'; ctx.fill();
    if (back > 0) K.stepBack(ctx, back, b.pal);
  }

  /* ---------------------------------------------------------------- the cells and the chain */
  const CA = { x: 752, y: 222, r: 42, col: '#ff6f8a' }, CB = { x: 1108, y: 244, r: 40, col: '#c47dff' };
  function dendrites(ctx, cell, seed, t, flash, skip) {
    const r = K.rng(seed);
    ctx.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * K.TAU + r() * 0.5;
      if (Math.abs(Math.atan2(Math.sin(a - skip), Math.cos(a - skip))) < 0.7) { r(); r(); continue; }
      const L = 84 + r() * 62, bend = (r() - 0.5) * 0.8, sw = 0.05 * Math.sin(t * 1.4 + k);
      const p0 = [cell.x + Math.cos(a) * cell.r * 0.8, cell.y + Math.sin(a) * cell.r * 0.8];
      const p1 = [cell.x + Math.cos(a + bend * 0.5 + sw) * L * 0.6, cell.y + Math.sin(a + bend * 0.5 + sw) * L * 0.6];
      const p2 = [cell.x + Math.cos(a + bend + sw) * L, cell.y + Math.sin(a + bend + sw) * L];
      const fk = [p1[0] + Math.cos(a - 0.7 + sw) * L * 0.35, p1[1] + Math.sin(a - 0.7 + sw) * L * 0.35];
      for (const [col, w, al] of [[K.mixHex(cell.col, '#2a0a30', 0.35), 1, 1], [GOLD, 0.6, flash]]) {
        if (al < 0.03) continue;
        ctx.globalAlpha = al; ctx.strokeStyle = col;
        ctx.lineWidth = 9 * w; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        ctx.lineWidth = 5 * w; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
        ctx.lineWidth = 3.5 * w; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(fk[0], fk[1]); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }
  function soma(ctx, cell, t, fire) {
    const breathe = 1 + 0.03 * Math.sin(t * 2.6 + cell.x);
    K.glow(ctx, cell.x, cell.y, 90 + 110 * fire, fire > 0.1 ? GOLD : cell.col, 0.35 + 0.6 * fire);
    K.ball(ctx, cell.x, cell.y, cell.r * breathe, cell.col, '#ffe8f0');
    if (fire > 0.02) { ctx.globalAlpha = fire; K.ball(ctx, cell.x, cell.y, cell.r * breathe * 1.02, GOLD, '#fffbe6'); ctx.globalAlpha = 1; }
    // nucleus
    ctx.fillStyle = K.rgba('#2a0a30', 0.35); ctx.beginPath(); ctx.arc(cell.x + 4, cell.y + 3, cell.r * 0.32, 0, K.TAU); ctx.fill();
  }
  /* the chain hangs between the cells; strength S = joint firings so far: thicker, hotter, tighter */
  function chain(ctx, b, c, S, heat) {
    const t = b.t;
    const P0 = [CA.x + CA.r + 34, CA.y + 18], P2 = [CB.x - CB.r - 32, CB.y + 6];
    const sag = 70 - 16 * Math.min(3, S) + 4 * Math.sin(t * 2.1);
    const P1 = [(P0[0] + P2[0]) / 2, (P0[1] + P2[1]) / 2 + sag];
    const bez = (u) => [(1 - u) * (1 - u) * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) * (1 - u) * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
    // the axon of A and the dendrite of B, leading into the chain
    K.trace(ctx, [[CA.x + CA.r * 0.8, CA.y + 6], [CA.x + CA.r + 14, CA.y + 14], P0], { col: K.mixHex(CA.col, '#2a0a30', 0.3), width: 8 });
    K.trace(ctx, [P2, [CB.x - CB.r - 12, CB.y + 6], [CB.x - CB.r * 0.8, CB.y + 2]], { col: K.mixHex(CB.col, '#2a0a30', 0.3), width: 8 });
    const n = 11, s3 = Math.min(3, S) / 3;
    const base = s3 < 0.5 ? K.mixHex('#7a5a86', '#ff9a3d', s3 * 2) : K.mixHex('#ff9a3d', GOLD, (s3 - 0.5) * 2);
    const col = K.mixHex(base, '#fff6d8', heat);
    ctx.save();
    if (S > 0.05 || heat > 0.05) { ctx.shadowColor = heat > 0.2 ? '#fff0b0' : '#ffb347'; ctx.shadowBlur = 8 + 10 * s3 + 26 * heat; }
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, p = bez(u), q = bez(Math.min(1, u + 0.01));
      const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
      const lw = 3 + 4 * s3 + 1.5 * heat;
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a);
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      if (i % 2 === 0) { ctx.beginPath(); ctx.ellipse(0, 0, 17, 10 + 2 * s3, 0, 0, K.TAU); ctx.stroke(); }
      else { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(17, 0); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
    return { bez, P0, P2 };
  }
  function sparks(ctx, b, c, ch) {
    const t = b.t;
    // apart: one spark leaves its cell and dies halfway (no strengthening)
    const one = (list, fromA) => {
      for (const T of list) {
        if (c.joint.includes(T)) continue;
        const age = t - T; if (age < 0 || age > 0.45) continue;
        const u = 0.55 * K.ease.out(age / 0.45), p = ch.bez(fromA ? u : 1 - u);
        K.dot(ctx, p[0], p[1], 14, GOLD, 0.9 * (1 - age / 0.45));
      }
    };
    one(c.fireA, true); one(c.fireB, false);
    // together: both sparks race in and meet in the middle, the chain flashes and throws sparks
    for (const T of c.joint) {
      const age = t - T; if (age < 0 || age > 0.9) continue;
      if (age < 0.22) {
        const u = 0.5 * K.ease.in(age / 0.22);
        for (const v of [u, 1 - u]) { const p = ch.bez(v); K.dot(ctx, p[0], p[1], 18, '#fff6d0', 1); K.glow(ctx, p[0], p[1], 50, GOLD, 0.6); }
      } else {
        const e = (age - 0.22) / 0.68, m = ch.bez(0.5);
        K.glow(ctx, m[0], m[1], 160 * (1 - e) + 40, GOLD, 0.8 * (1 - e));
        for (let i = 0; i < 14; i++) {
          const id = Math.round(T * 100) * 31 + i, a = -Math.PI * (0.1 + 0.8 * K.hash(id, 1)), v = 140 + 160 * K.hash(id, 2);
          const x = m[0] + Math.cos(a) * v * e, y = m[1] + Math.sin(a) * v * e + 260 * e * e;
          K.dot(ctx, x, y, 5 + 3 * (1 - e), i % 3 ? GOLD : '#fff2c0', 1 - e);
        }
      }
    }
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['hebb-chain'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      room(ctx, b);
      lamp(ctx, b);
      // once the cells fire together, the desk steps back so the chain reads
      const back = 0.42 * K.smooth(K.seg(t, c.sync - 0.25, c.sync + 0.25));
      typewriter(ctx, b, c, back);
      // dust motes in the lamp light
      K.field(ctx, { seed: 49, n: 26, t, x0: 40, y0: 120, w: 620, h: 340, vx: 6, vy: -5, col: '#ffe2b0', alpha: 0.5, size: [0.6, 1.8], wobble: 12 });
      // the idea above the desk: a soft violet haze behind the cells
      K.glow(ctx, 950, 210, 330, '#7a2a8a', 0.35 + 0.15 * b.hit);
      const fA = decay(t, c.fireA), fB = decay(t, c.fireB);
      const S = count(t, c.joint.map((x) => x + 0.22)), heat = decay(t, c.joint.map((x) => x + 0.2), 0.35);
      dendrites(ctx, CA, 11, t, fA, 0.2);
      dendrites(ctx, CB, 12, t, fB, Math.PI);
      const ch = chain(ctx, b, c, S, heat);
      soma(ctx, CA, t, fA); soma(ctx, CB, t, fB);
      // rings on each firing
      for (const [cell, list] of [[CA, c.fireA], [CB, c.fireB]]) for (const T of list) {
        const age = t - T; if (age < 0 || age > 0.5) continue;
        const e = K.ease.out(age / 0.5);
        ctx.strokeStyle = K.rgba(GOLD, 0.8 * (1 - e)); ctx.lineWidth = 4 * (1 - e) + 1;
        ctx.beginPath(); ctx.arc(cell.x, cell.y, cell.r + 70 * e, 0, K.TAU); ctx.stroke();
      }
      sparks(ctx, b, c, ch);
      K.vignette(ctx, 0.5);
    },
  };
})();
