/* tools/check_track_node.mjs [action-potential-lab, Claude, 2026-12-04]: the PERFORMANCE checker (FIGURE-PERFORM.md
   section 7), in plain Node: no browser, so it also runs in Codex's sandbox.

   It builds the demo's tracks (scenes/musicvideo-perform.js sets window.PERFORM_DEMO; its build(F, o) returns
   {tracks, meets, props, from, to}) on the song's real beat grid (examples/action-potential/timeline.json), samples every track densely
   across its WHOLE performance, and measures what the eye would catch, at the clip boundaries above all.

   usage (from any folder):
     node tools/check_track_node.mjs                       the demo's tracks
     node tools/check_track_node.mjs --timeline            also print each track's clips (segments) as compiled
     node tools/check_track_node.mjs --rate 192            samples a beat (default 96)
     node tools/check_track_node.mjs --scene FILE          another scene file that sets window.PERFORM_DEMO
     node tools/check_track_node.mjs --strip worker        also print the key joints at each clip boundary of a track

   Per track (limits in brackets; FIGURE.md 10 uses the same for one move):
     drift   the most any point of a sole that is on the floor (heel or ball within 0.004 of it) moves from where it came
             down, over its whole time down: the real "no sliding" test, slow creeps included             [< 0.003]
     slide   FIGURE.check's measure: the most a grounded contact moves between two samples                [< 0.003]
     miss    the most any IK target (arm or leg) is out of reach                                          [< 0.002]
     kneeB / elbW   samples with a knee bent backward / an elbow the wrong way (FIGURE.check's tests)      [0]
     below   how far any sole point goes under the floor                                                  [< 0.004]
     kink    the biggest jump in any joint's velocity at a transition joint (each clip's start, its blend's end, each
             step's lift and landing, each walk's footfalls), in units a second, one-sided differences 1/768 beat apart.
             A smooth curve shows ~0 there; a pop shows its full jump                                      [< 0.3]
     pop     the biggest second difference of a joint's position at the sampling rate, inside blends and walks (what
             perform.js shapes), and inside plain clips (what the moves do themselves: judged, not a limit)
   Pair meetings: each spec.meet contact of the pair move, measured between the two tracks' real poses    [<= tol]
   Props: jump = the most a named prop moves between two samples (its handovers included)                [< 0.012]
          grip = while a prop is carried, the farthest either hand gets from the prop's surface           [< 0.05]
   Exit code 1 if anything fails. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LAB = path.join(HERE, '..');
const MV = path.join(LAB, 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (file) => vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
const short = (e) => (e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : String(e));

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 && i + 1 < args.length ? args[i + 1] : def; };
const RATE = Math.max(24, +opt('--rate', 96));
const SCENE = path.resolve(opt('--scene', path.join(LAB, 'scenes', 'musicvideo-perform.js')));
const STRIP = opt('--strip', null);
const TIMELINE = args.includes('--timeline');

/* ---- load FIGURE: the core, pairs, crowds, performances, then the moves and pair moves (tolerant: other work may be
   adding files right now; a move a track uses that failed to load fails the track itself) */
run(path.join(MV, 'figure.js'));
run(path.join(MV, 'pair.js'));
run(path.join(MV, 'crowd.js'));
run(path.join(MV, 'perform.js'));
const F = window.FIGURE;
const notes = [];
for (const [dir, idx, key] of [['moves', 'index.js', 'MOVE_FILES'], ['pairs', 'index.js', 'PAIR_FILES']]) {
  try { run(path.join(MV, dir, idx)); } catch (e) { notes.push(dir + '/' + idx + ': ' + short(e)); continue; }
  for (const f of F[key] || []) {
    if (!fs.existsSync(path.join(MV, dir, f))) continue;
    try { run(path.join(MV, dir, f)); } catch (e) { notes.push(dir + '/' + f + ': ' + short(e)); }
  }
}
/* ---- the song's grid: the scene's START (hook 1's first downbeat) and its beat index */
const TL = JSON.parse(fs.readFileSync(path.join(LAB, 'examples', 'action-potential', 'timeline.json'), 'utf8'));
const START = 363 / 24;
const barT = TL.bars.find((x) => x >= START - 0.02);
let beat0 = 0;
while (beat0 + 1 < TL.beats.length && TL.beats[beat0 + 1] <= barT + 0.02) beat0++;
run(SCENE);
const DEMO = window.PERFORM_DEMO;
if (!DEMO || typeof DEMO.build !== 'function') { console.log(SCENE + ' does not set window.PERFORM_DEMO = {build(F, o)}'); process.exit(1); }
const built = DEMO.build(F, { beat0, downbeat: TL.downbeat_phase, spb: TL.beat_period });
const tracks = built.tracks;
const from = built.from === undefined ? beat0 : built.from, to = built.to === undefined ? Math.max(...tracks.map((T) => T.end)) + 2 : built.to;

