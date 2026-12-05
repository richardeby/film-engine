/* tools/solve_snapshot.mjs [action-potential-lab, Claude, 2026-12-04]: prove a change to figure.js leaves moves alone.

   It solves every registered move (or the ones named) at 96 phases over two cycles, with two seeds, and records every
   joint, to full precision. Take a snapshot before a core change and compare after it: any joint that moved is listed.

     node tools/solve_snapshot.mjs save  before.json [names...]
     node tools/solve_snapshot.mjs check before.json [names...]     exit 1 if any joint differs by more than 1e-12

   Runs in plain Node (no browser), like tools/check_moves_node.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MV = path.join(HERE, '..', 'scenes', 'musicvideo');
globalThis.window = globalThis;
const run = (file) => vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
run(path.join(MV, 'figure.js'));
run(path.join(MV, 'moves', 'index.js'));
const F = window.FIGURE;
for (const f of F.MOVE_FILES || []) {
  try { run(path.join(MV, 'moves', f)); } catch (e) { console.log('  (could not load ' + f + ': ' + e.message + ')'); }
}

const [mode, file, ...names] = process.argv.slice(2);
if (!['save', 'check'].includes(mode) || !file) { console.log('usage: node tools/solve_snapshot.mjs save|check FILE [names...]'); process.exit(2); }
const list = names.length ? names : F.list();
const JOINTS = (R) => ({
  pelvis: R.pelvis, waist: R.waist, neck: R.neck, head: R.head, headR: [R.headR], headUp: R.headUp, headFwd: R.headFwd,
  shL: R.armL.sh, elL: R.armL.el, wrL: R.armL.wrist, haL: R.armL.hand, shR: R.armR.sh, elR: R.armR.el, wrR: R.armR.wrist, haR: R.armR.hand,
  hipL: R.legL.hip, knL: R.legL.knee, anL: R.legL.ankle, heL: R.legL.heel, baL: R.legL.ball, toL: R.legL.toe,
  hipR: R.legR.hip, knR: R.legR.knee, anR: R.legR.ankle, heR: R.legR.heel, baR: R.legR.ball, toR: R.legR.toe,
  yaw: [R.yawH, R.yawC],
});
const snap = {};
for (const n of list) {
  const rows = [];
  for (const seed of [0, 7]) for (let i = 0; i < 96; i++) {
    const p = F.pose(n, i / 48, { seed });
    rows.push({ J: JOINTS(F.solve(p)), hand: [p.armL && p.armL.hand || 'fist', p.armR && p.armR.hand || 'fist'], props: JSON.stringify(p.props || null) });
  }
  snap[n] = rows;
}
if (mode === 'save') {
  fs.writeFileSync(file, JSON.stringify(snap));
  console.log('saved ' + list.length + ' moves x 192 poses to ' + file);
  process.exit(0);
}
const old = JSON.parse(fs.readFileSync(file, 'utf8'));
let bad = 0;
for (const n of list) {
  if (!old[n]) { console.log('  ' + n + ': not in the snapshot (new move?)'); continue; }
  let worst = 0, where = '';
  snap[n].forEach((row, i) => {
    for (const k in row.J) row.J[k].forEach((x, j) => {
      const d = Math.abs(x - old[n][i].J[k][j]);
      if (!(d <= worst)) { worst = d; where = k + ' at pose ' + i; }
    });
    if (row.hand.join() !== old[n][i].hand.join() || row.props !== old[n][i].props) { worst = Math.max(worst, 1); where = 'hand shape or props at pose ' + i; }
  });
  const ok = worst <= 1e-12;
  if (!ok) bad++;
  console.log('  ' + n.padEnd(14) + (ok ? 'same' : 'CHANGED by ' + worst.toExponential(2) + ' (' + where + ')'));
}
console.log(bad ? bad + ' move(s) changed' : 'ALL SAME');
process.exit(bad ? 1 : 0);
