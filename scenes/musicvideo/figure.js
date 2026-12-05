/* scenes/musicvideo/figure.js [action-potential-lab, 2026-12-04]: FIGURE, one reusable flat figure for music videos.
   Merged from the four rigs of "Action Potential" (AP.pkgA intro.js, AP.v2c maze-print.js, AP.pkgD amygdala-alarm.js,
   AP.pkgE draft-page.js). Those files are untouched; this is a new, self-contained library (no AP dependency).
   The contract for adding moves is FIGURE.md (lab root). Read it before you add one.

   One skeleton, many views. The figure is a 3D joint skeleton in its own BODY FRAME:
     X = forward (the way it faces), Y = up, Z = to its right.  Units: the standing figure is 1 tall (about 0.98).
   A pose sets joint angles (FK) and, per limb, an optional IK target. FIGURE.solve turns it into joint positions in
   the FLOOR FRAME (the body frame placed on the floor at the figure's anchor: y = 0 is the floor). FIGURE.draw projects
   them with a view yaw (side, three-quarter, front, back or any angle), sorts the parts by depth and paints them in the
   rich flat look: tapered capsules with a cel-shade crescent, a silhouette rim light, far limbs darker, a soft ground
   shadow, no facial features ever.

   API (all pure functions of their arguments; no state between frames):
     FIGURE.draw(ctx, pose, style, view)   -> info {head, headR, hands, feet, pelvis, chest, top, px, rig}
     FIGURE.pose(name, phase | b, opts)    -> a pose of a registered move (phase in cycles; b = the beat context)
     FIGURE.blend(a, b, t)                 -> a pose between two poses
     FIGURE.sync(b, name, opts)            -> the move's phase locked to the beat grid
     FIGURE.define(name, spec)             -> register a move (moves/<name>.js)
     FIGURE.solve(pose, style)             -> the joints (floor frame), for props and checks
     FIGURE.stand(o), FIGURE.base()        -> starting poses for moves
     FIGURE.person(seed, o), FIGURE.crowd(seed, n, o) -> varied looks and placements for many figures
     FIGURE.check(name, o)                 -> numeric checks of a move (planted feet, reach, bends, loop)
     FIGURE.load()                         -> loads moves/index.js and every move file it lists (a Promise) */