const V = F.U.v, B = F.BONES;
const KEYJ = [['pelvis', (R) => R.pelvis], ['neck', (R) => R.neck], ['head', (R) => R.head], ['handL', (R) => R.armL.hand], ['handR', (R) => R.armR.hand],
  ['elbowL', (R) => R.armL.el], ['elbowR', (R) => R.armR.el], ['kneeL', (R) => R.legL.knee], ['kneeR', (R) => R.legR.knee],
  ['ankleL', (R) => R.legL.ankle], ['ankleR', (R) => R.legR.ankle], ['toeL', (R) => R.legL.toe], ['toeR', (R) => R.legR.toe]];
const GROUND = 0.004;
const rel = (t) => +(t - beat0).toFixed(3);

/* the transition joints of a track: where a curve is stitched to another (beats, absolute) */
function joints(T) {
  const out = [];
  T.segs.forEach((S, k) => {
    if (k === 0) return;
    out.push({ t: S.t0, what: S.name + ' starts' });
    if (S.tau > 0) out.push({ t: S.t0 + S.tau, what: S.name + ' blend ends' });
    for (const st of S.steps || []) { out.push({ t: st.lift, what: S.name + ' step ' + st.foot + ' lifts' }); out.push({ t: st.land, what: S.name + ' step ' + st.foot + ' lands' }); }
    if (S.plan && S.plan.feet) for (const f of ['L', 'R']) for (const c of S.plan.feet[f]) {
      if (Number.isFinite(c.land)) out.push({ t: c.land, what: S.name + ' ' + f + ' lands' });
      if (Number.isFinite(c.lift)) { out.push({ t: c.lift, what: S.name + ' ' + f + ' lifts' }); if (c.roll) out.push({ t: c.lift - c.roll, what: S.name + ' ' + f + ' rolls' }); }
      if (c.rock && Number.isFinite(c.land)) out.push({ t: c.land + c.rock, what: S.name + ' ' + f + ' flat' });
    }
    out.push({ t: S.t1, what: S.name + ' ends' });
  });
  return out.filter((j) => j.t > from + 0.01 && j.t < to - 0.01);
}
const kneeBack = (R) => {
  let n = 0;
  for (const k of ['legL', 'legR']) {
    const Lg = R[k], mid = V.lerp(Lg.hip, Lg.ankle, 0.5), off = V.sub(Lg.knee, mid), fwd = V.rotY([1, 0, 0], R.yawH);
    const along = V.norm(V.sub(Lg.ankle, Lg.hip)), offp = V.sub(off, V.mul(along, V.dot(off, along)));
    if (V.len(offp) > 0.01 && V.dot(offp, fwd) < -0.004) n++;
  }
  return n;
};
const elbowWrong = (R) => {
  let n = 0;
  for (const k of ['armL', 'armR']) {
    const A = R[k], u1 = V.norm(V.sub(A.el, A.sh)), u2 = V.norm(V.sub(A.wrist, A.el)), cb = V.dot(u1, u2);
    if (cb >= 0.966) continue;
    const loc = V.rotY(u1, -R.yawC);
    if (Math.abs(loc[2]) < 0.6 && loc[0] > -0.35) {
      const s = Math.atan2(loc[0], -loc[1]), bh = V.rotY([Math.cos(s), Math.sin(s), 0], R.yawC), nf = V.norm(V.sub(u2, V.mul(u1, cb)));
      if (V.dot(bh, nf) < -0.5) n++;
    }
  }
  return n;
};

