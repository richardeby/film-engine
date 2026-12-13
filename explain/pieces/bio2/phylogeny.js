/* EXPLAIN.phylogeny.draw(ctx,V,{p,t,labels,highlight,mode:'primates'|'dinosaurs'}).
   Two pruned cladograms; branch lengths are NOT a time or amount-of-change axis.
   highlight: ancestor|human|chimp|dinosaurs|birds. topology(mode) returns a copy
   for reuse/inspection. Human/chimp split annotation is a broad ~6-7 Ma estimate. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const TREES = {
    primates: { root: 'ape', edges: [['ape', 'gorilla'], ['ape', 'hc'], ['hc', 'human'], ['hc', 'chimp']],
      nodes: { ape: [180, 425], gorilla: [750, 255], hc: [435, 495], human: [750, 430], chimp: [750, 565] },
      tips: { gorilla: 'Gorillas', human: 'Humans', chimp: 'Chimpanzees' } },
    dinosaurs: { root: 'archosaur', edges: [['archosaur', 'croc'], ['archosaur', 'dinosaur'], ['dinosaur', 'triceratops'], ['dinosaur', 'theropod'], ['theropod', 'trex'], ['theropod', 'bird']],
      nodes: { archosaur: [120, 390], croc: [810, 220], dinosaur: [310, 450], triceratops: [810, 335], theropod: [525, 510], trex: [810, 455], bird: [810, 575] },
      tips: { croc: 'Crocodilians', triceratops: 'Triceratops', trex: 'T. rex', bird: 'Birds' } },
  };
  const topology = (mode) => JSON.parse(JSON.stringify(TREES[mode] || TREES.primates));
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const dino = o.mode === 'dinosaurs', tr = TREES[dino ? 'dinosaurs' : 'primates'];
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Reading a phylogenetic tree', dino ? 'Birds are living theropod dinosaurs' : 'Read relatedness from shared branching points')));
      if (dino) window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, 615, 458, H.build(o), () => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -330, -162, 670, 181 + 162, F.rgba(C.tealDk, 0.24), C.teal, 24)));
      })));
      tr.edges.forEach(([a, b], i) => { return window.EXPLAIN.parts.part(ctx, a + '-to-' + b, 'edge', () => {
        const u = tr.nodes[a], v = tr.nodes[b], p = H.build(o, i, tr.edges.length);
        const color = dino && a !== 'archosaur' ? C.tealLt : C.blueLt;
        const pts = [[u[0], u[1]], [u[0], v[1]], [v[0], v[1]]];
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p)), color, 7)));
      }); });
      Object.entries(tr.nodes).forEach(([id, xy], i) => { return window.EXPLAIN.parts.part(ctx, id, 'group', () => {
        const p = H.build(o, i, Object.keys(tr.nodes).length);
        window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, xy[0], xy[1], p, () => window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 0, 8, 8, C.tealLt, C.navy))))));
        H.focus(ctx, o, id === 'hc' ? 'ancestor' : id === 'bird' ? 'birds' : id, xy[0], xy[1], 19);
        if (tr.tips[id]) window.EXPLAIN.parts.leaf(ctx, "label-tips-id", 'label', () => (H.content(ctx, Object.assign({}, o, { p }), tr.tips[id], xy[0] + 32, xy[1] + 12, { size: 40 })));
      }); });
      if (dino) {
        window.EXPLAIN.parts.leaf(ctx, "label-dinosaur-ancestor", 'label', () => (H.call(ctx, o, 'dinosaurs', 310, 450, 48, 185, 'Dinosaur ancestor')));
        window.EXPLAIN.parts.leaf(ctx, "label-dinosaurs", 'label', () => (H.text(ctx, o, 'Dinosaurs', 580, 391, { color: C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label-theropod-ancestor", 'label', () => (H.call(ctx, o, 'birds', 525, 510, 55, 603, 'Theropod ancestor')));
        window.EXPLAIN.parts.leaf(ctx, "label-pruned-tree-extinct-tips-end-at-death-branch-lengths-are-schemat", 'label', () => (H.note(ctx, o, 'Pruned tree; extinct tips end at death. Branch lengths are schematic.')));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "label-shared-ancestor", 'label', () => (H.call(ctx, o, 'ancestor', 435, 495, 60, 170, 'Shared ancestor', { sub: 'about 6-7 million years ago' })));
        window.EXPLAIN.parts.leaf(ctx, "label-nodes-common-ancestors", 'label', () => (H.text(ctx, o, 'Nodes = common ancestors', 55, 625)));
        window.EXPLAIN.parts.leaf(ctx, "label-humans-did-not-descend-from-living-chimps-branch-lengths-schemat", 'label', () => (H.note(ctx, o, 'Humans did not descend from living chimps. Branch lengths: schematic.')));
      }
    });
  }
  K.register('phylogeny', { draw, topology });
})();
