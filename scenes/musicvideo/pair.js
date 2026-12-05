/* scenes/musicvideo/pair.js [FIGURE pairs, Claude, 2026-12-04]: TWO-PERSON ("pair") MOVES for FIGURE: a handshake, a
   high five, a fist bump, a hug, an object handed over. Two people face each other and their hands (or a prop) really
   meet, locked to the beat. Loaded after figure.js; it extends window.FIGURE and changes nothing in it. The contract is
   FIGURE-PAIRS.md in the lab root; the moves are pairs/<name>.js, listed in pairs/index.js.

   The convention. A pair move is a normal FIGURE.define(name, spec) with
     spec.pair = {gap}     the distance between the two people's anchors (units); the two face each other
     spec.meet = [...]     optional contact checks {a: joint, b: joint, from: u0, to: u1, tol, off, why} (FIGURE.checkPair)
   Its pose(u, o) returns person B's pose when o.role === 'b', else person A's. Each pose is in its own person's floor
   frame, x forward = toward the partner. FIGURE.pose, FIGURE.check and FIGURE.sync work on it as on any move.

   Frames. The STAGE frame has its origin on the floor midway between the two anchors. A stands at stage (-gap/2, 0)
   facing stage +x; B at (+gap/2, 0) facing -x, so B's right is stage -z. A point (x, y, z) in A's floor frame is
   (gap - x, y, -z) in B's: FIGURE.partner(p, gap) converts either way (it is its own inverse).

   API (pure functions; nothing is kept between frames):
     FIGURE.partner(p, gap)                 a point in one partner's floor frame -> the other's
     FIGURE.pairStage(p, role, gap)         a point in a person's floor frame -> the stage frame (pairLocal: back)
     FIGURE.pairJoint(R, name, build)       F.jointPt plus contact points: palmR, knuckR, chest, back, bladeL, ...
     FIGURE.torsoPoint(R, level, ang, out)  a point on the trunk's surface (the drawn shape), pushed `out` off it
     FIGURE.reach(p, arm, pt, at)           aim an arm so its fist / palm / knuckles land exactly on pt
     FIGURE.pairPoses(name, phase, opts)    -> {a, b, phase, gap}: both poses at one phase (or a beat context)
     FIGURE.pairViews(view, gap, o)         -> [viewA, viewB] for one shared camera (o: x, z, turn)
     FIGURE.drawPair(ctx, name, phase, styles, view, o)  draws both -> {a, b, views, poses, order, patched}
     FIGURE.checkPair(name, o)              FIGURE.check for both roles, every meet contact, and the clash measures
     FIGURE.pairList()                      the registered pair moves
     FIGURE.loadPairs(base)                 loads pairs/index.js and every file it lists (a Promise) */
