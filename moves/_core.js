/* ============================================================================
   MOVES: named, reusable actions for engine-v2 figures (the moves runtime).
   ----------------------------------------------------------------------------
   A move is a function that returns ordinary engine-v2 performance segments, so a
   scene writes one line per action and the moves chain like any other segments:

     perf: MOVES.seq(
       MOVES.sneak({ to: [2, 9] }),
       MOVES.takeCover({ spot }),
       MOVES.peek({ dur: 1.4 }),
     )

   Pieces:
   - MOVES.def(name, meta, factory): registers a move. meta = { group, call, params }
     (used for MOVES.md and the catalog). The factory returns a segment, an array of
     segments, or (two-person moves) { <actorName>: segment(s), ... }.
   - Act: a keyed segment whose keys, steps and root motion are BUILT AT BEGIN TIME from
     the live actor (where it stands, where its feet are, where the other actor is), so
     a move works from wherever the previous one left the body. It wraps engine-v2's
     SEG.keys, so feet are planted by construction and every channel goes through the
     same springs (overlap, follow-through).
   - Two-person moves: the lead's segment publishes a cue when it begins; the partner's
     segment starts on that cue (its start time is the lead's), so they stay in sync
     whatever came before.
   - The weapon layer (carry): if the actor carries a rifle or pistol prop, every MOVES
     segment puts the hands on the weapon and points it (low ready, aim, or a pose the
     move supplies), with smoothed raises, recoil and muzzle flash timing. Moves can
     free either hand.
   - The move log: every move records [t0, t1] per actor in W.moveLog (for review strips
     and the catalog).
   Nothing in engine/ is changed. Deterministic: no randomness except seeded values.
   ========================================================================== */
