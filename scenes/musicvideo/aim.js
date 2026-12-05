/* FIGURE attention, 2026-12-04. Pure stage-frame overlays; see FIGURE-AIM.md. */
(function (F) {
  'use strict';
  if (!F || !F.solve) throw new Error('aim.js: load figure.js first');
  const V = F.U.v, B = F.BONES, L = F.LIMITS, clamp = F.U.clamp;
  const lim = (x, r) => clamp(x, r[0], r[1]);
  const wrap = x => x - 2 * Math.PI * Math.round(x / (2 * Math.PI));
  const weight = o => clamp(o.weight === undefined ? 1 : o.weight);
  const copy = p => { // Preserve arbitrary scene metadata, and never share writable nested data.
    if (Array.isArray(p)) return p.map(copy);
    if (p && typeof p === 'object') return Object.fromEntries(Object.entries(p).map(([k, v]) => [k, copy(v)]));
    return p;
  };
  const point = t => {
    if (!Array.isArray(t) || t.length !== 3 || !t.every(Number.isFinite)) throw new TypeError('aim target must be finite [x,y,z]');
    return t;
  };
  const angle = (a, b) => Math.acos(clamp(V.dot(V.norm(a), V.norm(b)), -1, 1));
  function frame(R, twist) {
    const d = twist - lim(R.pose.spine.twist, L.twist), rot = v => V.rotY(v, d);
    return { up: rot(R.spineUp), right: rot(R.chestRight), fwd: rot(R.chestFwd),
      neck: V.add(R.waist, rot(V.sub(R.neck, R.waist))), yaw: R.yawH + twist };
  }
  function head(Q, nod, turn, tilt, hs) {
    let up = V.rot(Q.up, Q.right, -nod);
    up = V.rot(up, Q.fwd, tilt);
    const fwd = V.rot(V.rot(Q.fwd, Q.right, -nod), Q.up, -turn);
    const top = V.addk(Q.neck, V.norm(V.add(Q.up, up)), B.neck);
    return { at: V.addk(V.addk(top, up, B.headR * hs * 0.74), fwd, 0.012 * hs), fwd };
  }
  // Invert the solver's chest-frame nod/turn, correcting for the moving head centre.
  function fit(R, t, tw, hs) {
    const Q = frame(R, tw), tilt = lim(R.pose.head.tilt, L.tilt);
    let nod = lim(R.pose.head.nod, L.nod), turn = lim(R.pose.head.turn, L.turn), H;
    for (let i = 0; i < 10; i++) {
      H = head(Q, nod, turn, tilt, hs);
      const d = V.sub(t, H.at), x = V.dot(d, Q.fwd), z = V.dot(d, Q.right), y = V.dot(d, Q.up);
      turn = lim(Math.atan2(z, x), L.turn);
      nod = lim(Math.atan2(-y, x * Math.cos(turn) + z * Math.sin(turn)), L.nod);
    }
    H = head(Q, nod, turn, tilt, hs);
    return { tw, nod, turn, error: angle(H.fwd, V.sub(t, H.at)) };
  }
  function look(R, t, o) {
    const tw0 = lim(R.pose.spine.twist, L.twist), body = clamp(o.body === undefined ? 1 : o.body);
    let lo = tw0 + body * (L.twist[0] - tw0), hi = tw0 + body * (L.twist[1] - tw0);
    const h = V.sub(t, R.head);
    let yaw = wrap(Math.atan2(h[2], h[0]) - R.yawC);
    // A rear dead zone chooses the right-hand route consistently, even on a loop seam.
    if (Math.abs(yaw) > Math.PI - 0.15) { yaw = Math.abs(yaw); lo = Math.max(lo, tw0); }
    // Head leads the first 0.65 rad. Chest gradually follows; enough to respect head limits.
    const follow = Math.sign(yaw) * Math.max(0, (Math.abs(yaw) - 0.65) * 0.55, Math.abs(yaw) - L.turn[1]);
    const preferred = clamp(tw0 + follow, lo, hi), hs = o.style && (o.style.head || (o.style.glass ? 1.22 : 1)) || 1;
    let best = fit(R, t, preferred, hs);
    if (best.error > 0.002 && hi > lo) {
      // Only difficult tilted / saturated poses need the bounded one-dimensional search.
      const score = q => q.error + 0.0001 * Math.abs(q.tw - preferred) + 0.00001 * (hi - q.tw);
      const n = 16, step = (hi - lo) / n;
      for (let i = 0; i <= n; i++) { const q = fit(R, t, lo + step * i, hs); if (score(q) < score(best)) best = q; }
      let a = Math.max(lo, best.tw - step), b = Math.min(hi, best.tw + step);
      for (let i = 0; i < 18; i++) {
        const x = fit(R, t, a + (b - a) / 3, hs), y = fit(R, t, b - (b - a) / 3, hs);
        if (score(x) < score(best)) best = x;
        if (score(y) < score(best)) best = y;
        if (score(x) < score(y)) b = y.tw; else a = x.tw;
      }
    }
    return { ...best, cone: { twist: [tw0 + body * (L.twist[0] - tw0), hi], turn: L.turn.slice(), nod: L.nod.slice() } };
  }
  const shoulder = (Q, side, p) => V.addk(V.addk(Q.neck, Q.up, -B.shDrop + 0.012 * p.shrug), Q.right, side * B.shW);
  function armRecord(p, key, Q, sh, el, wr) {
    const axis = V.norm(V.sub(wr, sh)), off = V.sub(el, sh);
    const pole = V.sub(off, V.mul(axis, V.dot(off, axis)));
    p[key] = { ...p[key], ik: wr, from: 'floor', w: 1, elbow: V.rotY(V.norm(pole), -Q.yaw) };
  }
  // Carry the source arms with the chest, including source IK and partially weighted IK.
  function carryArms(p, R, Q) {
    for (const [key, side] of [['armL', -1], ['armR', 1]]) {
      const a = R[key], sh = shoulder(Q, side, p), d = Q.yaw - R.yawC;
      armRecord(p, key, Q, sh, V.add(sh, V.rotY(V.sub(a.el, a.sh), d)), V.add(sh, V.rotY(V.sub(a.wrist, a.sh), d)));
    }
  }
  function mixArm(a, b, w, yaw) {
    // Blend in chest-frame swing/spread coordinates. Unwind source elbow roll toward
    // natural flexion in the first half, then introduce the destination roll. This
    // avoids the shortest orientation path through a backward cross-body elbow.
    const describe = A => {
      const u = V.norm(V.sub(A.el, A.sh)), f = V.norm(V.sub(A.wrist, A.el));
      const local = V.rotY(u, -yaw), swing = Math.atan2(local[0], -local[1]);
      const spread = Math.asin(clamp(local[2], -1, 1)), bend = angle(u, f);
      const tangent = V.rotY([Math.cos(swing), Math.sin(swing), 0], yaw);
      const perp = V.sub(f, V.mul(u, V.dot(u, f)));
      const flex = V.len(perp) > 1e-8 ? V.norm(perp) : tangent;
      const roll = Math.atan2(V.dot(u, V.cross(tangent, flex)), V.dot(tangent, flex));
      return { swing, spread, bend, roll };
    };
    const x = describe(a), y = describe(b), sm = F.U.smooth;
    const travel = sm(w);
    const swing = x.swing + wrap(y.swing - x.swing) * travel;
    const spread = x.spread + (y.spread - x.spread) * travel;
    const u = V.rotY([Math.sin(swing) * Math.cos(spread), -Math.cos(swing) * Math.cos(spread), Math.sin(spread)], yaw);
    const tangent = V.rotY([Math.cos(swing), Math.sin(swing), 0], yaw);
    const roll = x.roll * (1 - sm(w / 0.5)) + y.roll * sm((w - 0.5) / 0.5);
    const flex = V.rot(tangent, u, roll), bend = x.bend + (y.bend - x.bend) * sm(w);
    const el = V.addk(a.sh, u, B.upper);
    return { el, wrist: V.addk(el, V.add(V.mul(u, Math.cos(bend)), V.mul(flex, Math.sin(bend))), B.fore) };
  }
  function apply(pose, lookTarget, pointSpec, o = {}) {
    const p = copy(F.complete(pose)), w = weight(o);
    if (lookTarget != null) point(lookTarget);
    if (pointSpec) { point(pointSpec.target); if (!['L', 'R'].includes(pointSpec.side)) throw new TypeError('point side must be L or R'); }
    if (!w || (lookTarget == null && !pointSpec)) return p;
    const R = F.solve(p, o.style), diagnostics = {};
    if (lookTarget != null && V.len(V.sub(lookTarget, R.head)) > 1e-8) {
      const aim = look(R, lookTarget, o);
      p.spine.twist = lim(p.spine.twist, L.twist) + (aim.tw - lim(p.spine.twist, L.twist)) * w;
      p.head.nod = lim(p.head.nod, L.nod) + (aim.nod - lim(p.head.nod, L.nod)) * w;
      p.head.turn = lim(p.head.turn, L.turn) + (aim.turn - lim(p.head.turn, L.turn)) * w;
      diagnostics.look = { error: aim.error, outOfReach: aim.error > 5 * Math.PI / 180, cone: aim.cone };
    }
    const Q = frame(R, lim(p.spine.twist, L.twist));
    if (Math.abs(Q.yaw - R.yawC) > 1e-12) carryArms(p, R, Q);
    if (pointSpec) {
      const side = pointSpec.side === 'L' ? -1 : 1, key = 'arm' + pointSpec.side;
      const sh = shoulder(Q, side, p), delta = V.sub(pointSpec.target, sh), length = V.len(delta);
      if (length > 1e-8) {
        const d = V.mul(delta, 1 / length), local = V.rotY(d, -Q.yaw), swing = Math.atan2(local[0], -local[1]);
        const pole = V.rotY([-Math.cos(swing), -Math.sin(swing), side * 0.35], Q.yaw);
        // Virtual forearm includes the wrist-to-hand offset, making the HAND exactly collinear.
        const total = B.upper + B.fore + F.HAND;
        const reach = pointSpec.reach === 'touch'
          ? clamp(length, Math.abs(B.upper-B.fore-F.HAND)+1e-6, total-1e-6)/total
          : clamp(pointSpec.reach === undefined ? 0.95 : pointSpec.reach, 0.35, 0.999);
        const hand = V.addk(sh, d, reach * (B.upper + B.fore + F.HAND));
        const ik = F.ik(sh, hand, B.upper, B.fore + F.HAND, pole);
        const wr = V.addk(ik.mid, V.norm(V.sub(ik.end, ik.mid)), B.fore);
        const original = R[key], dy = Q.yaw - R.yawC;
        const a = { sh, el: V.add(sh, V.rotY(V.sub(original.el, original.sh), dy)), wrist: V.add(sh, V.rotY(V.sub(original.wrist, original.sh), dy)) };
        const mix = w === 1 ? { el: ik.mid, wrist: wr } : mixArm(a, { sh, el: ik.mid, wrist: wr }, w, Q.yaw);
        armRecord(p, key, Q, sh, mix.el, mix.wrist);
        if (w >= 0.5) { p[key].hand = 'point'; p[key].fingers = V.rotY(d, -Q.yaw); }
        diagnostics.point = { reach, warning: local[2] * side < -0.25 ? 'across-body: check shoulder clearance' : local[0] < -0.35 ? 'behind-body: turn the stance before pointing' : null };
        if(pointSpec.reach==='touch')Object.assign(diagnostics.point,{outOfReach:Math.abs(length-reach*total)>1e-5,distance:Math.abs(length-reach*total)});
      } else {
        diagnostics.point = { warning: 'target coincides with shoulder; source arm retained' };
        if(pointSpec.reach==='touch')Object.assign(diagnostics.point,{outOfReach:true,distance:V.len(V.sub(R[key].hand,sh))});
      }
    }
    p.meta = { ...(p.meta || {}), aim: diagnostics };
    return p;
  }
  F.lookAt = (pose, target, o = {}) => apply(pose, target, null, o);
  F.pointAt = (pose, side, target, o = {}) => apply(pose, null, { side, target, reach: o.reach }, o);
  F.aimWeight = (beat, spec = {}) => {
    const from = spec.from === undefined ? -Infinity : spec.from, to = spec.to === undefined ? Infinity : spec.to;
    if (to < from) throw new RangeError('aim to must be >= from');
    if (beat < from || beat > to) return 0;
    const ease = Math.max(0, spec.ease === undefined ? 0.5 : spec.ease);
    if (!ease) return 1;
    return F.U.smooth((beat - from) / ease) * F.U.smooth((to - beat) / ease);
  };
  F.aim = (poseFn, spec = {}) => (u, o = {}) => {
    const pose = poseFn(u, o), beat = o.beat === undefined ? u : o.beat;
    const w = F.aimWeight(beat, spec) * weight(spec);
    if (!w) return copy(F.complete(pose)); // Do not evaluate targets outside the envelope.
    const target = t => typeof t === 'function' ? t(beat) : t;
    return apply(pose, spec.look == null ? null : target(spec.look),
      spec.point ? { ...spec.point, target: target(spec.point.target) } : null, { ...spec, weight: w });
  };
  // A solved stage pose already includes root translation/yaw. Do not add the root a second time.
  F.headTarget = (pose, o = {}) => (o.rig || F.solve(pose, o.style)).head.slice();
  // crowdState.origin, face and size transform LOCAL solved joints into the shared stage.
  F.personTarget = (person, beat, o = {}) => {
    if (!F.crowdState) throw new Error('personTarget needs crowd.js; use headTarget for a stage pose');
    const state = o.state || F.crowdState(person, beat);
    if (!state || !state.pose) throw new TypeError('personTarget needs one person, not a pair entry');
    const R = o.rig || F.solve(state.pose, o.style || F.style(person.style));
    return V.add(state.origin, V.mul(V.rotY(R.head, state.face), state.size));
  };
})(window.FIGURE);
