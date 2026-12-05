/* scenes/musicvideo/pairs/index.js [FIGURE pairs, Claude, 2026-12-04]: the pair-move files FIGURE.loadPairs() reads, in
   order. A pair move is two people whose hands (or a prop) meet: pairs/<name>.js calls FIGURE.define('<name>', {pair:
   {gap}, meet: [...], pose(u, o) {...}}) and returns B's pose when o.role === 'b'. The contract is FIGURE-PAIRS.md in
   the lab root; scenes/musicvideo/pair.js (loaded after figure.js) supplies the pair helpers. */
(function () {
  'use strict';
  window.FIGURE.PAIR_FILES = [
    // the first four (Claude, 2026-12-04): hands that meet on the beat
    'handshake.js', 'highfive.js', 'fistbump.js', 'hug.js',
    // a shared prop: one hands a ball to the other (the worked example of a prop that changes hands)
    'handoff.js',
    // next pair moves go below this line (one file each)
    // batch 21 (Codex, 2026-12-04): two people together (registered first: it ran in parallel with batches 22-26)
    'argue.js', 'converse.js', 'helpup.js', 'partnerspin.js', 'teachpoint.js', 'interview.js',
    'carrytogether.js', 'tugofwar.js', 'armwrestle.js', 'bowtoeach.js', 'salute.js', 'chestbump.js',
  ];
})();
