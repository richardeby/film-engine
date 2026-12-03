/* takeCover: get to a wall and use it.
   MOVES.takeCover({ spot, gait:'sneak'|'crouch'|'walk', speed })
   spot = STAGE.coverSpot(box, face, u) or any { x, z, th, low, box, face } where (x, z) is 15 cm
   off the face and th faces away from it.
   - high wall: arrive beside the spot, turn, two steps back until the back meets the wall, the
     shoulders hit and settle, palms flat on the wall by the hips (a weapon stays at low ready),
     the head turns toward the nearer corner, quick tense breathing.
   - low wall (under 1.25 m): arrive facing the wall and drop onto the right knee behind it,
     head below the top, weapon at low ready.
   Stores the cover on the actor (A.mx.cover) so peek() knows the wall, the corner and the pose. */
(function () {
  const M = MOVES, V = M.V;
  function coverInfo(spot) {
    const b = spot.box, n = [Math.cos(spot.th), Math.sin(spot.th)];   // outward normal (x, z)
    const along = [-n[1], n[0]];                                         // along the face
    // nearer corner along the face
    const ends = b ? [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]] : [];
    let best = null;
    for (const e of ends) {
      const dx = e[0] - spot.x, dz = e[1] - spot.z;
      const off = Math.abs(dx * n[0] + dz * n[1]);      // corners on this face are ~0.15 off
      if (off > 0.4) continue;
      const a = dx * along[0] + dz * along[1];
      if (!best || Math.abs(a) < Math.abs(best.a)) best = { a, p: e };
    }
    const dir = best ? [along[0] * Math.sign(best.a), along[1] * Math.sign(best.a)] : along;
    return { spot, n, dir, corner: best ? best.p : [spot.x + dir[0], spot.z + dir[1]], dist: best ? Math.abs(best.a) : 1, low: !!spot.low, top: b ? b.y1 : 1 };
  }
  M.coverInfo = coverInfo;
  M.def('takeCover', { group: 1, call: 'takeCover({ spot: STAGE.coverSpot(wall, "front", 0.8) })', params: 'spot {x,z,th,low,box}, gait (sneak|crouch|walk), speed' }, (o) => {
    const spot = o.spot, C = coverInfo(spot);
    const gaitF = o.gait === 'walk' ? M.walk : o.gait === 'crouch' ? M.crouchWalk : M.sneak;
    if (!C.low) {
      // HIGH: arrive 0.32 m out from the spot, turn away from the wall, back into it
      const P1 = [spot.x + C.n[0] * 0.32, spot.z + C.n[1] * 0.32];
      const press = M.act({}, (X) => {
        const B = X.B, H = X.H, w = B.stanceHalf * 1.15;
        // where the corner is, relative to the actor (right side = +)
        const side = Math.sign(V.dot([C.dir[0], 0, C.dir[1]], X.fr.R)) || 1;
        const wallPt = (s, y) => { const p = X.pt(-0.32 - 0.14, s, y); return p; };
        const cp = M.P.stand(B, { ph: B.stand - 0.035 * H, pitch: -0.04, bend: -0.02, nod: -0.06, shrugL: -0.004 * H, shrugR: -0.004 * H,
          turn: 0.75 * side, twist: 0.08 * side, lookW: 0 });
        const handL = wallPt(-0.2 * H, 0.5 * H), handR = wallPt(0.2 * H, 0.5 * H);
        const hands = X.mx.kit ? {} : { lIK: 1, rIK: 1, lT: handL, rT: handR, lHint: V.norm([X.fr.F[0], -0.6, X.fr.F[2]]), rHint: V.norm([X.fr.F[0], -0.6, X.fr.F[2]]) };
        const keys = [
          { t: 0.12, c: Object.assign(M.P.stand(B, { ph: B.stand - 0.02 * H, pitch: 0.08, bend: 0.05, nod: 0.05, turn: 0.35 * side }), {}) },
          { t: 0.42, c: Object.assign({}, cp, { ph: B.stand - 0.05 * H, pitch: -0.1, bend: -0.06, nod: -0.12 }, hands), e: 'in' },   // shoulders hit the wall
          { t: 0.62, c: Object.assign({}, cp, hands), e: 'out' },
          { t: 1.1, c: Object.assign({}, cp, hands, { turn: 0.95 * side }), e: 'io' },
        ];
        X.mx.cover = { C, pose: Object.assign({}, cp, hands), side, low: false };
        return {
          keys, dur: 1.15, breathe: 1, breatheFrom: 0.6, breathT: 2.1,
          steps: [
            { foot: side > 0 ? 0 : 1, t0: 0.05, t1: 0.32, to: [-0.3, -side * w], lift: 0.04, pStrike: -0.05 },
            { foot: side > 0 ? 1 : 0, t0: 0.22, t1: 0.46, to: [-0.32, side * w], lift: 0.035, pStrike: -0.05 },
          ],
          root: [{ t: 0.08, f: 0, s: 0 }, { t: 0.45, f: -0.32, s: 0, e: 'io' }],
          wpn: { mode: 'low' },
        };
      });
      return [gaitF({ to: P1, speed: o.speed }), M.turnTo({ to: spot.th, dur: 0.6 }), press];
    }
    // LOW: face the wall from 0.42 m out and drop onto the right knee
    const P1 = [spot.x + C.n[0] * 0.3, spot.z + C.n[1] * 0.3];
    const drop = M.act({}, (X) => {
      const B = X.B, H = X.H;
      const side = Math.sign(V.dot([C.dir[0], 0, C.dir[1]], X.fr.R)) || 1;
      const kp = M.P.stand(B, { ph: 0.3 * H, pf: 0.02, pitch: 0.2, bend: 0.22, nod: 0.02, lFlex: 0.55, lElb: 1.0, rFlex: 0.3, rElb: 0.7, shrugL: 0.006 * H, shrugR: 0.006 * H });
      X.mx.cover = { C, pose: kp, side, low: true };
      return {
        dur: 1.0, breathe: 1, breatheFrom: 0.7, breathT: 2.2,
        steps: [
          { foot: 0, t0: 0.04, t1: 0.3, to: [0.16, -X.B.stanceHalf * 1.1], lift: 0.05, pStrike: -0.15 },
          { foot: 1, t0: 0.22, t1: 0.48, to: [-0.36, X.B.stanceHalf * 0.9], lift: 0.02, pOff: 0.25, pStrike: 0.5, hold: 1.2 },
        ],
        keys: [
          { t: 0.18, c: { ph: B.stand - 0.01 * H, pitch: 0.12, bend: 0.12, nod: 0.06 } },
          { t: 0.45, c: { ph: B.stand * 0.72, pf: 0.02, pitch: 0.26, bend: 0.25, nod: -0.05 }, e: 'in' },
          { t: 0.62, c: Object.assign({}, kp, { ph: 0.285 * H }), e: 'out' },          // the knee lands
          { t: 0.9, c: kp, e: 'io' },
        ],
        wpn: { mode: 'low' },
      };
    });
    return [gaitF({ to: P1, speed: o.speed }), M.turnTo({ to: spot.th + Math.PI, dur: 0.5 }), drop];
  });
})();
