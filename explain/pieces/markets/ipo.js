/* [markets] EXPLAIN.marketsIPO.draw(ctx,V,{p,t,alpha,labels,highlight,
   stage:0..4=2}). model(o) returns five FIXED typical underwritten-IPO stages.
   Parts: underwriters, roadshow, pricing, listing, lock-up (each owns labels),
   sequence-1..4, title, notes. stage selects attention; not elapsed time.
   General teaching sequence, not jurisdictional legal or calendar guidance.
   Offer $20 and opening trade $23 are unrelated-to-real-issuer examples. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,C=window.FLAT.C;
  function model(o={}){
    const stage=H.value(o.stage,2);if(!Number.isInteger(stage)||!H.valid(stage,0,4))return H.bad('Use a stage number from 0 to 4.');
    return {ok:true,stage,steps:[
      {id:'underwriters',title:'1  Underwriters',lines:['Banks prepare','and sell issue.']},
      {id:'roadshow',title:'2  Roadshow',lines:['Pitch company','to investors.']},
      {id:'pricing',title:'3  Pricing',lines:['Offer at $20.','Assign shares.']},
      {id:'listing',title:'4  Listing day',lines:['Trading begins.','Opens at $23.']},
      {id:'lock-up',title:'5  Lock-up',lines:['Resale limits;','terms vary.']}
    ]};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'From private shares to a public listing','Typical underwritten IPO; a simplified sequence');
    const positions=[[60,168],[465,168],[870,168],[870,402],[465,402]];
    const paths=[[[417,268],[452,268]],[[822,268],[857,268]],[[1045,373],[1045,391]],[[857,500],[829,500]]];
    paths.forEach(([a,b],i)=>H.arrow(ctx,S,'sequence-'+(i+1),a,b,C.blueLt));
    m.steps.forEach((v,i)=>H.part(ctx,{...S,hot:i===m.stage?1:0},v.id,'card',T=>{
      const [x,y]=positions[i];H.panel(ctx,T,x,y,350,184,i%2?C.blue:C.teal);
      H.text(ctx,T,'name',v.title,x+20,y+51,{size:36});
      v.lines.forEach((s,k)=>{
        if(T.labels === false && v.id === 'lock-up' && k === 1)return;
        H.text(ctx,T,'line-'+k,T.labels === false && v.id === 'lock-up' ? s.replace(/;$/, '') : s,x+20,y+105+k*46,{color:C.textDim});
      });
      if(i===m.stage)H.dot(ctx,T,x+320,y+19,6,C.amber,true);
    }));
    H.part(ctx,S,'proceeds','card',T=>{
      H.annotation(ctx,T,'label','New shares:',60,449,{color:C.amber});
      H.annotation(ctx,T,'recipient','issuer gets cash.',60,496);
      H.annotation(ctx,T,'costs','Fees reduce proceeds.',60,543,{color:C.textDim});
    });
    H.footer(ctx,S,['Lock-ups may span listing; agreements are made beforehand.','Selling holders receive proceeds from their own shares.']);
  });}
  H.register('marketsIPO',{draw,model});
})();
