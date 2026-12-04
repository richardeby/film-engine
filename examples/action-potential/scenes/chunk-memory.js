/* scenes/chunk-memory.js: WORKING MEMORY HOLDS ABOUT FOUR; CHUNK IT.
   Verse 3, lines 75-76, one shot of 2 bars (204.50-207.97 s). A rooftop at night under a big moon: a juggler.
     75 "workin' memory holds about four at a time,"
        the juggler keeps four glowing balls up in a fountain, one throw per beat (on the real beat grid). "about": a
        fifth ball is tossed in from the left; on "four" the four balls flash in turn, and the fifth bounces off the full
        hands and rolls away: about four at a time.
     76 "so you chunk it into pieces like the bars in a rhyme,"
        "so you": a dozen loose bits of light swirl in, far too many to juggle; "chunk": they snap into the four balls by
        colour, and each ball stretches into a bar holding four beats (lit one per beat, like a bar of a song), so the
        same four throws now carry sixteen; the string lights over the roof regroup into four bars of four and a
        playhead steps along them; "bars": every bar flashes.
   Fact (FACTS list): working memory holds about four chunks (Cowan, 2001); chunking packs several items into one.
   On-screen text: none (the words are the skeleton's). Uses AP.pkgE (draft-page.js). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;

  let C = null;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    workin: onFrame(b.cue(75, "workin'")), about: onFrame(b.cue(75, 'about')), four: onFrame(b.cue(75, 'four')),
    time: onFrame(b.cue(75, 'time')), so: onFrame(b.cue(76, 'so')), chunk: onFrame(b.cue(76, 'chunk')),
    pieces: onFrame(b.cue(76, 'pieces')), bars: onFrame(b.cue(76, 'bars')),
  });

  const CX = 828, FEET = 458, FS = 258;                       // the juggler: centre x, floor, scale
  const COLS = ['#ffb26b', '#7fd3ff', '#ff7ab8', '#7dffc8'];  // the four balls (and the bits that chunk into them)
  const HIS = ['#fff0d8', '#e6f8ff', '#ffe0f0', '#e4fff4'];
  const BR = 15, F = 3.0;                                     // ball radius; flight in beats (dwell = 4 - F)

  /* ---------------------------------------------------------------- the fountain: 4 balls, one throw per beat.
     Ball k belongs to hand k % 2 (0 = screen right, 1 = screen left) and is thrown when the beat position bp = k (mod 4);
     it rises inside and falls outside its hand. A hand throws every 2 beats, is empty for 1 beat (moving out to the
     catch point), then holds a ball for 1 beat (scooping it back in). */
  const IN = (h) => [CX + (h ? -1 : 1) * 26, 318], OUT = (h) => [CX + (h ? -1 : 1) * 72, 298];
  function handAt(h, bp) {
    const v = ((bp - h) % 2 + 2) % 2, I = IN(h), O = OUT(h);
    if (v < 1) { const e = K.ease.inOut(v); return [K.lerp(I[0], O[0], e), K.lerp(I[1], O[1], e) - 12 * Math.sin(Math.PI * v)]; }
    const e = K.ease.inOut(v - 1); return [K.lerp(O[0], I[0], e), K.lerp(O[1], I[1], e) + 26 * Math.sin(Math.PI * (v - 1))];
  }
  function ballAt(k, bp) {
    const h = k % 2, q = bp - k, u = q - 4 * Math.floor(q / 4);
    if (u < F) {
      const p = u / F, I = IN(h), O = OUT(h);
      return { x: K.lerp(I[0], O[0], p), y: K.lerp(I[1], O[1], p) - 4 * 196 * p * (1 - p), air: true, p };
    }
    const hd = handAt(h, bp);
    return { x: hd[0], y: hd[1] - 12, air: false, p: 0 };
  }

  /* ---------------------------------------------------------------- the rooftop at night */
  let SK = null;
  function night(ctx, b, c) {
    const t = b.t;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 430, [[0, '#1a0f42'], [0.55, '#3d2676'], [1, '#7a52b6']]);
    ctx.fillRect(0, 0, W, 430);
    for (let i = 0; i < 50; i++) K.dot(ctx, K.hash(i, 31) * W, K.hash(i, 32) * 300, 1.5 + 1.8 * K.hash(i, 33), '#ffffff', 0.3 + 0.35 * (0.5 + 0.5 * Math.sin(t * (1.2 + 2 * K.hash(i, 34)) + i)));
    // the moon, low and big, breathing with the hits
    const mx = 676, my = 196;
    K.glow(ctx, mx, my, 210 + 30 * b.hit, '#ffe9c4', 0.42 + 0.15 * b.hit);
    ctx.fillStyle = K.rad(ctx, mx - 22, my - 26, 8, 84, [[0, '#fffaf0'], [1, '#ffe1b0']]);
    ctx.beginPath(); ctx.arc(mx, my, 80, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(220,170,130,0.28)';
    [[-24, -14, 14], [18, 22, 10], [30, -30, 7], [-10, 34, 6]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(mx + dx, my + dy, r, 0, TAU); ctx.fill(); });
    // clouds sliding past the moon (far layer)
    for (let i = 0; i < 3; i++) {
      const x = -300 + K.fract(0.015 * t + i * 0.35) * (W + 600), y = 150 + i * 62;
      ctx.fillStyle = 'rgba(190,150,255,0.10)'; K.rr(ctx, x, y, 260 + 50 * i, 24, 12); ctx.fill();
    }
    // the city beyond the roof: two layers, flat roofs, lit windows
    if (!SK) SK = [AP.pkgE.skyline(83, -20, W + 20, 430, 90, 220, 40, 90), AP.pkgE.skyline(84, -20, W + 20, 430, 40, 140, 50, 110)];
    AP.pkgE.drawSkyline(ctx, SK[0], '#3b2a7c', '#ffd9a0', t, 0.22, 0.55);
    AP.pkgE.drawSkyline(ctx, SK[1], '#24174f', '#ffcf86', t, 0.3, 0.9, 'rgba(200,170,255,0.45)');
    // the roof: a parapet with a lit edge, then the floor
    ctx.fillStyle = '#2d1f62'; ctx.fillRect(0, 418, W, 16);
    ctx.fillStyle = 'rgba(255,225,190,0.55)'; ctx.fillRect(0, 418, W, 2);
    ctx.fillStyle = K.lin(ctx, 0, 434, 0, H, [[0, '#3b2873'], [0.3, '#26184f'], [1, '#120a30']]);
    ctx.fillRect(0, 434, W, H - 434);
    // a vent box and a light post on the roof (right side, away from the words)
    ctx.fillStyle = '#3a2b72'; K.rr(ctx, 1090, 372, 120, 74, 8); ctx.fill();
    ctx.fillStyle = '#4b3a8e'; K.rr(ctx, 1090, 372, 120, 14, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(20,8,50,0.5)'; ctx.lineWidth = 3;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(1104 + k * 26, 396); ctx.lineTo(1104 + k * 26, 434); ctx.stroke(); }
    // a warm pool of light where the juggler stands
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.translate(CX, FEET + 4); ctx.scale(1, 0.22);
    ctx.fillStyle = K.rad(ctx, 0, 0, 0, 230, [[0, K.rgba('#ffb26b', 0.5 + 0.2 * b.hit)], [1, 'rgba(255,178,107,0)']]);
    ctx.fillRect(-230, -230, 460, 460);
    ctx.restore();
  }

  /* ---------------------------------------------------------------- string lights: 16 bulbs that regroup into 4 bars */
  function stringLights(ctx, b, c) {
    const t = b.t, g = K.ease.inOut(K.seg(t, c.chunk + 0.04, c.chunk + 0.3));
    const x0 = 70, x1 = 1210, sag = 34;
    const yAt = (x) => 92 + 10 * (x - x0) / (x1 - x0) + sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0));
    ctx.strokeStyle = 'rgba(30,14,70,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); for (let x = x0; x <= x1; x += 20) (x === x0 ? ctx.moveTo(x, yAt(x)) : ctx.lineTo(x, yAt(x))); ctx.stroke();
    const step = (b.bar.i % 4 + 4) % 4 * 4 + b.beat.n;      // the playhead: bar of four, beat of four
    const flash = Math.exp(-Math.max(0, t - c.bars) / 0.25) * (t >= c.bars ? 1 : 0);
    for (let k = 0; k < 16; k++) {
      const even = x0 + 40 + k * (x1 - x0 - 80) / 15;
      const grp = Math.floor(k / 4), j = k % 4, grouped = x0 + 60 + grp * 300 + j * 52;
      const x = K.lerp(even, grouped, g), y = yAt(x) + 9;
      const twinkle = 0.35 + 0.3 * K.hash(k, Math.floor(t * 3));
      const seq = k === step ? 1 : (Math.floor(k / 4) === Math.floor(step / 4) ? 0.55 : 0.25);
      const lit = K.lerp(twinkle, seq, g) + 0.4 * flash;
      const col = g > 0.5 ? COLS[grp] : '#ffd9a0';
      K.dot(ctx, x, y, 14 + 10 * lit * (k === step ? b.beat.kick + 0.3 : 0.2), col, 0.5 * lit);
      ctx.fillStyle = K.mix('#5a4a8a', g > 0.5 ? COLS[grp] : '#ffe8b0', K.clamp(lit));
      ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill();
    }
  }

  /* ---------------------------------------------------------------- the juggler */
  function juggler(ctx, b, c, bp) {
    const kick = b.beat.kick;
    const legs = [[0.07, 0.06 + 0.12 * kick], [-0.07, 0.06 + 0.12 * kick]];
    const P = { s: FS, view: 'front', x: CX, lean: 0.01 * Math.sin(Math.PI * bp), head: -0.12, legs, sw: 0.2, hw: 0.12 };
    P.y = FEET - AP.pkgE.legDrop(legs, FS) + 2.5 * kick;
    const R = AP.pkgE.rig(P);
    // the arms: upper arms hang a little out, forearms come forward to the hands (foreshortened in this view)
    [0, 1].forEach((h) => {
      const hd = handAt(h, bp), sh = R.sh[h], sg = h ? -1 : 1;
      const el = [sh[0] + sg * (0.055 * FS + 0.12 * Math.abs(hd[0] - CX)), sh[1] + 0.15 * FS + 0.2 * (hd[1] - 310)];
      R.arms[h] = { sh, el, hand: [hd[0], hd[1] + 4] };
    });
    // the head follows the highest ball
    let hi = null;
    for (let k = 0; k < 4; k++) { const q = ballAt(k, bp); if (q.air && (!hi || q.y < hi.y)) hi = q; }
    if (hi) { R.ht = 0.12 * K.clamp((hi.x - CX) / 120, -1, 1); R.head = [R.neck[0] + Math.sin(R.ht) * R.hr * 0.9, R.neck[1] - Math.cos(R.ht) * R.hr * 0.9]; }
    AP.pkgE.drawFigure(ctx, R, { shirt: '#ff6f7a', fore: '#ff6f7a', pants: '#2d2a6e', skin: '#a86b4f', shoe: '#1c1040', hair: '#1e1030', hairStyle: 'bun', rim: '#d8ecff', lx: -0.7, ly: -0.7 });
  }

  /* ---------------------------------------------------------------- balls, bits, bars */
  function drawBall(ctx, b, c, k, q, bp) {
    const t = b.t, m = K.ease.back(K.seg(t, c.chunk + 0.06, c.chunk + 0.26), 1.6);
    const flash4 = Math.exp(-Math.max(0, t - (c.four + 0.05 * k)) / 0.2) * (t >= c.four + 0.05 * k ? 1 : 0);
    const flashB = Math.exp(-Math.max(0, t - c.bars) / 0.3) * (t >= c.bars ? 1 : 0);
    K.glow(ctx, q.x, q.y, 40 + 50 * flash4 + 40 * flashB + 10 * b.hit, COLS[k], 0.4 + 0.5 * flash4 + 0.4 * flashB);
    if (m <= 0.001) {
      K.ball(ctx, q.x, q.y, BR * (1 + 0.25 * flash4), COLS[k], HIS[k]);
    } else {
      // the chunk: a bar of four beat cells (one lit per beat, like a bar of the song), grown out of the ball
      const dm = K.clamp(m), cell = K.lerp(BR * 1.2, 17, dm), gap = 3, pad = 4;
      const len = K.lerp(2 * BR, 4 * cell + 3 * gap + 2 * pad, m), hgt = K.lerp(2 * BR, cell + 2 * pad, m);
      const ang = 0.3 * Math.sin(Math.PI * bp / 2 + k * 1.7) * dm;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(ang);
      ctx.fillStyle = K.lin(ctx, 0, -hgt / 2, 0, hgt / 2, [[0, K.mixHex(COLS[k], '#2a1050', 0.25)], [1, K.mixHex(COLS[k], '#2a1050', 0.6)]]);
      K.rr(ctx, -len / 2, -hgt / 2, len, hgt, K.lerp(hgt / 2, 7, dm)); ctx.fill();
      ctx.strokeStyle = K.rgba(HIS[k], 0.8); ctx.lineWidth = 2; ctx.stroke();
      ctx.globalAlpha = dm;
      for (let j = 0; j < 4; j++) {
        const x = -len / 2 + pad + j * (cell + gap) * K.lerp(0.3, 1, dm), on = j === b.beat.n ? 1 : 0;
        const lit = Math.max(on * (0.65 + 0.35 * b.beat.kick), flashB);
        ctx.fillStyle = K.mix(COLS[k], '#ffffff', 0.15 + 0.7 * lit);
        K.rr(ctx, x, -cell / 2, cell, cell, 4); ctx.fill();
        if (lit > 0.3) K.dot(ctx, x + cell / 2, 0, cell * 1.3, COLS[k], 0.6 * lit);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    // the ring of the count on "four"
    if (flash4 > 0.02) { ctx.strokeStyle = K.rgba(COLS[k], 0.9 * flash4); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q.x, q.y, BR + 30 * (1 - flash4) + 6, 0, TAU); ctx.stroke(); }
  }
  /* twelve loose bits: they swirl in on "so you", then snap into their balls on "chunk" */
  function bits(ctx, b, c, bp) {
    const t = b.t, t0 = c.so - 0.08;
    if (t < t0 || t > c.chunk + 0.2) return;
    for (let j = 0; j < 12; j++) {
      const k = j % 4, r = K.rng(400 + j);
      const from = [[-40, 120 + 300 * r()], [W + 40, 80 + 280 * r()], [300 + 700 * r(), -40]][j % 3];
      const home = [CX + (r() - 0.5) * 420, 150 + 200 * r()];
      const sw = [home[0] + 34 * Math.cos(t * (3 + r() * 2) + j), home[1] + 26 * Math.sin(t * (2.6 + r() * 2) + j * 2)];
      const inP = K.ease.out(K.seg(t, t0 + 0.02 * j, t0 + 0.02 * j + 0.22));
      let x = K.lerp(from[0], sw[0], inP), y = K.lerp(from[1], sw[1], inP);
      const snap = K.ease.in(K.seg(t, c.chunk, c.chunk + 0.13));
      if (snap > 0) { const q = ballAt(k, bp); x = K.lerp(x, q.x, snap); y = K.lerp(y, q.y, snap); }
      const a = 1 - K.seg(t, c.chunk + 0.1, c.chunk + 0.16);
      K.dot(ctx, x, y, 16, COLS[k], 0.5 * a);
      ctx.globalAlpha = a; K.ball(ctx, x, y, 9, COLS[k], HIS[k]); ctx.globalAlpha = 1;
      if (snap > 0 && snap < 1) { ctx.strokeStyle = K.rgba(COLS[k], 0.5 * a); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(K.lerp(sw[0], x, 0.5), K.lerp(sw[1], y, 0.5)); ctx.stroke(); }
    }
  }
  /* the fifth ball: tossed in on "about", bounces off the full hands on "four", rolls away */
  function fifth(ctx, b, c) {
    const t = b.t, t0 = c.about - 0.1, t1 = c.four;
    if (t < t0) return;
    let x, y, a = 1;
    if (t < t1) {
      const p = (t - t0) / (t1 - t0);
      x = K.lerp(-30, CX - 70, p); y = K.lerp(300, 300, p) - 4 * 150 * p * (1 - p);
    } else {
      // knocked off the full hands: up a little, down to the roof, a few bounces as it rolls away left
      const s = t - t1, g = 1400, vy = -260, y0 = 300, yF = FEET - BR, x0 = CX - 70;
      const hitFloor = (-vy + Math.sqrt(vy * vy + 4 * g * (yF - y0))) / (2 * g);
      if (s < hitFloor) { x = x0 - 150 * s; y = y0 + vy * s + g * s * s; }
      else { const s2 = s - hitFloor; x = x0 - 150 * hitFloor - 210 * s2; y = yF - 46 * Math.abs(Math.sin(s2 * 10)) * Math.exp(-s2 * 5); }
      a = 1 - K.seg(s, 0.7, 1.0);
    }
    if (a <= 0.01) return;
    ctx.globalAlpha = a;
    K.dot(ctx, x, y, 34, '#d9c8ff', 0.4);
    K.ball(ctx, x, y, BR, '#cbb8ff', '#ffffff');
    ctx.globalAlpha = 1;
    // a spark where it hits the hands
    const s = t - t1;
    if (s >= 0 && s < 0.25) K.glow(ctx, CX - 70, 300, 60, '#ffffff', 0.7 * (1 - s / 0.25));
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['chunk-memory'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, bp = b.beat.i + b.beat.phase;
      night(ctx, b, c);
      stringLights(ctx, b, c);
      K.field(ctx, { seed: 91, n: 26, t, vx: -6, vy: -10 - 10 * b.energy, col: '#fff1c9', alpha: 0.3, size: [0.8, 2], wobble: 12 });
      // trails behind the balls in the air
      for (let k = 0; k < 4; k++) for (let j = 1; j <= 5; j++) {
        const q = ballAt(k, bp - j * 0.07);
        if (q.air) K.dot(ctx, q.x, q.y, BR * (1 - j * 0.13), COLS[k], 0.32 * (1 - j / 6));
      }
      juggler(ctx, b, c, bp);
      for (let k = 0; k < 4; k++) drawBall(ctx, b, c, k, ballAt(k, bp), bp);
      fifth(ctx, b, c);
      bits(ctx, b, c, bp);
      K.vignette(ctx, 0.42);
    },
  };
})();
