/* Plain Node numerical checks; no browser, rendering, installs, or shared-file edits.
   Run: node tools/check_aim_node.mjs
   Detailed out-of-reach rows: node tools/check_aim_node.mjs --details */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const run = p => vm.runInThisContext(fs.readFileSync(path.join(root, p), 'utf8'), { filename: p });
for (const f of ['figure.js', 'pair.js', 'crowd.js', 'moves/index.js']) run('scenes/musicvideo/' + f);
const F = window.FIGURE;
for (const f of F.MOVE_FILES) run('scenes/musicvideo/moves/' + f);
run('scenes/musicvideo/pairs/teachpoint.js');
run('scenes/musicvideo/aim.js');
const names = 'idle talkhands whiteboard lookaround walk bounce run march skip jump jumpingjacks squat lunge stretch wavehello clap cheer headnod nodyes sit benchsit sitsofa laptop gaming piano meditate sitground kneel crouch guitar readbook texting shiftweight confident teachpoint'.split(' ');
const phases = [0, 0.13, 0.37, 0.63, 0.87];
const targets = {
  ahead: [2, 0, 0], left: [0, 0, -2], right: [0, 0, 2],
  up: [1, 2, 0], down: [1, -2, 0], behind: [-2, 0, 0],
  near: [0.18, 0.04, 0.06], far: [30, 2, -5], cross: [0.25, -0.12, -1]
};
const V = F.U.v, C = F.U.clamp, D = 180 / Math.PI;
const dist = (a, b) => V.len(V.sub(a, b));
const angle = (a, b) => Math.acos(C(V.dot(V.norm(a), V.norm(b)), -1, 1)) * D;
let failures = [], samples = 0, faceMax = 0, pointMax = 0, feetMax = 0, wrongElbows = 0, wrongKnees = 0;
let checks = 0, popMax = 0, endpointMax = 0, oracleCount = 0, witnessCount = 0, solveMax = 0;
const out = Object.fromEntries(Object.keys(targets).map(k => [k, { count: 0, max: 0 }]));
const fail = s => { if (failures.length < 30) failures.push(s); };
const joints = R => [R.head, R.armL.el, R.armR.el, R.armL.hand, R.armR.hand, R.legL.knee, R.legR.knee];
const at = (p, off) => {
  const R = F.solve(p);
  // Offsets follow the source head and root yaw; targets are always passed in the floor/stage frame.
  return V.add(R.head, V.rotY(off, p.root.yaw || 0));
};
function feet(p, a, q, b) {
  assert.deepEqual(q.root, p.root); assert.deepEqual(q.hips, p.hips);
  assert.deepEqual(q.legL, p.legL); assert.deepEqual(q.legR, p.legR);
  for (const k of ['legL', 'legR']) for (const j of ['hip', 'knee', 'ankle', 'heel', 'ball', 'toe']) feetMax = Math.max(feetMax, dist(a[k][j], b[k][j]));
}
function wrong(R) {
  for (const k of ['legL', 'legR']) {
    const a = R[k], axis = V.norm(V.sub(a.ankle, a.hip)), off = V.sub(a.knee, V.lerp(a.hip, a.ankle, 0.5));
    const perp = V.sub(off, V.mul(axis, V.dot(off, axis)));
    if (V.len(perp) > 0.01 && V.dot(perp, V.rotY([1, 0, 0], R.yawH)) < -0.004) wrongKnees++;
  }
  for (const k of ['armL', 'armR']) {
    const a = R[k], u = V.norm(V.sub(a.el, a.sh)), v = V.norm(V.sub(a.wrist, a.el)), cb = V.dot(u, v), loc = V.rotY(u, -R.yawC);
    if (cb < 0.966 && Math.abs(loc[2]) < 0.6 && loc[0] > -0.35) {
      const s = Math.atan2(loc[0], -loc[1]), tangent = V.rotY([Math.cos(s), Math.sin(s), 0], R.yawC);
      if (V.dot(tangent, V.norm(V.sub(v, V.mul(u, cb)))) < -0.5) wrongElbows++;
    }
  }
}
// Independent reach witness: sweep chest twists, invert using actual F.solve axes/head,
// re-solve at every correction. Does not use meta.aim or aim's implementation.
function oracle(p, target, body = 1) {
  oracleCount++;
  let best = Infinity;
  const base = C(p.spine.twist, ...F.LIMITS.twist);
  const lo = base + body * (F.LIMITS.twist[0] - base), hi = base + body * (F.LIMITS.twist[1] - base);
  for (let k = 0; k <= 40; k++) {
    const q = F.complete(p); q.spine.twist = lo + (hi - lo) * k / 40;
    for (let j = 0; j < 9; j++) {
      const R = F.solve(q), d = V.sub(target, R.head);
      const x = V.dot(d, R.chestFwd), z = V.dot(d, R.chestRight), y = V.dot(d, R.spineUp);
      q.head.turn = C(Math.atan2(z, x), ...F.LIMITS.turn);
      q.head.nod = C(Math.atan2(-y, x * Math.cos(q.head.turn) + z * Math.sin(q.head.turn)), ...F.LIMITS.nod);
    }
    const R = F.solve(q); best = Math.min(best, angle(R.headFwd, V.sub(target, R.head)));
  }
  return best;
}
function checkedAim(p, t, side, weight = 1) {
  let calls = 0; const solve = F.solve;
  F.solve = (...args) => { calls++; return solve(...args); };
  let q;
  try { q = F.aim(() => p, { look: t, point: { side, target: t }, weight })(0); }
  finally { F.solve = solve; }
  solveMax = Math.max(solveMax, calls);
  return q;
}
for (const name of names) {
  const base = F.check(name, { samples: 96, cycles: 2 });
  if (!base.ok) fail('BASE ' + name + ': ' + base.notes.join('; '));
  for (const phase of phases) {
    const p = F.pose(name, phase), original = JSON.stringify(p), R = F.solve(p);
    for (const [label, off] of Object.entries(targets)) {
      const t = at(p, off), q = checkedAim(p, t, 'R'), S = F.solve(q);
      samples++;
      const fe = angle(S.headFwd, V.sub(t, S.head));
      if (fe <= 5 + 1e-6) faceMax = Math.max(faceMax, fe);
      else {
        const best = oracle(p, t);
        if (best <= 5) fail('reachable face missed: ' + [name, phase, label, fe, best].join(' '));
        out[label].count++; out[label].max = Math.max(out[label].max, fe);
        if (process.argv.includes('--details')) console.log('OUT OF REACH', name, phase, label, 'error', fe.toFixed(3), 'oracle', best.toFixed(3));
      }
      for (const side of ['L', 'R']) for (const w of [0, 0.2, 0.5, 0.8, 1]) {
        const aimed = side === 'R' && w === 1 ? q : checkedAim(p, t, side, w), A = F.solve(aimed), arm = A['arm' + side];
        feet(p, R, aimed, A); wrong(A);
        if (w === 1) {
          const pe = angle(V.sub(arm.hand, arm.sh), V.sub(t, arm.sh));
          pointMax = Math.max(pointMax, pe);
          if (pe > 3) fail('point error ' + [name, phase, label, side, pe].join(' '));
          const expected = 0.95 * (F.BONES.upper + F.BONES.fore + F.HAND);
          if (Math.abs(dist(arm.sh, arm.hand) - expected) > 1e-6) fail('hand reach mismatch');
        }
        if (w === 0) assert.deepEqual(aimed, F.complete(p));
      }
    }
    // Known reachable rays, built from actual solved rigs at the limits and inside.
    for (const [tw, nod, turn] of [[-1.1, -0.7, -1.3], [1.1, 0.8, 1.3], [0.2, -0.2, 0.6]]) {
      const source = F.complete(p); source.spine.twist = tw; source.head.nod = nod; source.head.turn = turn;
      const S = F.solve(source), t = V.addk(S.head, S.headFwd, 2);
      const a = F.solve(F.lookAt(p, t)), e = angle(a.headFwd, V.sub(t, a.head)); witnessCount++;
      if (e > 5) fail('known reachable ray ' + [name, phase, tw, nod, turn, e].join(' '));
    }
    assert.equal(JSON.stringify(p), original, 'source pose mutated');
  }
  // F.check on whole aimed cycles, and on a smooth periodic envelope, both pointing sides.
  for (const off of Object.values(targets)) for (const side of ['L', 'R']) for (const fade of [false, true]) {
    const id = '__aim_checker__';
    F.define(id, { ...F.moves[name], travel: 0, pose(u, o) {
      const p = F.pose(name, o.phase), t = at(p, off);
      return checkedAim(p, t, side, fade ? F.U.smooth(Math.sin(Math.PI * u) ** 2) : 1);
    } });
    const r = F.check(id, { samples: 96, cycles: 2 }); checks++;
    if (!r.ok) fail('F.check ' + [name, side, fade, off.join(',')].join(' ') + ': ' + r.notes.join('; '));
  }
  // Dense easing tests on a frozen source isolate overlay pops from move-authored impacts.
  for (const side of ['L', 'R']) {
    const p = F.pose(name, 0.37), t = at(p, [1, 0.1, side === 'R' ? -1 : 1]);
    const fn = F.aim(() => p, { look: t, point: { side, target: t }, from: 1, to: 4, ease: 1 });
    const rigs = [];
    for (let i = 0; i <= 240; i++) { const R = F.solve(fn(0, { beat: i / 48 })); rigs.push(R); wrong(R); }
    for (let i = 1; i + 1 < rigs.length; i++) {
      const a = joints(rigs[i - 1]), b = joints(rigs[i]), c = joints(rigs[i + 1]);
      for (let j = 0; j < a.length; j++) popMax = Math.max(popMax, V.len(V.add(V.sub(a[j], V.mul(b[j], 2)), c[j])));
    }
    for (const beat of [1, 2, 3, 4]) {
      const a = joints(F.solve(fn(0, { beat: beat - 1e-6 }))), b = joints(F.solve(fn(0, { beat: beat + 1e-6 })));
      endpointMax = Math.max(endpointMax, ...a.map((v, i) => dist(v, b[i])));
    }
  }
}
// Input, zero-length, frame, body share, mirror, style, callback timing and immutability contracts.
assert.throws(() => F.lookAt(F.stand(), [NaN, 0, 0]));
assert.throws(() => F.pointAt(F.stand(), 'X', [1, 1, 1]));
assert.throws(() => F.aimWeight(1, { from: 3, to: 2 }));
const p = F.stand({ yaw: 1.1, x: 2, z: -3 }), R = F.solve(p), t = V.add(R.head, [2, 0.2, 1]);
assert.deepEqual(F.headTarget(p, { rig: R }), R.head);
const frozen = x => { if (x && typeof x === 'object') { Object.freeze(x); for (const v of Object.values(x)) frozen(v); } return x; };
frozen(p); F.lookAt(p, t); F.pointAt(p, 'R', t);
const locked = F.lookAt(p, t, { body: 0 }); assert.equal(locked.spine.twist, p.spine.twist);
F.lookAt(p, R.head); F.pointAt(p, 'R', R.armR.sh);
for (const reach of [0, 0.35, 0.7, 0.95, 1, 2]) for (const side of ['L', 'R']) {
  const q = F.pointAt(p, side, t, { reach }), A = F.solve(q)['arm' + side];
  if (angle(V.sub(A.hand, A.sh), V.sub(t, A.sh)) > 3) fail('reach option direction');
}
const tracked = { i: 1, x: 4, y: 0.3, z: -2, face: 1.2, style: { size: 0.8 }, act: () => ({ pose: p, follow: true }) };
const state = F.crowdState(tracked, 0), expected = V.add(state.origin, V.mul(V.rotY(R.head, state.face), state.size));
assert.ok(dist(F.personTarget(tracked, 0, { state, rig: R }), expected) < 1e-12);
for (const w of [0, 0.2, 0.7, 1]) {
  const a = F.pointAt(F.stand(), 'R', [1, 0.8, 0.5], { weight: w });
  const b = F.pointAt(F.mirror(F.stand()), 'L', [1, 0.8, -0.5], { weight: w });
  const ar = F.solve(F.mirror(a)), br = F.solve(b);
  assert.ok(dist(ar.armL.hand, br.armL.hand) < 1e-6, 'point mirror');
}
let seen = [];
const wrapped = F.aim(u => F.pose('talkhands', u), { look: beat => { seen.push(beat); return [2, 1, 0]; }, from: 2, to: 6, ease: 1 });
wrapped(0.2, { beat: 1 }); wrapped(0.2, { beat: 3 }); wrapped(0.2, { beat: 6 }); assert.deepEqual(seen, [3]);
for (const style of [{ head: 1.4 }, { glass: true }]) {
  const q = F.lookAt(p, t, { style }), r = F.solve(q, style);
  assert.ok(angle(r.headFwd, V.sub(t, r.head)) < 5);
}

