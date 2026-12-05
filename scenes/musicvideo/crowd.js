/* scenes/musicvideo/crowd.js [FIGURE crowds, Claude, 2026-12-04]: CROWDS for FIGURE. Many varied people on one stage,
   one camera, locked to the music's beat: concert crowds, dance floors, stadium waves, streets, queues, gyms, parties.
   Loaded after figure.js (and pair.js, for pairs inside a crowd); it extends window.FIGURE and changes nothing in it.
   A crowd is a composition of FIGURE's moves; the contract is FIGURE-CROWDS.md in the lab root.

   The stage. Everyone stands on one STAGE frame: x across (+ = the default camera's right), z toward the camera (+), y up;
   units are FIGURE units (a person is 1 tall). A person's `face` is their heading on it, radians from +x toward +z:
   0 = walking to the right, pi/2 = facing the default camera, -pi/2 = facing away from it.

   API (pure functions of their arguments; nothing is kept between frames except memo caches of pure results):
     FIGURE.stageCam(view)                  the stage camera: perspective (view.dist), per-person view angle and tilt
     FIGURE.crowdLayout(kind, seed, n, o)   people {i, x, y, z, face, style, ...}: 'audience', 'dancefloor', 'street',
                                            'queue', 'gym', 'stadium', 'groups' (conversation circles)
     FIGURE.crowdMoves(people, pool, o)     give each a move from a weighted pool, opts, and a phase offset that keeps
                                            the accents on the beats
     FIGURE.crowdWave(people, o)            offsets (or a travelling pulse) driven by position: the stadium wave;
                                            FIGURE.wavePulse(beat, lag, o) is the pulse for one person
     FIGURE.crowdQueue(people, o)           the queue steps forward once: the front person walks off, the rest shuffle up
     FIGURE.crowdRelax(people, o)           push apart anyone whose footprint overlaps a neighbour's
     FIGURE.crowdClearance(p, q)            how far apart two placed people's footprints are (< 0: they overlap)
     FIGURE.footprint(move, opts)           the floor area a move reaches over a cycle (body and reach capsules)
     FIGURE.layer(lower, upper)             one pose's legs under another's trunk, arms and props (texting while walking)
     FIGURE.stepPose(t, plan)               feet stepping from one stance to another, never sliding while planted
     FIGURE.walkFrom(t, t0, stancePose, o)  start walking from a standing pose: one step into FIGURE's walk
     FIGURE.mixPose(a, b, w), blendFeet     blends that keep planted feet where they are (and each foot's turn)
     FIGURE.shiftPose(p, dx, dz), stanceOf  move a pose along its floor; a standing pose's feet
     FIGURE.crowdState(p, b, o)             one person's pose and stage place at a beat
     FIGURE.drawCrowd(ctx, people, b, stage, o)  draws everyone far to near through one camera -> {drawn, culled, lite, ...}
     FIGURE.drawLite(ctx, pose, style, view)     FIGURE.draw's look for small, far figures at about a third of the cost
     FIGURE.crowdCheck(people, beats, o)    the closest any two people come (solved joints, stage frame), for tests */
