/* EXPLAIN.trainingSplits.draw(ctx,V,{p,t,labels,highlight,alpha,schedules}).
   Default: three example 7-day weeks (full body, upper/lower, push/pull/legs).
   Generic schedules: up to 3 {id,name:[lines],days:[seven short labels]}.
   '/' in a day label makes a line break; at most two lines. highlight is a row
   id. These are arrangements of work, not matched-volume outcome comparisons. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers;
  const schedules=[
    {id:'fullBody',name:['Full body'],days:['Full/body','Rest','Full/body','Rest','Full/body','Rest','Rest']},
    {id:'upperLower',name:['Upper / lower'],days:['Upper','Lower','Rest','Upper','Lower','Rest','Rest']},
    {id:'ppl',name:['Push / pull','/ legs'],days:['Push','Pull','Legs','Push','Pull','Legs','Rest']}
  ];
  function draw(ctx,V,o={}){
    const s=H.state(o),rows=Array.isArray(o.schedules)?o.schedules.slice(0,3):schedules;
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Ways to arrange training','Example weeks | each cell is one day',s)));
    const days=['M','T','W','T','F','S','S'],x0=365,step=121;
    days.forEach((d,i)=>window.EXPLAIN.parts.part(ctx, ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][i], 'label', () => (window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,d,x0+i*step+51,179,s.p,{align:'center',color:C.textDim}))))));
    rows.forEach((row,i)=>{ return window.EXPLAIN.parts.part(ctx, row.id, 'row', () => {
      if(!row||!Array.isArray(row.days))return;
      const y=215+i*135,hot=H.hot(o.highlight,row.id);
      (Array.isArray(row.name)?row.name:[String(row.name||'Schedule')]).slice(0,2).forEach((txt,k)=>window.EXPLAIN.parts.part(ctx, "item" + '-' + (k + 1), 'group', () => (H.label(ctx,txt,60,y+43+k*42,H.part(s.p,i,3),{color:hot?C.coral:C.text}))));
      for(let j=0;j<7;j++){const _scopeA1584 = window.EXPLAIN.parts.begin(ctx, ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][j], 'cell', undefined); try {

        const text=String(row.days[j]||'Rest'),rest=text==='Rest';
        window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.item(ctx,s.p,i*7+j,21,x0+j*step+51,y+50,()=>{
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x0+j*step,y,105,102,rest?C.indigo:hot?C.teal:C.tealDk,18)));
          {const lines=text.split('/').slice(0,2);lines.forEach((line,k)=>window.EXPLAIN.parts.part(ctx, 'row-' + "lines" + '-' + k, 'row', () => (H.label(ctx,line,x0+j*step+52,y+(lines.length===1?63:39)+k*46,s.p,{size:36,align:'center',color:rest?C.textDim:C.text}))));}
          if(hot&&!rest)window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,x0+j*step+52,y+90,s.t,0.35)));
        })));
      
} finally { window.EXPLAIN.parts.end(_scopeA1584); }
}
    }); });
    window.EXPLAIN.parts.leaf(ctx, "label-a-split-organises-work-weekly-volume-and-recovery-matter", 'label', () => (H.note(ctx,'A split organises work; weekly volume and recovery matter.',s)));ctx.restore();
  }
  H.register('trainingSplits',{draw,schedules});
})();
