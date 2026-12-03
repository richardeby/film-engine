/* ============================================================================
   MELEE, ROUND 2  [moves2-lab]  -  sword and shield, using the grip layer
   (moves/_grip.js): the blade follows the forearm and the wrist, the shield
   turns with the forearm. Hold the arms with follow: true:
     items: [FILM.hold('sword', { hand: 1, follow: true }), FILM.hold('shield', { hand: 0, follow: true })]

   MOVES.swordGuard({ dur, at })              the stance: left foot forward, blade up, shield across
   MOVES.cut({ kind: 'over' | 'side', at, tempo, lands })
                                              overhead (wind behind the shoulder, the blade comes down
                                              through the line) or from the right (a flat sweep to the left)
   MOVES.thrust({ at, tempo, lands })         chamber at the hip, lunge, the blade in line with the arm
   MOVES.parry({ kind: 'high' | 'right', at, impact, hold })
                                              high: the blade flat over the head against a cut from above;
                                              right: the blade upright on the sword side against a cut from the right
   MOVES.shieldBlock({ at, impact, hold })    the shield comes up square to the blow, the body braces, a jolt
   MOVES.strike({ kind: 'side' | 'over' | 'thrust', at })
                                              a cut or thrust that LANDS: it stops in the body (a bite), then
                                              pulls out. Pair it with MOVES.hit on the one struck (moves/hit.js).
   at: the opponent's name (or a point). Times: each move's impact is at a fixed local time, listed in
   MOVES.MELEE2.IMPACT (scaled by 1/tempo), so a scene starts the answer at the right moment with t:.
   Everything is keyed in the actor's heading frame: hands by IK to [forward, right, up] points,
   elbows by hints, the blade by its direction (keyed, sprung, and kept within the wrist's reach of the
   forearm by _grip.js, so it follows the arm).
   ========================================================================== */
