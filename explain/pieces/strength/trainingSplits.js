/* EXPLAIN.trainingSplits.draw(ctx,V,{p,t,labels,highlight,alpha,schedules}).
   Default: three example 7-day weeks (full body, upper/lower, push/pull/legs).
   Generic schedules: up to 3 {id,name:[lines],days:[seven short labels]}.
   '/' in a day label makes a line break; at most two lines. highlight is a row
   id. These are arrangements of work, not matched-volume outcome comparisons. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  const schedules=[
    {id:'fullBody',name:['Full body'],days:['Full/body','Rest','Full/body','Rest','Full/body','Rest','Rest']},
    {id:'upperLower',name:['Upper / lower'],days:['Upper','Lower','Rest','Upper','Lower','Rest','Rest']},
    {id:'ppl',name:['Push / pull','/ legs'],days:['Push','Pull','Legs','Push','Pull','Legs','Rest']}
  ];
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}),rows=Array.isArray(o.schedules)?o.schedules.slice(0,3):schedules;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Ways to arrange training',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Example weeks | each cell is one day',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    const days=['M','T','W','T','F','S','S'],x0=365,step=121;
    days.forEach((d,i)=>P.part(ctx, ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][i], 'label', () => (K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:d,x:x0+i*step+51,y:179,p:P.progress(s.p),align:'center',color:C.textDim}))))));
    rows.forEach((row,i)=>{ return P.part(ctx, row.id, 'row', () => {
      if(!row||!Array.isArray(row.days))return;
      const y=215+i*135,hot=K.hot(o.highlight,{id:row.id});
      (Array.isArray(row.name)?row.name:[String(row.name||'Schedule')]).slice(0,2).forEach((txt,k)=>P.part(ctx, "item" + '-' + (k + 1), 'group', () => (K.text(ctx,{...H.ink,text:txt,x:60,y:y+43+k*42,p:K.progress(s.p,{i,n:3,spread:.42}),color:hot?C.coral:C.text}))));
      for(let j=0;j<7;j++){K.scope(ctx,{id:['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][j],kind:'cell'},()=>{

        const text=String(row.days[j]||'Rest'),rest=text==='Rest';
        H.item(ctx,s.p,i*7+j,21,x0+j*step+51,y+50,()=>{
          H.box(ctx,x0+j*step,y,105,102,rest?C.indigo:hot?C.teal:C.tealDk,18);
          {const lines=text.split('/').slice(0,2);lines.forEach((line,k)=>P.part(ctx, 'row-lines-' + k, 'row', () => (K.text(ctx,{...H.ink,text:line,x:x0+j*step+52,y:y+(lines.length===1?63:39)+k*46,p:P.progress(s.p),align:'center',color:rest?C.textDim:C.text}))));}
          if(hot&&!rest)H.pulse(ctx,x0+j*step+52,y+90,s.t,0.35);
        });
      
});
}
    }); });
    P.leaf(ctx, "label-a-split-organises-work-weekly-volume-and-recovery-matter", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'A split organises work; weekly volume and recovery matter.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));});
  }
  K.register('trainingSplits',{draw,schedules});
})();
