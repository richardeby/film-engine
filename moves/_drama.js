/* Shared helpers for the group-2 moves (people and drama).
   - MOVES.drama.thing({x, y, z, th, size, col}): a small object (a tied bundle) that can rest on the
     ground or a surface, or hang from an actor's hand. Moves schedule attach/release events at
     begin time; the object follows the hand with the offset it had when gripped, easing to a carry
     offset, so it never pops. Put thing.prop in the scene's props and thing.item('Name') in the
     items of every actor that may hold it. The scene must pass drawGround: MOVES.drama.trackFi.
   - MOVES.drama.relax(B, extra): a relaxed standing pose.
   - MOVES.drama.headTo(X, p): head turn/nod (in the actor's frame at begin) that looks at a point.
   - MOVES.drama.gestures(X, o): seeded talking-gesture keys (beats, accents, weight shifts).
   - MOVES.drama.seat(...): seat records for sit/standUp. */
(function () {
  'use strict';
  const M = MOVES, V = M.V, { clamp, lerp, smooth, css, Paint } = SE;
  const D = M.drama = {};
  D.trackFi = (ctx, cam, st, W, fi) => { W.curFi = fi; };
  D.relax = (B, x) => M.P.stand(B, Object.assign({ lFlex: 0.08, lAbd: 0.12, lElb: 0.3, rFlex: 0.08, rAbd: 0.12, rElb: 0.3 }, x || {}));
  /* where an actor's head would be (live) */
  D.head = (W, name) => () => { const S = M.sk(W, name); return S ? S.head : [0, 1.6, 0]; };
  /* head turn (+ right) and nod (+ down) to look from the actor (at begin) to a world point */
  D.headTo = (X, p) => {
    const hx = X.x0, hz = X.z0, hy = X.gy + 0.93 * X.H;
    const d = [p[0] - hx, p[1] - hy, p[2] - hz];
    const f = d[0] * X.fr.F[0] + d[2] * X.fr.F[2], r = d[0] * X.fr.R[0] + d[2] * X.fr.R[2];
    return { turn: clamp(Math.atan2(r, f), -1.3, 1.3), nod: clamp(-Math.atan2(d[1], Math.hypot(f, r)) * 0.8, -0.5, 0.6) };
  };
  D.targetOf = (X, at) => (typeof at === 'string' ? (() => { const S = M.sk(X.W, at); return S ? S.head.slice() : [0, 1.6, 0]; })() : at);

  /* ---------------- the object ---------------- */
  D.thing = function (o) {
    const size = o.size || [0.3, 0.17, 0.22];
    const T = { size, col: o.col || '#8c6a46', tie: o.tie || '#d8c49a', events: [], ei: 0, frames: [], W: null,
      owner: null, hand: 1, center: [o.x, o.y !== undefined ? o.y : size[1] / 2, o.z], th: o.th || 0, off0: null, ta: 0 };
    // carry offset in the holder's heading frame (forward, up, right): hanging just under the hand
    T.carryOff = o.carry || [0.03, -(0.075 + size[1] / 2), 0];
    T.attach = (t, name, hand) => { T.events.push({ t, owner: name, hand: hand === undefined ? 1 : hand }); T.events.sort((a, b) => a.t - b.t); };
    T.release = (t, pos, th) => { T.events.push({ t, owner: null, pos, th }); T.events.sort((a, b) => a.t - b.t); };
    /* wrist target that puts the bundle's centre at p (gripping its top) */
    T.gripFor = (p) => [p[0], p[1] + size[1] / 2 + 0.075, p[2]];
    const loc = (A, v) => { const fr = V.headingFrame(A.root.th); return [V.dot(v, fr.F), v[1], V.dot(v, fr.R)]; };
    const wld = (A, l) => { const fr = V.headingFrame(A.root.th); return V.add(V.add(V.mul(fr.F, l[0]), [0, l[1], 0]), V.mul(fr.R, l[2])); };
    T.prop = {
      kind: 'thing', layer: 'near', thing: T,
      get x() { const f = T.frames[T.W && T.W.curFi !== undefined ? T.W.curFi : 0]; return f ? f.c[0] : o.x; },
      get z() { const f = T.frames[T.W && T.W.curFi !== undefined ? T.W.curFi : 0]; return f ? f.c[2] : o.z; },
      step(t, W) {
        T.W = W;
        while (T.ei < T.events.length && T.events[T.ei].t <= t + 1e-9) {
          const ev = T.events[T.ei++];
          if (ev.owner) {
            const A = W.get(ev.owner);
            if (A && A.skel) { T.owner = ev.owner; T.hand = ev.hand; T.off0 = loc(A, V.sub(T.center, A.skel.arms[ev.hand].wr)); T.ta = t; }
          } else { T.owner = null; if (ev.pos) T.center = ev.pos.slice(); if (ev.th !== undefined) T.th = ev.th; }
        }
        if (T.owner) {
          const A = W.get(T.owner), S = A.skel;
          const u = smooth(0, 0.4, t - T.ta);
          const off = [0, 1, 2].map((i) => lerp(T.off0[i], T.carryOff[i], u));
          T.center = V.add(S.arms[T.hand].wr, wld(A, off));
          T.th = A.root.th;
        }
      },
      store(fi) { T.frames[fi] = { c: T.center.slice(), th: T.th, owner: T.owner }; },
      depth(cam) { const f = T.frames[T.W && T.W.curFi !== undefined ? T.W.curFi : 0] || { c: T.center }; return cam.toCam(f.c[0], 0, f.c[2])[2]; },
      draw(ctx, cam, st, mirror, fi) {
        const f = T.frames[fi]; if (!f || f.owner) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const cp = cam.p(f.c[0], f.c[1], f.c[2]);
        let lx = st.sunXY[0] - cp[0], ly = st.sunXY[1] - cp[1]; const l = Math.hypot(lx, ly) || 1;
        const k = cam.pk(f.c[0], f.c[1], f.c[2])[3], rw = clamp(0.016 * k, 0.8, 3);
        drawThing(ctx, cam, st, T, f, mirror, lx / l * rw, ly / l * rw, st.rimA * 0.85, css(st.pal.rim), (c, kk) => css(st.shade(c, kk)));
      },
      shadow(ctx, cam, sd, tanE, fi) {
        const f = T.frames[fi]; if (!f || f.owner) return;
        const q = cam.pk(f.c[0], 0, f.c[2]);
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(q[0], q[1], size[0] * 0.7 * q[3], Math.max(1, size[2] * 0.3 * q[3]), 0, 0, Math.PI * 2); ctx.fill();
      },
    };
    T.item = (name) => ({
      thing: T,   // [closeup-lab] the hand painter grips it while this actor holds it
      part(S, cam, st, fi, A, mirror) {
        const f = T.frames[fi]; if (!f || f.owner !== name) return null;
        const q = cam.pk(f.c[0], f.c[1], f.c[2], mirror);
        return { d: q[2] - 0.02, kind: 'thing', draw(ctx, P) { drawThing(ctx, cam, st, T, f, mirror, P.ox, P.oy, P.ra, P.rimC, P.col); } };
      },
    });
    return T;
  };
  function drawThing(ctx, cam, st, T, f, mirror, ox, oy, ra, rimC, col) {
    const s = T.size, fr = V.headingFrame(f.th), c = f.c;
    const pts = [];
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const e of [-1, 1]) {
      const p = V.add(V.add(V.add(c, V.mul(fr.F, a * s[0] / 2)), [0, b * s[1] / 2, 0]), V.mul(fr.R, e * s[2] / 2));
      pts.push(cam.p(p[0], p[1], p[2], mirror));
    }
    const hull = FIG.chaikin(FILM.hull(pts), 1);
    Paint.rim(ctx, FIG.pathOf([hull]), col(T.col, 0.9), rimC, ox, oy, ra * 0.9);
    // the string tie: a cross over the top and down the near side
    const P = (a, b, e) => { const p = V.add(V.add(V.add(c, V.mul(fr.F, a * s[0] / 2)), [0, b * s[1] / 2, 0]), V.mul(fr.R, e * s[2] / 2)); return cam.p(p[0], p[1], p[2], mirror); };
    ctx.save(); FIG.pathOf([hull])(ctx); ctx.clip();
    ctx.strokeStyle = col(T.tie, 0.9); ctx.lineWidth = Math.max(0.8, 0.012 * cam.pk(c[0], c[1], c[2])[3]);
    for (const seg of [[P(-1, 1, 0), P(1, 1, 0)], [P(0, 1, -1), P(0, 1, 1)], [P(0, 1, -1), P(0, -1, -1)], [P(-1, 1, -1), P(-1, -1, -1)]]) { ctx.beginPath(); ctx.moveTo(seg[0][0], seg[0][1]); ctx.lineTo(seg[1][0], seg[1][1]); ctx.stroke(); }
    ctx.restore();
  }

  /* ---------------- talking gestures ---------------- */
  /* Seeded beats of hand gestures for a talking (or arguing) figure. Returns keys.
     o = { dur, energy (0.5..1.6), seed, hands ('both'|'r'|'l'), base (pose to return to),
           head {turn, nod} (where to look), from (start time), lean (forward lean on emphasis) } */
  const GEST = {
    open: { F: 0.4, A: 0.3, E: 1.75, T: -0.12 },
    present: { F: 0.34, A: 0.45, E: 1.6, T: -0.3, both: true },
    chest: { F: 0.3, A: 0.05, E: 2.2, T: 0.2 },
    raise: { F: 0.55, A: 0.22, E: 2.2, T: 0.0 },
    chop: { F: 0.5, A: 0.15, E: 1.7, T: 0.05, accent: -0.42 },
    reach: { F: 0.8, A: 0.15, E: 1.1, T: -0.15 },
    shrug: { F: 0.25, A: 0.42, E: 1.7, T: -0.35, both: true, shrug: 0.03 },
    rest: { F: 0.1, A: 0.12, E: 0.45, T: 0.0, rest: true },
  };
  D.GEST = GEST;
  D.gestures = function (X, o) {
    const B = X.B, H = X.H, e = o.energy === undefined ? 1 : o.energy;
    const r = SE.rng(o.seed || 11);
    const head = o.head || { turn: 0, nod: 0.04 };
    const base = o.base || D.relax(B);
    const keys = [];
    const names = o.vocab || ['open', 'chop', 'present', 'open', 'chest', 'raise', 'rest', 'shrug', 'chop', 'raise', 'rest'];
    let t = (o.from || 0) + 0.18;
    const end = o.dur - 0.5;
    let side = o.hands === 'l' ? 'l' : 'r', n = 0, wt = r() < 0.5 ? 1 : -1;
    while (t < end) {
      const g = GEST[names[Math.floor(r() * names.length)]];
      if (o.hands !== 'r' && o.hands !== 'l' && r() < 0.35) side = side === 'r' ? 'l' : 'r';
      const arm = (s, gg, k) => ({ [s + 'Flex']: gg.F * k + 0.08 * (1 - k), [s + 'Abd']: gg.A, [s + 'Elb']: gg.E * k + 0.3 * (1 - k), [s + 'Tw']: gg.T * k, [s + 'IK']: 0 });
      const other = side === 'r' ? 'l' : 'r';
      const amp = clamp(0.75 + 0.3 * e + (r() - 0.5) * 0.2, 0.5, 1.25);
      const c = Object.assign({}, arm(side, g, amp), g.both ? arm(other, g, amp * 0.9) : arm(other, { F: 0.1 + 0.18 * e * r(), A: 0.12, E: 0.4 + 0.6 * e * r(), T: 0 }, 1));
      if (!g.rest) c.ph = base.ph - 0.006 * H * e;
      const lean = (o.lean === undefined ? 0.04 : o.lean) * e;
      Object.assign(c, { nod: head.nod + 0.03, turn: head.turn + (r() - 0.5) * 0.12, tilt: (r() - 0.5) * 0.12, twist: (side === 'r' ? 0.06 : -0.06) * e, pitch: base.pitch + lean * r(),
        shrugL: (g.shrug || 0) * H * e, shrugR: (g.shrug || 0) * H * e });
      if (n % 3 === 0) { wt = -wt; Object.assign(c, { ps: base.ps + 0.018 * wt, roll: 0.03 * wt }); }
      keys.push({ t, c, e: 'io' });
      // accent: a beat on the stressed word (forearm drops, head nods)
      const ta = t + 0.2 + 0.05 * r();
      const acc = g.rest ? { nod: head.nod + 0.04 } : { [side + 'Elb']: c[side + 'Elb'] + (g.accent || -0.2) * e, [side + 'Flex']: c[side + 'Flex'] - 0.1 * e, nod: head.nod + 0.12 * e, pitch: base.pitch + 0.05 * e, shrugL: 0, shrugR: 0, ph: base.ph };
      keys.push({ t: ta, c: acc, e: 'out' });
      t = ta + (0.32 + 0.38 * r()) / (0.7 + 0.3 * e);
      n++;
    }
    keys.push({ t: o.dur, c: Object.assign({}, base, { nod: head.nod, turn: head.turn }), e: 'io' });
    return keys;
  };

  /* Knees up when the legs lie near horizontal (sitting on the ground, getting up): engine-v2's
     knee hint leans down, which folds a horizontal leg into the ground. This adds an upward pull
     through the actor's own kneeHint hook (an actor option, not a core change), weighted by
     A.mx.kneeUpW, which moves set per tick. Any kneeHint the scene gave is kept. */
  D.kneeUp = function (A) {
    if (A._kneeUp) return;
    A._kneeUp = true;
    const prev = A.o.kneeHint;
    A.o.kneeHint = (t, A2) => {
      const w = (A2.mx && A2.mx.kneeUpW) || 0;
      const b = prev ? prev(t, A2) : null;
      if (w <= 0.001) return b;
      const up = [0, 0.8 * w, 0];
      return b ? [V.add(b[0], up), V.add(b[1], up)] : [up, up];
    };
  };
  /* face another actor or a point: heading from the actor's root */
  D.faceHeading = (A, p) => Math.atan2(p[2] - A.root.z, p[0] - A.root.x);
})();
