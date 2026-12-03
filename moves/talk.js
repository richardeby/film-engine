/* talk: speaking with hand gestures (loops for any duration).
   MOVES.talk({ dur = 3, to: 'Name' | [x,y,z], energy = 1, hands = 'both'|'r'|'l', seed })
   Seeded beats: open palm, both hands presenting, hand to chest, raised hand, chopping beat,
   reach toward the listener, shrug. Each gesture lands with an accent (forearm drop + head nod),
   weight shifts between the feet every few beats, the head stays on the listener.
   Starts and ends in a relaxed stand, so it chains and repeats cleanly. */
(function () {
  const M = MOVES, D = M.drama;
  M.def('talk', { group: 2, call: "talk({ dur:3, to:'B', energy:1 })", params: 'dur (s, any length), to (actor or point), energy (0.5-1.6), hands (both|r|l), seed' }, (o) => M.act({}, (X) => {
    const B = X.B, dur = o.dur || 3;
    const tgt = o.to ? D.targetOf(X, o.to) : null;
    const head = tgt ? D.headTo(X, tgt) : { turn: 0, nod: 0.04 };
    const base = D.relax(B, { turn: head.turn, nod: head.nod });
    const keys = [{ t: 0.12, c: Object.assign({}, base) }].concat(D.gestures(X, { dur, energy: o.energy, seed: o.seed || Math.round(X.A.seed * 13 + 3), hands: o.hands, base, head }));
    return { keys, dur, breathe: 0.7, breathT: 3.0 };
  }));
})();
