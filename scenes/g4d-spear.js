/* [moves2-lab] staging g4d: a spear held in both hands (follow: true, hand2: 0) - a two-handed thrust; a banner
   held in both hands that tilts with them; and a one-hand sword at rest (follow) beside the old fixed one. */
(function () {
  'use strict';
  const M = MOVES;
  const A = STAGE.who('A', -1.6, 9.3, 0.0, { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron', helm: 'nasal', skin: '#a8704e' }, { costume: 'mail-surcoat', body: { height: 1.76 }, seed: 3,
    items: [FILM.hold('spear', { hand: 1, hand2: 0, follow: true, gripAt: 1.2, pennon: '#e0c070' })],
    perf: M.seq(M.idle({ dur: 0.5 }), M.spearThrust({ label: 'spearThrust' }), M.spearThrust({ high: true, label: 'spearThrust high' }), M.idle({ dur: 2, keep: true })) });
  const Bn = STAGE.who('N', 1.4, 9.3, Math.PI, { surcoat: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross', helm: 'kettle', skin: '#b07a56' }, { costume: 'mail-surcoat', body: { height: 1.76 }, seed: 4,
    items: [FILM.hold('banner', { hand: 1, follow: true, col: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross' })],
    perf: M.seq(M.idle({ dur: 0.5 }), M.wave({ label: 'wave (banner follows)' }), M.idle({ dur: 2, keep: true })) });
  window.SCENE = STAGE.film({ duration: 4.0, cast: [A, Bn], cam: { x: 0, dz: 6.0, F: 950 }, zMid: 9.3 });
})();
