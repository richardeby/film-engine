/* scenes/musicvideo/moves/write.js [FIGURE move, 2026-12-04]: WRITING IN A NOTEBOOK. From AP.pkgE's statue that comes
   alive writing (draft-page.js): the left hand holds an open notebook at the chest, the head bows to it, the right
   hand writes one line of loops per beat (never readable), lifts and goes back to the next line; after four lines
   the page turns (just before the downbeat) and it starts again. Feet planted.
   opts: book (cover colour), page, ink (colours), seed. Props: the notebook and the pen. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('write', {
    about: 'writes a line of loops on every beat in a notebook held at the chest; the page turns each bar',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], views: ['3q', 'side'],
    pose(u, o) {
      const s0 = (o.seed || 0) * 1.1;
      const row = Math.min(3, Math.floor(u * 4)), v = U.fract(u * 4);
      const ret = v < 0.86 ? 0 : U.ease.inOut((v - 0.86) / 0.14);                 // going back to the next line's start
      const go = v < 0.86 ? v / 0.86 : 1 - ret;                                    // across the line, then back
      const lift = v < 0.86 ? 0 : Math.pow(Math.sin(Math.PI * (v - 0.86) / 0.14), 2);   // off the page while it goes back
      const rowAt = row < 3 ? row + ret : 3 - 3 * ret;                             // the last line goes back to the top
      const flip = U.seg(u, 0.945, 0.995);
      // the book is held open, tilted toward the eyes and turned a little to the figure's right (so it reads from the
      // side as well as from the front): its frame is the chest's, turned by TURN about the vertical
      const TURN = -0.5;
      const book = { type: 'book', frame: 'chest', at: [0.22, -0.225, 0.0], right: V.rotY([0, 0, 1], TURN), up: V.rotY([0.78, 0.62, 0], TURN), w: 0.085, h: 0.11, rows: 4,
        col: o.book || '#4a2f8a', page: o.page || '#fff4dc', inkCol: o.ink || '#7a4fd0' };
      book.ink = u < 0.945 ? (row + U.clamp(v / 0.86)) / 4 : 0;
      book.inkL = 1; book.flip = flip;
      const nrm = V.norm(V.cross(book.right, book.up));
      const tip = V.addk(F.bookRow(book, 1, rowAt, U.clamp(go)), nrm, 0.004 + 0.03 * lift + 0.035 * (0.5 - 0.5 * Math.cos(TAU * U.seg(u, 0.92, 1))));
      const fist = V.add(V.addk(tip, nrm, 0.04), [-0.006, 0.006, 0.016]);   // the fist above the page, the pen down to it
      const p = F.stand({ width: 0.07 });
      p.spine.lean = 0.07; p.spine.bend = 0.09;
      p.head.nod = 0.44 + 0.04 * U.pulse(v, 0.05, 0.2); p.head.turn = 0.08 * (go - 0.5); p.head.tilt = 0.03 * Math.sin(TAU * u + s0);
      p.breath = 0.4 + 0.15 * Math.sin(TAU * u + s0);
      p.armR.ik = V.add(fist, [-0.016, -0.006, 0.01]); p.armR.elbow = [-0.35, -0.9, 0.45];
      // the left hand holds the left page's outer edge from below
      const hold = V.addk(V.addk(V.addk(book.at, book.right, -book.w + 0.012), book.up, -0.02), nrm, -0.03);
      p.armL.ik = V.add(hold, [-0.018, -0.006, -0.004]); p.armL.elbow = [-0.3, -0.9, -0.6];
      p.props = [{piece:'objBook',at:'handR',o:{component:'body',geometry:{'body':book}}}, {piece:'objPen',at:'handR',o:{component:'body',geometry:{'body':{ type: 'stick', frame: 'chest', a: V.add(fist, [-0.012, 0.022, 0.004]), b: tip, r: 0.0055, taper: 0.5, col: '#ffd34d' }}}}];
      return p;
    },
  });
})();
