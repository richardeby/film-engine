/* scenes/axon.js: INSIDE THE AXON.
   The reference scene: the example the other scene files follow (read it with MUSIC-VIDEO.md). It shows the pattern:
     1. story times come from the sung words (b.cue), never from hand-typed seconds;
     2. everything on screen is a pure function of b.t (streams of particles are periodic in time, not simulated);
     3. the setting IS the scene: the tunnel carries the story, and steps back only where the chart must be read;
     4. it never stops moving: the tunnel flows toward us, the far glow flares on every hit, gates breathe on the beat;
     5. the skeleton already does the camera, the light pulse, the cut flashes and the words: don't repeat them.

   Verse 1, lines 13-16 (indices in the timeline):
     13 "sittin' at minus seventy, loaded, on hold,"            rest: the trace flat at -70, gates shut, ions waiting
     14 "push it up to minus fifty-five, that's the threshold,"  the trace climbs in beat steps and crosses -55 ON "threshold",
                                                                 then spikes; the sodium gates start to swing open
     15 "sodium gates swing open, voltage flips in a blink,"     orange-rimmed gates open in a wave from the far end, Na+
                                                                 (orange) floods in, the tunnel warms; "flips": the peak glows
     16 "potassium rushes out, it resets 'fore you think,"       teal-rimmed gates open, K+ (teal) pours out, the tunnel
                                                                 cools; "resets": back to rest
   Shots (plan.js): v 'threshold' = verse-1 bars 4-6 (49.87-53.35 s), the chart writing live, top left;
                    v 'ions'      = bars 6-8 (53.35-56.82 s), a new angle closer to the wall, the chart replaying the spike
                                    phase by phase, top right.
   On-screen text here: only "mV", "-70" and "-55" (all three are sung). The words themselves are the skeleton's. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, BP = window.BLUEPRINT;
  const W = 1280, H = 720, N = 16;
  const NA = AP.SODIUM, KC = AP.POTASSIUM;                 // orange Na+, teal K+ (also the colours of their words)
  const NA_RIM = '#ff9a4d', K_RIM = '#46e0d0';

  /* ---------------------------------------------------------------- story times (seconds, from the sung words)
     A constant of the film, computed once: caching a constant is fine; caching anything that changes per frame isn't. */
  let C = null;
  const onFrame = (s) => Math.round(s * 24) / 24;   // a word's time on the frame nearest it, so the event lands there
  const cues = (b) => C || (C = {
    rest: onFrame(b.cue(13, 'seventy')),        // "minus SEVENTY"
    push: onFrame(b.cue(14, 'push')),           // "PUSH it up"
    thr: onFrame(b.cue(14, 'threshold')),       // the trace crosses -55 exactly here
    na: onFrame(b.cue(15, 'sodium')),
    flip: onFrame(b.cue(15, 'flips')),
    k: onFrame(b.cue(16, 'potassium')),
    reset: onFrame(b.cue(16, 'resets')),
    beats: b.T.beats,
  });

  /* ---------------------------------------------------------------- the membrane voltage (mV) at time t
     rest -70 with a small wobble; from "push" it climbs to -55 in steps on the beats, reaching -55 exactly on
     "threshold"; then the spike: up to the peak in 0.1 s, down past -70 by 0.32 s, back to -70 by about 1.6 s. */
  function volts(t, c) {
    if (t < c.push) return -70 + 0.7 * Math.sin(t * 5.1) + 0.4 * Math.sin(t * 13.7);
    if (t < c.thr) {
      // steps: one at "push", one on each beat after it (at least 0.1 s before threshold); the last ends on threshold
      const knots = [c.push].concat(c.beats.filter((x) => x > c.push + 0.08 && x < c.thr - 0.1));
      const n = knots.length;
      let k = n - 1;
      while (k > 0 && t < knots[k]) k--;
      const lo = -70 + 15 * k / n, hi = -70 + 15 * (k + 1) / n;
      const rise = k === n - 1 ? c.thr - knots[k] : Math.min(0.14, knots[k + 1] - knots[k]);
      return lo + (hi - lo) * (k === n - 1 ? K.smooth((t - knots[k]) / rise) : K.ease.out((t - knots[k]) / rise));
    }
    const s = t - c.thr;
    if (s < 0.1) return -55 + 87 * K.ease.inOut(s / 0.1);                       // up to +32 (the flip)
    if (s < 0.32) return 32 - 112 * K.ease.inOut((s - 0.1) / 0.22);           // down to -80
    return -70 - 10 * Math.exp(-(s - 0.32) / 0.4);                             // the undershoot recovers to -70
  }

  /* ---------------------------------------------------------------- how open the gates are (0 shut .. 1 wide)
     d = the gate's depth (0 near us, 1 far). The opening travels down the tunnel toward us. */
  const naOpen = (t, c, d) => {
    const w0 = c.thr + (1 - d) * 0.45;
    const open = K.ease.out(K.seg(t, w0, w0 + 0.18));
    return open * (1 - K.smooth(K.seg(t, c.flip + 0.25, c.k + 0.1)));          // they shut again before potassium
  };
  const kOpen = (t, c, d) => {
    const w0 = c.k + (1 - d) * 0.35;
    return K.ease.out(K.seg(t, w0, w0 + 0.22)) * (1 - K.smooth(K.seg(t, c.reset + 0.25, c.reset + 0.95)));
  };
  /* the beat's own breath: a few gates crack open on each beat (more of the sodium ones while "push" climbs) */
  const beatOpen = (b, gid, isNa, c) => {
    const push = isNa && b.t >= c.push && b.t < c.thr;
    const share = push ? 0.45 : 0.22, amt = push ? 0.45 : 0.2;
    return K.hash(gid, b.beat.i * 7 + 3) < share ? amt * b.beat.kick : 0;
  };
  /* polarity of the inside: +1 while sodium has flipped it, negative while potassium resets it (tints the tunnel) */
  const polarity = (t, c) => K.smooth(K.seg(t, c.thr, c.thr + 0.3)) * (1 - K.smooth(K.seg(t, c.k, c.k + 0.6)))
    - 0.7 * K.smooth(K.seg(t, c.k + 0.2, c.k + 0.7)) * (1 - K.smooth(K.seg(t, c.reset, c.reset + 0.8)));

  /* ---------------------------------------------------------------- the tunnel
     Rings flow toward the camera forever (the push-in): ring i sits at depth frac((i - flow) / N). flow is the integral
     of the speed (steady, plus a burst after the threshold that dies away), so it is continuous in t. */
  const flow = (t, c) => 0.55 * t + (t > c.thr ? 2.4 * 0.7 * (1 - Math.exp(-(t - c.thr) / 0.7)) : 0);
  const ringAt = (d, view) => {
    const k = Math.pow(1 - d, 1.7), e = Math.pow(d, 0.75);
    return { d, k, cx: K.lerp(view.near.x, view.vp.x, e), cy: K.lerp(view.near.y, view.vp.y, e), rx: 46 + 1120 * k, ry: 34 + 780 * k };
  };
  /* two camera set-ups: 'threshold' looks down the tunnel (far end right), 'ions' is closer to the wall (far end left) */
  const viewFor = (b) => {
    const sway = { x: 18 * Math.sin(b.t * 0.5), y: 10 * Math.cos(b.t * 0.41) };
    return b.opts.v === 'ions'
      ? { vp: { x: 430 + sway.x, y: 330 + sway.y }, near: { x: 760, y: 400 }, chart: { x: 744, y: 48, w: 480, h: 272 }, replay: true }
      : { vp: { x: 905 + sway.x, y: 300 + sway.y }, near: { x: 600, y: 390 }, chart: { x: 56, y: 52, w: 460, h: 262 }, replay: false };
  };

  function drawTunnel(ctx, b, c, view) {
    const t = b.t, pol = polarity(t, c);
    // the far end's colour: pink at rest, warm while the inside is positive, violet-teal while potassium resets it
    let far = K.mixHex('#e1559b', '#ff9248', Math.max(0, pol));
    far = K.mixHex(far, '#6f6ee8', Math.max(0, -pol));
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#2a0b3d'], [0.5, '#3f1257'], [1, '#22082f']]);
    ctx.fillRect(0, 0, W, H);
    const f = flow(t, c);
    const rings = [];
    for (let i = 0; i < N; i++) rings.push({ id: i, d: K.fract((i - f) / N) });
    rings.sort((a, z) => a.d - z.d);                  // near (big) first: each farther ring is painted inside it
    for (const r of rings) {
      const R = ringAt(r.d, view);
      r.R = R;
      if (R.rx > 2600) continue;
      ctx.fillStyle = K.mix('#2c0c42', far, Math.pow(r.d, 1.25));
      ctx.beginPath(); ctx.ellipse(R.cx, R.cy, R.rx, R.ry, 0, 0, Math.PI * 2); ctx.fill();
      // the rib's lit upper edge, brighter on every hit
      ctx.strokeStyle = K.mix('#5a1e78', '#ffd0e4', Math.pow(r.d, 1.1));
      ctx.globalAlpha = 0.45 + 0.35 * b.hit;
      ctx.lineWidth = 2 + 9 * R.k;
      ctx.beginPath(); ctx.ellipse(R.cx, R.cy - 3 * R.k, R.rx * 0.985, R.ry * 0.985, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // the far glow: breathes with the energy, flares on every hit, blooms white when the spike fires
    const bloom = Math.exp(-Math.max(0, t - c.thr) / 0.45) * (t >= c.thr ? 1 : 0);
    const r0 = 190 * (1 + 0.35 * b.hit + 0.15 * b.energy) + 260 * bloom;
    ctx.fillStyle = K.rad(ctx, view.vp.x, view.vp.y, 0, r0, [[0, 'rgba(255,246,222,1)'], [0.28, K.rgba(K.mixHex('#ffa868', '#ffffff', bloom), 0.95)], [1, 'rgba(255,110,120,0)']]);
    ctx.fillRect(view.vp.x - r0, view.vp.y - r0, 2 * r0, 2 * r0);
    return rings;
  }

  /* ---------------------------------------------------------------- the gates (ion channels) on the rings */
  function gatesOf(rings, b, c, view) {
    const out = [];
    for (const r of rings) {
      if (r.d < 0.07 || r.d > 0.74) continue;
      const R = r.R;
      for (let j = 0; j < 9; j++) {
        const gid = r.id * 9 + j, a = -Math.PI + (j / 9) * Math.PI * 2 + r.id * 0.41;
        const x = R.cx + R.rx * Math.cos(a) * 0.93, y = R.cy + R.ry * Math.sin(a) * 0.93;
        if (x < -90 || x > W + 90 || y < -90 || y > H + 90) continue;
        const isNa = K.hash(gid, 5) < 0.55, s = 16 + 74 * R.k;
        const open = Math.min(1, (isNa ? naOpen(b.t, c, r.d) : kOpen(b.t, c, r.d)) + beatOpen(b, gid, isNa, c));
        out.push({ gid, a, x, y, s, k: R.k, d: r.d, isNa, open, R });
      }
    }
    return out.sort((p, q) => q.d - p.d);           // far first
  }
  function drawGate(ctx, g) {
    const { s, k } = g, gap = 0.19 * s * g.open;
    ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.a + Math.PI / 2);
    // the channel's lit core when it is open (orange for sodium, teal for potassium)
    if (g.open > 0.05) K.dot(ctx, -0.21 * s + 0.105 * s, 0, s * (0.35 + 0.5 * g.open), g.isNa ? NA : KC, 0.75 * g.open);
    const half = (sx) => {
      K.rr(ctx, sx + 2 * k, -s * 0.3 + 3 * k, s * 0.42, s * 0.6, s * 0.14); ctx.fillStyle = 'rgba(10,0,30,0.35)'; ctx.fill();   // shadow
      K.rr(ctx, sx, -s * 0.3, s * 0.42, s * 0.6, s * 0.14); ctx.fillStyle = '#2b1347'; ctx.fill();
      ctx.strokeStyle = g.isNa ? NA_RIM : K_RIM; ctx.lineWidth = 1 + 2.4 * k; ctx.stroke();
    };
    half(-s * 0.43 - gap); half(0.01 * s + gap);
    ctx.restore();
  }

  /* ---------------------------------------------------------------- the ions: periodic streams, one per gate
     Particle q of gate g is born every 1/rate s at its own phase; it shows if, at its birth, the gate was open enough
     (so a stream fades in and out with the gate, and nothing pops mid-flight). Na+ comes in from outside the wall and
     drifts down the tunnel; K+ leaves the inside through its gate. A thin leak runs even at rest. */
  function ions(gates, b, c, view) {
    const parts = [];
    for (const g of gates) {
      const Q = g.isNa ? 10 : 8, rate = g.isNa ? 0.85 : 0.7;
      for (let q = 0; q < Q; q++) {
        const id = g.gid * 16 + q, ph = b.t * rate + K.hash(id, 1), u = K.fract(ph), cyc = Math.floor(ph);
        const born = b.t - u / rate;
        const dens = 0.06 + (g.isNa ? 0.95 * naOpen(born, c, g.d) : 0.9 * kOpen(born, c, g.d)) + 0.25 * (g.open > 0.15 ? g.open : 0);
        if (K.hash(id, cyc + 11) > dens) continue;
        const jx = (K.hash(id, 3) - 0.5) * 70 * g.k, jy = (K.hash(id, 4) - 0.5) * 60 * g.k;
        const R = g.R, inward = ringAt(Math.min(0.97, g.d + (g.isNa ? 0.2 : 0.08)), view);
        let x, y, kk, alpha = 1;
        if (g.isNa) {
          // from just outside the gate, in through it, then toward the axis and down the tunnel
          const ox = g.x + (g.x - R.cx) * 0.12, oy = g.y + (g.y - R.cy) * 0.12;
          const mx = K.lerp(g.x, inward.cx, 0.35) + jx, my = K.lerp(g.y, inward.cy, 0.6) + jy;
          const ex = inward.cx + jx * 0.4, ey = inward.cy + jy * 0.4, e = Math.pow(u, 0.85);
          x = (1 - e) * (1 - e) * ox + 2 * (1 - e) * e * mx + e * e * ex;
          y = (1 - e) * (1 - e) * oy + 2 * (1 - e) * e * my + e * e * ey;
          kk = K.lerp(g.k, inward.k, e);
          alpha = K.seg(u, 0, 0.08) * (1 - K.seg(u, 0.7, 1));
        } else {
          // from the inside out through the gate, fading as it passes the wall
          const sx = K.lerp(R.cx, g.x, 0.25) + jx, sy = K.lerp(R.cy, g.y, 0.25) + jy;
          const ex = g.x + (g.x - R.cx) * 0.18, ey = g.y + (g.y - R.cy) * 0.18, e = K.ease.inOut(u);
          x = K.lerp(sx, ex, e); y = K.lerp(sy, ey, e); kk = g.k;
          alpha = K.seg(u, 0, 0.12) * (1 - K.seg(u, 0.78, 1));
        }
        const r = (4 + 15 * kk) * (0.7 + 0.5 * K.hash(id, 9));
        parts.push({ x, y, r, d: g.d, isNa: g.isNa, alpha });
      }
    }
    return parts.sort((p, q) => q.d - p.d);
  }
  function drawIons(ctx, parts) {
    for (const p of parts) {
      if (p.alpha <= 0.02) continue;
      ctx.globalAlpha = p.alpha;
      if (p.isNa) K.ball(ctx, p.x, p.y, p.r, NA, '#ffe0bf');
      else K.ball(ctx, p.x, p.y, p.r, KC, '#d4fffa');
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------- the chart: a glass panel floating in the tunnel
     'threshold': the pen writes live, left to right, over a window that starts just before "minus seventy".
     'ions': the same spike replayed wide, each phase lit as it is sung (sodium up, the flip, potassium down, reset). */
  function drawChart(ctx, b, c, view) {
    const P = view.chart, t = b.t;
    const bob = 4 * Math.sin(t * 1.3), px = P.x, py = P.y + bob, pw = P.w, ph = P.h;
    ctx.save();
    ctx.translate(px + pw / 2, py + ph / 2); ctx.rotate(0.006 * Math.sin(t * 0.9)); ctx.translate(-(px + pw / 2), -(py + ph / 2));
    // glass
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; K.rr(ctx, px, py, pw, ph, 20); ctx.fillStyle = 'rgba(24,6,44,0.86)'; ctx.fill(); ctx.restore();
    K.rr(ctx, px, py, pw, ph, 20); ctx.strokeStyle = K.rgba('#ffdcf0', 0.25 + 0.2 * b.hit); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = K.lin(ctx, 0, py, 0, py + 60, [[0, 'rgba(255,255,255,0.07)'], [1, 'rgba(255,255,255,0)']]); K.rr(ctx, px + 2, py + 2, pw - 4, 58, 18); ctx.fill();
    const gx = px + 78, gy = py + 30, gw = pw - 110, gh = ph - 66;
    const Y = (mv) => gy + (40 - mv) / 125 * gh;
    // axes: only the sung values and the unit
    const near = K.smooth(K.seg(volts(t, c), -66, -55)) * (t < c.thr + 0.2 ? 1 : 0);   // the threshold line wakes as the trace nears it
    const crossed = t >= c.thr ? Math.exp(-(t - c.thr) / 0.5) : 0;
    // big enough to read on a phone (the frame shrinks to 37%): the two sung values sit just outside their lines
    ctx.textAlign = 'right';
    ctx.font = BP.font(26, 700); ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fillText('-70', gx - 10, Y(-70) + 21);
    ctx.save(); ctx.font = BP.font(30, 900); ctx.fillStyle = K.mix('#ffd34d', '#ffffff', crossed);
    ctx.shadowColor = 'rgba(255,170,30,' + (0.4 + 0.6 * Math.max(near, crossed)) + ')'; ctx.shadowBlur = 16;
    ctx.fillText('-55', gx - 10, Y(-55) - 4); ctx.restore();
    ctx.textAlign = 'left'; ctx.font = BP.font(20, 700); ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillText('mV', px + 22, py + 36);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(gx, Y(-70)); ctx.lineTo(gx + gw, Y(-70)); ctx.stroke();
    ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30;
    ctx.strokeStyle = K.rgba('#ffd34d', 0.75 + 0.25 * Math.max(near, crossed)); ctx.lineWidth = 2.5 + 2 * Math.max(near, crossed);
    if (near > 0.05 || crossed > 0.05) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 14 * Math.max(near, crossed); }
    ctx.beginPath(); ctx.moveTo(gx, Y(-55)); ctx.lineTo(gx + gw, Y(-55)); ctx.stroke();
    ctx.restore();
    if (view.replay) {
      // zero line (unlabelled), lit while "voltage flips"
      const flipA = K.seg(t, c.flip - 0.1, c.flip + 0.15) * (1 - K.seg(t, c.k, c.k + 0.3));
      if (flipA > 0.02) { ctx.strokeStyle = K.rgba('#ffffff', 0.35 * flipA); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, Y(0)); ctx.lineTo(gx + gw, Y(0)); ctx.stroke(); }
    }
    // the trace
    const w0 = view.replay ? c.thr - 0.85 : c.rest - 0.35;
    const span = view.replay ? 2.6 : 3.9;
    const X = (s) => gx + (s - w0) / span * gw;
    const tEnd = view.replay ? w0 + span : Math.min(t, w0 + span);
    const pts = [];
    for (let s = w0; s <= tEnd + 1e-9; s += span / 260) pts.push([X(s), Y(volts(s, c))]);
    if (!view.replay) pts.push([X(tEnd), Y(volts(tEnd, c))]);
    if (pts.length > 1) {
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.shadowColor = '#ff6a3d'; ctx.shadowBlur = 16; ctx.lineWidth = 5;
      ctx.strokeStyle = K.lin(ctx, gx, 0, gx + gw, 0, [[0, '#ffb347'], [0.5, '#ff5d8f'], [1, '#ffb347']]);
      ctx.globalAlpha = view.replay ? 0.55 : 1;
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      ctx.restore();
    }
    if (view.replay) {
      // each phase of the spike lights in its ion's colour while it is sung
      const phases = [
        { a: c.thr, z: c.thr + 0.1, on: [c.na - 0.2, c.flip], col: NA },               // sodium in: the rise
        { a: c.thr + 0.06, z: c.thr + 0.16, on: [c.flip, c.k], col: '#fff3c4' },      // the flip: the peak
        { a: c.thr + 0.1, z: c.thr + 0.42, on: [c.k, c.reset], col: KC },              // potassium out: the fall
        { a: c.thr + 0.32, z: w0 + span, on: [c.reset, c.reset + 9], col: '#ffd0e4' }, // reset: back to rest
      ];
      for (const P2 of phases) {
        const lit = K.seg(t, P2.on[0], P2.on[0] + 0.15) * (1 - K.seg(t, P2.on[1], P2.on[1] + 0.2));
        if (lit < 0.02) continue;
        const seg = [];
        for (let s = P2.a; s <= P2.z + 1e-9; s += 0.004) seg.push([X(s), Y(volts(s, c))]);
        K.trace(ctx, seg, { col: P2.col, glow: P2.col, blur: 22, width: 8, alpha: lit, core: '#ffffff' });
        // a bead running along the lit phase, on the beat's clock
        const u = K.fract((t - P2.on[0]) / 0.9), sb = K.lerp(P2.a, P2.z, u);
        K.dot(ctx, X(sb), Y(volts(sb, c)), 16, P2.col, lit);
      }
    } else {
      // the pen: a bright bead at the newest point; a ring bursts where the trace crosses -55
      const ex = X(tEnd), ey = Y(volts(tEnd, c));
      K.dot(ctx, ex, ey, 18 + 8 * b.beat.kick, '#fff1b0', 0.95);
      if (t >= c.thr) {
        const cx = X(c.thr), cy = Y(-55), age = t - c.thr;
        ctx.save(); ctx.shadowColor = '#ffd34d'; ctx.shadowBlur = 24; ctx.fillStyle = '#fff1b0';
        ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        for (let k = 0; k < 2; k++) {
          const a2 = K.clamp(age / 0.55 - k * 0.3);
          if (a2 <= 0 || a2 >= 1) continue;
          ctx.strokeStyle = K.rgba('#ffd34d', 0.9 * (1 - a2)); ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, 10 + 46 * K.ease.out(a2), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255,211,77,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes.axon = {
    draw(ctx, b) {
      const c = cues(b), view = viewFor(b);
      const rings = drawTunnel(ctx, b, c, view);
      // plasma motes drifting down the tunnel (depth and life between the big moves)
      K.field(ctx, { seed: 31, n: 46, t: b.t, vx: view.replay ? 26 : -22, vy: -8, col: '#ffd0e4', alpha: 0.35, size: [0.8, 2.2], wobble: 14 });
      const gates = gatesOf(rings, b, c, view);
      for (const g of gates) drawGate(ctx, g);
      drawIons(ctx, ions(gates, b, c, view));
      // the spike's flash down the tunnel: a ring of light racing toward us from the far end
      const age = b.t - c.thr;
      if (age >= 0 && age < 0.9) {
        const R = ringAt(K.clamp(0.8 - age / 0.9 * 0.8), view);
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        ctx.strokeStyle = K.rgba('#fff1c4', 0.8 * (1 - age / 0.9)); ctx.lineWidth = 6 + 30 * R.k;
        ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 30;
        ctx.beginPath(); ctx.ellipse(R.cx, R.cy, R.rx * 0.97, R.ry * 0.97, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      K.vignette(ctx, 0.55);
      drawChart(ctx, b, c, view);
    },
  };
})();
