/* EXPLAIN.testingPyramid.draw(ctx,V,{p,t,labels,highlight:'unit'|'integration'|'e2e',
     levels:[{id,label,detail}]}). Exactly three schematic tiers, custom wording.
   Tier area is NOT a measured count, ratio, cost, or universal prescription. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  const levels=[{id:'unit',label:'Unit',detail:'Small isolated behavior'},
    {id:'integration',label:'Integration',detail:'Collaborating parts'},
    {id:'e2e',label:'End-to-end',detail:'Complete user journey'}];
  H.register('testingPyramid',(ctx,o)=>{
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Testing pyramid','A test-portfolio heuristic')));
    const data=H.list(o.levels,levels,3),ys=[500,370,240],colors=[C.teal,C.blue,C.dusk];
    const shapes=[[[132,550],[648,550],[566,420],[214,420]],[[224,406],[556,406],[474,276],[306,276]],[[316,262],[464,262],[390,145]]];
    data.forEach((d,i)=>{ const _partC908 = window.EXPLAIN.parts.begin(ctx, String(d.id), 'region', undefined); try {const p=window.EXPLAIN.parts.progress(H.part(o,i,3)),pts=shapes[i];
      H.pop(ctx,390,ys[i],p,()=>{window.EXPLAIN.parts.leaf(ctx, "points", 'mark', () => (H.points(ctx,pts,window.EXPLAIN.parts.hot(d.id, H.hot(o,d.id))?C.amber:colors[i],1)));
        const dots=8-i*3;for(let k=0;k<dots;k++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,390+(k-(dots-1)/2)*35,ys[i]+17,5,C.blueLt,1)));});
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,pts[1][0]-10,ys[i]-15,750,ys[i]-35,H.str(d.label),H.str(d.detail),colors[i]===C.dusk?C.blueLt:colors[i])));
    } finally { window.EXPLAIN.parts.end(_partC908); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Often: many focused tests, fewer broad journey tests.','Simplified: areas are not counts; choose a mix for your risks.')));
  });
})();
