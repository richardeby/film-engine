/* tools/stress_tracks.mjs [action-potential-lab, Claude, 2026-12-04]: a STRESS TEST of performances (FIGURE-PERFORM.md
   section 7). Not every chain of moves: a seeded random sample. It builds random tracks from the whole single-move
   library (with walkTo, turnTo and stepTo mixed in, and the hard ones weighted up: lying, seated, kneeling, props), runs
   each through the track checks, and groups what fails by CLASS (what kind of join it was) and by KIND (what went wrong).

   usage (from any folder):
     node tools/stress_tracks.mjs                        40 chains of 6-10 clips, seed 1
     node tools/stress_tracks.mjs --chains 60 --seed 7   another sample
     node tools/stress_tracks.mjs --list                 also print every chain and its failures
     node tools/stress_tracks.mjs --chain 12             only chain 12 (with --list: its timeline)
     node tools/stress_tracks.mjs --json FILE            write the chains and results (for a reel scene)

   What counts as a failure (the limits of tools/check_track_node.mjs, at 48 samples a beat):
     slide   a sole point on the floor moves while down (drift over its whole time down)          >= 0.003
     miss    an IK target out of reach                                                          >= 0.002
     knee / elbow   a knee bent backward, an elbow the wrong way                                 any
     below   a sole under the floor                                                            >= 0.004
     floor   any other part (pelvis, knee, hand, head) under the floor                          >= 0.01
     kink    a velocity jump at a stitch (a clip's start, its blend's end, a step, a footfall)  >= 0.3 units/s
     morph   a clip that starts in another posture (lying, low, standing) joined by a plain blend: the body would
             glide from one to the other with nothing holding it up
     warn    the track's own warnings (steps that can't land in time, a mark too far, a travelling gait)
     error   the track could not be built
   Each failure is given to the join it happens in (the window from a clip's start to its blend's end, or a walk's or
   turn's own time) and the join's class: from what posture to what (standing, low, floor, air), a travelling move, props
   on both sides, a walk or a turn. Failures inside a clip, away from any join, are the move's own (counted apart). */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MV = path.join(HERE, '..', 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (file) => vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && i + 1 < args.length ? args[i + 1] : d; };
const CHAINS = +opt('--chains', 40), SEED = +opt('--seed', 1), RATE = +opt('--rate', 48), ONLY = opt('--chain', null), LIST = args.includes('--list'), JSONOUT = opt('--json', null);

run(path.join(MV, 'figure.js')); run(path.join(MV, 'pair.js')); run(path.join(MV, 'crowd.js')); run(path.join(MV, 'perform.js'));
const F = window.FIGURE, U = F.U, V = U.v;
for (const [dir, key] of [['moves', 'MOVE_FILES'], ['pairs', 'PAIR_FILES']]) {
  run(path.join(MV, dir, 'index.js'));
  for (const f of F[key] || []) { const p = path.join(MV, dir, f); if (fs.existsSync(p)) try { run(p); } catch (e) { console.log('  (skipped ' + dir + '/' + f + ': ' + e.message + ')'); } }
}
const SINGLE = F.list().filter((n) => !F.moves[n].pair);

/* ---------------------------------------------------------------- postures */
/* a pose's posture, as perform.js's bridges see it (F.postureOf): stand, air, kneel, crouch, seat, floorsit, supine,
   prone. stand and air go together without a bridge */
const postureOf = (pose) => F.postureOf(pose);
const standLike = (q) => q === 'stand' || q === 'air';
const hasProps = (pose) => ((F.complete(pose).props || []).filter((it) => it && !it.pid).length > 0);
const INFO = {};
for (const n of SINGLE) {
  try { const p = F.pose(n, 0, { seed: 3 }); INFO[n] = { posture: postureOf(p), props: hasProps(p), travel: !!F.moves[n].travel }; }
  catch (e) { INFO[n] = { posture: 'stand', props: false, travel: false, broken: e.message }; }
}
const HARD = ['pushup', 'liedown', 'plank', 'situp', 'crawl', 'swim', 'flypose', 'stargaze', 'sit', 'laptop', 'piano', 'sitsofa', 'wheelchair',
  'kneel', 'crouch', 'getup', 'burpee', 'sitground'].filter((n) => F.moves[n]);
const PROPPY = SINGLE.filter((n) => INFO[n].props);