function checkTrack(T) {
  const h = 1 / RATE, n = Math.round((to - from) * RATE);
  const r = { name: T.name, drift: 0, driftAt: '', slide: 0, slideAt: '', miss: 0, missAt: '', kneeB: 0, elbW: 0, below: 0, belowAt: '', nan: 0,
    popT: 0, popTAt: '', popM: 0, popMAt: '', kink: 0, kinkAt: '', samples: 0 };
  const runs = {};
  const P = [];        // key joints per sample
  const zone = [];     // true where perform.js shapes the motion (a blend or a locomotion)
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const t = from + i * h, pose = T.pose(t), R = F.solve(pose);
    r.samples++;
    const J = KEYJ.map(([, f]) => f(R));
    if (J.some((q) => q.some((x) => !Number.isFinite(x)))) { r.nan++; P.push(null); zone.push(false); prev = null; continue; }
    P.push(J);
    const k = T.segAt(t), S = T.segs[k];
    zone.push(!!(S.loco || (k > 0 && t < S.t0 + S.tau)));
    for (const key of ['legL', 'legR', 'armL', 'armR']) if (R[key].miss > r.miss) { r.miss = R[key].miss; r.missAt = key + ' at beat ' + rel(t) + ' (' + S.name + ')'; }
    r.kneeB += kneeBack(R); r.elbW += elbowWrong(R);
    for (const leg of ['legL', 'legR']) {
      const Lg = R[leg], low = Math.min(Lg.heel[1], Lg.ball[1], Lg.toe[1]);
      if (low < r.below) { r.below = low; r.belowAt = leg + ' at beat ' + rel(t); }
      for (const pt of ['heel', 'ball']) {
        const q = Lg[pt], id = leg + pt;
        if (q[1] < GROUND) {
          if (!runs[id]) runs[id] = { x: q[0], z: q[2], t };
          const d = Math.hypot(q[0] - runs[id].x, q[2] - runs[id].z);
          if (d > r.drift) { r.drift = d; r.driftAt = leg + ' ' + pt + ', down from beat ' + rel(runs[id].t) + ' to ' + rel(t) + ' (' + S.name + ')'; }
        } else runs[id] = null;
      }
      if (prev) {
        const Q = prev[leg], lowQ = Math.min(Q.heel[1], Q.ball[1], Q.toe[1]);
        if (low < GROUND && lowQ < GROUND) {
          const mv = Math.min(...['heel', 'ball', 'toe'].map((c) => Math.hypot(Lg[c][0] - Q[c][0], Lg[c][2] - Q[c][2])));
          if (mv > r.slide) { r.slide = mv; r.slideAt = leg + ' at beat ' + rel(t) + ' (' + S.name + ')'; }
        }
      }
    }
    prev = R;
  }
  /* pops: second differences at the sampling rate */
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    if (!a || !b || !c) continue;
    for (let j = 0; j < KEYJ.length; j++) {
      const d = Math.hypot(a[j][0] - 2 * b[j][0] + c[j][0], a[j][1] - 2 * b[j][1] + c[j][1], a[j][2] - 2 * b[j][2] + c[j][2]);
      const t = from + i * h, S = T.segs[T.segAt(t)];
      if (zone[i]) { if (d > r.popT) { r.popT = d; r.popTAt = KEYJ[j][0] + ' at beat ' + rel(t) + ' (' + S.name + ')'; } }
      else if (d > r.popM) { r.popM = d; r.popMAt = KEYJ[j][0] + ' at beat ' + rel(t) + ' (' + S.name + ')'; }
    }
  }
  /* kinks: one-sided velocities either side of every transition joint */
  const eps = 1 / 768, spb = built.spb || TL.beat_period;
  const jointsAt = (t) => { const R = F.solve(T.pose(t)); return KEYJ.map(([, f]) => f(R)); };
  for (const jn of joints(T)) {
    const m2 = jointsAt(jn.t - 2 * eps), m1 = jointsAt(jn.t - eps), z0 = jointsAt(jn.t), p1 = jointsAt(jn.t + eps), p2 = jointsAt(jn.t + 2 * eps);
    for (let j = 0; j < KEYJ.length; j++) {
      /* second-order one-sided velocities, so a curve that is merely accelerating does not read as a jump */
      const vm = [0, 1, 2].map((d) => (3 * z0[j][d] - 4 * m1[j][d] + m2[j][d]) / (2 * eps));
      const vp = [0, 1, 2].map((d) => (-3 * z0[j][d] + 4 * p1[j][d] - p2[j][d]) / (2 * eps));
      const dv = Math.hypot(vp[0] - vm[0], vp[1] - vm[1], vp[2] - vm[2]) / spb;
      if (dv > r.kink) { r.kink = dv; r.kinkAt = KEYJ[j][0] + ' at beat ' + rel(jn.t) + ' (' + jn.what + ')'; }
    }
  }
  r.below = -r.below;
  r.ok = r.nan === 0 && r.drift < 0.003 && r.slide < 0.003 && r.miss < 0.002 && r.kneeB === 0 && r.elbW === 0 && r.below < 0.004 && r.kink < 0.3;
  return r;
}

