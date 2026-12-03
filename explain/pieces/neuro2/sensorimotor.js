/* EXPLAIN.sensorimotor.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'strips' (default) or 'map'. highlight:motor|sensory|hand|face|leg.
   The map is an UNROLLED, DISTORTED somatotopic schematic, not an atlas or
   a body-size plot. Medial leg -> lateral face; omitted regions explicit. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.neuro2, C = F.C;
  function draw(ctx,V,o = {}) {
    if (!H.begin(ctx,V,o)) return;
    if (o.mode === 'map') {
      const regions = [ ['Leg',140,100,'leg'], ['Trunk',270,90,'trunk'], ['Arm',390,100,'arm'],
        ['Hand',570,200,'hand'], ['Face / lips',890,290,'face'] ];
      window.EXPLAIN.parts.leaf(ctx, "label-medial", 'label', () => (H.txt(ctx,'Medial',70,165,o))); window.EXPLAIN.parts.leaf(ctx, "label-lateral", 'label', () => (H.txt(ctx,'Lateral',1200,165,o,{align:'right'})));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (o.labels !== false && H.line(ctx,[[100,194],[1160,194]],C.blueLt,3,H.p(o))));
      regions.forEach(([label,x,w,id],i) => { return window.EXPLAIN.parts.part(ctx, id, 'region', () => {
        const g = H.g(o,i,5), hot = H.hot(o,id);
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x-w/2,270,w,160,F.mixHex(i%2 ? C.blue : C.teal,C.coral,hot),g)));
        if (id === 'hand') { // enlarged palm and five digits: symbolic cortical allocation
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x-30,315,60,65,C.tealLt,g)));
          for(let j=0;j<5;j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-34+j*17,330],[x-40+j*19,290-12*Math.sin(j/4*Math.PI)]],C.tealLt,12,g)));
        } else if (id === 'face') {
          window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,345,66,60,C.blueLt,g,H.t(o))));
          window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x-22,335,5,5,C.ink,g))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x+22,335,5,5,C.ink,g)));
          window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x,367,28,9,C.coral,g)));
        } else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,305],[x,391]],C.blueLt,14,g)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.cardName(ctx,[x,430],x,505,label,o,{side:'left',i,n:5})));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-homunculus-a-distorted-body-map", 'label', () => (H.txt(ctx,'Homunculus: a distorted body map',640,588,o,{align:'center',color:C.amber})));
      window.EXPLAIN.parts.leaf(ctx, "label-hands-and-lips-enlarged-selected-regions-not-measured-areas", 'label', () => (H.note(ctx,'Hands and lips enlarged; selected regions, not measured areas.',o)));
    } else {
      const B = H.brain(ctx,o,{ox:340,oy:200,s:590});
      const motor = F.map([[0.535,0.025],[0.50,0.12],[0.46,0.22],[0.425,0.32]],B);
      const sensory = F.map([[0.61,0.025],[0.575,0.12],[0.54,0.22],[0.50,0.32]],B);
      window.EXPLAIN.parts.leaf(ctx, 'motor', 'edge', () => (H.line(ctx,F.sample(motor),H.hot(o,'motor')?C.coral:C.tealLt,22,H.g(o,0,2))));
      window.EXPLAIN.parts.leaf(ctx, 'sensory', 'edge', () => (H.line(ctx,F.sample(sensory),H.hot(o,'sensory')?C.coral:C.blueLt,22,H.g(o,1,2))));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "motor", () => (H.call(ctx,motor[1],60,160,'Motor cortex',o,{sub:'Precentral gyrus',color:C.tealLt})));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "sensory", () => (H.call(ctx,sensory[1],1220,160,'Somatosensory',o,{side:'left',sub:'Postcentral gyrus',color:C.blueLt})));
      window.EXPLAIN.parts.leaf(ctx, "label-central-sulcus", 'label', () => (H.call(ctx,F.pt([0.50,0.22],B),60,595,'Central sulcus',o)));
      window.EXPLAIN.parts.leaf(ctx, "label-primary-areas", 'label', () => (H.txt(ctx,'Primary areas',1210,595,o,{align:'right'})));
      window.EXPLAIN.parts.leaf(ctx, "label-left-side-strips-continue-onto-the-medial-surface-simplified", 'label', () => (H.note(ctx,'Left side. Strips continue onto the medial surface; simplified.',o)));
    }
    H.end(ctx);
  }
  H.register('sensorimotor',{draw});
})();