/* ---------------------------------------------------------------- chains */
function makeChain(c) {
  const h = (k) => U.hash(c * 7919 + k, SEED * 101 + 13);
  const n = 6 + Math.floor(h(1) * 5), clips = [];
  let x = (h(2) - 0.5) * 2, z = (h(3) - 0.5) * 1.2, face = h(4) * Math.PI * 2;
  const start = { at: [x, z], face };
  for (let i = 0; i < n; i++) {
    const r = h(10 + i * 7);
    if (r < 0.12) {           // walk somewhere in the area
      const ang = h(11 + i * 7) * Math.PI * 2, d = 0.6 + 1.6 * h(12 + i * 7);
      x = U.clamp(x + Math.cos(ang) * d, -2.5, 2.5); z = U.clamp(z + Math.sin(ang) * d, -1.2, 1.2);
      clips.push({ walkTo: [x, z], name: 'walkTo' });
    } else if (r < 0.18) {
      clips.push({ turnTo: face + (h(13 + i * 7) < 0.5 ? -1 : 1) * (0.5 + 2.5 * h(14 + i * 7)), name: 'turnTo' });
    } else if (r < 0.23) {
      const ang = h(15 + i * 7) * Math.PI * 2, d = 0.1 + 0.1 * h(16 + i * 7);
      x += Math.cos(ang) * d; z += Math.sin(ang) * d;
      clips.push({ stepTo: [x, z], name: 'stepTo' });
    } else {
      const pool = r < 0.45 ? HARD : r < 0.55 ? PROPPY : SINGLE;
      const name = pool[Math.floor(h(17 + i * 7) * pool.length)], M = F.moves[name];
      const clip = { move: name, name };
      if (M.beats > 8) clip.beats = 8;
      if (M.hold && h(18 + i * 7) < 0.4) { clip.to = (M.hold[0] + M.hold[1]) / 2; clip.beats = Math.max(2, Math.round(clip.to * M.beats) + 2); }
      clips.push(clip);
    }
  }
  return { clips, start };
}

/* ---------------------------------------------------------------- checks */
const KEYJ = [(R) => R.pelvis, (R) => R.neck, (R) => R.head, (R) => R.armL.hand, (R) => R.armR.hand, (R) => R.armL.el, (R) => R.armR.el,
  (R) => R.legL.knee, (R) => R.legR.knee, (R) => R.legL.ankle, (R) => R.legR.ankle];