/* props: every named prop's position, sample to sample; while carried, the hands on it */
function boxDist(p, it) {
  const s = it.size || [0.2, 0.2, 0.2], c = it.at, d = V.rotY(V.sub(p, c), -(it.yaw || 0));
  const q = [Math.abs(d[0]) - s[0] / 2, Math.abs(d[1]) - s[1] / 2, Math.abs(d[2]) - s[2] / 2];
  const out = Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0));
  return out > 0 ? out : Math.max(q[0], q[1], q[2]);
}
function checkProps(reg) {
  const out = [];
  if (!reg) return out;
  const h = 1 / RATE, n = Math.round((to - from) * RATE);
  for (const name of Object.keys(reg.defs)) {
    const r = { name, jump: 0, jumpAt: '', grip: 0, gripAt: '', carried: 0 };
    let last = null;
    for (let i = 0; i <= n; i++) {
      const t = from + i * h, e = reg.at(name, t);
      if (!e.item || !Array.isArray(e.item.at)) { last = null; continue; }
      if (last) { const d = V.len(V.sub(e.item.at, last)); if (d > r.jump) { r.jump = d; r.jumpAt = 'beat ' + rel(t) + (e.owner ? ' (held by ' + e.owner.name + ')' : ' (on the stage)'); } }
      last = e.item.at;
      if (e.owner) {
        const T = e.owner, S = T.segs[T.segAt(t)];
        /* carried: a clip that doesn't use the prop itself (taking it or putting it down is the move's own business) */
        if (S.use && S.use.name === name) continue;
        if (S.t0 + S.tau > t && T.segAt(t) > 0) { const A = T.segs[T.segAt(t) - 1]; if (A.use && A.use.name === name) continue; }
        r.carried++;
        const pose = T.pose(t), R = F.solve(pose);
        for (const side of ['L', 'R']) {
          const shape = (F.complete(pose)['arm' + side].hand) || 'fist';
          const hp = shape === 'open' ? F.pairJoint(R, 'palm' + side) : R['arm' + side].hand;
          const d = Math.abs(boxDist(hp, e.item));
          if (d > r.grip) { r.grip = d; r.gripAt = 'hand' + side + ' at beat ' + rel(t) + ' (' + S.name + ')'; }
        }
      }
    }
    r.ok = r.jump < 0.012 && r.grip < 0.05;
    out.push(r);
  }
  return out;
}

/* ---- run */
const pad = (s, k) => String(s).padEnd(k), num = (x, k = 8) => x.toFixed(4).padStart(k);
let bad = 0;
console.log('the demo: ' + path.relative(LAB, SCENE).replace(/\\/g, '/') + '  ·  ' + tracks.length + ' tracks  ·  beats ' + rel(from) + ' .. ' + rel(to) +
  ' from hook 1\'s first downbeat (beat ' + beat0 + ', ' + START.toFixed(3) + ' s)  ·  ' + RATE + ' samples a beat');
