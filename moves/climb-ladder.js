/* climbLadder: up a ladder, hand over hand, one rung at a time.
   MOVES.climbLadder({ ladder, rungs = 5 })     ladder: MOVES.places.ladder({...}) (leans toward +z)
   Returns [approach, turn, climb]: walks to the foot of the ladder, turns to face it, then climbs:
   the hands take rungs above the head (IK-locked to each rung), each foot lifts back, up and onto
   the next rung (the ball of the foot on the rung, planted), the opposite hand moves up with it,
   the pelvis rises with each push and the body follows the ladder's lean. Ends holding on. */
(function () {
  const M = MOVES, V = M.V, PL = M.places, { smooth } = SE;
  M.def('climbLadder', { group: 3, call: 'climbLadder({ ladder, rungs:5 })', params: 'ladder (MOVES.places.ladder), rungs (how many rungs the feet climb)' }, (o) => {
    const L = o.ladder, n = o.rungs || 5;
    const approach = PL.walkTo((A) => [L.x, L.z - 0.5], { speed: o.speed || 1.2, accel: 1.6, decel: 2.0 });
    const turn = M.turnTo({ to: Math.PI / 2, dur: 0.55 });
    const act = M.act({}, (X) => {
      const B = X.B, H = X.H, w = B.stanceHalf, st = M.P.stand(B);
      const loc = (x, z) => X.local([x, z]);
      const footOn = (k, sd) => { const r = L.rungAt(k); const q = loc(L.x + sd * 0.11, r.z - 0.13); return [q[0], q[1], r.y + 0.015]; };
      const handOn = (k, sd) => { const r = L.rungAt(k); return [L.x + sd * 0.17, r.y - 0.01, r.z - 0.045]; };
      const yF = [0, 0], fr = [-1, -1];           // foot heights, rung index (-1 = sand)
      const hr = [0, 0];
      // hands start on the rungs just above the head
      const handRung = (P) => { let k = 0; for (let j = 0; j < L.rungs.length; j++) if (L.rungs[j] <= P + 0.72) k = j; return k; };
      const pel = (y0, y1) => (y0 + y1) / 2 + B.stand - 0.05 * H;
      let P = pel(0, 0);
      hr[0] = handRung(P) - 1; hr[1] = handRung(P);
      const T0 = 0.45, dt = 0.62;
      const keys = [], steps = [], Pk = [{ t: 0, P: B.stand }, { t: T0, P }];
      const lH = handOn(hr[0], -1), rH = handOn(hr[1], 1);
      const hints = { lHint: V.norm([-0.5, -0.8, -0.2]), rHint: V.norm([0.5, -0.8, -0.2]) };
      keys.push({ t: T0 - 0.05, c: Object.assign({}, st, { ph: P - 0.03 * H, pitch: 0.12, bend: 0.04, nod: -0.3, lIK: 1, rIK: 1, lT: lH, rT: rH }, hints), e: 'io' });
      let t = T0;
      for (let k = 0; k < n; k++) {
        const i = (k + 1) % 2, sd = i ? 1 : -1;            // right foot first
        const other = 1 - i;
        const target = fr[other] + 1;                     // one rung above the other foot
        const from = fr[i] < 0 ? [X.plants[i].f, X.plants[i].s, 0] : footOn(fr[i], sd);
        const to = footOn(target, sd);
        steps.push(...PL.footPath(i, t, t + 0.36, PL.via([[from[0], from[1], from[2], 0.3], [Math.min(from[0], to[0]) - 0.12, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2 + 0.08, 0.1], [to[0] - 0.04, to[1], to[2] + 0.06, 0], [to[0], to[1], to[2], 0]])));
        fr[i] = target; yF[i] = to[2];
        // the opposite hand moves up with the foot
        const h = other, hs = h ? 1 : -1;
        const P1 = pel(yF[0], yF[1]);
        const hk = Math.max(hr[h] + 1, Math.min(handRung(P1), L.rungs.length - 1));
        const a = handOn(hr[h], hs), b = handOn(hk, hs);
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.05, (a[2] + b[2]) / 2 - 0.12];
        const ch = {}; ch[h ? 'rT' : 'lT'] = mid;
        keys.push({ t: t + 0.12, c: ch, e: 'io' });
        const ch2 = {}; ch2[h ? 'rT' : 'lT'] = b;
        keys.push({ t: t + 0.3, c: ch2, e: 'io' });
        hr[h] = hk;
        // the push: the pelvis rises once the foot is on the rung
        Pk.push({ t: t + 0.36, P: P }, { t: t + dt, P: P1 });
        P = P1;
        t += dt;
      }
      // pelvis, body lean with the ladder, root follows the lean
      const PofT = (tt) => { for (let j = 0; j < Pk.length - 1; j++) { const a = Pk[j], b = Pk[j + 1]; if (tt <= b.t) return a.P + (b.P - a.P) * smooth(a.t, b.t, tt); } return Pk[Pk.length - 1].P; };
      const zRoot = (tt) => L.zAt(Math.max(0, PofT(tt) - 0.25)) - 0.36;
      for (const k of PL.curve(T0, t + 0.3, 0.05, (tt) => ({ ph: PofT(tt) + 0.012 * H * Math.sin(Math.PI * ((tt - T0) / dt % 1)), pitch: 0.14, bend: 0.06, nod: -0.32 + 0.06 * Math.sin(tt * 4) }))) keys.push(k);
      const root = []; for (let tt = 0; tt <= t + 0.3 + 1e-6; tt += 0.05) { const q = loc(L.x, zRoot(tt)), k = smooth(0, T0, tt); root.push({ t: tt, f: q[0] * k, s: q[1] * k, e: 'lin' }); }
      return { dur: t + 0.5, keys, steps, root, breathe: 0.6, breatheFrom: t, breathT: 1.8 };
    });
    return [approach, turn, act];
  });
})();
