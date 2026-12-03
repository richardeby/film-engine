/* ============================================================================
   ANIMAL: dog  -  a working dog, shepherd build (about 0.62 m at the withers).
   Gaits: walk (4-beat lateral), trot (diagonal pairs), gallop (4-beat, two
   suspensions: gathered and stretched); sit, down, stand; jumps over low
   obstacles on a move path; heel at a person's side; tail, ears, head, panting.
   A second type, breed: 'retriever' (drop ears, level topline, otter tail; coats yellow, chocolate, black).
   Cast entry:
     { animal: 'dog', name, x, z, th, breed: 'shepherd'|'retriever', coat: 'shepherd'|'sable'|'black'|'cream'|'red',
       look: { coat, saddle, mask, legs, tail, nose, tongue, eye }, size: 1, pose: 'stand'|'sit'|'down',
       perf: [ {type:'move', path, speed, jumps:[{x,z,h,len}]}, {type:'heel', handler, side}, {type:'sit'}, ... ] }
   Painted as gouache masses: one body mass (torso, neck and upper legs), lower
   legs and paws, head (skull, muzzle, jaw, ears), tail; rim-lit like the people.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth } = SE;
  const TAU = Math.PI * 2;
  const SPECIES = {};

  const COATS = {
    shepherd: { coat: '#b47c44', saddle: '#221a18', mask: '#221a18', legs: '#b8844c', tail: '#2a201c', ears: '#2a201c' },
    sable: { coat: '#8a6a44', saddle: '#3a2c22', mask: '#2a2019', legs: '#9a7548', tail: '#3a2c22', ears: '#3a2c22' },
    black: { coat: '#2a2626', saddle: null, mask: '#1c1a1a', legs: '#2a2626', tail: '#2a2626', ears: '#232020' },
    cream: { coat: '#d8ccb4', saddle: null, mask: '#c8b89c', legs: '#d8ccb4', tail: '#d8ccb4', ears: '#cfc0a4' },
    red: { coat: '#9a4e2a', saddle: '#6a3420', mask: '#3a2018', legs: '#a85a32', tail: '#7a3e22', ears: '#6a3420' },
  };
  const RCOATS = {   // the second dog type: a retriever (drop ears, level topline, otter tail)
    yellow: { coat: '#d2a466', saddle: null, mask: '#c4945a', legs: '#d2a466', tail: '#d2a466', ears: '#c08e52', nose: '#2a1e1a' },
    chocolate: { coat: '#5c3a28', saddle: null, mask: '#4e3022', legs: '#5c3a28', tail: '#5c3a28', ears: '#4e3022', nose: '#3a2420' },
    black: { coat: '#242020', saddle: null, mask: '#1e1a1a', legs: '#242020', tail: '#242020', ears: '#1e1a1a' },
  };

  function build(Q) {
    const FIG = SE.FIG, V = FIG.V;
    const { add, sub, mul, madd, norm, vlerp, dot } = V;
    return {
      label: 'Working dog',
      rig: {
        size: 0.62, Lb: 0.5, hipH: 0.47, shH: 0.42, hipHalf: 0.062, shHalf: 0.058,
        trackH: 0.075, trackF: 0.072, trackRun: 0.42, footH0: -0.01, footF0: 0.01,
        sitTuck: 0.17, downReach: 0.17, toeOut: 0.06,
        swingF: 0.4, swingH: 0.1, archH: 0.05,
        neckF: 0.06, neckU: 0.12, neckL: 0.22, skullF: 0.05, skullU: 0.015,
        tailF: 0.11, tailU: 0.04, tailL: 0.42, tailN: 7, tailCurl: 0.045,
        earU: 0.042, earR: 0.033, earB: 0.018, earL: 0.105, earW: 0.066,
        settle: 0.06, jumpReach: 0.16,
        shadowW: 0.25, legShadowW: 0.06, neckShadowW: 0.13, tailShadowW: 0.06, pawContact: 0.05,
        hind: { up: 0.2, mid: 0.22, low: 0.14, footH: 0.03, footBack: 0.012, toe: 0.056, a0: -0.12, kB: 1.5, kF: 0.35, aSit: -1.45, aDown: 0, aLand: -0.2, psiK: 0.6 },
        fore: { up: 0.17, mid: 0.2, low: 0.07, footH: 0.03, footBack: 0.0, toe: 0.056, a0: -0.25, kB: 1.4, kF: 0.25, aSit: 0, aDown: -1.45, aLand: -0.35, psiK: 0.5 },
      },
      look: COATS.shepherd,
      coats: COATS,
      gait: {
        names: ['walk', 'trot', 'gallop'],
        v1: 1.75, w1: 0.25, v2: 4.4, w2: 0.45,
        // stride frequency (Hz) for a speed (m/s) and gait coordinate (0 walk, 1 trot, 2 gallop)
        freq: (v, g) => (g < 1 ? lerp(1.25 * Math.sqrt(Math.max(v, 0.05) / 1.3), 2.0 + 0.1 * (v - 2), Math.max(0, g)) : lerp(2.0 + 0.1 * (v - 2), 2.45 + 0.05 * (v - 6), Math.min(g - 1, 1))),
        sweep: [0.29, 0.31, 0.4], lift: [0.055, 0.075, 0.12], kickH: 0.05, kickF: 0.06,
        foldH: [0.75, 1.15, 1.45], foldF: [1.3, 2.0, 2.3],
        minSwing: 0.16, maxSwing: 0.5, minStance: 0.07, settleT: 0.26, settleLift: 0.045,
      },
      poses: {
        stand: { neck: 0.85, head: 0.35, tail: -1.25, ear: 0, mouth: 0, wag: 0 },
        sit: { hipH: 0.12, shH: 0.44, sit: 1, neck: 1.0, head: 0.25, tail: -1.3 },
        down: { hipH: 0.11, shH: 0.17, sit: 1, down: 1, neck: 0.78, head: 0.25, tail: -1.5 },
        alert: { neck: 1.15, head: 0.15, tail: -0.45, ear: -0.1, shH: 0.43 },
      },
      timing: {
        sit: { hipH: [0.1, 0.8, 'io'], sit: [0.0, 0.55], shH: [0.15, 0.75], neck: [0.25, 0.9], head: [0.25, 0.9], tail: [0.35, 1.0], '*': [0, 0.7] },
        down: { down: [0.0, 0.65], shH: [0.05, 0.9, 'io'], hipH: [0.0, 0.6], sit: [0.0, 0.5], neck: [0.3, 1.0], head: [0.3, 1.0], '*': [0, 0.8] },
        downFromStand: { hipH: [0.0, 0.6], sit: [0.0, 0.5], down: [0.3, 0.95], shH: [0.35, 1.1], '*': [0, 1.0] },
        stand: { hipH: [0.0, 0.42], sit: [0.05, 0.4], down: [0.0, 0.35], shH: [0.0, 0.38], '*': [0, 0.42] },
        standDur: 0.45,
      },
      pantHz: 3.2, breathT: 3.0,
      head: { skull: [0.072, 0.06, 0.056], stopF: 0.065, stopU: -0.014, stopW: 0.04, stopH: 0.042, tipF: 0.178, tipU: -0.03, tipW: 0.021, tipH: 0.023, jaw: 0.13 },
      /* torso slices along the spine (u: 0 hip joint .. 1 shoulder joint), half widths a (side) b (up) */
      slices: [
        { u: -0.22, up: -0.005, a: 0.07, b: 0.082 },
        { u: -0.02, up: 0.012, a: 0.09, b: 0.1 },
        { u: 0.3, up: 0.04, a: 0.08, b: 0.074 },
        { u: 0.62, up: 0.005, a: 0.108, b: 0.138 },
        { u: 0.9, up: 0.022, a: 0.1, b: 0.148 },
        { u: 1.12, up: 0.06, a: 0.082, b: 0.118 },
      ],
      neckSlices: [{ u: 0, up: 0.0, a: 0.075, b: 0.11 }, { u: 0.5, up: 0.006, a: 0.062, b: 0.08 }, { u: 1.0, up: 0.0, a: 0.054, b: 0.066 }],
      moving(A, v, gw, o) {
        const c = Q.poseC(A, 'stand');
        c.neck = gw.wW * 0.75 + gw.wT * 0.48 + gw.wF * 0.3;
        c.head = gw.wW * 0.42 + gw.wT * 0.52 + gw.wF * 0.3;
        c.tail = gw.wW * -1.05 + gw.wT * -0.72 + gw.wF * -0.35;
        c.ear = gw.wT * 0.2 + gw.wF * 0.8;
        c.mouth = gw.wF * 0.55 + gw.wT * 0.12;
        c.hipH -= (gw.wF * 0.03 + gw.wT * 0.008) * A.k; c.shH -= (gw.wF * 0.04 + gw.wT * 0.01) * A.k;
        c.wag = gw.wW * 0.1; c.wagHz = 1.8;
        if (o && o.chan) for (const k in o.chan) c[k] = (k === 'hipH' || k === 'shH' || k === 'pf') ? o.chan[k] * A.k : o.chan[k];
        return c;
      },
      gaitMod(A, c, i) {
        const k = A.k, a = i.amp, { wW, wT, wF, uH, uF, gp } = i;
        if (wW > 0) {
          c.hipH += wW * a * 0.008 * k * Math.cos(TAU * 2 * (uH - 0.3));
          c.shH += wW * a * 0.008 * k * Math.cos(TAU * 2 * (uF - 0.3));
          c.head += wW * a * 0.04 * Math.cos(TAU * 2 * (uF - 0.05));
          c.bend += wW * a * 0.06 * Math.sin(TAU * uH);
          c.tailYaw += wW * a * 0.14 * Math.sin(TAU * uH + 1.0);
        }
        if (wT > 0) {
          const b = -Math.cos(TAU * 2 * (uH - 0.2));
          c.hipH += wT * a * 0.016 * k * b; c.shH += wT * a * 0.016 * k * b;
          c.tailYaw += wT * a * 0.1 * Math.sin(TAU * uH);
          c.head -= wT * a * 0.03 * b;
        }
        if (wF > 0) {
          c.arch += wF * a * 0.9 * Math.cos(TAU * (gp - 0.88));
          c.shH += wF * a * 0.035 * k * Math.cos(TAU * (gp - 0.15));
          c.hipH += wF * a * 0.035 * k * Math.cos(TAU * (gp - 0.6));
          c.neck -= wF * a * 0.14 * Math.cos(TAU * (gp - 0.15));
          c.head += wF * a * 0.12 * Math.cos(TAU * (gp - 0.15));
          c.tail += wF * a * 0.25 * Math.cos(TAU * (gp - 0.6));
        }
      },
      /* where a paw is during a jump's flight, relative to the body */
      jumpPose(A, ft, u) {
        const C = A.cur, k = A.k;
        const gird = ft.hind ? C.hip : C.sh;
        const side = ft.side * (ft.hind ? A.R.trackH : A.R.trackF);
        let f, dn;
        if (ft.hind) { f = lerp(-0.34, 0.02, smooth(0.15, 0.85, u)); dn = lerp(0.3, 0.36, u); }
        else { f = lerp(0.06, 0.3, smooth(0.35, 0.95, u)); dn = lerp(0.2, 0.36, smooth(0.4, 1.0, u)); }
        return add(add(madd(gird, C.Fb, f * k), mul(C.Rb, side)), [0, -dn * k, 0]);
      },

      /* ---------------- painting ---------------- */
      paint(K, S, look, A) {
        const parts = [], k = A.k, R = A.R;
        const { Fb, Rb, Ub } = S;
        /* one body mass: torso, neck and upper legs (thighs, upper arms) */
        const body = K.body(S.slices, 0.75, 0.6);
        const neck = K.body(S.neckSl, 0.7, 0.7);
        const upper = S.legs.map((Lg) => {
          const w = Lg.hind ? [0.078, 0.064, 0.046] : [0.06, 0.05, 0.036];
          return K.tube([Lg.joint, vlerp(Lg.joint, Lg.knee, 0.5), Lg.knee], w.map((x) => x * k), 1, 1);
        });
        const polys = body.polys.concat(neck.polys, upper);
        const dBody = K.depth(S.mid);
        parts.push({ d: dBody, draw(ctx) {
          K.fill(ctx, polys, look.coat);
          ctx.save(); K.path(polys)(ctx); ctx.clip();
          if (look.saddle) {
            // the dark saddle and cape: the upper half of the torso and neck slices
            const sl = S.slices.slice(1).map((s) => ({ c: add(s.c, mul(s.B, 0.42)), A: mul(s.A, 1.08), B: mul(s.B, 0.62) }));
            const ns = S.neckSl.map((s) => ({ c: add(s.c, mul(s.B, 0.55)), A: mul(s.A, 1.08), B: mul(s.B, 0.5) }));
            const sb = K.body(sl, 0.9, 0.5), nb2 = K.body(ns, 0.6, 0.6);
            SE.Paint.rim(ctx, K.path(sb.polys.concat(nb2.polys)), K.col(look.saddle), K.rimC, K.ox, K.oy, K.ra);
          }
          // sky light on the top line, darker belly
          const ys = polys[0].map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
          const gr = ctx.createLinearGradient(0, y0, 0, y1);
          gr.addColorStop(0, SE.css(K.L.upper, 0.16)); gr.addColorStop(0.45, SE.css(K.L.upper, 0)); gr.addColorStop(0.8, SE.css([0, 0, 0], 0)); gr.addColorStop(1, SE.css([0, 0, 0], 0.12));
          ctx.fillStyle = gr; ctx.fillRect(-10, y0 - 2, 4000, y1 - y0 + 4);
          ctx.restore();
        } });
        /* lower legs and paws */
        for (const Lg of S.legs) {
          const w = Lg.hind ? [0.048, 0.026, 0.02] : [0.035, 0.024, 0.021];
          const leg = K.tube([Lg.knee, Lg.J, Lg.T], w.map((x) => x * k), 1, 0.8);
          const paw = K.tube([madd(Lg.T, Lg.pd, -0.012 * k), madd(Lg.T, Lg.pd, 0.03 * k), Lg.toe], [0.021 * k, 0.022 * k, 0.014 * k], 1, 1);
          const d = (K.depth(Lg.knee) + K.depth(Lg.J) + K.depth(Lg.T)) / 3;
          parts.push({ d, draw(ctx) { K.fill(ctx, [leg, paw], look.legs || look.coat, 0.7); } });
        }
        /* tail */
        const tw = S.tail.map((p, j) => (0.034 + 0.012 * Math.sin(Math.PI * j / (S.tail.length - 1)) - 0.024 * j / (S.tail.length - 1)) * k * (look.bush || 1));
        const tailPoly = K.tube(S.tail, tw, 1, 0.5, 2);
        parts.push({ d: K.depth(S.tail[1]) + 0.05 * k, draw(ctx) { K.fill(ctx, [tailPoly], look.tail || look.coat, 0.9); } });
        /* head: skull, muzzle, jaw; mask; nose, eye, tongue */
        const sk = S.skull, hF = S.hF, hR = S.hR, hU = S.hU;
        const HD = this.head;
        const skullP = K.blob(sk, mul(hF, HD.skull[0] * k), mul(hR, HD.skull[1] * k), mul(hU, HD.skull[2] * k));
        const stop = madd(madd(sk, hF, HD.stopF * k), hU, HD.stopU * k), tip = madd(madd(sk, hF, HD.tipF * k), hU, HD.tipU * k);
        const muzzle = FIG.chaikin(FILM.hull(K.ell(stop, mul(hR, HD.stopW * k), mul(hU, HD.stopH * k), 10).concat(K.ell(tip, mul(hR, HD.tipW * k), mul(hU, HD.tipH * k), 10))), 1);
        const ja = S.c.mouth * 0.42;
        const jd = norm(add(mul(hF, Math.cos(ja)), mul(hU, -Math.sin(ja))));
        const j0 = madd(madd(sk, hF, 0.035 * k), hU, -0.038 * k), jt = madd(j0, jd, HD.jaw * k);
        const jaw = K.tube([j0, vlerp(j0, jt, 0.5), jt], [0.03 * k, 0.022 * k, 0.014 * k], 1, 1);
        const toCam = norm(sub([K.cam.x, K.cam.y, K.cam.z], sk));
        const dHead = K.depth(sk) - 0.02 * k;
        const open = S.c.mouth;
        parts.push({ d: dHead, draw(ctx) {
          if (open > 0.12) {   // the dark of the open mouth and the tongue, behind the jaws
            const gap = [K.pr(madd(stop, hU, -0.03 * k)), K.pr(madd(tip, hU, -0.018 * k)), K.pr(jt), K.pr(madd(j0, jd, 0.02 * k))].map((q) => [q[0], q[1]]);
            ctx.fillStyle = K.col('#3a1414'); FIG.pathOf([gap])(ctx); ctx.fill();
            const t0 = madd(j0, jd, 0.06 * k), t1 = madd(madd(jt, jd, 0.012 * k), [0, -1, 0], 0.035 * k * open);
            const tongue = K.tube([t0, vlerp(t0, t1, 0.6), t1], [0.018 * k, 0.02 * k, 0.015 * k], 1, 1);
            K.fill(ctx, [tongue], look.tongue || '#c4606a', 0.6);
          }
          K.fill(ctx, [skullP, muzzle, jaw], look.coat);
          K.fill(ctx, [muzzle, jaw], look.mask || look.coat, 0.8);
          const nose = K.blob(madd(tip, hF, 0.008 * k), mul(hF, 0.016 * k), mul(hR, 0.02 * k), mul(hU, 0.016 * k), 8);
          ctx.fillStyle = K.col(look.nose || '#141012'); FIG.pathOf([nose])(ctx); ctx.fill();
          for (const sd of [-1, 1]) {   // the eye on the side that faces us
            if (dot(mul(hR, sd), toCam) < 0.15) continue;
            const e = K.pr(madd(madd(madd(sk, hF, 0.048 * k), hU, 0.014 * k), hR, sd * 0.047 * k));
            ctx.fillStyle = K.col(look.eye || '#100c0a'); ctx.beginPath(); ctx.ellipse(e[0], e[1], Math.max(0.6, 0.011 * k * e[3]), Math.max(0.5, 0.008 * k * e[3]), 0, 0, TAU); ctx.fill();
          }
        } });
        for (const E of S.ears) {
          const poly = FIG.chaikin([E.b0, E.tip, E.b1].map((p) => { const q = K.pr(p); return [q[0], q[1]]; }), A.R.earDrop ? 2 : 1);
          const d = K.depth(E.base) + (K.depth(E.base) > K.depth(sk) ? 0.0 : -0.03 * k);
          parts.push({ d, draw(ctx) { K.fill(ctx, [poly], look.ears || look.coat, 0.9); } });
        }
        return parts;
      },
    };
  }

  /* the second type: a retriever, built from the shepherd with its own proportions, head, ears, tail and coats */
  function retriever(base) {
    const sp = Object.assign({}, base, { label: 'Retriever' });
    sp.rig = Object.assign({}, base.rig, { size: 0.57, Lb: 0.48, hipH: 0.44, shH: 0.42, neckL: 0.19, tailL: 0.36, tailN: 6, tailCurl: 0.0, tailU: 0.05, earU: 0.03, earR: 0.052, earB: 0.0, earL: 0.088, earW: 0.075, earDrop: true });
    sp.rig.hind = Object.assign({}, base.rig.hind, { up: 0.19, mid: 0.2, low: 0.12 });
    sp.rig.fore = Object.assign({}, base.rig.fore, { up: 0.16, mid: 0.19, low: 0.07 });
    sp.look = RCOATS.yellow; sp.coats = RCOATS;
    sp.head = { skull: [0.074, 0.068, 0.06], stopF: 0.058, stopU: -0.008, stopW: 0.05, stopH: 0.047, tipF: 0.158, tipU: -0.026, tipW: 0.032, tipH: 0.032, jaw: 0.115 };
    sp.poses = Object.assign({}, base.poses, { stand: Object.assign({}, base.poses.stand, { ear: 0, tail: -0.8 }), alert: Object.assign({}, base.poses.alert, { ear: 0.35, tail: -0.25 }) });
    sp.slices = [{ u: -0.2, up: 0.0, a: 0.085, b: 0.09 }, { u: 0.0, up: 0.015, a: 0.1, b: 0.105 }, { u: 0.3, up: 0.03, a: 0.096, b: 0.094 }, { u: 0.62, up: 0.0, a: 0.118, b: 0.14 }, { u: 0.9, up: 0.02, a: 0.106, b: 0.145 }, { u: 1.12, up: 0.06, a: 0.088, b: 0.114 }];
    sp.moving = function (A, v, gw, o) {
      const c = base.moving.call(this, A, v, gw, Object.assign({}, o, { chan: null }));
      c.ear = gw.wT * 0.12 + gw.wF * 0.6;                               // drop ears lift and fly back at speed (and flop on the springs)
      c.tail = gw.wW * -0.62 + gw.wT * -0.42 + gw.wF * -0.22;           // otter tail carried near level
      if (o && o.chan) for (const key in o.chan) c[key] = (key === 'hipH' || key === 'shH' || key === 'pf') ? o.chan[key] * A.k : o.chan[key];
      return c;
    };
    return sp;
  }

  LIB.registerAnimal('dog', {
    label: 'Dog (working shepherd; retriever)',
    about: 'Working dogs: walk, trot, gallop with gait transitions; sit, down, stand; jumps; heel; tail, ears, panting. breed: shepherd (default) or retriever.',
    deps: { animals: ['quadruped'] },
    coats: Object.keys(COATS),
    breeds: { shepherd: Object.keys(COATS), retriever: Object.keys(RCOATS) },
    make(o, W) {
      const Q = LIB.animal('quadruped').Q;
      const key = o.breed === 'retriever' ? 'retriever' : 'shepherd';
      if (!SPECIES.shepherd) SPECIES.shepherd = build(Q);
      if (key === 'retriever' && !SPECIES.retriever) SPECIES.retriever = retriever(SPECIES.shepherd);
      return Q.make(o, SPECIES[key], W);
    },
  });
})();