// Moving targets, compounded torso/root rotation, and partial body budgets.
let movingSamples = 0;
for (const body of [0, 0.35, 1]) {
  const p = F.stand({ yaw: 0.9, x: 2, z: -1 });
  p.spine.lean = 0.3; p.spine.bend = -0.1; p.spine.side = 0.15; p.hips.yaw = -0.2;
  const sourceRig = F.solve(p);
  const target = beat => V.add(sourceRig.head, V.rotY([2, 0.15 * Math.sin(beat), 0.7 * Math.cos(beat)], p.root.yaw));
  const fn = F.aim(() => p, { look: target, point: { side: 'L', target }, body });
  for (let i = 0; i <= 120; i++) {
    const beat = i / 24, t = target(beat), q = fn(0, { beat }), R = F.solve(q);
    assert.ok(angle(R.headFwd, V.sub(t, R.head)) <= 5);
    assert.ok(angle(V.sub(R.armL.hand, R.armL.sh), V.sub(t, R.armL.sh)) <= 3);
    const lo = p.spine.twist + body * (F.LIMITS.twist[0] - p.spine.twist);
    const hi = p.spine.twist + body * (F.LIMITS.twist[1] - p.spine.twist);
    assert.ok(q.spine.twist >= lo - 1e-12 && q.spine.twist <= hi + 1e-12);
    feet(p, sourceRig, q, R); wrong(R); movingSamples++;
  }
}


