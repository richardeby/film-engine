/* tools/check_pairs_node.mjs [action-potential-lab, Claude, 2026-12-04]: the PAIR move checker, in plain Node (no
   browser, so it also runs in Codex's sandbox). FIGURE-PAIRS.md section 6 explains every number and its limit.

   usage (from any folder):
     node tools/check_pairs_node.mjs                      every registered pair move
     node tools/check_pairs_node.mjs handshake hug        just these
     node tools/check_pairs_node.mjs --strip handshake    also print the contact points at u = 0, 0.1 .. 0.9
     node tools/check_pairs_node.mjs --builds 1.18,0.88   check with these builds for A and B (drawPair passes the
                                                          people's real builds; F.person gives 0.88 .. 1.18)

   It loads figure.js and pair.js, then moves/index.js and its move files (a pair move may reuse a single move; a move
   file that fails to load is noted and skipped, since other work may be in progress there), then pairs/index.js and
   every pair file in PAIR_FILES order. A pair file that fails to load or registers no pair move is a failure.

   For each pair move it prints one row per role, the columns of check_moves_node.mjs:
     slide, miss, kneeB, elbW, below, loop (FIGURE.check of that role) and pop (the biggest sudden change in a joint's
     speed: judge it; snaps on purpose show here)
   then each meet contact (the farthest apart its two points get over its window, against its tol), and the clashes:
     pen   the deepest an arm of one goes into the other's trunk or head     (must be < 0.02)
     armX  the deepest an arm of one goes into an arm of the other (hands with hands are the contact, left out) (< 0.02)
     legX  the deepest a leg of one goes into a leg of the other              (< 0.01)
     body  the deepest the trunks or heads go into each other                 (< 0.03)
   Exit code 1 if anything fails. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MV = path.join(HERE, '..', 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (file) => vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
const short = (e) => (e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : String(e));

const args = process.argv.slice(2);
const strip = args.includes('--strip');
const bi = args.indexOf('--builds');
const builds = bi >= 0 ? (args[bi + 1] || '').split(',').map(Number) : null;
if (builds && !(builds.length === 2 && builds.every((x) => x > 0.5 && x < 2))) { console.log('--builds takes two numbers, for A and for B: --builds 1.18,0.88'); process.exit(1); }
const names = args.filter((a, i) => !a.startsWith('--') && !(bi >= 0 && i === bi + 1));
const OPTS = builds ? { builds } : {};

run(path.join(MV, 'figure.js'));
run(path.join(MV, 'pair.js'));
const F = window.FIGURE;
/* the single-person moves: tolerated, because other work may be adding files there right now */
const moveNotes = [];
try {
  run(path.join(MV, 'moves', 'index.js'));
  for (const f of F.MOVE_FILES || []) {
    if (!fs.existsSync(path.join(MV, 'moves', f))) continue;   // listed, not written yet (a parallel batch): skip quietly
    try { run(path.join(MV, 'moves', f)); } catch (e) { moveNotes.push('moves/' + f + ': ' + short(e)); }
  }
} catch (e) { moveNotes.push('moves/index.js: ' + short(e)); }
/* the pair moves: these must load. A listed file not written yet (parallel batches register names first, Claude
   2026-12-04) is reported as MISSING and counted only with --strict; with names given, only those moves count */
const loadErrors = [], missingPairs = [], strictP = args.includes('--strict');
try { run(path.join(MV, 'pairs', 'index.js')); } catch (e) { loadErrors.push('pairs/index.js: ' + short(e)); }
for (const f of F.PAIR_FILES || []) {
  if (!fs.existsSync(path.join(MV, 'pairs', f))) { missingPairs.push(f); continue; }
  const before = new Set(F.pairList());
  try {
    run(path.join(MV, 'pairs', f));
    if (F.pairList().every((n) => before.has(n))) loadErrors.push(f + ': registers no new pair move (does its F.define have pair: {gap}?)');
  } catch (e) { loadErrors.push(f + ': ' + short(e)); }
}
const onDisk = fs.existsSync(path.join(MV, 'pairs')) ? fs.readdirSync(path.join(MV, 'pairs')).filter((f) => f.endsWith('.js') && f !== 'index.js') : [];
const unlisted = onDisk.filter((f) => !(F.PAIR_FILES || []).includes(f));

const J = [(R) => R.pelvis, (R) => R.head, (R) => R.armL.hand, (R) => R.armR.hand, (R) => R.armL.el, (R) => R.armR.el,
  (R) => R.legL.knee, (R) => R.legR.knee, (R) => R.legL.toe, (R) => R.legR.toe];