console.log(pad('track', 10) + pad('ok', 6) + '   drift    slide     miss kneeB  elbW    below     kink   popT     popM');
const results = [];
for (const T of tracks) {
  const r = checkTrack(T);
  results.push(r);
  if (!r.ok) bad++;
  console.log(pad(T.name, 10) + pad(r.ok ? 'True' : 'False', 6) + num(r.drift) + num(r.slide, 9) + num(r.miss, 9) + String(r.kneeB).padStart(6) + String(r.elbW).padStart(6) +
    num(r.below, 9) + num(r.kink, 9) + num(r.popT, 9) + num(r.popM, 9));
}
console.log('');
for (const r of results) {
  console.log(r.name + ':');
  console.log('  drift ' + r.drift.toFixed(5) + (r.driftAt ? '  (' + r.driftAt + ')' : ''));
  console.log('  slide ' + r.slide.toFixed(5) + (r.slideAt ? '  (' + r.slideAt + ')' : ''));
  if (r.miss > 1e-6) console.log('  miss  ' + r.miss.toFixed(5) + '  (' + r.missAt + ')');
  if (r.below > 1e-6) console.log('  below ' + r.below.toFixed(5) + '  (' + r.belowAt + ')');
  console.log('  kink  ' + r.kink.toFixed(4) + ' units/s  (' + r.kinkAt + ')');
  console.log('  pop   in blends and walks ' + r.popT.toFixed(4) + '  (' + r.popTAt + ');  in plain clips ' + r.popM.toFixed(4) + '  (' + r.popMAt + ')');
  if (r.nan) console.log('  NaN in ' + r.nan + ' samples');
}
for (const T of tracks) for (const w of T.warnings || []) { console.log('  WARNING ' + T.name + ': ' + w); }
const meets = built.meets || [];
if (meets.length) console.log('');
for (const m of meets) {
  const res = F.trackMeet(m.a, m.b, m.move, m.at);
  if (!res.length) console.log('meet ' + m.move + ': the move has no spec.meet contacts to check');
  for (const c of res) {
    if (!c.ok) bad++;
    console.log('meet  ' + pad(c.ok ? 'True' : 'False', 6) + m.move + ' (' + m.a.name + ' a, ' + m.b.name + ' b) from beat ' + rel(m.at) + ':  ' + c.a + ' - ' + c.b + '  u ' + c.from + '..' + c.to +
      '  worst ' + c.worst.toFixed(4) + ' at u ' + c.at + '  (tol ' + c.tol + ')' + (c.why ? '  ' + c.why : ''));
  }
}
const pr = checkProps(built.props);
if (pr.length) console.log('');
for (const r of pr) {
  if (!r.ok) bad++;
  console.log('prop  ' + pad(r.ok ? 'True' : 'False', 6) + pad(r.name, 8) + 'jump ' + r.jump.toFixed(4) + (r.jumpAt ? ' (' + r.jumpAt + ')' : '') + '   grip ' + r.grip.toFixed(4) +
    (r.gripAt ? ' (' + r.gripAt + ')' : '') + '   carried in ' + r.carried + ' samples');
}
/* nobody inside anybody: the performers among the demo's crowd (F.crowdCheck: solved bodies on the stage, every quarter
   beat; arms against arms are left out, a pair's own two people too) */
if (built.crowd) {
  const people = built.crowd.concat(tracks.map((T, k) => T.person((DEMO[(T.name || '').toUpperCase()]) || {}, { i: 900 + k })));
  const beats = [];
  for (let t = from; t <= to + 1e-9; t += 0.25) beats.push(t);
  const r = F.crowdCheck(people, beats, { downbeat: TL.downbeat_phase });
  const ok = r.worst < 0.03;
  if (!ok) bad++;
  const nameOf = (i) => { const p = people.find((q) => q.i === Math.floor(i)); return p && p.track ? p.track.name : 'crowd ' + Math.floor(i); };
  console.log('\ncrowd ' + pad(ok ? 'True' : 'False', 6) + 'the deepest any two people go into each other: ' + r.worst.toFixed(4) + (r.who ? ' (' + nameOf(r.who[0]) + ' / ' + nameOf(r.who[1]) + ', ' + r.what + ', beat ' + rel(r.at) + ')' : '') +
    '   (' + people.length + ' people, ' + r.samples + ' samples; limit 0.03)');
}
if (TIMELINE || STRIP) console.log('');
if (TIMELINE) for (const T of tracks) {
  console.log(T.name + ' (beats from ' + beat0 + '):');
  for (const s of T.timeline()) console.log('  ' + pad(s.kind, 6) + pad(s.name, 14) + pad(s.from.toFixed(2) + ' .. ' + s.to.toFixed(2), 16) + 'blend ' + s.blend.toFixed(2) +
    (s.steps ? '  steps ' + s.steps : '') + (s.absorbed ? '  absorbed ' + s.absorbed : '') + (s.place ? '  at [' + s.place.join(', ') + ']' : ''));
}
if (STRIP) {
  const T = tracks.find((x) => x.name === STRIP);
  if (!T) console.log('no track ' + STRIP);
  else for (const S of T.segs.slice(1)) for (const t of [S.t0, S.t0 + S.tau / 2, S.t0 + S.tau]) {
    const R = F.solve(T.pose(t)), f3 = (q) => '[' + q.map((x) => x.toFixed(3)).join(',') + ']';
    console.log('  ' + pad(S.name, 12) + 'beat ' + rel(t).toFixed(2).padStart(6) + '  pelvis ' + f3(R.pelvis) + ' head ' + f3(R.head) + ' handL ' + f3(R.armL.hand) + ' handR ' + f3(R.armR.hand) +
      ' ankleL ' + f3(R.legL.ankle) + ' ankleR ' + f3(R.legR.ankle));
  }
}
for (const e of notes) console.log('  NOTE (not counted): ' + e);
console.log(bad ? bad + ' problem(s): see above' : 'ALL TRACKS PASS');
process.exit(bad ? 1 : 0);
