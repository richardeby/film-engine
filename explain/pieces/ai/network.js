/* EXPLAIN.aiNetwork.draw(ctx, V, {p,t,labels,highlight,model,signal})
   make({layers=[3,4,2],inputs,weights,biases,seed=12}) -> a sigmoid network.
   weights[layer][destination][source]; biases[layer][destination].
   2..5 layers, 1..5 units per layer; absent entries get seeded toy values.
   signal=0..1 stages a forward pass (default clamp(t/3)); highlight is a layer
   index or [layer,unit]. Line width encodes |weight|; dashes encode negatives.
   forward(model) returns actual sigmoid activations (inputs are not sigmoid).
   Staged light is a teaching convention, not biological spikes or wall time. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, H = EX.aiHelpers, C = F.C;
  function make(o = {}) {
    const raw = Array.isArray(o.layers) && o.layers.length >= 2 ? o.layers.slice(0, 5) : [3, 4, 2];
    const layers = raw.map(n => Math.round(K.number(n,{fallback:3,min:1,max:5}))), R = F.rng(K.number(o.seed,{fallback:12}));
    const inputs = Array.from({ length: layers[0] }, (_, i) => K.number((o.inputs || [0.7, 0.2, 0.9])[i],{fallback:0.5}));
    const weights = [], biases = [];
    for (let l = 1; l < layers.length; l++) {
      weights.push(Array.from({ length: layers[l] }, (_, j) => Array.from({ length: layers[l - 1] }, (_, i) =>
        F.clamp(K.number(o.weights && o.weights[l - 1] && o.weights[l - 1][j] && o.weights[l - 1][j][i],{fallback:R() * 2 - 1}), -8, 8))));
      biases.push(Array.from({ length: layers[l] }, (_, j) => F.clamp(K.number(o.biases && o.biases[l - 1] && o.biases[l - 1][j],{fallback:R() * 0.4 - 0.2}), -8, 8)));
    }
    return { layers, inputs, weights, biases };
  }
  function forward(m) {
    const values = [m.inputs.slice()];
    m.weights.forEach((rows, l) => values.push(rows.map((row, j) => {
      const z = row.reduce((sum, w, i) => sum + w * values[l][i], m.biases[l][j]);
      return 1 / (1 + Math.exp(-z));
    })));
    return values;
  }
  const DEFAULT = make();
  function draw(ctx, V, o = {}) {
    const S = H.mechanism(o), m = o.model || DEFAULT, values = forward(m);
    if (R.build(R.progress(S.p)) <= 0) return values;
    const n = m.layers.length, span=12/(m.layers.length-1);
    const signal = K.number(o.signal,{fallback:F.seg(S.clock, 1.5, 13.5),min:0,max:1});
    const arrival=l=>1.5+(l-1)*span+span*.6;
    const activated=l=>l===0?1:Number.isFinite(o.signal)?F.smooth(F.seg(signal*(n-1),l-.12,l+.04)):
      F.smooth(F.seg(S.clock,arrival(l),arrival(l)+span*.25));
    const pos = m.layers.map((count, l) => Array.from({ length: count }, (_, j) =>
      [F.lerp(220, 1060, l / (n - 1)), 375 + (j - (count - 1) / 2) * (count === 5 ? 72 : 88)]));
    const maxW = Math.max(0.001, ...m.weights.flat(2).map(Math.abs));
    return K.view(ctx,{view:V},()=>{ R.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'A neural network', 'Toy sigmoid network • light stages a forward pass', S)));
    m.weights.forEach((rows, l) => rows.forEach((row, j) => row.forEach((w, i) => { const _partC2568 = R.begin(ctx, 'weight-layer-' + (l+1) + '-unit-' + (i+1) + '-to-layer-' + (l+2) + '-unit-' + (j+1), 'edge', undefined); try {
      if (w === 0) return;
      const a = pos[l][i], b = pos[l + 1][j], p = H.reveal(S, .54 + l * .04, .64 + l * .04);
      const pts = [[a[0] + 29, a[1]], [b[0] - 29, b[1]]];
      R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:pts,p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(C.blueLt,0.42),width:1 + 6 * Math.abs(w) / maxW,dash:w < 0 ? [7, 9] : []})));
      // One representative signal advances each whole layer calculation.
      // All incoming weights still participate in forward(); it is not a
      // single-edge approximation to the sigmoid calculation.
      R.leaf(ctx, "spark", 'mark', () => {
        if(i===0 && j===0 && !Number.isFinite(o.signal))
          EX.motion.mover(ctx,S.clock,{start:1.5+l*span,end:arrival(l+1),path:pts});
      });
    } finally { R.end(_partC2568); } })));
    pos.forEach((nodes, l) => { const _partC3013 = R.begin(ctx, l===0?'input':l===n-1?'output':'hidden-'+l, 'group', undefined); try {
      R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:l === 0 ? 'Input' : l === n - 1 ? 'Output' : (n > 3 ? 'Hidden ' + l : 'Hidden'),x:nodes[0][0],y:184,p:R.progress(H.reveal(S, .10 + l * .32 / (n - 1), .20 + l * .32 / (n - 1))),shadow:true, align: 'center' })));
      nodes.forEach((q, j) => { const _partC3218 = R.begin(ctx, 'unit-'+(j+1), 'node', undefined); try {
        const p = H.reveal(S, .10 + l * .32 / (n - 1), .20 + l * .32 / (n - 1));
        const lit = activated(l);
        const a = F.clamp(Math.abs(values[l][j]));
        const hi = R.hot(null, o.highlight === l) || (Array.isArray(o.highlight) && R.hot(null, o.highlight[0] === l) && R.hot(null, o.highlight[1] === j));
        R.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, q[0], q[1], 61, hi ? C.coral : C.amber, p * lit * a * 0.3)));
        R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, q[0], q[1], 30, p, hi ? C.coral : F.mixHex(C.tealDk, C.amber, a * lit))));
        R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:(values[l][j]*lit).toFixed(2).replace(/^0/, ''),x:q[0],y:q[1] + 12,p:R.progress(H.reveal(S, .71 + l * .03, .80 + l * .03)),shadow:true, align: 'center', size: 36 })));
        EX.motion.arrival(ctx,F.seg(S.clock,arrival(l),(arrival(l))+.3),[q[0]-34,q[1]-34,68,68]);
      } finally { R.end(_partC3218); } });
    } finally { R.end(_partC3013); } });
    const a = pos[0][0], b = pos[1][0];
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress((H.at(S,.63,.73)).p),t:(H.at(S,.63,.73)).t,labels:(H.at(S,.63,.73)).labels, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, lx: 64, ly: 606, text: 'Thickness = |weight|' })));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress((H.at(S,.79,.89)).p),t:(H.at(S,.79,.89)).t,labels:(H.at(S,.79,.89)).labels, x: pos[n - 1][0][0], y: pos[n - 1][0][1], lx: 1216, ly: 606, side: 'left', text: 'Light = activation' })));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx, 'Dashed: negative weight • biases included in calculation', S)));
    return values;});
  }
  K.register('aiNetwork',{ make, forward, draw });
})();