const popOf = (n, role) => {
  const S = []; for (let i = 0; i <= 384; i++) S.push(F.solve(F.pose(n, i / 192, Object.assign({ role }, OPTS))));
  let pop = 0;
  for (const f of J) for (let i = 1; i < S.length - 1; i++) {
    const a = f(S[i - 1]), b = f(S[i]), d = f(S[i + 1]);
    pop = Math.max(pop, Math.hypot(a[0] - 2 * b[0] + d[0], a[1] - 2 * b[1] + d[1], a[2] - 2 * b[2] + d[2]));
  }
  return pop;
};
const msOf = (n, role) => { const t0 = process.hrtime.bigint(); for (let k = 0; k < 200; k++) F.pose(n, k / 200, Object.assign({ role }, OPTS)); return Number(process.hrtime.bigint() - t0) / 1e6 / 200; };

const list = names.length ? names : F.pairList();
let bad = (names.length ? 0 : loadErrors.length) + (strictP ? missingPairs.length : 0);
const pad = (s, n) => String(s).padEnd(n), num = (x, n = 7) => x.toFixed(4).padStart(n);
const LIM = F.PAIR_LIMITS;
if (builds) console.log('builds: A ' + builds[0] + ', B ' + builds[1]);
console.log(pad('pair move', 12) + pad('role', 5) + pad('ok', 6) + '  slide    miss kneeB  elbW   below    loop     pop   ms(pose)  notes');
for (const n of list) {
  const M = F.moves[n];
  if (!M || !M.pair) { console.log(pad(n, 12) + '      False  (no such pair move is registered)'); bad++; continue; }
  let r;
  try { r = F.checkPair(n, { samples: 192, cycles: 2, opts: OPTS }); } catch (e) { console.log(pad(n, 12) + '      False  throws: ' + short(e)); bad++; continue; }
  if (!r.ok) bad++;
  for (const role of ['a', 'b']) {
    const c = r[role];
    console.log(pad(role === 'a' ? n : '', 12) + pad(role, 5) + pad(c.ok ? 'True' : 'False', 6) + num(c.slide) + num(c.miss, 8) +
      String(c.kneeBack).padStart(6) + String(c.elbowFwd).padStart(6) + num(c.below, 8) + num(c.loop, 8) + num(popOf(n, role), 8) +
      msOf(n, role).toFixed(3).padStart(9) + '   ' + c.notes.join('; '));
  }
  for (const m of r.meet) {
    console.log(pad('', 12) + pad('meet', 5) + pad(m.ok ? 'True' : 'False', 6) + '  ' + pad(m.a + ' - ' + m.b, 22) + 'u ' + m.from + '..' + m.to +
      '   worst ' + m.worst.toFixed(4) + ' at ' + m.at + '   (tol ' + m.tol + ')' + (m.why ? '   ' + m.why : ''));
  }
  const clash = (k, lim) => k + ' ' + r[k].toFixed(4) + (r[k] < lim ? '' : ' (OVER ' + lim + ')');
  console.log(pad('', 12) + pad('clash', 5) + pad(r.pen < LIM.pen && r.armX < LIM.armX && r.legX < LIM.legX && r.body < LIM.body ? 'True' : 'False', 6) + '  ' +
    [clash('pen', LIM.pen) + (r.penWhat ? ' (' + r.penWhat + ' at ' + r.penAt + ')' : ''), clash('armX', LIM.armX) + (r.armXWhat ? ' (' + r.armXWhat + ' at ' + r.armXAt + ')' : ''),
      clash('legX', LIM.legX), clash('body', LIM.body) + (r.bodyAt !== null ? ' (at ' + r.bodyAt + ')' : '')].join('   '));
  if (r.notes.length) console.log(pad('', 17) + 'notes: ' + r.notes.join('; '));
  if (strip) {
    const f3 = (q) => '[' + q.map((x) => x.toFixed(3)).join(',') + ']';
    for (let k = 0; k < 10; k++) {
      const PP = F.pairPoses(n, k / 10, OPTS), A = F.solve(PP.a), B = F.solve(PP.b), g = PP.gap, bb = builds || [1, 1];
      const pts = (M.meet || []).map((m) => m.a + ' ' + f3(F.pairStage(F.pairJoint(A, m.a, bb[0]), 'a', g)) + ' / ' + m.b + ' ' + f3(F.pairStage(F.pairJoint(B, m.b, bb[1]), 'b', g)));
      console.log('   u=' + (k / 10).toFixed(1) + ' (stage)  A.pelvis ' + f3(F.pairStage(A.pelvis, 'a', g)) + '  B.pelvis ' + f3(F.pairStage(B.pelvis, 'b', g)) + '  ' + pts.join('  '));
    }
  }
}
for (const e of loadErrors) console.log('  LOAD ERROR ' + e + (names.length ? '   (not counted: not one of the moves named)' : ''));
if (missingPairs.length) console.log('  MISSING (listed in pairs/index.js, not written yet' + (strictP ? '' : '; not counted without --strict') + '): ' + missingPairs.join(', '));
for (const f of unlisted) console.log('  NOTE: pairs/' + f + ' is not in PAIR_FILES (the pairs scene will not load it)');
for (const e of moveNotes) console.log('  NOTE (single moves, not counted): ' + e);
console.log(bad ? bad + ' problem(s): see above' : 'ALL PAIR MOVES PASS');
process.exit(bad ? 1 : 0);
