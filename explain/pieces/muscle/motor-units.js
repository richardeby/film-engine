/* EXPLAIN.motorUnits.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     drive:0..1,highlight:'small'|'medium'|'large'})
   Schematic common excitatory drive; thresholds .12/.46/.78 are arbitrary
   animation controls, NOT measured percentages of effort or force.
   One neuron and all its connected fibres form a unit. Units remain active
   as more are added; example fibre counts 3/5/7 are NOT anatomical counts.
   state(drive) -> three booleans; rate coding and task exceptions not modelled. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  const thresholds = [0.12, 0.46, 0.78], ids = ['small', 'medium', 'large'];
  const state = drive => thresholds.map(v => H.unit(drive) >= v);
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o), active = state(o.drive);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Motor units and recruitment', 'Rising drive usually recruits smaller motor neurons first', o)));
    window.EXPLAIN.parts.leaf(ctx, "drive", 'card', () => (H.part(ctx, p, 0, 4, 150, 168, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 48, 146, 400, 22, C.indigo, 11)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 48, 146, Math.max(1, 400 * H.unit(o.drive)), 22, C.amber, 11)));
      window.EXPLAIN.parts.leaf(ctx, "label-increasing-neural-drive", 'label', () => (H.text(ctx, 'Increasing neural drive', 495, 173, 1)));
    })));
    const rows = [260, 390, 520];
    rows.forEach((y, i) => window.EXPLAIN.parts.part(ctx, ids[i], 'row', () => (H.part(ctx, p, i + 1, 4, 630, y, () => {
      const on = active[i], hi = H.selected(o, ids[i]), r = 20 + i * 9, col = on ? C.teal : C.tealDk;
      // Axon branches reach every fibre in this illustrative motor unit.
      const n = 3 + i * 2, ax = [[247 + r, y], [510, y], [665, y]];
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, ax, col, 7)));
      for (let k = 0; k < n; k++) {
        const fy = y + (k - (n - 1) / 2) * 13;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[530, y], [670, fy], [760, fy]], col, 3)));
        H.fibre(ctx, 760, fy, 220, 10, { color: hi ? C.coral : col, nuclei: false });
        if (on) {
          const path = F.poly([[530, y], [670, fy], [780, fy]]);
          window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, path, F.mod(t * 0.65 + 0.21, 1.3), 0.2, C.amber, 2, 0.8)));
        }
      }
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 247, y, r, r, hi ? C.coral : col)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 242, y - 3, r * 0.35, r * 0.35, C.blueLt, 0.8)));
      for (let k = 0; k < 5; k++) {
        const a = Math.PI * (0.6 + k * 0.2);
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[247 + Math.cos(a) * r, y + Math.sin(a) * r], [247 + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20)]], col, 4)));
      }
      if (on) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 247, y, r * 2.2, C.amber, 0.16 + 0.04 * Math.sin(t * 3))));
      {
        window.EXPLAIN.parts.leaf(ctx, "label-small-medium-large-i", 'label', () => (H.text(ctx, ['Small', 'Medium', 'Large'][i], 48, y + 12, 1)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, on ? 'Active' : 'Waiting', 1040, y + 12, 1, { color: on ? C.amber : C.textDim })));
      }
    }))));
    window.EXPLAIN.parts.leaf(ctx, "label-motor-neuron", 'label', () => (H.call(ctx, o, 247, 235, 320, 220, 'Motor neuron', null, C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "label-its-muscle-fibres", 'label', () => (H.call(ctx, o, 902, 237, 865, 220, 'Its muscle fibres', null, C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['One motor unit = one motor neuron + all the fibres it supplies.', 'Simplified size principle; counts, spacing and drive are schematic.'], o)));
    H.end(ctx);
  }
  EX.motorUnits = { draw, state };
  window.EXPLAIN.parts.attach(EX.motorUnits,'motorUnits',2); EX.pieces.motorUnits = EX.motorUnits;
})();
