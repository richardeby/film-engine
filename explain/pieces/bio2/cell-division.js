/* EXPLAIN.cellDivision.draw(ctx,V,{p,t,labels,highlight,
     mode:'compare'|'crossover',division:0..1,exchange:0..1}).
   division builds a before/after comparison (default 1), not a spindle simulation.
   exchange swaps equal distal segments between two NON-sister chromatids in
   prophase I (default 1). highlight: mitosis|meiosis|exchange|homologs.
   products(exchange) returns four chromatids as two ancestry-segment ids each.
   Model organism has 2n=4; crossing-over detail isolates ONE homologous pair. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const products = (exchange = 1) => K.unit(exchange, 1) >= 1
    ? [['A', 'A'], ['A', 'B'], ['B', 'A'], ['B', 'B']]
    : [['A', 'A'], ['A', 'A'], ['B', 'B'], ['B', 'B']];
  function chromosome(ctx, x, y, len, color, replicated) { return window.EXPLAIN.parts.leaf(ctx, "chromosome", 'region', () => {
    if (replicated) {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 8, y - len / 2], [x, y], [x + 8, y + len / 2]], color, 7)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 8, y - len / 2], [x, y], [x - 8, y + len / 2]], color, 7)));
    } else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y - len / 2], [x, y + len / 2]], color, 8)));
    window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, x, y, 4, 4, C.text)));
  }); }
  function diagramCell(ctx, o, x, y, r, type, p, polarity = 0) { return window.EXPLAIN.parts.leaf(ctx, "cell", 'cell', () => {
    window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, x, y, p, () => {
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 0, r, r, F.rgba(C.tealDk, 0.35), C.teal)));
      const diploid = type === 'start' || type === 'mitosis';
      const replicated = type === 'start' || type === 'MI';
      if (diploid) {
        [-33, -11, 11, 33].forEach((xx, i) => window.EXPLAIN.parts.part(ctx, 'chromosome-' + (i + 1), 'region', () => (chromosome(ctx, xx, 0, i < 2 ? 64 : 40, i % 2 ? C.blueLt : C.tealLt, replicated))));
      } else {
        chromosome(ctx, -18, 0, 52, polarity ? C.blueLt : C.tealLt, replicated);
        chromosome(ctx, 18, 0, 32, polarity ? C.tealLt : C.blueLt, replicated);
      }
    })));
  }); }
  function compare(ctx, o) {window.EXPLAIN.parts.fragment(ctx,'mitosis','group',null,()=>{}); window.EXPLAIN.parts.fragment(ctx,'meiosis','group',null,()=>{});
    const d = K.unit(o.division, 1), first = F.seg(d, 0, 0.5), second = F.seg(d, 0.5, 1);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Mitosis and meiosis', 'One DNA replication precedes each pathway; model: 2n = 4')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', 'mitosis', () => (H.cardName(ctx, o, 'mitosis', 210, 281, 48, 183, 'Mitosis')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', 'meiosis', () => (H.cardName(ctx, o, 'meiosis', 210, 536, 48, 435, 'Meiosis')));
    window.EXPLAIN.parts.link(ctx, "start", 'cell', "mitosis", () => (diagramCell(ctx, o, 210, 281, 73, 'start', H.build(o))));
    window.EXPLAIN.parts.link(ctx, "start", 'cell', "meiosis", () => (diagramCell(ctx, o, 210, 536, 73, 'start', H.build(o, 1, 6))));
    const a = Object.assign({}, o, { p: o.p * first }), b = Object.assign({}, o, { p: o.p * second });
    window.EXPLAIN.parts.link(ctx, "division", 'edge', "mitosis", () => (H.arrow(ctx, a, [[302, 281], [500, 281], [735, 281]])));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "mitosis", () => (H.text(ctx, a, 'Sisters separate', 367, 239)));
    [835, 1090].forEach((x, i) => window.EXPLAIN.parts.link(ctx, 'daughter-' + (i + 1), 'cell', "mitosis", () => (diagramCell(ctx, o, x, 281, 73, 'mitosis', H.build(o, 2 + i, 6) * first))));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "mitosis", () => (H.content(ctx, a, '2 diploid cells: 2n = 4', 770, 384)));
    [476, 594].forEach((y, i) => { return window.EXPLAIN.parts.link(ctx, 'division-I-' + (i + 1), 'group', "meiosis", () => {
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, a, [[300, 536], [375, 536], [470, y]])));
      diagramCell(ctx, o, 545, y, 51, 'MI', H.build(o, 2 + i, 6) * first, i);
      // One arrow enters a bracketed pair; it never runs through a daughter.
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, b, [[605, y], [775, y]], { width: 3 })));
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, 982, y, b.p, () => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -183, -55, 366, 110, F.rgba(C.navy, 0.25), C.dusk, 20)));
      })));
      [867, 1102].forEach((x, j) => { return window.EXPLAIN.parts.part(ctx, 'daughter-' + (j + 1), 'cell', () => {
        diagramCell(ctx, o, x, y, 50, 'MII', H.build(o, 4 + j, 6) * second, i);
      }); });
    }); });
    window.EXPLAIN.parts.link(ctx, "label", 'label', "meiosis", () => (H.text(ctx, a, 'I: homologs', 350, 408)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "meiosis", () => (H.text(ctx, b, 'II: sisters', 601, 408)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "meiosis", () => (H.content(ctx, b, '4 haploid cells: n = 2', 759, 696)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "meiosis", () => (H.text(ctx, o, 'No replication', 48, 657)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "meiosis", () => (H.text(ctx, o, 'between I and II', 48, 702)));
    window.EXPLAIN.parts.link(ctx, "highlight", 'mark', 'mitosis', () => (H.focus(ctx, o, 'mitosis', 210, 281, 82))); window.EXPLAIN.parts.link(ctx, "highlight", 'mark', 'meiosis', () => (H.focus(ctx, o, 'meiosis', 210, 536, 82)));
  }
  function crossover(ctx, o) {
    const q = F.ease.inOut(K.unit(o.exchange, 1));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Crossing over in prophase I', 'Matching segments exchange between non-sister chromatids')));
    const xs = [250, 335, 705, 790], join = 391;
    window.EXPLAIN.parts.part(ctx, "homolog-A", 'group', () => (H.pop(ctx, 292, 390, H.build(o), () => window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -98, -158, 196, 316, F.rgba(C.tealDk, 0.25), C.teal, 26))))));
    window.EXPLAIN.parts.part(ctx, "homolog-B", 'group', () => (H.pop(ctx, 747, 390, H.build(o, 1, 4), () => window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -98, -158, 196, 316, F.rgba(C.blue, 0.12), C.blue, 26))))));
    xs.forEach((x, i) => { return window.EXPLAIN.parts.fragment(ctx, (i < 2 ? 'homolog-A' : 'homolog-B') + '/chromatid-' + (i % 2 + 1), 'region', i < 2 ? 'homolog-A' : 'homolog-B', () => {
      const col = i < 2 ? C.tealLt : C.blueLt;
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, x, 370, H.build(o, i, 4), () => {
        window.EXPLAIN.parts.link(ctx, "centromere-link", 'edge', "homolog-A", () => (H.line(ctx, [[0, -99], [0, 21]], col, 15)));
        window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, -20, 10, 10, C.text)));
      })));
    }); });
    window.EXPLAIN.parts.link(ctx, "centromere-link", 'edge', "homolog-B", () => (H.line(ctx, [[250, 350], [335, 350]], C.textDim, 3)));
    window.EXPLAIN.parts.link(ctx, "exchange-site", 'edge', "homolog-A", () => (H.line(ctx, [[705, 350], [790, 350]], C.textDim, 3)));
    // Ancestry colours do not cross-fade: physical equal-length segments move.
    const dest = [xs[0], F.lerp(xs[1], xs[2], q), F.lerp(xs[2], xs[1], q), xs[3]];
    dest.forEach((x, i) => { return window.EXPLAIN.parts.fragment(ctx, (i < 2 ? 'homolog-A' : 'homolog-B') + '/chromatid-' + (i % 2 + 1), 'region', i < 2 ? 'homolog-A' : 'homolog-B', () => {
      const lift = (i === 1 ? -1 : i === 2 ? 1 : 0) * Math.sin(q * Math.PI) * 64;
      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, x, join + 2 + lift, H.build(o, i, 4), () => window.EXPLAIN.parts.link(ctx, "exchange-site", 'edge', "homolog-B", () => (H.line(ctx, [[0, 0], [0, 115]], i < 2 ? C.tealLt : C.blueLt, 15))))));
    }); });
    window.EXPLAIN.parts.link(ctx, "exchange-site", 'edge', "homolog-A", () => (H.line(ctx, [[240, join], [345, join]], C.coral, 2)));
    window.EXPLAIN.parts.link(ctx, "exchange-site", 'edge', "homolog-B", () => (H.line(ctx, [[695, join], [800, join]], C.coral, 2)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, o, [[369, 421], [515, 369], [671, 421]], { dash: [8, 8], color: C.coral })));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, o, [[671, 478], [515, 530], [369, 478]], { dash: [8, 8], color: C.coral })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "homolog-A", () => (H.call(ctx, o, 'homologs', 290, 253, 48, 192, 'One homolog')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "homolog-B", () => (H.call(ctx, o, 'homologs', 750, 253, 883, 192, 'Its partner')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "homolog-B/chromatid-1", () => (H.call(ctx, o, 'exchange', 705, 475, 887, 389, 'Recombined', { sub: 'chromatid' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "homolog-A", () => (H.text(ctx, o, 'Two sister chromatids', 140, 579)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "homolog-B", () => (H.text(ctx, o, 'Two sister chromatids', 640, 579)));
    window.EXPLAIN.parts.leaf(ctx, "label-one-pair-enlarged-two-of-four-chromatids-exchange-in-this-exampl", 'label', () => (H.note(ctx, o, 'One pair enlarged; two of four chromatids exchange in this example.', 636)));
    window.EXPLAIN.parts.leaf(ctx, "label-separated-for-clarity-actual-exchange-occurs-in-paired-homologs", 'label', () => (H.note(ctx, o, 'Separated for clarity; actual exchange occurs in paired homologs.')));
  }
  K.register('cellDivision', { draw(ctx, V, o = {}) { H.draw(ctx, V, o, (a) => a.mode === 'crossover' ? crossover(ctx, a) : compare(ctx, a)); }, products });
})();