// Track clip attention: world targets, non-unit sizes, time envelopes, stance and mutual callbacks.
run('scenes/musicvideo/perform.js');
let clipSamples = 0, clipFaceMax = 0, clipPointMax = 0;
for (const size of [0.65, 1, 1.4]) for (const form of ['array', 'callback', 'named-array', 'named-callback']) for (const side of ['L', 'R']) {
  const world = beat => [2.2, 1.1 + 0.08 * Math.sin(beat), 0.4];
  const dynamic = form.includes('callback'), target = dynamic ? world : world(0);
  const ref = form.startsWith('named') ? 'mark' : target;
  const clip = { move: 'talkhands', beats: 8, look: ref, point: { side, target: ref, reach: 0.8 },
    aimEase: 1, aimBody: 0.35 };
  const track = F.track([clip], { at: 3, size, start: { at: [-0.5, -0.2], face: 0.2 }, targets: { mark: target } });
  const S = track.segs.find(s => s.clip?.move === 'talkhands');
  const saved = JSON.stringify(clip);
  for (let i = 0; i <= 32; i++) {
    const beat = S.t0 + (S.t1 - S.t0) * i / 32, raw = track.raw(beat), before = JSON.stringify(raw);
    const q = track.pose(beat), R = F.solve(raw), Q = F.solve(q);
    const point = (dynamic ? world(beat) : target).map(v => v / size);
    const expected = F.aim(() => raw, { look: point, point: { side, target: point, reach: 0.8 },
      from: S.t0, to: S.t1, ease: 1, body: 0.35 })(0, { beat });
    assert.deepEqual(q, expected, 'clip attention timing/frame/options');
    feet(raw, R, q, Q);
    assert.equal(JSON.stringify(raw), before);
    if (beat >= S.t0 + 1 && beat <= S.t1 - 1) {
      const fe = angle(Q.headFwd, V.sub(point, Q.head));
      const A = Q['arm' + side], pe = angle(V.sub(A.hand, A.sh), V.sub(point, A.sh));
      clipFaceMax = Math.max(clipFaceMax, fe); clipPointMax = Math.max(clipPointMax, pe);
      assert.ok(fe <= 5 && pe <= 3);
      assert.ok(Math.abs(dist(A.hand, A.sh) - 0.8 * (F.BONES.upper + F.BONES.fore + F.HAND)) < 1e-9);
    }
    clipSamples++;
  }
  assert.equal(JSON.stringify(clip), saved);
  const beats = [S.t0 - 1, S.t0, S.t0 + 0.25, S.t0 + 2, S.t1 - 0.25, S.t1, S.t1 + 1];
  const poses = beats.map(b => JSON.stringify(track.pose(b)));
  for (let i = beats.length - 1; i >= 0; i--) assert.equal(JSON.stringify(track.pose(beats[i])), poses[i]);
}
const clipTarget = [2, 1, 0.8];
for (const extra of [{ look: clipTarget }, { point: { side: 'L', target: clipTarget } },
  { look: clipTarget, aimEase: 0, aimWeight: 0.4, aimBody: 0 },
  { look: clipTarget, aimWeight: 0 }, { look: clipTarget, aimEase: 6 }]) {
  const tr = F.track([{ move: 'idle', beats: 4, ...extra }]);
  for (const beat of [0, 0.25, 0.5, 1, 2, 3.75, 4, 5]) {
    const raw = tr.raw(beat);
    assert.deepEqual(tr.pose(beat), F.aim(() => raw, { look: extra.look, point: extra.point,
      from: 0, to: 4, ease: extra.aimEase ?? 0.5, weight: extra.aimWeight ?? 1,
      body: extra.aimBody ?? 1 })(0, { beat }));
    clipSamples++;
  }
}
const callbackBeats = [];
const cbTrack = F.track([{ move: 'idle', beats: 4, look: b => { callbackBeats.push(b); return clipTarget; } }], { at: 10 });
for (const b of [9, 10, 10.25, 12, 14, 15]) cbTrack.pose(b);
assert.deepEqual(callbackBeats, [10.25, 12], 'absolute beats and lazy zero-weight targets');
for (const look of ['missing', [1, 2], [1, NaN, 3], () => null]) {
  const tr = F.track([{ move: 'idle', beats: 4, look }]);
  assert.doesNotThrow(() => tr.pose(0));
  assert.throws(() => tr.pose(1), typeof look === 'string' ? /Unknown attention target/ : /must resolve/);
}
const badSide = F.track([{ move: 'idle', beats: 4, point: { side: 'X', target: clipTarget } }]);
assert.throws(() => badSide.pose(1));
let dressed = false;
const dressedTrack = F.track([{ move: 'idle', beats: 4, look: clipTarget }], {
  dress(p) { dressed = !!p.meta?.aim?.look; return []; }
});
dressedTrack.pose(1); assert.ok(dressed, 'aim precedes dress');
const plain = F.track([{ move: 'idle', beats: 4 }]), requiresAim = F.track([{ move: 'idle', beats: 4, look: clipTarget }]);
const saveAim = F.aim;
try {
  delete F.aim;
  assert.deepEqual(plain.pose(1), plain.raw(1), 'plain clips need no aim.js');
  assert.throws(() => requiresAim.pose(1), /requires aim.js/);
} finally { F.aim = saveAim; }
let mutualA, mutualB;
const rawHead = tr => b => F.headTarget(tr.raw(b)).map(v => v * tr.size);
mutualA = F.track([{ move: 'talkhands', beats: 8, look: 'partner' }],
  { size: 0.8, start: { at: [-0.6, 0], face: 0 }, targets: { partner: b => rawHead(mutualB)(b) } });
