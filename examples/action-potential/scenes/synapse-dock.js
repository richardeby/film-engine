/* scenes/synapse-dock.js: THE SYNAPSE AS A NIGHT DOCK.
   Verse 1, lines 23-24 (shot 67.26-70.74):
     23 "then the end of the line, twenty nanometers wide,"      the axon (the line, a lit track) ends in a rounded
                                                                  terminal: a dock. Vesicles (lanterns filled with
                                                                  transmitter) bob inside; some sit docked at the quay
                                                                  edge. Across a narrow channel stands the other cell,
                                                                  its edge lined with receptor berths. The track's lamps
                                                                  light toward the end on "end of the line"; ON "twenty"
                                                                  a bracket spans the gap: "20", then "nm" on
                                                                  "nanometers".
     24 "lightning turns to chemistry to make it to the other side."  ON "lightning" a gold bolt races down the track
                                                                  into the terminal; the docked vesicles fuse with the
                                                                  edge and release their transmitter (pink) into the gap
                                                                  ("chemistry"); it drifts across, binds the receptors,
                                                                  they open and sodium (orange) flows into the other cell,
                                                                  which lights up on "other side".
   Facts: the gap is about 20 nm; electrical becomes chemical there; vesicles dock and fuse at the membrane and the
   transmitter (not the vesicle) crosses to receptors. On-screen text: only "20" and "nm" (sung).
   The lyric zone (bottom left) is the dark water under the dock: calm. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, BP = window.BLUEPRINT;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL, NA = AP.SODIUM;
  const NT = '#ff5fd2', NT_HI = '#ffd6f4';                    // the transmitter: bright pink
  const onFrame = (s) => Math.round(s * 24) / 24;
  const FACE = 596, GAP = 64;                                // the quay edge (presynaptic membrane) and the cleft width (px)
  const POST = FACE + GAP;

  let C = null;
  const cues = (b) => C || (C = {
    end: onFrame(b.cue(23, 'end')), line: onFrame(b.cue(23, 'line')), twenty: onFrame(b.cue(23, 'twenty')),
    nm: onFrame(b.cue(23, 'nanometers')), wide: onFrame(b.cue(23, 'wide')),
    bolt: onFrame(b.cue(24, 'lightning')), turns: onFrame(b.cue(24, 'turns')), chem: onFrame(b.cue(24, 'chemistry')),
    make: onFrame(b.cue(24, 'make')), other: onFrame(b.cue(24, 'other')), side: onFrame(b.cue(24, 'side')),
  });

  /* the faces of the two cells: gently bowed, breathing a little */
  const faceX = (y, t) => FACE + 10 * Math.sin((y - 70) / 380 * Math.PI) + 1.5 * Math.sin(t * 1.7 + y * 0.02);
  const postX = (y, t) => POST - 8 * Math.sin((y - 70) / 380 * Math.PI) + 1.5 * Math.sin(t * 1.5 + y * 0.025 + 1);
  const DOCK_Y = [128, 196, 262, 328, 394];                 // the docking sites (active zones) along the quay
  const REC_Y = [118, 178, 238, 298, 358, 418];             // receptor berths on the other side

  function vesicle(ctx, x, y, r, t, seed, open) {
    // a lantern: a translucent sphere with transmitter inside
    ctx.save();
    ctx.fillStyle = K.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.05, [[0, 'rgba(255,240,250,0.95)'], [0.55, 'rgba(240,150,215,0.85)'], [1, 'rgba(150,60,140,0.9)']]);
    ctx.beginPath(); ctx.arc(x, y, r * (1 - 0.4 * open), 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,245,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
    if (open < 0.6) for (let k = 0; k < 6; k++) {
      const a = t * (0.8 + 0.3 * K.hash(seed + k, 3)) + k * 1.05, rr = r * 0.45 * K.hash(seed + k, 4);
      K.dot(ctx, x + Math.cos(a) * rr, y + Math.sin(a) * rr, 3.5, NT, 0.95 * (1 - open));
    }
  }

  AP.scenes['synapse-dock'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, pal = b.pal;
      // ---------------------------------------------------------- night sky over the dock
      K.sky(ctx, pal);
      K.field(ctx, { seed: 3, n: 70, t, w: W, h: 300, vx: -2, vy: 0, col: '#ffe3f1', alpha: 0.5, size: [0.4, 1.2], wobble: 1 });
      K.glow(ctx, 628, 40, 300, '#ff7ad0', 0.22 + 0.1 * b.hit);
      // the water under it all (the space between the cells), with shimmer lines; calm under the words
      ctx.fillStyle = K.lin(ctx, 0, 440, 0, H, [[0, '#2c0c46'], [1, '#12021c']]); ctx.fillRect(0, 440, W, H - 440);
      for (let i = 0; i < 16; i++) {
        const y = 470 + i * 15, x = K.fract(K.hash(i, 8) + t * 0.03 * (i % 2 ? 1 : -1)) * W;
        ctx.fillStyle = K.rgba('#ff9ccf', 0.08 + 0.05 * Math.sin(t * 2 + i)); K.rr(ctx, x - 60, y, 120 - i * 3, 3, 1.5); ctx.fill();
      }

      // ---------------------------------------------------------- the other cell (postsynaptic), right
      const lit = K.smooth(K.seg(t, c.other - 0.15, c.side + 0.1));
      ctx.save();
      ctx.beginPath(); ctx.moveTo(W + 40, 20);
      ctx.lineTo(postX(70, t) + 70, 20);
      for (let y = 70; y <= 450; y += 10) ctx.lineTo(postX(y, t), y);
      ctx.quadraticCurveTo(postX(450, t) + 30, 500, postX(450, t) + 140, 505);
      ctx.lineTo(W + 40, 520); ctx.closePath();
      ctx.shadowColor = 'rgba(8,0,20,0.6)'; ctx.shadowBlur = 30;
      ctx.fillStyle = K.lin(ctx, POST, 0, W, 0, [[0, K.mix('#6a3fc0', '#ff9a3d', lit * 0.55)], [0.5, K.mix('#4a2a8f', '#c8503a', lit * 0.45)], [1, '#2a1260']]);
      ctx.fill();
      ctx.restore();
      // its inner glow when the signal makes it across
      if (lit > 0.01) K.glow(ctx, POST + 260, 270, 420 * (0.5 + 0.5 * lit), NA, 0.45 * lit);
      // rim on its edge (teal)
      ctx.strokeStyle = K.rgba('#5ff7d6', 0.55 + 0.25 * b.hit); ctx.lineWidth = 4;
      ctx.beginPath(); for (let y = 70; y <= 450; y += 10) (y === 70 ? ctx.moveTo(postX(y, t) + 2, y) : ctx.lineTo(postX(y, t) + 2, y)); ctx.stroke();

      // ---------------------------------------------------------- the terminal (presynaptic): the dock, left
      const boltAge = t - c.bolt;
      const flash = boltAge >= 0 ? Math.exp(-boltAge / 0.25) : 0;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(-40, 470);
      ctx.quadraticCurveTo(80, 500, 260, 496);
      ctx.quadraticCurveTo(faceX(450, t) - 20, 490, faceX(450, t), 450);
      for (let y = 450; y >= 70; y -= 10) ctx.lineTo(faceX(y, t), y);
      ctx.quadraticCurveTo(faceX(70, t) - 10, 30, 420, 34);
      ctx.quadraticCurveTo(300, 40, 240, 120);                 // where the axon (the line) comes in
      ctx.lineTo(-40, 150); ctx.closePath();
      ctx.shadowColor = 'rgba(8,0,20,0.6)'; ctx.shadowBlur = 30;
      ctx.fillStyle = K.lin(ctx, 0, 0, FACE, 0, [[0, '#4a1462'], [0.6, K.mix('#9a2f86', '#ffb347', flash * 0.5)], [1, K.mix('#c2408e', '#ffd34d', flash * 0.6)]]);
      ctx.fill();
      ctx.restore();
      // the quay edge, rim-lit pink; the docking sites as small glowing pads
      ctx.strokeStyle = K.rgba('#ffc0dc', 0.65 + 0.25 * b.hit); ctx.lineWidth = 4;
      ctx.beginPath(); for (let y = 70; y <= 450; y += 10) (y === 70 ? ctx.moveTo(faceX(y, t) - 2, y) : ctx.lineTo(faceX(y, t) - 2, y)); ctx.stroke();
      for (const y of DOCK_Y) { ctx.fillStyle = '#ffd0e4'; K.rr(ctx, faceX(y, t) - 8, y - 14, 8, 28, 4); ctx.fill(); }

      // the line: the axon coming in from the top left as a lit track; its lamps light toward the end
      const track = [[-40, 70], [80, 64], [200, 86], [300, 140], [380, 200]];
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#3a0f52'; ctx.lineWidth = 34; ctx.beginPath(); track.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      ctx.strokeStyle = '#8a2a7e'; ctx.lineWidth = 24; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,192,220,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); track.forEach(([x, y], i) => (i ? ctx.lineTo(x, y - 8) : ctx.moveTo(x, y - 8))); ctx.stroke();
      ctx.restore();
      const along = (u) => { const n = track.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i; return [K.lerp(track[i][0], track[i + 1][0], f), K.lerp(track[i][1], track[i + 1][1], f)]; };
      for (let k = 0; k < 7; k++) {
        const u = k / 6, on = K.smooth(K.seg(t, c.end + k * 0.06, c.end + k * 0.06 + 0.15));
        const [x, y] = along(u);
        K.dot(ctx, x, y, 8 + 6 * on, '#ffb347', 0.3 + 0.6 * on * (0.75 + 0.25 * Math.sin(t * 6 + k)));
      }

      // ---------------------------------------------------------- lightning: down the track and across the terminal
      if (boltAge >= -0.02 && boltAge < 0.55) {
        const head = K.clamp(boltAge / 0.16);
        const pts = [];
        for (let i = 0; i <= 24; i++) { const u = i / 24 * head; pts.push(along(u)); }
        const a2 = 1 - K.smooth(K.seg(boltAge, 0.25, 0.55));
        K.trace(ctx, pts, { col: GOLD, glow: '#ffb020', blur: 26, width: 7, alpha: a2, core: '#ffffff' });
        if (head >= 1) {
          // it forks across the terminal to each docked vesicle
          DOCK_Y.forEach((y, i) => {
            const bp = K.boltPts([380, 200], [faceX(y, t) - 30, y], 700 + i + Math.floor(boltAge * 24) * 13, 0.14, 10);
            K.trace(ctx, bp, { col: GOLD, glow: '#ffb020', blur: 18, width: 3, alpha: a2 * 0.9, core: '#fff6d6' });
          });
        }
        K.glow(ctx, 380, 200, 160, GOLD, 0.7 * a2);
      }
      if (flash > 0.01) K.glow(ctx, 430, 260, 380, '#ffd34d', 0.35 * flash);

      // ---------------------------------------------------------- the vesicles: free ones bob; docked ones fuse after the bolt
      const free = [[150, 250], [250, 330], [330, 250], [190, 400], [420, 300], [360, 410], [470, 160], [470, 420], [280, 440], [110, 330]];
      free.forEach(([x0, y0], i) => {
        const x = x0 + 10 * Math.sin(t * 0.9 + i * 1.7), y = y0 + 9 * Math.cos(t * 1.1 + i * 2.3);
        vesicle(ctx, x, y, 22 + 5 * K.hash(i, 2), t, i * 10, 0);
      });
      // each docked vesicle fuses in turn (from the middle out), opening into the gap
      const order = [2, 1, 3, 0, 4];
      const fuseT = (i) => c.turns + 0.06 * order.indexOf(i);
      DOCK_Y.forEach((y, i) => {
        const f = K.smooth(K.seg(t, fuseT(i), fuseT(i) + 0.28));
        const refill = K.smooth(K.seg(t, c.side + 0.05 + 0.04 * i, c.side + 0.35 + 0.04 * i));   // a new one docks after
        const x = faceX(y, t) - 30 + 22 * f;
        if (f < 1) vesicle(ctx, x, y + 3 * Math.sin(t * 2 + i), 24, t, 100 + i * 10, f);
        if (f > 0 && f < 1) K.glow(ctx, faceX(y, t), y, 50, NT, 0.6 * Math.sin(f * Math.PI));
        if (refill > 0.01) vesicle(ctx, faceX(y, t) - 30 - 40 * (1 - refill), y, 24 * refill, t, 200 + i * 10, 0);
      });

      // ---------------------------------------------------------- the transmitter crossing, the receptors catching it
      const relAge = t - c.turns;
      for (let i = 0; i < DOCK_Y.length; i++) {
        const t0 = fuseT(i) + 0.14;
        for (let k = 0; k < 16; k++) {
          const id = i * 16 + k, age = t - t0 - 0.03 * K.hash(id, 1);
          if (age < 0) continue;
          const dur = 0.9 + 0.5 * K.hash(id, 2);
          const u = K.clamp(age / dur);
          const target = REC_Y[Math.floor(K.hash(id, 3) * REC_Y.length)];
          const sy = DOCK_Y[i], ty = target + (K.hash(id, 4) - 0.5) * 20;
          const x = K.lerp(faceX(sy, t) + 4, postX(ty, t) - 6, K.ease.out(u)) + 6 * Math.sin(age * 9 + k);
          const y = K.lerp(sy + (K.hash(id, 5) - 0.5) * 30, ty, K.ease.inOut(u)) + 5 * Math.cos(age * 7 + k);
          const fade = u >= 1 ? Math.exp(-(age - dur) / 0.25) : 1;
          if (fade < 0.03) continue;
          K.dot(ctx, x, y, 9, NT, 0.5 * fade);
          K.dot(ctx, x, y, 3.2, NT_HI, fade);
        }
      }
      // receptor berths: teal cups; they light and open when transmitter lands, and sodium pours through
      REC_Y.forEach((y, i) => {
        const bind = K.smooth(K.seg(t, c.make - 0.1 + 0.05 * i, c.make + 0.3 + 0.05 * i)) * (1 - K.smooth(K.seg(t, c.side + 0.35, c.side + 0.9)));
        const x = postX(y, t);
        const open = bind;
        ctx.save(); ctx.translate(x + 4, y);
        for (const s of [-1, 1]) {
          K.rr(ctx, 0, s > 0 ? 4 + 8 * open : -26 - 8 * open, 26, 22, 8);
          ctx.fillStyle = K.mix('#2a6f8a', '#ffb347', bind); ctx.fill();
          ctx.strokeStyle = K.mix('#5ff7d6', '#fff1c4', bind); ctx.lineWidth = 2.5; ctx.stroke();
        }
        ctx.restore();
        if (bind > 0.05) {
          K.glow(ctx, x + 14, y, 46, '#ffb347', 0.5 * bind);
          // sodium (orange) flowing in through the open receptor
          for (let q = 0; q < 4; q++) {
            const u = K.fract(t * 1.6 + q / 4 + i * 0.13);
            K.ball(ctx, x + 20 + 90 * u, y + (q - 1.5) * 4 + 10 * Math.sin(u * 5 + i), 5 * (1 - 0.4 * u), NA, '#ffe0bf');
          }
        }
      });
      void relAge;

      // ---------------------------------------------------------- "20" and "nm": the width of the gap, once sung
      const m = K.smooth(K.seg(t, c.twenty - 0.02, c.twenty + 0.15));
      if (m > 0.01) {
        const y = 112, xa = faceX(y, t), xb = postX(y, t);
        ctx.save(); ctx.globalAlpha = m;
        ctx.strokeStyle = '#fff1c4'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(255,170,30,0.9)'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(xa + 4, y); ctx.lineTo(xb - 4, y); ctx.stroke();
        for (const [x0, s] of [[xa + 4, 1], [xb - 4, -1]]) { ctx.beginPath(); ctx.moveTo(x0 + 9 * s, y - 7); ctx.lineTo(x0, y); ctx.lineTo(x0 + 9 * s, y + 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0, y - 14); ctx.lineTo(x0, y + 14); ctx.stroke(); }
        const pop = 1 + 0.25 * Math.exp(-Math.max(0, t - c.twenty) / 0.12);
        ctx.translate((xa + xb) / 2, y - 22); ctx.scale(pop, pop);
        ctx.font = BP.font(54, 900); ctx.textAlign = 'right'; ctx.fillStyle = GOLD; ctx.shadowBlur = 24;
        ctx.fillText('20', 8, 0);
        const nmA = K.smooth(K.seg(t, c.nm - 0.02, c.nm + 0.15));
        ctx.globalAlpha = m * nmA; ctx.font = BP.font(30, 800); ctx.textAlign = 'left'; ctx.fillStyle = '#fff1d0';
        ctx.fillText('nm', 14, 0);
        ctx.restore();
      }
      // reflections of the dock's lights in the water (wavering streaks, calm, low)
      for (let i = 0; i < 18; i++) {
        const y = 520 + i * 10, wob = 14 * Math.sin(t * 1.3 + i * 0.9);
        const a = 0.13 * (1 - i / 18);
        ctx.fillStyle = K.rgba('#ff6fb8', a); K.rr(ctx, 180 + wob, y, 300 - i * 8, 3, 1.5); ctx.fill();
        ctx.fillStyle = K.rgba(lit > 0.1 ? '#ff9a3d' : '#8a6fe8', a * (0.8 + lit)); K.rr(ctx, 760 - wob, y, 360 - i * 9, 3, 1.5); ctx.fill();
        ctx.fillStyle = K.rgba('#ffd34d', a * 0.8 * (0.6 + 0.4 * Math.sin(t * 3 + i))); K.rr(ctx, 600 + wob * 0.5, y, 60, 2, 1); ctx.fill();
      }
      // motes over the water and dock
      K.field(ctx, { seed: 55, n: 26, t, w: W, h: 440, vx: 6, vy: -8, col: '#ffd0e4', alpha: 0.45, size: [1, 2.2], wobble: 10 });
      K.vignette(ctx, 0.45);
    },
  };
})();