(function () {
  'use strict';
  const root = typeof window !== 'undefined' ? window : globalThis;
  const F = root.FIGURE;
  if (!F || !F.define || !F.solve) throw new Error('pair.js: load scenes/musicvideo/figure.js first');
  const U = F.U, V = U.v, B = F.BONES, TAU = U.TAU;
  F.PAIR_VERSION = '1.0 (2026-12-04)';

  /* ================================================================================== frames */
  /* a point in one partner's floor frame -> the other's (its own inverse) */
  F.partner = (p, gap) => [gap - p[0], p[1], -p[2]];
  /* a direction in one partner's floor frame -> the other's */
  F.partnerDir = (d) => [-d[0], d[1], -d[2]];
  /* a person's floor frame -> the stage frame (origin midway between the anchors), and back */
  F.pairStage = (p, role, gap) => (role === 'b' ? [gap / 2 - p[0], p[1], -p[2]] : [p[0] - gap / 2, p[1], p[2]]);
  F.pairLocal = (s, role, gap) => (role === 'b' ? [gap / 2 - s[0], s[1], -s[2]] : [s[0] + gap / 2, s[1], s[2]]);
  /* the role in a move's opts ('a' unless o.role is 'b'), the gap of a pair move (opts.gap overrides spec.pair.gap) */
  F.pairRole = (o) => (o && o.role === 'b' ? 'b' : 'a');
  F.pairGap = (name, opts) => {
    const M = typeof name === 'string' ? F.moves[name] : name;
    return (opts && opts.gap) || (M && M.pair && M.pair.gap) || 0.5;
  };
  /* the builds drawPair passes in opts.builds ([A's, B's]); 'self' or 'partner' for the role in o (1 when absent) */
  F.pairBuild = (o, who = 'partner') => {
    const b = (o && o.builds) || [1, 1], me = F.pairRole(o) === 'b' ? 1 : 0;
    return (who === 'self' ? b[me] : b[1 - me]) || 1;
  };
  F.pairList = () => F.list().filter((n) => F.moves[n] && F.moves[n].pair);

  /* ================================================================================== the trunk's surface */
  /* the trunk's cross-sections exactly as FIGURE.draw builds its outline: centre (on the spine), TORSO entry, yaw */
  const LV = [
    [(R) => V.addk(R.pelvis, R.spineLow, -0.045), 'crotch', (R) => R.yawH],
    [(R) => V.addk(R.pelvis, R.spineLow, 0.005), 'hips', (R) => R.yawH],
    [(R) => R.waist, 'waist', (R) => R.yawH + R.pose.spine.twist * 0.45],
    [(R) => V.addk(R.waist, R.spineUp, 0.09), 'chest', (R) => R.yawH + R.pose.spine.twist * 0.85],
    [(R) => V.addk(R.neck, R.spineUp, -0.024), 'shoulder', (R) => R.yawC],
    [(R) => V.addk(R.neck, R.spineUp, 0.006), 'top', (R) => R.yawC],
  ];
  F.TORSO_LEVELS = LV.map((l) => l[1]);
  /* the six cross-sections of a rig: {key, c (the ellipse's centre), hd (half depth), hw (half width), yaw, fwd, right}.
     A cross-section is a level ellipse around c, as the drawing's outline assumes. build scales hd and hw */
  F.torsoLevels = function (R, build = 1) {
    const br = (R.pose && R.pose.breath) || 0;
    return LV.map(([cf, key, yf]) => {
      let hd = F.TORSO[key][0], hw = F.TORSO[key][1], fo = F.TORSO[key][2];
      if (key === 'chest') { hd *= 1 + 0.06 * br; hw *= 1 + 0.03 * br; fo += 0.004 * br; }
      const yaw = yf(R), fwd = V.rotY([1, 0, 0], yaw);
      return { key, c: V.addk(cf(R), fwd, fo), hd: hd * build, hw: hw * build, yaw, fwd, right: V.rotY([0, 0, 1], yaw) };
    });
  };
  /* a point on the trunk's surface: level (0 crotch .. 5 top; fractions blend, or a name), ang around the spine (0 = the
     front, pi/2 = its right, pi = the back, -pi/2 = its left), pushed `out` units off the surface along its normal */
  F.torsoPoint = function (R, level, ang, out = 0, build = 1, levels) {
    const L = levels || F.torsoLevels(R, build);
    let li = typeof level === 'string' ? F.TORSO_LEVELS.indexOf(level) : level;
    if (!(li >= 0)) li = 3;
    li = U.clamp(li, 0, 5);
    const i = Math.min(4, Math.floor(li)), t = li - i, A = L[i], Bv = L[i + 1];
    const c = V.lerp(A.c, Bv.c, t), hd = U.lerp(A.hd, Bv.hd, t), hw = U.lerp(A.hw, Bv.hw, t), yaw = U.lerp(A.yaw, Bv.yaw, t);
    const fwd = V.rotY([1, 0, 0], yaw), rgt = V.rotY([0, 0, 1], yaw), ca = Math.cos(ang), sa = Math.sin(ang);
    const p = V.addk(V.addk(c, fwd, hd * ca), rgt, hw * sa);
    if (!out) return p;
    const n = V.norm(V.addk(V.mul(fwd, ca / hd), rgt, sa / hw));
    return V.addk(p, n, out);
  };
  /* the signed distance from a point (the person's own floor frame) to the trunk's surface (- inside), measured across
     the cross-section at the point's height. Infinity above the shoulders' top or below the crotch */
  F.torsoDist = function (L, p) {
    let best = Infinity;
    for (let i = 0; i < 5; i++) {
      const A = L[i], Bv = L[i + 1], ab = V.sub(Bv.c, A.c), l2 = V.dot(ab, ab);
      const t = l2 > 1e-12 ? V.dot(V.sub(p, A.c), ab) / l2 : 0;
      if (t < -1e-6 || t > 1 + 1e-6) continue;
      const tt = U.clamp(t), c = V.addk(A.c, ab, tt), yaw = U.lerp(A.yaw, Bv.yaw, tt);
      const hd = U.lerp(A.hd, Bv.hd, tt), hw = U.lerp(A.hw, Bv.hw, tt);
      const d = V.sub(p, c), f = V.dot(d, V.rotY([1, 0, 0], yaw)), s = V.dot(d, V.rotY([0, 0, 1], yaw));
      const r = Math.hypot(f, s), q = Math.hypot(f / hd, s / hw);
      const dist = q < 1e-9 ? -Math.min(hd, hw) : r * (1 - 1 / q);
      if (dist < best) best = dist;
    }
    return best;
  };

  /* ================================================================================== contact points */
  /* a prop's point as figure.js resolves it (a joint name, [joint, offset], or [x, y, z] in its frame) */
  const propPoint = (R, p, frame) => {
    if (!p) return null;
    if (typeof p === 'string') return F.jointPt(R, p);
    if (typeof p[0] === 'string') return V.add(F.jointPt(R, p[0]), p[1] || [0, 0, 0]);
    if (frame === 'hip') return V.add(R.pelvis, V.rotY(p, R.yawH));
    if (frame === 'chest') return V.add(R.neck, V.rotY(p, R.yawC));
    return p;
  };
  /* named points on a rig (the person's floor frame), for hands to aim at and for meet checks. Everything
     FIGURE.jointPt knows, plus:
       palmL/R     the open hand's centre as drawn (the wrist + 1.5 x BONES.hand along the forearm)
       knuckL/R    the front of the fist (the knuckles)
       chest, back the sternum, the middle of the upper back;  belly: the front of the waist
       bladeL/R    the top of the back over the left / right shoulder blade (where a hug's upper hand rests)
       flankL/R    the side of the waist, just round towards the back (where a hug's lower hand rests)
       lowbackL/R  the lower back either side of the spine;  sideL/R: the ribs under the arm
       topL/R      the top of a shoulder
       prop0..9    the first point of one of the pose's props (pose.props[k]: a ball's centre, a stick's end)
     A trunk point takes "+d" to sit d units off the surface (where a hand resting there has its centre): 'bladeL+0.024' */
  const TRUNK = {
    chest: [3.3, 0], back: [3.3, Math.PI], belly: [2, 0],
    bladeL: [4.05, Math.PI + 0.698], bladeR: [4.05, Math.PI - 0.698],
    flankL: [2.21, -Math.PI / 2 - 0.145], flankR: [2.21, Math.PI / 2 + 0.145],
    lowbackL: [2.15, Math.PI + 0.5], lowbackR: [2.15, Math.PI - 0.5],
    sideL: [3.0, -Math.PI / 2], sideR: [3.0, Math.PI / 2],
  };
  F.PAIR_TRUNK = TRUNK;
  F.pairJoint = function (R, name, build = 1) {
    const m = /^([A-Za-z]+[0-9]?)(?:\+([0-9.]+))?$/.exec(name);
    if (!m) throw new Error('FIGURE.pairJoint: no point "' + name + '"');
    const key = m[1], off = m[2] ? +m[2] : 0;
    if (TRUNK[key]) return F.torsoPoint(R, TRUNK[key][0], TRUNK[key][1], off, build);
    const side = key.slice(-1), A = R['arm' + side];
    if (key === 'palmL' || key === 'palmR') return V.addk(A.wrist, A.dir, B.hand * 1.5 + off);
    if (key === 'knuckL' || key === 'knuckR') return V.addk(A.hand, A.dir, 0.024 + off);
    if (key === 'topL' || key === 'topR') return V.addk(A.sh, R.spineUp, 0.034 + off);
    const pm = /^prop([0-9])$/.exec(key);
    if (pm) {
      const prop = R.pose && R.pose.props && R.pose.props[+pm[1]];
      const it = prop && F.propItems(prop)[0];
      if (!it) throw new Error('FIGURE.pairJoint: the pose has no prop ' + pm[1]);
      const k0 = F.propPoints(it, !!prop.piece)[0];
      return propPoint(R, it[k0], it.frame);
    }
    return F.jointPt(R, key);
  };

  /* ================================================================================== aiming a hand */
  /* where on the hand a target lands: the fist's centre (the default), the open palm's centre, the knuckles, the wrist */
  F.HANDPOINT = { fist: F.HAND, hand: F.HAND, palm: B.hand * 1.5, knuck: F.HAND + 0.024, wrist: 0 };
  /* aim p[arm] (a floor-frame wrist target) so its hand point lands exactly on pt (floor frame). IK places the wrist,
     and the hand sits along the forearm, whose direction depends on the solution: so it solves a few times (each
     ~0.004 ms) until the wrist target settles. at: a FIGURE.HANDPOINT name or a distance past the wrist. Returns p */
  F.reach = function (p, arm, pt, at = 'fist', n = 3) {
    const off = typeof at === 'number' ? at : F.HANDPOINT[at] !== undefined ? F.HANDPOINT[at] : F.HAND;
    const A = p[arm];
    A.from = 'floor';
    if (A.w === undefined) A.w = 1;
    let R = F.solve(p), dir = V.norm(V.sub(pt, R[arm].el));
    for (let i = 0; i < n; i++) {
      A.ik = V.addk(pt, dir, -off);
      R = F.solve(p);
      dir = R[arm].dir;
    }
    A.ik = V.addk(pt, dir, -off);
    return p;
  };

  /* ================================================================================== both poses, both views */
  F.pairPoses = function (name, phase, opts = {}) {
    const M = F.moves[name];
    if (!M || !M.pair) throw new Error('FIGURE.pairPoses: "' + name + '" is not a pair move (pair moves: ' + F.pairList().join(', ') + ')');
    const ph = phase && typeof phase === 'object' ? F.sync(phase, M, opts) : (Number.isFinite(phase) ? phase : 0);
    return {
      a: F.pose(name, ph, Object.assign({}, opts, { role: 'a' })),
      b: F.pose(name, ph, Object.assign({}, opts, { role: 'b' })),
      phase: ph, gap: F.pairGap(M, opts),
    };
  };
  /* the views of A and B for one shared camera. view = the stage view {x, y, h, angle, dir, tilt}: (x, y) is the screen
     point of the stage origin (the floor between them). o.x, o.z move the pair's centre on the stage (units); o.turn
     turns the pair on the floor (radians, + turns A to its right). Each view has .depth (its anchor's, larger = farther)
     and .role. follow is always off: a pair stands where it is put */
  F.pairViews = function (view, gap, o = {}) {
    const t = o.turn || 0, cx = o.x || 0, cz = o.z || 0, base = Object.assign({}, view, { follow: false });
    const a = V.rotY([-gap / 2, 0, 0], t), b = V.rotY([gap / 2, 0, 0], t);
    const vA = F.place(base, cx + a[0], cz + a[2], t), vB = F.place(base, cx + b[0], cz + b[2], t + Math.PI);
    vA.role = 'a'; vB.role = 'b';
    return [vA, vB];
  };
  /* the stage projector of a pair (stage point -> [screen x, screen y, depth]), for floors, rings and labels */
  F.pairProjector = function (view, o = {}) {
    const Vw = F.view(Object.assign({}, view, { follow: false })), X = F.projector(Vw), t = o.turn || 0, cx = o.x || 0, cz = o.z || 0;
    const f = (s) => { const r = V.rotY(s, t); return X([cx + r[0], s[1], cz + r[2]]); };
    f.px = X.px; f.view = Vw;
    return f;
  };

  /* ================================================================================== drawing */
  /* FIGURE.draw sorts one figure's parts by depth; two figures can interleave (a hand in front of the partner's
     back, the partner's arm behind one's own chest), which no whole-figure order gets right. drawPair:
       1. draws both ground shadows first (so one person's shadow never darkens the other's shoes),
       2. draws the two bodies, the farther first (by anchor depth; side-on, by which one's overlapping parts are nearer),
       3. PATCHES: it cuts both bodies into pieces (limb halves, hands, trunk bands, neck, head, props), finds where a
          piece of one overlaps a piece of the other on screen, and wherever the order of step 2 puts the farther piece
          on top, repaints the nearer piece's whole figure clipped to that piece (its rim included), farther first.
          Pieces of one figure that come one after another share one repaint (the clip is their union).
     The repaints reuse FIGURE.draw, so the look is the core's; a repainted piece's 1-2 px edge darkening doubles. A pair
     costs about 0.25-0.4 ms to draw; the hug's 2-7 repaints add about 0.5-0.7 ms (headless Chromium, 2026-12-04). */
  const capsulePath = (ctx, a, b, ra, rb) => F.draw2d.capsule(ctx, a, b, ra, rb);
  /* the core's ground shadow (figure.js groundShadow), drawn on its own so both shadows go under both bodies */
  function groundShadow(ctx, R, X, S) {
    if (!(S.shadow > 0.01)) return;
    const px = X.px, feet = [R.legL, R.legR];
    const lowY = Math.min(...feet.map((f) => Math.min(f.heel[1], f.toe[1], f.ball[1])));
    const cx = (feet[0].ball[0] + feet[1].ball[0] + feet[0].heel[0] + feet[1].heel[0]) / 4, cz = (feet[0].ball[2] + feet[1].ball[2]) / 2;
    const c = X([cx * 0.5 + R.pelvis[0] * 0.5, 0, cz * 0.5 + R.pelvis[2] * 0.5]);
    const spread = Math.abs(X(feet[0].ball)[0] - X(feet[1].ball)[0]) / px;
    const fade = U.clamp(1 - Math.max(0, lowY) / 0.45);
    const rx = (0.17 + spread * 0.4) * px * (1 - 0.3 * (1 - fade)), ry = rx * (0.16 + 0.6 * X.view.st);
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, U.rgba(S.shadowCol, S.shadow * fade)); g.addColorStop(0.6, U.rgba(S.shadowCol, S.shadow * fade * 0.55)); g.addColorStop(1, U.rgba(S.shadowCol, 0));
    ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
    for (const f of feet) {
      const h = Math.min(f.heel[1], f.ball[1], f.toe[1]);
      const a = S.shadow * 0.9 * U.clamp(1 - h / 0.05);
      if (a <= 0.01) continue;
      const p = X([(f.heel[0] + f.toe[0]) / 2, 0, (f.heel[2] + f.toe[2]) / 2]), r2 = 0.075 * px;
      ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, 0.22 + 0.6 * X.view.st);
      const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, r2);
      g2.addColorStop(0, U.rgba(S.shadowCol, a)); g2.addColorStop(1, U.rgba(S.shadowCol, 0));
      ctx.fillStyle = g2; ctx.fillRect(-r2, -r2, 2 * r2, 2 * r2); ctx.restore();
    }
  }
  /* a figure cut into screen pieces: {fig, key, a, b ([x, y, stage depth]), ra, rb (px)} */
  function piecesOf(fig, R, S, X, depth0, pose) {
    const px = X.px, th = Math.pow(S.build || 1, 0.7), out = [], T = F.THICK, Vw = X.view;
    const P = (q) => { const s = X(q); return [s[0], s[1], s[2] + depth0]; };
    const cap = (key, a3, b3, ra, rb, split = 1, k = th) => {
      for (let i = 0; i < split; i++) {
        out.push({ fig, key: split > 1 ? key + i : key, a: P(V.lerp(a3, b3, i / split)), b: P(V.lerp(a3, b3, (i + 1) / split)),
          ra: U.lerp(ra, rb, i / split) * px * k, rb: U.lerp(ra, rb, (i + 1) / split) * px * k });
      }
    };
    for (const s of ['L', 'R']) {
      const Lg = R['leg' + s], A = R['arm' + s], shape = (pose['arm' + s] && pose['arm' + s].hand) || 'fist';
      cap('thigh' + s, Lg.hip, Lg.knee, T.thigh[0], T.thigh[1], 2);
      cap('shin' + s, Lg.knee, Lg.ankle, T.shin[0], T.shin[1], 2);
      cap('foot' + s, V.addk(Lg.heel, Lg.nd, -T.shoe), V.addk(Lg.toe, Lg.tn, -T.shoe * 0.3), T.shoe, T.shoe * 0.75);
      cap('upper' + s, A.sh, A.el, T.upper[0], T.upper[1], 2);
      cap('fore' + s, A.el, A.wrist, T.fore[0], T.fore[1], 2);
      const tip = shape === 'open' ? V.addk(A.wrist, A.dir, B.hand * 1.5) : shape === 'point' ? V.addk(A.hand, A.dir, 0.058) : A.hand;
      cap('hand' + s, A.wrist, tip, T.hand * 0.8, T.hand * (shape === 'point' ? 0.4 : 1));
    }
    /* the trunk: band by band between the cross-sections, each as wide on screen as the drawing makes it */
    const L = F.torsoLevels(R, 1), bd = S.build || 1;
    const w = L.map((l) => Math.hypot(l.hd * Math.cos(Vw.yaw + l.yaw), l.hw * Math.sin(Vw.yaw + l.yaw)) * bd);
    for (let i = 0; i < 5; i++) cap('trunk' + i, L[i].c, L[i + 1].c, w[i], w[i + 1], 1, 1);
    cap('neck', R.neck, R.neckTop, T.neck, T.neck * 0.92);
    cap('head', R.head, R.head, R.headR * 1.09, R.headR * 1.09, 1, 1);
    /* props drawn with this figure: a ball, a box, a stick ... as a capsule or a sphere around its points */
    (pose.props || []).forEach((prop, i) => F.mapProp(prop, (it, peer, names) => {
      if (!it || (!prop.piece && !F.PROPS[it.type])) return it;
      const pts = names.map((k) => propPoint(R, it[k], it.frame)).filter(Boolean);
      if (!pts.length) return;
      const r = it.type === 'box' ? 0.5 * Math.max(...(it.size || [0.3, 0.2, 0.3])) : it.r || (it.type === 'bar' ? 0.011 : 0.04);
      cap('prop' + i, pts[0], pts[pts.length - 1], r, r, 1, 1);
      return it;
    }));
    return out;
  }
  /* the closest points of two 2D segments: {s, t, d} */
  function closest2(a0, a1, b0, b1) {
    const ux = a1[0] - a0[0], uy = a1[1] - a0[1], vx = b1[0] - b0[0], vy = b1[1] - b0[1], wx = a0[0] - b0[0], wy = a0[1] - b0[1];
    const a = ux * ux + uy * uy, b = ux * vx + uy * vy, c = vx * vx + vy * vy, d = ux * wx + uy * wy, e = vx * wx + vy * wy;
    let s, t;
    const D = a * c - b * b;
    if (a < 1e-9 && c < 1e-9) { s = 0; t = 0; }
    else if (a < 1e-9) { s = 0; t = U.clamp(e / c); }
    else if (c < 1e-9) { t = 0; s = U.clamp(-d / a); }
    else {
      s = D > 1e-9 ? U.clamp((b * e - c * d) / D) : 0;
      t = (b * s + e) / c;
      if (t < 0) { t = 0; s = U.clamp(-d / a); } else if (t > 1) { t = 1; s = U.clamp((b - d) / a); }
    }
    const dx = wx + s * ux - t * vx, dy = wy + s * uy - t * vy;
    return { s, t, d: Math.hypot(dx, dy) };
  }
  /* every overlap between a piece of figure 0 and a piece of figure 1, with which one is nearer there */
  function overlaps(P0, P1) {
    const out = [];
    for (const p of P0) for (const q of P1) {
      const c = closest2(p.a, p.b, q.a, q.b);
      const rp = U.lerp(p.ra, p.rb, c.s), rq = U.lerp(q.ra, q.rb, c.t);
      if (c.d >= rp + rq - 0.75) continue;
      const dp = U.lerp(p.a[2], p.b[2], c.s), dq = U.lerp(q.a[2], q.b[2], c.t);
      if (Math.abs(dp - dq) < 0.002) continue;               // too close to call: leave it to the base order
      out.push({ p, q, near: dp < dq ? p : q, far: dp < dq ? q : p });
    }
    return out;
  }
  /* which pieces to repaint, in order (farther first), so that every overlap shows the nearer piece on top */
  function patchList(E, front) {
    const need = new Set();
    for (const e of E) if (e.near.fig !== front) need.add(e.near);      // a back-figure piece in front of the front one
    for (let guard = 0, changed = true; changed && guard < 8; guard++) {
      changed = false;
      for (const e of E) if (need.has(e.far) && !need.has(e.near)) { need.add(e.near); changed = true; }
    }
    const list = [...need], after = new Map(list.map((p) => [p, new Set()])), deg = new Map(list.map((p) => [p, 0]));
    for (const e of E) if (need.has(e.near) && need.has(e.far) && !after.get(e.far).has(e.near)) { after.get(e.far).add(e.near); deg.set(e.near, deg.get(e.near) + 1); }
    const mean = (p) => (p.a[2] + p.b[2]) / 2, out = [], left = new Set(list);
    while (left.size) {
      let pick = null;
      for (const p of left) if (deg.get(p) === 0 && (!pick || mean(p) > mean(pick))) pick = p;
      if (!pick) for (const p of left) if (!pick || mean(p) > mean(pick)) pick = p;   // a cycle: the farthest goes first
      left.delete(pick); out.push(pick);
      for (const q of after.get(pick)) deg.set(q, deg.get(q) - 1);
    }
    return out;
  }
  /* FIGURE.drawPair(ctx, name, phase, styles, view, o)
       phase   cycles, or the beat context b (both roles share one phase)
       styles  [A's, B's], each anything FIGURE.style takes (a look name, a style, [name, overrides]); anything that is
               not a 2-item array is used for both (so to give both one [name, overrides] look, pass it twice). Both
               are drawn at size 1: a pair move's contacts are measured for two people of the same size (FIGURE-PAIRS.md)
       view    the stage view: {x, y} is the screen point of the floor between them; h, angle, dir, tilt as FIGURE.draw
       o       {x, z, turn: the pair's place and turn on the stage; opts: the move's opts for both (seed ...); gap;
                patch: false to skip the overlap repaints; debug: bones over the figures}
     returns {a, b (FIGURE.draw's infos), views, poses, rigs, order ([back, front] as 0 = A, 1 = B), patched (the pieces
     repainted, 'a.foreR0' ...), repaints (how many clipped redraws that took), phase, gap} */
  F.drawPair = function (ctx, name, phase, styles, view, o = {}) {
    const M = F.moves[name];
    if (!M || !M.pair) throw new Error('FIGURE.drawPair: "' + name + '" is not a pair move (pair moves: ' + F.pairList().join(', ') + ')');
    const st = Array.isArray(styles) && styles.length === 2 ? styles : [styles, styles];
    const S = [0, 1].map((k) => Object.assign(F.style(st[k] === undefined || st[k] === null ? st[0] : st[k]), { size: 1 }));
    const opts = Object.assign({ builds: [S[0].build || 1, S[1].build || 1] }, o.opts || {});
    if (o.gap) opts.gap = o.gap;
    const PP = F.pairPoses(name, phase, opts), gap = PP.gap, poses = [PP.a, PP.b];
    const views = F.pairViews(view, gap, o);
    const R = poses.map((p, k) => F.solve(p, S[k]));
    const X = views.map((v, k) => F.projector(F.view(v), S[k]));
    const plain = S.map((s) => Object.assign({}, s, { shadow: 0 }));
    /* 1. both shadows under both bodies */
    for (let k = 0; k < 2; k++) {
      ctx.save(); if (S[k].alpha !== 1) ctx.globalAlpha *= S[k].alpha;
      groundShadow(ctx, R[k], X[k], S[k]); ctx.restore();
    }
    /* 2. the bodies, farther first */
    const pieces = [0, 1].map((k) => piecesOf(k, R[k], S[k], X[k], views[k].depth, poses[k]));
    const E = overlaps(pieces[0], pieces[1]);
    let order;
    if (Math.abs(views[0].depth - views[1].depth) > 0.03) order = views[0].depth > views[1].depth ? [0, 1] : [1, 0];
    else {
      let vote = 0;   // + : A's overlapping pieces are nearer more often, so A goes on top
      for (const e of E) vote += e.near.fig === 0 ? 1 : -1;
      order = vote > 0 ? [1, 0] : [0, 1];
    }
    const info = [null, null];
    for (const k of order) info[k] = F.draw(ctx, poses[k], plain[k], views[k]);
    /* 3. the patches */
    const patched = [];
    let repaints = 0;
    if (o.patch !== false && E.length) {
      const m = [0, 1].map((k) => Math.max(1.2, X[k].px * 0.0095 * (S[k].rimW || 1)) + 1.5);
      const list = patchList(E, order[1]);
      /* pieces of the same figure that come one after another share one repaint: the clip is the union of their
         capsules (all wound the same way), so the order between the two figures is kept and each edge is repainted once */
      for (let i = 0; i < list.length;) {
        let j = i;
        while (j < list.length && list[j].fig === list[i].fig) j++;
        const fig = list[i].fig;
        ctx.save(); ctx.beginPath();
        for (let k = i; k < j; k++) { const p = list[k]; capsulePath(ctx, p.a, p.b, p.ra + m[fig], p.rb + m[fig]); patched.push((fig ? 'b.' : 'a.') + p.key); }
        ctx.clip();
        F.draw(ctx, poses[fig], plain[fig], views[fig]);
        ctx.restore();
        repaints++;
        i = j;
      }
    }
    if (o.debug) for (let k = 0; k < 2; k++) F.debug(ctx, poses[k], plain[k], views[k]);
    return { a: info[0], b: info[1], views, poses, rigs: R, order, patched, repaints, phase: PP.phase, gap };
  };

  /* ================================================================================== checks */
  /* 3D closest distance between segments a0-a1 and b0-b1 (units) */
  function segDist3(a0, a1, b0, b1) {
    const u = V.sub(a1, a0), v = V.sub(b1, b0), w = V.sub(a0, b0);
    const a = V.dot(u, u), b = V.dot(u, v), c = V.dot(v, v), d = V.dot(u, w), e = V.dot(v, w);
    let s, t;
    const D = a * c - b * b;
    if (a < 1e-12 && c < 1e-12) { s = 0; t = 0; }
    else if (a < 1e-12) { s = 0; t = U.clamp(e / c); }
    else if (c < 1e-12) { t = 0; s = U.clamp(-d / a); }
    else {
      s = D > 1e-12 ? U.clamp((b * e - c * d) / D) : 0;
      t = (b * s + e) / c;
      if (t < 0) { t = 0; s = U.clamp(-d / a); } else if (t > 1) { t = 1; s = U.clamp((b - d) / a); }
    }
    return { s, t, d: V.len(V.sub(V.addk(a0, u, s), V.addk(b0, v, t))) };
  }
  /* a rig's limbs as 3D capsules in the stage frame: {key, a, b, ra, rb} */
  function limbsOf(R, role, gap, pose) {
    const T = F.THICK, S = (q) => F.pairStage(q, role, gap), out = [];
    for (const s of ['L', 'R']) {
      const A = R['arm' + s], Lg = R['leg' + s], shape = (pose['arm' + s] && pose['arm' + s].hand) || 'fist';
      const tip = shape === 'open' ? V.addk(A.wrist, A.dir, B.hand * 1.5) : A.hand;
      out.push({ key: 'upper' + s, arm: true, a: S(A.sh), b: S(A.el), ra: T.upper[0], rb: T.upper[1] });
      out.push({ key: 'fore' + s, arm: true, a: S(A.el), b: S(A.wrist), ra: T.fore[0], rb: T.fore[1] });
      out.push({ key: 'hand' + s, arm: true, hand: true, a: S(A.wrist), b: S(tip), ra: T.hand * 0.8, rb: T.hand * (shape === 'open' ? 0.92 : 1) });
      out.push({ key: 'thigh' + s, leg: true, a: S(Lg.hip), b: S(Lg.knee), ra: T.thigh[0], rb: T.thigh[1] });
      out.push({ key: 'shin' + s, leg: true, a: S(Lg.knee), b: S(Lg.ankle), ra: T.shin[0], rb: T.shin[1] });
      out.push({ key: 'foot' + s, leg: true, a: S(V.addk(Lg.heel, Lg.nd, -T.shoe)), b: S(V.addk(Lg.toe, Lg.tn, -T.shoe * 0.3)), ra: T.shoe, rb: T.shoe * 0.75 });
    }
    return out;
  }
  /* FIGURE.checkPair(name, o): what the eye would catch in a pair move.
       a, b     FIGURE.check of each role (slide, miss, kneeBack, elbowFwd, below, loop)
       meet     each spec.meet contact: {a, b, from, to, off, tol, worst, at, ok}: the farthest apart the two points get
                (stage frame, units) over the window from -> to (phases, wrapping past 1). With off (a hand on a ball: the
                ball's radius plus the hand's), worst is how far the distance strays from off
       pen      the deepest any arm (upper arm, forearm, hand) of one goes into the other's trunk or head (units)
       armX     the deepest an arm of one goes into an arm of the other, hands with hands left out (they are the contact)
       legX     the deepest a leg of one goes into a leg of the other
       body     the deepest the two trunks or heads go into each other
     o: {samples: 96 a cycle, cycles: 2, opts}. Returns {name, gap, ok, a, b, meet, pen, penAt, penWhat, armX, armXAt,
     armXWhat, legX, body, notes[]} */
  F.PAIR_LIMITS = { meet: 0.035, pen: 0.02, armX: 0.02, legX: 0.01, body: 0.03 };
  F.checkPair = function (name, o = {}) {
    const M = F.moves[name];
    if (!M || !M.pair) throw new Error('FIGURE.checkPair: "' + name + '" is not a pair move');
    const N = o.samples || 96, C = o.cycles || 2, opts = o.opts || {}, gap = F.pairGap(M, opts);
    const LIM = F.PAIR_LIMITS, bA = (opts.builds || [1, 1])[0] || 1, bB = (opts.builds || [1, 1])[1] || 1;
    const res = { name, gap, a: F.check(name, { samples: N, cycles: C, opts: Object.assign({}, opts, { role: 'a' }) }),
      b: F.check(name, { samples: N, cycles: C, opts: Object.assign({}, opts, { role: 'b' }) }),
      meet: [], pen: 0, penAt: null, penWhat: '', armX: 0, armXAt: null, armXWhat: '', legX: 0, legXAt: null, body: 0, bodyAt: null, notes: [] };
    const rigsAt = (u) => {
      const PP = F.pairPoses(name, u, opts);
      return { pa: PP.a, pb: PP.b, A: F.solve(PP.a), B: F.solve(PP.b) };
    };
    /* the contacts */
    for (const c of M.meet || []) {
      const tol = c.tol === undefined ? LIM.meet : c.tol, span = c.to >= c.from ? c.to - c.from : c.to + 1 - c.from;
      const n = Math.max(2, Math.ceil(span * N));
      let worst = 0, at = c.from;
      for (let i = 0; i <= n; i++) {
        const u = c.from + span * i / n, K = rigsAt(u);
        const pa = F.pairStage(F.pairJoint(K.A, c.a, bA), 'a', gap), pb = F.pairStage(F.pairJoint(K.B, c.b, bB), 'b', gap);
        const d = Math.abs(V.len(V.sub(pa, pb)) - (c.off || 0));
        if (d > worst) { worst = d; at = +U.fract(u).toFixed(3); }
      }
      const r = { a: c.a, b: c.b, from: c.from, to: c.to, off: c.off || 0, tol, worst, at, ok: worst <= tol, why: c.why || '' };
      res.meet.push(r);
      if (!r.ok) res.notes.push('meet ' + c.a + '-' + c.b + ' (' + c.from + '..' + c.to + ') is ' + worst.toFixed(4) + ' apart at ' + at + ' (tol ' + tol + ')');
    }
    /* the clashes, over one cycle */
    for (let i = 0; i < N; i++) {
      const u = i / N, K = rigsAt(u);
      const LA = limbsOf(K.A, 'a', gap, K.pa), LB = limbsOf(K.B, 'b', gap, K.pb);
      const trunk = [F.torsoLevels(K.A, bA), F.torsoLevels(K.B, bB)], rig = [K.A, K.B], role = ['a', 'b'];
      const sides = [[LA, 1], [LB, 0]];
      for (const [limbs, other] of sides) {
        const Ro = rig[other], L = trunk[other], ro = role[other];
        const head = F.pairStage(Ro.head, ro, gap), hr = Ro.headR * 1.05;
        for (const l of limbs) {
          if (!l.arm) continue;
          for (let k = 0; k <= 4; k++) {
            const t = k / 4, pS = V.lerp(l.a, l.b, t), r = U.lerp(l.ra, l.rb, t);
            const dT = F.torsoDist(L, F.pairLocal(pS, ro, gap)), dH = V.len(V.sub(pS, head)) - hr;
            const pen = r - Math.min(dT, dH);
            if (pen > res.pen) { res.pen = pen; res.penAt = +u.toFixed(3); res.penWhat = (other ? 'a.' : 'b.') + l.key + ' into ' + (other ? 'b' : 'a') + (dT < dH ? '.trunk' : '.head'); }
          }
        }
      }
      for (const p of LA) for (const q of LB) {
        if (p.hand && q.hand) continue;
        if ((p.arm && q.arm) || (p.leg && q.leg)) {
          const c = segDist3(p.a, p.b, q.a, q.b), pen = U.lerp(p.ra, p.rb, c.s) + U.lerp(q.ra, q.rb, c.t) - c.d;
          if (p.arm && pen > res.armX) { res.armX = pen; res.armXAt = +u.toFixed(3); res.armXWhat = 'a.' + p.key + ' / b.' + q.key; }
          if (p.leg && pen > res.legX) { res.legX = pen; res.legXAt = +u.toFixed(3); }
        }
      }
      /* the trunks and heads against each other: points round A's trunk tested in B's, and the two heads */
      for (let lv = 1; lv <= 4; lv++) for (let k = 0; k < 12; k++) {
        const pA = F.pairStage(F.torsoPoint(K.A, lv, k * TAU / 12, 0, bA, trunk[0]), 'a', gap);
        const d = -F.torsoDist(trunk[1], F.pairLocal(pA, 'b', gap));
        if (d > res.body) { res.body = d; res.bodyAt = +u.toFixed(3); }
      }
      const hh = K.A.headR * 1.05 + K.B.headR * 1.05 - V.len(V.sub(F.pairStage(K.A.head, 'a', gap), F.pairStage(K.B.head, 'b', gap)));
      if (hh > res.body) { res.body = hh; res.bodyAt = +u.toFixed(3); }
    }
    if (res.pen >= LIM.pen) res.notes.push('an arm goes ' + res.pen.toFixed(4) + ' into the partner at ' + res.penAt + ' (' + res.penWhat + ')');
    if (res.armX >= LIM.armX) res.notes.push('the arms cross through each other by ' + res.armX.toFixed(4) + ' at ' + res.armXAt + ' (' + res.armXWhat + ')');
    if (res.legX >= LIM.legX) res.notes.push('the legs cross through each other by ' + res.legX.toFixed(4) + ' at ' + res.legXAt);
    if (res.body >= LIM.body) res.notes.push('the bodies go ' + res.body.toFixed(4) + ' into each other at ' + res.bodyAt);
    for (const r of ['a', 'b']) for (const n of res[r].notes) res.notes.push(r + ': ' + n);
    res.ok = res.a.ok && res.b.ok && res.meet.every((m) => m.ok) && res.pen < LIM.pen && res.armX < LIM.armX && res.legX < LIM.legX && res.body < LIM.body;
    return res;
  };

  /* ================================================================================== loading */
  const loadScript = (src) => new Promise((ok, no) => {
    if (typeof document === 'undefined') return no(new Error('FIGURE.loadPairs needs a page'));
    if (document.querySelector('script[src="' + src + '"]')) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('FIGURE: could not load ' + src));
    document.body.appendChild(s);
  });
  /* load pairs/index.js (FIGURE.PAIR_FILES) and then every pair file, in order */
  F.loadPairs = async function (base = F.BASE) {
    if (F.pairsLoaded) return F;
    await loadScript(base + 'pairs/index.js');
    /* a listed pair file not there yet (parallel batches register names first) is skipped with a warning (Claude) */
    F.missingPairs = [];
    for (const f of F.PAIR_FILES || []) {
      try { await loadScript(base + 'pairs/' + f); } catch (e) { F.missingPairs.push(f); console.warn('FIGURE: skipped pairs/' + f + ' (not there yet)'); }
    }
    F.pairsLoaded = true;
    return F;
  };
})();
