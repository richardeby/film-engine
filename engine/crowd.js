/* ============================================================================
   CROWDS for the painted engine (v2).
   ----------------------------------------------------------------------------
   A crowd is simulated as agents on the ground plane (fixed 48 Hz steps, seeded,
   so it is deterministic): each has its own speed, lane, start delay, gait and
   reaction. Steering = goal + lane keeping + obstacle avoidance (look-ahead,
   each agent commits to a side) + separation + inertia. An event (a point and a
   time) is heard with a delay that grows with distance plus a personal reaction
   time; then each agent looks, and stops, slows, steps back or carries on.
   The resulting paths become ordinary actor performances (move / turn / hold
   segments), so every crowd member gets planted footsteps like the leads.
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp, smooth } = SE;
  const FIG = SE.FIG;
  const CROWD = {};
  const COLS = {
    robe: ['#3a4672', '#8a3e36', '#6a4a3a', '#3e6a66', '#5a5a3a', '#9a6a3a', '#4a3a5a', '#2e3a66', '#7a5a46', '#5a3a3a', '#405a46', '#b0603a'],
    light: ['#c4b494', '#c8b89a', '#a89878', '#d0c0a0', '#9a8a6a'],
    skin: ['#7a4c34', '#835438', '#6a4430', '#8a5a3c', '#5e3a2a', '#7e5034'],
    hair: ['#1a1416', '#141012', '#2a2020', '#5a5250', '#1c1614'],
  };

  CROWD.build = function (c, W) {
    const r = SE.rng(c.seed || 99);
    const pick = (a) => a[Math.floor(r() * a.length)];
    const N = c.n || 24, dt = 1 / 48, dur = c.duration;
    const agents = [];
    for (let i = 0; i < N; i++) {
      const kind = r() < 0.12 ? 'child' : r() < 0.16 ? 'elder' : 'adult';
      const lane = lerp(c.z0, c.z1, (i + r() * 0.8) / N);
      const x = lerp(c.x0, c.x1, r()) - (kind === 'child' ? 0 : 0);
      const ag = {
        i, kind, x, z: lane + (r() - 0.5) * 0.4, lane, vx: 0, vz: 0,
        speed: kind === 'elder' ? lerp(0.85, 1.0, r()) : kind === 'child' ? lerp(1.25, 1.45, r()) : lerp(1.15, 1.5, r()),
        start: r() * (c.stagger || 1.2), side: r() < 0.5 ? -1 : 1, committed: 0,
        react: null, reactT: 0, hold: 0, path: [],
      };
      agents.push(ag);
    }
    // the event: who does what
    const E = c.event;
    for (const a of agents) {
      const roll = r();
      a.react = roll < 0.42 ? 'stop' : roll < 0.62 ? 'slow' : roll < 0.74 ? 'back' : 'look';
      a.reactDelay = 0.12 + r() * 0.45;
      a.holdDur = lerp(0.9, 2.0, r());
    }
    const obst = c.obstacles || [];
    const steps = Math.ceil(dur / dt);
    for (let k = 0; k <= steps; k++) {
      const t = k * dt;
      for (const a of agents) {
        a.path.push({ t, x: a.x, z: a.z, vx: a.vx, vz: a.vz });
        if (t < a.start) continue;
        let dx = 1, dz = (a.lane - a.z) * 0.35;
        let sp = a.speed;
        // event
        if (E && t >= E.t) {
          const dist = Math.hypot(a.x - E.x, a.z - E.z);
          const tr = E.t + dist / 340 + a.reactDelay;
          if (t >= tr) {
            const since = t - tr;
            if (a.react === 'stop') sp *= since < a.holdDur ? 0 : smooth(0, 0.8, since - a.holdDur);
            else if (a.react === 'slow') sp *= 0.45 + 0.55 * smooth(0, 1.5, since - 1.0);
            else if (a.react === 'back') {
              if (since < 0.55) { const ex = a.x - E.x, ez = a.z - E.z, el = Math.hypot(ex, ez) || 1; dx = ex / el * 0.7; dz = ez / el * 0.7; sp = 0.9; }
              else sp *= since < 0.55 + a.holdDur ? 0 : smooth(0, 0.8, since - 0.55 - a.holdDur);
            }
          }
        }
        // obstacles: look ahead, commit to a side, push out when close
        for (const o of obst) {
          const ox = a.x - o.x, oz = a.z - o.z;
          const nx = ox / o.rx, nz = oz / o.rz, dn = Math.hypot(nx, nz);
          if (ox < 0.6 && ox > -7 && Math.abs(nz) < 1.55) {
            if (!a.committed) a.committed = Math.abs(nz) > 0.15 ? Math.sign(nz) : a.side;
            const ahead = smooth(-7, -1.2, ox) * (1 - smooth(1.1, 1.55, Math.abs(nz)));
            dz += a.committed * 1.3 * ahead;
          } else if (ox > 0.6) a.committed = 0;
          if (dn < 1.25) { const push = (1.25 - dn) * 4; dx += nx / (dn || 1) * push * 0.5; dz += nz / (dn || 1) * push; }
        }
        // separation
        for (const b of agents) {
          if (b === a || t < b.start) continue;
          const sx = a.x - b.x, sz = a.z - b.z, d = Math.hypot(sx, sz);
          if (d < 0.85 && d > 1e-4) { const k2 = (0.85 - d) / 0.85; dx += sx / d * k2 * 1.2; dz += sz / d * k2 * 1.6; }
        }
        const dl = Math.hypot(dx, dz) || 1;
        const tx = dx / dl * sp, tz = dz / dl * sp;
        const acc = sp < 0.05 ? 3.2 : 2.2;
        a.vx += (tx - a.vx) * Math.min(1, dt * acc); a.vz += (tz - a.vz) * Math.min(1, dt * acc * 1.3);
        a.x += a.vx * dt; a.z += a.vz * dt;
      }
    }
    // paths -> performances
    const specs = [];
    for (const a of agents) {
      const P = a.path;
      // samples at the actor rate (96 Hz), heading from smoothed velocity
      const smp = [];
      const n = Math.ceil(dur * 96);
      let th = 0;
      for (let j = 0; j <= n; j++) {
        const t = j / 96, f = Math.min(t / dt, P.length - 1.001), i0 = Math.floor(f), u = f - i0;
        const p = P[i0], q = P[i0 + 1];
        const x = lerp(p.x, q.x, u), z = lerp(p.z, q.z, u), vx = lerp(p.vx, q.vx, u), vz = lerp(p.vz, q.vz, u);
        const v = Math.hypot(vx, vz);
        if (v > 0.15) th = FIG.V.angLerp(th, Math.atan2(vz, vx), 0.08);
        smp.push({ t, x, z, v, th });
      }
      // split into moving / standing intervals
      const segs = [];
      const still = (j) => smp[j].v < 0.1;
      let j = 0;
      while (j < smp.length && smp[j].t < a.start) j++;
      // the first sample of motion
      let cur = j;
      while (cur < smp.length) {
        // moving run
        let k = cur; while (k < smp.length && !(still(k) && smp.slice(k, k + 30).every((s, ii) => still(k + ii) || k + ii >= smp.length))) k++;
        const run = smp.slice(cur, Math.min(k + 1, smp.length));
        if (run.length > 6) segs.push({ type: 'move', t: run[0].t, samples: run, stop: k < smp.length - 1, blend: 0.2, cadence: a.cad, arms: a.arms, lean: a.lean });
        if (k >= smp.length - 1) break;
        let m = k; while (m < smp.length && still(m)) m++;
        const tStop = smp[k].t, tGo = m < smp.length ? smp[m].t : dur + 1;
        if (E) {
          const S0 = smp[k];
          const to = Math.atan2(E.z - S0.z, E.x - S0.x);
          const d = FIG.V.angDiff(S0.th, to);
          if (Math.abs(d) > 0.5 && tGo - tStop > 0.9) segs.push({ type: 'turn', t: tStop + 0.35, by: d * 0.55, dur: 0.7 });
        }
        segs.push({ type: 'hold', t: undefined, gap: 0.0, dur: 0.1, sway: 0.5, blend: 0.3 });
        cur = m;
      }
      a.cad = 1; a.arms = 1;
      const kind = a.kind;
      const body = kind === 'child' ? { height: lerp(1.12, 1.32, r()), bulk: lerp(0.85, 0.95, r()), head: 1.18 }
        : kind === 'elder' ? { height: lerp(1.58, 1.72, r()), bulk: lerp(0.9, 1.15, r()), stoop: lerp(0.12, 0.22, r()) }
          : { height: lerp(1.58, 1.86, r()), bulk: lerp(0.86, 1.28, r()), belly: r() < 0.25 ? 1.2 : 1 };
      const skirt = r() < 0.45 ? 'robe' : r() < 0.5 ? 'tunic' : null;
      const hairStyle = pick(kind === 'elder' ? ['short', 'bun', 'wrap'] : ['short', 'bun', 'tail', 'wrap', 'long', 'short']);
      const look = { top: pick(COLS.robe), legs: r() < 0.5 ? pick(COLS.robe) : '#3a3038', skin: pick(COLS.skin), hair: kind === 'elder' ? '#6a6262' : pick(COLS.hair), hairStyle, wrap: pick(COLS.light.concat(COLS.robe)), skirt, belt: r() < 0.5 ? pick(COLS.light) : null, sleeves: r() < 0.4 ? 'short' : 'long' };
      if (skirt) look.skirtCol = r() < 0.5 ? look.top : pick(COLS.robe);
      const cad = (kind === 'child' ? 1.12 : kind === 'elder' ? 0.9 : 1) * lerp(0.93, 1.07, r());
      for (const s of segs) if (s.type === 'move') { s.cadence = cad; s.arms = (kind === 'elder' ? 0.55 : 1) * lerp(0.65, 1.2, r()); s.lean = lerp(-0.02, 0.05, r()); s.width = lerp(0.85, 1.2, r()); }
      const lookAt = E ? [E.x, 0.6, E.z] : null;
      const tReact = E ? E.t + Math.hypot(a.x - E.x, a.z - E.z) / 340 + a.reactDelay : 1e9;
      // everyone turns their head toward the event (on top of whatever the body does)
      const over = { lookAt: () => lookAt, lookW: (t) => (t < tReact ? 0 : smooth(tReact, tReact + 0.35, t) * (1 - 0.6 * smooth(tReact + 2.6, tReact + 4.2, t))) };
      // some of the ones who stop point at it (an arm is far more readable than a head turn at this size)
      if (E && a.react === 'stop' && r() < 0.6) {
        const pw = (t) => smooth(tReact + 0.25, tReact + 0.6, t) * (1 - smooth(tReact + 1.6, tReact + 2.1, t));
        over.rIK = pw; over.rT = (t, A) => { const S = A.skel; if (!S) return null; const d = FIG.V.norm([E.x - S.shR[0], 0, E.z - S.shR[2]]); return [S.shR[0] + d[0] * 0.55 * A.B.H / 1.7, S.shR[1] + 0.12, S.shR[2] + d[2] * 0.55 * A.B.H / 1.7]; };
        a.points = true;
      }
      // things people carry: a basket on the head (one hand steadies it) or a bundle on the back
      const items = [];
      const carry = kind === 'adult' ? (r() < 0.22 ? (a.points ? 'bundle' : 'basket') : r() < 0.2 ? 'bundle' : null) : null;
      if (carry === 'basket' && !a.points) {
        const it = CROWD.basket(body.height || 1.7, pick(['#9a8050', '#a08a5a', '#8a7048']));
        items.push(it);
        over.rIK = 1; over.rT = (t, A) => (A.skel ? it.grip(A.skel) : null); over.rHint = null;
      } else if (carry === 'bundle') items.push(CROWD.bundle(body.height || 1.7, pick(COLS.light)));
      for (const s of segs) s.over = over;
      specs.push({ name: 'c' + a.i, body, look, items, x: smp[Math.max(0, Math.min(j, smp.length - 1))].x, z: smp[Math.max(0, Math.min(j, smp.length - 1))].z, th: 0, perf: segs, seed: a.i * 1.7 + 0.3, springHz: lerp(2.8, 3.6, r()) });
    }
    W.crowdAgents = agents;
    if (c.costume || c.dress) CROWD.dress(specs, c);
    return specs;
  };
  /* [port-back 2] crowd costumes. c.costume is one costume name, or a list to mix whose entries are names or
     { costume, w (weight, default 1), looks: [..] (one picked per person), look: {..} (over every look) }.
     Without its own looks an entry uses the costume's: its variants (named looks, plain data) or its
     catalog looks; a costume with neither is worn as it is. The person keeps the crowd's skin, hair colour
     and build; the costume's look (and the picked variant) decide the clothes. c.looks (a list) and
     c.look apply to every entry that has none of its own. Last, c.dress(spec, i, rng) may change anything.
     The picks use their own rng (from c.seed), so a crowd walks exactly the same paths with or without
     costumes, and a crowd without costume or dress is built exactly as before. Costume modules must be
     loaded (FILM.make's crowd is built in scene.init, after the loader; LIB.needsOf names every entry). */
  CROWD.dress = function (specs, c) {
    const rc = SE.rng(((c.seed || 99) * 7919 + 17) >>> 0);
    const ents = (c.costume ? [].concat(c.costume) : []).filter(Boolean).map((e) => (typeof e === 'string' ? { costume: e } : e));
    const reg = (SE.LIB && SE.LIB.costumes) || {};
    const looksOf = (e) => {
      const own = e.looks || c.looks;
      if (own && own.length) return own;
      const C = reg[e.costume];
      if (C && C.variants) { const v = Object.keys(C.variants).map((k) => C.variants[k]); if (v.length) return v; }
      if (C && C.catalog && C.catalog.looks && C.catalog.looks.length) return C.catalog.looks;
      return [null];
    };
    const total = ents.reduce((s, e) => s + (e.w === undefined ? 1 : e.w), 0);
    specs.forEach((sp, i) => {
      if (ents.length) {
        let u = rc() * total, e = ents[ents.length - 1];
        for (const x of ents) { u -= (x.w === undefined ? 1 : x.w); if (u < 0) { e = x; break; } }
        const L = looksOf(e), v = L[Math.floor(rc() * L.length)];
        sp.costume = e.costume;
        sp.look = Object.assign({ skin: sp.look.skin, hair: sp.look.hair }, v, e.look || c.look);
      }
      if (c.dress) c.dress(sp, i, rc);
    });
    return specs;
  };
  /* carried items: drawn as parts of the figure so they sort with its limbs */
  const V = FIG.V;
  CROWD.basket = function (Hh, col) {
    const it = {
      pos: (S) => V.madd(S.head, S.fh.U, 0.085 * Hh),
      grip: (S) => V.madd(V.madd(it.pos(S), S.fc.R, 0.075 * Hh), [0, 1, 0], 0.01 * Hh),
      part(S, cam, st, fi, A, mirror) {
        const c = it.pos(S), p = cam.pk(c[0], c[1], c[2], mirror), k = p[3];
        const w = 0.115 * Hh * k, h = 0.07 * Hh * k;
        return { d: p[2] - 0.03, kind: 'basket', draw(ctx, P) {
          const path = (cx) => { cx.beginPath(); cx.moveTo(p[0] - w * 0.75, p[1]); cx.lineTo(p[0] - w, p[1] - h); cx.quadraticCurveTo(p[0], p[1] - h * 1.25, p[0] + w, p[1] - h); cx.lineTo(p[0] + w * 0.75, p[1]); cx.closePath(); };
          SE.Paint.rim(ctx, path, SE.css(st.shade(col, 0.85)), P.rimC, P.ox, P.oy, P.ra);
          ctx.strokeStyle = SE.css(st.shade('#4a3a24', 0.8), 0.6); ctx.lineWidth = Math.max(0.5, 0.004 * Hh * k);
          for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(p[0] - w * (0.75 + 0.08 * i), p[1] - h * i / 3); ctx.lineTo(p[0] + w * (0.75 + 0.08 * i), p[1] - h * i / 3); ctx.stroke(); }
        } };
      },
    };
    return it;
  };
  CROWD.bundle = function (Hh, col) {
    return {
      part(S, cam, st, fi, A, mirror) {
        const c = V.madd(V.vlerp(S.chest, S.waist, 0.35), S.fc.F, -0.12 * Hh), p = cam.pk(c[0], c[1], c[2], mirror), k = p[3];
        const q = cam.pk(...V.madd(c, S.fc.U, 0.14 * Hh), mirror);
        return { d: p[2] + 0.02, kind: 'bundle', draw(ctx, P) {
          const poly = FIG.chaikin(FIG.ribbon([[q[0], q[1]], [p[0], p[1]]], [0.09 * Hh * k, 0.11 * Hh * k], 1, 1), 1);
          SE.Paint.rim(ctx, FIG.pathOf([poly]), SE.css(st.shade(col, 0.8)), P.rimC, P.ox, P.oy, P.ra);
        } };
      },
    };
  };
  SE.CROWD = CROWD;
  window.CROWD = CROWD;
})(window.SE);
