/* ============================================================================
   GRIP  [moves2-lab]  -  held props that follow the hand's ROTATION, not only its
   position. Opt-in: a held item asks for it with follow: true, so every existing
   frame (which never sets it) is drawn exactly as before.

     FILM.hold('sword',  { hand: 1, follow: true })                 one hand: the blade leaves the fist
     FILM.hold('spear',  { hand: 1, hand2: 0, follow: true })       two hands: the shaft runs through both
     FILM.hold('shield', { hand: 0, follow: true })                 strapped on the forearm
     FILM.hold('banner', { hand: 1, follow: true })                 (hand2 for two hands)

   ONE HAND. The prop's axis is a direction in the actor's heading frame [forward, right,
   up], sprung like the arm channels, then kept within the wrist's reach of the forearm
   D (wristMax, 2.4 rad): when the arm goes past, the blade goes with it. Where the
   wanted direction comes from, each tick (later wins):
     1. the item's options, relative to the forearm: axis = D cos(wa) + C' sin(wa), with
        C the cock direction [f, r, u] made perpendicular to D. wa = 0 puts the blade in
        line with the forearm, ~1.2 is the wrist at rest (the sword's default: blade up and
        forward from the fist). A pole in one hand (spear, banner) instead stays upright and
        leans with the hand's offset from the shoulder (tilt), so it tilts with the hand;
     2. the current MOVES segment's grip: { r: { dir: [f, r, u] }, l: { face: [f, r, u] } }
        or fn(tl, A, t) -> that (r = the right hand, l = the left). The melee moves in
        moves/melee2.js key dir along their hand paths: behind the shoulder in a wind-up,
        over the top, in line with the arm at the end.
   TWO HANDS (hand2): while a move puts both hands on the shaft (its grip says r: { two: true },
   as spearThrust does), the axis runs from the primary hand's grip through the second
   hand's, so both hands stay on the shaft whatever the arms do; between such moves the
   pole is held in the primary hand alone (upright, as above).
   SHIELD: the face turns with the forearm. Its plane holds the forearm; its face
   points along face (heading frame, made perpendicular to the forearm); its top
   rolls with the forearm (roll). Default: the shield's own face angle.
   The values go through a spring like the arm channels' (same rate and damping),
   so the prop follows the arm's own overlap. The state is written on the tick's
   skeleton (S.grip, S.gripT), so frame N is always the same image.
   S.gripT[hand] is the grip axis: the close-up hand painter (engine/hands.js) turns
   the fist so its fingers wrap that axis ([moves2-lab] lines there).
   ========================================================================== */
