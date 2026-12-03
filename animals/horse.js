/* ============================================================================
   ANIMAL: horse  -  a riding horse (about 1.55 m at the withers), with or
   without a rider.
   Gaits: walk (4-beat, the head nods with each forefoot), trot (diagonal
   pairs, the head steady, the rider posts), canter (3-beat, right lead: the
   forehand rocks up and down and the neck with it, the rider's hips swing
   with the back). Standing: tail swish, head, ears, a weight shift.
   Cast entry:
     { animal: 'horse', name, x, z, th, coat: 'bay'|'chestnut'|'grey'|'black'|'palomino',
       look: { coat, points, mane, tail, hoof, muzzle, saddle, cloth, tack }, size: 1,
       rider: { name, costume, look, body, items, post: true },   // optional: the engine's own person
         [port-back 5] rider.look is the rider's colour look (as any actor's); rider.lookAt: (R, horse) -> point
         aims the rider's head (a function rider.look still does that, as before)
       perf: [ {type:'move', path, speed}, {type:'hold', dur}, {type:'graze'}, ... ] }
   The rider is a FIG.Actor (any costume) that the horse carries: it rides with
   a 'ride' segment (seat on the saddle, feet in the stirrups, hands on the
   reins) and is drawn in one depth sort with the horse, so its far leg goes
   behind the barrel and its near leg over it.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth } = SE;
  const TAU = Math.PI * 2;
  let SPECIES = null;

  const COATS = {
    bay: { coat: '#7a4426', points: '#1e1614', mane: '#1a1412', tail: '#1a1412', hoof: '#2a2420', muzzle: '#3a2a22' },
    chestnut: { coat: '#9a5228', points: '#8a4824', mane: '#b06a34', tail: '#b06a34', hoof: '#3a2e26', muzzle: '#6a3a22' },
    grey: { coat: '#b4b0aa', points: '#8a8682', mane: '#6a6662', tail: '#7a7672', hoof: '#3a3634', muzzle: '#4a4644' },
    black: { coat: '#262222', points: '#1e1a1a', mane: '#161414', tail: '#161414', hoof: '#2a2624', muzzle: '#2e2828' },
    palomino: { coat: '#c89a58', points: '#c08e50', mane: '#e4d8bc', tail: '#e4d8bc', hoof: '#4a3e32', muzzle: '#7a5a3a' },
  };
  const TACK = { saddle: '#3a2418', cloth: '#d8d0c0', tack: '#2a1c16' };

  function build(Q) {
    const FIG = SE.FIG, V = FIG.V;
    const { add, sub, mul, madd, norm, vlerp, dot, cross } = V;
    const UP = [0, 1, 0];
    return {
      label: 'Horse',
      rig: {
        size: 1.55, Lb: 1.05, hipH: 1.08, shH: 1.1, hipHalf: 0.13, shHalf: 0.12,
        trackH: 0.15, trackF: 0.14, trackRun: 0.6, footH0: 0.02, footF0: 0.02,
        sitTuck: 0, downReach: 0, toeOut: 0.03,
        swingF: 0.3, swingH: 0.12, swingMax: 0.22, archH: 0.05,
        neckF: 0.1, neckU: 0.26, neckL: 0.78, skullF: 0.1, skullU: 0.0,
        tailF: 0.22, tailU: 0.16, tailL: 0.8, tailN: 6, tailCurl: 0.02,
        earU: 0.08, earR: 0.055, earB: 0.07, earL: 0.14, earW: 0.065,
        settle: 0.12, jumpReach: 0.3,
        shadowW: 0.6, legShadowW: 0.1, neckShadowW: 0.3, tailShadowW: 0.16, pawContact: 0.08,
        hind: { up: 0.36, mid: 0.37, low: 0.42, footH: 0.08, footBack: 0.03, toe: 0.1, a0: -0.08, kB: 1.2, kF: 0.25, aSit: 0, aDown: 0, aLand: -0.15, psiK: 0.5 },
        fore: { up: 0.32, mid: 0.4, low: 0.36, footH: 0.08, footBack: 0.02, toe: 0.1, a0: -0.05, kB: 1.0, kF: 0.2, aSit: 0, aDown: 0, aLand: -0.2, psiK: 0.5 },
      },
      look: Object.assign({}, COATS.bay, TACK),
      coats: COATS,
      springHz: 2.6,
      gait: {
        names: ['walk', 'trot', 'canter'],
        v1: 2.3, w1: 0.3, v2: 4.6, w2: 0.5,
        freq: (v, g) => (g < 1 ? lerp(0.92 * Math.sqrt(Math.max(v, 0.05) / 1.6), 1.3 + 0.05 * (v - 3), Math.max(0, g)) : lerp(1.3 + 0.05 * (v - 3), 1.6 + 0.05 * (v - 5), Math.min(g - 1, 1))),
        sweep: [0.5, 0.55, 0.62], lift: [0.1, 0.16, 0.2], kickH: 0.08, kickF: 0.1,
        foldH: [0.9, 1.3, 1.4], foldF: [1.5, 2.0, 2.1],
        minSwing: 0.24, maxSwing: 0.7, minStance: 0.1, settleT: 0.42, settleLift: 0.07, fMin: 0.6,
      },
      poses: {
        stand: { neck: 0.62, head: 1.0, tail: -1.35, ear: 0 },
        graze: { neck: -0.75, head: 1.45, tail: -1.35, shH: 1.06 },
        alert: { neck: 0.95, head: 0.75, tail: -1.0, ear: -0.15 },
        sit: {}, down: {},
      },
      timing: { sit: { '*': [0, 0.8] }, down: { '*': [0, 0.8] }, downFromStand: { '*': [0, 0.8] }, stand: { '*': [0, 0.5] }, standDur: 0.4 },
      breathT: 4.2,
      slices: [
        { u: -0.25, up: 0.12, a: 0.2, b: 0.25 },
        { u: 0.0, up: 0.15, a: 0.24, b: 0.3 },
        { u: 0.3, up: 0.1, a: 0.28, b: 0.32 },
        { u: 0.6, up: 0.06, a: 0.3, b: 0.35 },
        { u: 0.88, up: 0.1, a: 0.26, b: 0.36 },
        { u: 1.1, up: 0.13, a: 0.2, b: 0.3 },
      ],
      neckSlices: [{ u: 0, up: 0.0, upB: 0.04, a: 0.14, b: 0.27 }, { u: 0.5, up: 0.02, a: 0.1, b: 0.17 }, { u: 1.0, up: 0.0, a: 0.08, b: 0.13 }],
      moving(A, v, gw, o) {
        const c = Q.poseC(A, 'stand');
        c.neck = gw.wW * 0.55 + gw.wT * 0.62 + gw.wF * 0.6;
        c.head = gw.wW * 1.0 + gw.wT * 1.12 + gw.wF * 1.05;
        c.tail = gw.wW * -1.3 + gw.wT * -1.1 + gw.wF * -0.9;
        c.ear = gw.wF * 0.2;
        c.hipH -= gw.wF * 0.03 * A.k; c.shH -= gw.wF * 0.02 * A.k;
        if (o && o.chan) for (const k in o.chan) c[k] = (k === 'hipH' || k === 'shH' || k === 'pf') ? o.chan[k] * A.k : o.chan[k];
        return c;
      },
      gaitMod(A, c, i) {
        const k = A.k, a = i.amp, { wW, wT, wF, uH, uF, gp } = i;
        if (wW > 0) {   // the head and neck nod down as each forefoot lands
          c.neck -= wW * a * 0.07 * Math.cos(TAU * 2 * (uF - 0.08));
          c.head += wW * a * 0.04 * Math.cos(TAU * 2 * (uF - 0.08));
          c.hipH += wW * a * 0.012 * k * Math.cos(TAU * 2 * (uH - 0.3));
          c.shH += wW * a * 0.01 * k * Math.cos(TAU * 2 * (uF - 0.3));
          c.bend += wW * a * 0.05 * Math.sin(TAU * uH);
          c.tailYaw += wW * a * 0.08 * Math.sin(TAU * uH);
        }
        if (wT > 0) {   // the body springs from diagonal to diagonal; the head is steady
          const b = -Math.cos(TAU * 2 * (uH - 0.2));
          c.hipH += wT * a * 0.03 * k * b; c.shH += wT * a * 0.03 * k * b;
          c.neck += wT * a * 0.02 * b;
        }
        if (wF > 0) {   // canter: the forehand rises as the hinds land and drops onto the lead fore; the neck rocks with it
          c.shH += wF * a * 0.055 * k * Math.cos(TAU * (gp - 0.2));
          c.hipH += wF * a * 0.035 * k * Math.cos(TAU * (gp - 0.72));
          c.neck += wF * a * 0.14 * Math.cos(TAU * (gp - 0.12));
          c.head -= wF * a * 0.08 * Math.cos(TAU * (gp - 0.12));
          c.arch += wF * a * 0.3 * Math.cos(TAU * (gp - 0.95));
          c.tail += wF * a * 0.15 * Math.cos(TAU * (gp - 0.6));
        }
      },
      jumpPose(A, ft, u) {
        const C = A.cur, k = A.k, gird = ft.hind ? C.hip : C.sh;
        const side = ft.side * (ft.hind ? A.R.trackH : A.R.trackF);
        const f = ft.hind ? lerp(-0.5, 0.0, u) : lerp(0.1, 0.45, u), dn = ft.hind ? 0.75 : lerp(0.55, 0.85, u);
        return add(add(madd(gird, C.Fb, f * k), mul(C.Rb, side)), [0, -dn * k, 0]);
      },
      life(A, c, t, o) {   // standing: tail swishes come in bursts, the weight shifts to one hind now and then
        const s = A.seed;
        const sw = smooth(0.6, 0.9, SE.noise1(t * 0.35 + s * 3));
        c.wag = Math.max(c.wag, 0.45 * sw); c.wagHz = 0.9;
        c.hipH -= 0.015 * A.k * smooth(0.4, 0.8, SE.noise1(t * 0.15 + s));
      },
      /* saddle, stirrups, bit and the rein hands, from the spine */
      extraSkel(A, S, c, t, spine) {
        const k = A.k, Ub = S.Ub, Rb = S.Rb, Fb = S.Fb;
        S.seat = madd(spine(0.6), Ub, 0.47 * k);
        S.bars = [-1, 1].map((sd) => madd(madd(spine(0.7), Ub, 0.4 * k), Rb, sd * 0.2 * k));
        S.bit = madd(madd(S.skull, S.hF, 0.46 * k), S.hU, -0.07 * k);
        S.withers = madd(spine(0.95), Ub, 0.5 * k);
      },
      /* ---------------- painting ---------------- */
      paint(K, S, look, A) {
        const parts = [], k = A.k;
        const body = K.body(S.slices, 0.8, 0.7);
        const neck = K.body(S.neckSl, 0.8, 0.8);
        const upper = S.legs.map((Lg) => {
          const w = Lg.hind ? [0.17, 0.14, 0.09] : [0.13, 0.11, 0.075];
          return K.tube([Lg.joint, vlerp(Lg.joint, Lg.knee, 0.5), Lg.knee], w.map((x) => x * k), 1, 1);
        });
        const polys = body.polys.concat(neck.polys, upper);
        const dBody = K.depth(S.mid) + 0.15 * k;
        // the mane along the crest of the neck
        const crest = S.neckSl.map((s) => add(s.c, mul(s.B, 0.93))).concat([madd(add(S.neckSl[2].c, mul(S.neckSl[2].B, 0.8)), S.nd, 0.12 * k)]);
        parts.push({ d: dBody, draw(ctx) {
          K.fill(ctx, polys, look.coat);
          ctx.save(); K.path(polys)(ctx); ctx.clip();
          const ys = polys[0].map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
          const gr = ctx.createLinearGradient(0, y0, 0, y1);
          gr.addColorStop(0, SE.css(K.L.upper, 0.15)); gr.addColorStop(0.4, SE.css(K.L.upper, 0)); gr.addColorStop(0.75, SE.css([0, 0, 0], 0)); gr.addColorStop(1, SE.css([0, 0, 0], 0.12));
          ctx.fillStyle = gr; ctx.fillRect(-10, y0 - 2, 4000, y1 - y0 + 4);
          ctx.restore();
          const mane = K.tube(crest, [0.07, 0.065, 0.055, 0.04].map((x) => x * k), 0.6, 0.6);
          K.fill(ctx, [mane], look.mane, 0.9);
        } });
        // tack: saddle cloth and saddle on the back (between the horse and a rider)
        if (A.rider || look.saddled) {
          const sp0 = S.seat, Ub = S.Ub, Fb = S.Fb, Rb = S.Rb;
          const pad = (f0, f1, dn, w) => {
            const pts = [];
            for (const sd of [-1, 1]) for (const f of [f0, f1]) for (const e of [0, 0.5, 1]) {
              const lat = sd * w * Math.sin(Math.PI / 2 * e), up = -dn * e + 0.03 * k * (1 - e);
              pts.push(K.pr(madd(madd(madd(sp0, Fb, f * k), Rb, lat * k), Ub, up)));
            }
            return FIG.chaikin(FILM.hull(pts.map((q) => [q[0], q[1]])), 1);
          };
          const cloth = pad(-0.3, 0.26, 0.42 * k, 0.36), saddle = pad(-0.22, 0.2, 0.3 * k, 0.33);
          parts.push({ d: dBody - 0.02 * k, draw(ctx) { K.fill(ctx, [cloth], look.cloth, 0.8); K.fill(ctx, [saddle], look.saddle, 0.9); } });
        }
        // lower legs: cannon, fetlock, pastern; hoof
        for (const Lg of S.legs) {
          const w = Lg.hind ? [0.085, 0.05, 0.045, 0.042] : [0.07, 0.05, 0.045, 0.042];
          const fet = madd(vlerp(Lg.T, Lg.J, 0.22), Lg.Ff, -0.035 * k);
          const leg = K.tube([Lg.knee, Lg.J, fet, Lg.T], w.map((x) => x * k), 1, 0.9);
          const G = Lg.G;
          const hoof = K.tube([madd(Lg.T, Lg.pd, -0.02 * k), madd(madd(Lg.T, Lg.pd, 0.05 * k), [0, -1, 0], 0.06 * k)], [0.05 * k, 0.06 * k], 0.6, 0.5);
          const d = (K.depth(Lg.knee) + K.depth(Lg.J) + K.depth(Lg.T)) / 3;
          parts.push({ d, draw(ctx) {
            K.fill(ctx, [leg], look.coat, 0.7);
            // dark points from the knee / hock down
            const pts = K.tube([Lg.J, fet, Lg.T], [w[1] * k * 1.02, w[2] * k * 1.02, w[3] * k * 1.02], 1, 0.9);
            K.fill(ctx, [pts], look.points, 0.6);
            K.fill(ctx, [hoof], look.hoof, 0.5);
          } });
        }
        // tail: the dock, then the hair falling and swishing
        const tw = S.tail.map((p, j) => (0.06 + 0.05 * Math.sin(Math.PI * Math.min(1, j / (S.tail.length - 1) * 1.3)) - 0.02 * j / (S.tail.length - 1)) * k);
        const tailPoly = K.tube(S.tail, tw, 1, 0.4, 2);
        parts.push({ d: K.depth(S.tail[1]) + 0.12 * k, draw(ctx) { K.fill(ctx, [tailPoly], look.tail, 0.8); } });
        // head: jowl, face, muzzle; ears; eye; nostril; forelock
        const sk = S.skull, hF = S.hF, hR = S.hR, hU = S.hU;
        const jowl = K.blob(madd(madd(sk, hU, -0.03 * k), hF, 0.02 * k), mul(hF, 0.17 * k), mul(hR, 0.105 * k), mul(hU, 0.15 * k));
        const m0 = madd(madd(sk, hF, 0.2 * k), hU, 0.01 * k), m1 = madd(madd(sk, hF, 0.5 * k), hU, -0.045 * k);
        const faceEll = K.ell(madd(m0, hF, -0.12 * k), mul(hR, 0.1 * k), mul(hU, 0.12 * k), 10).concat(K.ell(m0, mul(hR, 0.095 * k), mul(hU, 0.11 * k), 10), K.ell(m1, mul(hR, 0.066 * k), mul(hU, 0.075 * k), 10));
        const muz = K.blob(madd(m1, hF, 0.03 * k), mul(hF, 0.075 * k), mul(hR, 0.074 * k), mul(hU, 0.085 * k), 8);
        // one convex wedge: round jowl tapering to the muzzle (a union of parts read as a lollipop)
        const headP = FIG.chaikin(FILM.hull(jowl.concat(faceEll, muz)), 1);
        const toCam = norm(sub([K.cam.x, K.cam.y, K.cam.z], sk));
        const dHead = K.depth(sk) - 0.04 * k;
        parts.push({ d: dHead, draw(ctx) {
          K.fill(ctx, [headP], look.coat);
          ctx.save(); FIG.pathOf([headP])(ctx); ctx.clip();
          ctx.globalAlpha = 0.75; ctx.fillStyle = K.col(look.muzzle); FIG.pathOf([muz])(ctx); ctx.fill(); ctx.globalAlpha = 1;
          ctx.restore();
          for (const sd of [-1, 1]) {
            if (dot(mul(hR, sd), toCam) < 0.15) continue;
            const e = K.pr(madd(madd(madd(sk, hF, 0.02 * k), hU, 0.07 * k), hR, sd * 0.1 * k));
            ctx.fillStyle = K.col('#100c0a'); ctx.beginPath(); ctx.ellipse(e[0], e[1], Math.max(0.7, 0.02 * k * e[3]), Math.max(0.6, 0.014 * k * e[3]), 0, 0, TAU); ctx.fill();
            const n = K.pr(madd(madd(madd(m1, hF, 0.05 * k), hU, 0.01 * k), hR, sd * 0.045 * k));
            ctx.fillStyle = K.col('#140e0c'); ctx.beginPath(); ctx.ellipse(n[0], n[1], Math.max(0.6, 0.014 * k * n[3]), Math.max(0.5, 0.01 * k * n[3]), 0, 0, TAU); ctx.fill();
          }
          if (A.rider || look.saddled) {   // bridle: noseband and cheek strap
            const nb = [-1, 1].map((sd) => K.pr(madd(madd(m1, hF, -0.06 * k), hR, sd * 0.075 * k))), cs = K.pr(madd(madd(sk, hU, 0.06 * k), hR, 0.1 * k)), cb = K.pr(madd(madd(m1, hF, -0.06 * k), hU, -0.02 * k));
            ctx.strokeStyle = K.col(look.tack); ctx.lineWidth = Math.max(0.7, 0.018 * k * cb[3]); ctx.beginPath(); ctx.moveTo(nb[0][0], nb[0][1]); ctx.lineTo(nb[1][0], nb[1][1]); ctx.moveTo(cs[0], cs[1]); ctx.lineTo(cb[0], cb[1]); ctx.stroke();
          }
        } });
        for (const E of S.ears) {
          const poly = FIG.chaikin([E.b0, E.tip, E.b1].map((p) => { const q = K.pr(p); return [q[0], q[1]]; }), 1);
          const d = K.depth(E.base) + (K.depth(E.base) > K.depth(sk) ? 0.0 : -0.06 * k);
          parts.push({ d, draw(ctx) { K.fill(ctx, [poly], look.coat, 0.9); } });
        }
        // the rider's reins and stirrup leathers
        if (S.rider) {
          const RS = S.rider;
          for (const i of [0, 1]) {
            const hand = RS.arms[i].hand, bit = madd(S.bit, hR, (i ? 1 : -1) * 0.07 * k);
            const mid = madd(vlerp(hand, bit, 0.5), [0, -1, 0], 0.06 * k);
            const pts = [hand, mid, bit].map(K.pr);
            parts.push({ d: Math.min(pts[0][2], pts[2][2]) - 0.02, draw(ctx) { ctx.strokeStyle = K.col(look.tack); ctx.lineWidth = Math.max(0.7, 0.012 * k * pts[1][3]); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); ctx.stroke(); } });
            const bar = S.bars[i], foot = RS.legs[i].g.ball;
            const lp = [bar, foot].map(K.pr);
            parts.push({ d: (lp[0][2] + lp[1][2]) / 2 + 0.01, draw(ctx) { ctx.strokeStyle = K.col(look.tack); ctx.lineWidth = Math.max(0.7, 0.02 * k * lp[1][3]); ctx.beginPath(); ctx.moveTo(lp[0][0], lp[0][1]); ctx.lineTo(lp[1][0], lp[1][1]); ctx.stroke(); } });
          }
        }
        return parts;
      },
      /* a rider is drawn in the same depth sort as the horse */
      drawWith(A, ctx, cam, S, L, mirror, parts) {
        const R = A.rider;
        if (!R || !S.rider) { parts.sort((a, b) => b.d - a.d); for (const p of parts) { ctx.save(); p.draw(ctx); ctx.restore(); } return; }
        const ex = parts.map((p) => ({ d: p.d, draw: (c) => { c.save(); p.draw(c); c.restore(); } }));
        for (const it of R.items) if (it.part) { const p = it.part(S.rider, cam, L.st, 0, R, mirror); if (p) ex.push(p); }
        FIG.draw(ctx, cam, S.rider, R.look, R.B, L, mirror, ex, R.costume);
      },
      shadowWith(A, ctx, cam, S, sd, tanE, taper) { if (A.rider && S.rider) FIG.drawShadow(ctx, cam, S.rider, A.rider.B, sd, tanE, A.ground, A.rider.costume, taper); },
      boxPts(A, S) { return S.rider ? [S.rider.head, S.rider.legs[0].ankle, S.rider.legs[1].ankle] : []; },
    };
  }

  /* the rider's performance: sit the saddle, feet in the stirrups, hands on the reins, move with the back */
  function rideSeg(H, ro) {
    const FIG = SE.FIG, V = FIG.V;
    const { madd, add, mul, norm } = V;
    return {
      o: {}, t: 0,
      begin(R, t) { this.tb = t; },
      eval(R, t) {
        const S = R.horseS, k = H.k, B = R.B;
        const c = FIG.rest(B);
        if (!S) return c;
        const th = Math.atan2(S.Fb[2], S.Fb[0]);
        const gw = H.gaitW(), gp = Q().frac(H.phi - H.off[0]);
        // rising trot: up out of the saddle with one diagonal, down with the other
        const post = ro.post === false ? 0 : gw.wT * smooth(0.6, 1.6, H.speed) * 0.085 * k * Math.max(0, Math.sin(TAU * gp));
        const pel = madd(madd(S.seat, S.Ub, 0.085 * k + post), S.Fb, -0.02 * k + post * 0.4);
        R.root.x = pel[0]; R.root.z = pel[2]; R.root.th = th;
        c.ph = pel[1] - R.ground(pel[0], pel[2]);
        const hp = S.pitch;
        c.pitch = 0.04 - hp * 0.9 + gw.wT * 0.16 * post / (0.085 * k + 1e-6) + gw.wF * 0.06 + (ro.lean || 0);
        c.bend = 0.06 + hp * 0.5 + gw.wF * 0.04 * Math.cos(TAU * (gp - 0.3));
        c.nod = -(c.pitch + c.bend) * 0.6 + 0.08;
        c.roll = 0;
        // hands: low over the withers, a fist's width apart, following the horse's mouth a little
        for (const i of [0, 1]) {
          const sd = i ? 1 : -1;
          const hand = madd(madd(madd(S.withers, S.Fb, -0.08 * k), [0, 1, 0], 0.16 * k + post * 0.6), S.Rb, sd * 0.07 * k);
          const toBit = norm(V.sub(S.bit, hand));
          const hp2 = madd(hand, toBit, 0.03 * k * Math.sin(TAU * (gp - 0.1)) * gw.wF);
          c[(i ? 'r' : 'l') + 'IK'] = 1; c[(i ? 'r' : 'l') + 'T'] = hp2;
          c[(i ? 'r' : 'l') + 'Hint'] = norm(add(add(mul(S.Fb, -0.25), mul(S.Rb, sd * 0.45)), [0, -0.85, 0]));
          c[(i ? 'r' : 'l') + 'Wr'] = 0.5;
        }
        // [port-back 5] the head aim is ro.lookAt, a function (R, horse) -> point; ro.look is the rider's colour look
        // (FIG.Actor merges it), and a function there still aims the head as before
        const aim = typeof ro.lookAt === 'function' ? ro.lookAt : typeof ro.look === 'function' ? ro.look : null;
        c.lookW = aim ? 1 : 0; c.lookAt = aim ? aim(R, H) : null;
        // feet in the stirrups: the leathers hang from the bars outside the barrel
        for (const i of [0, 1]) {
          const sd = i ? 1 : -1;
          const tread = madd(madd(madd(S.bars[i], S.Rb, sd * 0.16 * k), [0, -1, 0], (ro.leathers || 0.56) * k), S.Fb, 0.05 * k);
          const F = [Math.cos(th - sd * 0.25), 0, Math.sin(th - sd * 0.25)];
          R.feet[i].p0 = { x: tread[0] - F[0] * B.ball * 0.7, y: tread[1], z: tread[2] - F[2] * B.ball * 0.7, th: th - sd * 0.25 };
          R.feet[i].steps = [];
        }
        if (ro.over) for (const key in ro.over) { const v = ro.over[key]; c[key] = typeof v === 'function' ? v(t, R, c) : v; }
        return c;
      },
    };
  }
  const Q = () => LIB.animal('quadruped').Q;

  LIB.registerAnimal('horse', {
    label: 'Horse (riding)',
    about: 'A riding horse: walk, trot, canter with the head and neck right for each gait; standing life; an optional rider (any costume) seated with hands on the reins.',
    deps: { animals: ['quadruped'] },
    coats: Object.keys(COATS),
    make(o, W) {
      const q = Q();
      if (!SPECIES) SPECIES = build(q);
      const A = q.make(o, SPECIES, W);
      if (o.rider) {
        const ro = o.rider;
        const spec = Object.assign({ name: ro.name || (o.name + '-rider'), x: o.x, z: o.z, th: o.th || 0, ground: A.ground }, ro);
        spec.items = (ro.items || []).map((it) => (it && it.prop && !it.part ? LIB.heldProp(it) : it));
        spec.kneeHint = (t, R) => { const S = R.horseS; if (!S) return null; return [V3mul(S.Rb, -0.9), V3mul(S.Rb, 0.9)]; };
        spec.perf = [rideSeg(A, ro)];
        const R = new SE.FIG.Actor(spec);
        R.followUpdate = (t, W2, S) => { R.horseS = S; S.rider = R.update(t, W2); };
        A.rider = R; A.passengers.push(R);
      }
      return A;
    },
  });
  const V3mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
})();
