/* scenes/enginefilm/beat4-result.js [enginefilm-lab, result beat, 2026-12-02, v3 "the player"]: beat "The result", on
   the lilac sheet, after the cobalt card "One question, one ten-minute film." No narration here: the quantum
   gravity film's own opening plays, with its own sound (the 'clip-audio' cue), in a video player.
   On the cut before, nobody watching could tell the five seconds shown were a small section of a long film. So
   now it looks like a film playing (2026-12-02 22:30):
   - 0.0-0.75 s: the player draws itself on (bezel, screen, progress bar, play button) and floods purple; the film's
     first frame draws itself inside; the timecode reads 0:00 / 10:40 (the bar is the whole film).
   - 0.75-6.35 s: the film plays its real opening at real speed, in sync with its sound: its time 0.5-6.1 s
     (EF.clip.open). "Why does a dropped ball fall?": the ball falls to the Earth. "Isaac Newton's answer: the Earth
     pulls on it.": the pull arrow rises on "pulls". The bar and the timecode run in real time: 0:00 to 0:06, a
     sliver of the bar. The button shows pause while it plays.
   - 6.35-8.35 s: the race. The playhead sweeps to the end of the bar (a smooth curve through the moments' times), the
     timecode counts up to 10:40, the button shows fast-forward, and the screen flashes eleven moments from across the
     whole film (EF.clip.moments), each while the playhead passes its time; the last is the film's closing image, the
     ball back on the curved grid, and it holds there.
   - 8.35 s: it lands on 10:40 (a 'click'); the button goes back to play. 8.35-9.25 s: the dimension line "10:40"
     measures the whole bar. It holds to the slot's end; the skeleton's wipe follows.
   The screen is the quantum film's own drawing code (beat4-clip.js), recorded by BLUEPRINT.drawOn: look B, ink
   outlines on flat colour. On-screen words: only the timecode and "10:40".
   Pure function of b.t: no state between frames. Times are local to the slot (b.local, b.lt): the beat has no words. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const BP = window.BLUEPRINT, F = window.FLAT, C = BP.C;
  const W = 1280, H = 720, ez = F.ease.inOut;

  /* ---------- the player: the clip's 1280x720 plane at scale K, in a bezel whose chin holds the controls ---------- */
  const K = 0.66, SW = W * K, SH = H * K, SX = (W - SW) / 2, SY = 60;   // the screen: 845 x 475 at (218, 60)
  const BZ = 14, CHIN = 80, BR = 18;
  const BX = SX - BZ, BY = SY - BZ, BW = SW + 2 * BZ, BH = SH + BZ + CHIN;   // 873 x 569 at (204, 46)
  const BODY = F.mixHex(C.purple, C.ink, 0.45);        // the player's body: the kit's purple, deepened, so the film's
                                                       // purple Earth stands clear of it and the cream type reads
  const SB = SY + SH;                                  // the screen's bottom edge
  const TY = SB + 22, TX0 = SX + 20, TX1 = SX + SW - 20; // the progress bar (the whole film)
  const CY = SB + 57, IX = SX + 44, TCX = SX + 74;     // the control row: button, timecode
  const FSX = SX + SW - 46;                            // the full-screen corners
  const DIMY = BY + BH + 36;                           // the dimension line
  const TC = 34;                                       // the timecode, px (about 12.6 px on a 475 px phone)

  /* ---------- the beat's clock, local seconds (slot 10.8 s) ---------- */
  const S = {
    marks: [0.0, 0.6],
    frameLine: [0.0, 0.5], frameFill: [0.22, 0.62],
    clipLine: [0.08, 0.5], clipFill: [0.32, 0.72],
    tcIn: [0.42, 0.75],
    play: 0.75,        // the opening plays from here at real speed (tPlay)
    race: 6.35,        // = play + its 5.6 s (tRace)
    land: 8.35,        // the race takes 2 s (tLand)
    dim: [8.35, 9.25],
  };
  const OPEN = () => EF.clip.open;                     // [0.5, 6.1]: the film time the player plays

  /* ---------- the race: the playhead's film time, a smooth monotone curve through the moments ---------- */
  /* moment k is on screen for the k-th tenth of the race; the playhead passes its time at the middle of its tenth.
     A monotone cubic (Fritsch-Carlson) through those points: no corners, never backwards; it leaves the opening's end
     gently and settles into 10:40. Built once from constants (the clip's moment times). */
  let curve = null;
  function raceCurve() {
    if (curve) return curve;
    const M = EF.clip.moments, N = M.length, xs = [0], ys = [OPEN()[1]];
    M.forEach((m, k) => { xs.push((k + 0.5) / N); ys.push(m.tq); });
    xs.push(1); ys.push(EF.clip.length);
    const n = xs.length, h = [], d = [], m = new Array(n);
    for (let i = 0; i < n - 1; i++) { h.push(xs[i + 1] - xs[i]); d.push((ys[i + 1] - ys[i]) / h[i]); }
    for (let i = 1; i < n - 1; i++) {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
      m[i] = d[i - 1] * d[i] <= 0 ? 0 : (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
    m[0] = 0.25 * d[0]; m[n - 1] = 0;   // ease out of the opening, settle into the end
    return (curve = { xs, ys, h, m, N });
  }
  function playhead(s) {
    const R = raceCurve(), { xs, ys, h, m } = R;
    s = F.clamp(s);
    let i = 0; while (i < xs.length - 2 && s > xs[i + 1]) i++;
    const u = (s - xs[i]) / h[i], u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h[i] * m[i + 1];
  }

  /* the player's state at local time lt: what the screen shows, the time on the bar, the button */
  function state(lt) {
    const [q0, q1] = OPEN(), L = EF.clip.length, N = EF.clip.moments.length;
    if (lt < S.race) {
      const tq = q0 + F.clamp(lt - S.play, 0, q1 - q0);
      return { screen: { opening: tq }, time: tq, button: lt < S.play ? 'play' : 'pause' };
    }
    if (lt < S.land) {
      const s = (lt - S.race) / (S.land - S.race);
      return { screen: { moment: Math.min(N - 1, Math.floor(s * N)) }, time: playhead(s), button: 'ff' };
    }
    return { screen: { moment: N - 1 }, time: L, button: 'play' };
  }

  /* ---------- drawing ---------- */
  /* drafting marks on the sheet: centre lines through the screen, a construction circle and a crosshair */
  function marks(ctx, b, p) {
    if (p <= 0) return;
    const pen = { color: b.sheet.pencil, alpha: 0.75, width: 1.1, dash: [20, 6, 3, 6] }, cx = SX + SW / 2, cy = SY + SH / 2;
    BP.pen(ctx, [[BX - 40, cy], [BX + BW + 40, cy]], ez(F.seg(p, 0, 0.7)), pen);
    BP.pen(ctx, [[cx, BY - 24], [cx, BY + BH + 10]], ez(F.seg(p, 0.12, 0.8)), pen);
    BP.construction(ctx, 128, 150, 42, F.seg(p, 0.1, 1), { color: b.sheet.pencil });
    BP.crosshair(ctx, 1152, 150, 17, F.seg(p, 0.3, 1), { color: b.sheet.pencil });
  }

  /* the button: play, pause or fast-forward, as filled cream shapes (drawOn outlines them in ink) */
  function button(c, kind) {
    c.fillStyle = C.cream;
    if (kind === 'pause') {
      c.beginPath(); c.roundRect(IX - 9, CY - 11, 6.5, 22, 2); c.roundRect(IX + 2.5, CY - 11, 6.5, 22, 2); c.fill();
    } else if (kind === 'ff') {
      for (const dx of [-11, 1]) { c.beginPath(); c.moveTo(IX + dx, CY - 10); c.lineTo(IX + dx + 12, CY); c.lineTo(IX + dx, CY + 10); c.closePath(); c.fill(); }
    } else {
      c.beginPath(); c.moveTo(IX - 7, CY - 12); c.lineTo(IX + 11, CY); c.lineTo(IX - 7, CY + 12); c.closePath(); c.fill();
    }
  }
  /* the full-screen corners at the right of the control row */
  function corners(c) {
    c.fillStyle = C.cream;
    const s = 10, k = 3.6, x0 = FSX - 11, x1 = FSX + 11, y0 = CY - 9, y1 = CY + 9;
    for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + sx * s, y); c.lineTo(x + sx * s, y + sy * k); c.lineTo(x + sx * k, y + sy * k);
      c.lineTo(x + sx * k, y + sy * s); c.lineTo(x, y + sy * s); c.closePath(); c.fill();
    }
  }
  /* the player's body and controls, flat colours of my own (drawOn, skin: false): the bezel, the bar (the whole
     film: cream, played part coral), the playhead, the button and the full-screen corners */
  function playerArt(c, st) {
    c.fillStyle = BODY; c.beginPath(); c.roundRect(BX, BY, BW, BH, BR); c.rect(SX, SY, SW, SH); c.fill('evenodd');
    c.fillStyle = C.cream; c.beginPath(); c.roundRect(TX0, TY - 4, TX1 - TX0, 8, 4); c.fill();
    const hx = TX0 + (TX1 - TX0) * F.clamp(st.time / EF.clip.length);
    c.fillStyle = C.coral;
    if (hx - TX0 > 2) { c.beginPath(); c.roundRect(TX0, TY - 4, hx - TX0, 8, 4); c.fill(); }
    c.beginPath(); c.arc(hx, TY, 10, 0, Math.PI * 2); c.fill();
    button(c, st.button);
    corners(c);
  }

  /* the timecode, "m:ss / 10:40", in the kit font. The running time sits right-aligned in a box as wide as "10:40",
     with every digit in a cell as wide as the widest digit, so nothing shuffles while it counts */
  const fmt = (s) => { const v = Math.max(0, Math.floor(s + 1e-6)); return Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0'); };
  const cells = new Map();   // measured widths per size (fonts are loaded before the first frame): a cache, not state
  function cellW(ctx, size) {
    let w = cells.get(size);
    if (!w) { w = { d: Math.max(...'0123456789'.split('').map((ch) => BP.measure(ctx, ch, size, 700))), colon: BP.measure(ctx, ':', size, 700) }; cells.set(size, w); }
    return w;
  }
  function timecode(ctx, t, a) {
    if (a <= 0) return;
    const w = cellW(ctx, TC), box = 4 * w.d + w.colon, y = CY + TC * 0.36, o = { size: TC, weight: 700, color: C.cream, alpha: a };
    const s = fmt(t);
    let x = TCX + box;
    for (let i = s.length - 1; i >= 0; i--) {
      const ch = s[i];
      if (ch === ':') { x -= w.colon; BP.text(ctx, ch, x + w.colon / 2, y, Object.assign({}, o, { align: 'center' })); }
      else { x -= w.d; BP.text(ctx, ch, x + w.d / 2, y, Object.assign({}, o, { align: 'center' })); }
    }
    BP.text(ctx, '  /  ' + fmt(EF.clip.length), TCX + box, y, Object.assign({}, o, { alpha: a * 0.82 }));
  }

  /* the film in the screen: its frame recorded by drawOn (look B: ink outlines on flat colour), clipped to the screen */
  function screen(ctx, sc, prog) {
    ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, SW, SH); ctx.clip();
    BP.drawOn(ctx, (c) => {
      c.save(); c.translate(SX, SY); c.scale(K, K);
      if (sc.opening !== undefined) EF.clip.opening(c, sc.opening, { skin: false });
      else EF.clip.moments[sc.moment].draw(c, { skin: false });
      c.restore();
    }, prog, { dir: 'right', hatch: false, keep: 0.8, width: 1.6, maxWidth: 1.4, spread: 0.6 });
    ctx.restore();
  }

  EF.beats['result'] = {
    draw(ctx, b) {
      const lt = b.lt, st = state(lt);
      marks(ctx, b, b.local(S.marks[0], S.marks[1]));

      // the film: its first frame draws itself on, then it plays, races, and holds on its last moment
      const cl = b.local(S.clipLine[0], S.clipLine[1]), cf = b.local(S.clipFill[0], S.clipFill[1]);
      if (cl > 0) screen(ctx, st.screen, { line: cl, fill: cf });

      // the player around it
      const fl = b.local(S.frameLine[0], S.frameLine[1]), ff = b.local(S.frameFill[0], S.frameFill[1]);
      if (fl > 0) BP.drawOn(ctx, (c) => playerArt(c, st), { line: fl, fill: ff }, { skin: false, hatch: true, width: 2, keep: 0.9 });

      // the timecode
      timecode(ctx, st.time, ez(b.local(S.tcIn[0], S.tcIn[1])));

      // the dimension line: the bar is the whole film
      const dp = b.local(S.dim[0], S.dim[1]);
      if (dp > 0) BP.dim(ctx, [TX0, TY], [TX1, TY], { p: dp, offset: -(DIMY - TY), text: fmt(EF.clip.length), size: 36, weight: 700 });
    },
    cues(b, cue) {
      const [q0, q1] = OPEN();
      cue(b.start + S.play, 'clip-audio', 'qgravity ' + q0.toFixed(3) + ' ' + q1.toFixed(3));   // its own sound, from q0 to q1
      cue(b.start + S.race, 'whoosh');                                                         // the race
      cue(b.start + S.land, 'click');                                                          // 10:40 lands
    },
    /* review aid (not drawn): the beat's times and the race's moments */
    times: S,
  };
})();
