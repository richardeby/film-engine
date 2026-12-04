/* scenes/outro-charge.js: THE OUTRO, 237.47-256.40 (lines 83-86,
   spoken), the intro's bookend: the same street at night, the same person at the same kerb, the lamps still out.
     rest   237.47-244.41  "Restin' potential: that's the charge you're holdin'."  The person holds a stored charge: warm
                           gold light filling the body up to the waist, below a dashed gold threshold line. It glows
                           brighter on "charge". "Everybody's got that.": the same gold charge lights up in people in the
                           windows across the street, one after another.
     cross  244.41-251.38  wide: "...got that" lights the people on the pavement too. "Action potential:" the charge climbs
                           in steps on the beats; "that's when you cross the line": it crosses the threshold ON "cross",
                           fills the body and fires: a gold spike shoots up the frame from the head, the lamp above comes
                           on, and on "line" the person starts to walk.
     last   251.38-256.40  "That's the one that moves.": the camera walks with them; each lamp lights as they reach it, node
                           to node, like a signal running down an axon. The last spark ON the final zap (254.83), then the
                           street fades out; the spark goes out with the sound (255.72) and the frame is black to the end.
   The words are centred (the skeleton's), so the person keeps to the lower left. No text is drawn. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const GOLD = '#ffd34d', AMBER = '#ffb347';
  const snapT = (s) => Math.round(s * 24) / 24;
  const A = () => AP.pkgA;

  let C = null;
  const cues = (b) => C || (C = {
    charge: snapT(b.cue(83, 'charge')), holdin: snapT(b.cue(83, "holdin'")),
    every: snapT(b.cue(84, "everybody's")), got: snapT(b.cue(84, 'got')),
    action: snapT(b.cue(85, 'action')), cross: snapT(b.cue(85, 'cross')), line: snapT(b.cue(85, 'line')),
    one: snapT(b.cue(86, 'one')), moves: snapT(b.cue(86, 'moves')),
    spark: snapT(254.84),          // the last zap in the song (a click, then a low boom)
    silence: snapT(255.72),        // the sound stops here
    end: b.T.duration,
  });
  const PX = 150, PH = 270;                 // the person: the same place and size as in the intro
  const FEET = () => A().GY + 10;
  const THR_Y = 452, REST_Y = 492, TOP_Y = 376;     // world y: the threshold line, the resting level, full

  /* the outro's night: darker than the intro, cool blue with warm gold accents (the resting-charge palette) */
  const NIGHT2 = {
    sky: ['#03040c', '#0a0f2a', '#18205a'], haze: '#2a3a9a', star: '#ffe9b0',
    far: ['#0d1236', '#0a0e2c'], rimFar: '#3a4aa8', mid: ['#0b0e2e', '#080a24'], rimMid: '#4a5ab8', winOff: '#0f1236',
    win: '#ffb347', win2: '#ffd98a', pole: '#05061a', rimNear: '#5fa8ff', wire: '#03040e', spark: '#ffe9b0',
    lamp: '#ffb347', lampOff: '#1a1c40', walk: ['#1c2052', '#14173e'], kerb: '#0e1030', road: ['#07081c', '#040512'], coneA: 0.34,
    moon: '#e8e6ff', moonGlow: '#4a5aff', moonShade: '#9a9ad8',
  };

  /* the charge level (world y) of the person at time t */
  function level(t, c) {
    const rest = REST_Y + 5 * Math.sin(t * 2.2);
    if (t < c.action) return rest;
    // climbing in steps on the beats from "Action" to the line, reaching it ON "cross"
    if (t < c.cross) {
      const beats = AP.T.beats.filter((x) => x > c.action - 0.05 && x < c.cross - 0.1);
      const knots = [c.action].concat(beats.filter((x) => x > c.action + 0.1));
      const n = knots.length + 1;
      let k = 0; while (k + 1 < knots.length && t >= knots[k + 1]) k++;
      const lo = K.lerp(REST_Y, THR_Y, k / n), hi = K.lerp(REST_Y, THR_Y, (k + 1) / n);
      const last = k === knots.length - 1;
      const e = last ? K.smooth(K.seg(t, knots[k], c.cross)) : K.ease.out(K.seg(t, knots[k], knots[k] + 0.14));
      return K.lerp(lo, last ? THR_Y : hi, e);
    }
    // crossed: it floods to the top in a blink and holds full while they move
    return K.lerp(THR_Y, TOP_Y, K.ease.out(K.seg(t, c.cross, c.cross + 0.12)));
  }
  /* how far they have walked (world px): from "line", easing in */
  const V_WALK = 262, TAU_W = 0.35;
  const walked = (t, c) => { const s = t - c.line; return s <= 0 ? 0 : V_WALK * (s - TAU_W * (1 - Math.exp(-s / TAU_W))); };

  function person(ctx, b, c, o) {
    const t = b.t, d = walked(t, c), amt = K.smooth(K.seg(t, c.line, c.line + 0.45));
    let pose = A().stand(t, 1.1);
    if (amt > 0) pose = A().lerpPose(pose, A().walk(d / 300 + 0.05, 1), amt);
    // the moment of the fire: the head lifts
    const lift = t >= c.cross ? Math.exp(-(t - c.cross) / 0.6) : 0;
    pose.tilt -= 0.16 * lift + 0.05 * K.seg(t, c.every, c.every + 1);
    const lv = level(t, c), fired = t >= c.cross ? 1 : 0;
    const glowAmt = 0.35 + 0.25 * b.hit + 0.35 * K.bump(t, c.charge + 0.2, 0.6) + 0.5 * fired;
    return A().figure(ctx, {
      x: PX + d, y: FEET(), h: PH, face: 1, pose,
      col: { coat: '#3a3f8a', coat2: '#2a2e6e', legs: '#20244e', legs2: '#181b40', skin: '#b08070', shoe: '#0a0b1e' },
      rim: { col: K.mixHex('#5fa8ff', AMBER, fired), dx: -3, dy: -1 },
      fill: { y: lv, col: K.mixHex(AMBER, GOLD, fired), a: 0.82, top: '#fff1c4' },
      head: {
        edgeLit: fired,
        inner: (c2, x, y, r) => {
          c2.fillStyle = K.rgba('#1a1840', 0.6); c2.fillRect(x - r, y - r, 2 * r, 2 * r);
          A().brain(c2, x, y, r * 0.82, K.mixHex('#4a3a7a', '#ffb347', 0.35 + 0.5 * fired), 0.8);
          K.dot(c2, x, y, r * (0.9 + 0.6 * glowAmt), GOLD, Math.min(1, 0.3 + 0.6 * glowAmt));
        },
      },
    });
  }

  /* the others on the pavement: their own resting charge, lit from "got that".
     In the walk nobody is crossed:
     the two seen in the wide shot step aside as the walker comes near, back against the wall into the shadow (a clearly
     different depth: smaller, higher, darker, turned to watch), and the third stands further down the street than the
     walker ever gets before the fade. */
  const OTHERS = [{ x: 820, h: 212, f: -1, s: 2.1, aside: true }, { x: 1060, h: 224, f: 1, s: 3.3, aside: true }, { x: 1700, h: 206, f: -1, s: 4.7 }];
  const SHADE = '#070a22';
  function others(ctx, b, c) {
    const t = b.t, wx = PX + walked(t, c);
    OTHERS.forEach((p, i) => {
      const on = K.smooth(K.seg(t, c.got + 0.12 * i, c.got + 0.12 * i + 0.4));
      // stepping aside: driven by how near the walker is (world px), so it is a pure function of t. They are settled in
      // the shadow by the wall about 0.7 s before the walker reaches them
      const u = p.aside ? K.smooth(K.seg(wx, p.x - 440, p.x - 260)) : 0;
      const step = K.bump(u, 0.5, 0.5);                     // the legs move while they step back
      const face = u > 0.5 ? -1 : p.f;                      // they turn to watch the walker come
      const h = p.h * (1 - 0.16 * u), feet = FEET() - 9 - 18 * u, x = p.x + 12 * u;
      const dk = 0.9 * u;
      const sh = (col) => K.mixHex(col, SHADE, dk);
      let pose = A().stand(t, p.s);
      if (step > 0.01) pose = A().lerpPose(pose, A().walk(0.25 + 0.5 * u, 0.6), step);
      A().figure(ctx, {
        x, y: feet, h, face, pose,
        col: { coat: sh(['#2d3270', '#3a2a6e', '#24406e'][i]), coat2: sh('#1f2458'), legs: sh('#191c44'), legs2: sh('#131636'), skin: sh('#9a7468'), shoe: sh('#08091a') },
        rim: { col: K.mixHex('#4a7ad8', SHADE, u), dx: 3 * face, dy: -1 },
        fill: { y: feet - h * (0.45 + 0.04 * Math.sin(t * 1.9 + i)), col: K.mixHex(AMBER, SHADE, 0.6 * u), a: 0.8 * on * (1 - 0.7 * u), top: K.mixHex('#ffe9b0', SHADE, 0.6 * u) },
        head: {
          alpha: 1 - 0.75 * u,                               // the glass dome goes into the shadow too
          inner: (c2, x2, y2, r) => { A().brain(c2, x2, y2, r * 0.82, '#3a3470', 0.8); K.dot(c2, x2, y2, r * 1.1, GOLD, (0.15 + 0.6 * on) * (1 - 0.45 * u)); },
        },
      });
      // the charge they hold stays as a soft ember in the dark
      if (u > 0.01 && on > 0.01) K.dot(ctx, x, feet - h * 0.3, h * 0.28, AMBER, 0.22 * on * u);
    });
  }

  /* the people in the windows: "Everybody's got that" lights a gold charge in each, one after another */
  const inWindow = (b, c) => (ctx, id, xx, yy) => {
    if (K.hash(id, 1301) > 0.16) return;
    const on = K.smooth(K.seg(b.t, c.every + 0.85 * K.hash(id, 1302), c.every + 0.85 * K.hash(id, 1302) + 0.25));
    ctx.fillStyle = K.rgba('#3a2a4a', 0.5 + 0.5 * on); ctx.fillRect(xx, yy, 12, 16);
    ctx.fillStyle = '#0b0a1c'; ctx.beginPath(); ctx.arc(xx + 6, yy + 7, 3.4, 0, TAU); ctx.fill(); K.rr(ctx, xx + 1.5, yy + 10, 9, 7, 3); ctx.fill();
    if (on > 0.01) { K.dot(ctx, xx + 6, yy + 8, 15, AMBER, 0.75 * on); K.dot(ctx, xx + 6, yy + 7, 3.5, '#fff1c4', on); }
  };

  /* the street for the outro: lamps out, except the one above the person after the fire, and (last) each one reached */
  function street(ctx, b, c, cam, extraOver) {
    const t = b.t, d = walked(t, c);
    let hd = null;
    A().street(ctx, b, {
      cx: cam.cx, cy: cam.cy, z: cam.z, look: NIGHT2, staticAmt: 0.12, hazeA: 0.8, starA: 1.2, blinkA: 0.7,
      lampOn: (i, lx) => {
        if (i === 1) return K.smooth(K.seg(t, c.cross + 0.04, c.cross + 0.12)) * (0.85 + 0.15 * Math.sin(t * 40) * Math.exp(-(t - c.cross) / 0.3));
        if (i < 1) return 0;
        // reached: the walker passes under the lamp's head
        const reach = PX + d - (lx + 66 - 20);
        return reach > 0 ? K.smooth(K.clamp(reach / 26)) : 0;
      },
      winOn: (id) => (K.hash(id, 1311) < 0.2 ? 0.5 + 0.2 * Math.sin(t * 0.6 + id) : 0),
      inWindow: inWindow(b, c),
      actors: (ctx2) => { others(ctx2, b, c); hd = person(ctx2, b, c); },
      over: (ctx2) => {
        // the threshold: a dashed gold line across the street at the person's chest
        const near = K.clamp((REST_Y - level(t, c)) / (REST_Y - THR_Y));
        const fade = t < c.cross ? 1 : Math.exp(-(t - c.cross) / 1.2);
        ctx2.save(); ctx2.setLineDash([16, 12]); ctx2.lineDashOffset = -t * 30;
        ctx2.strokeStyle = K.rgba(GOLD, (0.4 + 0.5 * near) * fade); ctx2.lineWidth = 3 + 2.5 * near;
        ctx2.beginPath(); ctx2.moveTo(-600, THR_Y); ctx2.lineTo(2600, THR_Y); ctx2.stroke(); ctx2.restore();
        if (hd) {
          // the stored charge glows out of the body
          K.glow(ctx2, hd.hx - 8, (hd.hy + FEET()) / 2, PH * 0.55, AMBER, 0.12 + 0.12 * b.hit + 0.25 * K.bump(t, c.charge + 0.2, 0.6) + (t >= c.cross ? 0.3 : 0));
        }
        if (extraOver) extraOver(ctx2, hd);
      },
    });
    return hd;
  }

  /* the spike out of the head when the charge crosses the line: a beam up the frame, a ring, sparks */
  function fireUp(ctx, hd, age) {
    if (!hd || age < 0 || age > 1.4) return;
    const f = Math.exp(-age / 0.16);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const bw = 18 + 46 * f;
    ctx.fillStyle = K.lin(ctx, hd.hx - bw, 0, hd.hx + bw, 0, [[0, K.rgba(GOLD, 0)], [0.5, K.rgba(GOLD, 0.85 * f)], [1, K.rgba(GOLD, 0)]]);
    ctx.fillRect(hd.hx - bw, -400, 2 * bw, hd.hy + 400);
    ctx.fillStyle = K.lin(ctx, hd.hx - 6, 0, hd.hx + 6, 0, [[0, 'rgba(255,255,255,0)'], [0.5, K.rgba('#ffffff', f)], [1, 'rgba(255,255,255,0)']]);
    ctx.fillRect(hd.hx - 6, -400, 12, hd.hy + 400);
    ctx.restore();
    A().fireAt(ctx, hd.hx, hd.hy, hd.hr * 1.4, GOLD, age, 1);
    for (let q = 0; q < 16; q++) {
      const an = -Math.PI / 2 + (K.hash(q, 1401) - 0.5) * 2.2, sp = 160 + 420 * K.hash(q, 1402);
      const x = hd.hx + Math.cos(an) * sp * age, y = hd.hy + Math.sin(an) * sp * age + 260 * age * age;
      K.dot(ctx, x, y, 5 + 4 * K.hash(q, 1403), q % 3 ? GOLD : '#ffffff', 1 - age / 1.4);
    }
  }

  /* resting charges everywhere: warm motes drifting up slowly through the night (calm, not busy) */
  const motes = (ctx, b) => {
    K.field(ctx, { seed: 1501, n: 34, t: b.t, vx: 6, vy: -10, col: AMBER, alpha: 0.55 + 0.25 * b.hit, size: [1.2, 3.2], wobble: 18 });
    K.field(ctx, { seed: 1503, n: 16, t: b.t, vx: -4, vy: -6, col: '#ffe9b0', alpha: 0.4, size: [0.8, 2], wobble: 10 });
  };
  function rest(ctx, b, c) {
    const z = 1.22 + 0.06 * b.p;
    const hx = PX + 8, hy = FEET() - PH * 0.935;
    const cam = { z, cx: hx - (290 - 640) / z, cy: hy - (468 - 360) / z };
    street(ctx, b, c, cam);
    motes(ctx, b);
    K.vignette(ctx, 0.5);
  }
  function cross(ctx, b, c) {
    const cam = { z: 1.0 + 0.03 * b.p, cx: 596 + 20 * b.p, cy: 360 };
    street(ctx, b, c, cam, (ctx2, hd) => fireUp(ctx2, hd, b.t - c.cross));
    motes(ctx, b);
    K.vignette(ctx, 0.45);
  }
  function last(ctx, b, c) {
    const t = b.t;
    if (t >= c.silence + 1 / 24) { ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H); return; }
    const z = 1.1, wx = PX + walked(t, c);
    const cam = { z, cx: wx + (640 - 330) / z + 8, cy: 360 };
    let headAt = null;
    street(ctx, b, c, cam, (ctx2, hd) => { headAt = hd; });
    motes(ctx, b);
    K.vignette(ctx, 0.45);
    // the end: the street fades out after the last spark; the spark stays alone until the sound stops
    const out = K.smooth(K.seg(t, c.spark + 0.05, c.silence - 0.12));
    if (out > 0) { ctx.fillStyle = K.rgba('#000000', Math.min(1, out * 1.05)); ctx.fillRect(0, 0, W, H); }
    if (headAt && t >= c.spark) {
      // the head in screen space (the near layer's transform)
      const sx = 640 + (headAt.hx - cam.cx) * z, sy = 360 + (headAt.hy - cam.cy) * z;
      const age = t - c.spark, f = Math.exp(-age / 0.18), live = 1 - K.smooth(K.seg(t, c.silence - 0.08, c.silence + 0.02));
      const rise = 26 * age;
      K.glow(ctx, sx, sy - rise, 150 + 120 * f, AMBER, (0.55 + 0.4 * f) * live);
      K.glow(ctx, sx, sy - rise, 60, GOLD, 0.9 * live);
      // four rays, turning slowly
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(sx, sy - rise); ctx.rotate(0.3 * age);
      for (let r = 0; r < 4; r++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = K.lin(ctx, 0, 0, 0, -(70 + 90 * f), [[0, K.rgba('#fff4c8', 0.9 * live)], [1, K.rgba(GOLD, 0)]]);
        ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.lineTo(0, -(70 + 90 * f)); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      K.dot(ctx, sx, sy - rise, 10, '#ffffff', live);
      if (age < 0.5) A().fireAt(ctx, sx, sy - rise, 30, GOLD, age, 1);
    }
  }

  AP.scenes['outro-charge'] = {
    draw(ctx, b) {
      const c = cues(b), v = b.opts.v;
      if (v === 'cross') cross(ctx, b, c);
      else if (v === 'last') last(ctx, b, c);
      else rest(ctx, b, c);
    },
  };
})();