const KJN = ['pelvis', 'neck', 'head', 'handL', 'handR', 'elbowL', 'elbowR', 'kneeL', 'kneeR', 'ankleL', 'ankleR'];
const kneeBack = (R) => ['legL', 'legR'].some((k) => {
  const Lg = R[k], mid = V.lerp(Lg.hip, Lg.ankle, 0.5), off = V.sub(Lg.knee, mid), fwd = V.rotY([1, 0, 0], R.yawH);
  const along = V.norm(V.sub(Lg.ankle, Lg.hip)), offp = V.sub(off, V.mul(along, V.dot(off, along)));
  return V.len(offp) > 0.01 && V.dot(offp, fwd) < -0.004;
});
const elbowWrong = (R) => ['armL', 'armR'].some((k) => {
  const A = R[k], u1 = V.norm(V.sub(A.el, A.sh)), u2 = V.norm(V.sub(A.wrist, A.el)), cb = V.dot(u1, u2);
  if (cb >= 0.966) return false;
  const loc = V.rotY(u1, -R.yawC);
  if (!(Math.abs(loc[2]) < 0.6 && loc[0] > -0.35)) return false;
  const s = Math.atan2(loc[0], -loc[1]), bh = V.rotY([Math.cos(s), Math.sin(s), 0], R.yawC), nf = V.norm(V.sub(u2, V.mul(u1, cb)));
  return V.dot(bh, nf) < -0.5;
});
/* which join (if any) a time belongs to: a clip's blend window, or a walk / turn / step (generated, all of it a join) */
function joinAt(T, t) {
  const k = T.segAt(t), S = T.segs[k];
  if (k === 0) return null;
  if (S.loco || S.bridge) return k;
  if (t < S.t0 + S.tau + 0.05) return k;
  return null;
}
function classOf(T, k) {
  const S = T.segs[k], A = T.segs[k - 1];
  const pa = postureOf(A.endPose()), pb = postureOf(S.raw(S.t0));
  const move = (X) => X.move || X.name, ia = INFO[move(A)] || {}, ib = INFO[move(S)] || {};
  if (S.bridge) return 'a bridge (' + S.name + ')';
  if (S.kind === 'walk') return 'walkTo' + (S.carry ? ' carrying' : '') + ' from ' + pa;
  if (S.kind === 'turn') return (S.name === 'stepTo' ? 'stepTo' : 'turnTo') + ' from ' + pa;
  if (S.kind === 'hold') return 'a wait';
  if (ib.travel && S.kind !== 'pair') return 'a travelling move starts (' + pa + ' to ' + pb + ')';
  if (ia.travel && A.kind === 'move') return 'a travelling move stops (' + pa + ' to ' + pb + ')';
  if (pa !== pb) return 'posture ' + pa + ' to ' + pb;
  if (ia.props && ib.props) return 'a prop move into a prop move (' + pa + ')';
  return pa + ' to ' + pb;
}
function checkChain(T) {
  const fails = [];   // {kind, k (join index or null), t, what, val}
  const add = (kind, t, what, val) => { const k = joinAt(T, t); fails.push({ kind, k, t, what, val, seg: T.segs[T.segAt(t)].name }); };
  const runs = {}, n = Math.round((T.end + 1 - T.at) * RATE);
  let worst = {};
  const once = (kind, k) => { const key = kind + ':' + k; if (worst[key]) return false; worst[key] = 1; return true; };
  for (let i = 0; i <= n; i++) {
    const t = T.at + i / RATE, pose = T.pose(t), R = F.solve(pose), k = joinAt(T, t);
    if ([R.pelvis, R.head].some((q) => q.some((v) => !Number.isFinite(v)))) { if (once('nan', k)) add('nan', t, 'NaN', 1); continue; }
    for (const key of ['legL', 'legR', 'armL', 'armR']) if (R[key].miss >= 0.002 && once('miss', k)) add('miss', t, key, R[key].miss);
    if (kneeBack(R) && once('knee', k)) add('knee', t, 'knee backward', 1);
    if (elbowWrong(R) && once('elbow', k)) add('elbow', t, 'elbow the wrong way', 1);
    for (const leg of ['legL', 'legR']) {
      const Lg = R[leg], low = Math.min(Lg.heel[1], Lg.ball[1], Lg.toe[1]);
      if (low < -0.004 && once('below', k)) add('below', t, leg, -low);
      for (const pt of ['heel', 'ball']) {
        const q = Lg[pt], id = leg + pt;
        if (q[1] < 0.004) {
          if (!runs[id]) runs[id] = { x: q[0], z: q[2], t, done: false };
          const d = Math.hypot(q[0] - runs[id].x, q[2] - runs[id].z);
          if (d >= 0.003 && !runs[id].done) { runs[id].done = true; const kk = k ?? joinAt(T, runs[id].t); if (once('slide', kk)) fails.push({ kind: 'slide', k: kk, t, what: id, val: d, seg: T.segs[T.segAt(t)].name }); }
        } else runs[id] = null;
      }
    }
    const parts = [[R.pelvis[1] - 0.05, 'pelvis'], [R.head[1] - R.headR, 'head'], [R.legL.knee[1] - 0.035, 'knee'], [R.legR.knee[1] - 0.035, 'knee'], [R.armL.hand[1] - 0.025, 'hand'], [R.armR.hand[1] - 0.025, 'hand']];
    for (const [y, what] of parts) if (y < -0.01 && once('floor', k)) add('floor', t, what, -y);
  }
  /* kinks at the stitches */
  const eps = 1 / 768, spb = 0.434, at = (t) => { const R = F.solve(T.pose(t)); return KEYJ.map((f) => f(R)); };
  T.segs.forEach((S, k) => {
    if (k === 0) return;
    const times = [S.t0, S.t0 + S.tau];
    for (const st of S.steps || []) times.push(st.lift, st.land);
    if (S.plan && S.plan.feet) for (const f of ['L', 'R']) for (const c of S.plan.feet[f]) { if (Number.isFinite(c.land)) times.push(c.land); if (Number.isFinite(c.lift)) times.push(c.lift); }
    let w = 0, what = '', tw = S.t0;
    for (const tc of times) {
      if (!(tc > T.at + 0.01)) continue;
      const m2 = at(tc - 2 * eps), m1 = at(tc - eps), z0 = at(tc), p1 = at(tc + eps), p2 = at(tc + 2 * eps);
      for (let j = 0; j < KEYJ.length; j++) {
        const vm = [0, 1, 2].map((d) => (3 * z0[j][d] - 4 * m1[j][d] + m2[j][d]) / (2 * eps)), vp = [0, 1, 2].map((d) => (-3 * z0[j][d] + 4 * p1[j][d] - p2[j][d]) / (2 * eps));
        const dv = Math.hypot(vp[0] - vm[0], vp[1] - vm[1], vp[2] - vm[2]) / spb;
        if (dv > w) { w = dv; what = KJN[j]; tw = tc; }
      }
    }
    if (w >= 0.3) fails.push({ kind: 'kink', k, t: +tw.toFixed(3), what, val: w, seg: S.name });
    /* a posture change by a plain blend (stand and air need no bridge) */
    if (!S.loco && S.kind !== 'hold') {
      const pa = postureOf(T.segs[k - 1].endPose()), pb = postureOf(S.raw(S.t0));
      if (pa !== pb && !(standLike(pa) && standLike(pb))) fails.push({ kind: 'morph', k, t: S.t0, what: pa + ' to ' + pb, val: 1, seg: S.name });
    }
  });
  for (const w of T.warnings) fails.push({ kind: 'warn', k: null, t: T.at, what: w, val: 1, seg: '' });
  return fails;
}