mutualB = F.track([{ move: 'idle', beats: 4, look: 'partner' }, { move: 'nodyes', beats: 4, look: 'partner' }],
  { size: 1.2, start: { at: [0.6, 0], face: Math.PI }, targets: { partner: rawHead(mutualA) } });
for (let i = 0; i <= 128; i++) {
  const b = i / 16;
  for (const [tr, partner] of [[mutualA, mutualB], [mutualB, mutualA]]) {
    const p = tr.raw(b), q = tr.pose(b), R = F.solve(q), S = tr.segs[tr.segAt(b)];
    feet(p, F.solve(p), q, R);
    if (F.aimWeight(b, { from: S.t0, to: S.t1 }) === 1)
      assert.ok(angle(R.headFwd, V.sub(rawHead(partner)(b).map(v => v / tr.size), R.head)) < 5);
    clipSamples++;
  }
}
console.log('Track attention: ' + clipSamples + ' samples; arrays/callbacks/names; sizes .65/1/1.4; both arms');
console.log('Track attention: max gaze error ' + clipFaceMax.toFixed(6) + ' deg; max point error ' + clipPointMax.toFixed(6) + ' deg');
console.log('Track attention: defaults/overrides, easing/endpoints, zero-weight laziness, body=0, reach, invalid targets/side, dress order, missing aim.js, purity/reverse order and mutual raw-head gaze PASS');

