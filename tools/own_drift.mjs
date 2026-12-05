/* tools/own_drift.mjs [FIGURE tool, Claude, 2026-12-04]: how far each move's OWN planted foot contacts drift.
   For two cycles, every heel and ball point that is on the floor (height under 0.004) is followed from where it came
   down; the worst distance it moves before it lifts again is the move's drift. Standing moves should stay under 0.003.
   Travelling moves (M.travel) are listed but not judged: their stride is meant to move.
   From the sequencing builder's stress-test measure (perform work, 2026-12-04).

   node tools/own_drift.mjs                 every single move, worst first, and the standing ones at or over 0.003
   node tools/own_drift.mjs yoga,bowling    only those moves (comma list), each with its worst contact */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MV = path.join(HERE, '..', 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (f) => vm.runInThisContext(fs.readFileSync(f, 'utf8'), { filename: f });
run(path.join(MV, 'figure.js'));
run(path.join(MV, 'moves', 'index.js'));
for (const f of window.FIGURE.MOVE_FILES) {
  const p = path.join(MV, 'moves', f);
  if (fs.existsSync(p)) { try { run(p); } catch (e) { console.log('  (could not load ' + f + ': ' + e.message + ')'); } }
}
const F = window.FIGURE;
const LIMIT = 0.003, STEPS = 3072, PER = 1536;
const names = process.argv[2] ? process.argv[2].split(',').map((s) => s.trim()).filter(Boolean) : F.list().filter((m) => !F.moves[m].pair);
const res = [];
for (const n of names) {
  if (!F.moves[n]) { console.log('  no such move: ' + n); continue; }
  const runs = {}; let worst = 0, where = '';
  for (let i = 0; i <= STEPS; i++) {
    const u = i / PER, R = F.solve(F.pose(n, u, { seed: 3 }));
    for (const leg of ['legL', 'legR']) for (const pt of ['heel', 'ball']) {
      const q = R[leg][pt], id = leg + '.' + pt;
      if (q[1] < 0.004) {
        if (!runs[id]) runs[id] = [q[0], q[2]];
        const d = Math.hypot(q[0] - runs[id][0], q[2] - runs[id][1]);
        if (d > worst) { worst = d; where = id + ' at u ' + (u % 1).toFixed(3); }
      } else runs[id] = null;
    }
  }
  res.push([n, worst, where, !!F.moves[n].travel]);
}
res.sort((a, b) => b[1] - a[1]);
if (process.argv[2]) {
  for (const [n, w, at, tr] of res) console.log(n.padEnd(16) + ' drift ' + w.toFixed(4) + '  ' + (tr ? '(travel: not judged)' : w >= LIMIT ? 'OVER ' + LIMIT + '  worst: ' + at : 'ok'));
} else {
  const standing = res.filter((r) => !r[3]), over = standing.filter((r) => r[1] >= LIMIT);
  console.log('standing moves whose own planted contacts drift >= ' + LIMIT + ': ' + over.length + ' of ' + standing.length);
  console.log(over.map((r) => r[0] + ' ' + r[1].toFixed(4)).join(', '));
}
