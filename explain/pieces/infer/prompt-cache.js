/* EXPLAIN.inferPromptCache.draw(ctx,V,{p,t,phase,alpha,labels,highlight})
   Prompt caching as a comparison: the same ten-block prompt, one clock,
   one setting (cache empty or holding the identical start). Saved numeric
   states fill as each scan passes; only the input-cost gap is coral.
   Ten blocks stand for thousands of tokens. Example units omit write fees.
   Source: infer fact ledger I001-I014. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,C=window.FLAT.C,F=window.FLAT;
  const X=64,PITCH=90,BW=78,MX=980,MW=236;
  // Integer samples are tenths of a teaching second, not server timings.
  const cost=(step,cached)=>cached?Math.min(9,step/3)*.1+F.clamp((step-27)/10):step/10;
  const count=(step,cached)=>cached?Math.min(9,step/3)+F.clamp((step-27)/10):step/10;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How prompt caching saves work');
    const t=o.clock;
    // Keep complete, shorter wording at wider fallback metrics, at 36 px.
    ctx.save();ctx.font=F.font(36,500);
    const finalStage=['2nd request: about a fifth of the input cost (example)',
      '2nd request: a fifth of the input cost (example)',
      '2nd request: 1/5 input cost (example)'].find(s=>ctx.measureText(s).width<=1152);
    const slotNote=['Each slot: saved keys and values, numbers not text',
      'Slots: keys/values, numbers not text'].find(s=>ctx.measureText(s).width<=1152);
    const priceNote=['Example; cache reads at 0.1x on most Anthropic and OpenAI models',
      'Example: most Anthropic/OpenAI cache reads at 0.1x',
      'Example: most models, reads cost 0.1x'].find(s=>ctx.measureText(s).width<=1152);
    const gapNote=ctx.measureText('cost example').width<=264?'cost example':'example';
    const reuseLegend=ctx.measureText('reused from the cache').width<=544?'reused from the cache':'reused from cache';
    const settingX=X+ctx.measureText('2nd request · ').width;
    ctx.restore();
    H.stage(ctx,o,t<2?'Both requests start the same way':t<4.7?'Request 2 reuses the saved start':
      t<5.7?'Only its new message is computed':t<12?'Request 1 computes every token':
      finalStage);
    [['instructions',0,3],['tools',3,3],['history',6,3],['message',9,1]].forEach(([name,start,n])=>{
      const left=X+start*PITCH,right=left+(n-1)*PITCH+BW;
      H.part(ctx,o,'group-'+name,'label',hot=>H.text(ctx,name==='message'?'new':name,
        (left+right)/2,200,{align:'center',color:hot||C.textDim}));
      H.part(ctx,o,'bracket-'+name,'mark',hot=>K.path(ctx,{
        points:[[left,222],[left,214],[right,214],[right,222]],stroke:hot||C.blue,width:2}));
    });
    M.comparison(ctx,t,{start:2,end:12,steps:100,ease:'linear',
      setting:{label:'cache',values:[false,true]},sample:cost,
      drawCopy(c,s){
        const id=s.index?'second':'first',y=s.index?452:278,done=count(s.year,s.settingValue);
        H.part(c,o,id,'copy',parent=>{
          H.part(c,o,'name','label',hot=>H.text(c,s.index?'2nd request ·':'1st request ·',X,y-18,{color:hot||parent||C.text}));
          H.part(c,o,'setting','label',hot=>H.text(c,s.settingValue?'cache holds this start':'cache empty',settingX,y-18,
            {color:hot||parent||(s.settingValue?C.teal:C.textDim)}));
          for(let i=0;i<10;i++){
            const x=X+i*PITCH,q=F.clamp(done-i),tone=s.settingValue&&i<9?C.teal:C.amber;
            H.part(c,o,'token-'+(i+1),'token',hot=>{
              K.box(c,{x,y,w:BW,h:52,radius:6,fill:i===9?H.mix(C.navy,C.amber,.15):C.navy,
                stroke:hot||parent||(i===9?C.amber:C.blue),width:i===9?3:2});
            });
            H.part(c,o,'saved-'+(i+1),'slot',hot=>{
              K.box(c,{x,y:y+96,w:BW,h:20,radius:4,fill:hot||parent||H.mix(C.navy,tone,q),stroke:hot||parent||C.blue,width:2});
            });
          }
          H.part(c,o,'cost-meter','meter',hot=>{
            K.box(c,{x:MX,y,w:MW,h:48,radius:4,fill:C.navy,stroke:hot||parent||C.blue,width:2});
            if(s.value>0)K.box(c,{x:MX+3,y:y+3,w:(MW-6)*s.value/10,h:42,radius:0,fill:hot||parent||C.amber});
          });
          H.part(c,o,'cost-value','label',hot=>H.text(c,K.format(s.value,{digits:1}),MX+MW/2,y+84,{align:'center',color:hot||parent||C.text}));
        });
        // The scan is transient; the saved slots, not the marker, are parts.
        M.mover(c,t,{point:[X+BW/2+PITCH*Math.min(9,Math.max(0,done-.5)),y+74],echoes:0,color:C.text,outline:C.textDim});
      },
      drawGap(c,s){
        const a=s.values[0].value,b=s.values[1].value;
        let comparison=K.format(a,{digits:1})+' vs '+K.format(b,{digits:1});
        c.save();c.font=F.font(36,500);
        if(c.measureText(comparison).width>264)comparison=comparison.replace(' vs ',' vs');
        c.restore();
        H.part(c,o,'cost-gap','gap',hot=>{
          K.path(c,{points:[[MX+3,318],[MX+MW-3,318]],stroke:hot||C.blue,width:3});
          if(a>b)K.path(c,{points:[[MX+3+(MW-6)*b/10,318],[MX+3+(MW-6)*a/10,318]],stroke:hot||C.coral,width:8});
        });
        H.part(c,o,'gap-label','label',hot=>H.text(c,comparison,1216,574,
          {align:'right',color:hot?C.text:C.coral}));
        H.part(c,o,'gap-caption','label',hot=>H.text(c,gapNote,1216,612,{align:'right',color:hot?C.text:C.coral}));
      }});
    H.part(ctx,o,'cost-label','label',hot=>H.text(ctx,'Input cost',1216,260,{align:'right',color:hot||C.textDim}));
    H.part(ctx,o,'legend-computed-swatch','mark',hot=>K.box(ctx,{x:64,y:581,w:28,h:22,radius:3,fill:hot||C.amber}));
    H.part(ctx,o,'legend-computed','label',hot=>H.text(ctx,'computed',108,606,{color:hot||C.textDim}));
    H.part(ctx,o,'legend-reused-swatch','mark',hot=>K.box(ctx,{x:352,y:581,w:28,h:22,radius:3,fill:hot||C.teal}));
    H.part(ctx,o,'legend-reused','label',hot=>H.text(ctx,reuseLegend,396,606,{color:hot||C.textDim}));
    H.note(ctx,o,slotNote,652);
    H.note(ctx,o,priceNote);
  });}
  K.register('inferPromptCache',{draw});
})();
