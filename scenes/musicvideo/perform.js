/* scenes/musicvideo/perform.js [FIGURE performances, Claude, 2026-12-04]: PERFORMANCES. One figure gives a whole
   performance: it walks in, stops on a mark, picks something up, carries it, reacts, turns to face someone, high-fives
   them, sits down. A TRACK strings FIGURE's moves into that performance, locked to the music's beat, with every handoff
   smooth and the feet never sliding. Loaded after figure.js, pair.js and crowd.js; it extends window.FIGURE and changes
   nothing in it. The contract is FIGURE-PERFORM.md in the lab root.

   The stage. A track lives on crowd.js's STAGE frame (x across, z toward the camera, y up; FIGURE units; a heading is
   radians from +x toward +z: 0 = facing right, pi/2 = facing the camera). Its poses are IN that frame: the figure's floor
   frame is the stage, its heading is root.yaw. So a planted foot is a fixed stage point, and one stage camera
   (F.stageCam) draws everyone: tracks become crowd people (track.person) for F.drawCrowd.

   API (pure functions of the beat; a track is compiled once, in a scene's prepare):
     F.track(clips, o)                     compile a performance -> track: track.pose(beat), track.state(beat),
                                           track.person(style) (for F.drawCrowd), track.segs, track.marks, track.end
     F.placePose(pose, at, face)           a move's pose (its own floor frame) put on the stage at [x, z], facing face
     F.pairMarks(name, centre, face, o)    where the two people of a pair move stand on the stage (both walk there)
     F.standFor(move, target, face, o)     where to stand so a move's prop lands on a stage point (a box to pick up)
     F.stageProps(defs)                    props shared by tracks: one picks a box up, another sits on it
     F.drawPlaced(ctx, cam, entry, look)   a prop nobody holds (registry.items(beat, look) -> F.drawCrowd items)
     F.trackMeet(a, b, name, beat0)        the contacts of a pair move played by two tracks (for checks)
     F.stanceAt(pose)                      a stage pose's feet */