/* ---------------------------------------------------------------- run */
const t00 = Date.now();
const chains = [], byClass = new Map(), own = new Map();
let nClips = 0, nJoins = 0, badJoins = 0, errors = 0;
const ids = ONLY !== null ? [+ONLY] : Array.from({ length: CHAINS }, (_, i) => i);
for (const c of ids) {
  const ch = makeChain(c);
  nClips += ch.clips.length;
  let T;
  try { T = F.track(ch.clips, { at: 0, downbeat: 0, start: ch.start, seed: c, name: 'chain ' + c }); }
  catch (e) { errors++; chains.push({ c, clips: ch.clips.map((x) => x.name), error: e.message }); const key = 'error'; byClass.set(key, (byClass.get(key) || { count: 0, kinds: {}, ex: [] })); byClass.get(key).count++; byClass.get(key).ex.push(e.message.slice(0, 120)); continue; }
  const fails = checkChain(T);
  nJoins += T.segs.length - 1;
  const joinsBad = new Set();
  for (const f of fails) {
    if (f.kind === 'warn') { const key = 'warnings'; const e = byClass.get(key) || { count: 0, kinds: {}, ex: [] }; e.count++; e.kinds[f.kind] = (e.kinds[f.kind] || 0) + 1; if (e.ex.length < 6) e.ex.push(f.what.slice(0, 140)); byClass.set(key, e); continue; }
    if (f.k === null || f.k === undefined) { const e = own.get(f.seg) || { kinds: {}, n: 0 }; e.n++; e.kinds[f.kind] = (e.kinds[f.kind] || 0) + 1; own.set(f.seg, e); continue; }
    joinsBad.add(f.k);
    const S = T.segs[f.k], A = T.segs[f.k - 1], cls = classOf(T, f.k), e = byClass.get(cls) || { count: 0, kinds: {}, ex: [], joins: new Set() };
    e.kinds[f.kind] = (e.kinds[f.kind] || 0) + 1;
    const ex = (A.move || A.name) + ' -> ' + (S.move || S.name);
    if (!e.joins.has(c + ':' + f.k)) { e.joins.add(c + ':' + f.k); e.count++; if (e.ex.length < 5 && !e.ex.includes(ex)) e.ex.push(ex); }
    byClass.set(cls, e);
  }
  badJoins += joinsBad.size;
  chains.push({ c, start: ch.start, clips: ch.clips, timeline: T.timeline(), end: T.end, fails: fails.map((f) => ({ kind: f.kind, join: f.k, t: +f.t.toFixed(2), what: f.what, val: +(+f.val).toFixed(4), seg: f.seg })) });
  if (LIST) {
    console.log('chain ' + c + ': ' + ch.clips.map((x) => x.name).join(', ') + '  (' + T.end.toFixed(1) + ' beats)');
    if (ONLY !== null) for (const s of T.timeline()) console.log('    ' + s.kind.padEnd(6) + s.name.padEnd(14) + (s.from.toFixed(2) + '..' + s.to.toFixed(2)).padEnd(14) + 'blend ' + s.blend + (s.steps ? ' steps ' + s.steps : '') + (s.absorbed ? ' abs ' + s.absorbed : ''));
    for (const f of fails) console.log('    ' + f.kind.padEnd(6) + ('beat ' + f.t.toFixed(2)).padEnd(12) + String(f.seg).padEnd(14) + f.what + '  ' + (+f.val).toFixed(4) + (f.k ? '  (join ' + f.k + ': ' + classOf(T, f.k) + ')' : ''));
  }
}
console.log('stress: ' + ids.length + ' chains, ' + nClips + ' clips, ' + nJoins + ' joins (seed ' + SEED + ', ' + RATE + ' samples a beat, ' + ((Date.now() - t00) / 1000).toFixed(0) + ' s)');
console.log('joins with a failure: ' + badJoins + ' of ' + nJoins + (errors ? ';  tracks that could not be built: ' + errors : ''));
const rows = [...byClass.entries()].sort((a, b) => b[1].count - a[1].count);
for (const [cls, e] of rows) {
  console.log('  ' + String(e.count).padStart(3) + '  ' + cls.padEnd(52) + Object.entries(e.kinds).map(([k, v]) => k + ' ' + v).join(', '));
  for (const x of e.ex) console.log('         e.g. ' + x);
}
if (own.size) {
  console.log('inside clips, away from any join (the moves\' own, or a layer over them):');
  for (const [seg, e] of [...own.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 12)) console.log('       ' + seg.padEnd(16) + Object.entries(e.kinds).map(([k, v]) => k + ' ' + v).join(', '));
}
if (JSONOUT) fs.writeFileSync(JSONOUT, JSON.stringify({ seed: SEED, chains }, null, 1));
