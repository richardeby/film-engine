/* ============================================================================
   ANIMAL CORE: quadruped  -  the shared rig, footfall, gaits, performances,
   painter kit and shadows for four-legged animals (dog, horse).
   Species modules name it in deps ({animals: ['quadruped']}) and build their
   actor with LIB.animal('quadruped').Q.make(castSpec, species, W).
   ----------------------------------------------------------------------------
   The model, in the engine's own terms:
     ROOT    the body centre (x, z), heading th, a lift y (jumps), a speed.
     GIRDLES the hip joints and the shoulder joints sit Lb apart along the
             heading. Their heights are channels (hipH, shH), so a sit, a down
             and the gait's bob are channel values. The spine arches (arch) and
             bends sideways (bend).
     FEET    four paws or hooves. Each is planted at a fixed world point or in
             one swing between two plants: a planted foot never moves. In a gait
             the swings come from one phase clock plus a per-foot offset (the
             footfall pattern); speed picks the gait, and the pattern and duty
             factor blend through a transition. Standing still, the feet square
             up with single settle steps (that is also how a sit tucks the hind
             feet and a turn on the spot steps round).
     LEGS    the lowest segment (hock->paw, carpus->paw, cannon) is set by rule:
             an angle from where the foot is under the girdle, folded in swing.
             Then 2-bone IK runs from the girdle joint to its top: stifles point
             forward, hocks and elbows back. The scapula slides with the foreleg.
     HEAD    neck elevation and yaw, head pitch, yaw and tilt, look-at; ears,
             mouth, tail carriage and wag. All sprung, like the people.
   Performances (perf: [...]) as for people: move, hold, sit, down, stand, turn,
   heel (follow a person at their side), act (keyed channels). See ANIMALS.md.
   Deterministic: simulated once, in order, at 96 Hz.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth } = SE;
  const FIG = SE.FIG, V = FIG.V;
  const { add, sub, mul, madd, dot, cross, len, norm, vlerp, rot, angDiff, angLerp } = V;
  const TAU = Math.PI * 2;
  const EASE = FIG.EASE;
  const UP = [0, 1, 0];
  const hdir = (th) => [Math.cos(th), 0, Math.sin(th)];
  const hright = (th) => [Math.sin(th), 0, -Math.cos(th)];
  const frac = (x) => x - Math.floor(x);
  const Q = { hdir, hright, frac };

  /* footfall patterns. feet: 0 LH, 1 RH, 2 LF, 3 RF; off = where in the stride each foot touches down */
  const GAITS = {
    walk: { off: [0, 0.5, 0.25, 0.75], duty: 0.64 },     // 4-beat lateral sequence: LH LF RH RF
    trot: { off: [0, 0.5, 0.5, 1.0], duty: 0.42 },       // 2-beat diagonal pairs: LH+RF, RH+LF
    canter: { off: [0, 0.3, 0.3, 0.6], duty: 0.40 },     // 3-beat, right lead: LH, then RH+LF, then RF
    gallop: { off: [0, 0.1, 0.5, 0.6], duty: 0.30 },     // 4-beat transverse: LH RH LF RF
  };
  Q.GAITS = GAITS;

  /* channels: sprung ones lag and settle (overlap); plain ones pass through */
  const SPRUNG = ['hipH', 'shH', 'pf', 'arch', 'bend', 'neck', 'neckYaw', 'head', 'headYaw', 'tilt', 'tail', 'tailYaw', 'ear', 'mouth', 'sit', 'down', 'roll'];
  const PLAIN = ['wag', 'wagHz', 'lookW'];
  const CH = SPRUNG.concat(PLAIN);
  Q.CH = CH;
  const copyC = (c) => { const o = {}; for (const k of CH) o[k] = c[k]; o.lookAt = c.lookAt ? c.lookAt.slice() : null; return o; };
  Q.copyC = copyC;
  const BASE = { hipH: 0.5, shH: 0.4, pf: 0, arch: 0, bend: 0, neck: 0.8, neckYaw: 0, head: 0.3, headYaw: 0, tilt: 0, tail: -0.9, tailYaw: 0, ear: 0, mouth: 0, sit: 0, down: 0, roll: 0, wag: 0, wagHz: 2.5, lookW: 0 };
  /* a pose preset in channels (heights scaled by the animal's size) */
  Q.poseC = function (A, name, extra) {
    const P = A.sp.poses || {};
    const c = Object.assign({}, BASE, { hipH: A.R.hipH, shH: A.R.shH });
    for (const src of [P.stand, name !== 'stand' ? P[name] : null, extra]) {
      if (!src) continue;
      for (const k in src) c[k] = (k === 'hipH' || k === 'shH' || k === 'pf') ? src[k] * A.k : src[k];
    }
    c.lookAt = null;
    return c;
  };
  function blendC(a, b, u) {
    const o = {};
    for (const k of CH) o[k] = lerp(a[k], b[k], u);
    o.lookAt = b.lookAt || a.lookAt;
    return o;
  }
  /* blend with per-channel windows: tm = {chan: [t0, t1, ease]}, '*' for the rest */
  function stagedC(a, b, tl, tm) {
    const o = {};
    const def = tm['*'] || [0, 0.6];
    for (const k of CH) {
      const w = tm[k] || def;
      const u = (EASE[w[2] || 'io'])(clamp((tl - w[0]) / Math.max(w[1] - w[0], 1e-6), 0, 1));
      o[k] = lerp(a[k], b[k], u);
    }
    o.lookAt = b.lookAt || a.lookAt;
    return o;
  }
  Q.blendC = blendC; Q.stagedC = stagedC;
  const applyOver = (A, c, over, t) => { if (!over) return; for (const k in over) { const v = over[k]; c[k] = typeof v === 'function' ? v(t, A, c) : v; } };

  /* ---------------- paths (as figure.js) ---------------- */
  function samplePath(pts, step) {
    const P = pts.map((p) => p.slice()), out = [];
    let s = 0, prev = null;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, P.length - 1)];
      const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
      for (let k = (i === 0 ? 0 : 1); k <= n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        const c = (a0, a1, a2, a3) => 0.5 * ((2 * a1) + (-a0 + a2) * u + (2 * a0 - 5 * a1 + 4 * a2 - a3) * u2 + (-a0 + 3 * a1 - 3 * a2 + a3) * u3);
        const x = c(p0[0], p1[0], p2[0], p3[0]), z = c(p0[1], p1[1], p2[1], p3[1]);
        if (prev) s += Math.hypot(x - prev[0], z - prev[1]);
        out.push({ x, z, s }); prev = [x, z];
      }
    }
    return out;
  }
  function pathAt(path, s) {
    let lo = 0, hi = path.length - 1;
    if (s <= 0) { const a = path[0], b = path[Math.min(1, hi)], l = Math.max(b.s - a.s, 1e-9); return { x: a.x + (b.x - a.x) / l * s, z: a.z + (b.z - a.z) / l * s }; }
    if (s >= path[hi].s) { const a = path[Math.max(hi - 1, 0)], b = path[hi], l = Math.max(b.s - a.s, 1e-9), e = s - b.s; return { x: b.x + (b.x - a.x) / l * e, z: b.z + (b.z - a.z) / l * e }; }
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (path[m].s < s) lo = m; else hi = m; }
    const a = path[lo], b = path[hi], u = (s - a.s) / Math.max(b.s - a.s, 1e-9);
    return { x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u) };
  }
  function headingAt(path, s, look) { const a = pathAt(path, s - look), b = pathAt(path, s + look); return Math.atan2(b.z - a.z, b.x - a.x); }
  Q.samplePath = samplePath; Q.pathAt = pathAt; Q.headingAt = headingAt;

  /* ======================================================================
     THE ACTOR
     ==================================================================== */
  const scaleObj = (o, k) => { const r = {}; for (const key in o) r[key] = typeof o[key] === 'number' ? o[key] * k : o[key]; return r; };
  const ANGLE_KEYS = ['a0', 'kB', 'kF', 'aSit', 'aDown', 'aLand', 'swing', 'psiK'];
  Q.Animal = class {
    constructor(o, sp, W) {
      this.name = o.name; this.o = o; this.sp = sp; this.kind = 'animal';
      const k = this.k = o.size || 1;
      this.R = scaleObj(sp.rig, k);
      for (const leg of ['hind', 'fore']) { this.R[leg] = scaleObj(sp.rig[leg], k); for (const a of ANGLE_KEYS) if (sp.rig[leg][a] !== undefined) this.R[leg][a] = sp.rig[leg][a]; }
      for (const a of ['swingF', 'swingH', 'tailCurl', 'toeOut']) if (sp.rig[a] !== undefined) this.R[a] = sp.rig[a];
      this.look = Object.assign({}, sp.look || {}, sp.coats && o.coat ? sp.coats[o.coat] : {}, o.look || {});
      this.ground = o.ground || (W && W.ground) || (() => 0);
      this.dt = 1 / 96;
      this.seed = o.seed !== undefined ? o.seed : (o.x * 3.7 + o.z * 1.3);
      this.root = { x: o.x, z: o.z, th: o.th || 0, y: 0 };
      this.speed = 0; this.vel = [0, 0]; this.yawRate = 0;
      this.phi = 0; this.g = 0; this.gaitOn = false; this.off = GAITS[sp.gait.names[0]].off.slice(); this.duty = 1; this.f = 0;
      this.pose = o.pose || 'stand';
      this.chan = Q.poseC(this, this.pose, o.chan);
      this.spr = {}; for (const c of SPRUNG) this.spr[c] = { x: this.chan[c], v: 0 };
      this.sprF = o.springHz || sp.springHz || 3.0; this.sprZ = sp.springZeta || 0.72;
      this.feet = [0, 1, 2, 3].map((i) => { const p = this.restAt(i, this.root, this.pose); return { i, hind: i < 2, side: i % 2 ? 1 : -1, plant: p, sw: null, lastCyc: -1e9, landT: -1, aLast: null }; });
      const SEGS = Object.assign({}, Q.SEG, sp.SEG || {});
      this.segs = (o.perf || []).map((s) => (s.begin ? s : new SEGS[s.type](s)));
      this.segI = -1; this.seg = null;
      this.frames = []; this.items = []; this.passengers = [];
      this.report = { maxSlide: 0, maxErr: 0 };
      this.skel = null; this.t = 0; this.lastSettle = -1; this.jumps = []; this.noSettle = false;
      if (sp.init) sp.init(this, o, W);
    }

    /* where foot i stands for a root and a pose (stand | sit | down) */
    restAt(i, r, pose, spd) {
      const R = this.R, hind = i < 2, side = i % 2 ? 1 : -1;
      const F = hdir(r.th), Rt = hright(r.th);
      const v = spd === undefined ? this.speed : spd;
      const track = (hind ? R.trackH : R.trackF) * lerp(1, R.trackRun || 0.55, smooth(0.8 * Math.sqrt(this.k), 4 * Math.sqrt(this.k), v));
      let fwd = (hind ? -1 : 1) * R.Lb * 0.5 + (hind ? (R.footH0 || 0) : (R.footF0 || 0));
      if (hind && (pose === 'sit' || pose === 'down')) fwd += R.sitTuck;
      if (!hind && pose === 'down') fwd += R.downReach;
      const x = r.x + F[0] * fwd + Rt[0] * side * track, z = r.z + F[2] * fwd + Rt[2] * side * track;
      return { x, z, y: this.ground(x, z), th: r.th - side * (R.toeOut || 0) };
    }
    /* the root at a future time: the segment's plan if it has one, else the present motion carried on */
    futureRoot(tt) {
      if (this.seg && this.seg.future) { const r = this.seg.future(tt, this); if (r) return r; }
      const d = Math.max(0, tt - this.t);
      return { x: this.root.x + this.vel[0] * d, z: this.root.z + this.vel[1] * d, th: this.root.th + clamp(this.yawRate * d * 0.5, -0.6, 0.6) };
    }
    /* where foot i should land if it lands at time tl: under its girdle at mid-stance */
    predictPlant(i, tl, extraFwd) {
      const T = this.f > 1e-3 ? 1 / this.f : 0;
      const tm = tl + this.duty * T * 0.5;
      const r = this.futureRoot(tm);
      const p = this.restAt(i, r, this.pose);
      if (extraFwd) { const F = hdir(r.th); p.x += F[0] * extraFwd; p.z += F[2] * extraFwd; p.y = this.ground(p.x, p.z); }
      return p;
    }
    gaitW() { const g = this.g; return { wW: Math.max(0, 1 - g), wT: Math.max(0, 1 - Math.abs(g - 1)), wF: Math.max(0, Math.min(g - 1, 1)) }; }
    liftFoot(ft, t, Tsw, opts) {
      const G = this.sp.gait, gw = this.gaitW();
      const L = ft.hind ? this.R.hind : this.R.fore;
      const v = this.speed;
      const fold = ft.hind ? G.foldH : G.foldF;
      const o = Object.assign({
        kind: 'gait', t0: t, t1: t + Tsw, from: ft.plant, to: this.predictPlant(ft.i, t + Tsw), fixed: false,
        lift: (gw.wW * G.lift[0] + gw.wT * G.lift[1] + gw.wF * G.lift[2]) * this.k * clamp(v / (1.0 * Math.sqrt(this.k)) + 0.3, 0.45, 1.0),
        kick: (ft.hind ? G.kickH : G.kickF) * this.k * (gw.wT * 0.6 + gw.wF * 1.0 + gw.wW * 0.25),
        fold: gw.wW * fold[0] + gw.wT * fold[1] + gw.wF * fold[2],
        aLift: ft.aLast === null ? L.a0 : ft.aLast,
      }, opts || {});
      ft.sw = o;
    }

    update(t, W) {
      this.W = W; this.t = t;
      // segment switching (a segment without a time starts when the previous one ends)
      while (this.segI + 1 < this.segs.length) {
        const nx = this.segs[this.segI + 1];
        let ts = nx.t;
        if (ts === undefined || ts === null) ts = this.seg ? (this.seg.end === undefined ? Infinity : this.seg.end) + ((nx.o && nx.o.gap) || 0) : 0;
        if (t + 1e-9 >= ts) { this.segI++; this.seg = nx; nx.world = W; nx.begin(this, t); } else break;
      }
      const px = this.root.x, pz = this.root.z, pth = this.root.th;
      const target = this.seg ? this.seg.eval(this, t) : copyC(this.chan);
      const dt = this.dt;
      if (this.started) {
        const vx = (this.root.x - px) / dt, vz = (this.root.z - pz) / dt;
        this.vel = [lerp(this.vel[0], vx, 0.35), lerp(this.vel[1], vz, 0.35)];
        this.yawRate = lerp(this.yawRate, angDiff(pth, this.root.th) / dt, 0.25);
      }
      this.started = true;
      const v = Math.hypot(this.vel[0], this.vel[1]);
      this.speed = v;
      /* ---- the gait: speed picks walk / trot / fast; the footfall pattern blends ---- */
      const G = this.sp.gait, sk = Math.sqrt(this.k), vn = v / sk;
      const gT = smooth(G.v1 - G.w1, G.v1 + G.w1, vn) + smooth(G.v2 - G.w2, G.v2 + G.w2, vn);
      this.g += clamp(gT - this.g, -1.8 * dt, 1.8 * dt);
      const g = this.g, gw = this.gaitW();
      const gn = G.names.map((n) => GAITS[n]);
      const ga = g <= 1 ? gn[0] : gn[1], gb = g <= 1 ? gn[1] : gn[2], gu = g <= 1 ? g : Math.min(g - 1, 1);
      const mi = this.o.lead === 'left' ? (i) => i ^ 1 : (i) => i;   // lead: 'left' mirrors every footfall pattern (left lead canter / gallop)
      this.off = [0, 1, 2, 3].map((i) => lerp(ga.off[mi(i)], gb.off[mi(i)], gu));
      const dutyG = lerp(ga.duty, gb.duty, gu);
      const locomote = this.seg && this.seg.locomote ? this.seg.locomote(this, t) : v > 0.03;
      this.duty = lerp(1, dutyG, smooth(0.0, 0.3 * sk, v));
      const sweep = (gw.wW * G.sweep[0] + gw.wT * G.sweep[1] + gw.wF * G.sweep[2]) * this.k;
      this.f = v > 0.004 ? Math.max(G.freq(vn, g) / sk, v * dutyG / (2 * sweep), v > 0.02 ? (G.fMin || 0.9) / sk : 0) : 0;
      if (!this.gaitOn && locomote && v > 0.02) {
        this.gaitOn = true;
        // start the clock so the foot furthest behind is the first to go
        let kBest = 0, dBest = 1e9;
        const F = hdir(this.root.th);
        for (const ft of this.feet) { const r = this.restAt(ft.i, this.root, this.pose); const d = (ft.plant.x - r.x) * F[0] + (ft.plant.z - r.z) * F[2]; if (d < dBest) { dBest = d; kBest = ft.i; } }
        this.phi = Math.floor(this.phi) + 3 + this.off[kBest] + 0.97;
        for (const ft of this.feet) ft.lastCyc = Math.floor(this.phi - this.off[ft.i]) - 1;
      }
      if (this.gaitOn) this.phi += this.f * dt;
      /* ---- feet ---- */
      const J = this.jumpAt(t);
      for (const ft of this.feet) {
        if (ft.sw && t >= ft.sw.t1) {
          ft.plant = ft.sw.to; ft.sw = null; ft.landT = t;
          const ui = this.phi - this.off[ft.i];
          ft.lastCyc = Math.floor(ui) - (frac(ui) < this.duty ? 1 : 0);
        } else if (ft.sw && !ft.sw.fixed && !ft.sw.retarget && (t - ft.sw.t0) / (ft.sw.t1 - ft.sw.t0) < 0.72) {
          ft.sw.to = ft.sw.kind === 'jump' ? this.predictPlant(ft.i, ft.sw.t1, ft.hind ? 0.04 * this.k : this.R.jumpReach) : this.predictPlant(ft.i, ft.sw.t1);
        }
      }
      if (J) this.jumpFeet(J, t);
      if (this.gaitOn) {
        const minSt = G.minStance * sk;
        for (const ft of this.feet) {
          if (ft.sw) continue;
          const ui = this.phi - this.off[ft.i], cyc = Math.floor(ui), fr = ui - cyc;
          // reach trigger: a foot left too far behind its girdle steps now, whatever the clock says
          const rr = this.restAt(ft.i, this.root, this.pose), Fr = hdir(this.root.th);
          const behind = (ft.plant.x - rr.x) * Fr[0] + (ft.plant.z - rr.z) * Fr[2] < -1.15 * sweep - 0.04 * this.k;
          if ((fr >= this.duty && cyc > ft.lastCyc && t - ft.landT > minSt) || (behind && t - ft.landT > minSt)) {
            const Tsw = clamp((1 - this.duty) / Math.max(this.f, 1e-3), G.minSwing * sk, G.maxSwing * sk);
            this.liftFoot(ft, t, Tsw); ft.lastCyc = cyc;
          }
        }
      }
      if (this.gaitOn && !locomote && v < 0.03 && !J && this.feet.every((ft) => !ft.sw)) this.gaitOn = false;
      if (!this.gaitOn && !J && !this.noSettle) this.settle(t);
      /* ---- channels: springs, then the gait's rhythm on top, then look-at ---- */
      const out = copyC(target);
      const w0 = TAU * this.sprF, z = this.sprZ;
      for (const k of SPRUNG) {
        const s = this.spr[k];
        const w = (k === 'hipH' || k === 'shH') ? w0 * 1.6 : k === 'ear' ? w0 * 2.2 : w0;
        for (let i = 0; i < 2; i++) { const h = dt / 2; const a = w * w * (target[k] - s.x) - 2 * z * w * s.v; s.v += a * h; s.x += s.v * h; }
        out[k] = s.x;
      }
      if (this.gaitOn || v > 0.02) {
        const uH = this.phi - Math.min(this.off[0], this.off[1]), uF = this.phi - Math.min(this.off[2], this.off[3]);
        const amp = smooth(0.03, 0.6 * sk, v);
        this.sp.gaitMod(this, out, { wW: gw.wW, wT: gw.wT, wF: gw.wF, uH, uF, gp: frac(uH), amp, v, t });
      }
      if (out.lookW > 0.001 && out.lookAt && this.skel) this.lookAt(out);
      this.chan = out;
      const S = this.build(out, t);
      // report: planted feet that the legs can't reach (a planted foot itself never moves)
      if (t >= ((W && W.reportFrom) || 0)) for (const L of S.legs) if (L.planted && L.err > this.report.maxErr) { this.report.maxErr = L.err; this.report.errT = t; this.report.errFoot = L.i; }
      for (const it of this.passengers) if (it.followUpdate) it.followUpdate(t, W, S);
      this.skel = S;
      return S;
    }

    /* the head (then the neck) turns toward a world point */
    lookAt(c) {
      const S = this.skel, d = sub(c.lookAt, S.neckB);
      const yawT = Math.atan2(d[2], d[0]);
      const dYaw = clamp(angDiff(this.root.th + c.bend * 0.5, yawT), -2.0, 2.0);
      const el = Math.atan2(d[1] - this.R.neckL * 0.6, Math.hypot(d[0], d[2]));
      const w = c.lookW;
      c.neckYaw = lerp(c.neckYaw, clamp(dYaw * 0.6, -1.1, 1.1), w);
      c.headYaw = lerp(c.headYaw, clamp(dYaw - clamp(dYaw * 0.6, -1.1, 1.1), -0.8, 0.8), w);
      c.neck = lerp(c.neck, clamp(c.neck + el * 0.45, 0.1, 1.45), w);
      c.head = lerp(c.head, clamp(-el * 0.85 + 0.1, -0.9, 1.1), w);
    }

    /* standing: the foot furthest from where it should be steps there (one at a time) */
    settle(t) {
      const busy = this.feet.filter((ft) => ft.sw).length;
      if (busy >= (this.fastTurn ? 2 : 1) || t - this.lastSettle < 0.06) return;
      let best = null, be = 0;
      for (const ft of this.feet) {
        if (ft.sw) continue;
        const r = this.restAt(ft.i, this.root, this.pose, 0);
        const e = Math.hypot(ft.plant.x - r.x, ft.plant.z - r.z) + 0.12 * this.R.Lb * Math.abs(angDiff(ft.plant.th, r.th));
        if (e > be) { be = e; best = ft; }
      }
      if (!best || be < this.R.settle) return;
      if (busy && this.feet.some((ft) => ft.sw && (ft.hind === best.hind || ft.side === best.side))) return;   // a second foot only on the diagonal
      const sk = Math.sqrt(this.k), dur = (this.sp.gait.settleT || 0.26) * sk;
      const R = this;
      this.liftFoot(best, t, dur, { kind: 'settle', lift: (this.sp.gait.settleLift || 0.045) * this.k, kick: 0, fold: (best.hind ? 0.5 : 0.8), fixed: false });
      best.sw.to = this.restAt(best.i, this.futureRoot(t + dur), this.pose, 0);
      best.sw.retarget = () => R.restAt(best.i, R.futureRoot(best.sw.t1), R.pose, 0);
      this.lastSettle = t;
    }

    /* ---- jumps: a move segment registers {tt (take-off), tl (land), h}; the feet follow a script ---- */
    jumpAt(t) { for (const j of this.jumps) if (t >= j.tt - 0.3 && t <= j.tl + 0.3) return j; return null; }
    /* A jump is one gallop stride whose suspension (hind push-off -> forefeet down) stretches over the
       obstacle. Up to the take-off the gait runs as usual, but a hind still in the air comes down by the
       take-off, the hinds push off together at tt, the forefeet leave just before, and any swing that
       would come down in the flight is stretched to the landing (tucked under the body on the way).
       In the flight, with every foot in the air, the clock is re-phased so the gallop resumes in step:
       forefeet down at tl, hinds just after. */
    jumpFeet(J, t) {
      const PUSH = 0.33, LAND = 0.5;
      if (t >= J.tt && t <= J.tl) {
        if (J.K === undefined) J.K = Math.floor(this.phi) + 1;
        this.phi = J.K + PUSH + (LAND - PUSH) * (t - J.tt) / (J.tl - J.tt);
      }
      const self = this;
      const toJump = (ft, s) => {
        const pl = J.plan[ft.i];
        s.kind = 'jump'; s.t1 = Math.max(pl.land, t + 0.06); s.fixed = false; s.retarget = null; s.lift = 0; s.kick = 0;
        s.fold = ft.hind ? 1.3 : 2.1; s.rel = (u) => self.sp.jumpPose(self, ft, u);
        s.to = this.predictPlant(ft.i, s.t1, ft.hind ? 0.04 * this.k : this.R.jumpReach);
        ft.jumped = J.id;
      };
      for (const ft of this.feet) {
        if (ft.jumped === J.id) continue;
        const pl = J.plan[ft.i], s = ft.sw;
        if (s) {
          if (!ft.hind && s.t1 > J.tt - 0.04) toJump(ft, s);                        // a forefoot that would land in the flight
          else if (ft.hind && s.t0 >= J.tt - 0.06) toJump(ft, s);                   // the push-off
          else if (ft.hind && s.t1 > J.tt - 0.03) { s.t1 = Math.max(t + 0.03, J.tt - 0.04); s.fixed = true; s.retarget = null; s.to = this.restAt(ft.i, this.futureRoot(s.t1), 'stand'); }
        } else if (t >= pl.lift) {                                                    // still down at its cue: go
          this.liftFoot(ft, t, 0.2); toJump(ft, ft.sw);
        }
      }
    }
    footPoint(ft, t) { const fp = this.footPose(ft, t); return { x: fp.G[0], y: fp.G[1], z: fp.G[2], th: fp.th }; }

    /* the foot's ground point, heading, and (in swing) progress */
    footPose(ft, t) {
      if (!ft.sw) { const p = ft.plant; return { G: [p.x, p.y, p.z], th: p.th, planted: true, u: -1 }; }
      const s = ft.sw, u = clamp((t - s.t0) / Math.max(s.t1 - s.t0, 1e-6), 0, 1);
      if (s.retarget && u < 0.7) s.to = s.retarget();
      const e = EASE.io(u), A = s.from, B = s.to;
      const G = [lerp(A.x, B.x, e), lerp(A.y, B.y, e), lerp(A.z, B.z, e)];
      G[1] += s.lift * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 0.9);
      const th = angLerp(A.th, B.th, e), Ff = hdir(th);
      if (s.kick) { const kb = s.kick * Math.sin(Math.PI * Math.min(u / 0.62, 1)); G[0] -= Ff[0] * kb; G[2] -= Ff[2] * kb; G[1] += kb * 0.35; }
      if (s.rel && this.cur) { const w = Math.pow(Math.sin(Math.PI * u), 0.55); const q = s.rel(u); for (let k = 0; k < 3; k++) G[k] = lerp(G[k], q[k], w); }
      G[1] = Math.max(G[1], this.ground(G[0], G[2]));
      return { G, th, planted: false, u, sw: s };
    }

    /* ---- the skeleton for channels c at time t ---- */
    build(c, t) {
      const R = this.R, k = this.k;
      const th = this.root.th, F0 = hdir(th);
      const cx = this.root.x + F0[0] * c.pf, cz = this.root.z + F0[2] * c.pf;
      const Lb = R.Lb * (1 - 0.07 * c.arch);
      const dy0 = c.shH - c.hipH;
      const dh = Math.sqrt(Math.max(Lb * Lb - dy0 * dy0, 0.05 * Lb * Lb));
      const thS = th + c.bend * 0.5, thH = th - c.bend * 0.5;
      const shG = [cx + Math.cos(thS) * dh * 0.5, 0, cz + Math.sin(thS) * dh * 0.5];
      const hipG = [cx - Math.cos(thH) * dh * 0.5, 0, cz - Math.sin(thH) * dh * 0.5];
      shG[1] = this.ground(shG[0], shG[2]); hipG[1] = this.ground(hipG[0], hipG[2]);
      let sh = [shG[0], shG[1] + c.shH + this.root.y, shG[2]];
      let hip = [hipG[0], hipG[1] + c.hipH + this.root.y, hipG[2]];
      this.cur = { sh, hip, F: norm(sub(sh, hip)) };
      const frameOf = () => { const Fb = norm(sub(sh, hip)); const Rb = norm(cross(UP, Fb)); return { Fb, Rb, Ub: cross(Fb, Rb) }; };
      let fr = frameOf();
      this.cur.Fb = fr.Fb; this.cur.Rb = fr.Rb; this.cur.Ub = fr.Ub;
      /* feet and the lower legs */
      const legs = this.feet.map((ft) => {
        const L = ft.hind ? R.hind : R.fore;
        const fp = this.footPose(ft, t);
        const G = fp.G, Ff = hdir(fp.th);
        const girdG = ft.hind ? hipG : shG;
        const Fh = hdir(ft.hind ? thH : thS);
        const d = (G[0] - girdG[0]) * Fh[0] + (G[2] - girdG[2]) * Fh[2];
        const Ll = L.up + L.mid + L.low;
        let a = L.a0 + L.kB * Math.max(0, -d) / Ll - L.kF * Math.max(0, d) / Ll;
        if (ft.hind) a = lerp(a, L.aSit, c.sit); else a = lerp(a, L.aDown, c.down);
        let psi = 0;
        if (fp.u >= 0) {
          const s = fp.sw, u = fp.u, aL = s.aLift === undefined ? L.a0 : s.aLift;
          const aLand = (s.kind === 'settle' ? a : L.aLand);
          const sw = u < 0.38 ? lerp(aL, s.fold, EASE.out(u / 0.38)) : lerp(s.fold, aLand, EASE.io((u - 0.38) / 0.62));
          a = sw;
          psi = clamp((a - L.a0) * (L.psiK || 0.6), -0.3, 2.4) * Math.sin(Math.PI * Math.min(u * 1.15, 1));
        } else ft.aLast = a;
        const T = [G[0] - Ff[0] * L.footBack, G[1] + L.footH, G[2] - Ff[2] * L.footBack];
        const Jt = [T[0] + Ff[0] * L.low * Math.sin(a), T[1] + L.low * Math.cos(a), T[2] + Ff[2] * L.low * Math.sin(a)];
        return { i: ft.i, hind: ft.hind, side: ft.side, G, T, Jt, a, psi, Ff, planted: fp.planted, u: fp.u, L };
      });
      /* girdle joints: the scapula slides with the foreleg; lower a girdle when a planted foot is out of reach */
      const jointOf = (Lg) => {
        const gird = Lg.hind ? hip : sh;
        const half = Lg.hind ? R.hipHalf : R.shHalf;
        let j = madd(gird, fr.Rb, Lg.side * half);
        const dJ = (Lg.Jt[0] - j[0]) * fr.Fb[0] + (Lg.Jt[2] - j[2]) * fr.Fb[2];
        const gm = R.swingMax !== undefined ? R.swingMax : 0.14 * k;
        const gs = clamp(dJ * (Lg.hind ? R.swingH : R.swingF), -gm, gm);
        return madd(madd(j, fr.Fb, gs), fr.Ub, -Math.abs(gs) * 0.25);
      };
      let dropH = 0, dropS = 0;
      for (const Lg of legs) {
        if (!Lg.planted) continue;
        const j = jointOf(Lg), reach = (Lg.L.up + Lg.L.mid) * 0.985;
        const dh2 = Math.hypot(j[0] - Lg.Jt[0], j[2] - Lg.Jt[2]);
        const maxY = Lg.Jt[1] + Math.sqrt(Math.max(reach * reach - dh2 * dh2, 1e-4));
        const x = j[1] - maxY, K = 0.02 * k;
        const sd = Math.max(0, (x + Math.sqrt(x * x + K * K)) / 2 - K / 2);
        if (Lg.hind) dropH = Math.max(dropH, sd); else dropS = Math.max(dropS, sd);
      }
      if (dropH || dropS) { hip = [hip[0], hip[1] - dropH, hip[2]]; sh = [sh[0], sh[1] - dropS, sh[2]]; fr = frameOf(); }
      const { Fb, Rb, Ub } = fr;
      for (const Lg of legs) {
        const j = jointOf(Lg);
        const hint = Lg.hind
          ? norm(add(add(mul(Fb, 0.9), mul(Rb, Lg.side * (0.14 + 0.18 * c.sit))), [0, -0.25 + 0.45 * c.sit, 0]))
          : norm(add(add(mul(Fb, -0.9 + 0.3 * c.down), mul(Rb, Lg.side * 0.08)), [0, -0.3 - 0.7 * c.down, 0]));
        const r = FIG.ik2(j, Lg.Jt, Lg.L.up, Lg.L.mid, hint);
        Lg.joint = j; Lg.knee = r[0]; Lg.J = r[1]; Lg.err = len(sub(r[1], Lg.Jt));
        const pd = norm(add(mul(Lg.Ff, Math.cos(Lg.psi)), [0, -Math.sin(Lg.psi), 0]));
        Lg.toe = madd(Lg.T, pd, Lg.L.toe);
        Lg.pd = pd;
      }
      /* the spine, neck, head, tail and ears */
      const pitchB = Math.asin(clamp(Fb[1], -1, 1));
      const spine = (u) => madd(vlerp(hip, sh, u), Ub, c.arch * R.archH * Math.sin(Math.PI * clamp(u, 0, 1)));
      const slices = (this.sp.slices || []).map((s) => ({ c: madd(madd(spine(s.u), Ub, s.up * k), Fb, (s.f || 0) * k), A: mul(Rb, s.a * k), B: mul(Ub, s.b * k), s }));
      const yawN = th + c.bend * 0.5 + c.neckYaw;
      const elev = c.neck + pitchB * 0.35;
      const nb = madd(madd(sh, Fb, R.neckF), Ub, R.neckU);
      const nd = [Math.cos(yawN) * Math.cos(elev), Math.sin(elev), Math.sin(yawN) * Math.cos(elev)];
      const nt = madd(nb, nd, R.neckL);
      const yawH = yawN + c.headYaw, ph = c.head;
      const hF = [Math.cos(yawH) * Math.cos(ph), -Math.sin(ph), Math.sin(yawH) * Math.cos(ph)];
      let hR = norm(cross(UP, hF)); let hU = cross(hF, hR);
      if (c.tilt) { hR = rot(hR, hF, c.tilt); hU = rot(hU, hF, c.tilt); }
      const skull = madd(madd(nt, hF, R.skullF), hU, R.skullU);
      // neck slices from the withers to behind the skull (the neck's own frame)
      const nR = norm(cross(UP, nd)), nU = cross(nd, nR);
      const neckSl = (this.sp.neckSlices || []).map((s) => {
        const base = vlerp(nb, nt, s.u);
        const cc = madd(madd(base, Ub, (s.upB || 0) * k * (1 - s.u)), nU, (s.up || 0) * k);
        return { c: cc, A: mul(nR, s.a * k), B: mul(nU, s.b * k), s };
      });
      // tail: a chain bending down from the root, curling, wagging about the spine's up axis
      const tr = madd(madd(hip, Fb, -R.tailF), Ub, R.tailU);
      const tail = [tr];
      let td = rot(mul(Fb, -1), Rb, c.tail);
      td = rot(td, Ub, c.tailYaw);
      const nT = R.tailN || 6, segL = R.tailL / nT;
      for (let j = 1; j <= nT; j++) {
        const wag = c.wag * Math.sin(TAU * c.wagHz * t + this.seed - j * 0.55) * Math.pow(j / nT, 0.8);
        let dj = rot(td, Rb, R.tailCurl * j);
        dj = rot(dj, UP, wag);
        const p = madd(tail[j - 1], dj, segL);
        const gy = this.ground(p[0], p[2]) + 0.01 * k;
        if (p[1] < gy) p[1] = gy;
        tail.push(p);
      }
      const ears = [-1, 1].map((sd) => {
        const base = madd(madd(madd(skull, hU, R.earU), hR, sd * R.earR), hF, -R.earB);
        const ea = 0.12 + c.ear * 1.25;
        let dir = norm(add(add(mul(hU, Math.cos(ea)), mul(hF, -Math.sin(ea))), mul(hR, sd * (0.22 + 0.25 * c.ear))));
        if (R.earDrop) dir = norm(add(add(mul(hU, -0.95 + 0.85 * c.ear), mul(hF, -0.12 - 0.55 * c.ear)), mul(hR, sd * 0.34)));   // drop ears: 0 hangs, 1 flies back
        const tip = madd(base, dir, R.earL);
        return { side: sd, b0: madd(base, hF, R.earW * 0.5), b1: madd(base, hF, -R.earW * 0.5), tip, base };
      });
      const S = {
        t, root: { x: this.root.x, z: this.root.z, th: this.root.th }, kind: 'animal',
        hip, sh, Fb, Rb, Ub, pitch: pitchB, mid: vlerp(hip, sh, 0.5), legs, slices, neckSl,
        neckB: nb, neckT: nt, nd, skull, hF, hR, hU, tail, ears, c: copyC(c), y: this.root.y,
        spineTop: [0.0, 0.25, 0.5, 0.75, 1.0].map((u) => spine(u)), spineAt: null, arch: c.arch,
      };
      if (this.sp.extraSkel) this.sp.extraSkel(this, S, c, t, spine);
      return S;
    }

    /* ---- painting: the species paints parts; the kit gives projection and the rim-lit fill ---- */
    draw(ctx, cam, S, L, mirror, extras) {
      const K = Q.kit(ctx, cam, S, L, mirror, this);
      let parts = this.sp.paint(K, S, this.look, this) || [];
      if (extras) parts = parts.concat(extras);
      if (this.sp.drawWith) return this.sp.drawWith(this, ctx, cam, S, L, mirror, parts);
      parts.sort((a, b) => b.d - a.d);
      for (const p of parts) { ctx.save(); p.draw(ctx, K); ctx.restore(); }
    }
    drawShadow(ctx, cam, S, sd, tanE, taper) { Q.drawShadow(ctx, cam, S, sd, tanE, this.ground, taper, this); if (this.sp.shadowWith) this.sp.shadowWith(this, ctx, cam, S, sd, tanE, taper); }
    drawContact(ctx, cam, S) { Q.drawContact(ctx, cam, S, this.ground, this); }
    box(S, cam) {
      const pts = [S.skull, S.hip, S.sh, S.tail[S.tail.length - 1], S.ears[0].tip, S.ears[1].tip, V.madd(S.skull, S.hF, this.R.size * 0.3)].concat(S.legs.map((l) => l.G), S.slices.map((s) => V.add(s.c, s.B))).map((p) => cam.p(p[0], p[1], p[2]));
      if (this.sp.boxPts) for (const p of this.sp.boxPts(this, S)) pts.push(cam.p(p[0], p[1], p[2]));
      return [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))].map(Math.round);
    }
  };

  /* ---------------- the painter kit ---------------- */
  Q.kit = function (ctx, cam, S, L, mirror, A) {
    const pr = (p) => cam.pk(p[0], p[1], p[2], mirror);
    const css = SE.css;
    const mp = pr(S.mid), kC = mp[3];
    let lx = L.sunXY[0] - mp[0], ly = L.sunXY[1] - mp[1];
    if (mirror) ly = -(L.sunXY[1] - (2 * cam.py - mp[1]));
    const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
    const H = A.R.size;
    const rw = clamp(0.022 * H * kC, 0.8, 3.2);
    const prox = 0.65 + 0.35 * Math.exp(-ll / 700);
    const hpx = H * kC;
    const ra = clamp(L.rimA * prox * (A.look.rimK || 1), 0, 1) * lerp(0.55, 1, smooth(25, 150, hpx));
    const K = { ctx, cam, S, L, mirror, pr, kC, ox: lx * rw, oy: ly * rw, ra, rimC: css(L.rim), H, A, css, lx, ly };
    K.col = (c, k) => css(L.shade(c, k));
    K.depth = (p) => pr(p)[2];
    K.path = (polys) => FIG.pathOf(polys);
    K.fill = (ctx2, polys, colr, rimK, k) => SE.Paint.rim(ctx2, FIG.pathOf(polys), K.col(colr, k), K.rimC, K.ox, K.oy, K.ra * (rimK === undefined ? 1 : rimK));
    /* a tapered tube through 3D points, widths in metres (half widths) */
    K.tube = (pts3, ws, capS, capE, it) => { const p = pts3.map(pr); return FIG.chaikin(FIG.ribbon(p, ws.map((w, j) => Math.max(0.5, w * p[j][3])), capS === undefined ? 1 : capS, capE === undefined ? 1 : capE), it === undefined ? 1 : it); };
    /* a 3D ellipse (centre, two half-axis vectors) projected */
    K.ell = (c, a, b, n) => { const out = []; n = n || 14; for (let i = 0; i < n; i++) { const t = -i / n * TAU; out.push(pr(add(c, add(mul(a, Math.cos(t)), mul(b, Math.sin(t)))))); } return out.map((q) => [q[0], q[1]]); };
    /* an ellipsoid's silhouette: the hull of points on its surface (centre, three half-axis vectors) */
    K.blob = (c, a, b, e, n) => {
      const pts = [];
      n = n || 10;
      for (let i = 0; i < n; i++) { const t = i / n * TAU, ct = Math.cos(t), st = Math.sin(t); for (const [u, w] of [[1, 0], [0.7, 0.71], [0.7, -0.71], [0.25, 0.97], [0.25, -0.97]]) pts.push(pr(add(c, add(add(mul(a, ct * u), mul(b, st * u)), mul(e, w))))); }
      pts.push(pr(add(c, e)), pr(sub(c, e)));
      return FIG.chaikin(FILM.hull(pts.map((q) => [q[0], q[1]])), 1);
    };
    /* a body of slices {c, A, B}: a ribbon with view-dependent widths plus the slice ellipses (end-on views) */
    K.body = (sl, capS, capE) => {
      const sp = sl.map((s) => pr(s.c));
      const sax = sl.map((s, j) => { const a = pr(add(s.c, s.A)), b = pr(add(s.c, s.B)); return [[a[0] - sp[j][0], a[1] - sp[j][1]], [b[0] - sp[j][0], b[1] - sp[j][1]]]; });
      const tw = (j, nx, ny) => { const [A1, B1] = sax[j]; return Math.max(0.6, Math.sqrt(Math.pow(A1[0] * nx + A1[1] * ny, 2) + Math.pow(B1[0] * nx + B1[1] * ny, 2))); };
      const polys = [FIG.chaikin(FIG.ribbon(sp, tw, capS === undefined ? 0.7 : capS, capE === undefined ? 0.7 : capE), 2)];
      for (const s of sl) polys.push(K.ell(s.c, s.A, s.B, 14));
      return { polys, sp, tw };
    };
    return K;
  };

  /* ---------------- shadows ---------------- */
  Q.drawShadow = function (ctx, cam, S, sd, tanE, ground, taper, A) {
    const g = (p) => FIG.shadowPt(cam, p[0], p[1], p[2], ground, sd, tanE);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.fillStyle = '#000';
    const seg = (pts, w) => {
      const q = pts.map(g);
      if (taper) {
        for (let i = 0; i < q.length; i++) { ctx.beginPath(); ctx.arc(q[i][0], q[i][1], Math.max(0.5, w * q[i][3] / 2), 0, TAU); ctx.fill(); }
        for (let i = 0; i < q.length - 1; i++) { const a = q[i], b = q[i + 1]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const ra = Math.max(0.5, w * a[3] / 2), rb = Math.max(0.5, w * b[3] / 2); ctx.beginPath(); ctx.moveTo(a[0] + nx * ra, a[1] + ny * ra); ctx.lineTo(b[0] + nx * rb, b[1] + ny * rb); ctx.lineTo(b[0] - nx * rb, b[1] - ny * rb); ctx.lineTo(a[0] - nx * ra, a[1] - ny * ra); ctx.closePath(); ctx.fill(); }
        return;
      }
      ctx.lineWidth = Math.max(1, w * q[0][3]); ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) ctx.lineTo(q[i][0], q[i][1]); ctx.stroke();
    };
    const R = A.R;
    const body = S.slices.map((s) => s.c);
    if (body.length) seg(body, R.shadowW);
    for (const Lg of S.legs) seg([Lg.joint, Lg.knee, Lg.J, Lg.T, Lg.toe], R.legShadowW);
    seg([S.neckB, S.neckT, S.skull], R.neckShadowW);
    seg(S.tail, R.tailShadowW);
  };
  Q.drawContact = function (ctx, cam, S, ground, A) {
    const R = A.R;
    const blob = (p, r, a, hk) => {
      const gy = ground(p[0], p[2]); const h = p[1] - gy;
      const al = a * (1 - smooth(0.0, hk || 0.12 * R.size, h));
      if (al <= 0.01) return;
      const q = cam.pk(p[0], gy, p[2], false);
      ctx.globalAlpha = al; ctx.beginPath(); ctx.ellipse(q[0], q[1], r * q[3], Math.max(1, r * q[3] * 0.3), 0, 0, TAU); ctx.fill();
    };
    ctx.fillStyle = '#000';
    for (const Lg of S.legs) blob(Lg.G, R.pawContact, 0.85);
    // the body's own soft shadow underneath (strong when lying down)
    const belly = S.slices.length ? S.slices[Math.floor(S.slices.length / 2)].c : S.mid;
    blob([belly[0], belly[1] - R.size * 0.25, belly[2]], R.Lb * 0.75, 0.55, R.size * 0.6);
    ctx.globalAlpha = 1;
  };

  /* ======================================================================
     PERFORMANCES (segments). Each: begin(A, t), eval(A, t) -> channel target;
     the root (x, z, th, y) is set on A. end = when the next segment starts.
     ==================================================================== */
  const SEG = {};
  const life = Q.life = function (A, c, t, o) {
    o = o || {};
    const s = A.seed;
    const pant = o.pant === undefined ? 0 : o.pant;
    if (pant > 0) {
      const ph = Math.sin(t * TAU * (A.sp.pantHz || 3.0) + s);
      c.mouth = Math.max(c.mouth, pant * (0.62 + 0.3 * ph));
      c.shH += 0.004 * A.k * ph * pant; c.hipH += 0.002 * A.k * ph * pant;
    } else { const br = Math.sin((t + s) * TAU / (A.sp.breathT || 3.4)); c.shH += 0.003 * A.k * br; }
    if (o.wag) { c.wag = o.wag; if (o.wagHz) c.wagHz = o.wagHz; }
    if (o.ears !== false) { const ef = SE.noise1(t * 0.8 + s * 5.1); if (ef > 0.8) c.ear += (ef - 0.8) * 2.5; }
    if (o.look !== false && !(c.lookW > 0.5)) {
      c.neckYaw += (o.lookAmt === undefined ? 0.35 : o.lookAmt) * (SE.noise1(t * 0.3 + s) - 0.5);
      c.head += 0.14 * (SE.noise1(t * 0.45 + s * 2) - 0.5);
    }
    if (A.sp.life) A.sp.life(A, c, t, o);
  };
  /* where to look: a point, an actor's name (its head) or a function */
  const lookTarget = (A, look) => {
    if (!look) return null;
    if (typeof look === 'function') return look(A);
    if (Array.isArray(look)) return look.length === 2 ? [look[0], 1.0, look[1]] : look;
    const X = A.W && A.W.get(look);
    if (!X || !X.skel) return null;
    return X.skel.head ? X.skel.head.slice() : X.skel.skull.slice();
  };
  Q.lookTarget = lookTarget;

  /* MOVE: along a path at a speed (gait from the speed); jumps: [{x, z, h, len}] */
  SEG.move = class {
    constructor(o) { this.o = o; this.t = o.t; }
    locomote(A, t) { return t < this.t1 + 0.05; }
    begin(A, t) {
      const o = this.o, dt = A.dt;
      this.rise = 0;
      if (A.pose !== 'stand') { this.rise = (A.sp.timing.standDur || 0.5) * Math.sqrt(A.k); A.pose = 'stand'; }
      const ts = t + this.rise;
      const path = samplePath([[A.root.x, A.root.z]].concat(o.path), 0.04);
      this.path = path;
      const SL = path[path.length - 1].s;
      let s = 0, v = o.v0 !== undefined ? o.v0 : A.speed, tt = ts;
      const acc = o.accel || 3, dec = o.decel || 3, vmax = o.speed || 1.3, look = o.look || 0.3 * A.k;
      const smp = [];
      const half = A.R.Lb * 0.5;
      for (let guard = 0; guard < 60000; guard++) {
        const vs = o.stop === false ? 1e9 : Math.sqrt(Math.max(0, 2 * dec * (SL - s)));
        const vcap = o.speedAt ? o.speedAt(s, SL) : vmax;
        v = Math.min(vcap, v + acc * dt, vs);
        const p = pathAt(path, s);
        smp.push({ t: tt, x: p.x, z: p.z, th: headingAt(path, s, look), v, s, bend: angDiff(headingAt(path, s - half, look), headingAt(path, s + half, look)) });
        if (s >= SL - 1e-4 || (v < 0.004 && SL - s < 0.01)) break;
        s = Math.min(SL, s + v * dt); tt += dt;
      }
      if (o.turnIn !== false && smp.length) { const th0 = A.root.th, t0 = smp[0].t; for (const q of smp) { const kk = smooth(0, o.turnTime || 0.45, q.t - t0); q.th = angLerp(th0, q.th, kk); q.bend *= kk; } }
      this.smp = smp; this.t0 = ts; this.t1 = smp[smp.length - 1].t;
      this.end = this.t1;
      this.snap = copyC(A.chan); this.tb = t;
      // jumps: find the take-off and landing on the path
      for (const jp of o.jumps || []) {
        let best = 0, bd = 1e9;
        for (const q of path) { const d = Math.hypot(q.x - jp.x, q.z - jp.z); if (d < bd) { bd = d; best = q.s; } }
        const L = (jp.len || 1.6) * A.k, sT = best - L * (jp.at === undefined ? 0.5 : jp.at), sL = sT + L;
        const tAt = (ss) => { for (const q of smp) if (q.s >= ss) return q.t; return smp[smp.length - 1].t; };
        const tt0 = tAt(sT), tl = tAt(sL);
        const id = 'j' + A.jumps.length;
        const plan = [
          { lift: tt0 + 0.0, land: tl + 0.15 },     // LH
          { lift: tt0 + 0.03, land: tl + 0.19 },    // RH
          { lift: tt0 - 0.1, land: tl },            // LF
          { lift: tt0 - 0.07, land: tl + 0.05 },    // RF
        ];
        A.jumps.push({ id, tt: tt0, tl, h: (jp.h || 0.5) * A.k, plan });
      }
      this.jumps = A.jumps.slice();
    }
    sampleAt(t) { const n = this.smp.length; return this.smp[clamp(Math.round((t - this.t0) / (1 / 96)), 0, n - 1)]; }
    future(tt) { const s = this.sampleAt(tt); return { x: s.x, z: s.z, th: s.th }; }
    eval(A, t) {
      const o = this.o;
      const s = this.sampleAt(t);
      A.root.x = s.x; A.root.z = s.z; A.root.th = s.th;
      const v = t > this.t1 || t < this.t0 ? 0 : s.v;
      const gw = A.gaitW();
      let c = A.sp.moving(A, v, gw, o);
      c.bend = clamp(s.bend * (o.bendK === undefined ? 0.9 : o.bendK), -0.7, 0.7);
      // jumps: the body flies an arc and pitches with it
      A.root.y = 0;
      for (const J of this.jumps) {
        if (t < J.tt - 0.25 || t > J.tl + 0.3) continue;
        const u = clamp((t - J.tt) / (J.tl - J.tt), 0, 1);
        const crouch = Math.exp(-Math.pow((t - (J.tt - 0.06)) / 0.08, 2));      // gathers before the push
        const land = Math.exp(-Math.pow((t - (J.tl + 0.1)) / 0.09, 2));       // gives on landing
        A.root.y = J.h * 4 * u * (1 - u) - 0.06 * A.k * (crouch + land);
        const p = (1 - 2 * u) * Math.sin(Math.PI * Math.min(u * 1.2, 1)) * 0.22 + 0.16 * crouch * 0 - 0.1 * land;
        c.shH += p * A.R.Lb * 0.5; c.hipH -= p * A.R.Lb * 0.5;
        c.arch += 0.5 * Math.sin(Math.PI * u) - 0.4 * crouch;
        c.neck += 0.25 * (1 - 2 * u) * Math.sin(Math.PI * u); c.head += -0.15 * (1 - 2 * u);
        c.tail += 0.35 * Math.sin(Math.PI * u); c.ear = Math.max(c.ear, 0.6);
      }
      if (o.look) { c.lookAt = lookTarget(A, o.look); c.lookW = c.lookAt ? (o.lookW || 0.8) : 0; }
      if (t > this.t1) life(A, c, t, Object.assign({ look: true }, o.life || {}));
      applyOver(A, c, o.over, t);
      if (this.rise > 0 && t < this.t0) return stagedC(this.snap, c, t - this.tb, A.sp.timing.stand);
      return stagedC(this.snap, c, t - this.tb, { '*': [0, o.blend === undefined ? 0.35 : o.blend] });
    }
  };

  /* HOLD: stand (or keep a pose) with small life: breathing or panting, ears, tail, looks */
  SEG.hold = class {
    constructor(o) { this.o = o; this.t = o.t; }
    locomote() { return false; }
    begin(A, t) { this.tb = t; this.snap = copyC(A.chan); this.end = this.o.dur === undefined ? undefined : t + this.o.dur; this.pose = this.o.pose || A.pose; A.pose = this.pose; }
    eval(A, t) {
      const o = this.o;
      const c = Q.poseC(A, this.pose, o.chan);
      life(A, c, t, o);
      if (o.look) { c.lookAt = lookTarget(A, o.look); c.lookW = c.lookAt ? smooth(0.1, 0.6, t - this.tb) * (o.lookW || 1) : 0; }
      applyOver(A, c, o.over, t);
      return stagedC(this.snap, c, t - this.tb, { '*': [0, o.blend === undefined ? 0.45 : o.blend] });
    }
  };

  /* SIT / DOWN / STAND: pose changes; the feet step to the new pose by themselves (settle steps) */
  SEG.pose = class {
    constructor(o) { this.o = o; this.t = o.t; this.kind = o.type === 'pose' ? o.pose : o.type; }
    locomote() { return false; }
    begin(A, t) {
      this.tb = t; this.snap = copyC(A.chan); this.from = A.pose; A.pose = this.kind;
      const tm = A.sp.timing;
      this.tm = (this.kind === 'stand' ? tm.stand : this.kind === 'down' ? (this.from === 'stand' ? tm.downFromStand : tm.down) : tm.sit);
      this.end = this.o.dur === undefined ? undefined : t + this.o.dur;
    }
    eval(A, t) {
      const o = this.o, tl = t - this.tb;
      const c = Q.poseC(A, this.kind, o.chan);
      life(A, c, t, Object.assign({}, o, { look: o.look ? false : o.idleLook }));
      if (o.look) { c.lookAt = lookTarget(A, o.look); c.lookW = c.lookAt ? smooth(o.lookFrom || 0.5, (o.lookFrom || 0.5) + 0.6, tl) * (o.lookW || 1) : 0; }
      applyOver(A, c, o.over, t);
      return stagedC(this.snap, c, tl, this.tm);
    }
  };
  SEG.sit = SEG.pose; SEG.down = SEG.pose; SEG.stand = SEG.pose;

  /* TURN on the spot: the head leads, the spine bends, the feet step round */
  SEG.turn = class {
    constructor(o) { this.o = o; this.t = o.t; }
    locomote() { return false; }
    begin(A, t) {
      const o = this.o;
      this.th0 = A.root.th;
      const th1 = o.to !== undefined ? this.th0 + angDiff(this.th0, o.to) : this.th0 + o.by;
      this.d = th1 - this.th0;
      this.dur = o.dur || (0.5 + 0.45 * Math.abs(this.d)) * Math.sqrt(A.k);
      this.tb = t; this.snap = copyC(A.chan); this.end = t + this.dur;
      A.pose = 'stand';
    }
    eval(A, t) {
      const u = clamp((t - this.tb) / this.dur, 0, 1);
      A.root.th = this.th0 + this.d * smooth(0.05, 0.95, u);
      A.fastTurn = u < 1;
      const c = Q.poseC(A, 'stand', this.o.chan);
      const lead = Math.sin(Math.PI * clamp(u * 1.2, 0, 1));
      c.neckYaw += clamp(this.d * 0.35, -0.9, 0.9) * lead; c.headYaw += clamp(this.d * 0.15, -0.4, 0.4) * lead;
      c.bend += clamp(this.d * 0.3, -0.5, 0.5) * lead;
      life(A, c, t, Object.assign({ look: false }, this.o));
      applyOver(A, c, this.o.over, t);
      return stagedC(this.snap, c, t - this.tb, { '*': [0, 0.25] });
    }
  };

  /* ACT: keyed channels (a bark, an alert, a shake): keys [{t, c: {...}, e}] from the current pose */
  SEG.act = class {
    constructor(o) { this.o = o; this.t = o.t; }
    locomote() { return false; }
    begin(A, t) {
      this.tb = t; this.snap = copyC(A.chan);
      if (this.o.pose) A.pose = this.o.pose;
      const base = Q.poseC(A, A.pose);
      this.keys = [{ t: 0, c: this.snap }].concat((this.o.keys || []).map((k) => ({ t: k.t, e: k.e || 'io', c: Object.assign(copyC(base), scaleH(k.c, A.k)) })));
      this.end = t + (this.o.dur || Math.max(...this.keys.map((k) => k.t)));
    }
    eval(A, t) {
      const tl = t - this.tb, K = this.keys;
      let c = K[K.length - 1].c;
      for (let i = 0; i < K.length - 1; i++) if (tl <= K[i + 1].t) { c = blendC(K[i].c, K[i + 1].c, (EASE[K[i + 1].e] || EASE.io)(clamp((tl - K[i].t) / Math.max(K[i + 1].t - K[i].t, 1e-6), 0, 1))); break; }
      c = copyC(c);
      if (this.o.look) { c.lookAt = lookTarget(A, this.o.look); c.lookW = c.lookAt ? (this.o.lookW || 1) : 0; }
      applyOver(A, c, this.o.over, t);
      return c;
    }
  };
  const scaleH = (c, k) => { const o = Object.assign({}, c); for (const key of ['hipH', 'shH', 'pf']) if (o[key] !== undefined) o[key] *= k; return o; };

  /* HEEL: walk at a person's side, match their speed, sit when they stop (and look up), stand when they go */
  SEG.heel = class {
    constructor(o) { this.o = o; this.t = o.t; }
    locomote(A) { return this.state === 'follow'; }
    begin(A, t) {
      this.tb = t; this.snap = copyC(A.chan); this.state = A.pose === 'stand' ? 'follow' : 'sitting'; this.ts = t;
      this.vel = A.vel.slice(); this.hPrev = null; this.hv = [0, 0]; this.still = 0;
      this.end = this.o.dur === undefined ? undefined : t + this.o.dur;
    }
    eval(A, t) {
      const o = this.o, H = A.W.get(o.handler), dt = A.dt;
      const hr = H.root;
      if (this.hPrev) { const vx = (hr.x - this.hPrev[0]) / dt, vz = (hr.z - this.hPrev[1]) / dt; this.hv = [lerp(this.hv[0], vx, 0.3), lerp(this.hv[1], vz, 0.3)]; }
      this.hPrev = [hr.x, hr.z];
      const hsp = Math.hypot(this.hv[0], this.hv[1]);
      const Fh = hdir(hr.th), Rh = hright(hr.th), side = o.side === 'right' ? 1 : -1;
      const lat = (o.lat === undefined ? 0.6 : o.lat) * side * A.k, back = (o.back === undefined ? 0.1 : o.back) * A.k;
      const tx = hr.x + Rh[0] * lat - Fh[0] * back, tz = hr.z + Rh[2] * lat - Fh[2] * back;
      this.still = hsp < 0.06 ? this.still + dt : 0;
      const tl = t - this.ts;
      if (this.state === 'follow') {
        const ex = tx - A.root.x, ez = tz - A.root.z;
        const up = !this.tF || t - this.tF > 0.3;   // after a sit: up on its feet first
        let dvx = up ? this.hv[0] + 3.2 * ex : 0, dvz = up ? this.hv[1] + 3.2 * ez : 0;
        const dsp = Math.hypot(dvx, dvz), vmax = (o.vmax || 4) * A.k;
        if (dsp > vmax) { dvx *= vmax / dsp; dvz *= vmax / dsp; }
        if (hsp < 0.06 && Math.hypot(ex, ez) < 0.14 * A.k) { dvx = 0; dvz = 0; }
        const amax = (o.accel || 3.2) * dt;
        let ax = dvx - this.vel[0], az = dvz - this.vel[1]; const al = Math.hypot(ax, az);
        if (al > amax) { ax *= amax / al; az *= amax / al; }
        this.vel[0] += ax; this.vel[1] += az;
        A.root.x += this.vel[0] * dt; A.root.z += this.vel[1] * dt;
        const sp = Math.hypot(this.vel[0], this.vel[1]);
        const thMove = sp > 1e-4 ? Math.atan2(this.vel[1], this.vel[0]) : A.root.th;
        const want = angLerp(hr.th, thMove, smooth(0.08, 0.3, sp));
        A.root.th += clamp(angDiff(A.root.th, want), -2.6 * dt, 2.6 * dt);
        if (this.still > (o.sitDelay === undefined ? 0.3 : o.sitDelay) && sp < 0.08 && o.sit !== false) { this.state = 'sitting'; this.ts = t; this.snapS = copyC(A.chan); A.pose = 'sit'; this.vel = [0, 0]; }
        const gw = A.gaitW();
        const c = A.sp.moving(A, sp, gw, o);
        if (sp < 0.3) { life(A, c, t, { look: false, pant: o.pant, wag: o.wag }); }
        if (o.glance !== false) { c.lookAt = lookTarget(A, o.handler); c.lookW = 0.35 * (0.5 + 0.5 * Math.sin(t * 0.9 + A.seed)) * smooth(0.2, 1.0, t - this.tb); }
        applyOver(A, c, o.over, t);
        return stagedC(this.snapF || this.snap, c, t - (this.tF || this.tb), { '*': [0, 0.4] });
      }
      // sitting at the handler's side, looking up at them; stands again when they move off
      const c = Q.poseC(A, 'sit', o.sitChan);
      life(A, c, t, { look: false, pant: o.pant, wag: o.wag === undefined ? 0.25 : o.wag, wagHz: 2.2 });
      if (o.lookUp !== false) { c.lookAt = lookTarget(A, o.handler); c.lookW = smooth(0.45, 1.0, tl); }
      if (this.state === 'sitting' && hsp > 0.2 && tl > 0.6) { this.state = 'follow'; this.tF = t; this.snapF = copyC(A.chan); A.pose = 'stand'; this.vel = [this.hv[0] * 0.3, this.hv[1] * 0.3]; }
      applyOver(A, c, o.over, t);
      return stagedC(this.snapS || this.snap, c, tl, A.sp.timing.sit);
    }
  };
  Q.SEG = SEG;

  Q.make = (o, sp, W) => new Q.Animal(o, sp, W);
  LIB.registerAnimal('quadruped', { label: 'Quadruped core', about: 'Shared rig, gaits, footfall, performances and painter kit for four-legged animals.', Q });
})();