(function () {
  'use strict';
  const root = typeof window !== 'undefined' ? window : globalThis;
  const F = root.FIGURE;
  if (!F || !F.solve || !F.layer || !F.stageCam || !F.pairGap) throw new Error('perform.js: load figure.js, pair.js and crowd.js first');
  const U = F.U, V = U.v, B = F.BONES, TAU = U.TAU, PI = Math.PI;
  const clamp = U.clamp, lerp = U.lerp, smooth = U.smooth, seg = U.seg;
  const wrap = (a) => a - TAU * Math.round(a / TAU);
  F.PERFORM_VERSION = '1.1 (2026-12-04; contact transfers)';

  const LEGS = ['legL', 'legR'], ARMS = ['armL', 'armR'], LIMBS = ARMS.concat(LEGS);
  const SIDE = { L: -1, R: 1 }, OTHER = { L: 'R', R: 'L' };
  const DIRS = ['axis', 'right', 'up', 'fwd', 'face', 'neck'];
  const LIM = F.LIMITS;
  const limv = (x, r) => (x < r[0] ? r[0] : x > r[1] ? r[1] : x);
  const dirXZ = (y) => [Math.cos(y), Math.sin(y)];

  /* the tuning (units, beats, radians). A scene may change these before it compiles its tracks */
  const P = F.PERFORM = {
    absorb: 0.025,      // a foot this close to where the next clip wants it stays put: the clip's foot is moved to it
    yawAbsorb: 0.02,    // ... if it is also turned no more than this (or 0.2, if the clip keeps that foot flat and
                        // still: it is turned where it stands). Anything more is a step (lift, land)
    blend: 0.75,        // beats a clip blends in over (clip.blend overrides)
    step: 0.28,         // a walk's step length at one step a beat (walk.js's own): units a beat
    width: 0.065,       // the feet either side of a walk's line (walk.js's Z)
    turnFirst: 0.9,     // walkTo turns on the spot first when the way to the mark is more than this off its heading
    turnStep: PI / 3,   // a stepping turn turns the body at most this much a step
    reach: 0.004,       // while feet step, the pelvis stays this far inside the legs' reach
  };

  /* ================================================================================== poses on the stage */
  /* a complete copy of a pose that shares no arrays with whatever made it */
  function clone(p) {
    const o = F.complete(p);
    for (const k of LIMBS) {
      const L = o[k];
      for (const f of ['ik', 'elbow', 'knee', 'fingers']) if (Array.isArray(L[f])) L[f] = L[f].slice();
    }
    if (o.props) o.props = o.props.map((it) => (it ? Object.assign({}, it) : it));
    if (o.meta) o.meta = Object.assign({}, o.meta);
    return o;
  }
  /* F.placePose(pose, at, face): a pose in its own floor frame (what a move returns) put on the stage: its frame's origin
     at at = [x, z], facing face. Root, root.yaw, floor-frame targets, each foot's own yaw and floor-frame props move with
     it; everything framed on the body (chest, hip, FK) comes along by itself */
  F.placePose = function (pose, at, face) {
    const th = face || 0, o = clone(pose), c = Math.cos(th), s = Math.sin(th), X = at ? at[0] : 0, Z = at ? at[1] : 0;
    const T = (q) => [X + c * q[0] - s * q[2], q[1], Z + s * q[0] + c * q[2]];
    const Rd = (d) => [c * d[0] - s * d[2], d[1], s * d[0] + c * d[2]];
    const r = o.root, x = r.x, z = r.z;
    r.x = X + c * x - s * z; r.z = Z + s * x + c * z; r.yaw = (r.yaw || 0) + th;
    for (const k of LIMBS) {
      const L = o[k];
      if (L.ik && (L.from || (k[0] === 'a' ? 'chest' : 'floor')) === 'floor') L.ik = T(L.ik);
      if (k[0] === 'l' && Number.isFinite(L.yaw)) L.yaw += th;
    }
    if (o.props) o.props = o.props.map((it) => placeProp(it, T, Rd, th));
    return o;
  };
  function placeProp(prop, T, Rd, th) {
    return F.mapProp(prop, (it, peer, fields) => {
      if (!it || (it.frame && it.frame !== 'floor')) return it;
      const o = Object.assign({}, it);
      for (const k of fields) {
        const q = o[k];
        if (Array.isArray(q) && typeof q[0] === 'number') o[k] = T(q);
        else if (Array.isArray(q) && typeof q[0] === 'string' && Array.isArray(q[1])) o[k] = [q[0], Rd(q[1])];
      }
      for (const k of DIRS) if (Array.isArray(o[k])) o[k] = Rd(o[k]);
      if (it.type === 'box') o.yaw = (it.yaw || 0) + th;
      return o;
    });
  }
  /* a stage pose turned by dyaw about its own pelvis (floor targets, feet and props with it) */
  function turnAbout(p, dyaw) {
    if (Math.abs(dyaw) < 1e-9) return p;
    const q = F.complete(p), rx = q.root.x, rz = q.root.z;
    return F.placePose(F.shiftPose(q, -rx, -rz), [rx, rz], dyaw);
  }
  const yawOfLeg = (Lg) => Math.atan2(Lg.fd[2], Lg.fd[0]);
  /* F.stanceAt(pose): where a stage pose's feet are: {L, R: {x, y, z (the ankle), yaw, low (the sole's lowest point),
     down (on the floor)}, cx, cz (between the ankles), yaw (root.yaw), pelvis: [x, y, z]} */
  function stanceOf(pose, R) {
    R = R || F.solve(pose);
    const st = { yaw: F.complete(pose).root.yaw || 0, pelvis: R.pelvis.slice() };
    for (const s of ['L', 'R']) {
      const Lg = R['leg' + s], low = Math.min(Lg.heel[1], Lg.ball[1], Lg.toe[1]), yaw = yawOfLeg(Lg), pitch = Math.asin(clamp(-Lg.fd[1], -1, 1)), d = dirXZ(yaw);
      /* x, z: where its ankle is when the foot lies flat on its contact (under the ball when it stands on the ball, under
         the heel on the heel): a flat landing there keeps the contact where it is. ax, ay, az: the ankle as it is */
      const fx = pitch > 0.01 ? Lg.ball[0] - B.ball * d[0] : pitch < -0.01 ? Lg.heel[0] + B.heel * d[0] : Lg.ankle[0];
      const fz = pitch > 0.01 ? Lg.ball[2] - B.ball * d[1] : pitch < -0.01 ? Lg.heel[2] + B.heel * d[1] : Lg.ankle[2];
      st[s] = { x: fx, z: fz, y: Lg.ankle[1], ax: Lg.ankle[0], ay: Lg.ankle[1], az: Lg.ankle[2], yaw, pitch, low, down: low < 0.006,
        ball: [Lg.ball[0], Lg.ball[2]], heel: [Lg.heel[0], Lg.heel[2]] };
    }
    st.cx = (st.L.x + st.R.x) / 2; st.cz = (st.L.z + st.R.z) / 2;
    return st;
  }
  F.stanceAt = (pose) => stanceOf(pose);
  /* the end of a locomotion: {pose, stance, root: the pelvis [x, y, z], yaw} */
  const endOf = (pose) => { const st = stanceOf(pose); return { pose, stance: st, root: st.pelvis, yaw: st.yaw }; };

  /* ================================================================================== blending */
  function resolvePt(R, q, frame) {
    if (typeof q === 'string') return F.jointPt(R, q).slice();
    if (typeof q[0] === 'string') return V.add(F.jointPt(R, q[0]), q[1] || [0, 0, 0]);
    if (frame === 'hip') return V.add(R.pelvis, V.rotY(q, R.yawH));
    if (frame === 'chest') return V.add(R.neck, V.rotY(q, R.yawC));
    return q.slice();
  }
  /* a prop with every point and direction in the floor (stage) frame, for rig R */
  function floorProp(prop, R) {
    return F.mapProp(prop, (it, peer, fields) => {
      const fr = it.frame || 'floor', o = Object.assign({}, it);
      for (const k of fields) if (o[k]) o[k] = resolvePt(R, o[k], fr);
      for (const k of DIRS) if (Array.isArray(o[k])) o[k] = fr === 'hip' ? V.rotY(o[k], R.yawH) : fr === 'chest' ? V.rotY(o[k], R.yawC) : o[k].slice();
      if (prop.piece) o.frame = 'floor'; else delete o.frame;
      return o;
    });
  }
  function lerpProp(a, b, w) {
    const mappedA = !!a.piece;
    return F.mapProp(w < 0.5 ? a : b, (chosen, peer) => {
      const a = w < 0.5 ? chosen : peer, b = w < 0.5 ? peer : chosen;
      if (!a || !b) return chosen;
      const o = Object.assign({}, w < 0.5 ? a : b);
      for (const k of F.propPoints(a, mappedA).concat(DIRS, ['size'])) if (Array.isArray(a[k]) && Array.isArray(b[k]) && typeof a[k][0] === 'number' && typeof b[k][0] === 'number') o[k] = V.lerp(a[k], b[k], w);
      if (Number.isFinite(a.yaw) || Number.isFinite(b.yaw)) { const ya = a.yaw || 0; o.yaw = ya + wrap((b.yaw || 0) - ya) * w; }
      return o;
    }, w < 0.5 ? b : a);
  }
  /* the props of a blend: unnamed ones switch at w = 0.5 (F.blend's rule); a track's named prop (it.pid) moves smoothly
     from where a holds it to where b does. A named prop only a holds is left out: b is where the track is going, and a
     prop just put down belongs to the stage (F.stageProps draws it) */
  function propsMix(a, b, w, Ra, Rb) {
    const out = [], named = new Map();
    for (const [p, R, side] of [[a, Ra, 0], [b, Rb, 1]]) for (const it of p.props || []) {
      if (!it || !it.pid) continue;
      const e = named.get(it.pid) || [null, null];
      e[side] = floorProp(it, R);
      named.set(it.pid, e);
    }
    for (const it of (w < 0.5 ? a.props : b.props) || []) if (it && !it.pid) out.push(it);
    for (const [, e] of named) if (e[1]) out.push(e[0] ? lerpProp(e[0], e[1], w) : e[1]);
    return out.length ? out : null;
  }
  /* mix(a, b, w): F.blend of two stage poses (FIGURE.md 3.6; it keeps each foot's turn and blends the elbow and knee hints
     since 2026-12-04), plus: the arms blend in joint space (below), an open hand's fingers blend as solved, and the named
     props move as above */
  /* a solved arm as an IK target that rebuilds it exactly, in the chest's yaw frame: the wrist's offset from the
     shoulder, and the elbow's (an elbow hint: F.ik keeps only its part square to the arm, so the elbow lands where it
     was). Blending the elbow's position, not its direction off the arm, keeps clear of the pole flip where the arm
     swings past a fixed direction */
  function armOf(R, k) {
    const A = R[k], up = V.rotY(V.sub(A.el, A.sh), -R.yawC), fo = V.rotY(V.sub(A.wrist, A.el), -R.yawC);
    const ul = V.len(up), fl = V.len(fo), u = V.mul(up, 1 / ul), f = V.mul(fo, 1 / fl), c = clamp(V.dot(u, f), -1, 1);
    const fold = V.sub(f, V.mul(u, c));
    return { u, ul, fl, bend: Math.acos(c), fold: V.len(fold) > 1e-6 ? V.norm(fold) : null };
  }
  /* two arms blended in joint space (the chest's yaw frame): the upper arm turns along an arc (slerp), the elbow's bend
     changes evenly, the way the forearm folds turns from one to the other, kept square to the upper arm. Rebuilt, that is
     always a real arm in reach, and exactly a at w = 0 and b at w = 1. -> {off: the wrist from the shoulder, pole: the
     elbow from the shoulder (an elbow hint that rebuilds it)} */
  function armBlend(a, b, w) {
    const u = V.norm(arc(a.u, b.u, w)), ul = lerp(a.ul, b.ul, w), fl = lerp(a.fl, b.fl, w), bend = lerp(a.bend, b.bend, w);
    let fold = a.fold && b.fold ? arc(a.fold, b.fold, w) : a.fold || b.fold || [1, 0, 0];
    fold = V.sub(fold, V.mul(u, V.dot(fold, u)));
    if (V.len(fold) < 1e-6) fold = V.sub([1, 0, 0], V.mul(u, u[0]));
    fold = V.norm(fold);
    const fdir = V.add(V.mul(u, Math.cos(bend)), V.mul(fold, Math.sin(bend))), el = V.mul(u, ul);
    return { off: V.addk(el, fdir, fl), pole: el };
  }
  /* between two offsets from the shoulder along an arc round it: the direction turns (slerp), the length changes
     (lerp). A hand going from the thigh to above the head swings round the shoulder, as an arm does, instead of
     cutting a straight line past it (where the arm would fold up and the elbow whip round) */
  function arc(a, b, w) {
    const la = V.len(a), lb = V.len(b);
    if (la < 1e-9 || lb < 1e-9) return V.lerp(a, b, w);
    const ua = V.mul(a, 1 / la), ub = V.mul(b, 1 / lb), c = clamp(V.dot(ua, ub), -1, 1), th = Math.acos(c), L = lerp(la, lb, w);
    if (th < 1e-4) return V.mul(V.norm(V.lerp(ua, ub, w)), L);
    let u;
    if (th > PI - 0.05) { const side = V.norm(V.cross(ua, Math.abs(ua[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])); u = V.rot(ua, side, th * w); }
    else { const s = Math.sin(th); u = V.add(V.mul(ua, Math.sin((1 - w) * th) / s), V.mul(ub, Math.sin(w * th) / s)); }
    return V.mul(u, L);
  }
  function mix(a, b, w, Ra, Rb) {
    w = clamp(w);
    Ra = Ra || F.solve(a); Rb = Rb || F.solve(b);
    const o = F.blend(a, b, w), A = F.complete(a), Bq = F.complete(b);   // F.blend keeps each foot's turn and blends hints (2026-12-04)
    /* the knees: where each pose has them, along an arc round the hip, given as the hint (in the solver's knee frame). A
       knee whose hint swings past its own leg (lying to kneeling, a hop) would flip; this never does, and is exact at the
       ends */
    {
      const yawH = (o.root.yaw || 0) + limv(o.hips.yaw || 0, LIM.hipYaw);
      for (const k of LEGS) {
        /* each thigh is taken in its own pose's hip frame, blended, then turned to the blended heading, so a body
           turning into a move (ladder) doesn't swing the knee backward on the way (Codex's fix27 proposal, 2026-12-04) */
        const kn = V.rotY(arc(V.rotY(V.sub(Ra[k].knee, Ra[k].hip), -Ra.yawH), V.rotY(V.sub(Rb[k].knee, Rb[k].hip), -Rb.yawH), w), yawH), hy = yawH + 0.6 * wrap(footYawOf(o, k) - yawH);
        o[k] = Object.assign({}, o[k], { knee: V.rotY(kn, -hy) });
      }
    }
    /* the arms blend as solved: each side's wrist and the way its elbow points (so an IK target that appears on one side
       mid-blend, an FK arm against an IK one, a missing elbow hint, never jump). Exact at w = 0 and w = 1. An open hand's
       fingers blend as solved too (F.blend switches them at 0.5) */
    /* each wrist is blended as an offset from its shoulder (in the chest's yaw frame), so a blend of two arms in reach is
       in reach too, and it rides with the blended chest (a 'chest' target: it follows if the body shifts after) */
    const Ro = F.solve(o);
    for (const k of ARMS) {
      const j = armBlend(armOf(Ra, k), armOf(Rb, k), w);
      const q = { ik: V.add(V.rotY(V.sub(Ro[k].sh, Ro.neck), -Ro.yawC), j.off), from: 'chest', w: 1, elbow: j.pole };
      if (A[k].fingers || Bq[k].fingers) q.fingers = V.lerp(V.rotY(Ra[k].fingers, -Ra.yawC), V.rotY(Rb[k].fingers, -Rb.yawC), w);
      o[k] = Object.assign({}, o[k], q);
    }
    o.props = propsMix(F.complete(a), F.complete(b), w, Ra, Rb);
    const ma = F.complete(a).meta, mb = F.complete(b).meta;
    if (ma || mb) o.meta = Object.assign({}, w < 0.5 ? ma || mb : mb || ma);
    return o;
  }
  F.performMix = mix;
  /* the pelvis, legs and ground of `lo` (and its hips, unless keepHips) under everything else of `up` */
  function withLower(up, lo, keepHips) {
    const p = F.complete(up), L = F.complete(lo);
    p.root = Object.assign({}, L.root); p.ground = L.ground;
    if (!keepHips) p.hips = Object.assign({}, L.hips);
    p.legL = Object.assign({}, L.legL); p.legR = Object.assign({}, L.legR);
    return p;
  }
  /* the legs (and ground) of `lo` under everything else of `up`, the pelvis included */
  function withLegs(up, lo) {
    const p = F.complete(up), L = F.complete(lo);
    p.legL = Object.assign({}, L.legL); p.legR = Object.assign({}, L.legR);
    return p;
  }
  /* a clip carried on past its end (to slow down, FIGURE-PERFORM 3): its own pose at time tr, but a leg whose foot was on
     the floor when it ended stays as it ended (a travelling move's feet would slide on), and one in the air carries on
     with the rest (so it slows down too, instead of stopping dead) */
  function runOn(A, tr) {
    const E = A.endPose(), R = A._endR || (A._endR = F.solve(E)), p = F.complete(A.raw(tr)), L = F.complete(E);
    for (const k of LEGS) {
      const Lg = R[k];
      if (tr <= A.t1 || Math.min(Lg.heel[1], Lg.ball[1], Lg.toe[1]) < 0.006) p[k] = Object.assign({}, L[k]);
    }
    return p;
  }
  /* F.layer(lower, upper) keeps only the upper's props: keep the lower's own too (a seat), minus any the upper brings */
  function layer(lower, upper) {
    const q = F.layer(lower, upper), lo = F.complete(lower), have = new Set(((upper && upper.props) || []).filter((it) => it && it.pid).map((it) => it.pid));
    const own = (lo.props || []).filter((it) => it && !(it.pid && have.has(it.pid)));
    if (own.length) q.props = (q.props || []).concat(own);
    return q;
  }
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
  /* the pelvis height y, lowered only where it must be (smoothly, by act 0..1) so every floor-frame ankle target is
     within reach */
  function keepReach(p, y, act) {
    if (!(act > 0)) return y;
    let cap = Infinity;
    const hy = (p.root.yaw || 0) + limv(p.hips.yaw || 0, LIM.hipYaw), r = F.LEG - P.reach;
    for (const [k, side] of [['legL', -1], ['legR', 1]]) {
      const Lg = p[k];
      if (!Lg.ik || (Lg.from || 'floor') !== 'floor') continue;
      const hip = V.rotY([0, 0, side * B.hipW], hy), dx = Lg.ik[0] - (p.root.x + hip[0]), dz = Lg.ik[2] - (p.root.z + hip[2]);
      cap = Math.min(cap, Lg.ik[1] + Math.sqrt(Math.max(1e-4, r * r - dx * dx - dz * dz)));
    }
    if (!Number.isFinite(cap)) return y;
    return y + act * (smin(y, cap, 0.012) - y);
  }
  /* cubic Hermite through keys [{t, v: [...]}] (sorted by t): zero slope at both ends, Catmull-Rom slopes between */
  function hermite(keys, t) {
    const n = keys.length;
    if (t <= keys[0].t) return keys[0].v.slice();
    if (t >= keys[n - 1].t) return keys[n - 1].v.slice();
    let i = 0;
    while (i < n - 2 && t >= keys[i + 1].t) i++;
    const a = keys[i], b = keys[i + 1], dt = b.t - a.t, s = (t - a.t) / dt;
    const slope = (j) => (j <= 0 || j >= n - 1 ? null : keys[j + 1].v.map((v, d) => (v - keys[j - 1].v[d]) / (keys[j + 1].t - keys[j - 1].t)));
    const ma = slope(i), mb = slope(i + 1), s2 = s * s, s3 = s2 * s;
    const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
    return a.v.map((v, d) => h00 * v + h10 * dt * (ma ? ma[d] : 0) + h01 * b.v[d] + h11 * dt * (mb ? mb[d] : 0));
  }

  /* ================================================================================== feet: contacts and swings */
  /* A foot's plan is a list of contacts, sorted: {x, z (its ankle's spot when flat), yaw, land (the beat it touches down;
     -Infinity for the first), lift (the beat it leaves; Infinity for the last), hs (the pitch it lands with: < 0 a heel
     strike, 0 flat), rock (beats the heel rocks down after a heel strike), to (the pitch it lifts off with: > 0 rolled
     onto the ball, 0 flat), roll (beats of that ball roll), liftH (how high its next swing goes), flatSwing (toes-down
     pitch in mid-air)}. On the floor the contact point never moves: the heel while the foot rocks down onto it, the
     ball while it rolls up (F.footAt), the whole sole between. In the air every curve starts and ends still */
  const VERT = 0.12;
  const heelPivot = (c, p) => { const d = dirXZ(c.yaw); return F.footAt(c.x - B.heel * d[0], c.z - B.heel * d[1], p, 'heel', c.yaw); };
  const ballPivot = (c, p) => { const d = dirXZ(c.yaw); return F.footAt(c.x + B.ball * d[0], c.z + B.ball * d[1], p, 'ball', c.yaw); };
  function footEval(cs, t) {
    let i = 0;
    while (i + 1 < cs.length && cs[i + 1].land <= t) i++;
    const c = cs[i], n = cs[i + 1];
    if (!n || t <= c.lift) {
      if (c.init) return { ik: c.init.ankle.slice(), pitch: c.init.pitch, yaw: c.yaw, air: 0 };   // as it stood (not flat)
      if (c.hs > 0 && t < c.land + c.rock) { const p = lerp(c.hs, c.rest || 0, smooth((t - c.land) / c.rock)); return { ik: ballPivot(c, p), pitch: p, yaw: c.yaw, air: 0 }; }
      if (c.hs < 0 && t < c.land + c.rock) { const p = c.hs * (1 - smooth((t - c.land) / c.rock)); return { ik: heelPivot(c, p), pitch: p, yaw: c.yaw, air: 0 }; }
      if (n && c.to > 0 && t > c.lift - c.roll) { const p = lerp(c.rest || 0, c.to, U.ease.sine((t - (c.lift - c.roll)) / c.roll)); return { ik: ballPivot(c, p), pitch: p, yaw: c.yaw, air: 0 }; }
      return { ik: c.rest ? ballPivot(c, c.rest) : [c.x, B.ankle, c.z], pitch: c.rest || 0, yaw: c.yaw, air: 0 };
    }
    /* the foot rises straight up for the first VERT of the swing and comes straight down for the last, so nothing
       touching the floor is dragged or turned at lift-off or touch-down */
    const k = (t - c.lift) / (n.land - c.lift), kh = seg(k, VERT, 1 - VERT), e = U.ease.inOut(kh), sh = smooth(kh), sn = Math.sin(PI * k);
    const a0 = c.init ? c.init.ankle : c.to > 0 ? ballPivot(c, c.to) : [c.x, B.ankle, c.z], p0 = c.init ? c.init.pitch : c.to;
    const a1 = n.hs < 0 ? heelPivot(n, n.hs) : n.hs > 0 ? ballPivot(n, n.hs) : [n.x, B.ankle, n.z];
    const bump = Math.pow(Math.max(0, sn), c.swingPower || 1.5), sm = Math.sin(PI * kh);
    return {
      ik: [lerp(a0[0], a1[0], e), lerp(a0[1], a1[1], U.ease.inOut(k)) + c.liftH * bump, lerp(a0[2], a1[2], e)],
      pitch: lerp(p0, n.hs, smooth(seg(k, VERT / 2, 1 - VERT / 2))) + (c.flatSwing || 0) * sm * sm,
      yaw: c.yaw + wrap(n.yaw - c.yaw) * sh, air: bump,
    };
  }
  const legOf = (f) => ({ swing: 0, spread: 0.03, bend: 0.05, foot: f.pitch, toe: 0, yaw: f.yaw, ik: f.ik, w: 1, from: 'floor', knee: null });
  const contact = (spot, land) => ({ x: spot.x, z: spot.z, yaw: spot.yaw, land, lift: Infinity, hs: 0, rock: 0, to: 0, roll: 0, liftH: 0.03, flatSwing: 0 });
  /* a stance's foot as the first contact of a plan: flat where it stands, or (init) exactly as it is when the move before
     left it pitched or off the floor: it is held so until it lifts, and its swing starts from there */
  const startContact = (f) => {
    const c = contact(f, -Infinity);
    if (Math.abs(f.pitch || 0) > 0.01 || Math.abs(f.y - B.ankle) > 0.003) { c.init = { ankle: [f.ax, f.ay, f.az], pitch: f.pitch || 0 }; c.liftH = 0.02; }
    return c;
  };

  /* ================================================================================== walking to a mark */
  /* the step pattern for m heel strikes, in steps: a short first step, a shorter last one (the walk to a stop) */
  const PATTERN = (m) => (m === 1 ? [1] : m === 2 ? [0.62, 0.62] : m === 3 ? [0.55, 0.85, 0.62] : [0.55, 0.85].concat(new Array(m - 4).fill(1), [0.85, 0.62]));
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  /* a walk from one stance to another (both {pose, stance, root, yaw}), its first heel strike one beat after t0 and one
     a beat after that (cadence c beats a step): a curve leaving along the start's heading and arriving along the end's;
     steps that grow from a short first one and shrink to a stop; the last heel strike lands exactly on its spot of the
     end stance, then the other foot closes beside it, flat. The pelvis moves through walk.js's place at each heel strike
     (40% of the way from the back foot to the front) on a curve that starts and stops still */
  function walkPlan(start, end, t0, o) {
    const c = o.cadence || 1, S = o.speed || P.step, Zw = o.width || P.width;
    const s0 = start.stance, s1 = end.stance, th0 = start.yaw, th1 = end.yaw;
    const C0 = [s0.cx, s0.cz], C1 = [s1.cx, s1.cz], D = Math.hypot(C1[0] - C0[0], C1[1] - C0[1]);
    const hh = D / 3, d0 = dirXZ(th0), d1 = dirXZ(th1);
    const Q = [C0, [C0[0] + d0[0] * hh, C0[1] + d0[1] * hh], [C1[0] - d1[0] * hh, C1[1] - d1[1] * hh], C1];
    const N = 96, pts = [], len = [0];
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, cc = 3 * (1 - u) * u * u, d = u ** 3;
      const x = a * Q[0][0] + b * Q[1][0] + cc * Q[2][0] + d * Q[3][0], z = a * Q[0][1] + b * Q[1][1] + cc * Q[2][1] + d * Q[3][1];
      const ta = 3 * (1 - u) ** 2, tb = 6 * (1 - u) * u, tc = 3 * u * u;
      const tx = ta * (Q[1][0] - Q[0][0]) + tb * (Q[2][0] - Q[1][0]) + tc * (Q[3][0] - Q[2][0]);
      const tz = ta * (Q[1][1] - Q[0][1]) + tb * (Q[2][1] - Q[1][1]) + tc * (Q[3][1] - Q[2][1]);
      pts.push({ x, z, yaw: Math.hypot(tx, tz) > 1e-9 ? Math.atan2(tz, tx) : th0 });
      if (i) len.push(len[i - 1] + Math.hypot(x - pts[i - 1].x, z - pts[i - 1].z));
    }
    pts[0].yaw = th0;
    for (let i = 1; i <= N; i++) pts[i].yaw = pts[i - 1].yaw + wrap(pts[i].yaw - pts[i - 1].yaw);
    const L = len[N];
    const at = (s) => {
      s = clamp(s, 0, L);
      let lo = 0, hi = N;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (len[mid] <= s) lo = mid; else hi = mid; }
      const f = len[hi] > len[lo] ? (s - len[lo]) / (len[hi] - len[lo]) : 0, a = pts[lo], b = pts[hi];
      return { x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f), yaw: lerp(a.yaw, b.yaw, f) };
    };
    /* the steps: the pattern whose scale is nearest 1 */
    let best = null;
    for (let m = 1; m <= 60; m++) {
      const r = L / (S * sum(PATTERN(m))), sc = Math.abs(Math.log(r));
      if (!best || sc < best.sc) best = { m, r, sc };
      if (r < 0.75) break;
    }
    if (o.count) best = { m: o.count, r: L / (S * sum(PATTERN(o.count))) };
    const m = best.m, ell = PATTERN(m).map((v) => v * best.r * S), prog = [0];
    for (const e of ell) prog.push(prog[prog.length - 1] + e);
    /* which foot first: the one the path turns toward; else the one further back; else o.lead (the right) */
    const feet = { L: [startContact(s0.L)], R: [startContact(s0.R)] };
    /* which foot first: one left pitched or off the floor (it can't bear the weight); else the one the path turns toward;
       else the one further back; else o.lead (the right) */
    const turn0 = wrap(at(Math.min(L, 0.3)).yaw - th0);
    const ahead = (s0.R.x - s0.L.x) * d0[0] + (s0.R.z - s0.L.z) * d0[1], iL = !!feet.L[0].init, iR = !!feet.R[0].init;
    const lead = iL !== iR ? (iL ? 'L' : 'R') : Math.abs(turn0) > 0.06 ? (turn0 > 0 ? 'R' : 'L') : Math.abs(ahead) > 0.02 ? (ahead > 0 ? 'L' : 'R') : (o.lead || 'R');
    const Tk = (k) => t0 + k * c, footK = (k) => (k % 2 ? lead : OTHER[lead]);
    const dist = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);
    const strides = [];
    for (let k = 1; k <= m; k++) {
      const f = footK(k), cs = feet[f], prev = cs[cs.length - 1];
      let spot;
      if (k === m) spot = { x: s1[f].x, z: s1[f].z, yaw: s1[f].yaw };
      else { const q = at(prog[k]), sd = SIDE[f] * Zw; spot = { x: q.x - Math.sin(q.yaw) * sd, z: q.z + Math.cos(q.yaw) * sd, yaw: q.yaw }; }
      const stride = dist(prev, spot), r = stride / (2 * S);
      strides.push(stride);
      prev.lift = (k === 1 ? t0 : Tk(k - 1)) + 0.24 * c;          // 0.24 beats after the other foot's strike (walk.js)
      prev.roll = k === 1 ? 0.24 * c : 0.4 * c;                   // rolled onto its ball first
      prev.to = 0.55 * (k === 1 ? clamp(r * 1.3, 0.25, 0.8) : clamp(r, 0.2, 1.15));
      prev.liftH = clamp(0.02 + 0.1 * stride, 0.025, 0.055);
      const ct = contact(spot, Tk(k));
      ct.hs = -0.22 * clamp(r, 0.25, 1.15) * (k === m ? 0.85 : 1); ct.rock = 0.16 * c;
      cs.push(ct);
    }
    /* the closing step: the other foot comes alongside, landing flat, 0.85 beats after the last heel strike */
    const closer = OTHER[footK(m)];
    {
      const cs = feet[closer], prev = cs[cs.length - 1], spot = s1[closer], stride = dist(prev, spot);
      if (stride > 0.002 || Math.abs(wrap(prev.yaw - spot.yaw)) > 0.01 || prev.init) {
        prev.lift = Tk(m) + 0.24 * c; prev.roll = 0.4 * c; prev.to = 0.55 * clamp(stride / (2 * S) * 1.2, 0.12, 0.7);
        prev.liftH = clamp(0.015 + 0.08 * stride, 0.015, 0.04); prev.flatSwing = 0.06;
        cs.push(contact(spot, Tk(m) + 0.85 * c));
      }
    }
    const t1 = Tk(m) + c;
    const pelKey = (k) => at(0.4 * prog[k] + 0.6 * prog[k - 1]);
    const keysP = [{ t: t0, v: [start.root[0], start.root[2]] }], keysY = [{ t: t0, v: [th0] }];
    for (let k = 1; k <= m; k++) { const q = pelKey(k); keysP.push({ t: Tk(k), v: [q.x, q.z] }); keysY.push({ t: Tk(k), v: [q.yaw] }); }
    keysP.push({ t: t1, v: [end.root[0], end.root[2]] });
    const yEnd = pts[N].yaw + wrap(th1 - pts[N].yaw);
    keysY.push({ t: t1, v: [yEnd] });
    /* walk.js's phase u: 0 at a right heel strike, 0.5 at a left one, running on between */
    const u0 = (f) => (f === 'R' ? 0 : 0.5);
    const gait = (t) => {
      const k = clamp(Math.floor((t - t0) / c), 0, m);
      return k === 0 ? u0(footK(1)) - 0.5 * (Tk(1) - t) / c : u0(footK(k)) + 0.5 * (t - Tk(k)) / c;
    };
    const amp = clamp(L / Math.max(1, m) / S, 0.35, 1.1);
    return { kind: 'walk', t0, t1, c, m, L, S, feet, keysP, keysY, Tk, footK, lead, closer, gait, amp, start, end, yEnd, strides, prog, at };
  }
  /* the walk's own pose at t: feet from their contacts, the pelvis on its curve (walk.js's bob and sway), walk.js's
     upper body at the gait's phase, faded in from the stand and out to it */
  function walkCore(W, t, seed) {
    const { t0, t1, c, m } = W;
    t = clamp(t, t0, t1);
    const p = F.base();
    p.ground = 'fixed';
    for (const s of ['L', 'R']) p['leg' + s] = legOf(footEval(W.feet[s], t));
    const yaw = hermite(W.keysY, t)[0], xz = hermite(W.keysP, t), T1 = W.Tk(1), Tm = W.Tk(m);
    /* sway over the supporting foot (walk.js's 0.012): the other foot during the first step, then each that strikes */
    let side, k0;
    if (t < T1) { side = SIDE[OTHER[W.footK(1)]]; k0 = t0; } else { const k = Math.min(m, Math.floor((t - t0) / c)); side = SIDE[W.footK(k)]; k0 = W.Tk(k); }
    const ramp = t < T1 ? smooth(seg(t, t0, T1)) : t > Tm ? 1 - smooth(seg(t, Tm, t1)) : 1;
    const sw = 0.012 * side * Math.sin(PI * (t - k0) / c) * ramp;
    p.root.x = xz[0] - Math.sin(yaw) * sw; p.root.z = xz[1] + Math.cos(yaw) * sw; p.root.yaw = yaw;
    const env = smooth(seg(t, t0, T1)) * (1 - smooth(seg(t, Tm, t1)));
    const yRest = lerp(W.start.root[1], W.end.root[1], smooth(seg(t, t0, t1)));
    const y = lerp(yRest, 0.495 - 0.013 * W.amp * Math.cos(TAU * (t - T1) / c), env);
    p.root.y = keepReach(p, y, smooth(seg(t, t0, t0 + 0.3 * c)) * (1 - smooth(seg(t, t1 - 0.3 * c, t1))));
    /* walk.js's upper body: hips forward with the leading leg, shoulders against them, arms swinging opposite */
    const u = W.gait(t), cu = Math.cos(TAU * u), su = Math.sin(TAU * u), e = env * W.amp;
    p.hips.yaw = -0.09 * cu * e; p.hips.roll = -0.035 * su * e;
    p.spine.twist = 0.16 * cu * e; p.spine.lean = 0.02 + e * (0.03 + 0.012 * Math.cos(2 * TAU * u));
    p.breath = 0.35 + 0.08 * Math.sin(TAU * u + (seed || 0) * 0.9);
    p.head.nod = 0.03 - 0.01 * Math.cos(2 * TAU * u) * e; p.head.turn = -0.07 * cu * e;
    const A = 0.38 * e;
    p.armR.swing = 0.04 - A * cu; p.armL.swing = 0.04 + A * cu;
    p.armR.bend = 0.24 + 0.15 * (1 - cu) * e; p.armL.bend = 0.24 + 0.15 * (1 + cu) * e;
    p.armR.spread = p.armL.spread = 0.1 + 0.01 * e;
    return p;
  }

  /* ================================================================================== turning on the spot */
  /* a stepping turn (FIGURE.md 6.1) from one stance to another round about the same spot: the body turns at most
     F.PERFORM.turnStep a step; the feet alternate, the one on the turning side first; each lands flat ON a beat (one a
     beat from t0 + c) at its stance spot for that step's heading, and the last two land exactly on the end stance. The
     pelvis rides over the standing foot while the other flies; root.yaw follows the feet */
  function turnPlan(start, end, t0, o) {
    const c = o.cadence || 1, s0 = start.stance, s1 = end.stance;
    let dY = wrap(end.yaw - start.yaw);
    if (o.dir > 0 && dY < -1e-6) dY += TAU; else if (o.dir < 0 && dY > 1e-6) dY -= TAU;
    const n = Math.max(1, Math.ceil(Math.abs(dY) / P.turnStep - 1e-6));
    const mv = (f) => Math.hypot(s1[f].x - s0[f].x, s1[f].z - s0[f].z) + 0.1 * Math.abs(wrap(s1[f].yaw - s0[f].yaw));
    const feet = { L: [startContact(s0.L)], R: [startContact(s0.R)] };
    const needs = { L: !!feet.L[0].init, R: !!feet.R[0].init };   // a foot left pitched or off the floor steps first, to settle
    const lead = needs.L !== needs.R ? (needs.L ? 'L' : 'R') : dY > 0.02 ? 'R' : dY < -0.02 ? 'L' : mv('R') >= mv('L') ? 'R' : 'L';
    const C0 = [s0.cx, s0.cz], C1 = [s1.cx, s1.cz];
    const W0 = Math.hypot(s0.R.x - s0.L.x, s0.R.z - s0.L.z) / 2, W1 = Math.hypot(s1.R.x - s1.L.x, s1.R.z - s1.L.z) / 2;
    const toe0 = (wrap(s0.R.yaw - start.yaw) - wrap(s0.L.yaw - start.yaw)) / 2, toe1 = (wrap(s1.R.yaw - end.yaw) - wrap(s1.L.yaw - end.yaw)) / 2;
    const pos = { L: { x: s0.L.x, z: s0.L.z, yaw: s0.L.yaw }, R: { x: s0.R.x, z: s0.R.z, yaw: s0.R.yaw } };
    const steps = [];
    const same = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) < 1e-4 && Math.abs(wrap(a.yaw - b.yaw)) < 1e-4;
    for (let k = 1; k <= n; k++) {
      const f = k % 2 ? lead : OTHER[lead], q = k / n;
      let to;
      if (k === n) to = { x: s1[f].x, z: s1[f].z, yaw: s1[f].yaw };
      else {
        const y = start.yaw + dY * q, w = lerp(W0, W1, q), r = V.rotY([0, 0, SIDE[f] * w], y);
        to = { x: lerp(C0[0], C1[0], q) + r[0], z: lerp(C0[1], C1[1], q) + r[2], yaw: y + SIDE[f] * lerp(toe0, toe1, q) };
      }
      if (!same(pos[f], to) || needs[f]) { steps.push({ foot: f, from: pos[f], to }); needs[f] = false; }
      pos[f] = to;
    }
    for (const f of ['L', 'R']) {
      const last = steps.length ? steps[steps.length - 1].foot : null, g = last ? OTHER[last] : f;
      if (!same(pos[g], s1[g]) || needs[g]) { steps.push({ foot: g, from: pos[g], to: { x: s1[g].x, z: s1[g].z, yaw: s1[g].yaw } }); pos[g] = s1[g]; needs[g] = false; }
    }
    let wsum = 0;
    steps.forEach((st, j) => {
      const land = t0 + (j + 1) * c, lift = land - 0.62 * c, cs = feet[st.foot], prev = cs[cs.length - 1];
      const d = Math.hypot(st.to.x - st.from.x, st.to.z - st.from.z);
      prev.lift = lift; prev.liftH = clamp(0.03 + 0.12 * d, 0.03, 0.05); prev.flatSwing = 0.08;
      cs.push(contact(st.to, land));
      st.lift = lift; st.land = land; st.wt = Math.abs(wrap(st.to.yaw - st.from.yaw)) + 3 * d + 0.01; wsum += st.wt;
    });
    const prog = (t) => { if (!steps.length) return 1; let s = 0; for (const st of steps) s += st.wt * smooth(seg(t, st.lift, st.land)); return s / wsum; };
    return { kind: 'turn', t0, t1: t0 + Math.max(1, steps.length) * c, c, dY, steps, feet, prog, yaw0: start.yaw, yaw1: start.yaw + dY,
      off0: [start.root[0] - s0.cx, start.root[2] - s0.cz], off1: [end.root[0] - s1.cx, end.root[2] - s1.cz], y0: start.root[1], y1: end.root[1], start, end };
  }
  function turnCore(Tn, t) {
    t = clamp(t, Tn.t0, Tn.t1);
    const p = F.base();
    p.ground = 'fixed';
    const f = {};
    for (const s of ['L', 'R']) { f[s] = footEval(Tn.feet[s], t); p['leg' + s] = legOf(f[s]); }
    const pr = Tn.prog(t), wL = 1 - 0.75 * f.L.air, wR = 1 - 0.75 * f.R.air;
    p.root.x = (wL * f.L.ik[0] + wR * f.R.ik[0]) / (wL + wR) + lerp(Tn.off0[0], Tn.off1[0], pr);
    p.root.z = (wL * f.L.ik[2] + wR * f.R.ik[2]) / (wL + wR) + lerp(Tn.off0[1], Tn.off1[1], pr);
    p.root.yaw = Tn.yaw0 + Tn.dY * pr;
    /* the pelvis dips a little while a foot is up, and stays within reach all through (a split stance between two steps
       needs it lower too), easing in and out at the ends where the stances are the clips' own */
    const air = f.L.air + f.R.air, c = Tn.c;
    p.root.y = keepReach(p, lerp(Tn.y0, Tn.y1, pr) - 0.012 * air, smooth(seg(t, Tn.t0, Tn.t0 + 0.3 * c)) * (1 - smooth(seg(t, Tn.t1 - 0.3 * c, Tn.t1))));
    return p;
  }

  /* ================================================================================== props held by tracks */
  /* F.stageProps(defs): props shared by the tracks of a scene. defs: {name: {type ('box'), at: [x, y, z] (where it
     starts, on the stage), size, col, top, ... (its look: every clip draws it so), carry: {move, opts, index} (how it is
     held while the holder does something else: default carrybox's box, index 0)}}. A track names a prop in a clip:
       take: name   the clip's move picks it up: its prop (clip.prop, index 0) IS this prop, then the track holds it
       put: name    the clip's move puts it down: then it belongs to the stage where the move left it
       with: name   the clip's move uses it and leaves it where it was (sitting on it, carrying it in carrybox)
     While held, any clip that doesn't name it plays with the carry move's upper body over it (F.layer), so the prop
     stays in the hands. reg.at(name, beat) -> {item, owner, anchor}; reg.items(beat, look) -> F.drawCrowd items for the
     props nobody holds; reg.shadows(ctx, cam, beat, look) draws their contact shadows (held ones too) */
  F.stageProps = function (defs) {
    const reg = { defs: {}, claims: [] };
    for (const k of Object.keys(defs || {})) reg.defs[k] = Object.assign({ type: 'box', carry: { move: 'carrybox', index: 0 } }, defs[k]);
    reg.look = (name) => { const d = reg.defs[name], o = Object.assign({}, d); delete o.at; delete o.carry; return o; };
    const startItem = (name) => { const d = reg.defs[name]; return Object.assign(reg.look(name), { pid: name, at: d.at.slice(), yaw: d.yaw || 0 }); };
    const claimsOf = (name) => reg.claims.filter((c) => c.name === name).sort((a, b) => a.t0 - b.t0);
    const fromPose = (pose, name) => {
      const it = (F.complete(pose).props || []).find((q) => q && q.pid === name);
      if (!it) return null;
      const item = floorProp(it, F.solve(pose));
      // Keep the stage registry's public coordinate/size reads compatible with old scenes.
      // The piece envelope remains intact for painting and later source transforms.
      return item.piece ? Object.assign({}, item, F.propItems(item)[0]) : item;
    };
    reg.at = function (name, t) {
      if (!reg.defs[name]) throw new Error('stageProps: no prop "' + name + '"');
      const cl = claimsOf(name);
      for (const c of cl) if (t >= c.t0 && t < c.t1) return { name, item: fromPose(c.track.pose(t), name) || c.left(), owner: c.track, anchor: null };
      let last = null;
      for (const c of cl) if (c.t1 <= t) last = c;
      if (last) return { name, item: last.left(), owner: null, anchor: last.anchorEnd() };
      const next = cl.find((c) => c.t0 > t), d = reg.defs[name];
      return { name, item: startItem(name), owner: null, anchor: next ? next.anchorStart() : [d.at[0], d.at[2]] };
    };
    /* the claim a track makes while it holds a prop: from the clip that takes it to the end of the one that puts it down */
    reg.claim = function (name, track, t0, segStart, segEnd) {
      const c = { name, track, t0, t1: Infinity, segStart, segEnd: null };
      c.close = (t1, segE) => { c.t1 = t1; c.segEnd = segE; };
      let leftMemo = null, aE = null, aS = null;
      c.left = () => leftMemo || (leftMemo = (c.segEnd ? fromPose(c.segEnd.raw(c.t1), name) : null) || startItem(name));
      const rootAt = (pose) => { const q = F.complete(pose).root; return [q.x * track.size, q.z * track.size]; };
      c.anchorEnd = () => aE || (aE = rootAt(c.segEnd ? c.segEnd.raw(c.t1) : track.pose(c.t1)));
      c.anchorStart = () => aS || (aS = rootAt(c.segStart ? c.segStart.raw(c.t0) : track.pose(c.t0)));
      reg.claims.push(c);
      return c;
    };
    reg.placed = (t) => Object.keys(reg.defs).map((n) => reg.at(n, t)).filter((e) => !e.owner);
    reg.items = (t, look) => reg.placed(t).map((e) => ({ at: F.propItems(e.item)[0].at.slice(), draw: (ctx, cam) => F.drawPlaced(ctx, cam, e, look) }));
    reg.shadows = function (ctx, cam, t, look) {
      const S = F.style(Object.assign({}, look || {}));
      for (const n of Object.keys(reg.defs)) {
        for (const it of F.propItems(reg.at(n, t).item)) {
          if (!it || !Array.isArray(it.at)) continue;
          const sz = it.size || [0.2, 0.2, 0.2], bottom = it.at[1] - sz[1] / 2, a = S.shadow * 0.9 * clamp(1 - bottom / 0.3);
          if (a <= 0.01) continue;
          const c = cam([it.at[0], 0, it.at[2]]), ex = cam([it.at[0] + sz[0] * 0.75, 0, it.at[2]]), ez = cam([it.at[0], 0, it.at[2] + sz[2] * 0.75]);
          const rx = Math.max(2, Math.hypot(ex[0] - c[0], ex[1] - c[1])), ry = Math.max(1.5, Math.abs(ez[1] - c[1]));
          ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx);
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
          g.addColorStop(0, U.rgba(S.shadowCol, a)); g.addColorStop(0.6, U.rgba(S.shadowCol, a * 0.5)); g.addColorStop(1, U.rgba(S.shadowCol, 0));
          ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
        }
      }
    };
    return reg;
  };
  /* F.drawPlaced(ctx, cam, entry, look): a prop nobody holds (an entry of reg.placed), drawn the way the figure that last
     held it (or will next) drew it: through that figure's projection, anchored at its root. So a box never jumps by a
     pixel when it is picked up or put down, whatever the camera's perspective. look: the scene's figure look (rim,
     shade, light) so it is lit like the figures */
  F.drawPlaced = function (ctx, cam, e, look) {
    const it = e.item, def = it && F.PROPS[it.type];
    if (!def && !(it && it.piece)) return;
    const S = F.style(Object.assign({}, look || {}, { size: 1 }));
    const v = cam.place(e.anchor[0], 0, e.anchor[1], 0);
    const Vw = F.view({ x: v.x, y: v.y, h: v.h, angle: v.angle, tilt: v.tilt, dir: 1, follow: true });
    const X = F.projector(Vw, S, [e.anchor[0], 0, e.anchor[1]]);
    const rimW = Math.max(1.2, X.px * 0.0095 * S.rimW), ro = [S.light[0] * rimW, S.light[1] * rimW];
    const PX = { p: (q) => X(q), px: X.px, S, ro };
    if (it.piece) {
      const R=F.solve(F.stand()), source=F.propItems(it)[0];
      if (S.rimA > 0.01 && it.rim !== false && source.rim !== false && ['plate','block','ball','box'].includes(source.type)) {
        ctx.save(); ctx.globalAlpha *= S.rimA; ctx.fillStyle=S.rim; ctx.beginPath(); F.libraryProp(ctx,it,R,X,X.px,S,ro,'rim'); ctx.fill(); ctx.restore();
      }
      ctx.beginPath(); F.libraryProp(ctx,it,R,X,X.px,S,ro,'fill'); return;
    }
    PX.p.dir = X.dir; PX.p.view = X.view;
    if (S.rimA > 0.01 && it.rim !== false && ['plate', 'block', 'ball', 'box'].includes(it.type)) {
      ctx.save(); ctx.globalAlpha *= S.rimA; ctx.fillStyle = S.rim; ctx.beginPath(); def.draw(ctx, it, PX, 'rim'); ctx.fill(); ctx.restore();
    }
    ctx.beginPath(); def.draw(ctx, it, PX, 'fill');
  };
  /* the look of a track prop on a move's prop: the def's type, size and colours, the pid; the move's position and depth.
     A different height keeps the move's bottom face where it was (a box still sits on the palms that hold it) */
  function lookOf(T, name, prop) {
    const result = F.mapProp(prop, it => {
      const look = T.props.look(name), o = Object.assign({}, it, look, { pid: name });
      if (look.size && it.size && o.at !== undefined) {
        const dy = (look.size[1] - it.size[1]) / 2;
        if (typeof o.at === 'string') o.at = [o.at, [0, dy, 0]];
        else if (typeof o.at[0] === 'string') o.at = [o.at[0], V.add(o.at[1] || [0, 0, 0], [0, dy, 0])];
        else o.at = [o.at[0], o.at[1] + dy, o.at[2]];
      }
      if (it.depth !== undefined && look.depth === undefined) o.depth = it.depth;
      return o;
    });
    return prop.piece ? {...result, pid:name} : result;
  }
  function asTrackProp(T, p, name, index) {
    if (!T.props || !T.props.defs[name]) throw new Error('F.track(' + T.name + '): no prop "' + name + '" (pass o.props = F.stageProps({...}))');
    const list = (p.props || []).slice(), k = index || 0, it = list[k];
    if (!it) throw new Error('F.track(' + T.name + '): the move has no prop ' + k + ' to be "' + name + '"');
    list[k] = lookOf(T, name, it);
    p.props = list;
    return p;
  }
  /* a held prop the clip doesn't use: the carry move's upper body (and the prop in its hands) over the clip's pose.
     Its phase runs on the bar, so it never jumps between clips */
  function carryLayer(T, p, carry, t) {
    const M = F.moves[carry.move];
    if (!M) throw new Error('F.track(' + T.name + '): no carry move "' + carry.move + '"');
    let up = F.pose(carry.move, (t - T.db) / M.beats, Object.assign({ seed: T.seed }, carry.opts || null));
    up = F.placePose(up, [p.root.x, p.root.z], p.root.yaw || 0);
    up = asTrackProp(T, up, carry.name, carry.index || 0);
    return layer(p, up);
  }
  function upperLayer(T, p, upper, t) {
    const M = F.moves[upper.move];
    if (!M) throw new Error('F.track(' + T.name + '): no upper move "' + upper.move + '"');
    let up = F.pose(upper.move, (t - T.db) / (upper.beats || M.beats) + (upper.offset || 0), Object.assign({ seed: T.seed }, upper.opts || null));
    if (upper.mirror) up = F.mirror(up);
    return layer(p, F.placePose(up, [p.root.x, p.root.z], p.root.yaw || 0));
  }
  const carryOf = (T, held) => {
    for (const name of held) { const d = T.props && T.props.defs[name]; if (d) return Object.assign({ name }, d.carry || { move: 'carrybox', index: 0 }); }
    return null;
  };
  /* everything a clip's pose gets on top of its move: the stance shift that keeps a foot where it already stood, the
     track's prop in place of the move's, a held prop's carry layer, an `upper` layer */
  function finishPose(T, S, p, t) {
    if (S.offsets) for (const s of ['L', 'R']) {
      const off = S.offsets[s], k = 'leg' + s, Lg = p[k];
      if (!off || !Lg.ik || (Lg.from || 'floor') !== 'floor') continue;
      const q = { ik: [Lg.ik[0] + off[0], Lg.ik[1], Lg.ik[2] + off[1]] };
      if (off[2]) { q.yaw = footYawOf(p, k) + off[2]; q.toe = 0; }   // turned where it stands (a flat, still foot)
      p[k] = Object.assign({}, Lg, q);
    }
    if (S.use) p = asTrackProp(T, p, S.use.name, S.use.index);
    if (S.seat) p.props = (p.props || []).filter((it) => it && it.pid).concat((F.complete(S.seat).props || []).filter((it) => it && !it.pid));
    if (S.carry) p = carryLayer(T, p, S.carry, t);
    else if (S.clip && S.clip.upper) p = upperLayer(T, p, S.clip.upper, t);
    return p;
  }

  /* ================================================================================== postures and bridges */
  /* F.postureOf(pose): what the body is doing, for the bridges: 'stand' (on its feet), 'air' (both feet off the floor,
     upright), 'kneel' (a knee near the floor), 'crouch' (low on its feet), 'seat' (on a seat: a box under the pelvis),
     'floorsit' (sitting on the floor), 'supine' (lying on the back), 'prone' (face down, or on hands and knees) */
  function postureOf(pose) {
    const Pq = F.complete(pose), R = F.solve(Pq), up = V.sub(R.neck, R.pelvis), tilt = Math.acos(clamp(up[1] / (V.len(up) || 1), -1, 1));
    if (tilt > 1.0) return R.chestFwd[1] < 0 ? 'prone' : 'supine';
    if (R.pelvis[1] < 0.2) return 'floorsit';
    const low = Math.min(...LEGS.map((k) => Math.min(R[k].heel[1], R[k].ball[1], R[k].toe[1])));
    if (low > 0.03 && R.pelvis[1] > 0.3) return 'air';
    if (R.pelvis[1] < 0.4) {
      if (Math.min(R.legL.knee[1], R.legR.knee[1]) < 0.1) return 'kneel';
      const seat = (Pq.props || []).flatMap(F.propItems).some((it) => it && it.type === 'box' && (!it.frame || it.frame === 'floor') && Array.isArray(it.at) && typeof it.at[0] === 'number' && it.size &&
        Math.abs(it.at[1] + it.size[1] / 2 - (R.pelvis[1] - 0.07)) < 0.12 && Math.hypot(it.at[0] - R.pelvis[0], it.at[2] - R.pelvis[2]) < 0.3);
      return seat ? 'seat' : 'crouch';
    }
    return 'stand';
  }
  F.postureOf = postureOf;
  const standLike = (q) => q === 'stand' || q === 'air';
  /* F.BRIDGES[posture] = {down: [move, from, to], up: [...]}: the parts of moves that take a standing figure into that
     posture and back up. A clip that starts in another posture than the figure is in gets there through them, by way of
     standing (FIGURE-PERFORM 3); its blend then only settles the last difference. A scene may change them */
  F.BRIDGES = {
    supine: { down: ['getup', 0.625, 1], up: ['getup', 0, 0.5] },
    floorsit: { down: ['getup', 0.625, 0.906], up: ['getup', 0.094, 0.5] },
    prone: { down: ['burpee', 0, 0.375], up: ['burpee', 0.4375, 0.6875] },
    kneel: { down: ['kneel', 0, 0.25], up: ['kneel', 0.5, 1] },
    crouch: { down: ['crouch', 0, 0.25], up: ['crouch', 0.5, 0.9] },
    seat: { down: ['sit', 0, 0.25], up: ['sit', 0.5, 0.75] },
  };

  /* ================================================================================== segments */
  /* a move (or pair move) clip, placed at `place` ({at: [x, z], face}) from beat ts */
  function clipSeg(T, c, place, ts, held) {
    const name = c.kind === 'pair' ? c.pair : c.move, M = F.moves[name];
    if (!M) throw new Error('F.track(' + T.name + '): no move "' + name + '" (registered: ' + F.list().length + ' moves)');
    if (c.kind === 'pair' && !M.pair) throw new Error('F.track(' + T.name + '): "' + name + '" is not a pair move');
    if (c.kind === 'move' && M.pair) c.kind = 'pair';
    const cb = (c.opts && c.opts.beats) || M.beats;
    const from = c.from !== undefined ? c.from : c.lead ? -c.lead / cb : 0;
    const dur = c.beats || (c.bars ? c.bars * 4 : 0) || (c.to !== undefined ? (c.to - from) * cb : (c.cycles || 1) * cb);
    if (!(dur > 0)) throw new Error('F.track(' + T.name + '): clip "' + name + '" has no length');
    const t1 = ts + dur, clampEnd = c.to !== undefined || c.end === 'hold', phEnd = c.to !== undefined ? c.to : from + dur / cb;
    /* a clip cut with `to` (or end: 'hold') lands on that phase exactly at its end, at rest: over its last beat (or all of
       it, if shorter) its time runs up to a third faster, then slows to a stop on the beat, so a move cut while it moves
       comes to rest instead of stopping dead, and what follows starts from a still pose (its accents before that last
       beat are untouched) */
    const lin = (t) => (c.sync ? (t - T.db) / cb + (c.offset || 0) : (t < ts ? from : from + (t - ts) / cb));
    const tEnd = clampEnd ? (c.sync ? t1 : ts + (phEnd - from) * cb) : Infinity, EW = Math.min(1, Math.max(0, tEnd - ts));
    const phase = (t) => {
      let ph = lin(t);
      if (clampEnd) {
        if (t >= tEnd) ph = phEnd;
        else if (EW > 1e-6 && t > tEnd - EW) {
          const s = (t - (tEnd - EW)) / EW, p0 = lin(tEnd - EW), m0 = EW / cb, D = phEnd - p0;
          ph = p0 + D * (3 * s * s - 2 * s * s * s) + m0 * (s * s * s - 2 * s * s + s);
        }
        if (ph > phEnd) ph = phEnd;
      }
      return ph;
    };
    const seed = c.opts && c.opts.seed !== undefined ? c.opts.seed : T.seed;
    const use = c.take || c.put || c.with ? { name: c.take || c.put || c.with, index: c.prop || 0 } : null;
    const S = { kind: c.kind, name: c.name || name, move: name, clip: c, t0: ts, t1, place: { at: place.at.slice(), face: place.face }, M, cb, phase, tau: 0, use,
      carry: use ? null : carryOf(T, held), role: c.kind === 'pair' ? c.role || 'a' : null };
    S.base = (t) => {
      const opts = Object.assign({ seed }, c.opts || null, { t: t * T.spb });
      if (S.role) opts.role = S.role;
      let p = plannedCrawlClip(c) ? crawlPose(phase(t),opts) : F.pose(name, phase(t), opts);
      if(name==='crutches' && wholeSupportClip(c)) {
        const ph=phase(t),cycle=Math.floor(ph),q=seg(ph-cycle,.72,1);
        p.legL=Object.assign({},p.legL,{ik:[.20*(cycle+smooth(seg(q,.18,.82))),p.legL.ik[1],p.legL.ik[2]]});
      }
      if(name==='walkerframe' && wholeSupportClip(c)) {
        const ph=phase(t),cycle=Math.floor(ph),u=ph-cycle;
        for(const [key,a,b] of [['legL',.25,.5],['legR',.5,.75]]) {
          const q=seg(u,a,b);p[key]=Object.assign({},p[key],{ik:[.14*(cycle+smooth(seg(q,.18,.82))),p[key].ik[1],p[key].ik[2]]});
        }
      }
      if (c.mirror) {
        p = F.mirror(p);
        if(wholeSupportClip(c) && p.props) p.props=p.props.map(it=>{
          if (!it.piece) {
            const q=placeProp(it,v=>[v[0],v[1],-v[2]],v=>[v[0],v[1],-v[2]],0);
            if(Number.isFinite(it.yaw))q.yaw=-it.yaw;return q;
          }
          return F.mapProp(placeProp(it,v=>[v[0],v[1],-v[2]],v=>[v[0],v[1],-v[2]],0), (source, old) => {
            const q={...source}; /* points already mirrored */
            if(Number.isFinite(old.yaw))q.yaw=-old.yaw;return q;
          }, it);
        });
      }
      return F.placePose(p, S.place.at, S.place.face);
    };
    S.raw = (t) => finishPose(T, S, S.base(t), t);
    return S;
  }
  /* waiting (implicit, before a clip with `at` or `on`) or {hold}: the pose it ends on, alive: it breathes. A named prop
     the track no longer holds (just put down) is left out: it belongs to the stage now */
  function holdSeg(T, base, t0, t1, label, held) {
    const b = F.complete(base), ph = U.hash(T.seed, 77) * TAU;
    if (held && b.props) b.props = b.props.filter((it) => !(it && it.pid && !held.has(it.pid)));
    const S = { kind: 'hold', name: label || 'hold', t0, t1, tau: 0, base: b };
    S.raw = (t) => {
      const p = clone(b), d = Math.max(0, t - t0), Ln = t1 - t0;
      const env = smooth(seg(d, 0, 1)) * (Number.isFinite(Ln) && Ln > 2 ? 1 - smooth(seg(d, Ln - 1, Ln)) : Number.isFinite(Ln) ? 0 : 1);
      p.breath = clamp((b.breath || 0) + 0.2 * env * Math.sin(TAU * d / 6 + ph), 0, 1);
      p.head = Object.assign({}, p.head, { nod: (b.head.nod || 0) + 0.02 * env * Math.sin(TAU * d / 8 + ph * 2) });
      return p;
    };
    return S;
  }
  function walkSeg(T, start, end, t0, c, held) {
    const W = walkPlan(start, end, t0, { speed: c.speed, cadence: c.cadence, width: c.width, lead: c.leadFoot });
    const carry = carryOf(T, held), Tm = W.Tk(W.m);
    const S = { kind: 'walk', name: c.name || 'walkTo', clip: c, t0, t1: W.t1, loco: true, plan: W, tau: 0, carry };
    S.raw = (t) => {
      let p = walkCore(W, t, T.seed);
      if (carry) p = carryLayer(T, p, carry, t);
      else if (c.upper) p = upperLayer(T, p, c.upper, t);   // waving (texting, ...) while walking
      /* the upper body blends in from the stance it starts in over the first beat and out to the one it ends in over
         the last (each turned with the walker and hung on its chest) */
      const s0 = smooth(seg(t, t0, t0 + W.c)), s1 = smooth(seg(t, Tm - 0.25 * W.c, W.t1));
      if (s0 < 1) p = withLower(mix(layer(p, turnAbout(start.pose, (p.root.yaw || 0) - start.yaw)), p, s0), p);
      if (s1 > 0) p = withLower(mix(p, layer(p, turnAbout(end.pose, (p.root.yaw || 0) - W.yEnd)), s1), p);
      return p;
    };
    return S;
  }
  function turnSeg(T, start, end, t0, c, held) {
    const Tn = turnPlan(start, end, t0, { cadence: c.cadence, dir: c.dir });
    const S = { kind: 'turn', name: c.name || 'turnTo', clip: c, t0, t1: Tn.t1, loco: true, plan: Tn, tau: 0, carry: carryOf(T, held) };
    S.raw = (t) => {
      const lo = turnCore(Tn, t), yaw = lo.root.yaw, w = smooth(Tn.prog(t));
      const a = layer(lo, turnAbout(start.pose, yaw - start.yaw)), b = layer(lo, turnAbout(end.pose, yaw - Tn.yaw1));
      const p = withLower(mix(a, b, w), lo);
      /* the head and chest lead into the turn */
      const lead = Math.sin(PI * clamp(Tn.prog(t))) * Math.sign(Tn.dY) * Math.min(1, Math.abs(Tn.dY) / 1.2);
      p.head = Object.assign({}, p.head, { turn: (p.head.turn || 0) + 0.32 * lead });
      p.spine = Object.assign({}, p.spine, { twist: (p.spine.twist || 0) + 0.12 * lead });
      return p;
    };
    return S;
  }

  /* Travelling bipeds: the move supplies the body/props, this layer owns the floor contacts.
     Timing is in fractions of a same-foot cycle, as authored in moves/. No move is changed.
     Special supports require transfers as well as gait contacts; never pretend these are walks. */
  const TRAVEL_LIMITS = {
    crawl: 'palms and knees need a floor-contact transfer; use an isolated F.pose("crawl", phase) shot with authored entry/exit',
    wheelchair: 'seat, footrests and rims need a chair transfer; use an isolated F.pose("wheelchair", phase) shot with authored boarding/braking',
    scooter: 'use a whole clip for mounting/dismounting; phase cuts, marks, upper overlays and named equipment require an authored transfer',
    skateboard: 'use a whole clip for mounting/dismounting; phase cuts, marks, upper overlays and named equipment require an authored transfer',
    crutches: 'use a whole clip for mounting/dismounting; phase cuts, marks, upper overlays and named equipment require an authored transfer',
    walkerframe: 'use a whole clip for mounting/dismounting; phase cuts, marks, upper overlays and named equipment require an authored transfer',
  };
  const GAITS = {
    walk: { off: .62, heel: -.22, toe: .55, lift: .05 },
    run: { off: .32, toe: .75, lift: .20 },
    sprint: { off: .27, heel: .22, toe: .94, lift: .29 },
    tiptoe: { off: .60, heel: .55, toe: .55, rest: .55, lift: .075 },
    sneak: { off: .65, heel: .55, toe: .55, lift: .105 },
    walkback: { off: .62, heel: .50, lift: .07 },
    skip: { off: .50, lift: .20, hop: true },
    tagrun: { off: .43, lift: .14, falls: 4 },
    pushcart: { off: .60, lift: .055 }, waitertray: { off: .60, lift: .055 },
    wheelbarrow: { off: .60, lift: .055 }, umbrella: { off: .62, lift: .055 },
    groceries: { off: .62, lift: .055 }, walktext: { off: .62, lift: .055 },
    carrybasket: { off: .60, lift: .055 }, carrysheet: { off: .58, lift: .065 },
    rollbarrel: { off: .58, lift: .065 }, hike: { off: .60, lift: .085 },
    carrywood: { off: .62, lift: .045 },
  };
  const plannedTravel = (c) => c.move && GAITS[c.move] && !(c.opts && c.opts.inPlace) &&
    c.mark === undefined && c.from === undefined && c.lead === undefined && !c.sync && (c.to === undefined || Array.isArray(c.to));
  const travelDistance = (M, opts) => typeof M.travel === 'function' ? M.travel(opts || {}) : M.travel;
  function travelSeg(T, start, end, t0, c, held) {
    const G = GAITS[c.move], M = F.moves[c.move], opts = Object.assign({ seed: T.seed }, c.opts || {});
    const falls = G.falls || 2, cb = opts.beats || M.beats, nominalCadence = c.cadence || cb / falls;
    const tr = travelDistance(M, opts), backwards = tr < 0, flip = backwards ? PI : 0;
    const D = Math.hypot(end.stance.cx - start.stance.cx, end.stance.cz - start.stance.cz);
    const requested = c.beats || (c.bars ? c.bars * 4 : 0) || (c.cycles || 1) * cb;
    if (![D, requested, nominalCadence, tr].every(Number.isFinite) || requested <= 0 || nominalCadence <= 0 || !tr) throw new Error('F.track: invalid travel length/cadence for "' + c.move + '"');
    const count = Math.max(3, Math.ceil(D / .27) + 1, Array.isArray(c.to) ? Math.round(D / (Math.abs(tr) / falls)) + 1 : Math.round(requested / nominalCadence) - 1);
    if (count > 4096) throw new Error('F.track: "' + c.move + '" needs more than 4096 strides; split the journey into marks');
    const timed = c.beats !== undefined || c.bars !== undefined || c.cycles !== undefined;
    const cadence = Array.isArray(c.to) && !timed ? nominalCadence : Math.max(4 * nominalCadence, requested) / (count + 1);
    const W = walkPlan(Object.assign({}, start, { yaw: start.yaw + flip }), Object.assign({}, end, { yaw: end.yaw + flip }), t0,
      { speed: Math.abs(tr) / falls, cadence, count, width: (backwards ? -1 : 1) * (c.width || .07), lead: c.leadFoot || (c.mirror ? 'L' : 'R') });
    const first = W.Tk(1), last = W.Tk(W.m), t1 = W.t1;
    const hips0 = F.complete(start.pose).hips, hips1 = F.complete(end.pose).hips;
    for (const f of ['L', 'R']) {
      const cs = W.feet[f];
      for (let j = 0; j < cs.length; j++) {
        const ct = cs[j], next = cs[j + 1];
        if (j && ct.land < last) {
          ct.yaw -= flip; ct.hs = G.heel || 0; ct.rock = .30 * cadence; ct.rest = G.rest || 0;
        } else if (j) { ct.hs = 0; ct.rock = 0; }
        if (next) {
          // Keep the first departure and final closing step in double support. Interior flights are the gait's.
          ct.lift = j ? Math.min(next.land - .25 * cadence, ct.land + 2 * G.off * cadence) : Math.max(t0 + .24 * cadence, next.land - 2 * (1 - G.off) * cadence);
          if (next.land > last) ct.lift = last + .24 * cadence;
          ct.to = G.toe || 0; ct.roll = Math.min(.30 * cadence, (ct.lift - (j ? ct.land : t0)) / 2);
          ct.liftH = G.lift; ct.flatSwing = 0; ct.swingPower = 2;
          if (next.land > last) ct.liftH = Math.min(.06, G.lift);
        }
      }
    }
    const poles = {};
    if (c.move === 'hike') for (const f of ['L', 'R']) poles[f] = W.feet[OTHER[f]].map(ct => {
      const a = dirXZ(ct.yaw), z = SIDE[f] * .27;
      return Object.assign({}, ct, { x: ct.x + .16*a[0] - z*a[1], z: ct.z + .16*a[1] + z*a[0], liftH: .10, init: null });
    });
    const S = { kind: 'travel', name: c.name || c.move, move: c.move, M, clip: c, t0, t1, loco: true, plan: W, tau: 0,
      carry: c.take || c.put || c.with ? null : carryOf(T, held), use: c.take || c.put || c.with ? { name: c.take || c.put || c.with, index: c.prop || 0 } : null };
    // Wheel angle follows distance along the planned pelvis path, including the start and brake.
    const distances = [0], pathN = Math.max(96, Math.min(4096, count * 32));
    let prev = hermite(W.keysP, t0);
    for (let j = 1; j <= pathN; j++) { const q = hermite(W.keysP, t0 + (t1 - t0) * j / pathN); distances.push(distances[j - 1] + Math.hypot(q[0] - prev[0], q[1] - prev[1])); prev = q; }
    const distanceAt = t => { const q = clamp((t - t0) / (t1 - t0)) * pathN, j = Math.min(pathN - 1, Math.floor(q)); return lerp(distances[j], distances[j + 1], q - j); };
    const phase = (t) => {
      // Ease the body cycle only at the two stationary ends; footfall phases remain exact inside.
      const q = clamp((t - t0) / cadence, 0, W.m + 1);
      const eased = q < 1 ? 2*q*q-q*q*q : q > W.m ? W.m + (q-W.m) + (q-W.m)**2 - (q-W.m)**3 : q;
      return (eased - 1) / falls + (W.lead === (c.mirror ? 'L' : 'R') ? 0 : 1 / falls);
    };
    S.raw = (time) => {
      const t = clamp(time, t0, t1), env = smooth(seg(t, t0, first)) * (1 - smooth(seg(t, last, t1)));
      let source = F.pose(c.move, phase(t), Object.assign({}, opts, { t: t * T.spb }));
      const distance = distanceAt(t);
      if (c.move === 'rollbarrel') source.props = source.props.map(prop => F.mapProp(prop, it => it.type === 'rollbarrel_drum' ? Object.assign({}, it, { angle: distance / it.r }) : it));
      if (c.move === 'pushcart' || c.move === 'wheelbarrow') {
        const radius = source.meta.wheelRadius, angle = (source.root.x - distance) / radius, ca = Math.cos(angle), sa = Math.sin(angle);
        source.props = source.props.map(prop => F.mapProp(prop, it => Object.assign({}, it)));
        const spin = (prop, center) => F.mapProp(prop, it => { for (const key of ['a', 'b']) { const q = it[key], x = q[0] - center[0], y = q[1] - center[1]; it[key] = [center[0] + ca*x - sa*y, center[1] + sa*x + ca*y, q[2]]; } return it; });
        if (c.move === 'wheelbarrow') for (const it of source.props.slice(-4)) spin(it, source.meta.wheel);
        else for (let j = 0; j < source.props.length - 2; j++) { const it = F.propItems(source.props[j])[0]; if (it.type === 'plate' && Math.abs(it.r - radius) < 1e-8) { spin(source.props[j + 1], it.at); spin(source.props[j + 2], it.at); } }
      }
      if (c.mirror) source = F.mirror(source);
      const yaw = hermite(W.keysY, t)[0] - flip, xz = hermite(W.keysP, t);
      // Shift the authored upper body rigidly: both hands and their carried prop keep their relative geometry.
      let p = F.placePose(F.shiftPose(source, -source.root.x, -source.root.z), xz, yaw);
      const endY = source.props && source.props.length ? source.root.y : end.root[1];
      p.root.y = lerp(lerp(start.root[1], endY, smooth(seg(t, t0, t1))), source.root.y, env);
      for (const k of Object.keys(p.hips)) if (typeof p.hips[k] === 'number') p.hips[k] = lerp(lerp(hips0[k] || 0, hips1[k] || 0, smooth(seg(t, t0, t1))), p.hips[k], env);
      for (const f of ['L', 'R']) {
        const q = footEval(W.feet[f], t);
        if (G.hop) {
          const cs = W.feet[f]; let j = 0; while (j + 1 < cs.length && cs[j + 1].land <= t) j++;
          const v = (t - cs[j].land) / (2 * cadence);
          if (j && cs[j].land < last && v > .1 && v < .38) q.ik[1] += .075 * Math.sin(PI * (v - .1) / .28) ** 2;
        }
        p['leg' + f] = legOf(q);
      }
      p.root.y = keepReach(p, p.root.y, smooth(seg(t, t0, t0 + .3 * cadence)) * (1 - smooth(seg(t, t1 - .3 * cadence, t1))));
      if (c.move === 'hike') {
        const R = F.solve(p), props = [], d = dirXZ(yaw);
        for (const f of ['L', 'R']) {
          const q = footEval(poles[f], t).ik, tip = [q[0], q[1] - B.ankle + .008, q[2]], sg = SIDE[f];
          const at = [p.root.x + .17*d[0] - sg*.16*d[1], 0, p.root.z + .17*d[1] + sg*.16*d[0]];
          at[1] = tip[1] + Math.sqrt(Math.max(.01, .62**2 - (at[0]-tip[0])**2 - (at[2]-tip[2])**2));
          const hint = [-.6,-.8,sg], arm = F.ik(R['arm'+f].sh, at, B.upper, B.fore + F.HAND, V.rotY(hint, yaw));
          p['arm'+f] = Object.assign({}, p['arm'+f], { ik: V.addk(at, V.norm(V.sub(arm.mid,at)), F.HAND), from: 'floor', elbow: hint });
          const axis = V.norm(V.sub(at, tip));
          props.push({type:'stick',a:tip,b:V.addk(at,axis,.035),r:.007,col:'#21b6c5'}, {type:'stick',a:V.addk(at,axis,-.025),b:V.addk(at,axis,.025),r:.014,col:'#ee9d39'});
        }
        p.props = props.map((it, i) => F.mapProp(p.props[i], () => it)).concat(p.props.slice(4));
      }
      p = finishPose(T, S, p, t);
      const a = smooth(seg(t, t0, first)), b = smooth(seg(t, last, t1));
      if (a < 1) p = withLower(mix(layer(p, start.pose), p, a), p);
      if (b > 0 && !(source.props && source.props.length) && !S.carry) p = withLower(mix(p, layer(p, end.pose), b), p);
      return p;
    };
    return S;
  }

  /* ================================================================================== transitions */
  /* the start of segment S, blending from A (the segment before) over S.tau beats. A carries on with its upper body (a
     loop keeps looping, a clamped clip holds) over its lower body frozen where it ended. Locomotion starts from A's
     stance, so its legs and pelvis are its own. A clip that stands differently steps there (S.steps); one that stands
     within F.PERFORM.absorb was moved onto the feet already (S.offsets) */
  const DEF_KNEE = { legL: [1, 0.05, -0.12], legR: [1, 0.05, 0.12] };   // figure.js's default knee hints
  const pitchOf = (L) => Math.asin(clamp(-L.fd[1], -1, 1));
  /* the contact a planted foot rolls on through a blend: one on the floor, at the same spot, in a's end and in b's start
     and end, on a foot standing (not pointing up, as on the floor sitting), or none */
  function rollOf(S, A, k) {
    const memo = S._roll || (S._roll = {});
    if (k in memo) return memo[k];
    const L = [F.solve(A.endPose())[k], F.solve(S.raw(S.t0))[k], F.solve(S.raw(S.t0 + S.tau))[k]], pit = L.map(pitchOf);
    let r = null;
    if (pit.every((q) => Math.abs(q) < 0.9)) {
      for (const key of (pit[1] + pit[2] >= 2 * pit[0] ? ['ball', 'heel'] : ['heel', 'ball'])) {
        if (L.every((q) => q[key][1] < 0.006 && Math.hypot(q[key][0] - L[0][key][0], q[key][2] - L[0][key][2]) < 0.002)) { r = key; break; }
      }
    }
    return (memo[k] = r);
  }
  /* a foot b starts on the spot a ended it on (both on the floor, ankles within 2 mm, turned the same way): the offset
     from b's ankle to a's, or null. Once a blend */
  function followOf(S, A, k) {
    const memo = S._follow || (S._follow = {});
    if (k in memo) return memo[k];
    const la = (A._endR || (A._endR = F.solve(A.endPose())))[k], lb = F.solve(S.raw(S.t0))[k];
    const low = (L) => Math.min(L.heel[1], L.ball[1], L.toe[1]), d = V.sub(la.ankle, lb.ankle);
    return (memo[k] = low(la) < 0.006 && low(lb) < 0.006 && V.len(d) < 0.002 && Math.abs(wrap(yawOfLeg(la) - yawOfLeg(lb))) < 0.01 ? d : null);
  }
  function transitionPose(A, S, t) {
    if (S.transfer) return transferPose(S.transfer, t - S.t0);
    const k = clamp((t - S.t0) / S.tau), w = smooth(k);
    /* A carries on, its own time easing to a stop over the blend (so a clip that ends moving, as a landing does, slows
       down instead of stopping dead), on its legs frozen where it ended */
    /* and the clip coming in starts from rest too: its own time eases in over the blend (up to a third faster near the
       end, so it is back on its beat when the blend ends), so a move whose feet or hands move from its first frame
       doesn't set off at full speed */
    const sA = clamp((t - A.t1) / S.tau), a = runOn(A, A.t1 + S.tau * (sA - 0.5 * sA * sA));
    const b = S.loco ? S.raw(t) : S.raw(S.t0 + S.tau * (2 * k * k - k * k * k));
    if (S.loco) {
      /* the legs are the walk's (or turn's): they start exactly on the stance the clip before left. The pelvis blends,
         so it doesn't stop dead where that clip was still moving */
      const p = withLegs(mix(a, b, w), b), A = F.complete(a);
      for (const k of LEGS) if (A[k].knee) p[k] = Object.assign({}, p[k], { knee: V.lerp(A[k].knee, DEF_KNEE[k], w) });
      return p;
    }
    const Ra = F.solve(a), Rb = F.solve(b), p = mix(a, b, w, Ra, Rb);
    /* a foot that leaves the floor in the blend (into a jump, a hop) goes straight up: it keeps a's spot, turn and pitch
       until its sole is clear; one coming down to the floor reaches b's before it touches. Nothing on the floor slides */
    for (const k of LEGS) {
      if (S.steps && S.steps.some((st) => 'leg' + st.foot === k)) continue;
      const la = Ra[k], lb = Rb[k], lowA = Math.min(la.heel[1], la.ball[1], la.toe[1]), lowB = Math.min(lb.heel[1], lb.ball[1], lb.toe[1]);
      const dA = 1 - smooth((lowA - 0.004) / 0.03), dB = 1 - smooth((lowB - 0.004) / 0.03);   // 1 on the floor .. 0 clear of it
      const up = dA * (1 - dB), down = (1 - dA) * dB;
      /* a foot that a ended on the spot b starts it on: b's own leg all through the blend, exactly (its rolls, pivots and
         lifts are b's, so a foot b lifts at once goes up from where it stands), under the blended knee. Decided once a
         blend; the millimetre or two between a's foot and b's fades out over it */
      const B0 = F.complete(b)[k], fo = followOf(S, A, k);
      if (fo && B0.ik && (B0.from || 'floor') === 'floor' && (B0.w === undefined || B0.w >= 1)) {
        p[k] = Object.assign({}, B0, { ik: V.add(B0.ik, V.mul(fo, 1 - w)), knee: p[k].knee, yaw: yawOfLeg(lb), toe: 0 });
        continue;
      }
      /* the same contact (ball or heel) at another pitch: it rolls on that contact, from a's pitch to b's. Decided once a
         blend (so a foot never switches ways halfway), and exact on a at the start and on b at the end */
      const rk = rollOf(S, A, k), ya = yawOfLeg(la), yb = yawOfLeg(lb), pa = pitchOf(la), pb = pitchOf(lb);
      if (rk) {
        const pw = lerp(pa, pb, w), yw = ya + wrap(yb - ya) * w;
        const fa = F.footAt(la[rk][0], la[rk][2], pa, rk, ya), fb = F.footAt(lb[rk][0], lb[rk][2], pb, rk, yb);
        const at = F.footAt(lerp(la[rk][0], lb[rk][0], w), lerp(la[rk][2], lb[rk][2], w), pw, rk, yw);
        const ik = [0, 1, 2].map((d) => at[d] + (la.ankle[d] - fa[d]) * (1 - w) + (lb.ankle[d] - fb[d]) * w);
        p[k] = Object.assign({}, p[k], { ik, from: 'floor', w: 1, yaw: yw, toe: 0, foot: pw });
        continue;
      }
      if (up < 1e-6 && down < 1e-6) continue;
      /* how far its sole has gone from a's height toward b's (0 at the start, 1 at the end, whatever the heights), so the
         foot is exactly a's at the start and b's at the end even when one of them is only just off the floor */
      const s0 = smooth((lowA - 0.004) / 0.03), s1 = smooth((lowB - 0.004) / 0.03), sw = smooth((lerp(lowA, lowB, w) - 0.004) / 0.03);
      const gUp = clamp(sw / Math.max(s1, 1e-3)), gDown = clamp(sw / Math.max(s0, 1e-3));
      const wh = clamp(w * (1 - up * (1 - gUp)) + (1 - (1 - w) * (1 - down * (1 - gDown))) - w);
      p[k] = Object.assign({}, p[k], { ik: [lerp(la.ankle[0], lb.ankle[0], wh), lerp(la.ankle[1], lb.ankle[1], w), lerp(la.ankle[2], lb.ankle[2], wh)],
        from: 'floor', w: 1, yaw: ya + wrap(yb - ya) * wh, toe: 0, foot: lerp(pa, pb, wh) });
    }
    if (!S.steps) return p;
    p.root = Object.assign({}, p.root);
    for (const st of S.steps) {
      const key = 'leg' + st.foot, la = Ra[key], lb = Rb[key], ya = yawOfLeg(la), yb = yawOfLeg(lb);
      const A0 = F.complete(a)[key], B0 = F.complete(b)[key];
      if (t <= st.lift) p[key] = Object.assign({}, p[key], { ik: la.ankle.slice(), from: 'floor', w: 1, yaw: ya, toe: 0, foot: A0.foot || 0 });
      else if (t >= st.land) p[key] = Object.assign({}, p[key], { ik: lb.ankle.slice(), from: 'floor', w: 1, yaw: yb, toe: 0, foot: B0.foot || 0 });
      else {
        const q = (t - st.lift) / (st.land - st.lift), qh = seg(q, VERT, 1 - VERT), e = U.ease.inOut(qh), sq = smooth(qh), sn = Math.sin(PI * q), air = Math.pow(sn, 1.5), sm = Math.sin(PI * qh);
        p[key] = Object.assign({}, p[key], {
          ik: [lerp(la.ankle[0], lb.ankle[0], e), lerp(la.ankle[1], lb.ankle[1], U.ease.inOut(q)) + st.liftH * air, lerp(la.ankle[2], lb.ankle[2], e)],
          from: 'floor', w: 1, yaw: ya + wrap(yb - ya) * sq, toe: 0, foot: lerp(A0.foot || 0, B0.foot || 0, smooth(q)) + 0.1 * sm * sm,
        });
        /* the weight goes over the other foot while this one is up */
        const sup = p['leg' + OTHER[st.foot]].ik;
        if (sup) { p.root.x += 0.3 * air * (sup[0] - p.root.x); p.root.z += 0.3 * air * (sup[2] - p.root.z); p.root.y -= 0.01 * air; }
      }
    }
    const sk = Math.sin(PI * k);
    p.root.y = keepReach(p, p.root.y, sk * sk);
    return p;
  }

  /* A transfer owns time before the incoming move. Contacts are world-space, and each
     swing has a vertical departure/arrival outside its horizontal travel interval. */
  const floorPosture = q => ['supine', 'prone', 'floorsit', 'kneel'].includes(q);
  function transferPlan(a, b, equipment) {
    const ra = F.solve(a), rb = F.solve(b), order = [], qa=postureOf(a), qb=postureOf(b);
    for (const key of (equipment === 'dismount' ? LEGS.concat(ARMS) : ARMS.concat(LEGS))) {
      const arm = key[0] === 'a', point = arm ? 'hand' : 'ankle';
      const x = ra[key], y = rb[key];
      const delta = V.len(V.sub(x[point], y[point]));
      if ((!arm || equipment || Math.min(x.hand[1],y.hand[1]) < .055) && (delta > 1e-5 || !arm && Math.abs(pitchOf(x) - pitchOf(y)) > 1e-4)) order.push(key);
    }
    const plan = { a: clone(a), b: clone(b), ra, rb, qa, qb, order, equipment, grips:!!equipment && [a,b].some(p=>(p.props||[]).flatMap(F.propItems).some(it=>it.type==='stick')), duration: Math.max(1, order.length) + 1, floating: [ra,rb].some(r=>Math.min(r.pelvis[1]-.08,r.armL.wrist[1]-.06,r.armR.wrist[1]-.06,r.legL.ankle[1]-.09,r.legR.ankle[1]-.09)>.05) };
    return timeTransfer(chooseTransfer(plan));
  }


  function transferTime(plan,t) {
    if(!plan.clock)return t;
    const keys=plan.clock;
    t=clamp(t,0,plan.duration);
    let lo=0,hi=keys.length-1;
    while(lo+1<hi){const mid=(lo+hi)>>1;if(keys[mid].t<=t)lo=mid;else hi=mid;}
    const a=keys[lo],b=keys[hi],d=b.t-a.t,q=clamp((t-a.t)/d),q2=q*q,q3=q2*q;
    return (2*q3-3*q2+1)*a.s+(q3-2*q2+q)*d*a.m+(-2*q3+3*q2)*b.s+(q3-q2)*d*b.m;
  }
  /* Arc-length timing is compiled once. A geometrically tight knee transfer gets
     more time rather than whipping the pelvis around its planted support. The
     monotone cubic inverse clock preserves the exact constrained spatial path. */
  function timeTransfer(plan) {
    if(plan.floating || plan.quality.error>.01)return plan;
    const n=Math.ceil(plan.duration*192),keys=[{t:0,s:0}],points=r=>[r.pelvis,r.neck,r.armL.el,r.armR.el,r.armL.hand,r.armR.hand,r.legL.knee,r.legR.knee,r.legL.ankle,r.legR.ankle];
    let previous=points(plan.ra),elapsed=0;
    for(let j=1;j<=n;j++) {
      const s=plan.duration*j/n,ps=points(F.solve(transferPose(plan,s)));
      const distance=Math.max(...ps.map((p,i)=>V.len(V.sub(p,previous[i]))));
      elapsed+=Math.max(plan.duration/n,distance/.35);
      keys.push({t:elapsed,s});previous=ps;
    }
    if(elapsed<plan.duration+.02)return plan;
    const duration=Math.ceil(elapsed),scale=duration/elapsed;
    for(const k of keys)k.t*=scale;
    const slopes=keys.slice(1).map((k,i)=>(k.s-keys[i].s)/(k.t-keys[i].t));
    keys.forEach((k,i)=>{k.m=i===0?slopes[0]:i===n?slopes[n-1]:2/(1/slopes[i-1]+1/slopes[i]);});
    plan.naturalDuration=plan.duration;plan.duration=duration;plan.clock=keys;return plan;
  }

  function transferQuality(plan) {
    if(plan.floating) return {error:0,pin:0,reach:0,floor:0,bend:0};
    let pin=0,reach=0,floor=0,bend=0;
    const n=Math.ceil(plan.duration*48);
    for(let j=0;j<=n;j++) {
      const t=plan.duration*j/n,p=transferPose(plan,t),r=F.solve(p);
      for(const key of LIMBS) {
        reach=Math.max(reach,r[key].miss);
        const i=plan.order.indexOf(key),q=i<0?smooth(t/plan.duration):clamp(t-.5-i),ref=q===0?plan.ra:q===1?plan.rb:null;
        if(ref) {
          if(key[0]==='a'&&(ref[key].hand[1]<.055 || plan.grips && (plan.equipment==='mount'?q===1:q===0)))pin=Math.max(pin,V.len(V.sub(r[key].hand,ref[key].hand)));
          if(key[0]==='l') {
            if(plan.equipment || Math.min(ref[key].heel[1],ref[key].ball[1])<.006)pin=Math.max(pin,V.len(V.sub(r[key].ankle,ref[key].ankle)));
            if(['kneel','prone'].includes(plan.qa)&&ref[key].knee[1]<.045)pin=Math.max(pin,V.len(V.sub(r[key].knee,ref[key].knee)));
          }
        }
        if(key[0]==='l') {
          floor=Math.max(floor,-Math.min(r[key].heel[1],r[key].ball[1],r[key].toe[1])-.003,.025-r[key].knee[1]);
          const axis=V.norm(V.sub(r[key].ankle,r[key].hip)),off=V.sub(r[key].knee,V.lerp(r[key].hip,r[key].ankle,.5));
          const op=V.sub(off,V.mul(axis,V.dot(off,axis)));
          if(V.len(op)>.01)bend=Math.max(bend,-V.dot(op,V.rotY([1,0,0],r.yawH))-.003);
        } else floor=Math.max(floor,.015-r[key].hand[1]);
      }
      floor=Math.max(floor,.04-r.pelvis[1],r.headR-r.head[1]-.01);
    }
    return {error:Math.max(pin,reach,floor,bend),pin,reach,floor,bend};
  }
  function chooseTransfer(plan) {
    let best=plan.order.slice(),quality=transferQuality(plan);
    // Most joins need one trial. Search a small deterministic set only when constraints conflict.
    if(quality.error>1e-4 && !plan.equipment) {
      const schedules=[LEGS.concat(ARMS),['armR','armL','legR','legL'],['legR','legL','armR','armL'],['armL','legR','armR','legL'],['armR','legL','armL','legR']];
      for(const keys of schedules) {
        plan.order=keys.filter(k=>best.includes(k));
        const q=transferQuality(plan);
        if(q.error<quality.error) {best=plan.order.slice();quality=q;}
        if(quality.error<1e-4)break;
      }
    }
    plan.order=best;plan.quality=quality;return plan;
  }


  function transportNormal(v, from, to) {
    const axis=V.cross(from,to),len=V.len(axis),dot=clamp(V.dot(from,to),-1,1);
    if(len<1e-8) return dot>0?v:V.rot(v,V.norm(V.cross(from,Math.abs(from[0])<.8?[1,0,0]:[0,0,1])),PI);
    return V.rot(v,V.mul(axis,1/len),Math.atan2(len,dot));
  }
  function transferArmPole(a,b,key,axis,w) {
    const down=[0,-1,0];
    const normal=r=>{const arm=r[key],u=V.norm(V.sub(arm.hand,arm.sh)),v=V.sub(arm.el,arm.sh),n=V.norm(V.sub(v,V.mul(u,V.dot(v,u))));return transportNormal(n,u,down);};
    const na=normal(a),nb=normal(b),angle=Math.atan2(V.dot(down,V.cross(na,nb)),V.dot(na,nb));
    return transportNormal(V.rot(na,down,angle*w),down,axis);
  }

  function transferPose(plan, t) {
    t=transferTime(plan,t);
    const {a,b,ra,rb,order} = plan, duration=plan.naturalDuration||plan.duration, u = clamp(t / duration), w = smooth(u);
    if (u <= 0) {const p=clone(a);if(plan.equipment==='mount')p.props=clone(b).props;return p;}
    if (u >= 1) return clone(b);
    const p = mix(a,b,w,ra,rb); p.ground = 'fixed';
    if(plan.equipment) p.props=clone(plan.equipment==='mount'?b:a).props;
    const margin = .001 * Math.sin(PI*u)**2;
    if (plan.floating) {
      // An airborne authored pose has no contact to pin until it lands.
      // Blend its free limbs in their body frames, then descend onto the next support.
      for (const key of LEGS) {
        const yaw=(p.root.yaw||0)+limv(p.hips.yaw||0,LIM.hipYaw);
        const off=arc(V.rotY(V.sub(ra[key].ankle,ra[key].hip),-ra.yawH),V.rotY(V.sub(rb[key].ankle,rb[key].hip),-rb.yawH),w);
        const r=F.solve(p),at=V.add(r[key].hip,V.rotY(off,yaw));
        p[key]=Object.assign({},p[key],{ik:at,from:'floor',w:1});
      }
      return p;
    }
    const targets = {}, states = {}, knees = {};
    for (const key of LEGS.concat(ARMS)) {
      const arm = key[0] === 'a', point = arm ? 'hand' : 'ankle', i = order.indexOf(key);
      const q = i < 0 ? w : clamp(t - .5 - i), h = smooth(seg(q,.2,.8));
      const x = ra[key], y = rb[key], at = V.lerp(x[point],y[point],h);
      const kneeContact=!arm && ['kneel','prone'].includes(plan.qa) && ['kneel','prone'].includes(plan.qb) && Math.min(x.knee[1],y.knee[1])<.065;
      const fq=kneeContact?seg(q,.15,.85):q;
      at[1] = lerp(x[point][1],y[point][1],smooth(fq)) + .065 * Math.sin(PI*fq)**2;
      if(kneeContact) {
        const kn=V.lerp(x.knee,y.knee,h);
        kn[1]=lerp(x.knee[1],y.knee[1],smooth(q))+.08*Math.sin(PI*q)**2;
        knees[key]=V.add(at,V.mul(V.norm(V.sub(kn,at)),B.shin));
        const floor=Math.min(.039,x.knee[1],y.knee[1]);
        if(knees[key][1]<floor) {
          const v=V.sub(kn,at),xz=Math.hypot(v[0],v[2]),y=Math.max(floor,at[1]-B.shin+.001),h=Math.sqrt(Math.max(0,B.shin**2-(y-at[1])**2));
          knees[key]=[at[0]+h*v[0]/Math.max(xz,1e-9),y,at[2]+h*v[2]/Math.max(xz,1e-9)];
        }
      }
      targets[key] = at; states[key] = { q, h, planted: arm ? (q===0 && x.hand[1]<.055 || q===1 && y.hand[1]<.055) : (q===0 && Math.min(x.heel[1],x.ball[1])<.006 || q===1 && Math.min(y.heel[1],y.ball[1])<.006) };
      if(plan.equipment && (q===0 || q===1)) {
        if(!arm || plan.grips && (plan.equipment==='mount'?q===1:q===0)) states[key].planted=true;
      }
      if (!arm) p[key] = Object.assign({},p[key],{ik:at,from:'floor',w:1,yaw:yawOfLeg(x)+wrap(yawOfLeg(y)-yawOfLeg(x))*h,toe:0,foot:lerp(pitchOf(x),pitchOf(y),h)});
    }
    if(plan.qa==='prone' && plan.qb==='prone' && Object.keys(knees).length) {
      const lift=Math.max(...LEGS.map(k=>Math.sin(PI*states[k].q)**2));
      p.spine.lean=Math.min(1.55,p.spine.lean+.4*lift);
    }
    if(plan.equipment) for(const key of LEGS) {
      const i=order.indexOf(key);if(i<0)continue;
      const weight=smooth(seg(t,.25+i,.5+i))*(1-smooth(seg(t,1.5+i,1.75+i)));
      const other=key==='legL'?'legR':'legL',at=targets[other];
      p.root.x+=.7*weight*(at[0]-p.root.x);p.root.z+=.7*weight*(at[2]-p.root.z);
    }
    // Project the pelvis into the reach balls of stationary and swinging feet.
    // The projection changes the body, never a planted target.
    let r = [p.root.x,p.root.y,p.root.z];
    // A tiny pelvis roll lets one of two adjacent knees lift without selecting the
    // opposite branch of coincident thigh spheres. Neither planted knee moves.
    if(knees.legL && knees.legR) {
      const kL=knees.legL,kR=knees.legR,local=V.rotY(V.sub(kR,kL),-(p.root.yaw||0)-(p.hips.yaw||0));
      const near=1-smooth(seg(Math.hypot(local[0],local[2]-2*B.hipW),.005,.04));
      const roll=limv(Math.asin(clamp((kL[1]-kR[1])/(2*B.hipW),-1,1)),LIM.hipRoll);
      p.hips.roll=lerp(p.hips.roll||0,roll,near);
    }
    const body = F.solve(p), shoulder = {};
    for (const key of ARMS) shoulder[key] = V.sub(body[key].sh,body.pelvis);
    for(let n=0;n<16;n++) {
    for(const [key,side] of [['legL',-1],['legR',1]]) {

      const off=V.sub(body[key].hip,body.pelvis), v=V.sub(V.add(r,off),targets[key]), d=V.len(v), max=Math.max(F.LEG-margin,lerp(V.len(V.sub(ra[key].hip,ra[key].ankle)),V.len(V.sub(rb[key].hip,rb[key].ankle)),w));
      if(d>max) r=V.add(r,V.mul(v,(max-d)/d));
      if(knees[key]) {
        const v=V.sub(V.add(r,off),knees[key]),d=V.len(v);
        r=V.add(r,V.mul(v,(B.thigh-d)/Math.max(d,1e-9)));
      }
    }

    if(knees.legL && knees.legR) {
      const c0=V.sub(knees.legL,V.sub(body.legL.hip,body.pelvis)),c1=V.sub(knees.legR,V.sub(body.legR.hip,body.pelvis));
      const axis=V.norm(V.sub(c1,c0)),mid=V.lerp(c0,c1,.5),v=V.sub([p.root.x,p.root.y,p.root.z],mid),flat=V.sub(v,V.mul(axis,V.dot(v,axis)));
      const radius=Math.sqrt(Math.max(0,B.thigh**2-V.dot(V.sub(c1,c0),V.sub(c1,c0))/4));

      r=V.add(mid,V.mul(V.norm(flat),radius));
      if(r[1]<.065) {
        const up=V.norm(V.sub([0,1,0],V.mul(axis,axis[1]))),side=V.cross(axis,up),c=clamp((.065-mid[1])/Math.max(1e-9,radius*up[1]),-1,1);
        r=V.add(mid,V.mul(V.add(V.mul(up,c),V.mul(side,Math.sqrt(1-c*c)*(V.dot(flat,side)<0?-1:1))),radius));
      }

    }
    for(const key of ARMS) if(order.includes(key) && states[key].planted) {
      const v=V.sub(V.add(r,shoulder[key]),targets[key]),d=V.len(v),max=B.upper+B.fore+B.hand*.8-1e-6;
      if(d>max) r=V.add(r,V.mul(v,(max-d)/d));
    }
    }
    p.root.x=r[0];p.root.y=r[1];p.root.z=r[2];
    let ro=F.solve(p);
    for(const key of LEGS) {
      const v=V.sub(targets[key],ro[key].hip),d=V.len(v);
      if(!states[key].planted && d>F.LEG-1e-6) p[key].ik=V.add(ro[key].hip,V.mul(v,(F.LEG-1e-6)/d));
      if(knees[key]) {
        p[key].knee=V.rotY(V.sub(knees[key],ro[key].hip),-ro.yawH-.6*wrap(p[key].yaw-ro.yawH));
        continue;
      }
      // Keep the bend in the anatomical forward half-plane.
      const along=V.norm(V.sub(p[key].ik,ro[key].hip)), fwd=V.rotY([1,0,0],ro.yawH);
      const pole=V.rotY(p[key].knee,ro.yawH+.6*wrap(p[key].yaw-ro.yawH));
      const fp=V.sub(fwd,V.mul(along,V.dot(fwd,along))), pp=V.sub(pole,V.mul(along,V.dot(pole,along)));
      const dot=V.dot(pp,fp);
      if(dot<-.004) p[key].knee=V.rotY(V.sub(pp,V.mul(fp,dot/Math.max(1e-9,V.dot(fp,fp)))), -ro.yawH-.6*wrap(p[key].yaw-ro.yawH));
    }
    ro=F.solve(p);
    for(const key of ARMS) {
      if (!order.includes(key) && ro[key].hand[1]>=Math.min(.025,lerp(ra[key].hand[1],rb[key].hand[1],w))) continue;
      if (!order.includes(key)) {
        targets[key]=ro[key].hand.slice();targets[key][1]=Math.max(Math.min(.025,lerp(ra[key].hand[1],rb[key].hand[1],w)),targets[key][1]);
      }
      const {h}=states[key];
      const v=V.sub(targets[key],ro[key].sh),d=V.len(v);
      if(!states[key].planted && d>B.upper+B.fore+B.hand*.8-1e-6) targets[key]=V.add(ro[key].sh,V.mul(v,(B.upper+B.fore+B.hand*.8-1e-6)/d));
      const axis=V.norm(V.sub(targets[key],ro[key].sh));
      const pole=transferArmPole(ra,rb,key,axis,order.includes(key)?h:w);
      const ik=F.ik(ro[key].sh,targets[key],B.upper,B.fore+B.hand*.8,pole);
      const wrist=V.addk(ik.end,V.norm(V.sub(ik.mid,ik.end)),B.hand*.8);
      p[key]=Object.assign({},p[key],{ik:wrist,from:'floor',w:1,elbow:V.rotY(V.sub(ik.mid,ro[key].sh),-ro.yawC)});
    }
    return p;
  }


  const plannedCrawlClip = c => c && c.move==='crawl' && c.from===undefined && c.to===undefined && !c.lead && !c.sync && !(c.opts && c.opts.inPlace);
  function crawlPose(phase, opts) {
    const p=F.complete(F.pose('crawl',0,opts)), stride=.12, cycle=Math.floor(phase*2), u=phase*2-cycle;
    const points={},keys=['armL','legR','armR','legL'];
    for(let i=0;i<4;i++) {
      const key=keys[i],arm=key[0]==='a',q=clamp(u*4-i),z=key.endsWith('L')?-1:1;
      points[key]=[stride*(cycle+smooth(seg(q,.2,.8)))+(arm?.30:0), (arm?.030:.039)+.060*Math.sin(PI*q)**2,z*(arm?.14:.11)];
    }
    const kr=points.legR,kl=points.legL,x=(kr[0]+kl[0])/2;
    const ar=[kr[1],kr[2]-B.hipW],al=[kl[1],kl[2]+B.hipW],d=Math.hypot(al[0]-ar[0],al[1]-ar[1]);
    const rr=B.thigh**2-(kr[0]-x)**2,rl=B.thigh**2-(kl[0]-x)**2;
    const a=(rr-rl+d*d)/(2*d),h=Math.sqrt(Math.max(0,rr-a*a)),ey=(al[0]-ar[0])/d,ez=(al[1]-ar[1])/d;
    p.root.x=x;p.root.y=ar[0]+a*ey-h*ez;p.root.z=ar[1]+a*ez+h*ey;
    p.breath=.25;p.spine.lean=1.53;p.ground='fixed';
    for(const [key,side] of [['legL',-1],['legR',1]]) {
      const k=points[key],ankle=V.add(k,[-Math.sqrt(B.shin**2-.07**2),.07,0]);
      const hip=[x,p.root.y,p.root.z+side*B.hipW];
      p[key]=Object.assign({},p[key],{ik:ankle,from:'floor',w:1,knee:V.sub(k,hip),yaw:0,toe:0,foot:0});
    }
    const r=F.solve(p);
    for(const key of ARMS) {
      const side=key.endsWith('L')?-1:1,at=points[key],pole=[-.7,-.3,side*.6];
      const q=F.ik(r[key].sh,at,B.upper,B.fore+B.hand*.8,pole);
      p[key]=Object.assign({},p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),B.hand*.8),from:'floor',w:1,elbow:pole,hand:'open',fingers:[1,0,0]});
    }
    p.meta={contacts:points,contactFrame:'floor',planner:'crawl'};return p;
  }

  const mountedGaits = new Set(['scooter','skateboard','crutches','walkerframe']);
  const wholeSupportClip = c => c && mountedGaits.has(c.move) && c.from===undefined && c.to===undefined && !c.lead && !c.sync && !c.mark && !c.upper && !c.take && !c.put && !c.with && !(c.opts && c.opts.inPlace);
  function mountClip(T, S, previous) {
    const tag=T.supports.length,original=S.raw;
    const raw=t=>{const p=original(t);p.props=(p.props||[]).map(it=>Object.assign({},it,{supportId:tag}));return p;};
    const phase=S.phase,begin=S.t0,len=S.t1-S.t0;
    const duration=Math.max(S.cb,Math.ceil(len/S.cb)*S.cb),ramp=Math.min(1,duration/2);
    const clock=t=>{
      const d=clamp(t-begin,0,duration);
      if(d<ramp){const q=d/ramp;return begin+ramp*(2*q*q-q*q*q);}
      if(d>duration-ramp){const q=(d-duration+ramp)/ramp;return begin+duration-ramp+ramp*(q+q*q-q*q*q);}
      return begin+d;
    };
    S.raw=t=>raw(clock(t));S.phase=t=>phase(clock(t));S.t1=begin+duration;
    S.equipment='mount';
    if(!prepareTransfer(S,previous)) {S.raw=original;S.phase=phase;S.t1=begin+len;return false;}
    S.transfer.equipment='mount';
    const ride=S.raw,finish=S.t1,entry=ride(finish),R=F.solve(entry),yaw=S.place.face;
    const target=F.placePose(F.stand({toe:0}),[R.pelvis[0],R.pelvis[2]],yaw);
    target.props=F.complete(entry).props;
    const exit=transferPlan(entry,target,'dismount');exit.equipment='dismount';
    // A board is left beside the feet, never underneath a foot on the floor.
    if(S.move==='scooter'||S.move==='skateboard') {
      const offset=V.rotY([0,0,.22],yaw);
      const q=F.shiftPose(target,offset[0],offset[2]);q.props=target.props;
      Object.assign(exit,transferPlan(entry,q,'dismount'),{equipment:'dismount'});
    }
    S.dismount=exit;S.rideEnd=finish;S.t1+=exit.duration;
    S.raw=t=>t<finish?ride(t):transferPose(exit,t-finish);
    S.supportPlanned=true;
    T.supports.push({id:tag,t0:S.t0,t1:S.t1,before:S.transfer.b.props,after:exit.b.props});
    return true;
  }

  function prepareTransfer(S, previous) {
    const entry=S.raw(S.t0), plan=transferPlan(previous,entry,S.equipment), raw=S.raw, phase=S.phase;
    if(plan.quality.error>.01) {S.contactLimit=plan.quality;return false;}
    S.transfer=plan; S.tau=plan.duration; S.steps=null; S.offsets=null; S.needSettle=false;
    S.t1+=plan.duration;
    // Ease the first beat of the move, returning to its original clock after it.
    const clock=t=>{const d=t-S.t0-plan.duration;return S.t0+(d<=0?0:d<1?2*d*d-d*d*d:d);};
    S.raw=t=>raw(clock(t));
    if(phase) S.phase=t=>phase(clock(t));
    return true;
  }

  /* how the start of a clip meets the stance before it: feet already there (within absorb) are kept there by shifting
     the clip's foot; the others step (one at a time, eased: lift, land), and the blend lasts long enough for them */
  const meanYaw = (st) => st.L.yaw + wrap(st.R.yaw - st.L.yaw) / 2;
  /* the foot's turn on the floor exactly as FIGURE.solve works it out (figure.js footYaw) */
  function footYawOf(P, k) {
    const Lg = P[k], side = k === 'legL' ? -1 : 1, toe = limv(Lg.toe || 0, LIM.toe);
    if (Number.isFinite(Lg.yaw)) return Lg.yaw + side * toe;
    const ry = P.root.yaw || 0, yawH = ry + limv(P.hips.yaw || 0, LIM.hipYaw);
    const planted = Lg.ik && (Lg.from || 'floor') === 'floor' ? clamp(Lg.w === undefined ? 1 : Lg.w) : 0;
    return yawH * (1 - planted) + ry * planted + side * toe;
  }
  /* where the clip's feet are over its first beats (no offsets): when does either foot first move (beats after t0; a
     step must be down by then), and does a foot stay flat and still (it may then be turned in place, rigidly) */
  function footMotion(S) {
    const span = Math.min(S.t1 - S.t0, 4), N = 32, f0 = stanceOf(S.raw(S.t0)), still = { L: true, R: true };
    let free = Infinity;
    for (let i = 1; i <= N; i++) {
      const t = S.t0 + span * i / N, st = stanceOf(S.raw(t));
      for (const f of ['L', 'R']) {
        const moved = Math.hypot(st[f].x - f0[f].x, st[f].z - f0[f].z) > 0.003 || Math.abs(st[f].y - f0[f].y) > 0.003;
        if (moved && free === Infinity) free = span * (i - 1) / N;
        if (Math.hypot(st[f].x - f0[f].x, st[f].z - f0[f].z) > 0.002 || Math.abs(wrap(st[f].yaw - f0[f].yaw)) > 0.01 || Math.abs(st[f].pitch) > 0.03) still[f] = false;
      }
    }
    for (const f of ['L', 'R']) if (Math.abs(f0[f].y - B.ankle) > 0.003) still[f] = false;
    return { free, still };
  }
  function joinStance(T, S, prevPose) {
    const sa = stanceOf(prevPose);
    /* Standing uses the existing foot planner; same-posture floor joins get a contact transfer below. */
    const qa = postureOf(prevPose), qb = postureOf(S.raw(S.t0));
    const standing = (standLike(qa) && standLike(qb)) || (qa === qb && (qa === 'seat' || qa === 'crouch'));
    /* a plain move (no mark, prop or partner) is put where the figure is: standing, its frame slides (a few cm) and turns
       (a few degrees) so its stance's centre and heading are the figure's; in the same low or floor posture (kneeling,
       lying), so its pelvis and its body's line on the floor are */
    if (!wholeSupportClip(S.clip) && (standing || qa === qb) && S.kind === 'move' && !S.use && S.clip && S.clip.mark === undefined && S.clip.align !== false) {
      const s0 = stanceOf(S.raw(S.t0)), lying = qa === 'supine' || qa === 'prone';
      let c0 = null, d = null, dyaw = 0;
      if (!lying && sa.L.down && sa.R.down && s0.L.down && s0.R.down) { c0 = [s0.cx, s0.cz]; d = [sa.cx - s0.cx, sa.cz - s0.cz]; dyaw = wrap(meanYaw(sa) - meanYaw(s0)); }
      else {
        const Ra = F.solve(prevPose), Rb = F.solve(S.raw(S.t0));
        const line = (R, q) => (lying ? Math.atan2(R.neck[2] - R.pelvis[2], R.neck[0] - R.pelvis[0]) : R.yawH);
        c0 = [Rb.pelvis[0], Rb.pelvis[2]]; d = [Ra.pelvis[0] - Rb.pelvis[0], Ra.pelvis[2] - Rb.pelvis[2]]; dyaw = wrap(line(Ra) - line(Rb));
      }
      if (Math.hypot(d[0], d[1]) < (standing ? 0.08 : 0.3) && Math.abs(dyaw) < (standing ? 0.25 : 0.6)) {
        const r = V.rotY([S.place.at[0] - c0[0], 0, S.place.at[1] - c0[1]], dyaw);
        S.place = { at: [c0[0] + r[0] + d[0], c0[1] + r[2] + d[1]], face: S.place.face + dyaw };
        S.aligned = [d[0], d[1], dyaw];
      }
    }
    if(wholeSupportClip(S.clip) && standLike(qa)) {
      if(mountClip(T,S,prevPose)) return;
      T.warnings.push(S.name+': mounting support geometry is out of reach; use an authored entry (FIGURE-PERFORM 12)');
    }
    if (qa === qb && floorPosture(qa) && S.kind === 'move') {
      const previous=T.segs[T.segs.length-1];
      if(previous && !previous._transferStop && !previous.loco && previous.t1-previous.t0>.5) {
        const raw=previous.raw,end=previous.t1,d=.5;
        previous.raw=t=>{const q=clamp((t-end+d)/d);return raw(t<end-d?t:t>=end?end:end-d+d*(q+q*q-q*q*q));};
        previous._transferStop=true;
      }
      if(prepareTransfer(S, prevPose)) {
        if(S.transfer.quality.error>.002 || S.transfer.quality.bend>.0009) T.warnings.push(S.name+' at beat '+S.t0+': floor contact transfer has a constrained bend/reach limit; use an authored entry (FIGURE-PERFORM 12)');
        return;
      }
      T.warnings.push(S.name+' at beat '+S.t0+': floor contacts have no feasible transfer in the available support geometry; retaining the legacy blend, use an authored entry (FIGURE-PERFORM 12)');
    }
    const sb = stanceOf(S.raw(S.t0)), offsets = {}, steps = [];
    let motion = null;
    for (const f of ['L', 'R']) {
      const A = sa[f], Bf = sb[f];
      if (!A.down || !Bf.down) continue;
      const d = Math.hypot(A.x - Bf.x, A.z - Bf.z), dy = wrap(A.yaw - Bf.yaw);
      if (d < 1e-7 && Math.abs(dy) < 1e-7) continue;
      const dp = Math.abs((A.pitch || 0) - (Bf.pitch || 0));   // a foot that changes its pitch steps (it can't roll on a spot it shares)
      if (d < P.absorb && Math.abs(dy) < P.yawAbsorb && dp < 0.03) { offsets[f] = [A.x - Bf.x, A.z - Bf.z, 0]; continue; }
      if (d < P.absorb && Math.abs(dy) < 0.2 && dp < 0.03) {
        /* a foot that stays flat and still through the clip can be turned where it stands: a rigid, constant offset */
        motion = motion || footMotion(S);
        if (motion.still[f]) { offsets[f] = [A.x - Bf.x, A.z - Bf.z, dy]; continue; }
      }
      if (standing) steps.push({ foot: f, d, dy: Math.abs(dy) });
    }
    if (Object.keys(offsets).length) S.offsets = offsets;
    if (!steps.length) return;
    /* the steps (the larger first), each lifted and landed eased, one foot at a time, all down before the clip's own
       feet start to move */
    steps.sort((x, y) => (y.d + 0.1 * y.dy) - (x.d + 0.1 * x.dy));
    motion = motion || footMotion(S);
    const n = steps.length, gap = 0.06, len = S.t1 - S.t0, room = Math.min(len - 0.05, motion.free - 0.06);
    const dur = clamp((room - 0.12 - (n - 1) * gap) / n, 0.28, 0.55);
    if (0.12 + n * 0.4 + (n - 1) * gap > room + 1e-6) { S.needSettle = true; return; }   // no room: the compiler steps first, on the beat
    let t = S.t0 + 0.12;
    for (const st of steps) { st.lift = t; st.land = t + dur; t = st.land + gap; st.liftH = clamp(0.02 + 0.12 * st.d, 0.022, 0.05); }
    S.steps = steps;
    S.tau = Math.min(len, Math.max(S.tau, t - S.t0 + 0.1));
    for (const st of steps) if (st.d > 0.3) T.warnings.push(S.name + ' at beat ' + (S.t0 - T.at) + ': its ' + st.foot + ' foot is ' + st.d.toFixed(2) + ' from where it stands (walkTo there first)');
  }

  /* ================================================================================== the track */
  const KIND = (c) => (c.walkTo !== undefined ? 'walk' : c.stepTo !== undefined ? 'step' : c.turnTo !== undefined ? 'turn' : c.pair ? 'pair' : c.move ? 'move' : c.idle !== undefined ? 'idle' : c.hold !== undefined ? 'hold' : null);
  /* F.track(clips, o): compile a performance. o: {at: the beat the track starts (F.beatPos; clip `at`s count from it),
     downbeat (F.downbeat(b): which beats start bars), start: {at: [x, z], face, holding: [prop names]}, props (an
     F.stageProps registry), seed, size (the figure's style.size: stage units are divided by it), spb (seconds a beat,
     for moves that breathe on opts.t), dress(pose, R, beat) -> props worn every frame (a hat), name, id}.
     Clips (FIGURE-PERFORM.md 2):
       {move, beats | bars | cycles, from, to, lead, sync, offset, opts, mirror, face, take | put | with, prop, upper}
       {pair, role: 'a' | 'b', ...the same}                 one person's half of a pair move (the other track plays the other)
       {walkTo: [x, z], face, speed, cadence}               walk to a mark and stop on it, facing face (default: the way it went)
       {turnTo: heading | [x, z], dir}                      a stepping turn on the spot (to a heading, or to face a point)
       {hold: beats}  {idle: beats}                         stand (breathing) / FIGURE's idle
     Every clip: at (the beat, from o.at, it may not start before), on: 'bar' | 'beat' (default) | false, blend (beats it
     blends in over), name (a label for debug). Returns the track (pose, state, person, segs, marks, end, warnings) */
  F.track = function (clips, o = {}) {
    const size = o.size || 1;
    const T = { name: o.name || 'performer', at: o.at || 0, db: o.downbeat === undefined ? 0 : o.downbeat, size, seed: o.seed || 0, spb: o.spb || 0.434,
      props: o.props || null, dress: o.dress || null, segs: [], marks: [], supports: [], warnings: [], id: o.id };
    const div = (q) => [q[0] / size, q[1] / size];
    const st0 = o.start || {};
    const place0 = { at: div(st0.at || [0, 0]), face: st0.face || 0 };
    const held = new Set(st0.holding || []);
    const claims = {};
    for (const n of held) claims[n] = T.props.claim(n, T, -Infinity, null);
    const standAt = (place, h) => {
      const S = { offsets: null, use: null, carry: carryOf(T, h), clip: null };
      return finishPose(T, S, F.placePose(F.stand({ toe: 0.12 }), place.at, place.face), T.at);
    };
    const startSeg = holdSeg(T, standAt(place0, held), -1e9, T.at, 'start');
    startSeg.endPose = () => startSeg._end || (startSeg._end = startSeg.raw(startSeg.t1));
    T.segs.push(startSeg);
    let cur = { t: T.at, place: place0, seg: startSeg };
    const nextBar = (t) => T.db + 4 * Math.ceil((t - T.db) / 4 - 1e-6);
    const list = clips.map((c, i) => {
      const k = KIND(c);
      if (!k) throw new Error('F.track(' + T.name + '): clip ' + i + ' is none of move, pair, walkTo, turnTo, hold, idle');
      const n = Object.assign({}, c, { kind: k === 'idle' ? 'move' : k, index: i });
      if (k === 'idle') { n.move = 'idle'; if (typeof c.idle === 'number') n.beats = c.idle; }
      if (k === 'hold' && typeof c.hold === 'number') n.beats = c.hold;
      if (Array.isArray(n.to) && (n.to.length !== 2 || !n.to.every(Number.isFinite))) throw new Error('F.track: a travel mark must be [finite x, finite z]');
      if (plannedTravel(n)) n.kind = 'travel';
      else if (Array.isArray(n.to)) throw new Error('F.track: "' + n.move + '": ' + (TRAVEL_LIMITS[n.move] || 'mark travel requires a supported gait without from, lead, sync or opts.inPlace; use walkTo'));
      return n;
    });
    const push = (S, tau) => {
      S.tau = Math.max(0, Math.min(tau, S.t1 - S.t0));
      S.endPose = () => S._end || (S._end = S.raw(S.t1));
      T.segs.push(S);
      cur = Object.assign({}, cur, { t: S.t1, seg: S });
      return S;
    };
    /* where a segment comes to rest when a hold follows it over `tau`: its upper body where the blend's easing stops it
       (FIGURE-PERFORM 3), on its legs where it ended */
    const restOf = (A, tau) => runOn(A, A.t1 + tau / 2);
    const faceTo = (from, q, def) => (Math.hypot(q[0] - from[0], q[1] - from[1]) > 1e-6 ? Math.atan2(q[1] - from[1], q[0] - from[0]) : def);
    /* the pose the clip after a walk or a turn starts in, at its place: the locomotion ends exactly in its stance */
    const entryOf = (c2, place, t) => {
      if (!c2 || !(c2.kind === 'move' || c2.kind === 'pair') || c2.face !== undefined || c2.mark !== undefined) return null;
      const e = clipSeg(T, Object.assign({}, c2), place, t, new Set(held)).raw(t);
      return postureOf(e) === 'stand' ? e : null;   // a clip lying, kneeling, seated or in the air starts from a stand
    };
    /* a bridge (F.BRIDGES): part of a real move that takes the figure up to standing from a posture, or down into one,
       placed where it is. A seated clip's seat is lent to the sit that gets there, so it never pops */
    const bridge = (post, dir, ts, seatPose) => {
      const spec = F.BRIDGES[post] && F.BRIDGES[post][dir];
      if (!spec || !F.moves[spec[0]]) { T.warnings.push('no bridge ' + dir + ' for "' + post + '" at beat ' + (ts - T.at)); return ts; }
      const BS = clipSeg(T, { kind: 'move', move: spec[0], from: spec[1], to: spec[2], name: spec[0] + (dir === 'up' ? ' (up)' : ' (down)') }, cur.place, ts, held);
      BS.bridge = post + ' ' + dir;
      if (post === 'seat' && seatPose) BS.seat = seatPose;
      BS.tau = P.blend;
      joinStance(T, BS, cur.seg.endPose());
      if (BS.needSettle) {
        const t0 = Math.ceil(cur.t - 1e-6), entry = BS.raw(BS.t0);
        const st = turnSeg(T, endOf(cur.seg.endPose()), endOf(entry), t0, { name: 'settle' }, held);
        st.name = 'settle'; push(st, P.blend);
        const BS2 = clipSeg(T, BS.clip, BS.place, Math.ceil(cur.t - 1e-6), held);
        Object.assign(BS2, { bridge: BS.bridge, seat: BS.seat, tau: P.blend });
        joinStance(T, BS2, cur.seg.endPose()); BS2.needSettle = false;
        push(BS2, BS2.tau);
      } else push(BS, BS.tau);
      const last = cur.seg;
      if (last.aligned) cur.place = { at: last.place.at.slice(), face: last.place.face };
      return Math.ceil(cur.t - 1e-6);
    };
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const isTravel = c.kind === 'travel', isMove = c.kind === 'move' || c.kind === 'pair', markPlace = () => ({ at: div(c.mark), face: c.face !== undefined ? c.face : cur.place.face });
      /* postures (FIGURE-PERFORM 3): out of the one the figure is in and into the one the clip starts in, through real
         moves (F.BRIDGES), straight after the clip before; a wait for the clip's beat then comes in its own posture */
      let prevPose = cur.seg.endPose();
      const pa = postureOf(prevPose);
      const faceNow = (isMove || isTravel && !Array.isArray(c.to)) && c.mark === undefined && c.face !== undefined ? { at: cur.place.at, face: c.face } : null;
      const pb = isMove ? postureOf(clipSeg(T, Object.assign({}, c), c.mark !== undefined ? markPlace() : faceNow || cur.place, cur.t, held).raw(cur.t)) : 'stand';
      if (c.bridge !== false && !standLike(pa) && c.kind !== 'hold' && pa !== pb) { bridge(pa, 'up', Math.ceil(cur.t - 1e-6), prevPose); prevPose = cur.seg.endPose(); }
      if (faceNow && Math.abs(wrap(c.face - cur.place.face)) > 1e-3 && standLike(postureOf(prevPose))) {
        /* a move with its own heading: turn there first */
        const t0 = Math.ceil(cur.t - 1e-6), entry = isTravel ? standAt(faceNow, held) : clipSeg(T, Object.assign({}, c), faceNow, t0, held).raw(t0);
        push(turnSeg(T, endOf(prevPose), endOf(standLike(postureOf(entry)) ? entry : standAt(faceNow, held)), t0, {}, held), c.blend !== undefined ? c.blend : P.blend);
        cur.place = faceNow;
        prevPose = cur.seg.endPose();
      }
      if (isMove && c.mark !== undefined) cur.place = markPlace();
      if (c.bridge !== false && isMove && !standLike(pb) && standLike(postureOf(prevPose))) {
        const t0 = Math.ceil(cur.t - 1e-6);
        bridge(pb, 'down', t0, clipSeg(T, Object.assign({}, c), cur.place, t0, held).raw(t0));
        prevPose = cur.seg.endPose();
      }
      let ts = cur.t;
      if (c.at !== undefined) {
        const want = T.at + c.at;
        if (want < ts - 1e-6) T.warnings.push((c.name || c.move || c.pair || c.kind) + ' wants beat ' + c.at + ' but the clips before end at beat ' + (ts - T.at).toFixed(2));
        ts = Math.max(ts, want);
      }
      ts = c.on === 'bar' ? nextBar(ts) : c.on === false ? ts : Math.ceil(ts - 1e-6);
      if (ts > cur.t + 1e-6) { push(holdSeg(T, restOf(cur.seg, 0.5), cur.t, ts, 'wait', new Set(held)), cur.seg.loco ? 0 : 0.5); prevPose = cur.seg.endPose(); }
      if (c.kind === 'walk' || c.kind === 'turn' || c.kind === 'step' || isTravel) {
        const C0 = [stanceOf(prevPose).cx, stanceOf(prevPose).cz];
        let goal;
        if (c.kind === 'walk' || c.kind === 'step' || isTravel) {
          let mark;
          const tr = isTravel ? travelDistance(F.moves[c.move], c.opts) : 0;
          if (isTravel && !Array.isArray(c.to)) {
            const cb = c.opts && c.opts.beats || F.moves[c.move].beats;
            const duration = c.beats || (c.bars ? c.bars * 4 : 0) || (c.cycles || 1) * cb;
            const d = dirXZ(cur.place.face), adv = tr * duration / cb;
            mark = [C0[0] + d[0] * adv, C0[1] + d[1] * adv];
          } else mark = div(isTravel ? c.to : c.kind === 'walk' ? c.walkTo : c.stepTo);
          goal = { at: mark, face: c.face !== undefined ? c.face : c.kind === 'step' ? cur.place.face : faceTo(C0, mark, cur.place.face) + (tr < 0 ? PI : 0) };
          T.marks.push({ at: [mark[0] * size, mark[1] * size], face: goal.face, label: c.name || 'mark ' + (T.marks.length + 1), t: ts, track: T.name });
        } else {
          const tt = c.turnTo;
          goal = { at: cur.place.at, face: Array.isArray(tt) ? faceTo(cur.place.at, div(tt), cur.place.face) : tt };
        }
        const nx = list[i + 1];
        let entry = entryOf(nx, goal, ts);
        if (!entry) entry = standAt(goal, held);
        const start = endOf(prevPose);
        let built = locomotion(T, start, endOf(entry), ts, c, held);
        /* the stance is the same whenever the next clip starts; its upper body is the one it has where the walk ends */
        const tEnd = built.length ? built[built.length - 1].t1 : ts;
        const entry2 = entryOf(nx, goal, tEnd);
        if (entry2) built = locomotion(T, start, endOf(entry2), ts, c, held);
        built.forEach((S, j) => push(S, j === 0 ? (c.blend !== undefined ? c.blend : P.blend) : 0));
        const travel = built.find(S => S.kind === 'travel');
        if (travel && travel.use) {
          const n = travel.use.name;
          if (c.take) { held.add(n); claims[n] = T.props.claim(n, T, travel.t0, travel); }
          if (c.put) { if (claims[n]) claims[n].close(travel.t1, travel); else { const cl = T.props.claim(n, T, travel.t0, travel); cl.close(travel.t1, travel); } held.delete(n); delete claims[n]; }
          if (c.with && !held.has(n)) { const cl = T.props.claim(n, T, travel.t0, travel); cl.close(travel.t1, travel); }
        }
        cur.place = goal;
        continue;
      }
      if (c.kind === 'hold') {
        const hb = c.blend !== undefined ? c.blend : 0.5;
        push(holdSeg(T, restOf(cur.seg, hb), ts, ts + (c.beats || 1), c.name || 'hold', new Set(held)), hb);
        continue;
      }
      /* a move or a pair move, at the current place (or at its own mark: the feet step there, within a step or two) */
      let S = clipSeg(T, c, cur.place, ts, held);
      S.tau = c.blend !== undefined ? c.blend : P.blend;
      if (S.M.travel && !S.M.pair && !wholeSupportClip(c) && !plannedCrawlClip(c) && !(c.opts && c.opts.inPlace)) T.warnings.push(S.name + ' at beat ' + (ts - T.at) + ': "' + S.move + '": ' + (TRAVEL_LIMITS[S.move] || 'phase-cut travelling clips have no stance plan; use {move: "' + S.move + '", beats: n} or {move: "' + S.move + '", to: [x, z]}') + ' (FIGURE-PERFORM 4)');
      joinStance(T, S, prevPose);
      if (S.needSettle) {
        /* its feet move before stance steps could land in its blend: step into its stance first (flat steps, on the beat) */
        const t0 = Math.ceil(cur.t - 1e-6), entry = clipSeg(T, Object.assign({}, c), S.place, t0, held).raw(t0);
        const st = turnSeg(T, endOf(prevPose), endOf(entry), t0, { name: 'settle' }, held);
        st.name = 'settle'; push(st, P.blend);
        S = clipSeg(T, c, S.place, Math.max(ts, Math.ceil(cur.t - 1e-6)), held);
        S.tau = c.blend !== undefined ? c.blend : P.blend;
        joinStance(T, S, cur.seg.endPose());
        if (S.needSettle) { S.needSettle = false; T.warnings.push(S.name + ' at beat ' + (S.t0 - T.at) + ': its feet move before its stance could be stepped into'); }
      }
      push(S, S.tau);
      if (S.aligned && S.kind === 'move') cur.place = { at: S.place.at.slice(), face: S.place.face };
      if (S.use) {
        const n = S.use.name;
        if (c.take) { held.add(n); claims[n] = T.props.claim(n, T, S.t0, S); }
        if (c.put) { if (claims[n]) claims[n].close(S.t1, S); else { const cl = T.props.claim(n, T, S.t0, S); cl.close(S.t1, S); } held.delete(n); delete claims[n]; }
        if (c.with && !held.has(n)) { const cl = T.props.claim(n, T, S.t0, S); cl.close(S.t1, S); }
      }
      if (S.M.travel && !(c.opts && c.opts.inPlace)) {
        const tr = typeof S.M.travel === 'function' ? S.M.travel(c.opts || {}) : S.M.travel, adv = tr * (S.phase(S.t1) - S.phase(S.t0));
        const d = dirXZ(cur.place.face);
        cur.place = S.supportPlanned ? {at:[S.dismount.b.root.x,S.dismount.b.root.z],face:S.place.face} : { at: [cur.place.at[0] + d[0] * adv, cur.place.at[1] + d[1] * adv], face: cur.place.face };
      }
    }
    T.end = cur.t;
    T.place = cur.place;
    /* the last clip carries on (a loop loops, a clamped clip holds), and so does whatever prop it has */
    const lastSeg = T.segs[T.segs.length - 1];
    if (T.props) for (const cl of T.props.claims) if (cl.track === T && (cl.segEnd === lastSeg || cl.t1 >= T.end - 1e-9)) cl.t1 = Infinity;
    /* ---- evaluation */
    const segs = T.segs;
    T.segAt = (t) => {
      let lo = 0, hi = segs.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (segs[mid].t0 <= t) lo = mid; else hi = mid - 1; }
      return lo;
    };
    T.raw = (t) => {
      const k = T.segAt(t), S = segs[k];
      return k > 0 && S.tau > 0 && t < S.t0 + S.tau ? transitionPose(segs[k - 1], S, t) : S.raw(t);
    };
    /* track.pose(beat): the pose at a beat position (F.beatPos), on the stage frame (units / size) */
    T.pose = (t) => {
      let p = T.raw(t);
      for(const support of T.supports) if(t<support.t0 || t>=support.t1) {
        p=clone(p);p.props=(p.props||[]).filter(it=>it.supportId!==support.id).concat(t<support.t0?support.before:support.after);
      }
      const S = segs[T.segAt(t)], c = S.clip;
      if (c && (c.look != null || c.point)) {
        if (!F.aim) throw new Error('track attention requires aim.js');
        const resolve = target => {
          if (typeof target === 'string') {
            if (!Object.prototype.hasOwnProperty.call(o.targets || {}, target))
              throw new Error('Unknown attention target: ' + target);
            target = o.targets[target];
          }
          const value = typeof target === 'function' ? target(t) : target;
          if (!Array.isArray(value) || value.length !== 3 || !value.every(Number.isFinite))
            throw new TypeError('Track attention target must resolve to [x,y,z]');
          return value.map(v => v / size);
        };
        p = F.aim(() => p, {
          look: c.look == null ? null : () => resolve(c.look),
          point: c.point ? { ...c.point, target: () => resolve(c.point.target) } : null,
          from: S.t0, to: S.t1,
          ease: c.aimEase === undefined ? 0.5 : c.aimEase,
          weight: c.aimWeight === undefined ? 1 : c.aimWeight,
          body: c.aimBody === undefined ? 1 : c.aimBody
        })(0, { beat: t });
      }
      if (T.dress) {
        const extra = T.dress(p, F.solve(p), t);
        if (extra && extra.length) p = Object.assign({}, F.complete(p), { props: (F.complete(p).props || []).concat(extra) });
      }
      return p;
    };
    T.state = (t) => {
      const pose = T.pose(t), k = T.segAt(t), S = segs[k];
      return { pose, at: [pose.root.x * size, 0, pose.root.z * size], face: 0, size, follow: true, seg: S, clip: S.name, blending: k > 0 && t < S.t0 + S.tau };
    };
    /* a person for F.drawCrowd and F.crowdCheck: travel and pin keep F.crowdRelax off it */
    T.person = (style, extra = {}) => {
      const st = typeof style === 'string' ? Object.assign({}, F.LOOKS[style]) : Array.isArray(style) ? Object.assign({}, F.LOOKS[style[0]] || style[0], style[1] || {}) : Object.assign({}, style || {});
      if (size !== 1) st.size = size;
      return Object.assign({ i: T.id === undefined ? 700 : T.id, x: 0, y: 0, z: 0, face: 0, seed: T.seed, style: st, travel: true, pin: true, track: T,
        act: (bp) => ({ pose: T.pose(bp), follow: true }) }, extra);
    };
    T.timeline = () => segs.slice(1).map((S) => ({ kind: S.kind, name: S.name, from: +(S.t0 - T.at).toFixed(3), to: +(S.t1 - T.at).toFixed(3), blend: +S.tau.toFixed(3),
      transfer: S.transfer ? { order:S.transfer.order.slice(), beats:S.transfer.duration, quality:S.transfer.quality } : null, motionFrom:S.transfer ? S.t0+S.tau-T.at : S.t0-T.at, dismountFrom:S.dismount ? S.rideEnd-T.at : null,
      steps: S.steps ? S.steps.length : 0, absorbed: S.offsets ? Object.keys(S.offsets).join('') : '', place: S.place ? [+(S.place.at[0] * size).toFixed(3), +(S.place.at[1] * size).toFixed(3), +S.place.face.toFixed(3)] : null }));
    return T;
  };
  /* a walk (or turn) from a stance to another: [turn on the spot to face the way] + walk + [turn to the end heading] */
  function locomotion(T, start, end, t0, c, held) {
    const C0 = [start.stance.cx, start.stance.cz], C1 = [end.stance.cx, end.stance.cz], D = Math.hypot(C1[0] - C0[0], C1[1] - C0[1]);
    const out = [];
    const sameStance = ['L', 'R'].every((f) => Math.hypot(start.stance[f].x - end.stance[f].x, start.stance[f].z - end.stance[f].z) < 1e-4 && Math.abs(wrap(start.stance[f].yaw - end.stance[f].yaw)) < 1e-3);
    /* a turn, a shuffle (stepTo) or a mark closer than a walk's first step: flat steps, not a walk */
    if (c.kind === 'turn' || c.kind === 'step' || c.kind !== 'travel' && D < 0.22 || D < 1e-6) {
      if (sameStance && Math.abs(wrap(end.yaw - start.yaw)) < 1e-3) return out;
      out.push(turnSeg(T, start, end, t0, c, held));
      return out;
    }
    const phi = Math.atan2(C1[1] - C0[1], C1[0] - C0[0]) + (c.kind === 'travel' && travelDistance(F.moves[c.move], c.opts) < 0 ? PI : 0);
    const waypoint = (C, yaw) => {
      const S = { offsets: null, use: null, carry: carryOf(T, held), clip: null };
      return endOf(finishPose(T, S, F.placePose(F.stand({ toe: 0 }), C, yaw), t0));
    };
    let s = start, t = t0;
    if (Math.abs(wrap(phi - start.yaw)) > P.turnFirst) {
      const wp = waypoint(C0, phi), S = turnSeg(T, s, wp, t, c, held);
      out.push(S); s = wp; t = S.t1;
    }
    let e = end;
    if (Math.abs(wrap(end.yaw - phi)) > P.turnFirst) e = waypoint(C1, phi);
    const Wk = c.kind === 'travel' ? travelSeg(T, s, e, t, c, held) : walkSeg(T, s, e, t, c, held);
    out.push(Wk);
    if (e !== end) {
      const actual = c.kind === 'travel' ? endOf(Wk.raw(Wk.t1)) : e;
      const target = c.kind === 'travel' && c.take ? endOf(layer(end.pose, turnAbout(actual.pose, end.yaw - actual.yaw))) : end;
      out.push(turnSeg(T, actual, target, Wk.t1, c, held));
    }
    return out;
  }

  /* ================================================================================== helpers for scenes */
  /* F.pairMarks(name, centre, face, opts): where the two people of a pair move stand so its contacts meet: A at centre -
     gap/2 along face, facing face; B at centre + gap/2, facing back. {gap, a: {at, face}, b: {at, face}} */
  F.pairMarks = function (name, centre, face, opts) {
    const gap = F.pairGap(name, opts), d = dirXZ(face || 0);
    return { gap, a: { at: [centre[0] - d[0] * gap / 2, centre[1] - d[1] * gap / 2], face: face || 0 }, b: { at: [centre[0] + d[0] * gap / 2, centre[1] + d[1] * gap / 2], face: (face || 0) + PI } };
  };
  /* F.standFor(move, target, face, o): the place [x, z] to stand, facing face, so that the move's prop (o.index, 0) at
     phase o.phase (0) is over the stage point target ([x, z] or [x, y, z]) */
  F.standFor = function (move, target, face, o = {}) {
    const p = F.pose(move, o.phase || 0, o.opts || {}), prop = (p.props || [])[o.index || 0];
    const source = prop && (prop.piece ? F.propItems(prop).find(q => {
      const point = q[F.propPoints(q, true)[0]];
      return (!q.frame || q.frame === 'floor') && Array.isArray(point) && typeof point[0] === 'number';
    }) : prop);
    const it = source && prop.piece ? {...source, at:source[F.propPoints(source, true)[0]]} : source;
    if (!it || !Array.isArray(it.at) || typeof it.at[0] !== 'number') throw new Error('F.standFor: "' + move + '" has no floor-frame prop ' + (o.index || 0));
    const c = Math.cos(face || 0), s = Math.sin(face || 0), tz = target.length === 3 ? target[2] : target[1];
    return [target[0] - (c * it.at[0] - s * it.at[2]), tz - (s * it.at[0] + c * it.at[2])];
  };
  /* F.trackMeet(a, b, name, beat0, o): the meet contacts (spec.meet) of a pair move played by tracks a (role 'a') and b
     from beat0, measured on the stage between their real poses: [{a, b, from, to, worst, at, tol, ok}] */
  F.trackMeet = function (ta, tb, name, beat0, o = {}) {
    const M = F.moves[name], out = [], n = o.samples || 48;
    for (const m of (M && M.meet) || []) {
      const span = m.to >= m.from ? m.to - m.from : m.to + 1 - m.from, k = Math.max(2, Math.ceil(span * n));
      let worst = 0, at = m.from;
      for (let i = 0; i <= k; i++) {
        const u = m.from + span * i / k, t = beat0 + u * M.beats;
        const pa = F.pairJoint(F.solve(ta.pose(t)), m.a), pb = F.pairJoint(F.solve(tb.pose(t)), m.b);
        const d = Math.abs(V.len(V.sub(pa, pb)) - (m.off || 0));
        if (d > worst) { worst = d; at = +u.toFixed(3); }
      }
      const tol = m.tol === undefined ? 0.035 : m.tol;
      out.push({ a: m.a, b: m.b, from: m.from, to: m.to, worst, at, tol, ok: worst <= tol, why: m.why || '' });
    }
    return out;
  };
  /* for the checker: the segments' plans, the pure helpers */
  F.performInternals = { walkPlan, turnPlan, footEval, stanceOf, mix, transitionPose, hermite, keepReach, transferPlan, transferPose, transferTime };
})();