(function () {
  'use strict';
  const FIG = window.FIG, V = FIG.V, LIB = window.LIB;
  const { clamp } = window.SE;
  const TAU = Math.PI * 2;
  const G = {};
  /* defaults per prop: the wrist angle and cock (sword), a pole's lean and tilt (spear, banner) */
  G.DEF = {
    sword: { wa: 1.2, cock: [0.35, 0, 1] },
    spear: { pole: 0.06, tilt: 0.9 },     // one hand: upright (a little forward) and tilted by where the hand is
    banner: { pole: 0.08, tilt: 0.9 },
    shield: { face: null },
  };
  const hf = (A, th) => V.headingFrame(th);
  const fromH = (fr, q) => V.norm(V.add(V.add(V.mul(fr.F, q[0]), V.mul(fr.R, q[1])), [0, q[2], 0]));
  const perp = (v, d) => { const p = V.sub(v, V.mul(d, V.dot(v, d))); const l = V.len(p); return l > 1e-4 ? V.mul(p, 1 / l) : null; };
  G.gripPt = (S, A, h) => { const arm = S.arms[h]; return V.madd(arm.wr, arm.hd, A.B.hand * 0.55); };
  /* the target grip values for hand h at time t: options, then the segment's grip */
  function target(A, o, h, def, t) {
    const out = { wa: o.wa !== undefined ? o.wa : def.wa, cock: (o.cock || def.cock || [0, 0, 1]).slice(), face: null };
    const fa = o.face === undefined ? 0.85 : o.face, sd = o.side === undefined ? (h ? 1 : -1) : o.side;
    out.face = Array.isArray(o.faceV) ? o.faceV.slice() : [Math.cos(fa), sd * Math.sin(fa), 0];
    const seg = A.seg;
    let g = seg && (seg.sp ? seg.sp.grip : (seg._o ? seg._o.grip : undefined));
    if (typeof g === 'function') { const tb = seg.k ? seg.k.tb : (seg.core ? seg.core.tb : t); g = g(t - tb, A, t); }
    const q = g && g[h ? 'r' : 'l'];
    if (q) { if (q.wa !== undefined) out.wa = q.wa; if (q.cock) out.cock = q.cock.slice(); if (q.face) out.face = q.face.slice(); if (q.dir) out.dir = q.dir.slice(); if (q.two) out.two = true; }
    return out;
  }
  /* world axis of a one-hand prop: from the forearm D, wrist angle wa and cock C */
  G.axisOf = function (S, A, h, gs) {
    const arm = S.arms[h], D = V.norm(arm.hd), fr = hf(A, S.root ? S.root.th : A.root.th);
    let Cp = perp(fromH(fr, gs.cock), D);
    if (!Cp) Cp = perp(S.fc.F, D) || perp(S.fc.U, D);
    const ca = Math.cos(gs.wa), sa = Math.sin(gs.wa);
    const ax = V.norm(V.add(V.mul(D, ca), V.mul(Cp, sa)));
    const E = V.norm(V.add(V.mul(D, -sa), V.mul(Cp, ca)));   // in the swing plane, across the blade (the edge leads)
    return { ax, E, D };
  };
  /* the pose a follow item is drawn in (local Y = the axis) */
  function poseOf(S, A, o, def, h, kind) {
    const gs = (S.grip && S.grip[h]) || target(A, o, h, G.DEF[kind] || {}, S.t);
    const g = G.gripPt(S, A, h);
    const fr = hf(A, S.root ? S.root.th : A.root.th);
    if (kind === 'shield') {
      const arm = S.arms[h];
      const f = V.norm(V.sub(arm.wr, arm.el));
      let n = perp(fromH(fr, gs.face), f) || fromH(fr, gs.face);
      // the top: up across the shield, rolled with the forearm (the plane holds the forearm)
      let vArm = V.norm(V.cross(n, f)); if (vArm[1] < 0) vArm = V.mul(vArm, -1);
      const vUp = perp([0, 1, 0], n) || vArm;
      const Y = perp(V.vlerp(vUp, vArm, o.roll === undefined ? 0.55 : o.roll), n) || vUp;
      const X = V.norm(V.cross(Y, n));
      return { o: g, X, Y, Z: n, yaw: 0 };
    }
    let ax, X;
    if (gs.axis) {
      ax = gs.axis;
      if (kind === 'sword') { const D = V.norm(S.arms[h].hd); X = perp(V.mul(D, -1), ax) || perp(fr.F, ax); }   // across the blade, in the plane of the forearm: the edge leads
    }
    if (!ax) { const r = G.axisOf(S, A, h, gs); ax = r.ax; if (kind === 'sword') X = r.E; }
    let Z;
    if (X) { X = perp(X, ax) || X; Z = V.norm(V.cross(X, ax)); }
    else {
      Z = perp(fr.F, ax) || perp([0, 1, 0], ax);
      X = V.norm(V.cross(ax, Z));
    }
    return { o: g, X, Y: ax, Z, yaw: 0 };
  }
  const toW = (pose, q) => [pose.o[0] + pose.X[0] * q[0] + pose.Y[0] * q[1] + pose.Z[0] * q[2],
    pose.o[1] + pose.X[1] * q[0] + pose.Y[1] * q[1] + pose.Z[1] * q[2],
    pose.o[2] + pose.X[2] * q[0] + pose.Y[2] * q[1] + pose.Z[2] * q[2]];
  /* LIB.heldProp hands a follow item to this ([moves2-lab] line in engine/library.js) */
  LIB.follow = function (def, o) {
    const kind = def.name;
    const h = o.hand === undefined ? 1 : o.hand;
    const dd = G.DEF[kind] || {};
    // the drawn options: the axis is the local Y, so the prop's own aim is 0 and the shield faces local +z
    const od = Object.assign({}, o, kind === 'shield' ? { face: 0, side: -1 } : { aim: 0 });
    let st = null;   // spring state: { wa, cock[3], face[3], v... } in the heading frame
    const item = {
      kind: 'held-' + kind, def, o, follow: true,
      update(t, A, S) {
        const tg = target(A, o, h, dd, t);
        const fr = hf(A, A.root.th);
        const toH = (v) => [V.dot(v, fr.F), V.dot(v, fr.R), v[1]];
        // the wanted axis, in the heading frame: a segment's dir as given, else from the forearm, wa and cock
        let want;
        if (tg.dir) { const d = tg.dir, l = Math.hypot(d[0], d[1], d[2]) || 1; want = [d[0] / l, d[1] / l, d[2] / l]; }
        else if (dd.pole !== undefined && o.wa === undefined) {
          // a pole in one hand stays upright, leaning with the hand's offset from the shoulder (so it tilts with the hand)
          const arm = S.arms[h], off = toH(V.sub(arm.wr, arm.sh));
          const k = o.tilt !== undefined ? o.tilt : dd.tilt;
          const d = [dd.pole + k * off[0], k * off[1] * 0.6, 1], l = Math.hypot(d[0], d[1], d[2]);
          want = [d[0] / l, d[1] / l, d[2] / l];
        } else want = toH(G.axisOf(S, A, h, tg).ax);
        if (!st) st = { dir: want.slice(), face: tg.face.slice(), vd: [0, 0, 0], vf: [0, 0, 0] };
        const w = TAU * (A.sprF || 3.2) * 1.25 * (o.gripHz ? o.gripHz / 4 : 1), z = A.sprZ || 0.62, dt = A.dt;
        for (let s = 0; s < 2; s++) {
          const hh = dt / 2;
          for (let i = 0; i < 3; i++) {
            const b = w * w * (want[i] - st.dir[i]) - 2 * z * w * st.vd[i]; st.vd[i] += b * hh; st.dir[i] += st.vd[i] * hh;
            const c = w * w * (tg.face[i] - st.face[i]) - 2 * z * w * st.vf[i]; st.vf[i] += c * hh; st.face[i] += st.vf[i] * hh;
          }
        }
        // the wrist's reach: the axis stays within WR of the forearm, so the blade follows the arm when it goes past
        let axis = fromH(fr, st.dir);
        const D = V.norm(S.arms[h].hd), ca = V.dot(axis, D), WR = o.wristMax || (dd.pole !== undefined ? Math.PI : 2.4);
        if (Math.acos(Math.max(-1, Math.min(1, ca))) > WR) { const p2 = perp(axis, D); if (p2) axis = V.norm(V.add(V.mul(D, Math.cos(WR)), V.mul(p2, Math.sin(WR)))); }
        // two hands: while the move puts both hands on the shaft (grip.r.two), the axis runs from this hand's grip
        // through the other's, blended in and out over about 0.15 s
        let w2 = 0;
        if (o.hand2 !== undefined) {
          st.w2 = st.w2 === undefined ? 0 : st.w2;
          st.w2 += ((tg.two ? 1 : 0) - st.w2) * (1 - Math.exp(-A.dt / 0.05));
          const d2 = V.sub(G.gripPt(S, A, o.hand2), G.gripPt(S, A, h));
          if (st.w2 > 1e-3 && V.len(d2) > 0.1) { w2 = st.w2; axis = V.norm(V.vlerp(axis, V.norm(d2), w2)); }
        }
        S.grip = S.grip ? S.grip.slice() : [null, null];
        S.grip[h] = { axis, face: st.face.slice(), w2 };
        if (o.from !== undefined && t < o.from) return;
        if (o.until !== undefined && t >= o.until) return;
        const pose = poseOf(S, A, o, def, h, kind);
        S.gripT = S.gripT ? S.gripT.slice() : [null, null];
        if (kind === 'shield') S.gripT[h] = pose.Y;   // the fist holds the strap across the shield's height
        else { S.gripT[h] = pose.Y; if (o.hand2 !== undefined && S.grip[h].w2 > 0.5) S.gripT[o.hand2] = pose.Y; }
      },
      poseFor(S, A) { return poseOf(S, A, o, def, h, kind); },
      part(S, cam, st2, fi, A, mirror) {
        if (o.from !== undefined && S.t < o.from) return null;
        if (o.until !== undefined && S.t >= o.until) return null;
        const pose = poseOf(S, A, o, def, h, kind);
        const c = toW(pose, kind === 'shield' ? [0, 0.05, 0.08] : (o.center || [0, 0.3, 0]));
        const d = cam.pk(c[0], c[1], c[2], mirror)[2] + (o.depthBias || 0);
        return { d, kind: 'prop', draw(ctx) { ctx.save(); def.draw(LIB.propKit(ctx, cam, st2, pose, mirror, { fi, held: true, actor: A }), od); ctx.restore(); } };
      },
    };
    return item;
  };
  /* ---- helpers for moves ---- */
  /* keyed values: keys [[tl, value], ...] -> fn(tl) with io easing (numbers or arrays) */
  G.track = function (keys) {
    const E = FIG.EASE.io;
    return (tl) => {
      if (tl <= keys[0][0]) return keys[0][1];
      for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i], b = keys[i + 1];
        if (tl <= b[0]) {
          const u = (FIG.EASE[b[2]] || E)(clamp((tl - a[0]) / Math.max(b[0] - a[0], 1e-6), 0, 1));
          return Array.isArray(a[1]) ? V.vlerp(a[1], b[1], u) : a[1] + (b[1] - a[1]) * u;
        }
      }
      return keys[keys.length - 1][1];
    };
  };
  /* the follow item an actor holds in hand h (or of a kind) */
  G.itemOf = (A, pred) => (A.items || []).find((it) => it && it.follow && pred(it));
  window.GRIP = G;
  if (window.MOVES) window.MOVES.GRIP = G;
})();