(function () {
  'use strict';
  const FIG = window.FIG, SEG = FIG.SEG, V = FIG.V, EASE = FIG.EASE;
  const { clamp, lerp, smooth } = window.SE;
  const TAU = Math.PI * 2;
  const M = {};
  M.V = V; M.EASE = EASE; M.clamp = clamp; M.lerp = lerp; M.smooth = smooth; M.TAU = TAU;
  M.list = [];
  let nextId = 1;

  /* ---------------- registry ---------------- */
  M.def = function (name, meta, factory) {
    M.list.push(Object.assign({ name }, meta || {}));
    M[name] = function (o) {
      o = o || {};
      const out = factory(o);
      const id = nextId++;
      const tag = (s) => { if (s && s.begin) s.mv = { id, name, label: o.label || name }; return s; };
      if (Array.isArray(out)) out.forEach(tag);
      else if (out && out.begin) tag(out);
      else if (out && typeof out === 'object') for (const k in out) { const v = out[k]; if (Array.isArray(v)) v.forEach(tag); else tag(v); }
      return out;
    };
  };
  /* flatten moves (and arrays of them) into one performance list */
  M.seq = function () {
    const out = [];
    const put = (x) => { if (!x) return; if (Array.isArray(x)) x.forEach(put); else out.push(x); };
    for (const a of arguments) put(a);
    return out;
  };
  M.logBegin = function (seg, A, t) {
    const W = seg.world; if (!W || !seg.mv) return;
    W.moveLog = W.moveLog || [];
    let e = W.moveLog.find((q) => q.id === seg.mv.id && q.actor === A.name);
    if (!e) { e = { id: seg.mv.id, name: seg.mv.name, label: seg.mv.label, actor: A.name, t0: t, t1: seg.end || t, segs: [] }; W.moveLog.push(e); }
    e.segs.push(seg);
    e.t0 = Math.min(e.t0, t);
  };
  /* after the run, a move's end = the latest end of its segments */
  M.closeLog = function (W) {
    for (const e of W.moveLog || []) { e.t1 = Math.max(e.t0, ...e.segs.map((s) => (isFinite(s.end) ? s.end : e.t0))); delete e.segs; }
    return W.moveLog || [];
  };

  /* ---------------- small helpers ---------------- */
  M.plantAt = (foot, t) => { let p = foot.p0; for (const s of foot.steps) { if (s.t0 <= t) p = s.to; else break; } return p; };
  M.frame = V.headingFrame;
  M.up = (p, k) => [p[0], p[1] + k, p[2]];
  M.xz = (p) => [p[0], p.length === 2 ? p[1] : p[2]];
  /* a world point in the actor's CURRENT heading frame: f forward, y above the ground under the root, s right */
  M.fp = (A, f, y, s) => { const fr = V.headingFrame(A.root.th); const x = A.root.x + fr.F[0] * f + fr.R[0] * (s || 0), z = A.root.z + fr.F[2] * f + fr.R[2] * (s || 0); return [x, A.ground(A.root.x, A.root.z) + y, z]; };
  /* a point in the chest frame of the last skeleton (forward, right, up), metres */
  M.cp = (A, f, r, u) => { const S = A.skel; return V.madd(V.madd(V.madd(S.chest, S.fc.F, f), S.fc.R, r), S.fc.U, u); };
  /* the live skeleton of another actor */
  M.sk = (W, name) => { const A = W && W.get(name); return A && A.skel; };

  /* ---------------- poses (scalar channels, scaled by the body) ---------------- */
  const P = {};
  P.stand = (B, x) => Object.assign({ pf: 0, ps: 0, ph: B.stand, pyaw: 0, pitch: 0.03 + B.stoop * 0.5, roll: 0, bend: 0.04 + B.stoop, side: 0, twist: 0,
    nod: 0.04 - B.stoop * 0.6, turn: 0, tilt: 0, shrugL: 0, shrugR: 0,
    lFlex: 0.06, lAbd: 0.1, lElb: 0.22, lTw: 0, rFlex: 0.06, rAbd: 0.1, rElb: 0.22, rTw: 0, lWr: 0, rWr: 0, lIK: 0, rIK: 0, lookW: 0 }, x || {});
  P.guard = (B, x) => P.stand(B, Object.assign({ ph: B.stand - 0.06, pitch: 0.12, bend: 0.12, nod: 0.12, lFlex: 0.95, lAbd: 0.25, lElb: 2.05, rFlex: 0.75, rAbd: 0.22, rElb: 2.15 }, x || {}));
  /* a crouch: k = 0 standing .. 1 deep. Hips go back as they drop, the chest leans over the feet */
  P.crouch = (B, k, x) => P.stand(B, Object.assign({ ph: B.stand - k * 0.3 * B.H, pf: -k * 0.08 * B.H / 1.72, pitch: 0.06 + 0.42 * k, bend: 0.06 + 0.26 * k, nod: 0.04 - 0.5 * k }, x || {}));
  /* kneeling on the right knee (left foot forward): ph is the pelvis height */
  P.kneel = (B, x) => P.stand(B, Object.assign({ ph: 0.29 * B.H, pf: 0.1, pitch: 0.12, bend: 0.14, nod: 0.06, lFlex: 0.5, lElb: 0.9, rFlex: 0.2, rElb: 0.5 }, x || {}));
  P.prone = (B, x) => P.stand(B, Object.assign({ ph: 0.075 * B.H, pitch: 1.5, bend: 0.06, nod: -1.05, lFlex: 2.4, lAbd: 0.45, lElb: 1.9, rFlex: 2.4, rAbd: 0.45, rElb: 1.9 }, x || {}));
  M.P = P;

  /* ---------------- the context a move is built in ---------------- */
  M.ctx = function (A, t, W) {
    const B = A.B, H = B.H, th0 = A.root.th, fr = V.headingFrame(th0), x0 = A.root.x, z0 = A.root.z;
    const X = { A, B, H, W, t0: t, th0, fr, x0, z0, c0: Object.assign({}, A.chan), S0: A.skel, gy: A.ground(x0, z0) };
    /* world point from the action frame: f forward, s right, y above the ground there */
    X.pt = (f, s, y) => { const x = x0 + fr.F[0] * f + fr.R[0] * (s || 0), z = z0 + fr.F[2] * f + fr.R[2] * (s || 0); return [x, A.ground(x, z) + (y || 0), z]; };
    /* world (x, z) -> action frame [f, s] */
    X.local = (p) => { const q = M.xz(p); const dx = q[0] - x0, dz = q[1] - z0; return [dx * fr.F[0] + dz * fr.F[2], dx * fr.R[0] + dz * fr.R[2]]; };
    X.headingTo = (p) => { const q = M.xz(p); return Math.atan2(q[1] - z0, q[0] - x0); };
    X.rel = (th) => V.angDiff(th0, th);                       // world heading -> relative
    X.plants = [0, 1].map((i) => { const p = M.plantAt(A.feet[i], t); const l = X.local([p.x, p.z]); return { f: l[0], s: l[1], th: V.angDiff(th0, p.th), p }; });
    X.get = (n) => W && W.get(n);
    X.mx = M.mx(A);
    return X;
  };
  /* action-frame (f, s) of a relative heading d: forward and right unit vectors */
  M.axes = (d) => ({ F: [Math.cos(d), -Math.sin(d)], R: [Math.sin(d), Math.cos(d)] });

  /* ---------------- segments ---------------- */
  /* Act: keys/steps/root built at begin by build(X) -> spec
     spec = { keys, steps, root, dur, breathe, breatheFrom, breathT, over,
              post(c, tl, A, t)  procedural layer on top of the keys,
              wpn  weapon behaviour (object or fn(tl, A, t)), see carry,
              begin(A, t) } */
  class Act {
    constructor(o, build) { this.o = o || {}; this._t = this.o.t; this.build = build; this.link = null; this.lead = null; }
    get t() { return this.link ? (this.link.t0 !== undefined ? this.link.t0 : Infinity) : this._t; }
    begin(A, t) {
      const W = this.world;
      const X = M.ctx(A, t, W);
      if (this.link) { X.link = this.link; X.leadA = this.link.A; X.LX = this.link.X; X.tLead = this.link.t0; }
      if (this.lead) { this.lead.t0 = t; this.lead.A = A; this.lead.X = X; }
      const sp = this.build(X) || {};
      this.sp = sp; this.X = X;
      const k = new SEG.keys({ keys: sp.keys || [], steps: sp.steps || [], root: sp.root, dur: sp.dur, breathe: sp.breathe, breatheFrom: sp.breatheFrom, breathT: sp.breathT, over: sp.over });
      k.world = W; k.begin(A, t);
      this.k = k;
      this.end = sp.dur !== undefined ? t + sp.dur : k.end;
      if (sp.begin) sp.begin(A, t, X);
      M.logBegin(this, A, t);
    }
    eval(A, t) {
      const tl = t - this.k.tb;
      const c = this.k.eval(A, t);
      if (this.sp.post) this.sp.post(c, tl, A, t);
      M.carry(A, c, t, this);
      if (this.sp.after) this.sp.after(c, tl, A, t);
      return c;
    }
    get wpn() { return this.sp ? this.sp.wpn : undefined; }
  }
  M.Act = Act;
  M.act = (o, build) => new Act(o, build);

  /* a core engine segment (move, turn, hold) wrapped so it logs and carries the weapon */
  class Wrap {
    constructor(core, o) { this.core = core; this.o = core.o; this._o = o || {}; this.pre = null; }
    get t() { return this.core.t; }
    begin(A, t) { if (this.pre) this.pre(A, t, this); this.core.world = this.world; this.core.begin(A, t); this.end = this.core.end; M.logBegin(this, A, t); }
    eval(A, t) { const c = this.core.eval(A, t); if (this._o.post) this._o.post(c, t - this.core.tb, A, t); M.carry(A, c, t, this); return c; }
    get wpn() { return this._o.wpn; }
  }
  M.Wrap = Wrap;
  /* walk or run along a path (engine gait): o = { to:[x,z] | path:[[x,z]...], speed, accel, decel, stop, cadence, crouch, lean, arms, lift, over, wpn } */
  M.walk = (o) => { const so = Object.assign({}, o, { type: 'move', path: o.path || [o.to] }); delete so.to; return new Wrap(new SEG.move(so), o); };
  /* turn in place to a heading or to face a point: o = { to: th | [x,z], by, dur } */
  M.turnTo = (o) => {
    const so = Object.assign({}, o, { type: 'turn' });
    const w = new Wrap(new SEG.turn(so), o);
    if (Array.isArray(o.to)) w.pre = (A) => { const q = M.xz(o.to); so.to = Math.atan2(q[1] - A.root.z, q[0] - A.root.x); };
    return w;
  };
  /* stand (or keep the pose) with breathing: o = { dur, pose, keep, sway, over } */
  M.idle = (o) => new Wrap(new SEG.hold(Object.assign({ type: 'hold' }, o)), o);

  /* ---------------- two-person moves ---------------- */
  /* const L = M.link(); lead segment: M.lead(L, seg); partner: M.follow(L, seg)
     The partner's segment starts at the lead's start time (scene time), whatever it was doing. */
  M.link = () => ({ t0: undefined, A: null, X: null });
  M.lead = (L, seg) => { seg.lead = L; return seg; };
  M.follow = (L, seg) => { seg.link = L; return seg; };

  /* ---------------- keyed walking in any direction ---------------- */
  /* Alternating steps carrying the feet under a root that moves along rootAt(tl) -> [f, s, dth]
     (action frame). n steps between t0 and t1 (local times). Returns { steps, root, bob(tl) }. */
  M.gaitSteps = function (X, rootAt, t0, t1, n, o) {
    o = o || {};
    const w = X.B.stanceHalf * (o.width || 1);
    const steps = [], T = (t1 - t0) / n, sw = T * (o.swing || 0.85);
    const a = rootAt(t0), b = rootAt(t1);
    const mv = [b[0] - a[0], b[1] - a[1]];
    const proj = X.plants.map((p) => (p.f - a[0]) * mv[0] + (p.s - a[1]) * mv[1]);
    let i = o.first !== undefined ? o.first : (proj[0] <= proj[1] ? 0 : 1);
    for (let k = 0; k < n; k++) {
      const ts = t0 + k * T, te = ts + sw;
      const last = k >= n - 2;
      const r = rootAt(last ? t1 : Math.min(te + T * (o.lead === undefined ? 0.35 : o.lead), t1));
      const sd = i ? 1 : -1, ax = M.axes(r[2]);
      steps.push({ foot: i, t0: ts, t1: last ? Math.max(te, ts + 0.12) : te, to: [r[0] + ax.R[0] * sd * w, r[1] + ax.R[1] * sd * w], th: r[2] - sd * 0.07,
        lift: o.lift === undefined ? 0.045 : o.lift, pOff: o.pOff === undefined ? 0.35 : o.pOff, pStrike: o.pStrike === undefined ? -0.12 : o.pStrike });
      i = 1 - i;
    }
    const root = [];
    const dt = 0.05;
    for (let tl = t0; tl <= t1 + 1e-6; tl += dt) { const r = rootAt(tl); root.push({ t: tl, f: r[0], s: r[1], th: r[2], e: 'lin' }); }
    if (t0 > 0) root.unshift({ t: t0, f: a[0], s: a[1], th: a[2], e: 'lin' });
    const bob = (tl) => {
      for (const s of steps) if (tl >= s.t0 && tl <= s.t1) return Math.sin(Math.PI * (tl - s.t0) / (s.t1 - s.t0));
      return 0;
    };
    return { steps, root, bob };
  };
  /* a straight root path from [f0,s0,th0] to [f1,s1,th1] with easing */
  M.line = (p0, p1, t0, t1, ease) => (tl) => { const u = (EASE[ease || 'io'])(clamp((tl - t0) / Math.max(t1 - t0, 1e-6), 0, 1)); return [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u), lerp(p0[2] || 0, p1[2] || 0, u)]; };

  /* ======================================================================
     THE WEAPON LAYER (carry)
     ----------------------------------------------------------------------
     A.mx holds the weapon state: kit ('rifle' | 'pistol' | null), mode ('low' | 'aim' |
     'free' | 'back'), the aim point, recoil shot times, the magazine state and the
     smoothed hold. The prop reads it; every MOVES segment updates it.
     A segment's wpn (object or fn(tl, A, t)) may set:
       mode, at (world point), left: false (move owns the left hand), right: false,
       pose(A, S) -> {O, d} (a custom hold: grip origin and barrel direction), mag, shots.
     ==================================================================== */
  M.mx = function (A) {
    if (!A.mx) {
      const it = (A.items || []).find((q) => q && q.weapon);
      A.mx = { kit: it ? it.weapon : null, item: it || null, mode: it ? (A.o.weaponMode || 'low') : null, at: null,
        Ol: null, dl: null, vO: [0, 0, 0], vD: [0, 0, 0], wR: 0, wL: 0, shots: [], mag: 'in', drops: [], O: null, d: null, u: null };
    }
    return A.mx;
  };
  const UPV = [0, 1, 0];
  M.upPerp = (d) => { const u = V.sub(UPV, V.mul(d, d[1])); const l = V.len(u); return l > 1e-4 ? V.mul(u, 1 / l) : [1, 0, 0]; };
  /* rifle coordinates (metres, along the bore from the butt, up) */
  M.RIFLE = { grip: [0.27, -0.1], fore: [0.6, -0.065], well: [0.44, -0.11], len: 0.98 };
  M.rp = (O, d, u, q) => V.madd(V.madd(O, d, q[0]), u, q[1]);
  /* standard holds -> { O, d } in world space */
  function holdPose(A, S, mx, mode, at) {
    const H = A.B.H, fc = S.fc, fr = V.headingFrame(A.root.th);
    if (mx.kit === 'rifle') {
      if (mode === 'aim') {
        const O = V.madd(V.madd(V.madd(S.shR, fc.R, -0.03 * H), fc.U, 0.016 * H), fc.F, 0.012 * H);
        const d = at ? V.norm(V.sub(at, O)) : V.norm([fr.F[0], -0.02, fr.F[2]]);
        return { O, d };
      }
      // low ready: butt under the right arm, muzzle forward, down and a little across the body
      const O = V.madd(V.madd(V.madd(S.shR, fc.U, -0.07 * H), fc.F, 0.012 * H), fc.R, -0.01 * H);
      const d = V.norm(V.add(V.add(V.mul(fr.F, 0.8), V.mul(fr.R, -0.2)), [0, -0.62, 0]));
      return { O, d };
    }
    // pistol: O is the grip
    if (mode === 'aim' || mode === 'aim1') {
      const eye = V.madd(S.head, [0, 1, 0], 0.01 * H);
      const d = at ? V.norm(V.sub(at, eye)) : V.norm([fr.F[0], 0, fr.F[2]]);
      const reach = (mode === 'aim1' ? 0.36 : 0.33) * H;
      const base = mode === 'aim1' ? V.madd(S.shR, [0, 1, 0], 0.02 * H) : V.madd(V.vlerp(S.shL, S.shR, 0.62), [0, 1, 0], 0.035 * H);
      const O = V.madd(base, d, reach);
      return { O, d };
    }
    // low: the gun in the hanging right hand, pointing down and forward
    const O = V.madd(V.madd(V.madd(S.pel, fc.R, 0.15 * H), fc.F, 0.06 * H), [0, 1, 0], -0.02 * H);
    const d = V.norm(V.add(V.mul(fr.F, 0.55), [0, -0.83, 0]));
    return { O, d };
  }
  M.holdPose = holdPose;
  /* recoil envelope: fast attack, short decay, summed over shots */
  M.kickAt = (shots, t, tau) => { let k = 0; for (const ts of shots) { const u = t - ts; if (u >= 0 && u < 0.8) k += (1 - Math.exp(-u / 0.008)) * Math.exp(-u / (tau || 0.07)); } return k; };
  M.carry = function (A, c, t, seg) {
    const mx = M.mx(A);
    if (!mx.kit || !A.skel) return c;
    const S = A.skel, H = A.B.H, dt = A.dt;
    let w = seg && seg.wpn;
    if (typeof w === 'function') w = w(t - (seg.k ? seg.k.tb : (seg.core ? seg.core.tb : t)), A, t);
    w = w || {};
    if (w.mode) mx.mode = w.mode;
    if (w.at !== undefined) mx.at = w.at;
    if (w.mag) mx.mag = w.mag;
    const mode = mx.mode;
    if (mode === 'back') { mx.wR = 0; mx.wL = 0; mx.O = null; return c; }
    // target hold, in the body's frame (so smoothing doesn't lag a walking body)
    const tgt = w.pose ? w.pose(A, S) : holdPose(A, S, mx, mode === 'free' ? 'low' : mode, mx.at);
    const fr = V.headingFrame(A.root.th), base = S.chest;
    const toL = (p) => { const q = V.sub(p, base); return [V.dot(q, fr.F), V.dot(q, fr.R), q[1]]; };
    const dL = (d) => [V.dot(d, fr.F), V.dot(d, fr.R), d[1]];
    const Ot = toL(tgt.O), Dt = dL(tgt.d);
    if (!mx.Ol) { mx.Ol = Ot.slice(); mx.dl = Dt.slice(); }
    const hz = w.hz || 2.6, om = TAU * hz;
    for (let s = 0; s < 2; s++) {
      const h = dt / 2;
      for (let i = 0; i < 3; i++) {
        const a = om * om * (Ot[i] - mx.Ol[i]) - 2 * om * mx.vO[i]; mx.vO[i] += a * h; mx.Ol[i] += mx.vO[i] * h;
        const b = om * om * (Dt[i] - mx.dl[i]) - 2 * om * mx.vD[i]; mx.vD[i] += b * h; mx.dl[i] += mx.vD[i] * h;
      }
    }
    let O = V.add(base, V.add(V.add(V.mul(fr.F, mx.Ol[0]), V.mul(fr.R, mx.Ol[1])), [0, mx.Ol[2], 0]));
    let d = V.norm(V.add(V.add(V.mul(fr.F, mx.dl[0]), V.mul(fr.R, mx.dl[1])), [0, mx.dl[2], 0]));
    // recoil: the muzzle climbs, the hold comes back, the body rocks (the springs soften it)
    if (w.shots) for (const s of w.shots) if (mx.shots.indexOf(s) < 0) mx.shots.push(s);
    const k = M.kickAt(mx.shots, t, mx.kit === 'rifle' ? 0.07 : 0.06);
    let u = M.upPerp(d);
    if (k > 0) {
      const rise = (mx.kit === 'rifle' ? 0.075 : 0.32) * k;
      d = V.norm(V.add(V.mul(d, Math.cos(rise)), V.mul(u, Math.sin(rise))));
      O = V.madd(V.madd(O, d, -(mx.kit === 'rifle' ? 0.03 : 0.05) * k), [0, 1, 0], 0.008 * k);
      u = M.upPerp(d);
      c.pitch -= 0.05 * k; c.bend -= 0.03 * k; c.nod += 0.04 * k; c.shrugR += 0.012 * H * k;
    }
    mx.O = O; mx.d = d; mx.u = u; mx.kick = k; mx.custom = !!w.pose;
    // hands
    const wantR = w.right === false ? 0 : 1, wantL = w.left === false || mode === 'aim1' ? 0 : (mx.kit === 'pistol' && mode !== 'aim' ? 0 : 1);
    const a = 1 - Math.exp(-dt / 0.05);
    mx.wR += (wantR - mx.wR) * a; mx.wL += (wantL - mx.wL) * a;
    if (w.right !== false) {
      const rt = mx.kit === 'rifle' ? M.rp(O, d, u, M.RIFLE.grip) : V.madd(V.madd(O, d, -0.035 * H / 1.72), u, -0.03);
      if (mx.kit === 'pistol' && mode !== 'aim' && mode !== 'aim1') {
        // low carry: the arm hangs, a little forward; no IK
        c.rIK = lerp(c.rIK, 0, mx.wR); c.rFlex = lerp(c.rFlex, 0.22, mx.wR * 0.7); c.rElb = lerp(c.rElb, 0.35, mx.wR * 0.7);
      } else {
        c.rIK = lerp(c.rIK || 0, 1, mx.wR); c.rT = rt;
        c.rHint = mx.kit === 'rifle' ? V.norm(V.add(V.mul(S.fc.R, 0.75), [0, -0.65, 0])) : V.norm(V.add(V.mul(S.fc.R, 0.35), [0, -0.9, 0]));
      }
    }
    if (wantL > 0 || (w.left !== false && mx.wL > 0.01)) {
      const lt = mx.kit === 'rifle' ? M.rp(O, d, u, M.RIFLE.fore) : V.madd(V.madd(V.madd(O, d, -0.04 * H / 1.72), u, -0.035), V.norm(V.cross(d, u)), 0.03);
      c.lIK = lerp(c.lIK || 0, 1, mx.wL); c.lT = lt;
      c.lHint = V.norm(V.add(V.mul(S.fc.R, mx.kit === 'rifle' ? -0.35 : -0.6), [0, -0.9, 0]));
    }
    if ((mode === 'aim' || mode === 'aim1') && mx.at && w.look !== false) {
      c.lookW = Math.max(c.lookW || 0, 0.9); c.lookAt = mx.at;
      if (mx.kit === 'rifle') { c.tilt += 0.16; c.nod += 0.08; }
    }
    return c;
  };

  window.MOVES = M;
})();
