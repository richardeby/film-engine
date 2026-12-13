/* EXPLAIN.sensorimotor.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'strips' (default) or 'map'. highlight:motor|sensory|hand|face|leg.
   The map is an UNROLLED, DISTORTED somatotopic schematic, not an atlas or
   a body-size plot. Medial leg -> lateral face; omitted regions explicit. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  function draw(ctx,V,o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    if (o.mode === 'map') {
      const regions = [ ['Leg',140,100,'leg'], ['Trunk',270,90,'trunk'], ['Arm',390,100,'arm'],
        ['Hand',570,200,'hand'], ['Face / lips',890,290,'face'] ];
      P.leaf(ctx, "label-medial", 'label', () => (H.txt(ctx,'Medial',70,165,o))); P.leaf(ctx, "label-lateral", 'label', () => (H.txt(ctx,'Lateral',1200,165,o,{align:'right'})));
      P.leaf(ctx, "line", 'edge', () => (o.labels !== false && H.line(ctx,[[100,194],[1160,194]],C.blueLt,3,H.p(o))));
      regions.forEach(([label,x,w,id],i) => { return P.part(ctx, id, 'region', () => {
        const g = H.g(o,i,5), hot = K.hot(o.highlight,{id});
        H.box(ctx,x-w/2,270,w,160,F.mixHex(i%2 ? C.blue : C.teal,C.coral,hot),g);
        if (id === 'hand') { // enlarged palm and five digits: symbolic cortical allocation
          H.box(ctx,x-30,315,60,65,C.tealLt,g);
          for(let j=0;j<5;j++) H.line(ctx,[[x-34+j*17,330],[x-40+j*19,290-12*Math.sin(j/4*Math.PI)]],C.tealLt,12,g);
        } else if (id === 'face') {
          H.oval(ctx,x,345,66,60,C.blueLt,g,o.t);
          H.oval(ctx,x-22,335,5,5,C.ink,g); H.oval(ctx,x+22,335,5,5,C.ink,g);
          H.oval(ctx,x,367,28,9,C.coral,g);
        } else H.line(ctx,[[x,305],[x,391]],C.blueLt,14,g);
        K.scope(ctx,H.labelPart,()=> (H.cardName(ctx,[x,430],x,505,label,o,{side:'left',i,n:5})));
      }); });
      P.leaf(ctx, "label-homunculus-a-distorted-body-map", 'label', () => (H.txt(ctx,'Homunculus: a distorted body map',640,588,o,{align:'center',color:C.amber})));
      P.leaf(ctx, "label-hands-and-lips-enlarged-selected-regions-not-measured-areas", 'label', () => (H.note(ctx,'Hands and lips enlarged; selected regions, not measured areas.',o)));
    } else {
      const B = H.brain(ctx,o,{ox:340,oy:200,s:590});
      const motor = F.map([[0.535,0.025],[0.50,0.12],[0.46,0.22],[0.425,0.32]],B);
      const sensory = F.map([[0.61,0.025],[0.575,0.12],[0.54,0.22],[0.50,0.32]],B);
      P.leaf(ctx, 'motor', 'edge', () => (H.line(ctx,F.sample(motor),K.hot(o.highlight,{id:'motor'})?C.coral:C.tealLt,22,H.g(o,0,2))));
      P.leaf(ctx, 'sensory', 'edge', () => (H.line(ctx,F.sample(sensory),K.hot(o.highlight,{id:'sensory'})?C.coral:C.blueLt,22,H.g(o,1,2))));
      P.link(ctx, "label", 'label', "motor", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:motor[1][0],y:motor[1][1],lx:60,ly:160,text:'Motor cortex',p:H.g(o),t:o.t,labels:o.labels,sub:'Precentral gyrus'}))));
      P.link(ctx, "label", 'label', "sensory", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:sensory[1][0],y:sensory[1][1],lx:1220,ly:160,text:'Somatosensory',p:H.g(o),t:o.t,labels:o.labels,side:'left',sub:'Postcentral gyrus',color:C.blueLt}))));
      P.leaf(ctx, "label-central-sulcus", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:F.pt([0.50,0.22],B)[0],y:F.pt([0.50,0.22],B)[1],lx:60,ly:595,text:'Central sulcus',p:H.g(o),t:o.t,labels:o.labels}))));
      P.leaf(ctx, "label-primary-areas", 'label', () => (H.txt(ctx,'Primary areas',1210,595,o,{align:'right'})));
      P.leaf(ctx, "label-left-side-strips-continue-onto-the-medial-surface-simplified", 'label', () => (H.note(ctx,'Left side. Strips continue onto the medial surface; simplified.',o)));
    }
    });
  }
  K.register('sensorimotor',{draw});
})();
