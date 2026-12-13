/* EXPLAIN.testingPyramid.draw(ctx,V,{p,t,labels,highlight:'unit'|'integration'|'e2e',
     levels:[{id,label,detail}]}). Exactly three schematic tiers, custom wording.
   Tier area is NOT a measured count, ratio, cost, or universal prescription. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  const levels=[{id:'unit',label:'Unit',detail:'Small isolated behavior'},
    {id:'integration',label:'Integration',detail:'Collaborating parts'},
    {id:'e2e',label:'End-to-end',detail:'Complete user journey'}];
  K.register('testingPyramid',{...{},draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Testing pyramid','A test-portfolio heuristic')));
    const data=H.list(o.levels,levels,3),ys=[500,370,240],colors=[C.teal,C.blue,C.dusk];
    const shapes=[[[132,550],[648,550],[566,420],[214,420]],[[224,406],[556,406],[474,276],[306,276]],[[316,262],[464,262],[390,145]]];
    data.forEach((d,i)=>{ const _partC908 = P.begin(ctx, String(d.id), 'region', undefined); try {const p=K.progress(o.p,{i,n:3,spread:.48}),pts=shapes[i];
      H.pop(ctx,390,ys[i],p,()=>{P.leaf(ctx, "points", 'mark', () => (H.points(ctx,pts,P.hot(d.id, H.hot(o,d.id))?C.amber:colors[i],1)));
        const dots=8-i*3;for(let k=0;k<dots;k++)P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,390+(k-(dots-1)/2)*35,ys[i]+17,5,C.blueLt,1)));});
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:pts[1][0]-10,y:ys[i]-15,lx:750,ly:ys[i]-35,text:String(d.label??''),sub:String(d.detail??''),color:colors[i]===C.dusk?C.blueLt:colors[i],p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    } finally { P.end(_partC908); } });
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Often: many focused tests, fewer broad journey tests.','Simplified: areas are not counts; choose a mix for your risks.')));
  
    });
  }});
})();
