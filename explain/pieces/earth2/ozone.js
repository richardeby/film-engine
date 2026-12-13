/* EXPLAIN.ozone.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'chemistry'|'recovery',release:0..1}). Highlights: chlorine, protocol,
   global, arctic, antarctic. release selects CFC-11 photolysis: intact before
   0.5, CCl2F radical + detached Cl radical after; atoms are conserved.
   Chemistry is one upper-stratospheric catalytic cycle, not the complete
   Antarctic ozone-hole mechanism. Recovery years are CONDITIONAL projections
   from WMO/UNEP's 2022 assessment, never presented as observations. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  const recovery = [
    { id: 'global', label: 'Near-global', year: 2040 },
    { id: 'arctic', label: 'Arctic', year: 2045 },
    { id: 'antarctic', label: 'Antarctic', year: 2066 },
  ];
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const policy = o.mode === 'recovery';
    K.scope(ctx,O.heading,() => (H.heading(ctx, policy ? 'Ozone protection • policy and recovery' : 'Ozone and CFCs • chlorine can be reused', q)));
    if (policy) {
      K.scope(ctx,{...O.region,id:"protocol"},() => (H.part(ctx, pr(q.p || bd(q.p)), 0, 4, 233, 360, () => {
        K.scope(ctx,{...O.ref,id:'protocol'},() => (K.box(ctx,{x:65,y:232,w:330,h:324,fill:F.rgba(H.color(o,'protocol',C.tealDk),0.9),isolate:false})));
        {
          K.scope(ctx,{...O.ref,id:"year"},() => (H.text(ctx, '1987', 230, 309, pr(q.p || bd(q.p)), { size: 60, align: 'center', color: C.tealLt })));
          K.scope(ctx,{...O.ref,id:"name"},() => (H.text(ctx, 'Montreal', 230, 379, pr(q.p || bd(q.p)), { align: 'center' })));
          K.scope(ctx,{...O.ref,id:"name"},() => (H.text(ctx, 'Protocol', 230, 425, pr(q.p || bd(q.p)), { align: 'center' })));
          K.scope(ctx,{...O.ref,id:"purpose"},() => ((H.text(ctx, 'Controls ODS', 230, 506, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim }))));
        }
      })));
      if (q.labels) {
        K.scope(ctx,{...O.ref,id:"projection-title"},() => (H.text(ctx, 'Projected return to 1980 ozone levels', 828, 146, pr(q.p || bd(q.p)), { align: 'center' })));
        K.scope(ctx,{...O.ref,id:"assessment"},() => (H.text(ctx, 'WMO / UNEP 2022 assessment', 828, 195, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
      }
      recovery.forEach((r, i) => K.scope(ctx,{...O.region,id:r.id},() => (H.part(ctx, pr(q.p || bd(q.p)), i + 1, 4, 580 + i * 260, 380, () => {
        const x = 460 + i * 260, color = H.color(o,r.id,C.blue);
        K.box(ctx,{x,y:269,w:235,h:287,fill:F.rgba(color,0.55),isolate:false,part:O.box});
        K.marker(ctx,{x:x + 117,y:313,rx:11,fill:F.rgba(C.tealLt,0.82 + 0.18 * Math.sin(q.t * 1.5 + i)),isolate:false,part:O.dot});
        {
          K.scope(ctx,{...O.ref,id:"region"},() => (H.text(ctx, r.label, x + 117, 379, pr(q.p || bd(q.p)), { align: 'center' })));
          K.scope(ctx,{...O.ref,id:"year"},() => (H.text(ctx, '~' + r.year, x + 117, 462, pr(q.p || bd(q.p)), { align: 'center', size: 48 })));
        }
      }))));
      K.scope(ctx,O.note,() => (H.note(ctx, ['ODS = ozone-depleting substances • CFC controls support recovery.',
        'Projections assume current policies continue; these are not deadlines.'], q)));
    } else {
      const release = K.number(o.release,O.number0), broken = release >= 0.5;
      K.scope(ctx,{id:'photolysis',kind:'card',naming:'legacy'},()=>K.box(ctx,{x:65,y:146,w:355,h:451,fill:F.rgba(C.ink,0.3),isolate:false,part:O.box}));
      K.scope(ctx,{id:'catalytic-cycle',kind:'card',naming:'legacy'},()=>K.box(ctx,{x:464,y:146,w:747,h:451,fill:F.rgba(C.ink,0.3),isolate:false,part:O.box}));
      K.scope(ctx,{id:'photolysis',kind:'card',naming:'legacy'},()=>EXPLAIN.earth2Molecule.draw(ctx, null, { kind: broken ? 'CCl2F' : 'CFC11', x: 232, y: 330,
        p: pr(q.p || bd(q.p)), t: q.t, labels: q.labels, highlight: o.highlight }));
      if (broken) K.scope(ctx,{id:'photolysis',kind:'card',naming:'legacy'},()=>EXPLAIN.earth2Molecule.draw(ctx, null, { kind: 'Cl', x: 147 - 40 * F.seg(release, 0.5, 1), y: 330,
        p: pr(q.p || bd(q.p)), t: q.t, labels: q.labels, highlight: 'Cl' }));
      K.scope(ctx,{...O.route,id:"photolysis/UV"},() => (H.flow(ctx, [[94, 176], [125, 217], [148, 280]], pr(q.p || bd(q.p)), q.t, C.amber, 3, true)));
      {
        K.scope(ctx,{...O.ref,id:"photolysis/UV-label"},() => (H.text(ctx, 'Solar UV', 198, 205, pr(q.p || bd(q.p)), { color: C.amber })));
        K.scope(ctx,{...O.ref,id:"photolysis/reactant-label"},() => (H.text(ctx, 'CFC-11 + UV', 240, 495, pr(q.p || bd(q.p)), { align: 'center' })));
        K.scope(ctx,{...O.ref,id:"photolysis/product-label"},() => (H.text(ctx, '→ CCl₂F• + Cl•', 240, 549, pr(q.p || bd(q.p)), { align: 'center' })));
        K.scope(ctx,{...O.ref,id:"catalytic-cycle/step-1/title"},() => (H.text(ctx, '1   Ozone destroyed', 510, 219, pr(q.p || bd(q.p)), { color: C.coral })));
        K.scope(ctx,{...O.ref,id:"catalytic-cycle/step-1/equation"},() => (H.text(ctx, 'Cl• + O₃ → ClO• + O₂', 540, 280, pr(q.p || bd(q.p)), { size: 40 })));
        K.scope(ctx,{...O.ref,id:"catalytic-cycle/step-2/title"},() => (H.text(ctx, '2   Chlorine regenerated', 510, 381, pr(q.p || bd(q.p)), { color: C.tealLt })));
        K.scope(ctx,{...O.ref,id:"catalytic-cycle/step-2/equation"},() => (H.text(ctx, 'ClO• + O → Cl• + O₂', 540, 442, pr(q.p || bd(q.p)), { size: 40 })));
        K.scope(ctx,{...O.ref,id:"catalytic-cycle/net"},() => (H.text(ctx, 'Net: O₃ + O → 2 O₂', 540, 553, pr(q.p || bd(q.p)))));
      }
      K.scope(ctx,{...O.route,id:"catalytic-cycle/chlorine"},() => (H.flow(ctx, [[1103, 439], [1173, 344], [1110, 279]], pr(q.p || bd(q.p)), q.t, H.color(o,'chlorine',C.tealLt), 3)));
      K.scope(ctx,O.note,() => (H.note(ctx, ['Stratospheric ozone absorbs UV • chlorine speeds ozone loss.',
        'One catalytic cycle • polar ozone loss involves additional chemistry.'], q)));
    }
    });
  }
  K.register('ozone',{ draw, recovery });
})();