if (feetMax > 1e-10) fail('feet changed: ' + feetMax);
if (wrongElbows || wrongKnees) fail('wrong-way joints: elbows=' + wrongElbows + ', knees=' + wrongKnees);
if (popMax > 0.02 || endpointMax > 1e-5) fail('easing pop: ' + popMax + ', endpoint=' + endpointMax);
if (solveMax > 1) fail('solve budget exceeded: ' + solveMax);
console.log('AIM grid: ' + names.length + ' moves x ' + phases.length + ' phases x ' + Object.keys(targets).length + ' targets = ' + samples + '; both arms; weights 0/.2/.5/.8/1');
console.log('Moves: ' + names.join(', '));
console.log('Reachable cone: head turn [-74.48,74.48] deg; nod [-40.11,45.84] deg; chest twist [-63.03,63.03] deg (body=1); evaluated in each posed chest frame.');
console.log('Face: max reachable error ' + faceMax.toFixed(6) + ' deg (limit 5); ' + witnessCount + ' known-reachable rays; ' + oracleCount + ' independent cone searches');
for (const [label, r] of Object.entries(out)) if (r.count) console.log('OUT OF REACH ' + label + ': ' + r.count + ', max residual ' + r.max.toFixed(3) + ' deg');
console.log('Point: max shoulder-to-hand error ' + pointMax.toFixed(6) + ' deg (limit 3)');
console.log('Wrong-way elbows: ' + wrongElbows + '; knees: ' + wrongKnees);
console.log('F.check aimed cycles: ' + checks + '; baseline moves: ' + names.length);
console.log('Feet/hips/root unchanged: max solved foot delta ' + feetMax.toExponential(3));
console.log('Easing: max second difference ' + popMax.toFixed(6) + ' units (limit .02); endpoint jump ' + endpointMax.toExponential(3));
console.log('Moving-target samples: ' + movingSamples + '; body shares 0/.35/1; compound torso/root frame');
console.log('Extra F.solve calls per combined aim: ' + solveMax + '; purity, mirror, frame, reach, body=0 and target callbacks checked');
for (const f of failures) console.log('FAIL ' + f);
console.log(failures.length ? 'AIM CHECKS FAILED' : 'ALL AIM CHECKS PASS');
process.exitCode = failures.length ? 1 : 0;