(function () {
  'use strict';
  const root = typeof window !== 'undefined' ? window : globalThis;
  if (root.FIGURE && root.FIGURE._coreReady) return;
  const F = root.FIGURE = root.FIGURE || {};
  F.VERSION = '1.0 (2026-12-04)';
  F.moves = F.moves || {};
  const TAU = Math.PI * 2;

  /* ================================================================================== small maths: FIGURE.U */
  const U = F.U = {};
  U.TAU = TAU;
  U.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.seg = (t, a, b) => (b === a ? (t >= b ? 1 : 0) : U.clamp((t - a) / (b - a)));
  U.smooth = (p) => { p = U.clamp(p); return p * p * (3 - 2 * p); };
  U.ease = {
    in: (p) => Math.pow(U.clamp(p), 3),
    out: (p) => 1 - Math.pow(1 - U.clamp(p), 3),
    inOut: (p) => { p = U.clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    in2: (p) => U.clamp(p) * U.clamp(p),
    out2: (p) => { p = U.clamp(p); return 1 - (1 - p) * (1 - p); },
    sine: (p) => 0.5 - 0.5 * Math.cos(Math.PI * U.clamp(p)),
  };
  U.fract = (x) => x - Math.floor(x);
  /* a 0 -> 1 -> 0 bump centred on c, half-width w (no wrap) */
  U.bump = (x, c, w) => { const d = Math.abs(x - c) / w; return d >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * d); };
  /* the same on a loop: u and c are phases (0..1, wrapping), so a pulse at c = 0 shows at both ends */
  U.pulse = (u, c, w) => { let d = Math.abs(U.fract(u - c + 0.5) - 0.5); return U.bump(d, 0, w); };
  /* phase-locked decay: 1 at each beat of the cycle (k beats per cycle), falling over `fall` of a beat */
  U.beatDecay = (u, k, fall = 0.35) => { const v = U.fract(u * k); return Math.exp(-v / fall) * (v < 0.999 ? 1 : 0); };
  /* the dip of a bounce: 0 at the top, 1 at the bottom, the bottom ON each beat (k beats per cycle) */
  U.dip = (u, k) => 0.5 + 0.5 * Math.cos(TAU * U.fract(u * k));
  U.hash = (i, salt = 0) => {
    let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((salt | 0) + 0x632be5ab, 0xc2b2ae35);
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  };
  /* smooth value noise in -1..1 */
  U.noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); const a = U.hash(i, seed) * 2 - 1, b = U.hash(i + 1, seed) * 2 - 1; return a + (b - a) * u; };
  /* noise that loops: n(u) for a phase u (0..1), with `k` wiggles per cycle; returns -1..1 and n(0) == n(1) */
  U.loopNoise = (u, k = 3, seed = 0) => {
    let s = 0, a = 1, tot = 0;
    for (let o = 1; o <= 2; o++) { s += a * Math.sin(TAU * (k * o) * u + 6.2831 * U.hash(o, seed)); tot += a; a *= 0.5; }
    return s / tot;
  };
  /* keyframes on a loop: keys = [{u: 0, ...}, ..., {u: 1, ...}] sorted by u, the last the same pose as the first.
     U.track(keys, u, 'field') (or a function key -> number) passes smoothly through every key (cubic Hermite with
     finite-difference slopes). key.stop: it comes to rest there (slope 0 in and out). key.hit: it arrives at speed and
     stops dead (slope 0 out only): a strike, a landing, a clap. */
  U.track = function (keys, u, f) {
    const n = keys.length, val = (k) => (typeof f === 'function' ? f(k) : k[f]);
    let i = 0;
    while (i < n - 2 && u >= keys[i + 1].u) i++;
    const a = keys[i], b = keys[i + 1], dt = b.u - a.u, t = dt > 0 ? U.clamp((u - a.u) / dt) : 0;
    const slope = (j) => {
      const k = keys[j];
      if (k.stop) return 0;
      const p = j > 0 ? keys[j - 1] : keys[n - 2], q = j < n - 1 ? keys[j + 1] : keys[1];
      const pu = j > 0 ? p.u : p.u - 1, qu = j < n - 1 ? q.u : q.u + 1;
      return (val(q) - val(p)) / Math.max(1e-6, qu - pu);
    };
    const mA = a.hit ? 0 : slope(i), mB = slope(i + 1);
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * val(a) + (t3 - 2 * t2 + t) * dt * mA + (-2 * t3 + 3 * t2) * val(b) + (t3 - t2) * dt * mB;
  };
  /* colour */
  const hexCache = {};
  U.hex = (h) => hexCache[h] || (hexCache[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  U.mix = (a, b, t) => { const A = U.hex(a), B = U.hex(b), u = U.clamp(t); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  U.rgba = (h, a = 1) => { const c = U.hex(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + U.clamp(a) + ')'; };
  /* 3-vectors as [x, y, z] */
  const V = U.v = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    addk: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]); return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0]; },
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
    /* turn about the up axis: + turns toward the figure's right (forward [1,0,0] -> [cos, 0, sin]) */
    rotY: (a, ang) => { const c = Math.cos(ang), s = Math.sin(ang); return [a[0] * c - a[2] * s, a[1], a[0] * s + a[2] * c]; },
    /* Rodrigues: rotate a about the unit axis k by ang */
    rot: (a, k, ang) => {
      const c = Math.cos(ang), s = Math.sin(ang), d = V.dot(k, a) * (1 - c), x = V.cross(k, a);
      return [a[0] * c + x[0] * s + k[0] * d, a[1] * c + x[1] * s + k[1] * d, a[2] * c + x[2] * s + k[2] * d];
    },
  };

  /* ================================================================================== the body: FIGURE.BONES */
  /* lengths in units of standing height (an adult; style.size scales the whole figure, style.head the head) */
  F.BONES = {
    ankle: 0.042,    // the sole -> the ankle joint (a flat foot's ankle height)
    shin: 0.232, thigh: 0.238,
    hipW: 0.05,      // the hip joints: half their spacing
    low: 0.105,      // the pelvis centre -> the waist (lower spine)
    up: 0.175,       // the waist -> the neck base (upper spine)
    shW: 0.09,       // the shoulder joints: half their spacing
    shDrop: 0.03,    // the shoulder joints sit this far below the neck base
    neck: 0.04, headR: 0.078,
    upper: 0.158, fore: 0.148, hand: 0.028,
    foot: 0.09,      // the ankle -> the toe tip
    ball: 0.058,     // the ankle -> the ball of the foot
    heel: 0.028,     // the ankle -> the back of the heel
  };
  const B = F.BONES;
  F.ANKLE = B.ankle;              // a flat foot on the floor has its ankle at y = FIGURE.ANKLE
  F.HAND = B.hand * 0.8;          // the fist's centre sits this far past the wrist (IK places the wrist)
  F.LEG = B.thigh + B.shin;       // 0.47: hip joint to ankle, straight
  F.STAND = 0.505;                // the pelvis height of a relaxed stand (knees soft)
  /* limb radii [at the root joint, at the end joint], units */
  F.THICK = { thigh: [0.053, 0.038], shin: [0.038, 0.027], upper: [0.034, 0.026], fore: [0.028, 0.021], neck: 0.027, hand: 0.03, shoe: 0.027 };
  /* the trunk's cross-sections up the spine: [half its depth front to back, half its width, how far forward its centre
     sits] (units, scaled by style.build). FIGURE.draw projects them to the outline for any view. */
  F.TORSO = { crotch: [0.046, 0.062, -0.006], hips: [0.066, 0.094, -0.014], waist: [0.058, 0.082, 0.002], chest: [0.073, 0.104, 0.018], shoulder: [0.058, 0.114, 0.004], top: [0.034, 0.064, 0] };
  /* joint limits (radians) that FIGURE.solve clamps FK angles to. Knees and elbows only ever bend one way (>= 0). */
  F.LIMITS = {
    /* legSwing reaches -1.65 and lean +-1.6 (Claude, 2026-12-04) so lying poses work: face down (lean ~1.57, legs
       swung back ~-1.57: push-ups, planks, swimming) and on the back (lean ~-1.57, legs swung forward: sit-ups) */
    legSwing: [-1.65, 2.1], legSpread: [-0.3, 0.9], knee: [0, 2.5], foot: [-0.6, 1.2], toe: [-0.6, 0.8],
    armSwing: [-1.3, 3.3], armSpread: [-0.4, 1.75], elbow: [0, 2.6],
    lean: [-1.6, 1.6], bend: [-0.5, 0.9], twist: [-1.1, 1.1], side: [-0.5, 0.5],
    hipYaw: [-1.2, 1.2], hipRoll: [-0.3, 0.3], nod: [-0.7, 0.8], turn: [-1.3, 1.3], tilt: [-0.45, 0.45],
  };
  const L = F.LIMITS;
  const lim = (x, r) => (x < r[0] ? r[0] : x > r[1] ? r[1] : x);

  /* ================================================================================== poses */
  /* the neutral pose (every field). Angles in radians:
       root   {x, y, z}: the pelvis offset from the anchor (forward, up, right). ground 'auto': y is a lift above standing
              on the floor (0 = feet on the floor); ground 'fixed': y is the pelvis height above the floor.
              root.yaw: the whole body's facing on the floor (+ turns right, unlimited: 2 pi = a full turn). The hips,
              chest, head and FK limbs turn with it; floor-frame targets stay where they are on the floor, and a planted
              foot with no yaw of its own faces root.yaw. Spins and turns use it (Claude, 2026-12-04)
       hips   {yaw: + turns right, roll: + drops the right hip}
       spine  {lean: + tips the trunk forward (lower spine), bend: + hunches the upper spine more, twist: + turns the
              chest right of the hips, side: + bends the trunk toward the right}
       breath 0..1 the chest fills and the shoulders rise;  shrug 0..1 the shoulders hike up
       head   {nod: + chin down, turn: + looks right, tilt: + right ear down}
       armL/armR {swing: 0 hanging, + forward and up (pi/2 = forward, pi = straight up), - back;
                  spread: + out to the side (pi/2 = straight out); bend: the elbow, 0 straight .. 2.6 folded (never < 0);
                  ik: [x, y, z] a WRIST target or null (the fist is FIGURE.HAND past it); w: 0..1 how much of the
                  target to use; from: 'chest' (default: the neck base, chest yaw) | 'hip' | 'floor';
                  elbow: [x, y, z] the direction the elbow should point; hand: 'fist' (default) | 'open' | 'point' |
                  'thumb' (a fist, thumb up) | 'thumbdown'; fingers: [x, y, z] the way an open or pointing hand's
                  fingers point (chest's yaw frame; the wrist bends toward it, up to ~80 deg; default along the
                  forearm)}
       legL/legR {swing: + thigh forward, spread: + out, bend: the knee (>= 0), foot: + toes down / - toes up,
                  toe: + toes out; ik: [x, y, z] an ANKLE target or null, w, from: 'floor' (default) | 'hip';
                  knee: [x, y, z] the direction the knee should point (default forward); yaw: the foot's own turn
                  (a foot planted with a floor target keeps its yaw whatever the hips do)}
       props  [] optional held or nearby things, drawn depth-sorted with the body (see PROPS below) */
  F.base = () => ({
    root: { x: 0, y: 0, z: 0, yaw: 0 }, ground: 'auto',
    hips: { yaw: 0, roll: 0 },
    spine: { lean: 0, bend: 0, twist: 0, side: 0 },
    breath: 0, shrug: 0,
    head: { nod: 0, turn: 0, tilt: 0 },
    armL: { swing: 0.05, spread: 0.1, bend: 0.22, ik: null, w: 1, from: 'chest', elbow: null },
    armR: { swing: 0.05, spread: 0.1, bend: 0.22, ik: null, w: 1, from: 'chest', elbow: null },
    legL: { swing: 0, spread: 0.03, bend: 0.05, foot: 0, toe: 0.1, ik: null, w: 1, from: 'floor', knee: null },
    legR: { swing: 0, spread: 0.03, bend: 0.05, foot: 0, toe: 0.1, ik: null, w: 1, from: 'floor', knee: null },
    props: null,
  });
  const LIMBS = ['armL', 'armR', 'legL', 'legR'];
  /* fill every missing field from the neutral pose (a move may return a partial pose) */
  F.complete = function (p) {
    const o = F.base();
    if (!p) return o;
    o.root = Object.assign(o.root, p.root || {});
    o.ground = p.ground === 'fixed' ? 'fixed' : 'auto';
    o.hips = Object.assign(o.hips, p.hips || {});
    o.spine = Object.assign(o.spine, p.spine || {});
    o.head = Object.assign(o.head, p.head || {});
    o.breath = p.breath || 0; o.shrug = p.shrug || 0;
    for (const k of LIMBS) o[k] = Object.assign(o[k], p[k] || {});
    o.props = p.props || null;
    if (p.meta) o.meta = p.meta;
    return o;
  };
  /* a standing start for in-place moves: both feet planted flat (IK), the pelvis at FIGURE.STAND minus a knee dip.
     o: {width: half the stance (0.075), stagger: + right foot ahead (0), toe: toes out (0.12), dip: pelvis drop (0),
         x, z: shift both feet, yaw: stand facing this way on the floor (root.yaw; the stance turns with it, 0)} */
  F.stand = function (o = {}) {
    const p = F.base(), w = o.width === undefined ? 0.075 : o.width, st = o.stagger || 0, toe = o.toe === undefined ? 0.12 : o.toe;
    const yaw = o.yaw || 0, x0 = o.x || 0, z0 = o.z || 0;
    const at = (dx, dz) => { const v = yaw ? V.rotY([dx, 0, dz], yaw) : [dx, 0, dz]; return [x0 + v[0], B.ankle, z0 + v[2]]; };
    p.ground = 'fixed';
    p.root.y = F.STAND - (o.dip || 0);
    p.root.x = x0; p.root.z = z0; p.root.yaw = yaw;
    p.legR.ik = at(st / 2, w); p.legR.toe = toe;
    p.legL.ik = at(-st / 2, -w); p.legL.toe = toe;
    return p;
  };
  /* where the ankle is when a foot pivots on a contact point: heel ('heel'), ball ('ball') or flat (the ankle sits
     over the contact). pitch + = toes down. yaw = the foot's turn. Returns [x, y, z] (floor frame). */
  F.footAt = function (x, z, pitch = 0, pivot = 'flat', yaw = 0) {
    const fd = [Math.cos(pitch), -Math.sin(pitch)], nd = [-Math.sin(pitch), -Math.cos(pitch)];   // forward, down (x, y)
    let ax, ay;
    if (pivot === 'heel') { ax = x + fd[0] * B.heel - nd[0] * B.ankle; ay = 0 + fd[1] * B.heel - nd[1] * B.ankle; }
    else if (pivot === 'ball') { ax = x - fd[0] * B.ball - nd[0] * B.ankle; ay = 0 - fd[1] * B.ball - nd[1] * B.ankle; }
    else { ax = x; ay = B.ankle; }
    const dx = ax - x;
    return [x + dx * Math.cos(yaw), ay, z + dx * Math.sin(yaw)];
  };

  /* the solver's own elbow and knee hints, for a limb that has none (F.solve uses these) */
  const DEF_HINT = { armL: [-0.55, -0.45, -0.7], armR: [-0.55, -0.45, 0.7], legL: [1, 0.05, -0.12], legR: [1, 0.05, 0.12] };
  /* blend two poses: numbers lerp; an IK target present on one side only fades its weight; a target in different
     frames, or 'auto' against 'fixed' ground, is resolved through the solver first. Props: a's below t = 0.5, else b's.
     Since 2026-12-04 (Claude, found by perform.js): elbow and knee hints blend against the solver's defaults (a hint on
     one side used to stay all the way, so the blend did not end on b); IK targets are weighted by their weights (one
     appearing with w = 0 no longer jumps the blended target); a leg's own yaw blends the short way round (it used to be
     dropped, so feet planted turned their own way swivelled) */
  F.blend = function (a, b, t) {
    a = F.complete(a); b = F.complete(b);
    t = U.clamp(t);
    const o = F.base(), l = (x, y) => x + (y - x) * t;
    let ra = null, rb = null;
    const rig = (side) => (side === 'a' ? (ra || (ra = F.solve(a))) : (rb || (rb = F.solve(b))));
    o.ground = a.ground === b.ground ? a.ground : 'fixed';
    const ya = a.ground === o.ground ? a.root.y : rig('a').pelvis[1], yb = b.ground === o.ground ? b.root.y : rig('b').pelvis[1];
    /* root.yaw blends the short way round (350 deg -> 10 deg turns 20 deg, not 340) */
    const yA = a.root.yaw || 0, dY = (b.root.yaw || 0) - yA, dYs = dY - TAU * Math.round(dY / TAU);
    o.root = { x: l(a.root.x, b.root.x), y: l(ya, yb), z: l(a.root.z, b.root.z), yaw: yA + dYs * t };
    for (const g of ['hips', 'spine', 'head']) for (const k in o[g]) o[g][k] = l(a[g][k], b[g][k]);
    o.breath = l(a.breath, b.breath); o.shrug = l(a.shrug, b.shrug);
    for (const k of LIMBS) {
      const A = a[k], Bb = b[k], O = o[k];
      for (const f of ['swing', 'spread', 'bend', 'foot', 'toe']) if (f in O) O[f] = l(A[f] || 0, Bb[f] || 0);
      const hint = k[0] === 'a' ? 'elbow' : 'knee';
      if (A[hint] || Bb[hint]) O[hint] = V.lerp(A[hint] || DEF_HINT[k], Bb[hint] || DEF_HINT[k], t);
      if (k[0] === 'a') {
        O.hand = t < 0.5 ? A.hand : Bb.hand;
        if (A.fingers && Bb.fingers) O.fingers = V.lerp(A.fingers, Bb.fingers, t);
        else if (A.fingers || Bb.fingers) O.fingers = t < 0.5 ? A.fingers : Bb.fingers;
      }
      /* a foot turned its own way: from each side's turn as solved, the short way round */
      if (k[0] === 'l' && (Number.isFinite(A.yaw) || Number.isFinite(Bb.yaw))) {
        const da = rig('a')[k].fd, db = rig('b')[k].fd, fya = Math.atan2(da[2], da[0]), dy = Math.atan2(db[2], db[0]) - fya;
        O.yaw = fya + (dy - TAU * Math.round(dy / TAU)) * t; O.toe = 0;
      }
      if (A.ik || Bb.ik) {
        let ta = A.ik, tb = Bb.ik, fa = A.from, fb = Bb.from;
        if (ta && tb && fa !== fb) { ta = F.target(a, rig('a'), k); tb = F.target(b, rig('b'), k); fa = fb = 'floor'; }
        const wa = A.ik ? U.clamp(A.w === undefined ? 1 : A.w) : 0, wb = Bb.ik ? U.clamp(Bb.w === undefined ? 1 : Bb.w) : 0;
        const ka = wa * (1 - t), kb = wb * t;
        O.ik = ta && tb && ka + kb > 1e-9 ? V.add(V.mul(ta, ka / (ka + kb)), V.mul(tb, kb / (ka + kb))) : V.lerp(ta || tb, tb || ta, t);
        O.from = ta ? fa : fb;
        O.w = l(wa, wb);
      }
    }
    o.props = t < 0.5 ? a.props : b.props;
    return o;
  };
  /* mirror a pose left <-> right (a move done with the other hand). Floor-frame targets flip z. */
  F.mirror = function (p) {
    p = F.complete(p);
    const o = JSON.parse(JSON.stringify(p));
    const flipT = (v) => (v ? [v[0], v[1], -v[2]] : v);
    o.root.z = -p.root.z; o.root.yaw = -(p.root.yaw || 0); o.hips.yaw = -p.hips.yaw; o.hips.roll = -p.hips.roll;
    o.spine.twist = -p.spine.twist; o.spine.side = -p.spine.side; o.head.turn = -p.head.turn; o.head.tilt = -p.head.tilt;
    for (const [x, y] of [['armL', 'armR'], ['legL', 'legR']]) {
      o[x] = Object.assign({}, p[y], { ik: flipT(p[y].ik) }); o[y] = Object.assign({}, p[x], { ik: flipT(p[x].ik) });
      for (const k of [x, y]) for (const h of ['elbow', 'knee', 'fingers']) if (o[k][h]) o[k][h] = flipT(o[k][h]);
      for (const k of [x, y]) if (Number.isFinite(o[k].yaw)) o[k].yaw = -o[k].yaw;   // a foot's own turn mirrors too
    }
    o.props = p.props;
    return o;
  };

  /* ================================================================================== the solver */
  /* two-bone IK: root A, target T, bone lengths l1, l2, pole = the direction the middle joint should bulge.
     Returns {mid, end, miss}: miss > 0 when T is out of reach (the limb points at it, straight). */
  F.ik = function (A, T, l1, l2, pole) {
    const d = V.sub(T, A), dist = V.len(d);
    const u = dist > 1e-9 ? V.mul(d, 1 / dist) : [0, -1, 0];
    const dd = U.clamp(dist, Math.abs(l1 - l2) + 1e-6, l1 + l2 - 1e-6);
    const along = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    let pv = V.sub(pole, V.mul(u, V.dot(pole, u)));
    if (V.len(pv) < 1e-6) pv = Math.abs(u[1]) < 0.9 ? V.sub([0, 1, 0], V.mul(u, u[1])) : V.sub([1, 0, 0], V.mul(u, u[0]));
    pv = V.norm(pv);
    return { mid: V.addk(V.addk(A, u, along), pv, h), end: V.addk(A, u, dd), miss: dist - dd };
  };
  /* the pole for blending FK into IK: the FK middle joint's own bulge direction, turning to the hint as w rises, so a
     target fading out (w -> 0) lands exactly on the FK limb instead of re-solving it with the hint */
  const blendPole = (root, mid, end, hint, w) => {
    const ax = V.sub(end, root), al = V.len(ax);
    let off = V.sub(mid, root);
    if (al > 1e-9) off = V.sub(off, V.mul(ax, V.dot(off, ax) / (al * al)));
    if (V.len(off) < 1e-5) return hint;
    return V.lerp(V.norm(off), V.norm(hint), U.smooth(w));
  };
  /* a limb direction from swing (pitch, + forward) and spread (+ out to `side`), in a frame turned by yaw */
  const dirOf = (swing, spread, side, yaw) => V.rotY([Math.sin(swing) * Math.cos(spread), -Math.cos(swing) * Math.cos(spread), side * Math.sin(spread)], yaw);
  const swingTangent = (swing, yaw) => V.rotY([Math.cos(swing), Math.sin(swing), 0], yaw);
  /* the foot's unit vectors: forward (toward the toes) and down (toward the sole), for pitch and yaw. The toes bend at
     the ball: past TOE_BEND of pitch (heel up) the toe segment stays near level, as a real foot's does */
  const TOE_BEND = 0.15;
  const footFrame = (pitch, yaw) => {
    const q = Math.min(pitch, TOE_BEND);
    return {
      fd: V.rotY([Math.cos(pitch), -Math.sin(pitch), 0], yaw),
      nd: V.rotY([-Math.sin(pitch), -Math.cos(pitch), 0], yaw),
      td: V.rotY([Math.cos(q), -Math.sin(q), 0], yaw),
      tn: V.rotY([-Math.sin(q), -Math.cos(q), 0], yaw),
    };
  };
  const soleOf = (ankle, ff) => {
    const ball = V.addk(V.addk(ankle, ff.fd, B.ball), ff.nd, B.ankle);
    return {
      heel: V.addk(V.addk(ankle, ff.fd, -B.heel), ff.nd, B.ankle),
      ball,
      toe: V.addk(V.addk(ball, ff.td, B.foot - B.ball), ff.tn, -B.ankle * 0.45),
    };
  };

  /* resolve a limb's IK target to the floor frame (needs the rig for the 'chest' and 'hip' frames) */
  F.target = function (p, R, limb) {
    const L0 = p[limb];
    if (!L0 || !L0.ik) return null;
    const from = L0.from || (limb[0] === 'a' ? 'chest' : 'floor');
    if (from === 'floor') return L0.ik.slice();
    if (from === 'hip') return V.add(R.pelvis, V.rotY(L0.ik, R.yawH));
    return V.add(R.neck, V.rotY(L0.ik, R.yawC));
  };

  const WRIST_MAX = 1.4;   // how far an open or pointing hand's fingers can bend from the forearm (radians, ~80 deg)
  /* FIGURE.solve(pose, style) -> the rig: every joint in the floor frame (units), plus the frames the drawing needs */
  F.solve = function (pose, style) {
    const P = F.complete(pose), S = style || {};
    const hs = S.head || (S.glass ? 1.22 : 1);
    const ry = Number.isFinite(P.root.yaw) ? P.root.yaw : 0;   // the whole body's facing (unlimited)
    const yawH = ry + lim(P.hips.yaw, L.hipYaw), roll = lim(P.hips.roll, L.hipRoll);
    const tw = lim(P.spine.twist, L.twist), yawC = yawH + tw;
    const R = { yawH, yawC, pose: P, warn: [] };
    /* the legs, relative to the pelvis at the origin (FK), so the auto ground can stand them on the floor */
    const hipOff = (side) => V.rotY([0, -side * Math.sin(roll) * B.hipW, side * Math.cos(roll) * B.hipW], yawH);
    const legFK = (side, Lg) => {
      const s = lim(Lg.swing, L.legSwing), a = lim(Lg.spread, L.legSpread), k = lim(Lg.bend, L.knee);
      const hip = hipOff(side), d1 = dirOf(s, a, side, yawH);
      const d2 = V.addk(V.mul(d1, Math.cos(k)), swingTangent(s, yawH), -Math.sin(k));
      const knee = V.addk(hip, d1, B.thigh), ankle = V.addk(knee, d2, B.shin);
      return { hip, knee, ankle };
    };
    const fkL = legFK(-1, P.legL), fkR = legFK(1, P.legR);
    /* a foot planted with a floor-frame target keeps its own yaw (toe, or leg.yaw) whatever the hips do, so a hip
       swing never spins a planted foot; with no yaw of its own it faces root.yaw. An FK or hip-frame foot turns with
       the hips */
    const footYaw = (side, Lg) => {
      if (Number.isFinite(Lg.yaw)) return Lg.yaw + side * lim(Lg.toe || 0, L.toe);
      const planted = Lg.ik && (Lg.from || 'floor') === 'floor' ? U.clamp(Lg.w === undefined ? 1 : Lg.w) : 0;
      return yawH * (1 - planted) + ry * planted + side * lim(Lg.toe || 0, L.toe);
    };
    let pel;
    if (P.ground === 'fixed') pel = [P.root.x, P.root.y, P.root.z];
    else {
      /* auto ground: the lowest sole point of either foot (FK, plus 'hip'-frame targets) rests on y = 0, + root.y */
      let low = Infinity;
      for (const [side, Lg, fk] of [[-1, P.legL, fkL], [1, P.legR, fkR]]) {
        let an = fk.ankle;
        if (Lg.ik && Lg.from === 'hip') an = V.lerp(an, V.rotY(Lg.ik, yawH), U.clamp(Lg.w === undefined ? 1 : Lg.w));
        const ff = footFrame(lim(Lg.foot || 0, L.foot), footYaw(side, Lg)), so = soleOf(an, ff);
        low = Math.min(low, so.heel[1], so.ball[1], so.toe[1], an[1] - B.ankle);
      }
      pel = [P.root.x, -low + P.root.y, P.root.z];
    }
    R.pelvis = pel;
    /* legs in the floor frame: FK, then the IK target (blended by w) with the knee pointing its way */
    for (const [side, key, fk] of [[-1, 'legL', fkL], [1, 'legR', fkR]]) {
      const Lg = P[key], hip = V.add(pel, fk.hip);
      let knee = V.add(pel, fk.knee), ankle = V.add(pel, fk.ankle), miss = 0;
      const tgt = Lg.ik ? F.target(P, R, key) : null, w = tgt ? U.clamp(Lg.w === undefined ? 1 : Lg.w) : 0;
      if (w > 0) {
        const T = V.lerp(ankle, tgt, w);
        /* the knee points between the foot's turn and the hips', the short way round (Claude, 2026-12-04: a linear mix of
           two angles on different turns, a foot at -pi/2 under a body at 3 pi/2, pointed it backward) */
        const dk = footYaw(side, Lg) - yawH;
        const hint = V.rotY(Lg.knee || [1, 0.05, side * 0.12], yawH + 0.6 * (dk - TAU * Math.round(dk / TAU)));
        const pole = w >= 1 ? hint : blendPole(hip, knee, ankle, hint, w);
        const s = F.ik(hip, T, B.thigh, B.shin, pole);
        knee = s.mid; ankle = s.end; miss = s.miss * w;
      }
      const ff = footFrame(lim(Lg.foot || 0, L.foot), footYaw(side, Lg)), sole = soleOf(ankle, ff);
      R[key] = { hip, knee, ankle, fd: ff.fd, nd: ff.nd, tn: ff.tn, heel: sole.heel, ball: sole.ball, toe: sole.toe, miss };
    }
    /* the spine: lower part in the hips' frame, upper part in the chest's (lean does not carry the limbs' angles) */
    const lean = lim(P.spine.lean, L.lean), bend = lim(P.spine.bend, L.bend), sideB = lim(P.spine.side, L.side);
    const d1 = V.rotY([Math.sin(lean) * Math.cos(sideB), Math.cos(lean) * Math.cos(sideB), Math.sin(sideB)], yawH);
    const l2 = lean + bend, s2 = sideB * 1.4;
    const d2 = V.rotY([Math.sin(l2) * Math.cos(s2), Math.cos(l2) * Math.cos(s2), Math.sin(s2)], yawC);
    const waist = V.addk(pel, d1, B.low);
    const neck = V.addk(waist, d2, B.up + 0.008 * P.breath + 0.012 * P.shrug);
    R.waist = waist; R.neck = neck; R.spineLow = d1; R.spineUp = d2;
    /* the chest's right and forward axes, square to the upper spine */
    let rgt = V.rotY([0, 0, 1], yawC); rgt = V.norm(V.sub(rgt, V.mul(d2, V.dot(rgt, d2))));
    const fwd = V.norm(V.cross(d2, rgt));   // up x right = forward (this frame is left-handed in screen terms)
    R.chestRight = rgt; R.chestFwd = V.dot(fwd, V.rotY([1, 0, 0], yawC)) < 0 ? V.mul(fwd, -1) : fwd;
    let hr = V.rotY([0, 0, 1], yawH); hr = V.norm(V.sub(hr, V.mul(d1, V.dot(hr, d1))));
    R.hipRight = hr;
    /* the arms: FK swing in the chest's yaw, then the IK target (blended by w) with the elbow pointing its way */
    for (const [side, key] of [[-1, 'armL'], [1, 'armR']]) {
      const A = P[key];
      const sh = V.addk(V.addk(neck, d2, -B.shDrop + 0.012 * P.shrug), rgt, side * B.shW);
      const s = lim(A.swing, L.armSwing), a = lim(A.spread, L.armSpread), e = lim(A.bend, L.elbow);
      const u1 = dirOf(s, a, side, yawC);
      const u2 = V.addk(V.mul(u1, Math.cos(e)), swingTangent(s, yawC), Math.sin(e));
      let el = V.addk(sh, u1, B.upper), wr = V.addk(el, u2, B.fore), miss = 0;
      const tgt = A.ik ? F.target(P, R, key) : null, w = tgt ? U.clamp(A.w === undefined ? 1 : A.w) : 0;
      if (w > 0) {
        const T = V.lerp(wr, tgt, w);
        const hint = V.rotY(A.elbow || [-0.55, -0.45, side * 0.7], yawC);
        const pole = w >= 1 ? hint : blendPole(sh, el, wr, hint, w);
        const sv = F.ik(sh, T, B.upper, B.fore, pole);
        el = sv.mid; wr = sv.end; miss = sv.miss * w;
      }
      const hd = V.norm(V.sub(wr, el));
      /* the fingers of an 'open' or 'point' hand (Claude, 2026-12-04): A.fingers, a direction in the chest's yaw frame,
         bends the wrist toward it, at most WRIST_MAX from the forearm; without it they run along the forearm */
      let fg = hd;
      if (A.fingers) {
        const t = V.rotY(A.fingers, yawC), tl = V.len(t);
        if (tl > 1e-6) {
          const tn = V.mul(t, 1 / tl), c = U.clamp(V.dot(tn, hd), -1, 1);
          if (Math.acos(c) <= WRIST_MAX) fg = tn;
          else { const perp = V.norm(V.sub(tn, V.mul(hd, c))); fg = V.add(V.mul(hd, Math.cos(WRIST_MAX)), V.mul(perp, Math.sin(WRIST_MAX))); }
        }
      }
      R[key] = { sh, el, wrist: wr, hand: V.addk(wr, hd, B.hand * 0.8), dir: hd, fingers: fg, miss };
    }
    /* the neck and the head: nod about the chest's right axis, tilt about its forward axis, turn about the spine */
    const nod = lim(P.head.nod, L.nod), turn = lim(P.head.turn, L.turn), tilt = lim(P.head.tilt, L.tilt);
    let hu = V.rot(d2, rgt, -nod);                 // + nod tips the top of the head forward (chin down)
    hu = V.rot(hu, R.chestFwd, tilt);              // + tilt tips it toward the right
    const hf = V.rot(V.rot(R.chestFwd, rgt, -nod), d2, -turn);   // + turn looks right
    const neckTop = V.addk(neck, V.norm(V.add(d2, hu)), B.neck);
    const headR = B.headR * hs;
    R.head = V.addk(V.addk(neckTop, hu, headR * 0.74), hf, 0.012 * hs);
    R.headR = headR; R.headUp = hu; R.headFwd = hf; R.neckTop = neckTop;
    return R;
  };
  /* the joints of a pose without drawing (a move can call this to aim a prop or a hand) */
  F.joints = (pose, style) => F.solve(pose, style);

  /* ================================================================================== styles */
  /* skin tones from light to deep: pick by index or use any '#rrggbb' */
  F.SKIN = ['#f6d7c3', '#eebd9a', '#dfa47e', '#c98a6a', '#b0714f', '#8f5a3e', '#6e432d', '#4c2d21'];
  F.HAIRS = ['none', 'crop', 'short', 'bun', 'long', 'curly', 'ponytail'];
  /* the looks of the four rigs in the video, so a scene can match them */
  F.LOOKS = {
    lifter: { shirt: '#21b8b0', pants: '#2b1d5c', skin: '#c98a6a', hair: '#2a1222', hairStyle: 'crop', shoes: '#f2e8ff', rim: '#ffb46a' },
    striker: { shirt: '#ff6f8a', pants: '#2b1d5c', skin: '#8a5a44', hair: '#1a0c14', hairStyle: 'short', shoes: '#f2e8ff', rim: '#ffb46a' },
    archer: { shirt: '#3f7fff', pants: '#2b1d5c', skin: '#e0a680', hair: '#5a2a1a', hairStyle: 'ponytail', shoes: '#f2e8ff', rim: '#ffd8a0' },
    walker: { shirt: '#6a44b8', pants: '#3c2a72', skin: '#e0a582', hairStyle: 'none', shoes: '#120c1c', rim: '#7fc4ff', glass: { brain: '#e682b4' } },
    juggler: { shirt: '#ff6f7a', pants: '#2d2a6e', skin: '#a86b4f', hair: '#1e1030', hairStyle: 'bun', shoes: '#1c1040', rim: '#d8ecff' },
    runner: { shirt: '#ff5fa2', pants: '#2a2a7a', skin: '#7a4a35', hair: '#120a20', hairStyle: 'crop', shoes: '#7fd3ff', rim: '#fff1c9' },
    writer: { shirt: '#ff6f91', pants: '#3a2f7a', skin: '#c98a64', hair: '#2b1830', hairStyle: 'crop', shoes: '#1c1040', rim: '#fff1c9' },
    guitarist: { shirt: '#38c2ff', sleeves: 'long', pants: '#5b2a6e', skin: '#8f5c43', hair: '#b4aec8', hairStyle: 'bun', shoes: '#2a1838', rim: '#fff1c9' },
    curler: { shirt: '#ffb24d', pants: '#2d4f8f', skin: '#e2b48e', hair: '#f6f2ff', hairStyle: 'short', shoes: '#2a1838', rim: '#fff1c9' },
    street: { shirt: '#5a46d6', sleeves: 'long', pants: '#2c2a78', skin: '#c99a86', shoes: '#0d0c26', rim: '#6fe3ff', glass: { brain: '#7a5ab8' } },
  };
  /* the defaults every style starts from */
  F.STYLE = {
    skin: '#c98a6a', hair: '#2a1830', hairStyle: 'crop',
    shirt: '#ff6f8a', sleeves: 'short', pants: '#2b1d5c', legs: 'long', shoes: '#f2e8ff',
    size: 1, build: 1, head: 0,
    rim: '#ffd8a0', rimA: 0.95, rimW: 1, light: [-0.6, -0.8],
    shade: '#160a2e', far: 0.3, cel: 0.32,
    shadow: 0.42, shadowCol: '#0a0214',
    glass: null, alpha: 1,
  };
  /* merge a style (or a LOOKS name, or [name, overrides]) over the defaults */
  F.style = function (s) {
    if (typeof s === 'string') s = F.LOOKS[s] || {};
    if (Array.isArray(s)) s = Object.assign({}, typeof s[0] === 'string' ? F.LOOKS[s[0]] : s[0], s[1] || {});
    const o = Object.assign({}, F.STYLE, s || {});
    if (s && s.glass === true) o.glass = {};
    if (!o.head) o.head = o.glass ? 1.22 : 1;
    const l = Math.hypot(o.light[0], o.light[1]) || 1;
    o.light = [o.light[0] / l, o.light[1] / l];
    // Resolve wardrobe aliases only when supplied; historical styles retain every old field/value.
    if (o.topCol && o.top !== 'vest' && o.top !== 'apron') o.shirt = o.topCol;
    if (o.bottomCol) o.pants = o.bottomCol;
    if (['hoodie', 'jacket', 'labcoat', 'sweater'].includes(o.top)) o.sleeves = 'long';
    if (o.bottom === 'shorts') o.legs = 'shorts';
    if (o.bottom === 'pants' || o.bottom === 'overalls') o.legs = 'long';
    if (o.bottom === 'skirt' || o.bottom === 'dress') o.legs = 'shorts';
    if (o.bottom === 'dress') o.pants = o.shirt = o.topCol || o.bottomCol || o.shirt;
    return o;
  };
  /* a varied look from a seed (crowds): skin, hair, clothes, build and size all vary, deterministically.
     o: {palette: [colours for shirts], pants: [...], glass: 0..1 chance of a glass head} */
  F.person = function (seed, o = {}) {
    const h = (k) => U.hash(seed, 9100 + k);
    const shirts = o.palette || ['#ff6f8a', '#21b8b0', '#3f7fff', '#ffb24d', '#ff5fa2', '#7d5cff', '#38c2ff', '#ff7a3d', '#2fd28a', '#e85fd8'];
    const pants = o.pants || ['#2b1d5c', '#2d2a6e', '#3a2f7a', '#1c2a5e', '#4a2a5e', '#23334f'];
    const hairs = ['#1a0c14', '#2a1830', '#4a2a1a', '#6a3a1e', '#b4aec8', '#e8c27a', '#9a2a2a', '#1e1030'];
    const hs = ['none', 'crop', 'short', 'bun', 'long', 'curly', 'ponytail'];
    const person = {
      skin: F.SKIN[Math.floor(h(1) * F.SKIN.length)], hair: hairs[Math.floor(h(2) * hairs.length)],
      hairStyle: hs[Math.floor(h(3) * hs.length)], shirt: shirts[Math.floor(h(4) * shirts.length)],
      sleeves: h(5) < 0.3 ? 'long' : h(5) < 0.85 ? 'short' : 'none', pants: pants[Math.floor(h(6) * pants.length)],
      legs: h(7) < 0.15 ? 'shorts' : 'long', shoes: ['#f2e8ff', '#1c1040', '#ff6f61', '#7fd3ff', '#2a1838'][Math.floor(h(8) * 5)],
      build: 0.88 + 0.3 * h(9), size: 0.93 + 0.12 * h(10),
      glass: o.glass && h(11) < o.glass ? { brain: shirts[Math.floor(h(12) * shirts.length)] } : null,
    };
    if (o.wardrobe === true) {
      person.top = ['tee','hoodie','jacket','vest','labcoat','apron','sweater'][Math.floor(h(20)*7)];
      person.bottom = ['pants','pants','shorts','skirt','dress','overalls'][Math.floor(h(21)*6)];
      person.hat = ['none','none','cap','beanie','hardhat','brim'][Math.floor(h(22)*6)];
      person.bag = ['none','none','backpack','crossbody'][Math.floor(h(23)*4)];
      person.top2 = shirts[Math.floor(h(24)*shirts.length)];
      person.hatCol = shirts[Math.floor(h(25)*shirts.length)];
      person.bagCol = pants[Math.floor(h(26)*pants.length)];
    }
    return person;
  };
  /* Role names, never real identities. Plain styles: pass to draw/drawLite or spread to override. */
  F.CAST = {
    "builder": {
      "skin": "#b0714f",
      "hair": "#211329",
      "hairStyle": "crop",
      "build": 1.25,
      "size": 1,
      "top": "vest",
      "bottom": "pants",
      "hat": "hardhat",
      "bag": "none",
      "shirt": "#3058ae",
      "topCol": "#d7ef39",
      "top2": "#3058ae",
      "pants": "#3058ae",
      "hatCol": "#ffd34d",
      "bagCol": "#3058ae",
      "shoes": "#271a49"
    },
    "scientist": {
      "skin": "#eebd9a",
      "hair": "#6c3925",
      "hairStyle": "bun",
      "build": 0.95,
      "size": 1,
      "top": "labcoat",
      "bottom": "pants",
      "hat": "none",
      "bag": "none",
      "shirt": "#e7f6ff",
      "top2": "#763ac4",
      "pants": "#763ac4",
      "hatCol": "#763ac4",
      "bagCol": "#763ac4",
      "shoes": "#f2e8ff"
    },
    "cook": {
      "skin": "#6e432d",
      "hair": "#ba742d",
      "hairStyle": "short",
      "build": 1.14,
      "size": 1,
      "top": "apron",
      "bottom": "pants",
      "hat": "beanie",
      "bag": "none",
      "shirt": "#ffbc50",
      "top2": "#384cb8",
      "pants": "#384cb8",
      "hatCol": "#384cb8",
      "bagCol": "#384cb8",
      "shoes": "#271a49"
    },
    "student": {
      "skin": "#c98a6a",
      "hair": "#211329",
      "hairStyle": "curly",
      "build": 0.9,
      "size": 1,
      "top": "hoodie",
      "bottom": "pants",
      "hat": "none",
      "bag": "backpack",
      "shirt": "#8c51ed",
      "top2": "#ffbb42",
      "pants": "#ffbb42",
      "hatCol": "#ffbb42",
      "bagCol": "#ffbb42",
      "shoes": "#f2e8ff"
    },
    "runner": {
      "skin": "#4c2d21",
      "hair": "#6c3925",
      "hairStyle": "ponytail",
      "build": 0.85,
      "size": 1,
      "top": "tee",
      "bottom": "shorts",
      "hat": "cap",
      "bag": "none",
      "shirt": "#fa5b9d",
      "top2": "#37cabc",
      "pants": "#37cabc",
      "hatCol": "#37cabc",
      "bagCol": "#37cabc",
      "shoes": "#271a49",
      "sleeves": "none"
    },
    "nurse": {
      "skin": "#f6d7c3",
      "hair": "#ba742d",
      "hairStyle": "bun",
      "build": 1.05,
      "size": 1,
      "top": "tee",
      "bottom": "pants",
      "hat": "none",
      "bag": "none",
      "shirt": "#26c4be",
      "top2": "#faf1d9",
      "pants": "#faf1d9",
      "hatCol": "#faf1d9",
      "bagCol": "#faf1d9",
      "shoes": "#f2e8ff"
    },
    "dj": {
      "skin": "#8f5a3e",
      "hair": "#211329",
      "hairStyle": "crop",
      "build": 1.12,
      "size": 1,
      "top": "jacket",
      "bottom": "pants",
      "hat": "beanie",
      "bag": "none",
      "shirt": "#8148df",
      "top2": "#ff7f3f",
      "pants": "#ff7f3f",
      "hatCol": "#ff7f3f",
      "bagCol": "#ff7f3f",
      "shoes": "#271a49"
    },
    "grandpa": {
      "skin": "#dfa47e",
      "hair": "#d7d4e4",
      "hairStyle": "short",
      "build": 1.08,
      "size": 0.97,
      "top": "sweater",
      "bottom": "pants",
      "hat": "brim",
      "bag": "none",
      "shirt": "#ffb34b",
      "top2": "#7348ba",
      "pants": "#7348ba",
      "hatCol": "#7348ba",
      "bagCol": "#7348ba",
      "shoes": "#f2e8ff"
    },
    "kid1": {
      "skin": "#f6d7c3",
      "hair": "#ba742d",
      "hairStyle": "curly",
      "build": 0.92,
      "size": 0.7,
      "top": "hoodie",
      "bottom": "shorts",
      "hat": "none",
      "bag": "backpack",
      "shirt": "#ff6b82",
      "top2": "#41cbbd",
      "pants": "#41cbbd",
      "hatCol": "#41cbbd",
      "bagCol": "#41cbbd",
      "shoes": "#271a49"
    },
    "kid2": {
      "skin": "#4c2d21",
      "hair": "#211329",
      "hairStyle": "short",
      "build": 1,
      "size": 0.72,
      "top": "tee",
      "bottom": "overalls",
      "hat": "cap",
      "bag": "none",
      "shirt": "#ffbd48",
      "top2": "#4388dc",
      "pants": "#4388dc",
      "hatCol": "#4388dc",
      "bagCol": "#4388dc",
      "shoes": "#f2e8ff"
    },
    "kid3": {
      "skin": "#b0714f",
      "hair": "#6c3925",
      "hairStyle": "ponytail",
      "build": 0.88,
      "size": 0.68,
      "top": "tee",
      "bottom": "dress",
      "hat": "none",
      "bag": "crossbody",
      "shirt": "#d85cdb",
      "top2": "#ffc85a",
      "pants": "#d85cdb",
      "hatCol": "#ffc85a",
      "bagCol": "#ffc85a",
      "shoes": "#271a49"
    },
    "gardener": {
      "skin": "#c98a6a",
      "hair": "#ba742d",
      "hairStyle": "long",
      "build": 1.2,
      "size": 1,
      "top": "tee",
      "bottom": "overalls",
      "hat": "brim",
      "bag": "none",
      "shirt": "#f5853e",
      "top2": "#2fae89",
      "pants": "#2fae89",
      "hatCol": "#2fae89",
      "bagCol": "#2fae89",
      "shoes": "#f2e8ff"
    },
    "mechanic": {
      "skin": "#6e432d",
      "hair": "#211329",
      "hairStyle": "crop",
      "build": 1.18,
      "size": 1,
      "top": "tee",
      "bottom": "overalls",
      "hat": "cap",
      "bag": "none",
      "shirt": "#ff6958",
      "top2": "#4275cc",
      "pants": "#4275cc",
      "hatCol": "#4275cc",
      "bagCol": "#4275cc",
      "shoes": "#271a49"
    },
    "artist": {
      "skin": "#eebd9a",
      "hair": "#6c3925",
      "hairStyle": "long",
      "build": 0.94,
      "size": 1,
      "top": "apron",
      "bottom": "pants",
      "hat": "none",
      "bag": "none",
      "shirt": "#39c7c2",
      "top2": "#e457b4",
      "pants": "#e457b4",
      "hatCol": "#e457b4",
      "bagCol": "#e457b4",
      "shoes": "#f2e8ff"
    },
    "dancer": {
      "skin": "#8f5a3e",
      "hair": "#ba742d",
      "hairStyle": "bun",
      "build": 0.86,
      "size": 1,
      "top": "tee",
      "bottom": "dress",
      "hat": "none",
      "bag": "none",
      "shirt": "#f04b88",
      "top2": "#ffd666",
      "pants": "#f04b88",
      "hatCol": "#ffd666",
      "bagCol": "#ffd666",
      "shoes": "#271a49",
      "sleeves": "none"
    },
    "teacher": {
      "skin": "#dfa47e",
      "hair": "#211329",
      "hairStyle": "curly",
      "build": 1.1,
      "size": 1,
      "top": "sweater",
      "bottom": "skirt",
      "hat": "none",
      "bag": "crossbody",
      "shirt": "#f3a43a",
      "top2": "#6743b9",
      "pants": "#6743b9",
      "hatCol": "#6743b9",
      "bagCol": "#6743b9",
      "shoes": "#f2e8ff"
    },
    "hiker": {
      "skin": "#4c2d21",
      "hair": "#6c3925",
      "hairStyle": "short",
      "build": 1.22,
      "size": 1,
      "top": "jacket",
      "bottom": "shorts",
      "hat": "brim",
      "bag": "backpack",
      "shirt": "#f1833e",
      "top2": "#437ee4",
      "pants": "#437ee4",
      "hatCol": "#437ee4",
      "bagCol": "#437ee4",
      "shoes": "#271a49"
    },
    "commuter": {
      "skin": "#b0714f",
      "hair": "#ba742d",
      "hairStyle": "bun",
      "build": 1,
      "size": 1,
      "top": "jacket",
      "bottom": "pants",
      "hat": "none",
      "bag": "crossbody",
      "shirt": "#427edd",
      "top2": "#fac859",
      "pants": "#fac859",
      "hatCol": "#fac859",
      "bagCol": "#fac859",
      "shoes": "#f2e8ff"
    },
    "grandma": {
      "skin": "#6e432d",
      "hair": "#d7d4e4",
      "hairStyle": "bun",
      "build": 1.16,
      "size": 0.96,
      "top": "sweater",
      "bottom": "skirt",
      "hat": "none",
      "bag": "none",
      "shirt": "#b953d6",
      "top2": "#38bfae",
      "pants": "#38bfae",
      "hatCol": "#38bfae",
      "bagCol": "#38bfae",
      "shoes": "#271a49"
    },
    "skater": {
      "skin": "#f6d7c3",
      "hair": "#6c3925",
      "hairStyle": "long",
      "build": 0.89,
      "size": 1,
      "top": "hoodie",
      "bottom": "shorts",
      "hat": "beanie",
      "bag": "none",
      "shirt": "#42c6b6",
      "top2": "#9b52e1",
      "pants": "#9b52e1",
      "hatCol": "#9b52e1",
      "bagCol": "#9b52e1",
      "shoes": "#f2e8ff"
    },
    "nightout": {
      "skin": "#c98a6a",
      "hair": "#ba742d",
      "hairStyle": "short",
      "build": 0.93,
      "size": 1,
      "top": "jacket",
      "bottom": "pants",
      "hat": "none",
      "bag": "none",
      "shirt": "#a64ddb",
      "top2": "#ffc855",
      "pants": "#ffc855",
      "hatCol": "#ffc855",
      "bagCol": "#ffc855",
      "shoes": "#271a49"
    },
    "singer": {
      "skin": "#8f5a3e",
      "hair": "#211329",
      "hairStyle": "curly",
      "build": 1.03,
      "size": 1,
      "top": "tee",
      "bottom": "dress",
      "hat": "brim",
      "bag": "none",
      "shirt": "#ee7540",
      "top2": "#f9c656",
      "pants": "#ee7540",
      "hatCol": "#f9c656",
      "bagCol": "#f9c656",
      "shoes": "#f2e8ff"
    },
    "courier": {
      "skin": "#dfa47e",
      "hair": "#6c3925",
      "hairStyle": "crop",
      "build": 1.07,
      "size": 1,
      "top": "vest",
      "bottom": "shorts",
      "hat": "cap",
      "bag": "crossbody",
      "shirt": "#f8bd38",
      "top2": "#7250d9",
      "pants": "#7250d9",
      "hatCol": "#7250d9",
      "bagCol": "#7250d9",
      "shoes": "#271a49"
    },
    "traveler": {
      "skin": "#eebd9a",
      "hair": "#ba742d",
      "hairStyle": "ponytail",
      "build": 0.98,
      "size": 1,
      "top": "sweater",
      "bottom": "pants",
      "hat": "beanie",
      "bag": "backpack",
      "shirt": "#3aa7dd",
      "top2": "#e76b9f",
      "pants": "#e76b9f",
      "hatCol": "#e76b9f",
      "bagCol": "#e76b9f",
      "shoes": "#f2e8ff"
    }
  };
  /* many figures at once: positions on a loose grid, varied looks, and offsets so they don't move in lockstep.
     o: {cols, rows, w, d (spread in x and depth, units), jitter, phase (max phase offset in cycles), seed salt}.
     Each: {i, x, z, style, offset (add it to the phase), face (+-turn), dir} */
  F.crowd = function (seed, n, o = {}) {
    const cols = o.cols || Math.ceil(Math.sqrt(n * 2)), rows = Math.ceil(n / cols), w = o.w || 3, d = o.d || 1.2;
    const out = [];
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols), c = i % cols, hj = (k) => U.hash(i * 31 + seed, 7700 + k);
      out.push({
        i, row: r, col: c,
        x: (cols > 1 ? (c / (cols - 1) - 0.5) * w : 0) + (r % 2 ? w / cols * 0.5 : 0) + (hj(1) - 0.5) * (o.jitter || 0.2),
        z: (rows > 1 ? (r / (rows - 1) - 0.5) * d : 0) + (hj(2) - 0.5) * (o.jitter || 0.2) * 0.5,
        style: F.person(seed * 1000 + i, o), offset: (o.phase === undefined ? 0.25 : o.phase) * hj(3), face: (hj(4) - 0.5) * 0.3,
      });
    }
    return out.sort((a, b) => b.z - a.z);   // far rows first
  };

  /* ================================================================================== views and projection */
  F.ANGLES = { side: 0, profile: 0, '3q': 0.7, 'three-quarter': 0.7, front: Math.PI / 2, back: -Math.PI / 2, 'back-3q': -0.7, 'front-3q': 1.05 };
  /* a view: {x, y (screen px of the anchor on the floor), h (px per unit: the figure's height), angle (a name above or
     radians: 0 faces screen right, pi/2 faces the camera), dir (-1 faces screen left), tilt (radians the camera looks
     down: the floor shows as a plane), follow (true: the view moves with the pelvis, for walking on the spot)} */
  F.view = function (v = {}) {
    let yaw = typeof v.angle === 'number' ? v.angle : (F.ANGLES[v.angle || 'side'] || 0);
    if ((v.dir || 1) < 0) yaw = Math.PI - yaw;
    const tilt = v.tilt || 0;
    const out = { x: v.x === undefined ? 640 : v.x, y: v.y === undefined ? 600 : v.y, h: v.h || 300, yaw, tilt, follow: !!v.follow, cy: Math.cos(yaw), sy: Math.sin(yaw), ct: Math.cos(tilt), st: Math.sin(tilt) };
    if (typeof v.project === 'function') out.project = v.project;
    if (typeof v.debugProject === 'function') out.debugProject = v.debugProject;
    return out;
  };
  /* the projector of a view for a figure of style S whose pose root is `rootPt` (only used with follow):
     p([x, y, z] floor frame) -> [screen x, screen y, depth] (depth: larger = farther from the camera) */
  F.projector = function (view, style, rootPt) {
    const Vw = view.yaw === undefined ? F.view(view) : view, S = style || {};
    if (Vw.project) return perspectiveProjector(Vw, S, rootPt);
    const px = Vw.h * (S.size || 1), ox = Vw.follow && rootPt ? rootPt[0] : 0, oz = Vw.follow && rootPt ? rootPt[2] : 0;
    const f = (p) => {
      const X = p[0] - ox, Z = p[2] - oz;
      const e = X * Vw.cy - Z * Vw.sy, n = -X * Vw.sy - Z * Vw.cy;
      return [Vw.x + px * e, Vw.y - px * (p[1] * Vw.ct + n * Vw.st), n];
    };
    f.px = px; f.view = Vw;
    /* a direction (unit 3-vector) on screen: [dx, dy, depth component] */
    f.dir = (d) => { const e = d[0] * Vw.cy - d[2] * Vw.sy, n = -d[0] * Vw.sy - d[2] * Vw.cy; return [e, -(d[1] * Vw.ct + n * Vw.st), n]; };
    return f;
  };

  /* ================================================================================== drawing helpers */
  /* a tapered capsule a -> b (screen px, radii ra, rb) added to the current path, always wound the same way */
  const capsule = (ctx, a, b, ra, rb) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d <= Math.abs(ra - rb) + 0.01) { const big = ra >= rb ? a : b, r = Math.max(ra, rb); ctx.moveTo(big[0] + r, big[1]); ctx.arc(big[0], big[1], r, 0, TAU); return; }
    const ang = Math.atan2(dy, dx), be = Math.asin(U.clamp((ra - rb) / d, -1, 1)), q = Math.PI / 2 - be;
    ctx.moveTo(a[0] + ra * Math.cos(ang + q), a[1] + ra * Math.sin(ang + q));
    ctx.arc(a[0], a[1], ra, ang + q, ang + TAU - q);
    ctx.arc(b[0], b[1], rb, ang - q, ang + q);
    ctx.closePath();
  };
  const circle = (ctx, c, r) => { ctx.moveTo(c[0] + r, c[1]); ctx.arc(c[0], c[1], r, 0, TAU); };
  /* a closed polygon wound clockwise on screen (like capsule and circle), so unions fill without holes */
  const poly = (ctx, pts) => {
    let s = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
    const P = s >= 0 ? pts : pts.slice().reverse();
    ctx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]);
    ctx.closePath();
  };
  /* a smooth closed curve through pts (Catmull-Rom sampled), as a polygon */
  const smoothClosed = (pts, m = 4) => {
    const n = pts.length, out = [];
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      for (let k = 0; k < m; k++) {
        const t = k / m, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    return out;
  };
  F.draw2d = { capsule, circle, poly, smoothClosed };

  /* Optional perspective drawing. The callback owns placement/size/follow; its input is the unmodified floor frame.
     Camera-facing flat shapes live in local planes, whose vertices (including curved outlines) use the callback. */
  function perspectiveProjector(view, S, rootPt) {
    const f = (p) => view.project(p);
    f.px = view.h * (S.size || 1); f.view = view; f.perspective = true;
    const origin = rootPt || [0, 0, 0];
    let lastAt = null, lastFrame = null;
    f.frame = (at) => {
      if (at === lastAt) return lastFrame;
      const q = f(at), e = 0.0001, j = [];
      for (let k = 0; k < 3; k++) { const p = at.slice(); p[k] += e; const r = f(p); j.push([(r[0] - q[0]) / e, (r[1] - q[1]) / e, (r[2] - q[2]) / e]); }
      const gx = [j[0][0], j[1][0], j[2][0]], gy = [j[0][1], j[1][1], j[2][1]];
      const normal = V.norm(V.cross(gx, gy)), right = V.norm(V.cross(gy, normal)), down = V.norm(V.cross(normal, right));
      lastAt = at; lastFrame = { right, down, normal, j }; return lastFrame;
    };
    f.dir = (d, at = origin) => {
      const a = f(at), b = f(V.addk(at, d, 0.0001)), fr = f.frame(at);
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), z = V.dot(d, fr.normal);
      const k = Math.sqrt(Math.max(0, 1 - z * z)) / (l || 1);
      return [dx * k, dy * k, z * Math.sign(b[2] - a[2] || 1) * Math.sign(z || 1)];
    };
    return f;
  }
  /* Split a union into closed subpaths. Clipping outside each one in turn subtracts their UNION, including overlapping
     shoe/hand capsules and hair curls; one evenodd subtraction of the whole compound path would leave bright holes. */
  function pathTrace() {
    const paths = []; let cur = null;
    const ctx = {};
    for (const key of ['moveTo', 'lineTo', 'arc', 'ellipse', 'quadraticCurveTo', 'bezierCurveTo', 'closePath']) ctx[key] = (...args) => {
      if (key === 'moveTo' || !cur) { cur = []; paths.push(cur); }
      cur.push([key, args]);
    };
    return { ctx, paths };
  }
  function replayPath(ctx, paths) { for (const path of paths) for (const [key, args] of path) ctx[key](...args); }
  function innerBand(ctx, paths, S, width, silhouette = paths) {
    if (!paths.length || !(S.rimA > 0.01) || !(width > 0)) return;
    const big = 1e7;
    ctx.save(); ctx.beginPath(); replayPath(ctx, paths); ctx.clip();
    for (const path of silhouette) {
      ctx.beginPath(); ctx.rect(-big, -big, 2 * big, 2 * big);
      ctx.save(); ctx.translate(-S.light[0] * width, -S.light[1] * width); replayPath(ctx, [path]); ctx.restore();
      ctx.clip('evenodd');
    }
    ctx.globalAlpha *= S.rimA; ctx.fillStyle = S.rim; ctx.fillRect(-big, -big, 2 * big, 2 * big); ctx.restore();
  }
  /* Keep depth-sorted part fills, but subtract the shifted silhouette of the WHOLE attached chain.
     Each path is traced once per draw. Other chains and the torso do not erase an arm's foreground edge.
     Only a thigh's root also meets the pelvis: suppress its hip cap inside the torso. */
  function chainRims(parts, tracePart) {
    const chains = [[], [], [], []]; let torso;
    for (const p of parts) {
      if (p.order === 60) continue;
      p.rimPaths = tracePart(p);
      if (p.order === 39) torso = p.rimPaths;
      if (p.order < 34) chains[Math.floor(p.order / 10)].push(...p.rimPaths);
    }
    const garments = new Map();
    for (const p of parts) if (p.garmentGroup) {
      if (!garments.has(p.garmentGroup)) garments.set(p.garmentGroup, []);
      garments.get(p.garmentGroup).push(...p.rimPaths);
    }
    for (const p of parts) if (p.garmentGroup) p.rimUnion = garments.get(p.garmentGroup);
    for (const p of parts) if (p.order < 34) {
      p.rimUnion = chains[Math.floor(p.order / 10)];
      if ((p.order === 1 || p.order === 11) && torso) p.rimUnion = p.rimUnion.concat(torso);
    }
  }
  /* Wardrobe surfaces are skinned to the solved spine/head/thighs, never to screen axes.
     The same cached projected curves serve fill, outer halo and inner silhouette subtraction.
     Decorations belong to their garment's paint, not to its rim (no pocket/seam joint arcs). */
  F.wardrobeParts = function (R, S, X, lite, debug, torsoPath) {
    const top=S.top || 'tee', bottom=S.bottom || 'pants', hat=S.hat || 'none', bag=S.bag || 'none';
    if (top==='tee' && (bottom==='pants'||bottom==='shorts') && hat==='none' && bag==='none') return [];
    const out=[], build=S.build||1, fw=V.rotY([1,0,0],R.yawC), rt=V.rotY([0,0,1],R.yawC);
    const hf=R.headFwd, hu=R.headUp, hr=R.headR, td=(X(R.pelvis)[2]+X(R.neck)[2])/2;
    const main=S.topCol||S.shirt, accent=S.top2||S.pants, bot=S.bottomCol||S.pants;
    const at=(c,u,v,a,b)=>V.addk(V.addk(c,u,a),v,b);
    // Rounded polygon: controls AND endpoints are projected individually, including perspective.
    const curve=points=>{
      const pts=points.map(X), mids=points.map((p,i)=>X(V.lerp(p,points[(i+1)%points.length],.5)));
      let area=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];area+=a[0]*b[1]-b[0]*a[1];}
      return (ctx,off=[0,0])=>{
        const n=pts.length,idx=area>=0?Array.from({length:n},(_,i)=>i):Array.from({length:n},(_,i)=>n-1-i);
        const start=area>=0?mids[n-1]:mids[n-1];ctx.moveTo(start[0]+off[0],start[1]+off[1]);
        for(const i of idx){const p=pts[i],e=mids[area>=0?i:(i+n-1)%n];ctx.quadraticCurveTo(p[0]+off[0],p[1]+off[1],e[0]+off[0],e[1]+off[1]);}ctx.closePath();
      };
    };
    const part=(name,points,col,d,details=[],extendOutline=false)=>{
      const path=curve(points), ornaments=details.map(([ps,c])=>({path:curve(ps),col:c}));
      const shade=U.mix(col,S.shade,S.cel*.7), order=70+out.length;
      // A narrow side crescent, clipped to this garment, needs one extra fill, no mesh or texture.
      const center=points.reduce((a,b)=>V.add(a,V.mul(b,1/points.length)),[0,0,0]);
      const lit=lite?null:curve(points.map(p=>V.lerp(p,center,.09)));
      const decoration=['hoodie-pocket','coat-opening','sweater-rib','backpack-strap','crossbody-strap'].includes(name);
      const garmentGroup=name.startsWith('coat-tail')||name==='dress'?'body-cloth':null;
      // Shoulder straps are structural cloth, unlike ink/pockets on a garment.
      const outline=(ctx,off)=>{path(ctx,off);if(extendOutline)for(const o of ornaments)o.path(ctx,off);};
      const g={name,d,order,garmentGroup,path:decoration?()=>{}:outline,paint(ctx){
        ctx.save();
        // Use this renderer's exact torso outline, including its curve and projection.
        if(decoration && torsoPath){ctx.beginPath();torsoPath(ctx);ctx.clip();}
        ctx.beginPath();outline(ctx);ctx.clip();
        ctx.fillStyle=lite?col:shade;ctx.beginPath();path(ctx);ctx.fill();
        if(lit){ctx.fillStyle=col;ctx.beginPath();lit(ctx);ctx.fill();}
        for(const o of ornaments){ctx.fillStyle=o.col;ctx.beginPath();o.path(ctx);ctx.fill();}
        ctx.restore();
      }};
      if(debug)debug({name,points:points.map(p=>p.slice()),screen:points.map(X),depth:d,order});
      out.push(g);return g;
    };
    // Camera-facing envelope of a physical elliptical section, perpendicular to its spine.
    const width=(c,up,yaw,depth,wide)=>{
      const q=X(c),u=X(V.addk(c,up,.01)),dx=u[0]-q[0],dy=u[1]-q[1],len=Math.hypot(dx,dy)||1,n=[-dy/len,dx/len];
      const ax=V.rotY([depth*build,0,0],yaw),az=V.rotY([0,0,wide*build],yaw),a=X(V.add(c,ax)),b=X(V.add(c,az));
      const da=(a[0]-q[0])*n[0]+(a[1]-q[1])*n[1],db=(b[0]-q[0])*n[0]+(b[1]-q[1])*n[1],l=Math.hypot(da,db)||1;
      return V.add(V.mul(ax,da/l),V.mul(az,db/l));
    };
    const envelope=levels=>{const sides=levels.map(([c,up,yaw,d,w])=>{const v=width(c,up,yaw,d,w);return [V.add(c,v),V.sub(c,v)];});return sides.map(x=>x[0]).concat(sides.map(x=>x[1]).reverse());};
    const front=(c,x=0)=>at(c,fw,rt,.078*build,x*build);
    const patch=(a,b,wa,wb,offset=.078)=>[at(a,fw,rt,offset*build,-wa*build),at(a,fw,rt,offset*build,wa*build),at(b,fw,rt,offset*build,wb*build),at(b,fw,rt,offset*build,-wb*build)];
    // Only show a front decoration when the front surface faces this camera.
    const frontVisible=X(front(R.waist))[2] < X(R.waist)[2]-.00001;
    const chest=V.addk(R.neck,R.spineUp,-.025),belt=V.addk(R.pelvis,R.spineLow,.035);
    if(top==='hoodie'){
      const c=V.addk(V.addk(R.neck,fw,-.058*build),R.spineUp,-.018);
      const hood=envelope([[V.addk(c,R.spineUp,.038),R.spineUp,R.yawC,.042,.062],[c,R.spineUp,R.yawC,.061,.083],[V.addk(c,R.spineUp,-.052),R.spineUp,R.yawC,.034,.045]]);
      part('hood',hood,main,X(c)[2],[]);
      if(frontVisible)part('hoodie-pocket',patch(V.addk(R.waist,R.spineUp,.005),belt,.048,.058),accent,td-.004);
    }
    if(top==='jacket'||top==='labcoat'){
      // The coat's base is the ordinary long-sleeved torso. Its opening reveals the tee underneath.
      if(frontVisible)part('coat-opening',patch(chest,belt,.028,.024),accent,td-.003);
      if(top==='labcoat')for(const key of ['legL','legR']){
        const l=R[key],end=V.lerp(l.hip,l.knee,.64),up=V.norm(V.sub(l.hip,l.knee));
        part('coat-tail-'+key,envelope([[V.addk(l.hip,R.spineLow,.045),R.spineLow,R.yawH,.075,.066],[V.lerp(l.hip,end,.5),up,R.yawH,.066,.069],[end,up,R.yawH,.058,.072]]),main,(X(l.hip)[2]+X(end)[2])/2-.008);
      }
    }
    if(top==='vest'){
      const levels=[[chest,R.spineUp,R.yawC,.082,.105],[R.waist,R.spineUp,R.yawC,.069,.094],[belt,R.spineLow,R.yawH,.077,.104]];
      const bands=[];
      if(frontVisible){
        bands.push([patch(chest,belt,.017,.017),accent]);
        for(const t of [.33,.75]){const c=V.lerp(chest,belt,t);bands.push([patch(c,V.addk(c,R.spineUp,-.018),.089,.089,.086),'#e3f5db']);}
      } else {
        const back=(c)=>V.addk(c,fw,-.085*build);
        for(const t of [.33,.75]){const c=back(V.lerp(chest,belt,t));bands.push([[V.addk(c,rt,-.09*build),V.addk(c,rt,.09*build),at(c,rt,R.spineUp,.09*build,-.018),at(c,rt,R.spineUp,-.09*build,-.018)],'#e3f5db']);}
      }
      part('vest',envelope(levels),S.topCol||'#d7ef39',td-.002,bands);
    }
    if(top==='sweater'&&frontVisible)part('sweater-rib',patch(belt,V.addk(belt,R.spineLow,.024),.077,.075),accent,td-.003);
    if(bottom==='skirt'||bottom==='dress'){
      const a=V.lerp(R.legL.hip,R.legL.knee,.82),b=V.lerp(R.legR.hip,R.legR.knee,.82),mid=V.lerp(a,b,.5);
      const up=V.norm(V.sub(R.pelvis,mid)),w=width(mid,up,R.yawH,.071,.087);
      // Hem endpoints follow their own thighs; the middle fold follows their average, so a kick opens the hem.
      const aw=width(a,up,R.yawH,.065,.069),bw=width(b,up,R.yawH,.065,.069);
      const ends=[V.add(a,aw),V.sub(a,aw),V.add(b,bw),V.sub(b,bw)];
      const axis=X(V.add(mid,w)),q=X(mid),projected=p=>{const x=X(p);return (x[0]-q[0])*(axis[0]-q[0])+(x[1]-q[1])*(axis[1]-q[1]);};ends.sort((a,b)=>projected(b)-projected(a));
      const c=V.addk(R.pelvis,R.spineLow,.056),v=width(c,R.spineLow,R.yawH,.077,.102);
      part(bottom,[V.add(c,v),V.addk(V.add(R.pelvis,v),R.spineLow,-.02),ends[0],V.addk(mid,up,-.012),ends.at(-1),V.addk(V.sub(R.pelvis,v),R.spineLow,-.02),V.sub(c,v)],bottom==='dress'?main:bot,Math.min(td,X(mid)[2])-.006);
    }
    if(top==='apron'&&frontVisible){
      const end=V.lerp(V.lerp(R.legL.hip,R.legL.knee,.66),V.lerp(R.legR.hip,R.legR.knee,.66),.5);
      const upper=patch(chest,belt,.055,.075,.088),lower=patch(belt,end,.075,.1,.088);
      part('apron',[upper[0],upper[1],upper[2],lower[2],lower[3],upper[3]],S.topCol||'#ffd16b',Math.min(td,X(front(end))[2])-.006,
        lite?[]:[[patch(R.waist,belt,.04,.045,.091),accent]]);
    }
    if(bottom==='overalls'&&frontVisible){
      const bib=patch(V.addk(chest,R.spineUp,-.055),belt,.063,.075,.085),straps=[];
      for(const sign of [-1,1]){const a=V.addk(chest,rt,sign*.05*build),b=V.addk(V.addk(chest,R.spineUp,-.095),rt,sign*.05*build);straps.push([patch(a,b,.012,.012,.086),bot]);}
      part('overall-bib',bib,bot,td-.004,straps,true);
    }
    if(bag==='backpack'){
      const c=V.addk(V.lerp(R.neck,R.waist,.55),fw,-.11*build);
      const points=envelope([[V.addk(c,R.spineUp,.08),R.spineUp,R.yawC,.043,.062],[c,R.spineUp,R.yawC,.055,.084],[V.addk(c,R.spineUp,-.095),R.spineUp,R.yawC,.045,.074]]);
      part('backpack',points,S.bagCol||accent,X(c)[2]);
      if(frontVisible)for(const sign of [-1,1]){const a=V.addk(chest,rt,sign*.075*build),b=V.addk(R.waist,rt,sign*.065*build);part('backpack-strap',patch(a,b,.009,.009,.086),S.bagCol||accent,td-.005);}
    } else if(bag==='crossbody'){
      const c=at(R.pelvis,fw,rt,.078*build,.1*build),a=V.addk(chest,rt,-.075*build);
      const d=Math.min(X(c)[2],td)-.005;
      if(frontVisible){part('crossbody-strap',patch(a,V.addk(R.pelvis,rt,.1*build),.008,.008,.09),S.bagCol||accent,d);}
      part('crossbody',envelope([[V.addk(c,R.spineLow,.015),R.spineLow,R.yawH,.036,.049],[V.addk(c,R.spineLow,-.065),R.spineLow,R.yawH,.04,.055]]),S.bagCol||accent,X(c)[2]-.006);
    }
    if(hat!=='none'){
      const c=V.addk(R.head,hu,hr*.43),crown=V.addk(R.head,hu,hr*(hat==='beanie'?1.4:1.18));
      // The crown uses headUp (nod/tilt) and headFwd (turn), never global vertical.
      const right=V.norm(V.cross(hf,hu)),q=X(c),u=X(V.add(c,hu)),n=[-(u[1]-q[1]),u[0]-q[0]];
      const f=X(V.add(c,hf)),r=X(V.add(c,right)),df=(f[0]-q[0])*n[0]+(f[1]-q[1])*n[1],dr=(r[0]-q[0])*n[0]+(r[1]-q[1])*n[1],len=Math.hypot(df,dr)||1;
      const side=V.add(V.mul(hf,df/len),V.mul(right,dr/len));
      const w=hr*(hat==='hardhat'?1.17:1.1),points=[V.addk(c,side,w),V.addk(V.lerp(c,crown,.75),side,w*.92),V.addk(crown,side,w*.3),V.addk(crown,side,-w*.3),V.addk(V.lerp(c,crown,.75),side,-w*.92),V.addk(c,side,-w)];
      const details=[],col=S.hatCol||(hat==='hardhat'?'#ffd34d':accent);
      // Brim is part of the same silhouette and paint: no seam rim at its attachment.
      if(hat==='brim'||hat==='hardhat'||hat==='cap'){
        const center=hat==='cap'?V.addk(c,hf,hr*.6):c,wide=hr*(hat==='brim'?1.85:hat==='cap'?1.12:1.35);
        points.push(V.addk(center,side,-wide),V.addk(V.addk(center,hu,-hr*.13),side,-wide),V.addk(V.addk(center,hu,-hr*.13),side,wide),V.addk(center,side,wide));
      }
      if(hat==='beanie')details.push([[V.addk(c,side,-w),V.addk(c,side,w),at(c,side,hu,w,hr*.19),at(c,side,hu,-w,hr*.19)],S.top2||U.mix(col,'#ffffff',.25)]);
      part('hat-'+hat,points,col,X(R.head)[2]-.041,details);
    }
    return out;
  };

  F.innerBand = innerBand; F.pathTrace = pathTrace; F.chainRims = chainRims;
  const pointInPlane = (c, fr, x, y) => [c[0] + fr.right[0] * x + fr.down[0] * y, c[1] + fr.right[1] * x + fr.down[1] * y, c[2] + fr.right[2] * x + fr.down[2] * y];
  // Unit-circle cubic controls, shared by heads, discs and floor-shadow rings.
  const CIRCLE_CUBICS = [[1, 0.5522847498307936, 0.5522847498307936, 1, 0, 1], [-0.5522847498307936, 1, -1, 0.5522847498307936, -1, 0], [-1, -0.5522847498307936, -0.5522847498307936, -1, 0, -1], [0.5522847498307936, -1, 1, -0.5522847498307936, 1, 0]];
  function disc3(ctx, X, c, rx, ry = rx, fr = X.frame(c), ox = 0, oy = 0) {
    const point = (x, y) => X(pointInPlane(c, fr, ox + rx * x, oy + ry * y));
    const a = point(1, 0); ctx.moveTo(a[0], a[1]);
    for (const q of CIRCLE_CUBICS) { const b = point(q[0], q[1]), c = point(q[2], q[3]), d = point(q[4], q[5]); ctx.bezierCurveTo(b[0], b[1], c[0], c[1], d[0], d[1]); }
    ctx.closePath();
  }
  function capsule3(ctx, X, a, b, ra, rb, fr, k = 1, lx = 0, ly = 0) {
    const cache = fr.capsules || (fr.capsules = []);
    let shape;
    for (const c of cache) if (c.a === a && c.b === b && c.ra === ra && c.rb === rb) { shape = c; break; }
    if (!shape) {
      const pa = X(a), pb = X(b), dx = pb[0] - pa[0], dy = pb[1] - pa[1], d = Math.hypot(dx, dy);
      shape = { a, b, ra, rb, states: [], ends: [] }; cache.push(shape);
      if (d < Math.abs(ra - rb) * X.px + 0.01) shape.disc = true;
      else {
        const th = Math.atan2(dy, dx), be = Math.asin(U.clamp((ra - rb) * X.px / d, -1, 1)), q = Math.PI / 2 - be;
        for (const [c, r, start, end] of [[a, ra, th + q, th + TAU - q], [b, rb, th - q, th + q]]) {
          const n = Math.max(ra, rb) * X.px < 4 ? 1 : 2, step = (end - start) / n, h = 4 / 3 * Math.tan(step / 4), dc = Math.cos(step), ds = Math.sin(step);
          let cs = Math.cos(start), sn = Math.sin(start);
          const controls = [cs, sn];
          for (let i = 0; i < n; i++) { const ce = cs * dc - sn * ds, se = sn * dc + cs * ds; controls.push(cs - h * sn, sn + h * cs, ce + h * se, se - h * ce, ce, se); cs = ce; sn = se; }
          shape.ends.push({ c, r, controls });
        }
      }
    }
    if (shape.disc) { const r = Math.max(ra, rb); disc3(ctx, X, ra >= rb ? a : b, r * k, r * k, fr, lx * r, ly * r); return; }
    let paths;
    for (const state of shape.states) if (state.k === k && state.lx === lx && state.ly === ly) { paths = state.paths; break; }
    if (!paths) {
      paths = [];
      for (const { c, r, controls } of shape.ends) {
        const out = [];
        for (let i = 0; i < controls.length; i += 2) { const p = X(pointInPlane(c, fr, r * (k * controls[i] + lx), r * (k * controls[i + 1] + ly))); out.push(p[0], p[1]); }
        paths.push(out);
      }
      shape.states.push({ k, lx, ly, paths });
    }
    const p = paths[0], q = paths[1]; ctx.moveTo(p[0], p[1]);
    ctx.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); if (p.length > 8) ctx.bezierCurveTo(p[8], p[9], p[10], p[11], p[12], p[13]);
    ctx.lineTo(q[0], q[1]); ctx.bezierCurveTo(q[2], q[3], q[4], q[5], q[6], q[7]); if (q.length > 8) ctx.bezierCurveTo(q[8], q[9], q[10], q[11], q[12], q[13]); ctx.closePath();
  }
  /* Project a planar illustration (head/glass brain/hair) without a screen-space scale approximation. Curve controls are built
     in its physical plane before projection; canvas line widths intentionally remain in view.h pixels. */
  function planeCanvas(ctx, X, centre, fr, px) {
    let m = [1, 0, 0, 1, 0, 0], stack = [], last = null;
    const world = (x, y) => pointInPlane(centre, fr, (m[0] * x + m[2] * y + m[4]) / px, (m[1] * x + m[3] * y + m[5]) / px);
    const p = (x, y) => X(world(x, y));
    const line = (x, y, move = false) => { const q = p(x, y); ctx[move ? 'moveTo' : 'lineTo'](q[0], q[1]); last = [x, y]; };
    const mul = (a,b,c,d,e,f) => { m = [m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5]]; };
    const methods = {
      save() { stack.push(m.slice()); ctx.save(); }, restore() { m = stack.pop(); ctx.restore(); },
      translate(x,y) { mul(1,0,0,1,x,y); }, scale(x,y) { mul(x,0,0,y,0,0); }, rotate(a) { mul(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0); }, transform: mul,
      beginPath() { last=null; ctx.beginPath(); }, moveTo(x,y) { line(x,y,true); }, lineTo(x,y) { line(x,y); },
      ellipse(x,y,rx,ry,rot,a,b,ccw=false) {
        let span=b-a; if(!ccw) {if(span>=TAU)span=TAU;else while(span<0)span+=TAU;}else {if(span<=-TAU)span=-TAU;else while(span>0)span-=TAU;}
        const n=Math.max(1,Math.ceil(Math.abs(span)/(Math.PI/2))),step=span/n,h=4/3*Math.tan(step/4),cr=Math.cos(rot),sr=Math.sin(rot),dc=Math.cos(step),ds=Math.sin(step);
        const at=(u,v)=>[x+rx*u*cr-ry*v*sr,y+rx*u*sr+ry*v*cr];
        let cs=Math.cos(a),sn=Math.sin(a),q=at(cs,sn);line(q[0],q[1],!last);
        for(let i=0;i<n;i++){const ce=cs*dc-sn*ds,se=sn*dc+cs*ds, q1=at(cs-h*sn,sn+h*cs),q2=at(ce+h*se,se-h*ce),q3=at(ce,se),p1=p(...q1),p2=p(...q2),p3=p(...q3);ctx.bezierCurveTo(p1[0],p1[1],p2[0],p2[1],p3[0],p3[1]);last=q3;cs=ce;sn=se;}
      },
      arc(x,y,r,a,b,ccw) { methods.ellipse(x,y,r,r,0,a,b,ccw); },
      quadraticCurveTo(x1,y1,x2,y2) { const a=last||[x1,y1]; for(let i=1;i<=6;i++){const t=i/6,u=1-t;line(u*u*a[0]+2*u*t*x1+t*t*x2,u*u*a[1]+2*u*t*y1+t*t*y2);} },
      bezierCurveTo(x1,y1,x2,y2,x3,y3) { const a=last||[x1,y1];for(let i=1;i<=8;i++){const t=i/8,u=1-t;line(u*u*u*a[0]+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,u*u*u*a[1]+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3);} },
      rect(x,y,w,h) {line(x,y,true);line(x+w,y);line(x+w,y+h);line(x,y+h);ctx.closePath();},
      fillRect(x,y,w,h) {ctx.beginPath();methods.rect(x,y,w,h);ctx.fill();},
      createRadialGradient(x0,y0,r0,x1,y1,r1) {const a=p(x0,y0),b=p(x1,y1),ar=p(x0+r0,y0),br=p(x1+r1,y1);return ctx.createRadialGradient(a[0],a[1],Math.hypot(ar[0]-a[0],ar[1]-a[1]),b[0],b[1],Math.hypot(br[0]-b[0],br[1]-b[1]));},
      createLinearGradient(x0,y0,x1,y1) {const a=p(x0,y0),b=p(x1,y1);return ctx.createLinearGradient(a[0],a[1],b[0],b[1]);},
    };
    return new Proxy(methods,{get(t,k){if(k in t)return t[k];const v=ctx[k];return typeof v==='function'?v.bind(ctx):v;},set(t,k,v){ctx[k]=k==='lineWidth'?v*Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2])):v;return true;}});
  }
  function projectedShadow(ctx, R, X, S, alphaApplied = false) {
    if (!(S.shadow > 0.01)) return;
    const feet=[R.legL,R.legR], lo=Math.min(...feet.map(f=>Math.min(f.heel[1],f.ball[1],f.toe[1]))), fade=U.clamp(1-Math.max(0,lo)/0.45);
    const cx=(feet[0].ball[0]+feet[1].ball[0]+feet[0].heel[0]+feet[1].heel[0])/4,cz=(feet[0].ball[2]+feet[1].ball[2])/2;
    const fr={right:[1,0,0],down:[0,0,1]}, c=[(cx+R.pelvis[0])/2,0,(cz+R.pelvis[2])/2];
    const spread=Math.hypot(feet[0].ball[0]-feet[1].ball[0],feet[0].ball[2]-feet[1].ball[2]);
    const alpha = ctx.globalAlpha * (alphaApplied ? 1 : S.alpha);
    const blob=(at,r,a)=>{ if(a<=0.01)return;ctx.save();ctx.fillStyle=S.shadowCol;for(let i=5;i>=1;i--){ctx.globalAlpha=alpha*a*(i===5?0.025:0.12);ctx.beginPath();disc3(ctx,X,at,r*i/5,r*i/5,fr);ctx.fill();}ctx.restore(); };
    blob(c,(0.17+spread*0.4)*(1-0.3*(1-fade)),S.shadow*fade);
    for(const f of feet)blob([(f.heel[0]+f.toe[0])/2,0,(f.heel[2]+f.toe[2])/2],0.075,S.shadow*0.9*U.clamp(1-Math.min(f.heel[1],f.ball[1],f.toe[1])/0.05));
  }
  F.projectedShadow = projectedShadow;
  /* Move modules may add prop painters using both X.p(3D points) and screen-space ornament (circles, rims, labels).
     Keep explicit 3D points exact, and lift ornamental coordinates into the nearest projected point's tangent plane
     before projecting them too. This lets existing painters opt in without editing any move module. */
  const PROP_CANVASES = new WeakMap();
  function perspectiveCustomProp(ctx, it, PX) {
    const X = PX.p, anchors = [], exact = new Map();
    let active = null;
    const p = (world) => {
      const q = X(world); let column = exact.get(q[0]); const old = column && column.get(q[1]); if (old) { active = old; return q; } const a = active = { world, q, fr: null, dirs: [] }; anchors.push(a); if (!column) { column = new Map(); exact.set(q[0], column); } column.set(q[1], a); return q;
    };
    Object.assign(p, X);
    p.dir = (d, at) => {
      const q = X.dir(d, at || (active ? active.world : undefined));
      if (active && (!at || at === active.world)) {
        active.dirs.push({ d, q });
        const n = active.dirs.length;
        if (n >= 2) {
          const a = active.dirs[n - 2], b = active.dirs[n - 1], det = a.q[0] * b.q[1] - a.q[1] * b.q[0];
          if (Math.abs(det) > 1e-6) active.plane = { a, b, det };
        }
      }
      return q;
    };
    for (const name of ptsOf(it.type)) if (it[name]) p(it[name]);
    let m = [1, 0, 0, 1, 0, 0], stack = [], started = false;
    const map = (x, y) => {
      const sx = m[0] * x + m[2] * y + m[4], sy = m[1] * x + m[3] * y + m[5];
      const column = exact.get(sx), hit = column && column.get(sy); if (hit) return hit.q;
      // Painters such as panels supply two physical axes with X.p.dir. Preserve that plane (and avoid searching
      // unrelated earlier vertices); screen-only ornaments without axes use the nearest anchor's billboard plane.
      if (active && active.plane) {
        const { a, b, det } = active.plane, dx = (sx - active.q[0]) / X.px, dy = (sy - active.q[1]) / X.px;
        const u = (dx * b.q[1] - dy * b.q[0]) / det, v = (a.q[0] * dy - a.q[1] * dx) / det;
        return X(V.addk(V.addk(active.world, a.d, u), b.d, v));
      }
      let best = null, distance = Infinity;
      for (const a of anchors) { const d = (a.q[0] - sx) ** 2 + (a.q[1] - sy) ** 2; if (d < distance) { best = a; distance = d; } }
      if (!best) throw new Error('FIGURE: projected custom prop needs at least one X.p point');
      const fr = best.fr || (best.fr = X.frame(best.world));
      return X(pointInPlane(best.world, fr, (sx - best.q[0]) / X.px, (sy - best.q[1]) / X.px));
    };
    const transform = (a, b, c, d, e, f) => { m = [m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5]]; };
    const methods = {
      save() { stack.push(m.slice()); ctx.save(); }, restore() { m = stack.pop(); ctx.restore(); },
      translate(x, y) { transform(1, 0, 0, 1, x, y); }, rotate(a) { transform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0); }, scale(x,y) { transform(x,0,0,y,0,0); }, transform,
      beginPath() { started = false; ctx.beginPath(); },
      moveTo(x, y) { const q = map(x, y); ctx.moveTo(q[0], q[1]); started = true; },
      lineTo(x, y) { const q = map(x, y); ctx.lineTo(q[0], q[1]); started = true; },
      quadraticCurveTo(x, y, x1, y1) { const a = map(x, y), b = map(x1, y1); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); },
      bezierCurveTo(x, y, x1, y1, x2, y2) { const a=map(x,y), b=map(x1,y1), c=map(x2,y2); ctx.bezierCurveTo(a[0],a[1],b[0],b[1],c[0],c[1]); },
      ellipse(x, y, rx, ry, rotation, start, end, ccw = false) {
        let span = end - start;
        if (!ccw) { if(span>=TAU)span=TAU;else while(span<0)span+=TAU; } else { if(span<=-TAU)span=-TAU;else while(span>0)span-=TAU; }
        const n = Math.max(1, Math.ceil(Math.abs(span)/(Math.PI/2))), step = span/n, h=4/3*Math.tan(step/4), cr=Math.cos(rotation), sr=Math.sin(rotation);
        const at=(u,v)=>[x+rx*u*cr-ry*v*sr,y+rx*u*sr+ry*v*cr];
        let cs=Math.cos(start), sn=Math.sin(start), a=at(cs,sn); methods[started?'lineTo':'moveTo'](...a);
        const dc=Math.cos(step), ds=Math.sin(step);
        for(let i=0;i<n;i++){const ce=cs*dc-sn*ds,se=sn*dc+cs*ds;methods.bezierCurveTo(...at(cs-h*sn,sn+h*cs),...at(ce+h*se,se-h*ce),...at(ce,se));cs=ce;sn=se;}
      },
      arc(x,y,r,a,b,ccw) { methods.ellipse(x,y,r,r,0,a,b,ccw); },
      rect(x,y,w,h) { methods.moveTo(x,y);methods.lineTo(x+w,y);methods.lineTo(x+w,y+h);methods.lineTo(x,y+h);ctx.closePath(); },
      fillRect(x,y,w,h) { methods.beginPath();methods.rect(x,y,w,h);ctx.fill(); },
      createLinearGradient(x,y,x1,y1) { const a=map(x,y),b=map(x1,y1);return ctx.createLinearGradient(a[0],a[1],b[0],b[1]); },
      createRadialGradient(x,y,r,x1,y1,r1) { const a=map(x,y),b=map(x1,y1),ar=map(x+r,y),br=map(x1+r1,y1);return ctx.createRadialGradient(a[0],a[1],Math.hypot(ar[0]-a[0],ar[1]-a[1]),b[0],b[1],Math.hypot(br[0]-b[0],br[1]-b[1])); },
    };
    const g = new Proxy(methods, { get(t,k) { if(k in t)return t[k];const v=ctx[k];return typeof v==='function'?v.bind(ctx):v; }, set(t,k,v) { ctx[k]=v;return true; } });
    PROP_CANVASES.set(g, { ctx, X, identity: () => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0 });
    F.PROPS[it.type].draw(g, it, Object.assign({}, PX, { p }), 'fill');
  }

  // Semantic painter IDs are independent of depth order and view. No scopes on legacy calls.
  function painterId(p) {
    if (p.partId) return p.partId;
    const n=p.order;
    if(n===1||n===2)return 'leg-L'; if(n===11||n===12)return 'leg-R';
    if(n===3)return 'foot-L'; if(n===13)return 'foot-R';
    if(n===21||n===22)return 'arm-L'; if(n===31||n===32)return 'arm-R';
    if(n===23)return 'hand-L'; if(n===33)return 'hand-R';
    if(n===41||n===50)return 'head'; if(n===60)return 'held-R';
    return 'torso';
  }
  function garmentId(g) { return /hat|cap|beanie|brim/.test(g.name) ? 'head' : 'torso'; }
  function propPartId(it,R) {
    const pts=ptsOf(it.type).map(k=>it[k]&&resolvePoint(R,it[k],it.frame)).filter(Boolean);
    if(!pts.length)return 'held-R';
    const q=pts.reduce((a,b)=>V.add(a,V.mul(b,1/pts.length)),[0,0,0]);
    return V.len(V.sub(q,R.armL.hand))<V.len(V.sub(q,R.armR.hand))?'held-L':'held-R';
  }
  // Scope-aware shadow entry for composed library people. Uses the same core shadow geometry,
  // avoiding crowd sprite canvases inside EXPLAIN.parts' geometric capture context.
  F.drawPartShadow = function(ctx,pose,style,view) {
    const S=F.style(style),R=F.solve(pose,S),X=F.projector(F.view(view),S,[R.pose.root.x,0,R.pose.root.z]);
    const paint=()=>{ctx.save();try{if(S.alpha!==1)ctx.globalAlpha*=S.alpha;
      if(view.project)projectedShadow(ctx,R,X,S,true);else groundShadow(ctx,R,X,S,X.px);
    }finally{ctx.restore();}};
    const scope=view.partScope||S.partScope;
    if(scope)scope(ctx,'shadow',paint,R,X);else paint();
  };
  // Resolve mapped geometry without changing the pose or registering its private painter.
  function libraryInfo(it, R, X, fallback) {
    const H=root.EXPLAIN && root.EXPLAIN.objectKit, sp=H && H.specs[it.piece];
    const o=it.o||{}, slot=sp && sp.slots.find(s=>s.id===o.component);
    if(o.placement && (o.geometry || o.component))throw new Error('FIGURE: placement cannot be combined with component geometry');
    if(sp && o.geometry && (!slot || !o.geometry[slot.id]))throw new Error('FIGURE: mapped geometry requires a valid component');
    if(o.placement && !sp)throw new Error('FIGURE: placement requires an objects-pack piece');
    const source=(slot && o.geometry && o.geometry[slot.id]) || o.placement;
    if(!source)return {depth:X(resolvePoint(R,it.at||'handR',it.frame))[2]+(it.depth||0)};
    if(['angle','dx','dy'].some(k=>it[k]))throw new Error('FIGURE: mapped geometry owns its placement; use source coordinates');
    const geometry={...source}, frame=source.frame||it.frame, fields=H.fields(slot?slot.type:source.type);
    for(const k of fields)if(geometry[k])geometry[k]=resolvePoint(R,geometry[k],frame);
    for(const k of ['axis','right','up','fwd','face','neck'])if(geometry[k])geometry[k]=resolveDir(R,geometry[k],frame);
    const points=fields.map(k=>geometry[k]).filter(Boolean);
    const center=points.reduce((a,b)=>V.add(a,V.mul(b,1/points.length)),[0,0,0]);
    const partId=points.length && V.len(V.sub(center,R.armL.hand))<V.len(V.sub(center,R.armR.hand))?'held-L':'held-R';
    return {geometry,fields,slot,points,partId,placement:!!o.placement,pivot:sp.pivot,
      depth:(points.length?points.reduce((s,p)=>s+X(p)[2],0)/points.length:fallback)+(it.depth??geometry.depth??0),
      rim:it.rim!==false && geometry.rim!==false && ['ball','plate','block','box'].includes(slot?slot.type:source.type)};
  }
  function libraryPaint(ctx,it,PX,pass,draw,fields) {
    if(!PX.p.perspective)return draw(ctx,it,PX,pass);
    if(pass==='rim')return ['ball','plate','block','box'].includes(it.type)?perspectivePropOutline(ctx,it,PX):undefined;
    if(perspectiveProp(ctx,it,PX))return;
    if(it.type==='book'||it.type==='box')return draw(ctx,it,PX,pass);
    return libraryPerspectiveCustom(ctx,it,PX,draw,fields);
  }
  function libraryPerspectiveCustom(ctx, it, PX, draw, fields) {
    const X = PX.p, anchors = [], exact = new Map();
    let active = null;
    const p = (world) => {
      const q = X(world); let column = exact.get(q[0]); const old = column && column.get(q[1]); if (old) { active = old; return q; } const a = active = { world, q, fr: null, dirs: [] }; anchors.push(a); if (!column) { column = new Map(); exact.set(q[0], column); } column.set(q[1], a); return q;
    };
    Object.assign(p, X);
    p.dir = (d, at) => {
      const q = X.dir(d, at || (active ? active.world : undefined));
      if (active && (!at || at === active.world)) {
        active.dirs.push({ d, q });
        const n = active.dirs.length;
        if (n >= 2) {
          const a = active.dirs[n - 2], b = active.dirs[n - 1], det = a.q[0] * b.q[1] - a.q[1] * b.q[0];
          if (Math.abs(det) > 1e-6) active.plane = { a, b, det };
        }
      }
      return q;
    };
    for (const name of fields) if (it[name]) p(it[name]);
    let m = [1, 0, 0, 1, 0, 0], stack = [], started = false;
    const map = (x, y) => {
      const sx = m[0] * x + m[2] * y + m[4], sy = m[1] * x + m[3] * y + m[5];
      const column = exact.get(sx), hit = column && column.get(sy); if (hit) return hit.q;
      // Painters such as panels supply two physical axes with X.p.dir. Preserve that plane (and avoid searching
      // unrelated earlier vertices); screen-only ornaments without axes use the nearest anchor's billboard plane.
      if (active && active.plane) {
        const { a, b, det } = active.plane, dx = (sx - active.q[0]) / X.px, dy = (sy - active.q[1]) / X.px;
        const u = (dx * b.q[1] - dy * b.q[0]) / det, v = (a.q[0] * dy - a.q[1] * dx) / det;
        return X(V.addk(V.addk(active.world, a.d, u), b.d, v));
      }
      let best = null, distance = Infinity;
      for (const a of anchors) { const d = (a.q[0] - sx) ** 2 + (a.q[1] - sy) ** 2; if (d < distance) { best = a; distance = d; } }
      if (!best) throw new Error('FIGURE: projected custom prop needs at least one X.p point');
      const fr = best.fr || (best.fr = X.frame(best.world));
      return X(pointInPlane(best.world, fr, (sx - best.q[0]) / X.px, (sy - best.q[1]) / X.px));
    };
    const transform = (a, b, c, d, e, f) => { m = [m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5]]; };
    const methods = {
      save() { stack.push(m.slice()); ctx.save(); }, restore() { m = stack.pop(); ctx.restore(); },
      translate(x, y) { transform(1, 0, 0, 1, x, y); }, rotate(a) { transform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0); }, scale(x,y) { transform(x,0,0,y,0,0); }, transform,
      beginPath() { started = false; ctx.beginPath(); },
      moveTo(x, y) { const q = map(x, y); ctx.moveTo(q[0], q[1]); started = true; },
      lineTo(x, y) { const q = map(x, y); ctx.lineTo(q[0], q[1]); started = true; },
      quadraticCurveTo(x, y, x1, y1) { const a = map(x, y), b = map(x1, y1); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); },
      bezierCurveTo(x, y, x1, y1, x2, y2) { const a=map(x,y), b=map(x1,y1), c=map(x2,y2); ctx.bezierCurveTo(a[0],a[1],b[0],b[1],c[0],c[1]); },
      ellipse(x, y, rx, ry, rotation, start, end, ccw = false) {
        let span = end - start;
        if (!ccw) { if(span>=TAU)span=TAU;else while(span<0)span+=TAU; } else { if(span<=-TAU)span=-TAU;else while(span>0)span-=TAU; }
        const n = Math.max(1, Math.ceil(Math.abs(span)/(Math.PI/2))), step = span/n, h=4/3*Math.tan(step/4), cr=Math.cos(rotation), sr=Math.sin(rotation);
        const at=(u,v)=>[x+rx*u*cr-ry*v*sr,y+rx*u*sr+ry*v*cr];
        let cs=Math.cos(start), sn=Math.sin(start), a=at(cs,sn); methods[started?'lineTo':'moveTo'](...a);
        const dc=Math.cos(step), ds=Math.sin(step);
        for(let i=0;i<n;i++){const ce=cs*dc-sn*ds,se=sn*dc+cs*ds;methods.bezierCurveTo(...at(cs-h*sn,sn+h*cs),...at(ce+h*se,se-h*ce),...at(ce,se));cs=ce;sn=se;}
      },
      arc(x,y,r,a,b,ccw) { methods.ellipse(x,y,r,r,0,a,b,ccw); },
      rect(x,y,w,h) { methods.moveTo(x,y);methods.lineTo(x+w,y);methods.lineTo(x+w,y+h);methods.lineTo(x,y+h);ctx.closePath(); },
      fillRect(x,y,w,h) { methods.beginPath();methods.rect(x,y,w,h);ctx.fill(); },
      createLinearGradient(x,y,x1,y1) { const a=map(x,y),b=map(x1,y1);return ctx.createLinearGradient(a[0],a[1],b[0],b[1]); },
      createRadialGradient(x,y,r,x1,y1,r1) { const a=map(x,y),b=map(x1,y1),ar=map(x+r,y),br=map(x1+r1,y1);return ctx.createRadialGradient(a[0],a[1],Math.hypot(ar[0]-a[0],ar[1]-a[1]),b[0],b[1],Math.hypot(br[0]-b[0],br[1]-b[1])); },
    };
    const g = new Proxy(methods, { get(t,k) { if(k in t)return t[k];const v=ctx[k];return typeof v==='function'?v.bind(ctx):v; }, set(t,k,v) { ctx[k]=v;return true; } });
    PROP_CANVASES.set(g, { ctx, X, identity: () => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0 });
    draw(g, it, Object.assign({}, PX, { p }), 'fill');
  }
  // Library props use 100 local units per metre; a FIGURE unit is 1.75 metres.
  F.libraryProp = function(ctx, it, R, X, px, S, ro=[0,0], pass='fill', info=libraryInfo(it,R,X,0)) {
    const api=root.EXPLAIN && root.EXPLAIN[it.piece], m=api && api.meta;
    if(!api || typeof api.draw!=='function' || !m || !Array.isArray(m.metres) || m.metres.length!==2 || !m.metres.every(x=>Number.isFinite(x)&&x>0) || !Number.isFinite(m.upright) || !m.grips)
      throw new Error('FIGURE: not a holdable EXPLAIN piece: '+it.piece);
    const grip=m.grips[it.grip || 'main'];
    if(!Array.isArray(grip) || grip.length!==2 || !grip.every(Number.isFinite))throw new Error('FIGURE: unknown grip '+(it.grip||'main'));
    for(const k of ['angle','dx','dy'])if(it[k]!==undefined&&!Number.isFinite(it[k]))throw new TypeError('FIGURE: finite '+k+' required');
    if(info.geometry) {
      if(pass==='rim'&&!info.rim)return;
      let project=X;
      if(info.placement) {
        const anchor=info.geometry.at||info.geometry.grip||info.geometry.a||info.geometry.tail||[0,0,0];
        const shift=p=>V.add(anchor,V.sub(p,info.pivot));
        project=p=>X(shift(p));Object.assign(project,X);
        project.dir=(d,at)=>X.dir(d,at?shift(at):anchor);
        if(X.frame)project.frame=at=>X.frame(shift(at));
      }
      // World geometry already contains placement and orientation. Use the exact host
      // arithmetic (including non-affine projection), without a canceling hold transform.
      api.draw(ctx,{ox:0,oy:0,s:px/175},{...it.o,
        ...(!info.placement?{geometry:{...it.o.geometry,[info.slot.id]:info.geometry}}:{}),pass,
        figure:{project,view:X.view,style:S,px,ro,paint:libraryPaint}});
      return;
    }
    if(pass==='rim')return;
    const at=it.at || 'handR', q=resolvePoint(R,at,it.frame), a=X(q);
    const side=typeof at==='string' && /L$/.test(at)?'L':'R', arm=R['arm'+side];
    const dir=typeof at==='string' && /^(hand|wrist)/.test(at) ? (arm.fingers||arm.dir) : [1,0,0];
    const d=X(V.addk(q,dir,0.01)), angle=Math.atan2(d[1]-a[1],d[0]-a[0])+(it.angle||0);
    const scale=px/175;
    ctx.save();
    try {ctx.translate(a[0]+(it.dx||0)*px,a[1]+(it.dy||0)*px);ctx.rotate(angle);
      api.draw(ctx,{ox:-grip[0]*scale,oy:-grip[1]*scale,s:scale},it.o||{});
    } finally {ctx.restore();}
    return a.slice(0,2);
  };
  function drawPerspective(ctx, pose, style, view, lite) {
    const S=F.style(style),R=F.solve(pose,S),X=F.projector(F.view(view),S),px=X.px,build=S.build||1,thick=Math.pow(build,0.7);
    const parts=[],td=(X(R.pelvis)[2]+X(R.neck)[2])/2,shade=(c,d)=>U.mix(c,S.shade,U.clamp((d-td)/0.1)*S.far);
    const rimW=S.rimMode==='inner'?Math.max(0,px*0.0095*S.rimW):Math.max(1.2,px*0.0095*S.rimW);
    const scope=(view && view.partScope)||S.partScope;
    const add=(d,order,path,paint,partId)=>parts.push({d,order,path,paint,partId});
    const capsulePart=(a,b,ra,rb,col,bias,order)=>{
      const fr=X.frame(V.mul(V.add(a,b),0.5)),d=(X(a)[2]+X(b)[2])/2+bias,c=shade(col,d);
      const path=(g,k=1,lx=0,ly=0)=>capsule3(g,X,a,b,ra,rb,fr,k,lx,ly);
      add(d,order,path,()=>{ctx.fillStyle=U.mix(c,S.shade,S.cel);ctx.beginPath();path(ctx);ctx.fill();if(!lite||ra*px>5.5){ctx.fillStyle=c;ctx.beginPath();path(ctx,0.84,S.light[0]*0.13,S.light[1]*0.13);ctx.fill();}});
    };
    const T=F.THICK;
    for(const [key,o] of [['legL',0],['legR',10]]) {
      const l=R[key];capsulePart(l.hip,l.knee,T.thigh[0]*thick,T.thigh[1]*thick,(S.bottom==='skirt'||S.bottom==='dress')?S.skin:S.pants,0.012,o+1);
      capsulePart(l.knee,l.ankle,T.shin[0]*thick,T.shin[1]*thick,S.legs==='shorts'?S.skin:S.pants,0.012,o+2);
      const heel=V.addk(l.heel,l.nd,-T.shoe*0.95),ball=V.addk(l.ball,l.nd,-T.shoe*0.85),toe=V.addk(l.toe,l.tn,-T.shoe*0.3),r=T.shoe*thick,fr=X.frame(ball),mid=V.mul(V.add(heel,ball),0.5);
      const d=(X(heel)[2]+X(toe)[2])/2+0.012,col=shade(S.shoes,d);
      const path=(g,k=1,lx=0,ly=0)=>{capsule3(g,X,heel,ball,r,r*0.92,fr,k,lx,ly);capsule3(g,X,ball,toe,r*0.92,r*0.72,fr,k,lx,ly);capsule3(g,X,l.ankle,mid,r*0.95,r,fr,k,lx,ly);};
      add(d,o+3,path,()=>{ctx.fillStyle=U.mix(col,S.shade,S.cel);ctx.beginPath();path(ctx);ctx.fill();ctx.fillStyle=col;ctx.beginPath();path(ctx,0.8,S.light[0]*0.14,S.light[1]*0.14);ctx.fill();});
    }
    for(const [key,o] of [['armL',20],['armR',30]]) {
      const a=R[key];capsulePart(a.sh,a.el,T.upper[0]*thick,T.upper[1]*thick,S.sleeves==='none'?S.skin:S.shirt,-0.012,o+1);
      capsulePart(a.el,a.wrist,T.fore[0]*thick,T.fore[1]*thick,S.sleeves==='long'?S.shirt:S.skin,-0.012,o+2);
      const shape=R.pose[key].hand||'fist',fd=a.fingers||a.dir,c=shape==='open'?V.addk(a.wrist,fd,B.hand*1.5):a.hand,r=T.hand*thick,fr=X.frame(c),d=X(c)[2]-0.014,col=shade(S.skin,d);
      let tip=shape==='point'?V.addk(a.hand,fd,0.058):null;
      const th=shape==='thumb'?1:shape==='thumbdown'?-1:0;
      if(th){let v=V.sub([0,th,0],V.mul(a.dir,th*a.dir[1]));if(V.len(v)<0.3)v=V.sub([1,0,0],V.mul(a.dir,a.dir[0]));tip=V.addk(a.hand,V.norm(v),0.047);}
      const path=(g,k=1,lx=0,ly=0)=>{capsule3(g,X,a.wrist,c,r*(shape==='open'?0.78:0.8),r*(shape==='open'?0.92:1),fr,k,lx,ly);if(tip)capsule3(g,X,c,tip,r*(th?0.44:0.36),r*(th?0.36:0.3),fr,k,lx,ly);};
      add(d,o+3,path,()=>{ctx.fillStyle=U.mix(col,S.shade,S.cel);ctx.beginPath();path(ctx);ctx.fill();ctx.fillStyle=col;ctx.beginPath();path(ctx,0.84,S.light[0]*0.12,S.light[1]*0.12);ctx.fill();});
    }
    capsulePart(R.neck,S.glass?V.addk(R.head,R.headUp,-R.headR*0.96):R.neckTop,T.neck*thick,T.neck*thick*0.92,S.skin,-0.006,40);
    const TS=F.TORSO,tw=R.pose.spine.twist,br=R.pose.breath||0;
    const levels=[[V.addk(R.pelvis,R.spineLow,-0.045),...TS.crotch,R.yawH],[V.addk(R.pelvis,R.spineLow,0.005),...TS.hips,R.yawH],[R.waist,...TS.waist,R.yawH+tw*0.45],[V.addk(R.waist,R.spineUp,0.09),TS.chest[0]*(1+0.06*br),TS.chest[1]*(1+0.03*br),TS.chest[2]+0.004*br,R.yawH+tw*0.85],[V.addk(R.neck,R.spineUp,-0.024),...TS.shoulder,R.yawC],[V.addk(R.neck,R.spineUp,0.006),...TS.top,R.yawC]];
    const pel=X(R.pelvis),nk=X(R.neck),sl=Math.hypot(nk[0]-pel[0],nk[1]-pel[1])||1,nr=[-(nk[1]-pel[1])/sl,(nk[0]-pel[0])/sl];
    const lv=levels.map(([c,hd,hw,fo,yaw])=>{c=V.add(c,V.rotY([fo,0,0],yaw));const ax=V.rotY([hd*build,0,0],yaw),az=V.rotY([0,0,hw*build],yaw),q=X(c),a=X(V.add(c,ax)),b=X(V.add(c,az)),da=(a[0]-q[0])*nr[0]+(a[1]-q[1])*nr[1],db=(b[0]-q[0])*nr[0]+(b[1]-q[1])*nr[1],len=Math.hypot(da,db)||1;return {c,w:V.add(V.mul(ax,da/len),V.mul(az,db/len)),fr:X.frame(c)};});
    const torsoCache = [];
    const torso=(g,k=1,lx=0,ly=0)=>{
      for (const c of torsoCache) if (c.k === k && c.lx === lx && c.ly === ly) { poly(g, c.out); return; }
      const edge=(l,sign)=>{const w=V.len(l.w);return V.add(V.addk(l.c,l.w,k*sign),V.add(V.mul(l.fr.right,lx*w),V.mul(l.fr.down,ly*w)));};
      const pts=[V.addk(lv[0].c,R.spineLow,-0.02),...lv.map(l=>edge(l,1)),V.addk(lv[5].c,R.spineUp,0.012),...lv.slice().reverse().map(l=>edge(l,-1))];
      // Smooth in THREE dimensions, then project each sample (screen-space smoothing is not perspective-correct).
      const out=[];for(let i=0;i<pts.length;i++)for(let j=0;j<3;j++){const t=j/3,t2=t*t,t3=t2*t,a=pts[(i-1+pts.length)%pts.length],b=pts[i],c=pts[(i+1)%pts.length],d=pts[(i+2)%pts.length];out.push(X([0,1,2].map(k=>0.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3))));}torsoCache.push({k,lx,ly,out});poly(g,out);
    };
    add(td,39,torso,()=>{
      const belt=X(V.addk(R.pelvis,R.spineLow,0.052)),sd=[-nr[1],nr[0]];
      for(const [sign,col] of [[1,S.pants],[-1,S.shirt]]){ctx.save();ctx.beginPath();poly(ctx,[[belt[0]+nr[0]*4000,belt[1]+nr[1]*4000],[belt[0]-nr[0]*4000,belt[1]-nr[1]*4000],[belt[0]-nr[0]*4000+sd[0]*sign*4000,belt[1]-nr[1]*4000+sd[1]*sign*4000],[belt[0]+nr[0]*4000+sd[0]*sign*4000,belt[1]+nr[1]*4000+sd[1]*sign*4000]]);ctx.clip();ctx.fillStyle=U.mix(col,S.shade,S.cel);ctx.beginPath();torso(ctx);ctx.fill();ctx.fillStyle=col;ctx.beginPath();torso(ctx,0.84,S.light[0]*0.13,S.light[1]*0.13);ctx.fill();ctx.restore();}
    });
    const hc=X(R.head),hr=R.headR*px,hf=X.dir(R.headFwd,R.head),fr=X.frame(R.head),hair=S.glass?{behind:[],cap:null,over:[]}:hairShapes(S,0,0,hr,hf);
    const headCtx=()=>planeCanvas(ctx,X,R.head,fr,px);
    for(const b of hair.behind){const path=g=>capsule(planeCanvas(g,X,R.head,fr,px),b.cap[0],b.cap[1],b.r[0],b.r[1]);add(b.front?hc[2]-0.04:Math.max(X(V.addk(R.head,R.headFwd,-R.headR))[2]+0.04,td+0.03),41,path,()=>{ctx.fillStyle=U.mix(S.hair,S.shade,0.25);ctx.beginPath();path(ctx);ctx.fill();});}
    const headPath=g=>{const c=planeCanvas(g,X,R.head,fr,px);circle(c,[0,0],hair.cap?hair.cap.r:hr);for(const o of hair.over)circle(c,o.c,o.r);};
    add(hc[2]-0.03,50,headPath,()=>paintPerspectiveHead(headCtx(),[0,0],hr,hf,S));
    for(const it0 of R.pose.props||[]){if(it0 && it0.piece){const info=libraryInfo(it0,R,X,td);add(info.depth,60,info.rim?g=>F.libraryProp(g,it0,R,X,px,S,[0,0],'rim',info):null,()=>F.libraryProp(ctx,it0,R,X,px,S,[0,0],'fill',info),scope&&info.geometry?info.partId:(/L$/.test(it0.at||'')?'held-L':'held-R'));continue;}if(!it0||!F.PROPS[it0.type])continue;const it=Object.assign({},it0);for(const k of ptsOf(it.type))if(it[k])it[k]=resolvePoint(R,it[k],it.frame);for(const k of ['axis','right','up','fwd','face','neck'])if(it[k])it[k]=resolveDir(R,it[k],it.frame);const pp=ptsOf(it.type).map(k=>it[k]).filter(Boolean),d=(pp.length?pp.reduce((s,p)=>s+X(p)[2],0)/pp.length:td)+(it.depth||0);const PX={p:X,px,S,ro:[0,0]},path=it.rim!==false&&['ball','plate','block','box'].includes(it.type)?g=>perspectivePropOutline(g,it,PX):null;add(d,60,path,()=>{if(!perspectiveProp(ctx,it,PX)){if(it.type==='book'||it.type==='box')F.PROPS[it.type].draw(ctx,it,PX,'fill');else perspectiveCustomProp(ctx,it,PX);}},scope?propPartId(it0,R):undefined);}
    if (S.top==='labcoat'||S.bottom==='dress') parts.find(p=>p.order===39).garmentGroup='body-cloth';
    for (const g of F.wardrobeParts(R,S,X,lite,view && view.debugGarment,torso)) parts.push({d:g.d,order:g.order,path:g.path,paint:()=>g.paint(ctx),garmentGroup:g.garmentGroup,partId:garmentId(g)});
    parts.sort((a,b)=>(b.d-a.d)||(a.order-b.order));ctx.save();if(S.alpha!==1)ctx.globalAlpha*=S.alpha;
    if(!lite){if(scope)scope(ctx,'shadow',()=>projectedShadow(ctx,R,X,S,true),R,X);else projectedShadow(ctx,R,X,S,true);}
    if(!scope&&S.rimMode!=='inner'&&S.rimA>0.01){ctx.save();ctx.globalAlpha*=S.rimA;ctx.fillStyle=S.rim;ctx.translate(S.light[0]*rimW,S.light[1]*rimW);ctx.beginPath();for(const p of parts)if(p.path)p.path(ctx);ctx.fill();ctx.restore();}
    if(S.rimMode==='inner'&&S.rimA>0.01) chainRims(parts,p=>{const tr=pathTrace();if(p.path)p.path(tr.ctx);return tr.paths;});
    for(const p of parts){
      if(!scope){p.paint();if(S.rimMode==='inner'&&p.order!==60&&p.path&&S.rimA>0.01)innerBand(ctx,p.rimPaths,S,rimW,p.rimUnion);continue;}
      const paint=()=>{if(scope&&S.rimMode!=='inner'&&S.rimA>0.01&&p.path){ctx.save();ctx.globalAlpha*=S.rimA;ctx.fillStyle=S.rim;ctx.translate(S.light[0]*rimW,S.light[1]*rimW);ctx.beginPath();p.path(ctx);ctx.fill();ctx.restore();}
        p.paint();if(S.rimMode==='inner'&&p.order!==60&&p.path&&S.rimA>0.01)innerBand(ctx,p.rimPaths,S,rimW,p.rimUnion);};
      if(scope)scope(ctx,painterId(p),paint,R,X);else paint();
    }
    ctx.restore();
    if(view.debugProject){const emit=(name,p)=>view.debugProject(name,p.slice(),X(p));for(const k of ['pelvis','waist','neck','neckTop','head'])emit(k,R[k]);for(const k of ['armL','armR'])for(const n of ['sh','el','wrist','hand'])emit(k+'.'+n,R[k][n]);for(const k of ['legL','legR'])for(const n of ['hip','knee','ankle','heel','ball','toe'])emit(k+'.'+n,R[k][n]);}
    return {head:hc.slice(0,2),headR:hr,top:hc[1]-hr*1.08,px,hands:{L:X(R.armL.hand).slice(0,2),R:X(R.armR.hand).slice(0,2)},feet:{L:X(R.legL.ball).slice(0,2),R:X(R.legR.ball).slice(0,2)},pelvis:X(R.pelvis).slice(0,2),chest:X(R.neck).slice(0,2),rig:R,project:X};
  }
  F.drawPerspective = drawPerspective;
  /* The solid prop primitives share the body's projected paths. Already-3D polygons (books/boxes) keep their original
     paint code and receive the exact callback. User-registered prop painters receive the same projector contract. */
  function perspectivePropOutline(ctx, it, PX) {
    const X = PX.p;
    if (it.type === 'ball') { disc3(ctx, X, it.at, it.r || 0.03); return; }
    if (it.type === 'plate') {
      const n = V.norm(it.axis || [0, 0, 1]), right = V.norm(V.cross(n, Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
      disc3(ctx, X, it.at, it.r || 0.12, it.r || 0.12, { right, down: V.norm(V.cross(n, right)) }); return;
    }
    if (it.type === 'block') {
      const ax = V.norm(it.axis || [1, 0, 0]), half = (it.len || 0.12) / 2;
      capsule3(ctx, X, V.addk(it.at, ax, -half), V.addk(it.at, ax, half), it.r || 0.04, it.r || 0.04, X.frame(it.at)); return;
    }
    F.PROPS.box.draw(ctx, it, PX, 'rim');
  }
  function perspectiveProp(ctx,it,PX) {
    // Nested built-ins already project all their geometry. Bypass the ornament adapter when its transform is identity.
    const chart = PROP_CANVASES.get(ctx);
    if (chart && chart.identity()) { ctx = chart.ctx; PX = Object.assign({}, PX, { p: chart.X }); }
    const X=PX.p,S=PX.S,px=X.px,col=it.col||'#d8d0e8';
    const paint=(path,c=col)=>{ctx.fillStyle=U.mix(c,S.shade,S.cel*0.9);ctx.beginPath();path(1,0,0);ctx.fill();ctx.fillStyle=c;ctx.beginPath();path(0.85,S.light[0]*0.075,S.light[1]*0.075);ctx.fill();};
    const cap=(a,b,r0,r1,c)=>{const fr=X.frame(V.mul(V.add(a,b),0.5));paint((k,lx,ly)=>capsule3(ctx,X,a,b,r0,r1,fr,k,lx,ly),c);};
    const disk=(c,axis,r,tone,k=1)=>{const n=V.norm(axis),rt=V.norm(V.cross(n,Math.abs(n[1])<0.9?[0,1,0]:[1,0,0])),fr={right:rt,down:V.norm(V.cross(n,rt))};ctx.fillStyle=tone;ctx.beginPath();disc3(ctx,X,c,r*k,r*k,fr);ctx.fill();};
    if(it.type==='ball'||it.type==='glow') {
      const at=it.at,r=it.r||(it.type==='ball'?0.03:0.08),fr=X.frame(at),g=planeCanvas(ctx,X,at,fr,px);
      F.PROPS[it.type].draw(g,Object.assign({},it,{at:[0,0,0]}),{...PX,p:()=>[0,0,0]},'fill');return true;
    }
    if(it.type==='bar'||it.type==='stick'){const r=it.r||(it.type==='bar'?0.011:0.012);cap(it.a,it.b,r,r*(it.taper||1),col);return true;}
    if(it.type==='block'){const ax=V.norm(it.axis||[1,0,0]),h=(it.len||0.12)/2,r=it.r||0.04;cap(V.addk(it.at,ax,-h),V.addk(it.at,ax,h),r,r,it.col||'#ff8a6a');return true;}
    if(it.type==='plate') {
      const ax=V.norm(it.axis||[0,0,1]),r=it.r||0.12,c=it.col||'#ff6f61',th=it.th||0.035,dir=X.dir(ax,it.at)[2]>=0?1:-1;
      disk(V.addk(it.at,ax,th*dir),ax,r,U.mix(c,S.shade,0.5));disk(it.at,ax,r,U.mix(c,S.shade,0.25));disk(it.at,ax,r*0.9,c);disk(it.at,ax,r*0.78,it.ring||U.mix(c,'#ffe0a0',0.6));disk(it.at,ax,r*0.71,c);disk(it.at,ax,r*0.2,U.mix(c,S.shade,0.6));return true;
    }
    if(it.type==='dumbbell') {
      const ax=V.norm(it.axis||[0,0,1]),h=(it.len||0.1)/2,ends=[V.addk(it.at,ax,-h),V.addk(it.at,ax,h)];cap(ends[0],ends[1],0.006,0.006,'#c8c4e0');ends.sort((a,b)=>X(b)[2]-X(a)[2]);for(const e of ends)perspectiveProp(ctx,{type:'plate',at:e,axis:ax,r:it.r||0.04,col:it.col||'#5a5fb4',th:0.022,ring:'#aad2ff'},PX);return true;
    }
    if(it.type==='arrow') {
      cap(it.tail,it.tip,0.004,0.003,it.col||'#f0e0c8');const a=X(it.tail),b=X(it.tip),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,r=0.022;
      const fr=X.frame(it.tip),at=(c,x,y)=>X(pointInPlane(c,fr,x,y));ctx.fillStyle='#c8d0e0';ctx.beginPath();poly(ctx,[at(it.tip,ux*r,uy*r),at(it.tip,-uy*r*0.45,ux*r*0.45),at(it.tip,uy*r*0.45,-ux*r*0.45)]);ctx.fill();ctx.fillStyle=it.fletch||'#7fd8ff';ctx.beginPath();poly(ctx,[X(it.tail),at(it.tail,ux*r*1.3-uy*r*0.6,uy*r*1.3+ux*r*0.6),at(it.tail,ux*r*1.8,uy*r*1.8),at(it.tail,ux*r*1.3+uy*r*0.6,uy*r*1.3-ux*r*0.6)]);ctx.fill();return true;
    }
    if(it.type==='bow') {
      const up=V.norm(it.up||[0,1,0]),fw=V.norm(it.fwd||[1,0,0]),h=it.len||0.3,p=(a,b)=>V.addk(V.addk(it.grip,up,a*h),fw,b*h),pts=[[1,-0.2],[0.75,0.04],[0.35,0.16],[0,0.18],[-0.35,0.16],[-0.75,0.04],[-1,-0.2]].map(q=>p(...q)),str=it.string||V.mul(V.add(pts[0],pts[6]),0.5);
      cap(pts[0],str,0.00175,0.00175,it.stringCol||'#ffd34d');cap(str,pts[6],0.00175,0.00175,it.stringCol||'#ffd34d');for(let i=1;i<pts.length;i++)cap(pts[i-1],pts[i],0.008,0.008,it.col||'#ff6f61');const fr=X.frame(it.grip);ctx.fillStyle='#3a1a30';ctx.beginPath();disc3(ctx,X,it.grip,0.0144,0.0144,fr);ctx.fill();return true;
    }
    if(it.type==='guitar') {
      const n=V.norm(it.face||[1,0,0]);let nk=V.norm(it.neck||[0,1,0]);nk=V.norm(V.sub(nk,V.mul(n,V.dot(nk,n))));const c=it.at,lower=V.addk(c,nk,-0.035),upper=V.addk(c,nk,0.06),head=V.addk(c,nk,it.len||0.36),nut=V.addk(c,nk,(it.len||0.36)-0.03),co=it.col||'#ff9a4d';disk(lower,n,0.088,U.mix(co,S.shade,0.45));disk(upper,n,0.065,U.mix(co,S.shade,0.45));disk(lower,n,0.08,co);disk(upper,n,0.058,co);disk(V.addk(c,nk,0.022),n,0.022,'#2a1020');cap(upper,nut,0.013,0.011,'#4a1f38');cap(nut,head,0.018,0.016,'#2a1020');const br=V.addk(c,nk,-0.05),sd=V.norm(V.cross(n,nk));for(let k=-1;k<=1;k++){const a=X(V.addk(br,sd,k*0.006)),b=X(V.addk(nut,sd,k*0.004));ctx.strokeStyle='rgba(255,240,210,0.7)';ctx.lineWidth=Math.max(0.6,0.0016*px);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}return true;
    }
    return false;
  }

  function paintPerspectiveHead(ctx, hc, hr, hf, S) {
    const glass = S.glass, hair = glass ? { behind: [], cap: null, over: [] } : hairShapes(S, hc[0], hc[1], hr, hf);
      if (glass) { glassHead(ctx, hc, hr, hf, glass, S); return; }
      const g = ctx.createRadialGradient(hc[0] + S.light[0] * hr * 0.45, hc[1] + S.light[1] * hr * 0.45, hr * 0.1, hc[0], hc[1], hr * 1.1);
      g.addColorStop(0, U.mix(S.skin, '#ffffff', 0.18)); g.addColorStop(0.7, S.skin); g.addColorStop(1, U.mix(S.skin, S.shade, 0.3));
      ctx.fillStyle = g; ctx.beginPath(); circle(ctx, hc, hr); ctx.fill();
      if (hair.cap) {
        const hcol = S.hair;
        ctx.fillStyle = hcol; ctx.beginPath(); circle(ctx, hc, hair.cap.r);
        for (const o of hair.over) circle(ctx, o.c, o.r);
        ctx.fill();
        // the face: skin over the hair where the head faces (no features), clipped to the head
        const toward = U.clamp(Math.abs(hf[0]) + Math.max(0, -hf[2]) * 1.2);
        if (toward > 0.12) {
          ctx.save(); ctx.beginPath(); circle(ctx, hc, hr); ctx.clip();
          const fr = hr * (0.8 + 0.08 * Math.max(0, -hf[2])) * (0.4 + 0.6 * toward);
          const fcx = hc[0] + hf[0] * hr * 0.52, fcy = hc[1] + hr * (0.24 + 0.2 * Math.max(0, hf[1])) - (S.hairStyle === 'short' ? 0 : hr * 0.02);
          const fg = ctx.createRadialGradient(hc[0] + S.light[0] * hr * 0.45, hc[1] + S.light[1] * hr * 0.45, hr * 0.1, hc[0], hc[1], hr * 1.1);
          fg.addColorStop(0, U.mix(S.skin, '#ffffff', 0.18)); fg.addColorStop(0.7, S.skin); fg.addColorStop(1, U.mix(S.skin, S.shade, 0.3));
          ctx.fillStyle = fg; ctx.beginPath(); circle(ctx, [fcx, fcy], fr); ctx.fill();
          ctx.restore();
        }
        // a sheen on the hair
        ctx.save(); ctx.globalAlpha *= 0.35; ctx.strokeStyle = U.mix(hcol, '#ffffff', 0.5); ctx.lineWidth = Math.max(1, hr * 0.1); ctx.lineCap = 'round';
        const la = Math.atan2(S.light[1], S.light[0]); ctx.beginPath(); ctx.arc(hc[0], hc[1], hair.cap.r * 0.82, la - 0.5, la + 0.3); ctx.stroke(); ctx.restore();
      }
  }

  /* ================================================================================== props */
  /* A prop is an item in pose.props: {type, ...}. Points are [x, y, z] in `frame` ('floor' default | 'hip' | 'chest'),
     or a joint name ('handR', 'handL', 'wristR', 'head', 'neck', 'pelvis', 'ankleR', ...) or [joint, [dx, dy, dz]].
     Types (FIGURE.PROPS): ball {at, r, col, hi}, bar {a, b, r, col}, stick {a, b, r, col}, plate {at, axis, r, col, ring},
     block {at, axis, len, r, col}, dumbbell {at, axis, len, col}, book {at, right, up, w, h, col, page, ink, rows},
     bow {grip, up, fwd, len, string, col}, arrow {tail, tip, col}, guitar {at, face, neck, col}, glow {at, r, col, a},
     box {at, size, yaw, col, top}. depth: optional bias (- draws it nearer). rim: false leaves it out of the rim light. Add a type: FIGURE.PROPS.mytype = {pts(it) -> [names of point fields],
     draw(ctx, it, X, pass)} where X.p(point) -> [x, y, depth] and pass is 'rim' (silhouette) or 'fill'. */
  F.PROPS = {};
  const PROP_PTS = { ball: ['at'], bar: ['a', 'b'], stick: ['a', 'b'], plate: ['at'], block: ['at'], dumbbell: ['at'], book: ['at'], bow: ['grip', 'string'], arrow: ['tail', 'tip'], guitar: ['at'], glow: ['at'], box: ['at'] };
  F.PROP_PTS = PROP_PTS;
  /* a prop type's point fields: its own `pts` if it declares them, else the table above, else ['at'] */
  const ptsOf = (type) => (F.PROPS[type] && F.PROPS[type].pts) || PROP_PTS[type] || ['at'];
  const resolvePoint = (R, p, frame) => {
    if (!p) return null;
    if (typeof p === 'string') return jointPt(R, p);
    if (typeof p[0] === 'string') return V.add(jointPt(R, p[0]), p[1] || [0, 0, 0]);
    if (frame === 'hip') return V.add(R.pelvis, V.rotY(p, R.yawH));
    if (frame === 'chest') return V.add(R.neck, V.rotY(p, R.yawC));
    return p;
  };
  const jointPt = (R, name) => {
    const m = /^(hand|wrist|el|sh|ankle|knee|hip|heel|ball|toe)(L|R)$/.exec(name);
    if (m) { const limb = (m[1] === 'hand' || m[1] === 'wrist' || m[1] === 'el' || m[1] === 'sh' ? 'arm' : 'leg') + m[2]; const k = m[1] === 'el' ? 'el' : m[1] === 'sh' ? 'sh' : m[1]; return R[limb][k]; }
    if (name === 'head') return R.head;
    if (name === 'neck') return R.neck;
    if (name === 'pelvis') return R.pelvis;
    if (name === 'waist') return R.waist;
    throw new Error('FIGURE: no joint "' + name + '"');
  };
  F.jointPt = jointPt;
  /* Visit source items, preserving the library envelope and component order. Each
     source owns its frame. Callbacks must return a copy when changing an item.
     A peer supplies corresponding geometry for interpolation (including legacy peers). */
  const MAPPED_PTS = {
    broom:['a','b'], workSawBlade:['a','b'], labStream:['a','b'], mic:['at','tip'],
    pipette_thumb:['a','b'], drumkit_pedal:['a','b'], trumpet_bell:['at','tip'],
    chopveg_knife:['tip','grip'], tennisserve_racket:['grip','head'], forehand_racket:['grip','head'],
    hockeyshot_stick:['a','b'], heavybag_bag:['anchor','top','bottom'], kettlebell_bell:['left','right'],
    battleropes_rope:['hand','anchor'], darts_dart:['tail','tip'], pingpong_paddle:['grip','at'],
    badminton_racket:['grip','at'], hulahoop_arc:['a','b'], gaming_controller:['a','b'],
    knit_swatch:['a','b'], easel_mark:['a','b'], carrysheet_metal:['a','b'], hosedown_spray:['at','tip'],
    sandcastle_bucket:['at','grip'], spotlight_cone:['at','tip'], puppet_sock:['at','tip','jaw'],
    windwalk_streak:['a','b'], plantseed_can:['grip','spout'], swordslash_blade:['a','b'],
    swordslash_streak:['a','b'], flypose_cape:['a','b','c','d'], spearthrust_tip:['a','b'],
    ropeclimb_rope:['a','b'], rollsuitcase_case:['at','grip'], carrybaby_bundle:['a','b'],
    pushstroller_pram:['at','left','right']
  };
  F.propPoints = (it, mapped = false) => (F.PROPS[it.type] && F.PROPS[it.type].pts) || PROP_PTS[it.type] ||
    (mapped && MAPPED_PTS[it.type]) || ['at'];
  F.mapProp = function (it, fn, peer) {
    const opts = it && it.piece && it.o;
    const sources = opts && (opts.geometry || (opts.placement && {placement:opts.placement}));
    const other = peer && peer.piece && peer.o;
    const peers = other && (other.geometry || (other.placement && {placement:other.placement}));
    const values = peers && Object.values(peers);
    if (!sources) return fn(it, values ? values[0] : peer, it ? F.propPoints(it) : []);
    const mapped = {};
    let i = 0;
    for (const [key, source] of Object.entries(sources)) {
      const item = source.frame || !it.frame ? source : {...source, frame:it.frame};
      mapped[key] = fn(item, peers ? (peers[key] || values[i]) : peer, F.propPoints(item, true));
      i++;
    }
    return {...it, o:{...opts, ...(opts.geometry ? {geometry:mapped} : {placement:mapped.placement})}};
  };
  F.propItems = function (it) {
    const items = [];
    F.mapProp(it, item => { if (item) items.push(item); return item; });
    return items;
  };
  /* turn a frame-relative direction (axis vectors in props) into the floor frame */
  const resolveDir = (R, d, frame) => (!d ? null : frame === 'hip' ? V.rotY(d, R.yawH) : frame === 'chest' ? V.rotY(d, R.yawC) : d);
  /* the prop colours shade like the body: lit fill, darker crescent away from the light */
  const twoTone = (ctx, X, path, col, k = 0.85) => {
    ctx.fillStyle = U.mix(col, X.S.shade, X.S.cel * 0.9); ctx.beginPath(); path(0, 0, 1); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); path(X.S.light[0] * (1 - k) * 0.5, X.S.light[1] * (1 - k) * 0.5, k); ctx.fill();
  };
  F.PROPS.ball = {
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'ball' }, it), X); return; }
      const c = X.p(it.at), r = (it.r || 0.03) * X.px;
      if (pass === 'rim') { circle(ctx, [c[0] + X.ro[0], c[1] + X.ro[1]], r); return; }
      const col = it.col || '#ffb26b', hi = it.hi || U.mix(col, '#ffffff', 0.7);
      const g = ctx.createRadialGradient(c[0] + X.S.light[0] * r * 0.4, c[1] + X.S.light[1] * r * 0.4, r * 0.05, c[0], c[1], r * 1.05);
      g.addColorStop(0, hi); g.addColorStop(0.5, col); g.addColorStop(1, U.mix(col, X.S.shade, 0.45));
      ctx.fillStyle = g; ctx.beginPath(); circle(ctx, c, r); ctx.fill();
    },
  };
  const stickDraw = (it, X) => (ctx, pass) => {
    if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'stick' }, it), X); return; }
    const a = X.p(it.a), b = X.p(it.b), r = (it.r || 0.012) * X.px;
    if (pass === 'rim') { capsule(ctx, [a[0] + X.ro[0], a[1] + X.ro[1]], [b[0] + X.ro[0], b[1] + X.ro[1]], r, r * (it.taper || 1)); return; }
    twoTone(ctx, X, (dx, dy, k) => capsule(ctx, [a[0] + dx * r, a[1] + dy * r], [b[0] + dx * r, b[1] + dy * r], r * k, r * k * (it.taper || 1)), it.col || '#d8d0e8', 0.7);
    if (it.shine !== false) { ctx.strokeStyle = U.rgba('#ffffff', 0.35); ctx.lineWidth = Math.max(1, r * 0.35); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0] + X.S.light[0] * r * 0.45, a[1] + X.S.light[1] * r * 0.45); ctx.lineTo(b[0] + X.S.light[0] * r * 0.45, b[1] + X.S.light[1] * r * 0.45); ctx.stroke(); }
  };
  F.PROPS.bar = { draw: (ctx, it, X, pass) => stickDraw(Object.assign({ r: 0.011, col: '#d8d0e8' }, it), X)(ctx, pass) };
  F.PROPS.stick = { draw: (ctx, it, X, pass) => stickDraw(it, X)(ctx, pass) };
  /* a disc (a lifting plate, a drum, a coin): its face turns with the view */
  const discPath = (ctx, c, axis, r, X, k = 1) => {
    const d = X.p.dir(axis), sl = Math.hypot(d[0], d[1]);
    const minor = Math.max(0.06, Math.abs(d[2])) * r * k, major = r * k;
    const ang = sl > 1e-6 ? Math.atan2(d[1], d[0]) : 0;
    ctx.moveTo(c[0] + Math.cos(ang) * minor, c[1] + Math.sin(ang) * minor);
    ctx.ellipse(c[0], c[1], minor, major, ang, 0, TAU);
  };
  F.PROPS.plate = {
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'plate' }, it), X); return; }
      const c = X.p(it.at), r = (it.r || 0.12) * X.px, ax = it.axis || [0, 0, 1], col = it.col || '#ff6f61';
      if (pass === 'rim') { discPath(ctx, [c[0] + X.ro[0], c[1] + X.ro[1]], ax, r, X); return; }
      // the plate's thickness: an offset copy along the axis, darker
      const d = X.p.dir(ax), th = (it.th || 0.035) * X.px;
      const back = [c[0] + d[0] * th * Math.sign(d[2] || 1), c[1] + d[1] * th * Math.sign(d[2] || 1)];   // the face away from us
      ctx.fillStyle = U.mix(col, X.S.shade, 0.5); ctx.beginPath(); discPath(ctx, back, ax, r, X); ctx.fill();
      ctx.fillStyle = U.mix(col, X.S.shade, 0.25); ctx.beginPath(); discPath(ctx, c, ax, r, X); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); discPath(ctx, [c[0] + X.S.light[0] * r * 0.06, c[1] + X.S.light[1] * r * 0.06], ax, r, X, 0.9); ctx.fill();
      ctx.strokeStyle = it.ring || U.mix(col, '#ffe0a0', 0.6); ctx.lineWidth = Math.max(1.2, r * 0.07); ctx.beginPath(); discPath(ctx, c, ax, r, X, 0.78); ctx.stroke();
      ctx.fillStyle = U.mix(col, X.S.shade, 0.6); ctx.beginPath(); discPath(ctx, c, ax, r, X, 0.2); ctx.fill();
    },
  };
  F.PROPS.block = {
    /* a fat short cylinder along axis (a hammer head, a can): drawn as a capsule with a lit face */
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'block' }, it), X); return; }
      const ax = V.norm(it.axis || [1, 0, 0]), half = (it.len || 0.12) / 2, r = (it.r || 0.04) * X.px;
      const a = X.p(V.addk(it.at, ax, -half)), b = X.p(V.addk(it.at, ax, half));
      if (pass === 'rim') { capsule(ctx, [a[0] + X.ro[0], a[1] + X.ro[1]], [b[0] + X.ro[0], b[1] + X.ro[1]], r, r); return; }
      const col = it.col || '#ff8a6a';
      twoTone(ctx, X, (dx, dy, k) => capsule(ctx, [a[0] + dx * r, a[1] + dy * r], [b[0] + dx * r, b[1] + dy * r], r * k, r * k), col, 0.78);
      // the striking faces: bright bands at both ends
      ctx.fillStyle = it.face || '#ffd06a';
      for (const e of [a, b]) { ctx.beginPath(); circle(ctx, e, r * 0.42); ctx.fill(); }
    },
  };
  F.PROPS.dumbbell = {
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'dumbbell' }, it), X); return; }
      const ax = V.norm(it.axis || [0, 0, 1]), half = (it.len || 0.1) / 2, col = it.col || '#5a5fb4';
      const ends = [V.addk(it.at, ax, -half), V.addk(it.at, ax, half)];
      if (pass === 'rim') { for (const e of ends) discPath(ctx, (q => [q[0] + X.ro[0], q[1] + X.ro[1]])(X.p(e)), ax, (it.r || 0.04) * X.px, X); return; }
      const order = ends.map((e) => ({ e, p: X.p(e) })).sort((p, q) => q.p[2] - p.p[2]);
      const a = X.p(ends[0]), b = X.p(ends[1]);
      ctx.strokeStyle = '#c8c4e0'; ctx.lineWidth = Math.max(2, 0.012 * X.px); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      for (const o of order) F.PROPS.plate.draw(ctx, { at: o.e, axis: ax, r: it.r || 0.04, col, th: 0.022, ring: 'rgba(170,210,255,0.8)' }, X, 'fill');
    },
  };
  F.PROPS.glow = {
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'glow' }, it), X); return; }
      if (pass === 'rim') return;
      const c = X.p(it.at), r = (it.r || 0.08) * X.px, a = it.a === undefined ? 0.6 : it.a;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r);
      g.addColorStop(0, U.rgba(it.col || '#ffd34d', a)); g.addColorStop(0.35, U.rgba(it.col || '#ffd34d', a * 0.45)); g.addColorStop(1, U.rgba(it.col || '#ffd34d', 0));
      ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); ctx.restore();
    },
  };
  F.PROPS.arrow = {
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'arrow' }, it), X); return; }
      const a = X.p(it.tail), b = X.p(it.tip), w = Math.max(1.5, 0.008 * X.px);
      if (pass === 'rim') return;
      ctx.strokeStyle = it.col || '#f0e0c8'; ctx.lineWidth = w; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, s = 0.022 * X.px;
      ctx.fillStyle = '#c8d0e0'; ctx.beginPath(); ctx.moveTo(b[0] + ux * s, b[1] + uy * s); ctx.lineTo(b[0] - uy * s * 0.45, b[1] + ux * s * 0.45); ctx.lineTo(b[0] + uy * s * 0.45, b[1] - ux * s * 0.45); ctx.closePath(); ctx.fill();
      ctx.fillStyle = it.fletch || '#7fd8ff';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + ux * s * 1.3 - uy * s * 0.6, a[1] + uy * s * 1.3 + ux * s * 0.6); ctx.lineTo(a[0] + ux * s * 1.8, a[1] + uy * s * 1.8); ctx.lineTo(a[0] + ux * s * 1.3 + uy * s * 0.6, a[1] + uy * s * 1.3 - ux * s * 0.6); ctx.closePath(); ctx.fill();
    },
  };
  F.PROPS.bow = {
    /* a recurve: limbs up and down from the grip, tips curving back; the string to the tips through `string` (the draw
       hand) or straight. grip: point; up, fwd: unit directions (floor frame); len: half the bow's height */
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'bow' }, it), X); return; }
      const up = V.norm(it.up || [0, 1, 0]), fw = V.norm(it.fwd || [1, 0, 0]), h = it.len || 0.3;
      const g = it.grip, P3 = (k, f) => V.addk(V.addk(g, up, k * h), fw, f * h);
      const pts = [P3(1, -0.2), P3(0.75, 0.04), P3(0.35, 0.16), P3(0, 0.18), P3(-0.35, 0.16), P3(-0.75, 0.04), P3(-1, -0.2)].map((p) => X.p(p));
      const w = Math.max(2.5, 0.016 * X.px);
      if (pass === 'rim') return;
      const top = pts[0], bot = pts[pts.length - 1], s = it.string ? X.p(it.string) : null;
      ctx.strokeStyle = it.stringCol || '#ffd34d'; ctx.lineWidth = Math.max(1, 0.0035 * X.px); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(top[0], top[1]); if (s) ctx.lineTo(s[0], s[1]); ctx.lineTo(bot[0], bot[1]); ctx.stroke();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = U.mix(it.col || '#ff6f61', X.S.shade, 0.3); ctx.lineWidth = w * 1.25;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      ctx.strokeStyle = it.col || '#ff6f61'; ctx.lineWidth = w;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0] + X.S.light[0], p[1] + X.S.light[1]) : ctx.moveTo(p[0] + X.S.light[0], p[1] + X.S.light[1]))); ctx.stroke();
      const gp = X.p(g); ctx.fillStyle = '#3a1a30'; ctx.beginPath(); circle(ctx, gp, w * 0.9); ctx.fill();
    },
  };
  F.PROPS.book = {
    /* an open notebook: at = the spine's middle; right = along the open pages (unit), up = from the spine to the top
       edge (unit); w = one page's width, h = the page height; ink = 0..1 how much of the right page's rows are written,
       inkL the left page's; flip 0..1 turns the right page over to the left. The writing is loops only, never readable.
       FIGURE.bookRow(it, page, row, s) gives the 3D point of a row's writing (s = 0..1 along it), for a pen. */
    draw(ctx, it, X, pass) {
      const rt = V.norm(it.right || [0, 0, 1]), up = V.norm(it.up || [0, 1, 0]), w = it.w || 0.075, h = it.h || 0.1;
      const nrm = V.norm(V.cross(rt, up)), c = it.at, P3 = (a, b, n = 0) => X.p(V.addk(V.addk(V.addk(c, rt, a), up, b), nrm, n));
      const quad = (a0, a1) => [P3(a0, -h / 2), P3(a1, -h / 2), P3(a1, h / 2), P3(a0, h / 2)];
      if (pass === 'rim') { poly(ctx, quad(-w - 0.006, w + 0.006).map((p) => [p[0] + X.ro[0], p[1] + X.ro[1]])); return; }
      ctx.fillStyle = it.col || '#4a2f8a'; ctx.beginPath(); poly(ctx, [P3(-w - 0.007, -h / 2 - 0.006, -0.006), P3(w + 0.007, -h / 2 - 0.006, -0.006), P3(w + 0.007, h / 2 + 0.006, -0.006), P3(-w - 0.007, h / 2 + 0.006, -0.006)]); ctx.fill();
      for (const [a0, a1, tone] of [[-w, -0.002, 0.08], [0.002, w, 0]]) { ctx.fillStyle = U.mix(it.page || '#fff4dc', X.S.shade, tone); ctx.beginPath(); poly(ctx, quad(a0, a1)); ctx.fill(); }
      const rows = it.rows || 4;
      const writing = (ink, side) => {
        if (!(ink > 0)) return;
        ctx.strokeStyle = it.inkCol || '#7a4fd0'; ctx.lineWidth = Math.max(1, 0.0028 * X.px); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        for (let r = 0; r < rows; r++) {
          const pr = U.clamp(ink * rows - r); if (pr <= 0) break;
          ctx.beginPath();
          const n = 18;
          for (let k = 0; k <= n * pr; k++) { const q = X.p(F.bookRow(it, side, r, k / n)); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
          ctx.stroke();
        }
      };
      writing(U.clamp(it.inkL || 0), 0); writing(U.clamp(it.ink || 0), 1);
      const fl = U.clamp(it.flip || 0);
      if (fl > 0 && fl < 1) {
        const a = Math.PI * U.ease.inOut(fl), e = V.addk(V.mul(rt, Math.cos(a) * w), nrm, Math.sin(a) * w);
        const Q = (b) => X.p(V.addk(V.addk(c, e, 1), up, b)), S0 = (b) => X.p(V.addk(c, up, b));
        ctx.fillStyle = U.mix(it.page || '#fff4dc', X.S.shade, 0.15 + 0.2 * Math.sin(a)); ctx.beginPath(); poly(ctx, [S0(-h / 2), Q(-h / 2), Q(h / 2), S0(h / 2)]); ctx.fill();
      }
    },
  };
  /* a point on a row of writing: page 0 = left, 1 = right; row 0 at the top; s = 0..1 across (loops, not letters) */
  F.bookRow = function (it, page, row, s) {
    const rt = V.norm(it.right || [0, 0, 1]), up = V.norm(it.up || [0, 1, 0]), w = it.w || 0.075, h = it.h || 0.1, rows = it.rows || 4;
    const nrm = V.norm(V.cross(rt, up));
    const a = (page ? 0.008 : -w + 0.008) + (w - 0.016) * s;
    const b = h / 2 - 0.02 - row * (h - 0.034) / Math.max(1, rows - 1) + 0.0045 * Math.abs(Math.sin(s * 22 + row * 1.7));
    return V.addk(V.addk(V.addk(it.at, rt, a), up, b), nrm, 0.002);
  };
  F.PROPS.guitar = {
    /* at = the body's centre; face = the soundboard's normal; neck = the direction toward the headstock */
    draw(ctx, it, X, pass) {
      if (X.p.perspective && pass === 'fill') { perspectiveProp(ctx, Object.assign({ type: 'guitar' }, it), X); return; }
      const n = V.norm(it.face || [1, 0, 0]); let nk = V.norm(it.neck || [0, 1, 0]);
      nk = V.norm(V.sub(nk, V.mul(n, V.dot(nk, n))));
      const c = it.at, lower = V.addk(c, nk, -0.035), upper = V.addk(c, nk, 0.06);
      const head = V.addk(c, nk, it.len || 0.36), nut = V.addk(c, nk, (it.len || 0.36) - 0.03);
      const col = it.col || '#ff9a4d', P = (q) => X.p(q);
      const disc = (q, r, k = 1) => discPath(ctx, P(q), n, r * X.px, X, k);
      if (pass === 'rim') { ctx.save(); ctx.translate(X.ro[0], X.ro[1]); disc(lower, 0.085); disc(upper, 0.062); capsule(ctx, P(upper), P(head), 0.014 * X.px, 0.012 * X.px); ctx.restore(); return; }
      ctx.fillStyle = U.mix(col, X.S.shade, 0.45); ctx.beginPath(); disc(lower, 0.088); disc(upper, 0.065); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); disc(lower, 0.08); disc(upper, 0.058); ctx.fill();
      ctx.fillStyle = U.mix(col, '#ffffff', 0.25); ctx.beginPath(); disc(V.addk(lower, nk, 0.012), 0.05); ctx.fill();
      ctx.fillStyle = '#2a1020'; ctx.beginPath(); disc(V.addk(c, nk, 0.022), 0.022); ctx.fill();
      ctx.fillStyle = '#4a1f38'; ctx.beginPath(); capsule(ctx, P(upper), P(nut), 0.013 * X.px, 0.011 * X.px); ctx.fill();
      ctx.fillStyle = '#2a1020'; ctx.beginPath(); capsule(ctx, P(nut), P(head), 0.018 * X.px, 0.016 * X.px); ctx.fill();
      ctx.strokeStyle = 'rgba(255,240,210,0.7)'; ctx.lineWidth = Math.max(0.6, 0.0016 * X.px);
      const br = V.addk(c, nk, -0.05), sd = V.norm(V.cross(n, nk));
      for (let k = -1; k <= 1; k++) { const a = P(V.addk(br, sd, k * 0.006)), b = P(V.addk(nut, sd, k * 0.004)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    },
  };

  F.PROPS.box = {
    /* a box: a chair seat, a bench, a desk, a crate, a keyboard. at = its centre; size = [along x, height, along z];
       yaw = its turn; col; top (the top face's colour). Only the faces turned to the camera are drawn, far first.
       Give it depth: +0.05 or so when a figure sits on it or stands behind it, so the body draws over it. */
    draw(ctx, it, X, pass) {
      const s = it.size || [0.3, 0.2, 0.3], c = it.at, yw = it.yaw || 0, col = it.col || '#4a3a8a';
      const Vw = X.p.view || F.view({}), cam = X.p.perspective ? V.mul(X.p.frame(c).normal, -1) : [Math.sin(Vw.yaw) * Vw.ct, Vw.st, Math.cos(Vw.yaw) * Vw.ct];   // toward the camera
      const P3 = (i, j, k) => X.p(V.add(c, V.rotY([i * s[0] / 2, j * s[1] / 2, k * s[2] / 2], yw)));
      const faces = [
        { n: [0, 1, 0], q: [P3(-1, 1, -1), P3(1, 1, -1), P3(1, 1, 1), P3(-1, 1, 1)], tone: -0.12 },
        { n: [1, 0, 0], q: [P3(1, -1, -1), P3(1, 1, -1), P3(1, 1, 1), P3(1, -1, 1)], tone: 0.18 },
        { n: [-1, 0, 0], q: [P3(-1, -1, -1), P3(-1, 1, -1), P3(-1, 1, 1), P3(-1, -1, 1)], tone: 0.18 },
        { n: [0, 0, 1], q: [P3(-1, -1, 1), P3(1, -1, 1), P3(1, 1, 1), P3(-1, 1, 1)], tone: 0.3 },
        { n: [0, 0, -1], q: [P3(-1, -1, -1), P3(1, -1, -1), P3(1, 1, -1), P3(-1, 1, -1)], tone: 0.3 },
      ].filter((f) => V.dot(V.rotY(f.n, yw), cam) > 1e-3);
      if (pass === 'rim') { for (const f of faces) poly(ctx, f.q.map((p) => [p[0] + X.ro[0], p[1] + X.ro[1]])); return; }
      faces.sort((a, b) => b.q.reduce((s0, p) => s0 + p[2], 0) - a.q.reduce((s0, p) => s0 + p[2], 0));
      for (const f of faces) {
        ctx.fillStyle = f.tone < 0 ? (it.top || U.mix(col, '#ffffff', -f.tone)) : U.mix(col, X.S.shade, f.tone);
        ctx.beginPath(); poly(ctx, f.q); ctx.fill();
      }
      const tp = faces.find((f) => f.n[1] === 1);
      if (tp) { ctx.strokeStyle = U.rgba(X.S.rim || '#ffffff', 0.35); ctx.lineWidth = Math.max(1, 0.004 * X.px); ctx.beginPath(); poly(ctx, tp.q); ctx.stroke(); }
    },
  };

  /* many figures on one stage: the view a figure standing at floor point (x, z) of a shared stage gets (same camera:
     yaw, tilt, scale), plus .depth for sorting them far to near. turn: this figure's own extra yaw (radians). */
  F.place = function (view, x, z, turn = 0) {
    const Vw = F.view(view), X = F.projector(Vw), q = X([x, 0, z]);
    const out = Object.assign({}, view, { x: q[0], y: q[1], angle: Vw.yaw + turn, dir: 1, depth: q[2] });
    if (Vw.project) out.project = (p) => { const r = V.rotY(p, turn); return Vw.project([x + r[0], r[1], z + r[2]]); };
    return out;
  };

  /* ================================================================================== FIGURE.draw */
  /* the hair shapes around a head at screen (hx, hy), radius r; f = the head's forward on screen [fx, fy, depth] */
  function hairShapes(S, hx, hy, r, f) {
    const style = S.hairStyle || 'none', fx = f[0], toward = Math.max(0, -f[2]);   // toward: how much the face sees us
    const back = [-fx, 0];
    const out = { behind: [], cap: null, over: [] };
    if (style === 'none') return out;
    out.cap = { r: r * (style === 'short' ? 1.09 : style === 'curly' ? 1.06 : 1.045) };
    if (style === 'bun') out.over.push({ c: [hx + back[0] * r * 0.62, hy - r * (0.78 - 0.1 * Math.abs(fx))], r: r * 0.42 });
    if (style === 'curly') for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42 - fx * 0.5; out.over.push({ c: [hx + Math.cos(a) * r * 0.92, hy + Math.sin(a) * r * 0.9], r: r * 0.42 }); }
    if (style === 'long') out.behind.push({ cap: [[hx + back[0] * r * 0.45, hy - r * 0.1], [hx + back[0] * r * 0.62, hy + r * 1.75]], r: [r * (0.95 - 0.15 * Math.abs(fx)), r * (0.82 - 0.2 * Math.abs(fx))] });
    if (style === 'ponytail') out.behind.push({ cap: [[hx + back[0] * r * 0.85, hy - r * 0.35], [hx + back[0] * r * 1.25, hy + r * 1.1]], r: [r * 0.3, r * 0.17], front: toward < 0.2 && Math.abs(fx) < 0.2 });
    return out;
  }
  /* the default brain inside a glass head (a side view, front toward `face` = +1 screen right / -1 left) */
  const BRAIN = [[100, -2], [96, -30], [80, -52], [56, -68], [24, -78], [-12, -78], [-46, -70], [-74, -52], [-92, -30], [-100, -4], [-96, 16], [-82, 28], [-62, 31], [-38, 40], [-8, 48], [24, 51], [47, 47], [63, 37], [70, 24], [67, 14], [77, 11], [90, 11], [99, 6]];
  const SULCI = [[[67, 13], [44, 4], [16, -3], [-12, -9], [-30, -4]], [[16, -77], [22, -56], [28, -36], [33, -16]], [[44, -71], [48, -50], [52, -30]], [[-6, -77], [-4, -56], [-14, -38]], [[78, -50], [64, -40], [70, -22], [60, -10]], [[56, 31], [30, 26], [4, 26], [-22, 22]], [[-36, -70], [-40, -48], [-58, -36]], [[-70, -50], [-66, -30], [-84, -16]]];
  const BRAIN_S = smoothClosed(BRAIN, 3);
  F.brain = function (ctx, x, y, r, face, o = {}) {
    const col = o.brain || '#e682b4', s = r / 128;
    ctx.save(); ctx.translate(x, y + r * 0.06); ctx.scale(s * (face < 0 ? -1 : 1), s);
    ctx.fillStyle = U.mix(col, '#2a0a2a', 0.35); ctx.beginPath(); ctx.ellipse(-60, 42, 31, 18, -0.12, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -80, 0, 52);
    g.addColorStop(0, U.mix(col, '#ffffff', 0.35)); g.addColorStop(0.55, col); g.addColorStop(1, U.mix(col, '#2a0a3a', 0.35));
    ctx.fillStyle = g; ctx.beginPath(); poly(ctx, BRAIN_S); ctx.fill();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const sl of SULCI) {
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2.4 / Math.max(0.2, s) * 0.4 + 1.6;
      ctx.beginPath(); sl.forEach(([px, py], i) => (i ? ctx.lineTo(px + 1, py + 1.6) : ctx.moveTo(px + 1, py + 1.6))); ctx.stroke();
      ctx.strokeStyle = U.mix(col, '#3a0a3a', 0.5); ctx.lineWidth = 3;
      ctx.beginPath(); sl.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
    }
    ctx.strokeStyle = U.mix(col, '#ffffff', 0.55); ctx.lineWidth = 2.6; ctx.beginPath(); poly(ctx, BRAIN_S); ctx.stroke();
    if (o.lit > 0.01) { ctx.globalCompositeOperation = 'screen'; const gl = ctx.createRadialGradient(10, -10, 0, 10, -10, 110); gl.addColorStop(0, U.rgba(o.litCol || '#ffd34d', 0.8 * o.lit)); gl.addColorStop(1, U.rgba(o.litCol || '#ffd34d', 0)); ctx.fillStyle = gl; ctx.fillRect(-110, -110, 220, 220); }
    ctx.restore();
  };

  F.draw = function (ctx, pose, style, view) {
    if (view && typeof view.project === 'function') return drawPerspective(ctx, pose, style, view, false);
    const S = F.style(style), Vw = F.view(view), R = F.solve(pose, S);
    const X = F.projector(Vw, S, R.pose.root ? [R.pose.root.x, 0, R.pose.root.z] : null);
    const px = X.px, build = S.build || 1, thick = Math.pow(build, 0.7);
    const rimW = S.rimMode === 'inner' ? Math.max(0, px * 0.0095 * S.rimW) : Math.max(1.2, px * 0.0095 * S.rimW), ro = S.rimMode === 'inner' ? [0, 0] : [S.light[0] * rimW, S.light[1] * rimW];
    const P = (p) => X(p);
    const torsoDepth = (X(R.pelvis)[2] + X(R.neck)[2]) / 2;
    const farK = (d) => U.clamp((d - torsoDepth) / 0.1) * S.far;
    const shade = (col, d) => U.mix(col, S.shade, farK(d));
    const parts = [];
    const scope=(view && view.partScope)||S.partScope;
    const add = (depth, order, fn, partId) => parts.push({ depth, order, fn, partId });
    /* ---- the limbs: capsules between joints */
    const limb = (a3, b3, rad, col, bias, order, near) => {
      const a = P(a3), b = P(b3), d = (a[2] + b[2]) / 2 + bias;
      const ra = rad[0] * px * thick, rb = rad[1] * px * thick;
      add(d, order, (pass) => {
        if (pass === 'rim') { capsule(ctx, [a[0] + ro[0], a[1] + ro[1]], [b[0] + ro[0], b[1] + ro[1]], ra, rb); return; }
        const c = shade(col, d);
        if (d < torsoDepth - 0.02) { ctx.fillStyle = U.rgba(S.shade, 0.3); ctx.beginPath(); capsule(ctx, a, b, ra + 1.4, rb + 1.4); ctx.fill(); }
        ctx.fillStyle = U.mix(c, S.shade, S.cel); ctx.beginPath(); capsule(ctx, a, b, ra, rb); ctx.fill();
        const k = 0.84, ox = S.light[0] * 0.13, oy = S.light[1] * 0.13;
        ctx.fillStyle = c; ctx.beginPath(); capsule(ctx, [a[0] + ox * ra, a[1] + oy * ra], [b[0] + ox * rb, b[1] + oy * rb], ra * k, rb * k); ctx.fill();
      });
    };
    const sleeveUpper = S.sleeves === 'none' ? S.skin : S.shirt, sleeveFore = S.sleeves === 'long' ? S.shirt : S.skin;
    const shin = S.legs === 'shorts' ? S.skin : S.pants;
    /* a hand: 'fist' (default), 'open' (a longer flat mitten), 'point' (a fist with one finger out along the forearm),
       'thumb' / 'thumbdown' (a fist with the thumb up / down: square to the forearm, toward world up / down; with the
       forearm upright it points forward) */
    const hand = (A, shape, bias, order) => {
      const r = F.THICK.hand * px * thick, w = P(A.wrist);
      const fd = A.fingers || A.dir;   // an open or pointing hand's fingers (the wrist may bend: arm.fingers)
      const c = P(shape === 'open' ? V.addk(A.wrist, fd, B.hand * 1.5) : A.hand), d = c[2] + bias;
      const th = shape === 'thumb' ? 1 : shape === 'thumbdown' ? -1 : 0;
      let tip = shape === 'point' ? P(V.addk(A.hand, fd, 0.058)) : null;
      if (th) {
        let td = V.sub([0, th, 0], V.mul(A.dir, th * A.dir[1]));
        if (V.len(td) < 0.3) td = V.sub([1, 0, 0], V.mul(A.dir, A.dir[0]));
        tip = P(V.addk(A.hand, V.norm(td), 0.047));
      }
      const tr = th ? [0.44, 0.36, 0.3, 0.25] : [0.36, 0.3, 0.24, 0.2];   // the digit's radii (outer, then lit inner)
      const ra = shape === 'open' ? r * 0.78 : r * 0.8, rb = shape === 'open' ? r * 0.92 : r;
      add(d, order, (pass) => {
        if (pass === 'rim') {
          capsule(ctx, [w[0] + ro[0], w[1] + ro[1]], [c[0] + ro[0], c[1] + ro[1]], ra, rb);
          if (tip) capsule(ctx, [c[0] + ro[0], c[1] + ro[1]], [tip[0] + ro[0], tip[1] + ro[1]], r * tr[0], r * tr[1]);
          return;
        }
        const col = shade(S.skin, d);
        ctx.fillStyle = U.mix(col, S.shade, S.cel); ctx.beginPath(); capsule(ctx, w, c, ra, rb); if (tip) capsule(ctx, c, tip, r * tr[0], r * tr[1]); ctx.fill();
        ctx.fillStyle = col; ctx.beginPath(); capsule(ctx, [w[0] + S.light[0] * r * 0.12, w[1] + S.light[1] * r * 0.12], [c[0] + S.light[0] * r * 0.12, c[1] + S.light[1] * r * 0.12], ra * 0.85, rb * 0.84);
        if (tip) capsule(ctx, [c[0] + S.light[0] * r * 0.06, c[1] + S.light[1] * r * 0.06], [tip[0] + S.light[0] * r * 0.06, tip[1] + S.light[1] * r * 0.06], r * tr[2], r * tr[3]);
        ctx.fill();
      });
    };
    const shoe = (Lg, bias, order) => {
      /* the shoe: heel -> ball (the body of it) and ball -> toe (the toe box, which bends), plus the ankle collar */
      const st = F.THICK.shoe;
      const heel = P(V.addk(Lg.heel, Lg.nd, -st * 0.95)), ball = P(V.addk(Lg.ball, Lg.nd, -st * 0.85)), toe = P(V.addk(Lg.toe, Lg.tn, -st * 0.3));
      const an = P(Lg.ankle), d = (heel[2] + toe[2]) / 2 + bias, r = st * px * thick;
      const mid = [(heel[0] + ball[0]) / 2, (heel[1] + ball[1]) / 2];
      const shape = (ox, oy, k) => {
        const o = (q) => [q[0] + ox, q[1] + oy];
        capsule(ctx, o(heel), o(ball), r * k, r * 0.92 * k); capsule(ctx, o(ball), o(toe), r * 0.92 * k, r * 0.72 * k); capsule(ctx, o(an), o(mid), r * 0.95 * k, r * k);
      };
      add(d, order, (pass) => {
        if (pass === 'rim') { shape(ro[0], ro[1], 1); return; }
        const col = shade(S.shoes, d);
        ctx.fillStyle = U.mix(col, S.shade, S.cel); ctx.beginPath(); shape(0, 0, 1); ctx.fill();
        ctx.fillStyle = col; ctx.beginPath(); shape(S.light[0] * r * 0.14, S.light[1] * r * 0.14, 0.8); ctx.fill();
        ctx.fillStyle = U.rgba(S.shade, 0.35); ctx.beginPath(); capsule(ctx, [heel[0], heel[1] + r * 0.55], [ball[0], ball[1] + r * 0.5], r * 0.45, r * 0.4); capsule(ctx, [ball[0], ball[1] + r * 0.5], [toe[0], toe[1] + r * 0.35], r * 0.4, r * 0.3); ctx.fill();
      });
    };
    for (const [key, side] of [['legL', -1], ['legR', 1]]) {
      const Lg = R[key], o = side < 0 ? 0 : 10;
      limb(Lg.hip, Lg.knee, F.THICK.thigh, (S.bottom === 'skirt' || S.bottom === 'dress') ? S.skin : S.pants, 0.012, o + 1);
      limb(Lg.knee, Lg.ankle, F.THICK.shin, shin, 0.012, o + 2);
      shoe(Lg, 0.012, o + 3);
    }
    for (const [key, side] of [['armL', -1], ['armR', 1]]) {
      const A = R[key], o = 20 + (side < 0 ? 0 : 10);
      limb(A.sh, A.el, F.THICK.upper, sleeveUpper, -0.012, o + 1);
      limb(A.el, A.wrist, F.THICK.fore, sleeveFore, -0.012, o + 2);
      hand(A, R.pose[key].hand || 'fist', -0.014, o + 3);
    }
    /* ---- the neck */
    {
      const top = S.glass ? V.addk(R.head, R.headUp, -R.headR * 0.96) : R.neckTop;
      const a = P(R.neck), b = P(top), d = Math.min(a[2], b[2]) - 0.006, r = F.THICK.neck * px * thick;
      add(d, 40, (pass) => {
        if (pass === 'rim') { capsule(ctx, [a[0] + ro[0], a[1] + ro[1]], [b[0] + ro[0], b[1] + ro[1]], r, r * 0.92); return; }
        ctx.fillStyle = U.mix(S.skin, S.shade, 0.38); ctx.beginPath(); capsule(ctx, a, b, r, r * 0.92); ctx.fill();
        ctx.fillStyle = U.mix(S.skin, S.shade, 0.16); ctx.beginPath(); capsule(ctx, [a[0] + S.light[0] * r * 0.2, a[1] + S.light[1] * r * 0.2], [b[0] + S.light[0] * r * 0.2, b[1] + S.light[1] * r * 0.2], r * 0.7, r * 0.62); ctx.fill();
      });
    }
    /* ---- the torso: cross-sections up the spine, projected to an outline (shirt over pants) */
    let garmentTorso;
    {
      const tw = R.pose.spine.twist, br = R.pose.breath || 0, TS = F.TORSO;
      const lv = [
        [V.addk(R.pelvis, R.spineLow, -0.045), ...TS.crotch, R.yawH],
        [V.addk(R.pelvis, R.spineLow, 0.005), ...TS.hips, R.yawH],
        [R.waist, ...TS.waist, R.yawH + tw * 0.45],
        [V.addk(R.waist, R.spineUp, 0.09), TS.chest[0] * (1 + 0.06 * br), TS.chest[1] * (1 + 0.03 * br), TS.chest[2] + 0.004 * br, R.yawH + tw * 0.85],
        [V.addk(R.neck, R.spineUp, -0.024), ...TS.shoulder, R.yawC],
        [V.addk(R.neck, R.spineUp, 0.006), ...TS.top, R.yawC],
      ];
      const sdir = (() => { const a = P(R.pelvis), b = P(R.neck); const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; })();
      const nrm = [-sdir[1], sdir[0]];
      const levels = lv.map(([c3, hd, hw, fo, yaw]) => {
        const cc = P(V.add(c3, V.rotY([fo, 0, 0], yaw))), th = Vw.yaw + yaw;
        const w = Math.sqrt(Math.pow(hd * Math.cos(th), 2) + Math.pow(hw * Math.sin(th), 2)) * px * build;
        return { c: cc, w };
      });
      const outline = (k, sx, sy) => {
        const right = levels.map((L0) => [L0.c[0] + nrm[0] * L0.w * k + sx, L0.c[1] + nrm[1] * L0.w * k + sy]);
        const left = levels.map((L0) => [L0.c[0] - nrm[0] * L0.w * k + sx, L0.c[1] - nrm[1] * L0.w * k + sy]).reverse();
        const top = [levels[5].c[0] + sdir[0] * 0.012 * px + sx, levels[5].c[1] + sdir[1] * 0.012 * px + sy];
        const bot = [levels[0].c[0] - sdir[0] * 0.02 * px + sx, levels[0].c[1] - sdir[1] * 0.02 * px + sy];
        return smoothClosed([bot].concat(right, [top], left), 4);
      };
      garmentTorso = g => poly(g, outline(1, 0, 0));
      const d = torsoDepth;
      const beltC = P(V.addk(R.pelvis, R.spineLow, 0.052));
      add(d, 39, (pass) => {
        if (pass === 'rim') { poly(ctx, outline(1, ro[0], ro[1])); return; }
        const outer = outline(1, 0, 0), wAvg = levels[3].w;
        const inner = outline(0.84, S.light[0] * wAvg * 0.13, S.light[1] * wAvg * 0.13);
        const region = (below) => {
          const big = 4000, bx = beltC[0], by = beltC[1];
          const q = [[bx + nrm[0] * big, by + nrm[1] * big], [bx - nrm[0] * big, by - nrm[1] * big]];
          const s = below ? -1 : 1;
          ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]);
          ctx.lineTo(q[1][0] + sdir[0] * big * s, q[1][1] + sdir[1] * big * s); ctx.lineTo(q[0][0] + sdir[0] * big * s, q[0][1] + sdir[1] * big * s); ctx.closePath();
        };
        for (const [below, col] of [[true, S.pants], [false, S.shirt]]) {
          ctx.save(); region(below); ctx.clip();
          ctx.fillStyle = U.mix(col, S.shade, S.cel); ctx.beginPath(); poly(ctx, outer); ctx.fill();
          ctx.fillStyle = col; ctx.beginPath(); poly(ctx, inner); ctx.fill();
          ctx.restore();
        }
        if (S.bottom === 'dress') return;
        // a soft fold of shade from the chest down (flat depth), and the hem line
        ctx.save(); ctx.beginPath(); poly(ctx, outer); ctx.clip();
        ctx.strokeStyle = U.rgba(S.shade, 0.22); ctx.lineWidth = Math.max(1.5, 0.012 * px);
        ctx.beginPath(); ctx.moveTo(beltC[0] - nrm[0] * 200, beltC[1] - nrm[1] * 200); ctx.lineTo(beltC[0] + nrm[0] * 200, beltC[1] + nrm[1] * 200); ctx.stroke();
        ctx.restore();
      });
    }
    /* ---- the head (and the hair that hangs behind it) */
    const hc = P(R.head), hr = R.headR * px, hf = X.dir(R.headFwd);
    const hd = hc[2] - 0.03;
    const glass = S.glass ? (S.glass === true ? {} : S.glass) : null;
    const hair = glass ? { behind: [], cap: null, over: [] } : hairShapes(S, hc[0], hc[1], hr, hf);
    if (hair.behind.length) {
      const backD = X(V.addk(R.head, R.headFwd, -R.headR))[2] + 0.04;
      for (const b of hair.behind) {
        add(b.front ? hd - 0.01 : Math.max(backD, torsoDepth + 0.03), 41, (pass) => {
          if (pass === 'rim') { capsule(ctx, [b.cap[0][0] + ro[0], b.cap[0][1] + ro[1]], [b.cap[1][0] + ro[0], b.cap[1][1] + ro[1]], b.r[0], b.r[1]); return; }
          ctx.fillStyle = U.mix(S.hair, S.shade, 0.25); ctx.beginPath(); capsule(ctx, b.cap[0], b.cap[1], b.r[0], b.r[1]); ctx.fill();
          ctx.fillStyle = U.rgba(S.hair, 1); ctx.beginPath(); capsule(ctx, [b.cap[0][0] + S.light[0] * 2, b.cap[0][1] + S.light[1] * 2], [b.cap[1][0] + S.light[0] * 2, b.cap[1][1] + S.light[1] * 2], b.r[0] * 0.8, b.r[1] * 0.75); ctx.fill();
        });
      }
    }
    add(hd, 50, (pass) => {
      if (pass === 'rim') {
        circle(ctx, [hc[0] + ro[0], hc[1] + ro[1]], hr * (hair.cap ? hair.cap.r / hr : 1));
        for (const o of hair.over) circle(ctx, [o.c[0] + ro[0], o.c[1] + ro[1]], o.r);
        return;
      }
      if (glass) { glassHead(ctx, hc, hr, hf, glass, S); return; }
      const g = ctx.createRadialGradient(hc[0] + S.light[0] * hr * 0.45, hc[1] + S.light[1] * hr * 0.45, hr * 0.1, hc[0], hc[1], hr * 1.1);
      g.addColorStop(0, U.mix(S.skin, '#ffffff', 0.18)); g.addColorStop(0.7, S.skin); g.addColorStop(1, U.mix(S.skin, S.shade, 0.3));
      ctx.fillStyle = g; ctx.beginPath(); circle(ctx, hc, hr); ctx.fill();
      if (hair.cap) {
        const hcol = S.hair;
        ctx.fillStyle = hcol; ctx.beginPath(); circle(ctx, hc, hair.cap.r);
        for (const o of hair.over) circle(ctx, o.c, o.r);
        ctx.fill();
        // the face: skin over the hair where the head faces (no features), clipped to the head
        const toward = U.clamp(Math.abs(hf[0]) + Math.max(0, -hf[2]) * 1.2);
        if (toward > 0.12) {
          ctx.save(); ctx.beginPath(); circle(ctx, hc, hr); ctx.clip();
          const fr = hr * (0.8 + 0.08 * Math.max(0, -hf[2])) * (0.4 + 0.6 * toward);
          const fcx = hc[0] + hf[0] * hr * 0.52, fcy = hc[1] + hr * (0.24 + 0.2 * Math.max(0, hf[1])) - (S.hairStyle === 'short' ? 0 : hr * 0.02);
          const fg = ctx.createRadialGradient(hc[0] + S.light[0] * hr * 0.45, hc[1] + S.light[1] * hr * 0.45, hr * 0.1, hc[0], hc[1], hr * 1.1);
          fg.addColorStop(0, U.mix(S.skin, '#ffffff', 0.18)); fg.addColorStop(0.7, S.skin); fg.addColorStop(1, U.mix(S.skin, S.shade, 0.3));
          ctx.fillStyle = fg; ctx.beginPath(); circle(ctx, [fcx, fcy], fr); ctx.fill();
          ctx.restore();
        }
        // a sheen on the hair
        ctx.save(); ctx.globalAlpha *= 0.35; ctx.strokeStyle = U.mix(hcol, '#ffffff', 0.5); ctx.lineWidth = Math.max(1, hr * 0.1); ctx.lineCap = 'round';
        const la = Math.atan2(S.light[1], S.light[0]); ctx.beginPath(); ctx.arc(hc[0], hc[1], hair.cap.r * 0.82, la - 0.5, la + 0.3); ctx.stroke(); ctx.restore();
      }
    });
    /* ---- props */
    const props = R.pose.props || [];
    const PX = { p: (pt) => X(pt), px, S, ro };
    PX.p.dir = X.dir; PX.p.view = X.view;
    for (const it0 of props) {
      if(it0 && it0.piece){const info=libraryInfo(it0,R,X,torsoDepth);add(info.depth,60,pass=>F.libraryProp(ctx,it0,R,X,px,S,ro,pass,info),scope&&info.geometry?info.partId:(/L$/.test(it0.at||'')?'held-L':'held-R'));continue;}
      if (!it0 || !F.PROPS[it0.type]) continue;
      const it = Object.assign({}, it0);
      for (const k of ptsOf(it.type)) if (it[k]) it[k] = resolvePoint(R, it[k], it.frame);
      for (const k of ['axis', 'right', 'up', 'fwd', 'face', 'neck']) if (it[k]) it[k] = resolveDir(R, it[k], it.frame);
      const pts = ptsOf(it.type).map((k) => it[k]).filter(Boolean);
      const d = (pts.length ? pts.reduce((s, q) => s + X(q)[2], 0) / pts.length : torsoDepth) + (it.depth || 0);
      add(d, 60, (pass) => { if (pass === 'rim') { if (it.rim !== false && (it.type === 'plate' || it.type === 'block' || it.type === 'ball' || it.type === 'box')) F.PROPS[it.type].draw(ctx, it, PX, 'rim'); return; } F.PROPS[it.type].draw(ctx, it, PX, 'fill'); }, scope?propPartId(it0,R):undefined);
    }
    /* ---- paint: ground shadow, then the rim silhouette (one union), then every part far to near */
    if (S.top==='labcoat'||S.bottom==='dress') parts.find(p=>p.order===39).garmentGroup='body-cloth';
    for (const g of F.wardrobeParts(R,S,X,false,view && view.debugGarment,garmentTorso)) parts.push({depth:g.d,order:g.order,garmentGroup:g.garmentGroup,partId:garmentId(g),fn(pass){
      if (pass === 'rim') g.path(ctx,ro); else g.paint(ctx);
    }});
    parts.sort((a, b) => (b.depth - a.depth) || (a.order - b.order));
    ctx.save();
    if (S.alpha !== 1) ctx.globalAlpha *= S.alpha;
    if(scope)scope(ctx,'shadow',()=>groundShadow(ctx,R,X,S,px),R,X);else groundShadow(ctx, R, X, S, px);
    if (!scope && S.rimMode !== 'inner' && S.rimA > 0.01) {
      ctx.save(); ctx.globalAlpha *= S.rimA; ctx.fillStyle = S.rim; ctx.beginPath();
      for (const p of parts) p.fn('rim');
      ctx.fill(); ctx.restore();
    }
    if (S.rimMode === 'inner' && S.rimA > 0.01) {
      chainRims(parts, p => {
        const real = ctx, trace = pathTrace(); ctx = trace.ctx;
        p.fn('rim'); ctx = real; return trace.paths;
      });
      for (const p of parts) {
        if(!scope){ctx.beginPath();p.fn('fill');if(p.order!==60)innerBand(ctx,p.rimPaths,S,rimW,p.rimUnion);continue;}
        const paint=()=>{ctx.beginPath();p.fn('fill');if(p.order!==60)innerBand(ctx,p.rimPaths,S,rimW,p.rimUnion);};
        if(scope)scope(ctx,painterId(p),paint,R,X);else paint();
      }
    } else for (const p of parts) {
      if(scope)scope(ctx,painterId(p),()=>{if(S.rimA>0.01){ctx.save();ctx.globalAlpha*=S.rimA;ctx.fillStyle=S.rim;ctx.beginPath();p.fn('rim');ctx.fill();ctx.restore();}ctx.beginPath();p.fn('fill');},R,X);
      else { ctx.beginPath(); p.fn('fill'); }
    }
    ctx.restore();
    const top = hc[1] - hr * 1.08;
    return {
      head: [hc[0], hc[1]], headR: hr, top, px,
      hands: { L: P(R.armL.hand).slice(0, 2), R: P(R.armR.hand).slice(0, 2) },
      feet: { L: P(R.legL.ball).slice(0, 2), R: P(R.legR.ball).slice(0, 2) },
      pelvis: P(R.pelvis).slice(0, 2), chest: P(R.neck).slice(0, 2), rig: R, project: X,
    };
  };
  function glassHead(ctx, c, r, f, G, S) {
    const tint = G.tint || '#c8d8ff';
    const g = ctx.createRadialGradient(c[0] + S.light[0] * r * 0.35, c[1] + S.light[1] * r * 0.35, r * 0.1, c[0], c[1], r * 1.05);
    g.addColorStop(0, U.rgba(tint, 0.3)); g.addColorStop(0.7, U.rgba(tint, 0.12)); g.addColorStop(1, U.rgba(tint, 0.22));
    ctx.fillStyle = g; ctx.beginPath(); circle(ctx, c, r); ctx.fill();
    ctx.save(); ctx.beginPath(); circle(ctx, c, r * 0.97); ctx.clip();
    const face = f[0] >= 0 ? 1 : -1;
    if (G.inner) G.inner(ctx, c[0], c[1], r, face);
    else F.brain(ctx, c[0] + face * r * 0.04, c[1] + r * 0.02, r * 0.86, face, G);
    ctx.restore();
    ctx.strokeStyle = U.rgba(G.edge || '#eef0ff', 0.75); ctx.lineWidth = Math.max(1.5, r * 0.055); ctx.beginPath(); circle(ctx, c, r); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = Math.max(1.5, r * 0.07); ctx.lineCap = 'round';
    const la = Math.atan2(S.light[1], S.light[0]);
    ctx.beginPath(); ctx.arc(c[0], c[1], r * 0.8, la - 0.38, la + 0.2); ctx.stroke();
  }
  function groundShadow(ctx, R, X, S, px) {
    if (!(S.shadow > 0.01)) return;
    const feet = [R.legL, R.legR];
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
    // contact shadows under a foot on (or just above) the floor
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
  /* bones and joints as lines and dots, for checking a move (not for films) */
  F.debug = function (ctx, pose, style, view) {
    const S = F.style(style), R = F.solve(pose, S), X = F.projector(F.view(view), S, [R.pose.root.x, 0, R.pose.root.z]);
    const seg = (a, b, col) => { const p = X(a), q = X(b); ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
    ctx.save(); ctx.lineWidth = 2;
    for (const k of ['legL', 'legR']) { const Lg = R[k]; seg(Lg.hip, Lg.knee, '#7fd3ff'); seg(Lg.knee, Lg.ankle, '#7fd3ff'); seg(Lg.heel, Lg.toe, '#ffd34d'); }
    for (const k of ['armL', 'armR']) { const A = R[k]; seg(A.sh, A.el, '#ff7ab8'); seg(A.el, A.wrist, '#ff7ab8'); }
    seg(R.pelvis, R.waist, '#ffffff'); seg(R.waist, R.neck, '#ffffff'); seg(R.neck, R.head, '#ffffff');
    ctx.restore();
    return R;
  };

  /* ================================================================================== moves */
  /* register a move. spec: {pose(u, o) -> pose, beats (a cycle's length in beats, default 4), accent ([phases] where
     its hits land), travel (units per cycle forward, or a function of opts; 0 = in place), hold ([a, b] the phases a
     reaction is fully held, for one-shot use), views (['side', '3q', ...] it reads best in), about (one line)} */
  F.define = function (name, spec) {
    if (!name || typeof name !== 'string') throw new Error('FIGURE.define: a move needs a name');
    if (!spec || typeof spec.pose !== 'function') throw new Error('FIGURE.define(' + name + '): spec.pose(u, opts) is missing');
    const M = Object.assign({ name, beats: 4, accent: [0], travel: 0, loop: true, hold: null, views: ['side', '3q'], about: '' }, spec);
    if (!(M.beats > 0)) throw new Error('FIGURE.define(' + name + '): beats must be > 0');
    F.moves[name] = M;
    return M;
  };
  F.list = () => Object.keys(F.moves);
  /* shift everything on the floor (root, floor-frame targets and props) forward by dx */
  const shiftFloor = (p, dx) => {
    if (!dx) return p;
    p.root.x += dx;
    for (const k of LIMBS) if (p[k].ik && (p[k].from || (k[0] === 'a' ? 'chest' : 'floor')) === 'floor') p[k].ik = [p[k].ik[0] + dx, p[k].ik[1], p[k].ik[2]];
    if (p.props) p.props = p.props.map((prop) => F.mapProp(prop, (it, peer, fields) => {
      if (it.frame && it.frame !== 'floor') return it;
      const o = Object.assign({}, it);
      for (const k of fields) if (Array.isArray(o[k]) && typeof o[k][0] === 'number') o[k] = [o[k][0] + dx, o[k][1], o[k][2]];
      return o;
    }));
    return p;
  };
  /* FIGURE.pose(name, phase, opts): phase in cycles (2.25 = the third cycle, a quarter in). The move draws one cycle
     (u = 0..1); travelling moves are carried forward by cycle * travel, so planted feet stay put across cycles.
     Instead of a phase you can pass the beat context b (the move locks to the beat grid via FIGURE.sync, with
     opts.beats / opts.offset) or {t, bpm, t0} (a plain tempo clock). */
  F.pose = function (name, phase, opts = {}) {
    const M = F.moves[name];
    if (!M) throw new Error('FIGURE.pose: no move "' + name + '" (registered: ' + F.list().join(', ') + ')');
    let ph = phase;
    if (phase && typeof phase === 'object') ph = F.sync(phase, M, opts);
    if (!Number.isFinite(ph)) ph = 0;
    const cyc = Math.floor(ph), u = ph - cyc;
    const o = Object.assign({}, opts, { cycle: cyc, phase: ph });
    const p = F.complete(M.pose(u, o));
    const tr = typeof M.travel === 'function' ? M.travel(o) : M.travel || 0;
    if (tr && opts.inPlace !== true) shiftFloor(p, cyc * tr);
    p.meta = Object.assign({ move: name, u, cycle: cyc }, p.meta || {});
    return p;
  };
  /* where a travelling move has got to (units forward): use it to scroll a floor under a figure walking on the spot */
  F.travel = (pose) => F.complete(pose).root.x;

  /* ================================================================================== the beat */
  /* the continuous beat position: beat index + phase within the beat, from an AP context b (b.beat, b.T), or from
     {t, bpm, t0} (a steady clock; beat 0 at t0). Before the grid's first beat it counts back at the tempo. */
  F.beatPos = function (src) {
    if (src && src.beat && src.T) {
      if (src.beat.i >= 0) return src.beat.i + src.beat.phase;
      return (src.t - src.T.beats[0]) / src.T.beat_period;
    }
    if (src && Number.isFinite(src.t)) return (src.t - (src.t0 || 0)) * (src.bpm || 120) / 60;
    return 0;
  };
  /* the downbeat offset (the beat index of a bar's first beat, mod 4) */
  F.downbeat = (src) => (src && src.T && Number.isFinite(src.T.downbeat_phase) ? src.T.downbeat_phase : (src && src.downbeat) || 0);
  /* a move's phase locked to the beat: phase 0 on a downbeat, one cycle every `beats` beats (opts.beats or the move's),
     plus opts.offset (in cycles: a crowd member's own offset). opts.bar === false: count from beat 0, not the bar */
  F.sync = function (src, move, opts = {}) {
    const M = typeof move === 'string' ? F.moves[move] : move;
    const beats = opts.beats || (M && M.beats) || 4;
    const db = opts.bar === false ? 0 : F.downbeat(src);
    return (F.beatPos(src) - db) / beats + (opts.offset || 0);
  };
  /* the beat context for a steady tempo (scenes outside the AP film): an object FIGURE.sync accepts */
  F.clock = (t, bpm = 120, t0 = 0) => ({ t, bpm, t0 });

  /* ================================================================================== checks */
  /* FIGURE.check(name, o) samples a move and measures what the eye would catch:
       slide   the most a grounded foot's contact (heel, ball or toe, whichever moved least) slid between samples (units)
       miss    the most an IK target was out of reach (units)
       kneeBack / elbowFwd  samples where a knee points backward / an elbow points forward and down
       below   the deepest a sole went under the floor (units);  loop  the jump between u = 1 and u = 0 (units, travel removed)
     o: {samples: 96 per cycle, cycles: 2, opts: the move's opts}. Returns {name, ok, ...numbers, notes[]} */
  F.check = function (name, o = {}) {
    const M = F.moves[name];
    if (!M) throw new Error('FIGURE.check: no move ' + name);
    const N = o.samples || 96, C = o.cycles || 2, opts = o.opts || {};
    const res = { name, slide: 0, slideAt: null, miss: 0, kneeBack: 0, elbowFwd: 0, below: 0, loop: 0, nan: 0, notes: [] };
    let prev = null;
    const GROUND = 0.004;
    for (let i = 0; i <= N * C; i++) {
      const ph = i / N, p = F.pose(name, ph, opts), R = F.solve(p);
      const all = [R.pelvis, R.neck, R.head, R.armL.hand, R.armR.hand, R.legL.ankle, R.legR.ankle];
      if (all.some((q) => q.some((x) => !Number.isFinite(x)))) { res.nan++; continue; }
      for (const k of ['legL', 'legR']) {
        const Lg = R[k], low = Math.min(Lg.heel[1], Lg.ball[1], Lg.toe[1]);
        res.below = Math.min(res.below, low);
        res.miss = Math.max(res.miss, Lg.miss);
        // the knee must bulge forward of the hip -> ankle line (in the foot's facing)
        const mid = V.lerp(Lg.hip, Lg.ankle, 0.5), off = V.sub(Lg.knee, mid), fwd = V.rotY([1, 0, 0], R.yawH);
        const along = V.norm(V.sub(Lg.ankle, Lg.hip)), offp = V.sub(off, V.mul(along, V.dot(off, along)));
        if (V.len(offp) > 0.01 && V.dot(offp, fwd) < -0.004) res.kneeBack++;
        if (prev) {
          const Q = prev[k], lowQ = Math.min(Q.heel[1], Q.ball[1], Q.toe[1]);
          if (low < GROUND && lowQ < GROUND) {
            const mv = Math.min(...['heel', 'ball', 'toe'].map((c) => Math.hypot(Lg[c][0] - Q[c][0], Lg[c][2] - Q[c][2])));
            if (mv > res.slide) { res.slide = mv; res.slideAt = +(ph.toFixed(3)); }
          }
        }
      }
      for (const [k, side] of [['armL', -1], ['armR', 1]]) {
        const A = R[k];
        res.miss = Math.max(res.miss, A.miss);
        /* an elbow bends the wrong way when the forearm folds opposite to where flexion takes it, past what turning the
           upper arm can reach (about 120 degrees). Only judged where that is unambiguous: an upper arm hanging or
           raised forward (not far out to the side or behind) and bent more than 15 degrees */
        const u1 = V.norm(V.sub(A.el, A.sh)), u2 = V.norm(V.sub(A.wrist, A.el)), cb = V.dot(u1, u2);
        if (cb < 0.966) {
          const loc = V.rotY(u1, -R.yawC);
          if (Math.abs(loc[2]) < 0.6 && loc[0] > -0.35) {
            const s = Math.atan2(loc[0], -loc[1]), bh = V.rotY([Math.cos(s), Math.sin(s), 0], R.yawC);
            const nf = V.norm(V.sub(u2, V.mul(u1, cb)));
            if (V.dot(bh, nf) < -0.5) res.elbowFwd++;
          }
        }
      }
      prev = R;
    }
    // the loop: the end of cycle 0 against the start of cycle 1 (travel included, so a walk must join up too)
    if (M.loop !== false) {
      const a = F.solve(F.pose(name, 1 - 1e-6, opts)), b = F.solve(F.pose(name, 1, opts));
      const pts = (R) => [R.pelvis, R.neck, R.head, R.armL.hand, R.armR.hand, R.legL.ankle, R.legR.ankle, R.legL.toe, R.legR.toe];
      const pa = pts(a), pb = pts(b);
      res.loop = Math.max(...pa.map((q, i) => Math.hypot(q[0] - pb[i][0], q[1] - pb[i][1], q[2] - pb[i][2])));
    }
    res.below = -res.below;
    /* an elbow bent the wrong way fails the move too (since 2026-12-04; every move had 0 when this became a must) */
    res.ok = res.nan === 0 && res.slide < 0.003 && res.miss < 0.002 && res.kneeBack === 0 && res.elbowFwd === 0 && res.below < 0.004 && res.loop < 0.02;
    if (res.slide >= 0.003) res.notes.push('a grounded foot slides ' + res.slide.toFixed(4) + ' at phase ' + res.slideAt);
    if (res.miss >= 0.002) res.notes.push('an IK target is out of reach by ' + res.miss.toFixed(4));
    if (res.kneeBack) res.notes.push(res.kneeBack + ' samples with a knee bending backward');
    if (res.elbowFwd) res.notes.push(res.elbowFwd + ' samples with an elbow bending the wrong way (set the arm\'s elbow hint)');
    if (res.below >= 0.004) res.notes.push('a sole goes ' + res.below.toFixed(4) + ' under the floor');
    if (res.loop >= 0.02) res.notes.push('the loop jumps by ' + res.loop.toFixed(4) + ' between u = 1 and 0');
    return res;
  };
  F.checkAll = (o) => F.list().map((n) => F.check(n, o));

  /* ================================================================================== loading */
  F.BASE = F.BASE || 'scenes/musicvideo/';
  const loadScript = (src) => new Promise((ok, no) => {
    if (typeof document === 'undefined') return no(new Error('FIGURE.load needs a page'));
    if (document.querySelector('script[src="' + src + '"]')) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('FIGURE: could not load ' + src));
    document.body.appendChild(s);
  });
  /* load moves/index.js (FIGURE.MOVE_FILES) and then every move file, in order */
  F.load = function (base = F.BASE) {
    if (F.loaded) return Promise.resolve(F);
    if (F._loading) return F._loading;
    F._loading = (async () => {
    await loadScript(base + 'moves/index.js');
    /* a listed move file that isn't there (yet) is skipped with a warning, so one unwritten file never stops every
       scene from loading: parallel batches register their names first (Claude, 2026-12-04). F.missing lists them */
    F.missing = [];
    for (const f of F.MOVE_FILES || []) {
      try { await loadScript(base + 'moves/' + f); } catch (e) { F.missing.push(f); console.warn('FIGURE: skipped moves/' + f + ' (not there yet)'); }
    }
    F.loaded = true;
    return F;
    })().finally(()=>{F._loading=null;});
    return F._loading;
  };
  // Keep crowd.js's original lite body painter and prop ordering. Only library items
  // receive an internal paint thunk; no source painter or input pose is mutated.
  let liteDraw;
  const libraryLiteTypes=new Map();
  Object.defineProperty(F,'drawLite',{configurable:true,enumerable:true,get(){return liteDraw;},set(draw){
    liteDraw=function(ctx,pose,style,view){
      if(!(pose && pose.props && pose.props.some(it=>it && it.piece)))return draw.call(this,ctx,pose,style,view);
      if(view && typeof view.project==='function')return drawPerspective(ctx,pose,style,view,true);
      const S=F.style(style),R=F.solve(pose,S),X=F.projector(F.view(view),S,[R.pose.root.x,0,R.pose.root.z]);
      const td=(X(R.pelvis)[2]+X(R.neck)[2])/2;
      const props=pose.props.map(it=>{
        if(!it || !it.piece)return it;
        const info=libraryInfo(it,R,X,td);
        const fields=info.fields||['at'],key=fields.join('|');
        if(!libraryLiteTypes.has(key)) {
          const type=Symbol('library-piece');libraryLiteTypes.set(key,type);
          F.PROPS[type]={pts:fields,draw:(g,item,PX,pass)=>item.libraryPaint(g,PX,pass)};
        }
        const points=Object.fromEntries(fields.map(k=>[k,info.geometry?info.geometry[k]:resolvePoint(R,it.at||'handR',it.frame)]));
        return {...points,type:libraryLiteTypes.get(key),depth:it.depth??info.geometry?.depth??0,
          libraryPaint:(g,PX,pass)=>F.libraryProp(g,it,R,X,PX.px,PX.S,PX.ro,pass,info)};
      });
      return draw.call(this,ctx,{...pose,props},style,view);
    };
  }});
  F._coreReady = true;
})();