(function () {
  const M = MOVES, V = M.V, GR = window.GRIP;
  const MEL = {};
  MEL.IMPACT = { cut: { over: 0.6, side: 0.58 }, thrust: 0.5, strike: { side: 0.58, over: 0.6, thrust: 0.5 } };
  const fromH = (fr, q) => V.norm(V.add(V.add(V.mul(fr.F, q[0]), V.mul(fr.R, q[1])), [0, q[2], 0]));
  /* the guard, in the heading frame (metres for a 1.76 m body; scaled by H) */
  const GUARD = {
    r: [0.32, 0.2, 1.0], l: [0.3, -0.17, 1.08],
    rHint: [-0.25, 0.85, -0.55], lHint: [-0.15, -0.85, -0.6],
    dir: [0.45, 0.05, 1], face: [1, -0.5, 0.05],
  };
  MEL.GUARD = GUARD;
  const guardBody = (B, H, x) => M.P.stand(B, Object.assign({ ph: B.stand - 0.05 * H, pitch: 0.08, bend: 0.1, nod: 0.08, twist: 0.18,
    rFlex: 0.6, rAbd: 0.3, rElb: 1.4, lFlex: 0.7, lAbd: 0.2, lElb: 1.7 }, x || {}));
  /* where the opponent is: [name|point] -> fn() -> chest point (live) */
  function targetFn(X, at) {
    if (typeof at === 'string') { const T = X.get(at); return (y) => { const S = T && T.skel; if (!S) return null; return y === 'head' ? S.head.slice() : V.vlerp(S.chest, S.pel, 0.25); }; }
    if (Array.isArray(at)) return () => at;
    return () => null;
  }
  /* a melee act. plan(X, k) returns { dur, keys, steps, root, hands: { r: [[tl, [f,s,y]], ...], l }, hints: { r: [[tl, v]], l },
     ik: { r: [[tl, w]], l }, dir: [[tl, [f, r, u]]] (the blade), face: [[tl, [f, r, u]]] (the shield), look } */
  function meleeAct(o, plan) {
    return M.act({ t: o.t }, (X) => {
      const H = X.H, sc = H / 1.76;
      const P = plan(X, sc);
      // start from where the hands are: the first hand key is the live wrist, and IK ramps up from its live weight
      if (X.S0) for (const sd of ['r', 'l']) {
        const L = P.hands && P.hands[sd]; if (!L) continue;
        const w = X.S0.arms[sd === 'r' ? 1 : 0].wr, fr = X.fr, dx = w[0] - X.x0, dz = w[2] - X.z0;
        const cur = [(dx * fr.F[0] + dz * fr.F[2]) / sc, (dx * fr.R[0] + dz * fr.R[2]) / sc, (w[1] - X.gy) / sc];
        if (L[0][0] === 0) L[0] = [0, cur]; else L.unshift([0, cur]);
        const W0 = X.c0[sd + 'IK'] || 0, ik = (P.ik && P.ik[sd]) || [[0, 1]];
        if (W0 < 0.99) { P.ik = P.ik || {}; P.ik[sd] = [[0, W0], [0.16, 1]].concat(ik.filter((q) => q[0] > 0.16)); }
      }
      const tr = {};
      for (const sd of ['r', 'l']) {
        if (P.hands && P.hands[sd]) tr[sd] = GR.track(P.hands[sd].map((q) => [q[0], [q[1][0] * sc, q[1][1] * sc, q[1][2] * sc], q[2]]));
        if (P.hints && P.hints[sd]) tr[sd + 'H'] = GR.track(P.hints[sd]);
        tr[sd + 'W'] = GR.track((P.ik && P.ik[sd]) || [[0, 1]]);
      }
      const dir = GR.track(P.dir || [[0, GUARD.dir]]), face = P.face ? GR.track(P.face) : null;
      const tg = targetFn(X, o.at);
      return {
        dur: P.dur, keys: P.keys, steps: P.steps, root: P.root,
        post: (c, tl, A) => {
          const fr = V.headingFrame(A.root.th);
          for (const sd of ['r', 'l']) {
            if (!tr[sd]) continue;
            const q = tr[sd](tl), w = tr[sd + 'W'](tl);
            c[sd + 'IK'] = w;
            c[sd + 'T'] = M.fp(A, q[0] + (c.pf || 0), q[2], q[1] + (c.ps || 0));
            c[sd + 'Hint'] = fromH(fr, tr[sd + 'H'] ? tr[sd + 'H'](tl) : (sd === 'r' ? GUARD.rHint : GUARD.lHint));
          }
          const hp = tg('head');
          if (hp && P.look !== false) { c.lookW = Math.max(c.lookW || 0, 0.85); c.lookAt = hp; }
          if (P.post) P.post(c, tl, A);
        },
        grip: (tl) => ({ r: { dir: dir(tl), two: !!P.two }, l: { face: face ? face(tl) : GUARD.face } }),
        wpn: { mode: 'back' },
      };
    });
  }
  MEL.act = meleeAct;
  /* feet into the guard stance (left foot forward), only those more than 4 cm off */
  function guardSteps(X, t0, t1) {
    const G = M.guardFeet(X, 0), out = [];
    [['l', 0, 0.2], ['r', 1, -0.42]].forEach(([k, i, dth], j) => {
      const p = X.plants[i], q = G[k];
      if (Math.hypot(p.f - q[0], p.s - q[1]) > 0.04 || Math.abs(V.angDiff(p.th, dth)) > 0.15) out.push({ foot: i, t0: t0 + j * 0.08, t1: t1 + j * 0.08, to: q, th: dth, lift: 0.03 });
    });
    return out;
  }
  MEL.guardSteps = guardSteps;

  M.def('swordGuard', { group: 4, call: "swordGuard({ dur: 1, at: 'B' })", params: 'dur, at (opponent to watch), low (a tired guard: the shield dropped)' }, (o) => meleeAct(o, (X) => {
    const B = X.B, H = X.H, dur = o.dur === undefined ? 1 : o.dur;
    const g = guardBody(B, H, o.low ? { pitch: 0.12, bend: 0.16, nod: 0.12, ph: B.stand - 0.07 * H } : null);
    const lo = !!o.low, tg = Math.min(o.low ? 0.45 : 0.35, dur);   // low: a tired guard, the shield dropped to the side
    return { dur, keys: [{ t: tg, c: g }, { t: dur, c: g }], steps: guardSteps(X, 0.02, 0.24),
      hands: { r: [[0, GUARD.r], [tg, lo ? [0.28, 0.24, 0.9] : GUARD.r]], l: [[0, GUARD.l], [tg, lo ? [0.1, -0.3, 0.88] : GUARD.l]] }, ik: { r: [[0, 0.4], [0.3, 1]], l: [[0, 0.4], [0.3, 1]] },
      dir: [[0, GUARD.dir], [tg, lo ? [0.75, 0.05, 0.5] : GUARD.dir]], face: [[0, GUARD.face], [tg, lo ? [0.6, -0.8, 0] : GUARD.face]],
      post: (c, tl, A) => { const br = Math.sin((tl + A.seed) * 2.1); c.ph += 0.004 * H * br; c.bend += 0.01 * br; } };
  }));

  /* ---- cuts ---- */
  function cutPlan(kind, k, lands) {
    // local times
    const t = { wind: 0.3 * k, top: 0.42 * k, mid: 0.52 * k, hit: 0.6 * k, hold: (lands ? 0.78 : 0.7) * k, end: (lands ? 1.25 : 1.15) * k };
    if (kind === 'side') { t.hit = 0.58 * k; t.mid = 0.5 * k; }
    return t;
  }
  M.def('cut', { group: 4, call: "cut({ kind: 'over', at: 'B' })", params: "kind (over|side), at, tempo, lands (stop in the body), stopped (met by a parry or a shield: stops at the meeting point and rebounds)" }, (o) => meleeAct(o, (X, sc) => {
    const B = X.B, H = X.H, k = 1 / (o.tempo || 1), kind = o.kind || 'over', lands = !!o.lands;
    const t = cutPlan(kind, k, lands);
    const g = guardBody(B, H);
    const lunge = lands ? 0.16 : 0.1, stop = !!o.stopped;
    const keys = [{ t: 0.12 * k, c: g }];
    let hands, hints, dir;
    if (kind === 'over') {
      keys.push({ t: t.top, c: Object.assign({}, g, { pitch: -0.04, bend: -0.06, nod: -0.06, twist: 0.32, ph: B.stand - 0.02 * H, shrugR: 0.025 * H }) });
      keys.push({ t: t.hit, c: Object.assign({}, g, { pitch: 0.3, bend: 0.3, nod: 0.18, twist: -0.18, pf: lunge, ph: B.stand - 0.1 * H, shrugR: 0 }), e: 'in3' });
      keys.push({ t: t.hold, c: Object.assign({}, g, { pitch: 0.32, bend: 0.3, nod: 0.18, twist: -0.2, pf: lunge, ph: B.stand - 0.1 * H }), e: 'lin' });
      keys.push({ t: t.end, c: Object.assign({}, g, { pf: lunge }), e: 'io' });
      const endY = lands ? 1.55 : stop ? 1.8 : 0.98, endS = lands ? -0.02 : 0.06;   // lands: on the far shoulder, the side the shield doesn't cover
      hands = { r: [[0, GUARD.r], [0.12 * k, GUARD.r], [t.wind, [0.08, 0.2, 1.78]], [t.top, [-0.02, 0.17, 1.92]], [t.mid, [0.3, 0.13, 1.82], 'lin'], [t.hit, [0.56, endS, endY], 'out'], [t.hit + 0.06 * k, stop ? [0.46, 0.08, endY + 0.08] : [0.58, endS - 0.01, endY - 0.03], 'out'], [t.hold, stop ? [0.44, 0.1, endY + 0.04] : [0.6, endS - 0.01, endY - 0.05]], [t.end, GUARD.r]],
        l: [[0, GUARD.l], [t.top, [-0.04, -0.34, 0.98]], [t.hit, [0.14, -0.32, 1.0]], [t.end, GUARD.l]] };   // the shield arm drops to the side as the sword goes up
      hints = { r: [[0, GUARD.rHint], [t.wind, [0.35, 0.75, 0.4]], [t.top, [0.45, 0.7, 0.45]], [t.mid, [0.3, 0.75, 0.0]], [t.hit, [-0.1, 0.8, -0.6]], [t.end, GUARD.rHint]] };
      const dHit = lands ? [1, -0.25, -0.32] : stop ? [1, -0.05, -0.1] : [1, 0, -0.65];
      dir = [[0, GUARD.dir], [0.12 * k, GUARD.dir], [t.wind, [-0.5, 0.1, 1]], [t.top, [-1, 0.1, -0.35]], [t.mid, [0.15, 0.02, 1], 'lin'], [t.hit, dHit, 'out'], [t.hold, stop ? [0.8, -0.05, 0.25] : dHit], [t.end, GUARD.dir]];
    } else {
      keys.push({ t: t.top, c: Object.assign({}, g, { twist: 0.6, side: -0.08, pitch: 0.06, ph: B.stand - 0.05 * H, turn: -0.25 }) });
      keys.push({ t: t.hit, c: Object.assign({}, g, { twist: -0.55, side: 0.06, pitch: 0.18, bend: 0.16, pf: lunge, ph: B.stand - 0.08 * H, turn: 0.3 }), e: 'in3' });
      keys.push({ t: t.hold, c: Object.assign({}, g, { twist: -0.6, side: 0.06, pitch: 0.18, bend: 0.16, pf: lunge, ph: B.stand - 0.08 * H, turn: 0.3 }), e: 'lin' });
      keys.push({ t: t.end, c: Object.assign({}, g, { pf: lunge }), e: 'io' });
      const y = lands ? 1.22 : 1.28;
      const hitP = lands ? [0.6, -0.02, y] : stop ? [0.5, 0.12, 1.32] : [0.42, -0.34, y];
      hands = { r: [[0, GUARD.r], [0.12 * k, GUARD.r], [t.wind, [0.0, 0.42, 1.42]], [t.top, [-0.1, 0.44, 1.5]], [stop ? t.mid - 0.02 * k : t.mid, stop ? [0.3, 0.36, 1.38] : [0.42, 0.3, 1.36], 'lin'], [t.hit, hitP, 'out'], [t.hit + 0.06 * k, stop ? [0.4, 0.2, 1.34] : hitP, 'out'], [t.hold, lands ? [0.6, -0.04, y - 0.02] : stop ? [0.38, 0.2, 1.3] : [0.36, -0.4, y - 0.04]], [t.end, GUARD.r]],
        l: [[0, GUARD.l], [t.top, [0.32, -0.08, 1.12]], [t.hit, [0.12, -0.32, 1.02]], [t.end, GUARD.l]] };
      hints = { r: [[0, GUARD.rHint], [t.wind, [-0.3, 0.6, -0.75]], [t.top, [-0.45, 0.55, -0.7]], [t.mid, [-0.2, 0.6, -0.75]], [t.hit, [0.0, 0.4, -0.9]], [t.end, GUARD.rHint]] };
      const dHit = lands ? [0.8, -0.6, -0.05] : stop ? [0.9, -0.42, 0.02] : [0.3, -1, 0];
      dir = [[0, GUARD.dir], [0.12 * k, GUARD.dir], [t.wind, [-0.5, 0.6, 0.55]], [t.top, [-0.8, 0.55, 0.12]], [t.mid, [0.25, 1, 0.1], 'lin'], [t.hit, dHit, 'out'], [t.hold, stop ? [0.7, -0.2, 0.4] : dHit], [t.end, GUARD.dir]];
    }
    const steps = guardSteps(X, 0.0, 0.14).concat([{ foot: 0, t0: t.top - 0.06 * k, t1: t.hit - 0.02 * k, rel: [lunge + 0.08, 0], lift: 0.035 }]);
    return { dur: t.end, keys, steps, hands, hints, dir, ik: { r: [[0, 1]], l: [[0, 1]] } };
  }));

  M.def('thrust', { group: 4, call: "thrust({ at: 'B' })", params: 'at, tempo, lands' }, (o) => meleeAct(o, (X) => {
    const B = X.B, H = X.H, k = 1 / (o.tempo || 1), lands = !!o.lands;
    const t = { ch: 0.3 * k, hit: 0.5 * k, hold: (lands ? 0.72 : 0.62) * k, end: (lands ? 1.2 : 1.05) * k };
    const g = guardBody(B, H);
    const reach = lands ? 0.62 : 0.68;
    const keys = [{ t: 0.1 * k, c: g },
      { t: t.ch, c: Object.assign({}, g, { twist: 0.4, pitch: 0.02, ph: B.stand - 0.07 * H, pf: -0.04 }) },
      { t: t.hit, c: Object.assign({}, g, { twist: -0.35, pitch: 0.3, bend: 0.14, nod: 0.06, pf: 0.24, ph: B.stand - 0.12 * H }), e: 'in3' },
      { t: t.hold, c: Object.assign({}, g, { twist: -0.35, pitch: 0.3, bend: 0.14, pf: 0.24, ph: B.stand - 0.12 * H }), e: 'lin' },
      { t: t.end, c: Object.assign({}, g, { pf: 0.16 }), e: 'io' }];
    const steps = guardSteps(X, 0.0, 0.12).concat([{ foot: 0, t0: t.ch - 0.04 * k, t1: t.hit, rel: [0.36, 0], lift: 0.04 }, { foot: 1, t0: t.hold, t1: t.end - 0.1 * k, rel: [0.18, 0], lift: 0.02 }]);
    return { dur: t.end, keys, steps,
      hands: { r: [[0, GUARD.r], [0.1 * k, GUARD.r], [t.ch, [0.04, 0.24, 1.08]], [t.hit, [reach, 0.04, 1.28], 'out'], [t.hold, [reach, 0.04, 1.27]], [t.end, GUARD.r]], l: [[0, GUARD.l], [t.ch, [0.32, -0.1, 1.1]], [t.hit, [0.14, -0.3, 1.02]], [t.end, GUARD.l]] },
      hints: { r: [[0, GUARD.rHint], [t.ch, [-0.6, 0.6, -0.5]], [t.hit, [-0.2, 0.5, -0.85]], [t.end, GUARD.rHint]] },
      dir: [[0, GUARD.dir], [0.1 * k, GUARD.dir], [t.ch, [1, -0.05, 0.2]], [t.hit, [1, -0.03, 0.02], 'out'], [t.hold, [1, -0.03, 0.0]], [t.end, GUARD.dir]] };
  }));

  M.def('parry', { group: 4, call: "parry({ kind: 'high', at: 'A', impact: 0.4 })", params: 'kind (high|right), at, impact (local s of the blow), hold' }, (o) => meleeAct(o, (X) => {
    const B = X.B, H = X.H, kind = o.kind || 'high';
    const ti = o.impact === undefined ? 0.38 : o.impact, up = Math.min(0.24, ti * 0.8), end = ti + (o.hold === undefined ? 0.2 : o.hold) + 0.38;
    const g = guardBody(B, H);
    const P = kind === 'high' ? { r: [0.22, 0.22, 1.9], hint: [0.1, 0.9, -0.2], dir: [0.55, -0.75, 0.25], body: { pitch: 0.02, bend: 0.0, nod: -0.06, ph: B.stand - 0.07 * H, twist: 0.1 } }
      : { r: [0.34, 0.36, 1.24], hint: [-0.3, 0.8, -0.5], dir: [0.2, 0.15, 1], body: { twist: 0.32, pitch: 0.06, ph: B.stand - 0.06 * H, turn: -0.15 } };
    const jolt = kind === 'high' ? [0.0, 0.0, -0.07] : [-0.04, -0.05, 0];
    const at = (d) => [P.r[0] + d[0], P.r[1] + d[1], P.r[2] + d[2]];
    const keys = [{ t: up, c: Object.assign({}, g, P.body), e: 'out' }, { t: ti, c: Object.assign({}, g, P.body) },
      { t: ti + 0.06, c: Object.assign({}, g, P.body, { ph: P.body.ph - 0.03 * H, pitch: P.body.pitch - 0.05 }), e: 'out' },
      { t: ti + 0.06 + (o.hold === undefined ? 0.2 : o.hold), c: Object.assign({}, g, P.body) }, { t: end, c: g }];
    return { dur: end, keys, steps: guardSteps(X, 0, 0.12),
      hands: { r: [[0, GUARD.r], [up, P.r, 'out'], [ti, P.r], [ti + 0.06, at(jolt), 'out'], [ti + 0.06 + (o.hold === undefined ? 0.2 : o.hold), P.r], [end, GUARD.r]], l: [[0, GUARD.l], [up, [0.26, -0.2, 1.1]], [end, GUARD.l]] },
      hints: { r: [[0, GUARD.rHint], [up, P.hint], [end - 0.2, P.hint], [end, GUARD.rHint]] },
      dir: [[0, GUARD.dir], [up, P.dir, 'out'], [end - 0.25, P.dir], [end, GUARD.dir]] };
  }));

  M.def('shieldBlock', { group: 4, call: "shieldBlock({ at: 'A', impact: 0.35 })", params: 'at, impact (local s of the blow), hold, high' }, (o) => meleeAct(o, (X) => {
    const B = X.B, H = X.H;
    const ti = o.impact === undefined ? 0.35 : o.impact, up = Math.min(0.22, ti * 0.8), hold = o.hold === undefined ? 0.25 : o.hold, end = ti + hold + 0.4;
    const g = guardBody(B, H);
    const hi = o.high === false ? 1.22 : 1.4;
    const body = { ph: B.stand - 0.1 * H, pitch: 0.16, bend: 0.2, nod: 0.18, twist: -0.12, turn: 0.08 };
    const keys = [{ t: up, c: Object.assign({}, g, body), e: 'out' }, { t: ti, c: Object.assign({}, g, body) },
      { t: ti + 0.07, c: Object.assign({}, g, body, { pitch: 0.02, bend: 0.12, ph: body.ph - 0.02 * H, pf: -0.06 }), e: 'out' },
      { t: ti + 0.07 + hold, c: Object.assign({}, g, body, { pf: -0.06 }) }, { t: end, c: Object.assign({}, g, { pf: -0.06 }) }];
    const L = [0.44, 0.0, hi], Lj = [0.36, 0.02, hi - 0.02];
    return { dur: end, keys, steps: guardSteps(X, 0, 0.12).concat([{ foot: 1, t0: ti + 0.05, t1: ti + 0.25, rel: [-0.08, 0.02], lift: 0.02 }]),
      hands: { l: [[0, GUARD.l], [up, L, 'out'], [ti, L], [ti + 0.07, Lj, 'out'], [ti + 0.07 + hold, L], [end, GUARD.l]], r: [[0, GUARD.r], [up, [0.2, 0.26, 0.98]], [end, GUARD.r]] },
      hints: { l: [[0, GUARD.lHint], [up, [-0.1, -0.95, -0.3]], [end - 0.15, [-0.1, -0.95, -0.3]], [end, GUARD.lHint]] },
      face: [[0, GUARD.face], [up, [1, 0.08, 0.22], 'out'], [ti, [1, 0.08, 0.22]], [ti + 0.07, [1, -0.05, 0.32], 'out'], [ti + 0.07 + hold, [1, 0.08, 0.22]], [end, GUARD.face]],
      dir: [[0, GUARD.dir], [up, [0.3, 0.3, 1]], [end, GUARD.dir]] };
  }));

  /* a two-handed spear thrust: both hands on the shaft (hold the spear with hand2, follow: true; the shaft
     runs from the rear hand through the front one, so it points wherever the two hands put it) */
  M.def('spearThrust', { group: 4, call: "spearThrust({ at: 'B' })", params: 'at, tempo, high (aim at the head)' }, (o) => meleeAct(o, (X) => {
    const B = X.B, H = X.H, k = 1 / (o.tempo || 1);
    const t = { ch: 0.32 * k, hit: 0.52 * k, hold: 0.66 * k, end: 1.1 * k };
    const y = o.high ? 0.12 : 0;
    const ready = { r: [-0.12, 0.2, 1.0], l: [0.36, -0.02, 1.08] }, ch = { r: [-0.3, 0.22, 1.0], l: [0.16, 0.0, 1.06] }, hit = { r: [0.12, 0.14, 1.1 + y], l: [0.56, -0.02, 1.2 + y] };
    const st = M.P.stand(B, { ph: B.stand - 0.05 * H, pitch: 0.1, bend: 0.1, twist: 0.35 });
    const keys = [{ t: 0.12 * k, c: st },
      { t: t.ch, c: Object.assign({}, st, { twist: 0.55, pitch: 0.04, pf: -0.05, ph: B.stand - 0.07 * H }) },
      { t: t.hit, c: Object.assign({}, st, { twist: 0.05, pitch: 0.32, bend: 0.16, pf: 0.26, ph: B.stand - 0.12 * H }), e: 'in3' },
      { t: t.hold, c: Object.assign({}, st, { twist: 0.05, pitch: 0.32, bend: 0.16, pf: 0.26, ph: B.stand - 0.12 * H }), e: 'lin' },
      { t: t.end, c: Object.assign({}, st, { pf: 0.18 }), e: 'io' }];
    const steps = guardSteps(X, 0.0, 0.12).concat([{ foot: 0, t0: t.ch - 0.04 * k, t1: t.hit, rel: [0.38, 0], lift: 0.04 }, { foot: 1, t0: t.hold, t1: t.end - 0.1 * k, rel: [0.2, 0], lift: 0.02 }]);
    return { dur: t.end, keys, steps,
      hands: { r: [[0, ready.r], [0.12 * k, ready.r], [t.ch, ch.r], [t.hit, hit.r, 'out'], [t.hold, hit.r], [t.end, ready.r]], l: [[0, ready.l], [0.12 * k, ready.l], [t.ch, ch.l], [t.hit, hit.l, 'out'], [t.hold, hit.l], [t.end, ready.l]] },
      hints: { r: [[0, [-0.4, 0.7, -0.6]]], l: [[0, [-0.2, -0.6, -0.8]]] }, two: true };
  }));

  /* a strike that lands: the cut or thrust stops in the body, then pulls out */
  M.def('strike', { group: 4, call: "strike({ kind: 'side', at: 'B' })", params: 'kind (side|over|thrust), at, tempo' }, (o) => {
    const kind = o.kind || 'side';
    return kind === 'thrust' ? M.thrust(Object.assign({}, o, { lands: true, label: o.label || 'strike' })) : M.cut(Object.assign({}, o, { kind, lands: true, label: o.label || 'strike' }));
  });

  M.MELEE2 = MEL;
})();