(function () {
  'use strict';
  const root = typeof window !== 'undefined' ? window : globalThis;
  const F = root.FIGURE;
  if (!F || !F.draw || !F.solve || !F.place) throw new Error('crowd.js: load scenes/musicvideo/figure.js first');
  const U = F.U, V = U.v, B = F.BONES, TAU = U.TAU;
  F.CROWD_VERSION = '1.0 (2026-12-04)';
  const H = (i, salt) => U.hash(i, salt);
  const wrapAng = (a) => a - TAU * Math.round(a / TAU);

  /* ================================================================================== the stage camera */
  /* F.stageCam(view) -> cam. view: {x, y: the screen point of the stage origin; h: px per unit at the origin's depth;
     angle: turns the stage (0: stage +x to the screen's right and +z toward the camera; + swings the camera round toward
     +x; radians or a FIGURE.ANGLES name); tilt: the camera looking down (radians); dist: the camera's distance from the
     origin, in units (perspective: nearer people are bigger; 0 or absent = flat, like FIGURE.place)}.
       cam(p)                     a stage point [x, y, z] -> [screen x, screen y, depth (+ farther), scale k]
       cam.place(x, y, z, face)   a figure's view standing there: {x, y, h, angle, tilt, dir: 1, depth, k}. With
                                  perspective, angle and tilt are those of the ray to it, so people off to the side are
                                  seen a little from the side, and near ones more from above (o.parallax: false turns it off)
       cam.view, cam.px, cam.dist */
  F.stageCam = function (view = {}) {
    if (typeof view === 'function' && view.place) return view;
    const Vw = F.view(Object.assign({}, view, { dir: 1, follow: false, angle: view.angle === undefined ? 0 : view.angle }));
    if (Vw.project) {
      const cam = (p) => Vw.project(p);
      cam.place = (x, y, z, face = 0, o = {}) => {
        const q = cam([x, y || 0, z]), size = o.size || 1, root = o.follow && o.root ? o.root : { x: 0, z: 0 };
        const cs = Math.cos(face), sn = Math.sin(face);
        const project = (p) => {
          const a = (p[0] - (root.x || 0)) * size, b = (p[2] - (root.z || 0)) * size;
          return cam([x + cs * a - sn * b, (y || 0) + p[1] * size, z + sn * a + cs * b]);
        };
        return { x: q[0], y: q[1], h: Vw.h, angle: Vw.yaw + face, tilt: Vw.tilt, dir: 1, depth: q[2], k: 1, project, debugProject: Vw.debugProject };
      };
      cam.view = Vw; cam.px = Vw.h; cam.dist = view.dist || 0;
      return cam;
    }
    const D = view.dist > 0 ? view.dist : 0, px = Vw.h;
    const proj = (X, Y, Z) => {
      const e = X * Vw.cy - Z * Vw.sy, n = -X * Vw.sy - Z * Vw.cy;
      const up = Y * Vw.ct + n * Vw.st, dc = n * Vw.ct - Y * Vw.st;
      const k = D ? D / Math.max(0.05 * D, D + dc) : 1;
      return [Vw.x + px * e * k, Vw.y - px * up * k, dc, k, e, up];
    };
    const cam = (p) => proj(p[0], p[1] || 0, p[2]);
    cam.place = (x, y, z, face = 0, o = {}) => {
      const q = proj(x, y || 0, z);
      let angle = Vw.yaw + face, tilt = Vw.tilt;
      if (D && o.parallax !== false) {
        const r = Math.max(0.05 * D, D + q[2]);
        angle -= Math.atan2(q[4], r);
        tilt = U.clamp(tilt - Math.atan2(q[5], r), 0, 1.2);
      }
      return { x: q[0], y: q[1], h: px * q[3], angle, tilt, dir: 1, depth: q[2], k: q[3] };
    };
    cam.view = Vw; cam.px = px; cam.dist = D;
    return cam;
  };

  /* ================================================================================== footprints */
  /* the floor area a move reaches over one cycle, in its own floor frame (units, for size 1), as two capsules
     {a: [x, z], b: [x, z], r}: body (pelvis, trunk, head, legs, feet, shoulders) and reach (that plus the hands and
     elbows). A travelling move's points are taken relative to its pelvis. Pair moves give the pair's (stage frame of the
     pair: origin midway, A at -gap/2). Cached per move and opts.step. */
  const FP = new Map();
  const bodyPts = (R) => [R.pelvis, R.neck, R.head, R.armL.sh, R.armR.sh, R.legL.knee, R.legR.knee, R.legL.toe, R.legR.toe, R.legL.heel, R.legR.heel];
  const armPts = (R) => [R.armL.el, R.armR.el, R.armL.hand, R.armR.hand, R.armL.wrist, R.armR.wrist];
  /* the capsule around 2D points [x, z]: its axis along their longer spread, its radius the farthest point + margin */
  function capsuleOf(pts, margin) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); }
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, lx = x1 - x0, lz = z1 - z0;
    let a, b;
    if (lx >= lz) { const h = Math.max(0, (lx - lz) / 2); a = [cx - h, cz]; b = [cx + h, cz]; }
    else { const h = Math.max(0, (lz - lx) / 2); a = [cx, cz - h]; b = [cx, cz + h]; }
    let r = 0;
    for (const q of pts) r = Math.max(r, segPt(a, b, q));
    return { a, b, r: r + margin, box: [x0, x1, z0, z1] };
  }
  function segPt(a, b, q) {
    const ux = b[0] - a[0], uz = b[1] - a[1], l2 = ux * ux + uz * uz;
    const t = l2 > 1e-12 ? U.clamp(((q[0] - a[0]) * ux + (q[1] - a[1]) * uz) / l2) : 0;
    return Math.hypot(q[0] - a[0] - t * ux, q[1] - a[1] - t * uz);
  }
  /* F.footprint(move, opts, also): also = [{move, opts}, ...] adds other moves' reach (a person who blends into another
     move: p.mix). Cached per move and opts */
  F.footprint = function (move, opts = {}, also) {
    const M = F.moves[move];
    if (!M) throw new Error('FIGURE.footprint: no move "' + move + '"');
    const key = move + '|' + JSON.stringify(opts || {}) + '|' + (also ? JSON.stringify(also) : '');
    if (FP.has(key)) return FP.get(key);
    const body = [], reach = [];
    const N = 16;
    for (const [name, op] of [[move, opts]].concat((also || []).map((e) => [e.move, e.opts || {}]))) {
      const Mm = F.moves[name];
      if (!Mm) throw new Error('FIGURE.footprint: no move "' + name + '"');
      for (let k = 0; k < N; k++) {
        const u = (k + 0.5) / N, o = Object.assign({ seed: 3 }, op, { inPlace: true });
        if (Mm.pair && F.pairPoses) {
          const PP = F.pairPoses(name, u, o);
          for (const [pose, role] of [[PP.a, 'a'], [PP.b, 'b']]) {
            const R = F.solve(pose), st = (q) => { const s = F.pairStage(q, role, PP.gap); return [s[0], s[2]]; };
            for (const q of bodyPts(R)) { body.push(st(q)); reach.push(st(q)); }
            for (const q of armPts(R)) reach.push(st(q));
          }
          continue;
        }
        const pose = F.pose(name, u, o), R = F.solve(pose), tr = Mm.travel ? [pose.root.x, pose.root.z] : [0, 0];
        const rel = (q) => [q[0] - tr[0], q[2] - tr[1]];
        for (const q of bodyPts(R)) { body.push(rel(q)); reach.push(rel(q)); }
        for (const q of armPts(R)) reach.push(rel(q));
      }
    }
    const fp = { move, body: capsuleOf(body, 0.07), reach: capsuleOf(reach, 0.035) };
    FP.set(key, fp);
    return fp;
  };
  /* a footprint capsule placed on the stage: turned by face, scaled by size, moved to (x, z) */
  const placeCap = (c, x, z, face, size) => {
    const cs = Math.cos(face), sn = Math.sin(face);
    const T = (q) => [x + (cs * q[0] - sn * q[1]) * size, z + (sn * q[0] + cs * q[1]) * size];
    return { a: T(c.a), b: T(c.b), r: c.r * size };
  };
  function segSeg(a0, a1, b0, b1) {
    /* the closest distance between two 2D segments */
    const d1 = segPt(b0, b1, a0), d2 = segPt(b0, b1, a1), d3 = segPt(a0, a1, b0), d4 = segPt(a0, a1, b1);
    const cr = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const s1 = cr(a0, a1, b0), s2 = cr(a0, a1, b1), s3 = cr(b0, b1, a0), s4 = cr(b0, b1, a1);
    if (((s1 > 0) !== (s2 > 0)) && ((s3 > 0) !== (s4 > 0))) return 0;
    return Math.min(d1, d2, d3, d4);
  }
  const capGap = (A, Bc) => segSeg(A.a, A.b, Bc.a, Bc.b) - A.r - Bc.r;
  /* the clearance between two placed people (units; < 0 = their footprints overlap): bodies may not touch, and no hand may
     reach into the other's body. Hands may cross above (a crowd's raised arms) */
  F.crowdClearance = function (p, q) {
    const fa = fpOf(p), fb = fpOf(q);
    const sa = sizeOf(p), sb = sizeOf(q);
    const ba = placeCap(fa.body, p.x, p.z, p.face || 0, sa), bb = placeCap(fb.body, q.x, q.z, q.face || 0, sb);
    const ra = placeCap(fa.reach, p.x, p.z, p.face || 0, sa), rb = placeCap(fb.reach, q.x, q.z, q.face || 0, sb);
    return Math.min(capGap(ba, bb), capGap(ra, bb), capGap(ba, rb));
  };
  const sizeOf = (p) => (p.pair ? 1 : (p.style && p.style.size) || 1);
  const fpOf = (p) => F.footprint(p.pair || p.move || 'idle', p.opts || {}, p.mix ? [{ move: p.mix.move, opts: p.mix.opts }] : p.upper ? [{ move: p.upper.move, opts: p.upper.opts }] : null);

  /* ================================================================================== layouts */
  /* F.crowdLayout(kind, seed, n, o) -> people [{i, kind, x, y, z, face, style, seed, row, col, ...}].
     Everything is deterministic from the seed (FIGURE.U.hash, never Math.random). Looks come from FIGURE.person
     (o.palette: shirt colours, o.pants, o.glass: the share of glass heads). Positions are in the stage frame (above).
     Every kind takes o.x, o.z (where it is centred) and o.turn (how much each face varies, radians). */
  F.crowdLayout = function (kind, seed, n, o = {}) {
    const L = LAYOUTS[kind];
    if (!L) throw new Error('FIGURE.crowdLayout: no layout "' + kind + '" (layouts: ' + Object.keys(LAYOUTS).join(', ') + ')');
    const people = L(seed | 0, n, o);
    people.forEach((p, i) => {
      p.i = (o.first || 0) + i; p.kind = kind;
      if (p.seed === undefined) p.seed = (seed * 131 + i * 17) % 100003;
      if (!p.style) p.style = F.person(seed * 1000 + i + 1, o);
      if (p.y === undefined) p.y = 0;
    });
    return people;
  };
  F.crowdLayouts = () => Object.keys(LAYOUTS);
  const LAYOUTS = {
    /* rows facing a stage or a speaker. o: {cols, rows, gap (across, 0.55), rowGap (0.5), toward (-1: they face -z,
       a stage beyond them; +1: they face the camera), x, z (the FRONT row's centre), stagger (0.5 of a gap on odd rows),
       jitter (0.3 of the spacing), focus: [x, z] they all turn toward, fan (0..1: back rows spread wider)} */
    audience(seed, n, o) {
      const cols = o.cols || Math.ceil(Math.sqrt(n * 1.8)), rows = o.rows || Math.ceil(n / cols);
      const gap = o.gap || 0.55, rowGap = o.rowGap || 0.5, toward = o.toward === undefined ? -1 : Math.sign(o.toward) || -1;
      const st = o.stagger === undefined ? 0.5 : o.stagger, jit = o.jitter === undefined ? 0.3 : o.jitter, fan = o.fan || 0;
      const cx = o.x || 0, z0 = o.z || 0, turn = o.turn === undefined ? 0.25 : o.turn;
      const out = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
        const spread = 1 + fan * r / Math.max(1, rows - 1);
        const x = cx + ((c - (inRow - 1) / 2) + (r % 2 ? st * 0.5 : -st * 0.25)) * gap * spread + (H(i, seed + 11) - 0.5) * jit * gap;
        const z = z0 - toward * r * rowGap + (H(i, seed + 12) - 0.5) * jit * rowGap;
        let face = toward < 0 ? -Math.PI / 2 : Math.PI / 2;
        if (o.focus) face = Math.atan2(o.focus[1] - z, o.focus[0] - x);
        out.push({ x, z, face: face + (H(i, seed + 13) - 0.5) * 2 * turn, row: r, col: c });
      }
      return out;
    },
    /* a loose dance floor: best-candidate points (well spread, no grid) in an ellipse (o.shape 'rect' for a box) of
       o.w x o.d (6 x 3.5) at (o.x, o.z), at least o.min apart (0.6); facing all ways, or toward o.focus with o.turn */
    dancefloor(seed, n, o) {
      const w = o.w || 6, d = o.d || 3.5, min = o.min || 0.6, cx = o.x || 0, cz = o.z || 0, rect = o.shape === 'rect';
      const pts = [];
      const cand = (i, k) => {
        let a = H(i * 131 + k, seed + 21), b = H(i * 131 + k, seed + 22);
        if (rect) return [cx + (a - 0.5) * w, cz + (b - 0.5) * d];
        const r = Math.sqrt(a), t = TAU * b;
        return [cx + r * Math.cos(t) * w / 2, cz + r * Math.sin(t) * d / 2];
      };
      for (let i = 0; i < n; i++) {
        let best = null, bestD = -1;
        for (let k = 0; k < 24 + 2 * i; k++) {
          const c = cand(i, k);
          let dm = Infinity;
          for (const q of pts) dm = Math.min(dm, Math.hypot(c[0] - q[0], c[1] - q[1]));
          if (dm > bestD) { bestD = dm; best = c; }
          if (dm > min * 1.6) break;
        }
        pts.push(best);
      }
      const turn = o.turn === undefined ? Math.PI : o.turn;
      return pts.map((q, i) => {
        let face = o.focus ? Math.atan2(o.focus[1] - q[1], o.focus[0] - q[0]) : TAU * H(i, seed + 23);
        if (o.focus) face += (H(i, seed + 24) - 0.5) * 2 * turn;
        return { x: q[0], z: q[1], face, row: 0, col: i };
      });
    },
    /* a street: walkers in lanes along x, each lane one way at one speed, wrapping round a loop o.len long (14) that
       starts at o.x0 (-len/2). o.lanes: [{z, dir (+1 right, -1 left), move ('walk'), speed (units a beat, walk/run only),
       n, size (the people's size in a lane whose move has a fixed stride), opts, upper: {move, opts} (a layered upper
       body: texting while walking)}]; n is shared out over lanes without their own n. o.stand: {n, z, gap, x, face} adds
       people standing still in a row at z (the sidewalk by a wall), spaced o.stand.gap (0.9) apart, marked standing. Walkers in a lane
       keep their spacing for ever (same speed); lanes are o.laneGap (0.55) apart when z is not given */
    street(seed, n, o) {
      const len = o.len || 14, x0 = o.x0 === undefined ? -len / 2 : o.x0, cz = o.z || 0, gap = o.laneGap || 0.55;
      const lanes = (o.lanes || [{ dir: 1 }, { dir: -1 }, { dir: 1 }, { dir: -1 }]).map((l, k, all) =>
        Object.assign({ z: cz + (k - (all.length - 1) / 2) * gap, dir: k % 2 ? -1 : 1, move: 'walk' }, l));
      const standN = (o.stand && o.stand.n) || 0, walkN = Math.max(0, n - standN);
      const free = lanes.filter((l) => l.n === undefined), fixed = lanes.reduce((s, l) => s + (l.n || 0), 0);
      const out = [];
      let share = Math.max(0, walkN - fixed), left = free.length;
      lanes.forEach((l, li) => {
        const cnt = l.n !== undefined ? l.n : Math.round(share / Math.max(1, left));
        if (l.n === undefined) { share -= cnt; left--; }
        for (let j = 0; j < cnt; j++) {
          const i = out.length, slot = len / Math.max(1, cnt);
          const x = x0 + (j + 0.5 + (H(i, seed + 31) - 0.5) * 0.5) * slot;
          out.push({ x, z: l.z + (H(i, seed + 32) - 0.5) * 0.04, face: l.dir > 0 ? 0 : Math.PI, lane: li, laneSpec: l,
            travel: true, wrap: [x0, x0 + len], row: li, col: j });
        }
      });
      if (standN) {
        const s = o.stand, sg = s.gap || 0.9, sx = s.x === undefined ? 0 : s.x;
        for (let j = 0; j < standN; j++) {
          const i = out.length;
          out.push({ x: sx + (j - (standN - 1) / 2) * sg + (H(i, seed + 33) - 0.5) * sg * 0.4, z: (s.z === undefined ? cz - lanes.length * gap : s.z) + (H(i, seed + 34) - 0.5) * 0.08,
            face: s.face === undefined ? Math.PI / 2 + (H(i, seed + 35) - 0.5) * 1.6 : s.face + (H(i, seed + 35) - 0.5) * 0.6, standing: true, row: -1, col: j });
        }
      }
      return out;
    },
    /* a line of people waiting: the front at (o.x, o.z), each o.gap (0.6) behind the last along o.face (0: the line
       faces +x, so it runs back toward -x), a little off the line (o.wobble 0.05) and turned a little (o.turn 0.3).
       slot 0 is the front */
    queue(seed, n, o) {
      const gap = o.gap || 0.6, f = o.face || 0, wob = o.wobble === undefined ? 0.05 : o.wobble, turn = o.turn === undefined ? 0.3 : o.turn;
      const fx = Math.cos(f), fz = Math.sin(f), out = [];
      for (let k = 0; k < n; k++) {
        const lat = (H(k, seed + 41) - 0.5) * 2 * wob;
        out.push({ x: (o.x || 0) - fx * k * gap - fz * lat, z: (o.z || 0) - fz * k * gap + fx * lat,
          face: f + (H(k, seed + 42) - 0.5) * 2 * turn * (k ? 1 : 0.4), slot: k, row: k, col: 0 });
      }
      return out;
    },
    /* a grid of training stations: o.cols across, o.gapX (1.3) by o.gapZ (1.2) apart, centred at (o.x, o.z). Each
       person has a station {x, z, w, d} (its mat). crowdMoves(..., {cam}) turns each move so that camera sees it from
       the move's own best view (its views[0]) and centres its footprint on the station ({faceTo: false}: leave them) */
    gym(seed, n, o) {
      const cols = o.cols || Math.ceil(Math.sqrt(n * 1.6)), rows = Math.ceil(n / cols), gx = o.gapX || 1.3, gz = o.gapZ || 1.2;
      const out = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        const x = (o.x || 0) + (c - (cols - 1) / 2) * gx, z = (o.z || 0) + (r - (rows - 1) / 2) * gz;
        out.push({ x, z, face: Math.PI / 2, station: { x, z, w: gx * 0.82, d: gz * 0.7 }, row: r, col: c });
      }
      return out;
    },
    /* tiered rows (a stand, a terrace): o.rows (6) rows of o.cols, o.gap (0.45) apart, each row o.rowDepth (0.6) farther
       and o.rise (0.24) higher than the one in front; the front row's centre at (o.x, o.z). They face +z (the camera,
       the pitch) unless o.toward is -1. Each person has y (the tier's height) and a tier {y, z, depth} */
    stadium(seed, n, o) {
      const rows = o.rows || 6, cols = o.cols || Math.ceil(n / rows), gap = o.gap || 0.45, rd = o.rowDepth || 0.6, rise = o.rise === undefined ? 0.24 : o.rise;
      const toward = o.toward === undefined ? 1 : Math.sign(o.toward) || 1, turn = o.turn === undefined ? 0.15 : o.turn, out = [];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
        const x = (o.x || 0) + (c - (inRow - 1) / 2 + (r % 2 ? 0.25 : -0.25)) * gap + (H(i, seed + 51) - 0.5) * gap * 0.15;
        const z = (o.z || 0) - toward * r * rd;
        out.push({ x, y: r * rise, z, face: toward * Math.PI / 2 + (H(i, seed + 52) - 0.5) * 2 * turn, tier: { y: r * rise, z, depth: rd }, row: r, col: c });
      }
      return out;
    },
    /* conversation circles: n people in groups of 2-5 (o.sizes: [3, 4, 2, ...] sets them; the rest are drawn from the
       seed), each group round a small circle facing its middle (radius o.radius (0.2) + 0.07 a person), the circles
       spread over o.w x o.d (6 x 3.5) at (o.x, o.z), their centres at least o.min (1.6) apart. Each person has group
       and seat (seat 0: a natural talker) */
    groups(seed, n, o) {
      const w = o.w || 6, d = o.d || 3.5, min = o.min || 1.6, cx = o.x || 0, cz = o.z || 0;
      const sizes = o.sizes ? o.sizes.slice() : [];
      for (let left = n - sizes.reduce((s, v) => s + v, 0), g = sizes.length; left > 0; g++) {
        const s = Math.min(left, 2 + Math.floor(H(g, seed + 61) * 3.2));
        sizes.push(s); left -= s;
      }
      const centres = [];
      sizes.forEach((s, g) => {
        let best = null, bestD = -1;
        for (let k = 0; k < 40; k++) {
          const c = [cx + (H(g * 97 + k, seed + 62) - 0.5) * w, cz + (H(g * 97 + k, seed + 63) - 0.5) * d];
          let dm = Infinity;
          for (const q of centres) dm = Math.min(dm, Math.hypot(c[0] - q[0], c[1] - q[1]) - q[2]);
          if (dm > bestD) { bestD = dm; best = c; }
          if (dm > min * 1.4) break;
        }
        centres.push([best[0], best[1], (o.radius || 0.2) + 0.07 * s]);
      });
      const out = [];
      sizes.forEach((s, g) => {
        const [gx, gz, rad] = centres[g], a0 = TAU * H(g, seed + 64);
        for (let k = 0; k < s; k++) {
          const a = a0 + TAU * (k + (H(g * 7 + k, seed + 65) - 0.5) * 0.25) / s, r = s === 2 ? 0.27 : rad;
          const x = gx + Math.cos(a) * r, z = gz + Math.sin(a) * r;
          out.push({ x, z, face: Math.atan2(gz - z, gx - x) + (H(g * 7 + k, seed + 66) - 0.5) * 0.5, group: g, seat: k, row: g, col: k });
        }
      });
      return out;
    },
  };

  /* ================================================================================== behaviours */
  /* F.crowdMoves(people, pool, o): give each person a move, its opts and a phase.
       pool   'bounce' | {bounce: 3, hype: 1} (weights) | [['cheer', 2, {hop: 0.5}], ['bounce', 3]] | (p) => 'name' or
              ['name', opts]: a function of the person (front rows jump, the back rows clap)
       o      {seed; shift: true (a whole-beat shift per person, so neighbours differ but every accent still lands ON a
              beat); humanize: 0.06 (a little each way, in beats: nobody in lockstep, the accents still on the beat to the
              eye); half: 0 (the share who do it at half time: twice the move's beats); opts: {} (for everyone);
              only: (p) => true (who); cam: a FIGURE.stageCam (people with a station, from the gym layout, are turned so
              it sees their move from the move's best view, and centred on the station; faceTo: false leaves them)}
     A pair move in the pool (FIGURE-PAIRS.md) makes the person a pair: two people at that spot. Sets p.move (or p.pair),
     p.opts, p.beats, p.offset. Returns people. Walkers in a street lane get the lane's move and a stride that gives every
     one in the lane the same speed */
  F.crowdMoves = function (people, pool, o = {}) {
    const seed = o.seed || 0, list = poolList(pool);
    const total = list.reduce((s, e) => s + e[1], 0);
    people.forEach((p, idx) => {
      if (o.only && !o.only(p)) return;
      let name, opts;
      if (p.laneSpec) { name = p.laneSpec.move || 'walk'; opts = p.laneSpec.opts; }
      else if (typeof pool === 'function') { const r = pool(p); [name, opts] = Array.isArray(r) ? r : [r, null]; }
      else {
        let x = H(p.i === undefined ? idx : p.i, seed + 71) * total;
        for (const e of list) { x -= e[1]; if (x <= 0 || e === list[list.length - 1]) { name = e[0]; opts = e[2]; break; } }
      }
      const M = F.moves[name];
      if (!M) throw new Error('FIGURE.crowdMoves: no move "' + name + '"');
      if (M.pair) { p.pair = name; delete p.move; } else { p.move = name; delete p.pair; }
      p.opts = Object.assign({}, o.opts || null, opts || null);
      const half = o.half && H(p.i, seed + 72) < o.half;
      p.beats = M.beats * (half ? 2 : 1);
      const shift = o.shift === false || M.pair ? 0 : Math.floor(H(p.i, seed + 73) * p.beats);
      const hum = o.humanize === undefined ? 0.06 : o.humanize;
      p.offset = (shift + (H(p.i, seed + 74) - 0.5) * 2 * hum) / p.beats;
      if (p.laneSpec) laneStride(p);
      if (p.station && o.faceTo !== false) centreOnStation(p, o.cam);
      if (M.pair) p.styles = p.styles || [p.style, F.person(p.seed * 7 + 5, o.looks || {})];
      if (p.laneSpec && p.laneSpec.upper) p.upper = Object.assign({}, p.laneSpec.upper);
    });
    return people;
  };
  function poolList(pool) {
    if (typeof pool === 'string') return [[pool, 1, null]];
    if (typeof pool === 'function') return [['idle', 1, null]];
    if (Array.isArray(pool)) return pool.map((e) => (Array.isArray(e) ? [e[0], e[1] === undefined ? 1 : e[1], e[2] || null] : [e, 1, null]));
    return Object.keys(pool).map((k) => [k, pool[k], null]);
  }
  /* the travel of a move per cycle (units), for its opts */
  const travelOf = (M, opts) => (typeof M.travel === 'function' ? M.travel(opts || {}) : M.travel || 0);
  /* a lane's speed for everyone in it: walk and run take a stride (opts.step) scaled by size; a move with a fixed
     stride makes everyone in the lane the lane's size instead */
  function laneStride(p) {
    const l = p.laneSpec, M = F.moves[p.move], size = sizeOf(p);
    p.beats = M.beats;
    if ((p.move === 'walk' || p.move === 'run') && l.speed) p.opts.step = l.speed * M.beats / 2 / size;
    else if (!(p.move === 'walk' || p.move === 'run')) p.style = Object.assign({}, p.style, { size: l.size || 1 });
  }
  /* the best view of a move -> the face that shows it to the camera; the move's footprint centred on the station */
  function centreOnStation(p, cam) {
    const M = F.moves[p.move || p.pair];
    const view = (M.views && M.views[0]) || '3q', va = typeof view === 'number' ? view : F.ANGLES[view] === undefined ? 0.7 : F.ANGLES[view];
    const camYaw = cam ? cam.view.yaw : 0, side = H(p.i, 81) < 0.5 ? 1 : -1;
    /* the view angle is camYaw + face; facing the camera's right (side +1) or left (-1) */
    p.face = (side > 0 ? va : Math.PI - va) - camYaw + (H(p.i, 82) - 0.5) * 0.2;
    const fp = F.footprint(M.name, p.opts), size = sizeOf(p), bx = fp.reach.box;
    const mx = (bx[0] + bx[1]) / 2, mz = (bx[2] + bx[3]) / 2, cs = Math.cos(p.face), sn = Math.sin(p.face);
    p.x = p.station.x - (cs * mx - sn * mz) * size; p.z = p.station.z - (sn * mx + cs * mz) * size;
  }

  /* F.crowdWave(people, o): a wave across the crowd, driven by position.
       o.dir   the floor direction it rolls: [x, z] or an angle (default [1, 0]: along +x)
       o.speed units a beat (default 2.5)
       mode 'offset' (default): each person's phase lags by their distance along dir / speed, so the moves themselves
               roll across (crowdwave's sway, cheer's dips). Accents land late by that distance: it is a wave
       mode 'pulse': a pulse passes every o.every beats (16), o.width beats wide (2.5): it reaches the crowd's first
               person (along dir, or the point o.from) at beat position o.at, and everyone farther along later. Its
               0..1 drives either o.to = {move, opts} (each person blends from their own move toward that one and back:
               p.mix, the stadium wave: clapping, then arms up and a hop as it passes) or o.apply(w, p) -> opts merged
               into the person's own move's opts (cheer's {up: w, hop: 0.6 w})
     F.wavePulse(bp, lag, o) is the pulse's 0..1 for one person (lag: beats after o.at it reaches them) */
  F.wavePulse = function (bp, lag, o = {}) {
    const every = o.every || 16, width = o.width || 2.5, tau = bp - (o.at || 0) - lag, ph = tau - every * Math.floor(tau / every);
    return U.smooth(U.seg(ph, 0, width * 0.4)) * (1 - U.smooth(U.seg(ph, width * 0.55, width)));
  };
  F.crowdWave = function (people, o = {}) {
    const d = Array.isArray(o.dir) ? V.norm([o.dir[0], 0, o.dir[1]]) : typeof o.dir === 'number' ? [Math.cos(o.dir), 0, Math.sin(o.dir)] : [1, 0, 0];
    const speed = o.speed || 2.5, along = (p) => p.x * d[0] + p.z * d[2];
    const from = o.from === undefined ? Math.min(...people.map(along)) : o.from;
    if ((o.mode || 'offset') === 'offset') {
      for (const p of people) { const beats = p.beats || F.moves[p.move].beats; p.offset = (p.offset || 0) - (along(p) - from) / speed / beats; }
      return people;
    }
    const apply = o.apply || ((w) => ({ up: w, hop: 0.6 * w }));
    for (const p of people) {
      const lag = (along(p) - from) / speed;
      p.waveLag = lag;
      if (o.to) {
        const M = F.moves[o.to.move];
        if (!M) throw new Error('FIGURE.crowdWave: no move "' + o.to.move + '"');
        p.mix = { move: o.to.move, opts: o.to.opts || null, beats: o.to.beats || M.beats, offset: (H(p.i, 75) - 0.5) * 0.08 / M.beats, w: (bp) => F.wavePulse(bp, lag, o) };
      } else p.optsAt = (bp) => apply(F.wavePulse(bp, lag, o), p);
    }
    return people;
  };

  /* F.crowdRelax(people, o): push apart, a little at a time, any two standing people whose footprints overlap
     (F.crowdClearance < o.margin, 0.02), until none do or o.iterations (40) run out. Travellers, people with p.pin and
     anything o.skip(p) says are left where they are (the others move round them); people on a tier (stadium) or at a
     queue slot only slide along x. Deterministic: a fixed order. Returns {moved, worst} */
  F.crowdRelax = function (people, o = {}) {
    const m = o.margin === undefined ? 0.02 : o.margin, it = o.iterations || 40;
    const fixed = (p) => p.travel || p.pin || (o.skip && o.skip(p));
    let worst = 0, moved = 0;
    for (let k = 0; k < it; k++) {
      worst = Infinity; let any = false;
      for (let i = 0; i < people.length; i++) for (let j = i + 1; j < people.length; j++) {
        const p = people[i], q = people[j];
        if (p.travel || q.travel) continue;
        const dx = q.x - p.x, dz = q.z - p.z, dist = Math.hypot(dx, dz);
        if (dist > 3) continue;
        const c = F.crowdClearance(p, q);
        worst = Math.min(worst, c);
        if (c >= m) continue;
        const fp = fixed(p), fq = fixed(q);
        if (fp && fq) continue;
        const push = (m - c) * 0.55 + 0.002, ux = dist > 1e-6 ? dx / dist : 1, uz = dist > 1e-6 ? dz / dist : 0;
        const wp = fp ? 0 : fq ? 1 : 0.5, wq = 1 - wp;
        const onX = (r) => r.tier || r.slot !== undefined, sx = (r) => (onX(r) ? (ux >= 0 ? 1 : -1) : ux), sz = (r) => (onX(r) ? 0 : uz);
        p.x -= sx(p) * push * wp; p.z -= sz(p) * push * wp; q.x += sx(q) * push * wq; q.z += sz(q) * push * wq;
        any = true; moved++;
      }
      if (!any) break;
    }
    return { moved, worst };
  };

  /* ================================================================================== composing poses */
  /* F.layer(lower, upper): the legs, pelvis and hips of `lower` under the trunk, head, arms and props of `upper` (both
     poses). upper's chest keeps its own facing; its floor-frame or hip-frame arm targets and props are re-hung on the
     chest, so they ride along: walking while texting, shuffling forward on the phone */
  F.layer = function (lower, upper) {
    const lo = F.complete(lower), up = F.complete(upper), Ru = F.solve(up);
    const p = F.complete(lo);
    p.spine = Object.assign({}, up.spine);
    const lim = (x, a, b) => (x < a ? a : x > b ? b : x);
    p.spine.twist = lim(wrapAng(Ru.yawC - ((lo.root.yaw || 0) + lim(lo.hips.yaw, -1.2, 1.2))), -1.1, 1.1);
    p.head = Object.assign({}, up.head); p.breath = up.breath; p.shrug = up.shrug;
    const toChest = (q) => V.rotY(V.sub(q, Ru.neck), -Ru.yawC);
    for (const k of ['armL', 'armR']) {
      const A = Object.assign({}, up[k]);
      if (A.ik && (A.from || 'chest') !== 'chest') { A.ik = toChest(F.target(up, Ru, k)); A.from = 'chest'; }
      p[k] = A;
    }
    p.props = up.props ? up.props.map((it) => rehang(it, Ru, toChest)) : null;
    if (up.meta) p.meta = up.meta;
    return p;
  };
  const DIRS = ['axis', 'right', 'up', 'fwd', 'face', 'neck'];
  function rehang(prop, Ru, toChest) {
    return F.mapProp(prop, (it, peer, ptsF) => {
      if (!it || it.frame === 'chest') return it;
      const o = Object.assign({}, it), fr = it.frame || 'floor';
      for (const k of ptsF) {
        const q = o[k];
        if (!Array.isArray(q) || typeof q[0] !== 'number') continue;
        const fl = fr === 'hip' ? V.add(Ru.pelvis, V.rotY(q, Ru.yawH)) : q;
        o[k] = toChest(fl);
      }
      for (const k of DIRS) if (Array.isArray(o[k])) o[k] = V.rotY(fr === 'hip' ? V.rotY(o[k], Ru.yawH) : o[k], -Ru.yawC);
      o.frame = 'chest';
      return o;
    });
  }
  /* F.mixPose(a, b, w): FIGURE.blend(a, b, w), but every foot planted on the floor in both keeps a's spot on the floor
     (it may still rise with b: a hop), so blending two standing moves never slides a planted foot */
  F.mixPose = function (a, b, w) {
    const o = F.blendFeet(a, b, w), A = F.complete(a);
    for (const k of ['legL', 'legR']) {
      const L0 = A[k], L1 = o[k];
      if (L0.ik && (L0.from || 'floor') === 'floor' && L1.ik && (L1.from || 'floor') === 'floor') o[k] = Object.assign({}, L1, { ik: [L0.ik[0], L1.ik[1], L0.ik[2]] });
    }
    return o;
  };
  /* F.blendFeet(a, b, t): FIGURE.blend, keeping each foot's turn on the floor. FIGURE.blend leaves out a leg's own `yaw`
     (moves like lookaround plant their feet with one), so a planted foot would swivel during the blend; here each foot
     turns from a's facing to b's the short way, as solved */
  F.blendFeet = function (a, b, t) {
    const o = F.blend(a, b, t), Ra = F.solve(a), Rb = F.solve(b);
    for (const k of ['legL', 'legR']) {
      const ya = Math.atan2(Ra[k].fd[2], Ra[k].fd[0]), yb = Math.atan2(Rb[k].fd[2], Rb[k].fd[0]);
      o[k] = Object.assign({}, o[k], { yaw: ya + wrapAng(yb - ya) * U.clamp(t), toe: 0 });
    }
    return o;
  };
  /* shift a pose along its floor frame by (dx, dz): root, floor-frame targets and floor-frame props */
  function shiftPose(p, dx, dz) {
    p = F.complete(p);
    p.root = Object.assign({}, p.root, { x: p.root.x + dx, z: p.root.z + dz });
    for (const k of ['armL', 'armR', 'legL', 'legR']) {
      const L0 = p[k];
      if (L0.ik && (L0.from || (k[0] === 'a' ? 'chest' : 'floor')) === 'floor') p[k] = Object.assign({}, L0, { ik: [L0.ik[0] + dx, L0.ik[1], L0.ik[2] + dz] });
    }
    if (p.props) p.props = p.props.map((prop) => F.mapProp(prop, (it, peer, ptsF) => {
      if (!it || (it.frame && it.frame !== 'floor')) return it;
      const o = Object.assign({}, it);
      for (const k of ptsF) if (Array.isArray(o[k]) && typeof o[k][0] === 'number') o[k] = [o[k][0] + dx, o[k][1], o[k][2] + dz];
      return o;
    }));
    return p;
  }
  F.shiftPose = shiftPose;
  /* a standing pose's feet: the ankle spots [x, z], the balls [x, z], each foot's toe-out and its turn on the floor */
  const stanceOf = (p) => {
    const q = F.complete(p), R = F.solve(q), yawOf = (Lg) => Math.atan2(Lg.fd[2], Lg.fd[0]);
    return { L: [R.legL.ankle[0], R.legL.ankle[2]], R: [R.legR.ankle[0], R.legR.ankle[2]],
      ballL: [R.legL.ball[0], R.legL.ball[2]], ballR: [R.legR.ball[0], R.legR.ball[2]],
      toeL: q.legL.toe || 0, toeR: q.legR.toe || 0, yawL: yawOf(R.legL), yawR: yawOf(R.legR), yaw: q.root.yaw || 0 };
  };
  F.stanceOf = stanceOf;

  /* F.stepPose(t, plan): a standing figure stepping from one stance to another. plan: {from: F.stanceOf(the pose it
     starts from) ({L: [x, z], R: [x, z]} ankle spots, yawL, yawR: each foot's turn), steps: [{foot: 'R', t0, t1,
     to: [x, z], yaw}, ...] in time order (t in any unit, beats usually; yaw: the foot's turn once it lands), lift (0.05:
     how high a foot rises), arms (0.22: their swing)}. A foot moves only between its t0 and t1 (eased in and out: it
     lifts and lands still), so planted feet never slide or swivel; the pelvis rides between the feet, over the standing
     one, low enough that both stay in reach. Returns a pose (legs IK on the floor, ground 'fixed'); layer an upper body
     over it with F.layer */
  F.stepPose = function (t, plan) {
    const lift = plan.lift === undefined ? 0.05 : plan.lift, arms = plan.arms === undefined ? 0.22 : plan.arms;
    const pos = { L: plan.from.L.slice(), R: plan.from.R.slice() }, air = { L: 0, R: 0 }, w = { L: 0, R: 0 };
    /* each foot's turn on the floor: the stance's (F.stanceOf gives yawL, yawR), a step's own s.yaw once it lands */
    const yaw = { L: plan.from.yawL === undefined ? -(plan.from.toeL || 0.1) : plan.from.yawL, R: plan.from.yawR === undefined ? (plan.from.toeR || 0.1) : plan.from.yawR };
    let len = 0;
    for (const s of plan.steps) {
      const yTo = s.yaw === undefined ? yaw[s.foot] : s.yaw;
      if (t >= s.t1) { pos[s.foot] = s.to.slice(); yaw[s.foot] = yTo; continue; }
      if (t > s.t0) {
        const k = (t - s.t0) / (s.t1 - s.t0), e = U.ease.inOut(k), a = pos[s.foot];
        len = Math.hypot(s.to[0] - a[0], s.to[1] - a[1]);
        pos[s.foot] = [U.lerp(a[0], s.to[0], e), U.lerp(a[1], s.to[1], e)];
        yaw[s.foot] += wrapAng(yTo - yaw[s.foot]) * e;
        air[s.foot] = Math.pow(Math.sin(Math.PI * k), 1.5); w[s.foot] = k;
      }
      break;
    }
    const p = F.base();
    p.ground = 'fixed';
    for (const k of ['L', 'R']) {
      const Lg = p['leg' + k];
      Lg.ik = [pos[k][0], B.ankle + lift * air[k], pos[k][1]];
      Lg.toe = 0; Lg.yaw = yaw[k];
      Lg.foot = 0.16 * Math.sin(Math.PI * w[k]) * (air[k] > 0 ? 1 : 0);
    }
    /* the pelvis: between the feet, leaning over the standing one while the other flies */
    const sw = U.clamp(air.L) - U.clamp(air.R);
    p.root.x = (pos.L[0] + pos.R[0]) / 2; p.root.z = (pos.L[1] + pos.R[1]) / 2 + 0.022 * sw;
    let y = F.STAND - 0.006;
    const soft = (a, b2) => -0.006 * Math.log(Math.exp(-a / 0.006) + Math.exp(-b2 / 0.006));
    for (const k of ['L', 'R']) {
      const side = k === 'L' ? -1 : 1, an = p['leg' + k].ik;
      const dx = an[0] - p.root.x, dz = an[2] - (p.root.z + side * B.hipW), r2 = Math.pow(F.LEG - 0.01, 2) - dx * dx - dz * dz;
      y = soft(y, an[1] + Math.sqrt(Math.max(0.01, r2)));
    }
    p.root.y = y;
    p.spine.lean = 0.03 + 0.04 * U.clamp(len / 0.3) * (air.L + air.R);
    p.armR.swing = arms * (air.R - air.L) * -1 * U.clamp(len / 0.3); p.armL.swing = -p.armR.swing;
    p.head.nod = 0.04;
    return p;
  };

  /* F.walkFrom(t, t0, stancePose, o): start walking from a standing pose (its pose at t0, both feet planted). Over the
     beat from t0 the right foot lifts and lands in FIGURE's walk at its heel strike, while the left rolls onto its ball
     and turns to the walking line round that ball, which never moves; from t0 + 1 on it is the walk itself (2 beats a
     cycle, o.step, o.seed), moved so that ball is where it was. t, t0 in beats. Returns a pose in the figure's own floor
     frame (draw it with follow), or null before t0 */
  F.walkFrom = function (t, t0, stancePose, o = {}) {
    if (t < t0) return null;
    const S = o.step || 0.28, key = 'walk0|' + S;
    let W0 = FP.get(key);
    if (!W0) { const p0 = F.pose('walk', 0, { step: S, inPlace: true }); W0 = { p: p0, R: F.solve(p0) }; FP.set(key, W0); }
    const st = stanceOf(stancePose);
    const O = [st.ballL[0] - W0.R.legL.ball[0], st.ballL[1] - W0.R.legL.ball[2]];
    const tw = t - t0;
    if (tw >= 1) return shiftPose(F.pose('walk', (tw - 1) / 2, { step: S, seed: o.seed }), O[0], O[1]);
    /* the first step: the pelvis and trunk ease from the stance into the walk's first frame */
    const w0 = shiftPose(W0.p, O[0], O[1]);
    const p = F.blend(stancePose, w0, U.smooth(tw));
    const kL = U.smooth(U.seg(tw, 0.1, 1)), pitchL = (w0.legL.foot || 0) * kL, yawL = st.yawL * (1 - kL);
    p.legL = Object.assign({}, p.legL, { ik: F.footAt(st.ballL[0], st.ballL[1], pitchL, 'ball', yawL), foot: pitchL, toe: 0, yaw: yawL, w: 1, from: 'floor' });
    const k = U.seg(tw, 0.12, 1), ek = U.ease.inOut(k), rA = [st.R[0], B.ankle, st.R[1]], rB = w0.legR.ik;
    p.legR = Object.assign({}, p.legR, { ik: [U.lerp(rA[0], rB[0], ek), U.lerp(rA[1], rB[1], ek) + 0.06 * Math.pow(Math.sin(Math.PI * k), 1.3), U.lerp(rA[2], rB[2], ek)],
      foot: U.lerp(0, w0.legR.foot || 0, U.smooth(U.seg(k, 0.5, 1))) + 0.2 * Math.sin(Math.PI * Math.min(1, k * 1.6)) * (1 - k),
      toe: 0, yaw: st.yawR * (1 - ek), w: 1, from: 'floor' });
    return p;
  };

  /* F.crowdQueue(people, o): the line steps forward once (people from crowdLayout('queue') with their waiting moves).
       o.at      the beat (FIGURE.beatPos) the front person starts to walk off (FIGURE.walkFrom)
       o.ripple  0.5: how many beats later each next person starts to step up
       o.every   1: beats a step; 3 steps, right, left, right, so the stance is never split more than half a gap
       o.gap     the layout's spacing (0.6): how far everyone moves up
       o.walk    true: the front person walks off out of the frame (drawCrowd culls them) and is gone o.gone beats
                 after o.at (32: make it long enough to be out of shot); false: they stay
     Everyone's waiting move carries on above the legs the whole time (F.layer): phones stay in hand */
  F.crowdQueue = function (people, o = {}) {
    const at = o.at || 0, rip = o.ripple === undefined ? 0.5 : o.ripple, every = o.every || 1, gap = o.gap || 0.6;
    const gone = o.gone || 32;
    for (const p of people) {
      const k = p.slot || 0;
      if (k === 0 && o.walk !== false) {
        p.act = (bp, me, b) => {
          const base = basePose(me, b);
          if (bp < at) return { pose: base, follow: true };
          if (bp > at + gone) return null;
          const walk = F.walkFrom(bp, at, basePoseAt(me, b, at), { step: 0.27 / sizeOf(me), seed: me.seed });
          return { pose: F.layer(walk, base), follow: true };
        };
        continue;
      }
      const t0 = at + 1 + (k - 1) * rip, t1 = t0 + 3 * every;
      p.act = (bp, me, b) => {
        const base = basePose(me, b), size = sizeOf(me), d = gap / size;
        if (bp <= t0 - 0.25) return { pose: base, follow: true };
        if (bp >= t1 + 0.25) return { pose: shiftPose(base, d, 0), follow: true };
        const s0 = stanceOf(basePoseAt(me, b, t0)), s1 = stanceOf(basePoseAt(me, b, t1));
        const to = (q) => [q[0] + d, q[1]];
        const plan = { from: s0, steps: [
          { foot: 'R', t0, t1: t0 + every * 0.8, to: [U.lerp(s0.R[0], to(s1.R)[0], 0.5), s0.R[1]], yaw: s0.yawR + wrapAng(s1.yawR - s0.yawR) * 0.5 },
          { foot: 'L', t0: t0 + every, t1: t0 + every * 1.8, to: to(s1.L), yaw: s1.yawL },
          { foot: 'R', t0: t0 + 2 * every, t1: t0 + every * 2.8, to: to(s1.R), yaw: s1.yawR },
        ] };
        let lower = F.stepPose(bp, plan);
        /* ease in from the waiting pose's own pelvis and out to it (the feet are the same at both ends) */
        const wIn = U.smooth(U.seg(bp, t0 - 0.25, t0 + 0.2)), wOut = U.smooth(U.seg(bp, t1 - 0.2, t1 + 0.25));
        if (wIn < 1) lower = F.blendFeet(base, lower, wIn);
        if (wOut > 0) lower = F.blendFeet(lower, shiftPose(base, d, 0), wOut);
        return { pose: F.layer(lower, base), follow: true };
      };
    }
    return people;
  };
  /* a person's own move (no act) at the beat context b, or at beat position bp */
  function phaseAt(p, bp, db) { const name = p.move; return (bp - db) / (p.beats || F.moves[name].beats) + (p.offset || 0); }
  function optsOf(p, bp) { return Object.assign({ seed: p.seed === undefined ? p.i : p.seed }, p.opts || null, p.optsAt ? p.optsAt(bp, p) : null); }
  function basePose(p, b) { const bp = beatOf(b); return F.pose(p.move, phaseAt(p, bp, downOf(b)), optsOf(p, bp)); }
  function basePoseAt(p, b, bp) { return F.pose(p.move, phaseAt(p, bp, downOf(b)), optsOf(p, bp)); }
  const beatOf = (b) => (typeof b === 'number' ? b : F.beatPos(b));
  const downOf = (b) => (typeof b === 'number' ? 0 : F.downbeat(b));

  /* ================================================================================== one person at a beat */
  /* F.crowdState(p, b, o) -> {pose (or pair, phase, opts), at: [x, y, z] (the anchor on the stage), face, size, follow,
     origin: [x, y, z] (where the person's own floor frame sits on the stage)} or null (not there now).
     b: the beat context, {t, bpm, t0}, or a beat position (a number). A traveller (a move with travel) is carried along
     its face by the move's own travel, so its planted feet stay put on the stage, and wraps round p.wrap ([x0, x1] on
     stage x); its phase offset does not move it, so a lane keeps its spacing. p.upper = {move, opts, beats, offset}
     layers another move's upper body on top (F.layer). p.act(beat, p, b) -> {pose, follow} overrides it all. */
  F.crowdState = function (p, b, o = {}) {
    const bp = beatOf(b), db = downOf(b), size = sizeOf(p);
    const x = p.x, y = p.y || 0, z = p.z, face = p.face || 0;
    if (p.pair) {
      const M = F.moves[p.pair], ph = (bp - db) / (p.beats || M.beats) + (p.offset || 0);
      return { pair: p.pair, phase: ph, opts: optsOf(p, bp), at: [x, y, z], origin: [x, y, z], face, size: 1 };
    }
    let pose, follow = false;
    if (p.act) {
      const r = p.act(bp, p, b);
      if (!r) return null;
      pose = r.pose; follow = !!r.follow;
      if (r.alpha !== undefined) o = Object.assign({}, o, { alpha: r.alpha });
    } else {
      const M = F.moves[p.move];
      if (!M) throw new Error('FIGURE.crowdState: no move "' + p.move + '"');
      const ph = phaseAt(p, bp, db), opts = optsOf(p, bp);
      pose = F.pose(p.move, ph, opts);
      if (p.upper) {
        const Mu = F.moves[p.upper.move], phu = (bp - db) / (p.upper.beats || Mu.beats) + (p.upper.offset || 0);
        pose = F.layer(pose, F.pose(p.upper.move, phu, Object.assign({ seed: opts.seed }, p.upper.opts || null)));
      }
      if (p.mix) {
        const w = p.mix.w(bp, p);
        if (w > 0.001) {
          const Mm = F.moves[p.mix.move], phm = (bp - db) / (p.mix.beats || Mm.beats) + (p.mix.offset || 0);
          pose = F.mixPose(pose, F.pose(p.mix.move, phm, Object.assign({ seed: opts.seed }, p.mix.opts || null)), w);
        }
      }
      const tr = travelOf(M, opts);
      if (tr) {
        /* carried by the travel: the frame's origin moves back by the offset's share, so the phase offset never
           changes where someone is */
        const shift = -tr * (p.offset || 0) * size, cs = Math.cos(face), sn = Math.sin(face);
        let ox = x + cs * shift, oz = z + sn * shift;
        const ax = ox + (cs * pose.root.x - sn * pose.root.z) * size, az = oz + (sn * pose.root.x + cs * pose.root.z) * size;
        let wx = ax;
        if (p.wrap) { const a = p.wrap[0], L = p.wrap[1] - p.wrap[0]; wx = a + (((ax - a) % L) + L) % L; ox += wx - ax; }
        return { pose, at: [wx, y, az], origin: [ox, y, oz], face, size, follow: true, phase: ph };
      }
    }
    if (follow) {
      const cs = Math.cos(face), sn = Math.sin(face), rx = pose.root.x * size, rz = pose.root.z * size;
      return { pose, at: [x + cs * rx - sn * rz, y, z + sn * rx + cs * rz], origin: [x, y, z], face, size, follow: true, alpha: o.alpha };
    }
    return { pose, at: [x, y, z], origin: [x, y, z], face, size, follow: false, alpha: o.alpha };
  };

  /* ================================================================================== drawing */
  /* soft round sprites (cached per colour, CPU-backed canvases: the same pixels in every page) for the ground shadows */
  const SPR = new Map();
  function sprite(col, kind) {
    const key = col + kind;
    let s = SPR.get(key);
    if (s) return s;
    if (typeof document === 'undefined') return null;
    s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d', { willReadFrequently: true }), c = U.hex(col), rgb = c[0] + ',' + c[1] + ',' + c[2];
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (kind === 'soft') { gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.6, 'rgba(' + rgb + ',0.55)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); }
    else { gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); }
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    SPR.set(key, s);
    return s;
  }
  const blob = (ctx, spr, x, y, rx, ry, a) => {
    if (!spr || a <= 0.004 || rx < 0.3) return;
    const ga = ctx.globalAlpha; ctx.globalAlpha = ga * a;
    ctx.drawImage(spr, x - rx, y - ry, 2 * rx, 2 * ry);
    ctx.globalAlpha = ga;
  };
  /* FIGURE.draw's ground shadow (figure.js groundShadow), from the sprites: a soft pool under the figure and a contact
     shadow under each foot on the floor */
  function shadowOf(ctx, R, X, S) {
    if (!(S.shadow > 0.01)) return;
    if (X.perspective) { F.projectedShadow(ctx, R, X, S); return; }
    const px = X.px, feet = [R.legL, R.legR], st = X.view.st;
    const lowY = Math.min(feet[0].heel[1], feet[0].toe[1], feet[0].ball[1], feet[1].heel[1], feet[1].toe[1], feet[1].ball[1]);
    const cx = (feet[0].ball[0] + feet[1].ball[0] + feet[0].heel[0] + feet[1].heel[0]) / 4, cz = (feet[0].ball[2] + feet[1].ball[2]) / 2;
    const c = X([cx * 0.5 + R.pelvis[0] * 0.5, 0, cz * 0.5 + R.pelvis[2] * 0.5]);
    const spread = Math.abs(X(feet[0].ball)[0] - X(feet[1].ball)[0]) / px;
    const fade = U.clamp(1 - Math.max(0, lowY) / 0.45);
    const rx = (0.17 + spread * 0.4) * px * (1 - 0.3 * (1 - fade)), ry = rx * (0.16 + 0.6 * st);
    blob(ctx, sprite(S.shadowCol, 'soft'), c[0], c[1], rx, ry, S.shadow * fade);
    const con = sprite(S.shadowCol, 'hard');
    for (const f of feet) {
      const h = Math.min(f.heel[1], f.ball[1], f.toe[1]), a = S.shadow * 0.9 * U.clamp(1 - h / 0.05);
      if (a <= 0.01) continue;
      const p = X([(f.heel[0] + f.toe[0]) / 2, 0, (f.heel[2] + f.toe[2]) / 2]), r2 = 0.075 * px;
      blob(ctx, con, p[0], p[1], r2, r2 * (0.22 + 0.6 * st), a);
    }
  }

  /* F.drawLite(ctx, pose, style, view): FIGURE.draw's look for small, far figures (drawCrowd uses it below o.lod px tall).
     The same rig, colours, far-limb shading, cel shade on the trunk and rim light; the trunk is the projected cross-
     sections without smoothing or clipping (shirt and pants as two polygons), limbs and shoes one capsule each, the head
     a disc with the hair cap and a face patch toward where it looks. No ground shadow (drawCrowd draws those). About a
     third of FIGURE.draw's cost. Returns {head, headR, top, px} */
  const capsule = F.draw2d.capsule, circle = F.draw2d.circle;
  /* a closed outline through the midpoints of its edges, curving at each corner (quadratic): the core's smooth trunk for
     the cost of a polygon. Wound clockwise on screen like the core's capsules, so a union of them fills without holes */
  function soft(ctx, pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
    const P = s >= 0 ? pts : pts.slice().reverse(), n = P.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const m0 = mid(P[n - 1], P[0]);
    ctx.moveTo(m0[0], m0[1]);
    for (let i = 0; i < n; i++) { const c = P[i], m = mid(c, P[(i + 1) % n]); ctx.quadraticCurveTo(c[0], c[1], m[0], m[1]); }
    ctx.closePath();
  }
  F.drawLite = function (ctx, pose, style, view) {
    if (view && typeof view.project === 'function') return F.drawPerspective(ctx, pose, style, view, true);
    const S = F.style(style), Vw = F.view(view), R = F.solve(pose, S);
    const X = F.projector(Vw, S, R.pose.root ? [R.pose.root.x, 0, R.pose.root.z] : null);
    const px = X.px, build = S.build || 1, thick = Math.pow(build, 0.7);
    const rimW = S.rimMode === 'inner' ? Math.max(0, px * 0.0095 * S.rimW) : Math.max(1.2, px * 0.0095 * S.rimW), ro = S.rimMode === 'inner' ? [0, 0] : [S.light[0] * rimW, S.light[1] * rimW];
    const P = (q) => X(q), pel = P(R.pelvis), nk = P(R.neck), torsoDepth = (pel[2] + nk[2]) / 2;
    const farK = (d) => U.clamp((d - torsoDepth) / 0.1) * S.far;
    /* limbs thicker than ~5.5 px get the core's cel crescent (a darker capsule under a lit inset); thinner ones are one
       flat fill a little toward the shade, where the crescent would be under a pixel */
    const parts = [];
    const limb = (a3, b3, rad, col, bias, order) => {
      const a = P(a3), b = P(b3), d = (a[2] + b[2]) / 2 + bias, ra = rad[0] * px * thick, rb = rad[1] * px * thick;
      const c0 = U.mix(col, S.shade, farK(d)), celOn = ra > 5.5;
      parts.push({ d, order, kind: 0, a, b, ra, rb, col: U.mix(c0, S.shade, celOn ? S.cel : S.cel * 0.35), lit: celOn ? c0 : null });
    };
    const sleeveUpper = S.sleeves === 'none' ? S.skin : S.shirt, sleeveFore = S.sleeves === 'long' ? S.shirt : S.skin;
    const shin = S.legs === 'shorts' ? S.skin : S.pants, T = F.THICK;
    for (const key of ['legL', 'legR']) {
      const Lg = R[key], o = key === 'legL' ? 0 : 10;
      limb(Lg.hip, Lg.knee, T.thigh, (S.bottom === 'skirt' || S.bottom === 'dress') ? S.skin : S.pants, 0.012, o + 1);
      limb(Lg.knee, Lg.ankle, T.shin, shin, 0.012, o + 2);
      limb(V.addk(Lg.heel, Lg.nd, -T.shoe * 0.9), V.addk(Lg.toe, Lg.tn, -T.shoe * 0.3), [T.shoe, T.shoe * 0.78], S.shoes, 0.012, o + 3);
    }
    for (const key of ['armL', 'armR']) {
      const A = R[key], o = key === 'armL' ? 20 : 30, shape = R.pose[key].hand || 'fist';
      limb(A.sh, A.el, T.upper, sleeveUpper, -0.012, o + 1);
      limb(A.el, A.wrist, T.fore, sleeveFore, -0.012, o + 2);
      const tip = shape === 'open' ? V.addk(A.wrist, A.fingers || A.dir, B.hand * 1.5) : shape === 'point' ? V.addk(A.hand, A.fingers || A.dir, 0.05) : A.hand;
      limb(A.wrist, tip, [T.hand * 0.8, T.hand * (shape === 'point' ? 0.45 : 0.95)], S.skin, -0.014, o + 3);
    }
    /* the neck */
    { const a = P(R.neck), b = P(S.glass ? V.addk(R.head, R.headUp, -R.headR * 0.96) : R.neckTop), r = T.neck * px * thick;
      parts.push({ d: Math.min(a[2], b[2]) - 0.006, order: 40, kind: 0, a, b, ra: r, rb: r * 0.92, col: U.mix(S.skin, S.shade, 0.3) }); }
    /* the trunk: FIGURE.draw's cross-sections, as two polygons split at the belt */
    const tw = R.pose.spine.twist, TS = F.TORSO;
    const lv = [
      [V.addk(R.pelvis, R.spineLow, -0.045), TS.crotch, R.yawH], [V.addk(R.pelvis, R.spineLow, 0.005), TS.hips, R.yawH],
      [V.addk(R.pelvis, R.spineLow, 0.052), TS.hips.map((v, i) => U.lerp(v, TS.waist[i], 0.47)), R.yawH + tw * 0.2],
      [R.waist, TS.waist, R.yawH + tw * 0.45], [V.addk(R.waist, R.spineUp, 0.09), TS.chest, R.yawH + tw * 0.85],
      [V.addk(R.neck, R.spineUp, -0.024), TS.shoulder, R.yawC], [V.addk(R.neck, R.spineUp, 0.006), TS.top, R.yawC],
    ];
    const sd = (() => { const dx = nk[0] - pel[0], dy = nk[1] - pel[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; })(), nr = [-sd[1], sd[0]];
    const L = lv.map(([c3, T0, yaw]) => {
      const c = P(V.add(c3, V.rotY([T0[2], 0, 0], yaw))), th = Vw.yaw + yaw;
      return { c, w: Math.sqrt(Math.pow(T0[0] * Math.cos(th), 2) + Math.pow(T0[1] * Math.sin(th), 2)) * px * build };
    });
    /* one side of the outline up the levels i0..i1 and back down the other, with FIGURE.draw's crotch point below
       level 0 and collar point above the top level */
    const last = L.length - 1;
    const side = (i0, i1, k, ox, oy) => {
      const r = [], l = [];
      for (let i = i0; i <= i1; i++) { const q = L[i]; r.push([q.c[0] + nr[0] * q.w * k + ox, q.c[1] + nr[1] * q.w * k + oy]); l.push([q.c[0] - nr[0] * q.w * k + ox, q.c[1] - nr[1] * q.w * k + oy]); }
      if (i1 === last) r.push([L[last].c[0] + sd[0] * 0.012 * px + ox, L[last].c[1] + sd[1] * 0.012 * px + oy]);
      const out = r.concat(l.reverse());
      if (i0 === 0) out.push([L[0].c[0] - sd[0] * 0.02 * px + ox, L[0].c[1] - sd[1] * 0.02 * px + oy]);
      return out;
    };
    parts.push({ d: torsoDepth, order: 39, kind: 1, draw(pass) {
      if (pass === 'rim') { soft(ctx, side(0, last, 1, ro[0], ro[1])); return; }
      const wA = L[4].w, lx = S.light[0] * wA * 0.13, ly = S.light[1] * wA * 0.13;
      for (const [i0, i1, col] of [[0, 2, S.pants], [2, last, S.shirt]]) {
        ctx.fillStyle = U.mix(col, S.shade, S.cel); ctx.beginPath(); soft(ctx, side(i0, i1, 1, 0, 0)); ctx.fill();
        ctx.fillStyle = col; ctx.beginPath(); soft(ctx, side(i0, i1, 0.84, lx, ly)); ctx.fill();
      }
    } });
    /* the head: a disc, the hair cap, a face patch toward where it looks */
    const hc = P(R.head), hr = R.headR * px, hf = X.dir(R.headFwd), hd = hc[2] - 0.03;
    parts.push({ d: hd, order: 50, kind: 1, draw(pass) {
      const capR = S.glass || S.hairStyle === 'none' ? hr : hr * (S.hairStyle === 'short' ? 1.09 : S.hairStyle === 'curly' ? 1.06 : 1.045);
      if (pass === 'rim') { circle(ctx, [hc[0] + ro[0], hc[1] + ro[1]], capR); return; }
      if (S.glass) {
        ctx.fillStyle = U.rgba((S.glass.tint || '#c8d8ff'), 0.25); ctx.beginPath(); circle(ctx, hc, hr); ctx.fill();
        ctx.fillStyle = (S.glass.brain || '#e682b4'); ctx.beginPath(); circle(ctx, [hc[0] + hf[0] * hr * 0.05, hc[1] + hr * 0.05], hr * 0.62); ctx.fill();
        return;
      }
      /* the core's order: the hair (cap, bun, curls) over the head, then the face's skin where the head looks,
         inside the head's circle (a lens path: the core's clip, without the cost of clipping) */
      const toward = U.clamp(Math.abs(hf[0]) + Math.max(0, -hf[2]) * 1.2);
      ctx.fillStyle = S.hairStyle === 'none' ? S.skin : S.hair; ctx.beginPath(); circle(ctx, hc, capR);
      if (S.hairStyle === 'bun') circle(ctx, [hc[0] - hf[0] * hr * 0.62, hc[1] - hr * (0.78 - 0.1 * Math.abs(hf[0]))], hr * 0.42);
      if (S.hairStyle === 'curly') for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42 - hf[0] * 0.5; circle(ctx, [hc[0] + Math.cos(a) * hr * 0.92, hc[1] + Math.sin(a) * hr * 0.9], hr * 0.42); }
      ctx.fill();
      if (S.hairStyle !== 'none' && toward > 0.12) {
        const fr = hr * (0.8 + 0.08 * Math.max(0, -hf[2])) * (0.4 + 0.6 * toward);
        const fc = [hc[0] + hf[0] * hr * 0.52, hc[1] + hr * (0.24 + 0.2 * Math.max(0, hf[1])) - (S.hairStyle === 'short' ? 0 : hr * 0.02)];
        ctx.fillStyle = S.skin; ctx.beginPath(); lens(ctx, hc, hr, fc, fr); ctx.fill();
      }
    } });
    /* long hair and ponytails hang behind the head and the trunk, as in the core */
    if (!S.glass && (S.hairStyle === 'long' || S.hairStyle === 'ponytail')) {
      const fx = hf[0], back = -fx, toward = Math.max(0, -hf[2]), lg = S.hairStyle === 'long';
      const a = lg ? [hc[0] + back * hr * 0.45, hc[1] - hr * 0.1] : [hc[0] + back * hr * 0.85, hc[1] - hr * 0.35];
      const e = lg ? [hc[0] + back * hr * 0.62, hc[1] + hr * 1.75] : [hc[0] + back * hr * 1.25, hc[1] + hr * 1.1];
      const r0 = lg ? hr * (0.95 - 0.15 * Math.abs(fx)) : hr * 0.3, r1 = lg ? hr * (0.82 - 0.2 * Math.abs(fx)) : hr * 0.17;
      const front = !lg && toward < 0.2 && Math.abs(fx) < 0.2;
      const backD = X(V.addk(R.head, R.headFwd, -R.headR))[2] + 0.04;
      parts.push({ d: front ? hd - 0.01 : Math.max(backD, torsoDepth + 0.03), order: 41, kind: 0, a, b: e, ra: r0, rb: r1, col: U.mix(S.hair, S.shade, 0.12), lit: null });
    }
    /* props: the core's, as FIGURE.draw resolves them (phones, glows, balls) */
    if (R.pose.props) parts.push(...liteProps(ctx, R, X, S, px, ro, torsoDepth));
    if (S.top==='labcoat'||S.bottom==='dress') parts.find(p=>p.order===39).garmentGroup='body-cloth';
    for (const g of F.wardrobeParts(R,S,X,true,view && view.debugGarment,g=>soft(g,side(0,last,1,0,0)))) parts.push({d:g.d,order:g.order,garmentGroup:g.garmentGroup,kind:1,draw(pass){
      if (pass === 'rim') g.path(ctx,ro); else g.paint(ctx);
    }});
    parts.sort((a, b) => (b.d - a.d) || (a.order - b.order));
    ctx.save();
    if (S.alpha !== 1) ctx.globalAlpha *= S.alpha;
    if (S.rimMode !== 'inner' && S.rimA > 0.01) {
      ctx.save(); ctx.globalAlpha *= S.rimA; ctx.fillStyle = S.rim; ctx.beginPath();
      for (const q of parts) {
        if (q.kind === 0) capsule(ctx, [q.a[0] + ro[0], q.a[1] + ro[1]], [q.b[0] + ro[0], q.b[1] + ro[1]], q.ra, q.rb);
        else if (q.draw && !q.prop) q.draw('rim');
      }
      ctx.fill(); ctx.restore();
    }
    /* fill far to near; capsules that come one after another in one colour share one path and one fill (their lit
       insets too), so a leg or an arm in one colour is two fills, not six */
    const lx = S.light[0] * 0.13, ly = S.light[1] * 0.13;
    const inset = (q) => capsule(ctx, [q.a[0] + lx * q.ra, q.a[1] + ly * q.ra], [q.b[0] + lx * q.rb, q.b[1] + ly * q.rb], q.ra * 0.84, q.rb * 0.84);
    if (S.rimMode === 'inner' && S.rimA > 0.01) F.chainRims(parts, q => {
      const tr = F.pathTrace();
      if (q.kind === 0) capsule(tr.ctx, q.a, q.b, q.ra, q.rb);
      else { const real = ctx; ctx = tr.ctx; q.draw('rim'); ctx = real; }
      return tr.paths;
    });
    for (let i = 0; i < parts.length;) {
      const q = parts[i];
      if (q.kind !== 0) {
        ctx.beginPath(); q.draw('fill');
        if (S.rimMode === 'inner' && !q.prop && S.rimA > 0.01) {
          F.innerBand(ctx, q.rimPaths, S, rimW, q.rimUnion);
        }
        i++; continue;
      }
      let j = i + 1;
      while (S.rimMode !== 'inner' && j < parts.length && parts[j].kind === 0 && parts[j].col === q.col && parts[j].lit === q.lit) j++;
      ctx.fillStyle = q.col; ctx.beginPath();
      for (let k = i; k < j; k++) capsule(ctx, parts[k].a, parts[k].b, parts[k].ra, parts[k].rb);
      ctx.fill();
      if (q.lit) { ctx.fillStyle = q.lit; ctx.beginPath(); for (let k = i; k < j; k++) inset(parts[k]); ctx.fill(); }
      if (S.rimMode === 'inner' && S.rimA > 0.01) F.innerBand(ctx, q.rimPaths, S, rimW, q.rimUnion);
      i = j;
    }
    ctx.restore();
    return { head: [hc[0], hc[1]], headR: hr, top: hc[1] - hr * 1.08, px };
  };
  /* the region inside both circles (c1, r1) and (c2, r2), added to the current path */
  function lens(ctx, c1, r1, c2, r2) {
    const dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.hypot(dx, dy);
    if (d + r2 <= r1) { circle(ctx, c2, r2); return; }
    if (d + r1 <= r2) { circle(ctx, c1, r1); return; }
    if (d >= r1 + r2) return;
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), th = Math.atan2(dy, dx);
    const a1 = Math.acos(U.clamp(a / r1, -1, 1)), a2 = Math.acos(U.clamp((d - a) / r2, -1, 1));
    ctx.moveTo(c1[0] + r1 * Math.cos(th - a1), c1[1] + r1 * Math.sin(th - a1));
    ctx.arc(c1[0], c1[1], r1, th - a1, th + a1);
    ctx.arc(c2[0], c2[1], r2, th + Math.PI - a2, th + Math.PI + a2);
    ctx.closePath();
  }
  /* a pose's props drawn the core's way (FIGURE.PROPS), resolved against the rig like FIGURE.draw does */
  function liteProps(ctx, R, X, S, px, ro, torsoDepth) {
    const out = [], PX = { p: (pt) => X(pt), px, S, ro };
    PX.p.dir = X.dir; PX.p.view = X.view;
    for (const it0 of R.pose.props) {
      if (!it0 || !F.PROPS[it0.type]) continue;
      const it = Object.assign({}, it0), names = (F.PROPS[it.type] && F.PROPS[it.type].pts) || F.PROP_PTS[it.type] || ['at'];
      for (const k of names) if (it[k]) it[k] = resolvePt(R, it[k], it.frame);
      for (const k of DIRS) if (it[k]) it[k] = it.frame === 'hip' ? V.rotY(it[k], R.yawH) : it.frame === 'chest' ? V.rotY(it[k], R.yawC) : it[k];
      const pts = names.map((k) => it[k]).filter(Boolean);
      const d = (pts.length ? pts.reduce((s, q) => s + X(q)[2], 0) / pts.length : torsoDepth) + (it.depth || 0);
      out.push({ d, order: 60, kind: 1, prop: true, draw: (pass) => { if (pass !== 'rim') F.PROPS[it.type].draw(ctx, it, PX, 'fill'); } });
    }
    return out;
  }
  const resolvePt = (R, p, frame) => {
    if (typeof p === 'string') return F.jointPt(R, p);
    if (typeof p[0] === 'string') return V.add(F.jointPt(R, p[0]), p[1] || [0, 0, 0]);
    if (frame === 'hip') return V.add(R.pelvis, V.rotY(p, R.yawH));
    if (frame === 'chest') return V.add(R.neck, V.rotY(p, R.yawC));
    return p;
  };

  /* F.drawCrowd(ctx, people, b, stage, o): everyone, far to near, through one camera.
       people  from crowdLayout + crowdMoves (any objects with x, z, face, style and a move or pair, or an act)
       b       the beat context (AP's), {t, bpm, t0}, or a beat position
       stage   the stage view (F.stageCam's) or a cam it made
       o       {look: {rim, shade, light, ...} (merged over every style: the scene's light), style(p, S, v, s) -> S (a
               per-person, per-frame look: haze by depth, a spotlight), lod: 100 (px tall: smaller people use drawLite,
               which looks the same at that size; ~200 fits 80 people in ~16 ms; 0 = never), shadows: true, cull: true, parallax: true, items: [{at: [x, y, z], draw(ctx, cam)}]
               (scenery sorted in with the people by depth: tiers, rails; the shadows of the people between two items
               are drawn after the farther item), debug: bones}
     returns {drawn, culled, lite, pairs, n, order: [indexes drawn, far to near]} */
  F.drawCrowd = function (ctx, people, b, stage, o = {}) {
    const cam = F.stageCam(stage);
    const cw = ctx.canvas ? ctx.canvas.width : 1280, ch = ctx.canvas ? ctx.canvas.height : 720;
    const lod = o.lod === undefined ? 100 : o.lod, look = o.look || null;
    const list = [];
    let culled = 0;
    for (const p of people) {
      const s = F.crowdState(p, b, o);
      if (!s) continue;
      const v = cam.place(s.at[0], s.at[1], s.at[2], s.face, Object.assign({}, o, { size: s.size, follow: s.follow, root: s.pose && s.pose.root }));
      const hp = v.h * (s.size || 1);
      if (o.cull !== false && (v.x + hp * 0.75 < 0 || v.x - hp * 0.75 > cw || v.y - hp * 1.4 > ch || v.y + hp * 0.3 < 0)) { culled++; continue; }
      let S = Object.assign({}, p.style, look);
      if (s.alpha !== undefined) S.alpha = s.alpha;
      if (o.style) S = o.style(p, S, v, s) || S;
      list.push({ p, s, v, S, depth: v.depth, hp });
    }
    for (const it of o.items || []) list.push({ item: it, depth: cam(it.at)[2] });
    list.sort((a, b2) => (b2.depth - a.depth) || ((a.p ? a.p.i : -1) - (b2.p ? b2.p.i : -1)));
    let drawn = 0, lite = 0, pairs = 0;
    const order = [];
    const flush = (from, to) => {
      if (o.shadows !== false) for (let k = from; k < to; k++) shadowEntry(ctx, list[k]);
      for (let k = from; k < to; k++) {
        const e = list[k], S0 = Object.assign({}, e.S, { shadow: 0 });
        if (e.s.pair) {
          const styles = (e.p.styles || [e.S, e.S]).map((st) => Object.assign({}, st, look, { shadow: 0 }, o.style ? o.style(e.p, Object.assign({}, st, look), e.v, e.s) : null));
          F.drawPair(ctx, e.s.pair, e.s.phase, styles, Object.assign({}, e.v, { follow: false }), { turn: e.v.project ? 0 : e.s.face, opts: e.s.opts, debug: o.debug });
          pairs++;
        } else {
          const view = { x: e.v.x, y: e.v.y, h: e.v.h, angle: e.v.angle, tilt: e.v.tilt, dir: 1, follow: e.s.follow, project: e.v.project, debugProject: e.v.debugProject };
          if (lod && e.hp < lod) { F.drawLite(ctx, e.s.pose, S0, view); lite++; }
          else F.draw(ctx, e.s.pose, S0, view);
          if (o.debug) F.debug(ctx, e.s.pose, S0, view);
        }
        drawn++; order.push(e.p.i);
      }
    };
    let start = 0;
    for (let k = 0; k <= list.length; k++) {
      if (k === list.length || list[k].item) {
        flush(start, k);
        if (k < list.length) list[k].item.draw(ctx, cam);
        start = k + 1;
      }
    }
    return { drawn, culled, lite, pairs, n: people.length, order };
  };
  function shadowEntry(ctx, e) {
    const S = F.style(e.S);
    if (!(S.shadow > 0.01)) return;
    if (e.s.pair) {
      const PP = F.pairPoses(e.s.pair, e.s.phase, Object.assign({ builds: [1, 1] }, e.s.opts));
      const views = F.pairViews(Object.assign({}, e.v, { follow: false }), PP.gap, { turn: e.v.project ? 0 : e.s.face });
      const st = e.p.styles || [e.S, e.S];
      [PP.a, PP.b].forEach((pose, k) => {
        const Sk = Object.assign(F.style(Object.assign({}, st[k], { shadow: S.shadow, shadowCol: S.shadowCol })), { size: 1 });
        shadowOf(ctx, F.solve(pose, Sk), F.projector(F.view(views[k]), Sk), Sk);
      });
      return;
    }
    const view = F.view({ x: e.v.x, y: e.v.y, h: e.v.h, angle: e.v.angle, tilt: e.v.tilt, dir: 1, follow: e.s.follow, project: e.v.project, debugProject: e.v.debugProject });
    const R = F.solve(e.s.pose, S), X = F.projector(view, S, [R.pose.root.x, 0, R.pose.root.z]);
    shadowOf(ctx, R, X, S);
  }

  /* ================================================================================== checks */
  /* F.crowdCheck(people, beats, o): the closest any two people come over the given beat positions, from their solved
     joints on the stage (units): bodies (trunk, head, legs) against bodies, and arms against the other's body. Arms
     against arms are left out (raised hands in a crowd may cross), and so are the two people of a pair move (they touch
     on purpose: FIGURE.checkPair measures them). o: {downbeat, near: 2 (only people whose pelvises are nearer than
     this are compared)}. Returns {worst (the deepest overlap, 0 = none), at, who: [i, j] (a pair's B is i + 0.5),
     what, samples} */
  F.crowdCheck = function (people, beats, o = {}) {
    const res = { worst: 0, at: null, who: null, what: '', samples: 0 };
    const db = o.downbeat || 0;
    for (const bp of beats) {
      const ctxB = { beat: { i: Math.floor(bp), phase: bp - Math.floor(bp) }, T: { beats: [0], beat_period: 0.5, downbeat_phase: db }, t: 0 };
      const bodies = [];
      for (const p of people) {
        const s = F.crowdState(p, ctxB, o);
        if (!s) continue;
        bodies.push(...stageBodies(p, s));
      }
      res.samples++;
      for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
        const A = bodies[i], Bb = bodies[j];
        if (Math.floor(A.who) === Math.floor(Bb.who)) continue;   // one person, or the two of a pair (they touch on purpose)
        if (Math.hypot(A.c[0] - Bb.c[0], A.c[2] - Bb.c[2]) > (o.near || 2)) continue;
        const pen = bodyPen(A, Bb);
        if (pen.d > res.worst) { res.worst = pen.d; res.at = bp; res.who = [A.who, Bb.who]; res.what = pen.what; }
      }
    }
    return res;
  };
  /* a person's parts in the stage frame: capsules {a, b, r, arm} for the trunk, head, legs and arms */
  function stageBodies(p, s) {
    const out = [];
    const add = (who, R, toStage, size, build) => {
      const T = F.THICK, k = size, caps = [];
      const c = (a, b2, r, arm) => caps.push({ a: toStage(a), b: toStage(b2), r: r * k, arm });
      c(R.pelvis, R.neck, 0.085 * build, false); c(R.head, R.head, R.headR, false);
      for (const sd of ['L', 'R']) {
        const Lg = R['leg' + sd], A = R['arm' + sd];
        c(Lg.hip, Lg.knee, T.thigh[1], false); c(Lg.knee, Lg.ankle, T.shin[1], false); c(Lg.heel, Lg.toe, T.shoe * 0.8, false);
        c(A.sh, A.el, T.upper[1], true); c(A.el, A.wrist, T.fore[1], true); c(A.wrist, A.hand, T.hand * 0.8, true);
      }
      out.push({ who, caps, c: toStage(R.pelvis) });
    };
    if (s.pair) {
      const PP = F.pairPoses(s.pair, s.phase, s.opts), cs = Math.cos(s.face), sn = Math.sin(s.face);
      [[PP.a, 'a'], [PP.b, 'b']].forEach(([pose, role], k) => {
        const R = F.solve(pose);
        add(p.i + (k ? 0.5 : 0), R, (q) => { const st = F.pairStage(q, role, PP.gap); return [s.at[0] + cs * st[0] - sn * st[2], s.at[1] + st[1], s.at[2] + sn * st[0] + cs * st[2]]; }, 1, 1);
      });
      return out;
    }
    const R = F.solve(s.pose, p.style), size = s.size || 1, cs = Math.cos(s.face), sn = Math.sin(s.face), O = s.origin;
    add(p.i, R, (q) => [O[0] + (cs * q[0] - sn * q[2]) * size, O[1] + q[1] * size, O[2] + (sn * q[0] + cs * q[2]) * size], size, (p.style && p.style.build) || 1);
    return out;
  }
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
    return V.len(V.sub(V.addk(a0, u, s), V.addk(b0, v, t)));
  }
  function bodyPen(A, Bb) {
    let best = { d: 0, what: '' };
    for (const x of A.caps) for (const y of Bb.caps) {
      if (x.arm && y.arm) continue;   // raised hands may cross
      const d = x.r + y.r - segDist3(x.a, x.b, y.a, y.b);
      if (d > best.d) best = { d, what: (x.arm ? 'arm' : 'body') + '/' + (y.arm ? 'arm' : 'body') };
    }
    return best;
  }
})();
