/* EXPLAIN.omega3.draw(ctx,V,o): three-node pathway with a direct source route.
   Common p,t,alpha,labels,highlight,title,subtitle,note; highlight ids:
   'ala','epa','dha','conversion','algae'. nodes: three short token strings;
   sourceLabel,sourceDetail,conversionLabel,directLabel,directDetail override text.
   showConversion/showDirect (default true) permit separate teaching states.
   Dashed conversion arrows are QUALITATIVE; sparks are relationship highlights,
   not molecules, efficiencies, reaction speeds or physiological flow counts. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.veganKit, C = window.FLAT.C;
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Omega-3: two routes', 'ALA is essential; conversion to EPA and DHA is limited.')));
      const nodes = Array.isArray(o.nodes) && o.nodes.length === 3 ? o.nodes : ['ALA', 'EPA', 'DHA'];
      const ids = ['ala', 'epa', 'dha'];
      nodes.forEach((s, i) => window.EXPLAIN.parts.part(ctx, ids[i], 'edge', () => (H.token(ctx, s, 240 + i * 400, 320, 67, H.step(o, i + 1, 8), { labels: H.visible(o), light: H.highlight(o, ids[i]) }))));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "ala", () => (H.callout(ctx, o, { x: 280, y: 268, lx: 350, ly: 175, text: o.sourceLabel || 'Flax, chia, walnuts', sub: o.sourceDetail || 'ALA sources', p: H.step(o, 2, 8) })));
      if (o.showConversion !== false) {const _scopeA1320 = window.EXPLAIN.parts.begin(ctx, "conversion", 'group', undefined); try {

        const col = H.highlight(o, 'conversion') ? C.coral : C.amber;
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[320, 320], [425, 320], [555, 320]], H.step(o, 3, 8), o.t, { dash: true, color: col })));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[720, 320], [825, 320], [955, 320]], H.step(o, 4, 8), H.num(o.t) + 0.6, { dash: true, color: col })));
        if (H.visible(o)) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, o.conversionLabel || 'Limited conversion', 820, 215, H.step(o, 4, 8), { align: 'center', color: C.textDim })));
      
} finally { window.EXPLAIN.parts.end(_scopeA1320); }
}
      if (o.showDirect !== false) {const _scopeA1816 = window.EXPLAIN.parts.begin(ctx, "algae-source", 'group', undefined); try {

        window.EXPLAIN.parts.leaf(ctx, 'algae', 'mark', () => (H.icon(ctx, 'algae', 240, 526, 130, H.step(o, 4, 8), o.t, H.highlight(o, 'algae'))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: 285, y: 523, lx: 355, ly: 500, text: o.directLabel || 'Algae oil', sub: o.directDetail || 'DHA; some EPA', p: H.step(o, 5, 8) })));
        const col = H.highlight(o, 'algae') ? C.coral : C.tealLt;
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[645, 528], [666, 468], [646, 402]], H.step(o, 5, 8), o.t, { color: col })));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[680, 552], [1000, 532], [1040, 402]], H.step(o, 6, 8), H.num(o.t) + 1.4, { color: col })));
      
} finally { window.EXPLAIN.parts.end(_scopeA1816); }
}
      window.EXPLAIN.parts.leaf(ctx, "label-direct-source-check-the-epa-dha-on-the-product-label", 'label', () => (H.note(ctx, o, 'Direct source: check the EPA / DHA on the product label.')));
    });
  }
  EX.omega3 = { draw }; window.EXPLAIN.parts.attach(EX.omega3,'omega3',2); EX.pieces.omega3 = EX.omega3;
})();
