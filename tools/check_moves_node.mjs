/* tools/check_moves_node.mjs [action-potential-lab, Claude, 2026-12-04]: the move checker without a browser.

   It is the same check as tools/check_moves.py (FIGURE.check, plus the same "pop" measure), run in plain Node, so it
   also works inside a sandbox that cannot start Chromium (Codex's). It only leaves out the draw-cost column (no canvas
   in Node). FIGURE.md section 10 explains every column and its limit.

   usage (from any folder):
     node tools/check_moves_node.mjs                 every registered move
     node tools/check_moves_node.mjs clap walk       just these
     node tools/check_moves_node.mjs --strip clap    also print one cycle's key joints (u = 0, 0.1 .. 0.9), for reading
                                                     a move without seeing it
   It loads figure.js, moves/index.js and every move file in MOVE_FILES order, as the reel does. A file that fails to
   load, or a move file that registers nothing, is reported and counts as a failure. Exit code 1 if anything fails. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MV = path.join(HERE, '..', 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (file) => vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });

const args = process.argv.slice(2);
const strip = args.includes('--strip');
const names = args.filter((a) => !a.startsWith('--'));

run(path.join(MV, 'figure.js'));
run(path.join(MV, 'moves', 'index.js'));
const F = window.FIGURE;
const loadErrors = [], missing = [];
const strict = args.includes('--strict');
for (const f of F.MOVE_FILES || []) {
  const before = new Set(F.list());
  /* listed but not written yet (parallel batches register their names first): reported, a failure only with --strict */
  if (!fs.existsSync(path.join(MV, 'moves', f))) { missing.push(f); continue; }
  try {
    run(path.join(MV, 'moves', f));
    if (F.list().every((n) => before.has(n))) loadErrors.push(f + ': registers no new move (check its F.define name)');
  } catch (e) {
    loadErrors.push(f + ': ' + (e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e));
  }
}
const onDisk = fs.readdirSync(path.join(MV, 'moves')).filter((f) => f.endsWith('.js') && f !== 'index.js');
const unlisted = onDisk.filter((f) => !(F.MOVE_FILES || []).includes(f));

const J = [(R) => R.pelvis, (R) => R.head, (R) => R.armL.hand, (R) => R.armR.hand, (R) => R.armL.el, (R) => R.armR.el,
  (R) => R.legL.knee, (R) => R.legR.knee, (R) => R.legL.toe, (R) => R.legR.toe];
const list = names.length ? names : F.list();
/* with names given, only those moves count: other files' load errors (another batch mid-write) are shown, not counted */
let bad = (names.length ? 0 : loadErrors.length) + (strict ? missing.length : 0);
const pad = (s, n) => String(s).padEnd(n), num = (x, n = 7) => x.toFixed(4).padStart(n);
console.log(pad('move', 14) + pad('ok', 6) + '  slide    miss kneeB  elbW   below    loop     pop   ms(pose)  notes');
for (const n of list) {
  if (!F.moves[n]) { console.log(pad(n, 14) + 'False  (no such move is registered)'); bad++; continue; }
  let r;
  try { r = F.check(n, { samples: 192, cycles: 2 }); } catch (e) { console.log(pad(n, 14) + 'False  throws: ' + e.message); bad++; continue; }
  const S = []; for (let i = 0; i <= 384; i++) S.push(F.solve(F.pose(n, i / 192)));
  let pop = 0;
  for (const f of J) for (let i = 1; i < S.length - 1; i++) {
    const a = f(S[i - 1]), b = f(S[i]), d = f(S[i + 1]);
    pop = Math.max(pop, Math.hypot(a[0] - 2 * b[0] + d[0], a[1] - 2 * b[1] + d[1], a[2] - 2 * b[2] + d[2]));
  }
  const t0 = process.hrtime.bigint(); for (let k = 0; k < 200; k++) F.pose(n, k / 200);
  const ms = Number(process.hrtime.bigint() - t0) / 1e6 / 200;
  if (!r.ok) bad++;
  console.log(pad(n, 14) + pad(r.ok ? 'True' : 'False', 6) + num(r.slide) + num(r.miss, 8) + String(r.kneeBack).padStart(6) +
    String(r.elbowFwd).padStart(6) + num(r.below, 8) + num(r.loop, 8) + num(pop, 8) + ms.toFixed(3).padStart(9) + '   ' + r.notes.join('; '));
  if (strip) {
    const f3 = (q) => '[' + q.map((x) => x.toFixed(3)).join(',') + ']';
    for (let k = 0; k < 10; k++) {
      const R = F.solve(F.pose(n, k / 10));
      console.log('   u=' + (k / 10).toFixed(1) + ' pelvis ' + f3(R.pelvis) + ' head ' + f3(R.head) + ' handL ' + f3(R.armL.hand) +
        ' handR ' + f3(R.armR.hand) + ' ankleL ' + f3(R.legL.ankle) + ' ankleR ' + f3(R.legR.ankle));
    }
  }
}
for (const e of loadErrors) console.log('  LOAD ERROR ' + e + (names.length ? '   (not counted: not one of the moves named)' : ''));
if (missing.length) console.log('  MISSING (listed in moves/index.js, not written yet' + (strict ? '' : '; not counted without --strict') + '): ' + missing.join(', '));
for (const f of unlisted) console.log('  NOTE: ' + f + ' is in moves/ but not in MOVE_FILES (the reel will not load it)');
console.log(bad ? bad + ' problem(s): see above' : 'ALL MOVES PASS');
/* the pair moves (FIGURE-PAIRS.md) have their own checker: run it too when checking everything */
if (!names.length && fs.existsSync(path.join(MV, 'pair.js'))) {
  console.log('');
  const pr = spawnSync(process.execPath, [path.join(HERE, 'check_pairs_node.mjs')], { stdio: 'inherit' });
  if (pr.status !== 0) bad++;
}
process.exit(bad ? 1 : 0);
