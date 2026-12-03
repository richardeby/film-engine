/* [econ2] EXPLAIN.gameTheory.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     payoffs:[[[3,3],[0,5]],[[5,0],[1,1]]],
     rows:['Cooperate','Defect'], cols:['Cooperate','Defect'],
     selected:[0,0], bestResponses:true})
   highlight:'equilibrium'|'selected'. Pairs are (row A, column B) utilities,
   HIGHER is better. analyze(o) computes all PURE Nash
   equilibria and each player's best responses, including ties. Any finite
   2x2 utility matrix is reusable; no mixed-strategy solver. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, C = window.FLAT.C, H = EX.econ2;
  function analyze(o = {}) {
    const payoffs = o.payoffs === undefined ? [[[3, 3], [0, 5]], [[5, 0], [1, 1]]] : o.payoffs;
    const rows = o.rows === undefined ? ['Cooperate', 'Defect'] : o.rows, cols = o.cols === undefined ? ['Cooperate', 'Defect'] : o.cols;
    if (!Array.isArray(payoffs) || payoffs.length !== 2 || !payoffs.every((r) => Array.isArray(r) && r.length === 2 && r.every((v) => Array.isArray(v) && v.length === 2 && v.every((u) => H.valid(u, -999, 999))))) return H.bad('Use a 2-by-2 matrix of two finite payoffs per cell.');
    if (![rows, cols].every((r) => Array.isArray(r) && r.length === 2 && r.every(H.short))) return H.bad('Use two short strategy names per player.');
    const bestA = [[false, false], [false, false]], bestB = [[false, false], [false, false]], nash = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      bestA[r][c] = payoffs[r][c][0] >= payoffs[1 - r][c][0];
      bestB[r][c] = payoffs[r][c][1] >= payoffs[r][1 - c][1];
      if (bestA[r][c] && bestB[r][c]) nash.push([r, c]);
    }
    const standard = JSON.stringify(payoffs) === '[[[3,3],[0,5]],[[5,0],[1,1]]]' && rows.join('|') === 'Cooperate|Defect' && cols.join('|') === 'Cooperate|Defect';
    return { ok: true, payoffs, rows, cols, bestA, bestB, nash, standard };
  }
  function draw(ctx, V, o = {}) {
    const S = H.state(o), M = analyze(o), chosen = Array.isArray(o.selected) && o.selected.length === 2 && o.selected.every((v) => v === 0 || v === 1) ? o.selected : [0, 0];
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      H.heading(ctx, M.standard ? 'A cooperation dilemma' : 'A two-player payoff matrix', 'Pair = (A payoff, B payoff); higher is better.', S);
      H.text(ctx, 'Player B', 660, 175, S, { align: 'center', color: C.blueLt });
      M.cols.forEach((s, i) => window.EXPLAIN.parts.fragment(ctx,'column-'+s,'label',null,()=> (H.text(ctx, s, 515 + i * 285, 224, S, { align: 'center' }))));
      M.rows.forEach((s, i) => { return window.EXPLAIN.parts.fragment(ctx,'row-'+s,'group',null,()=>{ H.text(ctx, 'A: ' + s, 60, 330 + i * 160, S, { color: C.tealLt }); }); });
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) window.EXPLAIN.parts.fragment(ctx,'row-'+M.rows[r]+'/'+M.cols[c],'cell','row-'+M.rows[r],()=> (H.part(ctx, S, r * 2 + c, 4, () => {
        const x = 380 + c * 285, y = 252 + r * 160, equilibrium = M.bestA[r][c] && M.bestB[r][c], selected = chosen[0] === r && chosen[1] === c;
        const highlight = window.EXPLAIN.parts.hot(null,S.highlight === 'selected') ? selected : equilibrium;
        H.panel(ctx, x, y, 270, 143, r === 0 ? C.teal : C.blue, highlight ? S.emphasis : 0);
        H.text(ctx, H.num(M.payoffs[r][c][0], 2), x + 79, y + 87, S, { size: 48, align: 'center', color: C.tealLt });
        H.text(ctx, ',', x + 135, y + 87, S, { size: 48, align: 'center' });
        H.text(ctx, H.num(M.payoffs[r][c][1], 2), x + 192, y + 87, S, { size: 48, align: 'center', color: C.blueLt });
        if (o.bestResponses !== false) {
          if (M.bestA[r][c]) H.line(ctx, [[x + 49, y + 103], [x + 109, y + 103]], C.tealLt, 5);
          if (M.bestB[r][c]) H.line(ctx, [[x + 162, y + 103], [x + 222, y + 103]], C.blueLt, 5);
        }
      })));
      if (window.EXPLAIN.parts.hot(null,S.highlight === 'selected')) {
        H.call(ctx, S, { x: 380 + chosen[1] * 285 + 257, y: 252 + chosen[0] * 160 + 24, lx: 980, ly: 300, text: 'Selected', color: C.coral });
        H.annotation(ctx, 'outcome', 980, 357, S);
      } else if (M.nash.length) {
        const q = M.nash[0];
        H.call(ctx, S, { x: 380 + q[1] * 285 + 257, y: 252 + q[0] * 160 + 24, lx: 980, ly: 355, text: 'Pure Nash', color: C.coral });
        H.annotation(ctx, M.nash.length === 1 ? 'equilibrium' : M.nash.length + ' in matrix', 980, 412, S);
      } else H.annotation(ctx, 'No pure Nash', 970, 355, S);
      H.note(ctx, o.bestResponses === false ? 'One-shot simultaneous choices; payoffs are illustrative.' : 'Underlined payoff = best response to the other player.', 615, S);
      H.note(ctx, M.standard && window.EXPLAIN.parts.hot(null,S.highlight === 'selected') ? 'Both prefer (3, 3) to (1, 1), but either can gain by defecting.' : 'At Nash: neither player can gain by changing alone.', 669, S);
    });
  }
  EX.gameTheory = { draw, analyze }; window.EXPLAIN.parts.attach(EX.gameTheory,'gameTheory'); EX.pieces.gameTheory = EX.gameTheory;
})();
