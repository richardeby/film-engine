/* EXPLAIN.dreamsLabEvidence.draw(ctx,V,{mode='signals'|'communication',
   p,t,alpha,labels,highlight,animate,u}) — symbolic lab diagrams, NOT recordings.
   signals: pre-agreed L-R-L-R eye code, with schematic EOG (no scale/polarity).
   communication: illustrative 8-6 question / two-signal answer, NOT a copied
   Konkoly trial. u=0..1 fixes the message marker; otherwise t loops in 8 s.
   Parts depend on mode: sleeper, eye-code/{left-1,right-1,left-2,right-2},
   eog/{trace,label}; or researcher/{label,question}, dreamer/{sleeper,label},
   question-path, answer-path/{signal-1,signal-2,label}. Shared notes are roots. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    const u=K.unit(o.u,F.mod(H.time(o),8)/8);
    if(o.mode==='communication'){
      H.part(ctx,'researcher','group',o,q=>{
        H.box(ctx,65,180,355,300,H.color(o,'researcher',C.indigo),q,30);
        H.text(ctx,'label','Researcher',242,240,o,{align:'center'});
        H.text(ctx,'question','8 − 6?',242,355,o,{align:'center',size:72,color:C.amberCore});
        H.annotation(ctx,'modality','Spoken question',242,431,o,{align:'center'});
      });
      H.part(ctx,'dreamer','group',o,q=>{
        H.box(ctx,845,180,370,300,H.color(o,'dreamer',C.indigo),q,30);
        H.text(ctx,'label','Lucid dreamer',1030,240,o,{align:'center'});
        H.sleeper(ctx,'sleeper',885,285,290,o);
      });
      H.part(ctx,'question-path','edge',o,q=>{
        H.arrow(ctx,[[453,285],[810,285]],H.color(o,'question-path',C.amber),q);
        H.text(ctx,'label','Question in',630,247,o,{align:'center'});
        if(u<.5)H.oval(ctx,453+357*u*2,285,9,9,C.amberCore,q);
      });
      H.part(ctx,'answer-path','edge',o,q=>{
        H.arrow(ctx,[[810,417],[453,417]],H.color(o,'answer-path',C.tealLt),q);
        H.lines(ctx,'label',['Eye / facial','signals out'],630,357,o,{align:'center',leading:43});
        if(u>=.5)H.oval(ctx,810-357*(u-.5)*2,417,9,9,C.amberCore,q);
        [0,1].forEach(i=>H.part(ctx,'signal-'+(i+1),'mark',o,z=>H.oval(ctx,610+i*60,518,14,14,C.tealLt,z)));
        H.annotation(ctx,'example','2 signals: example reply',640,571,o,{align:'center'});
      });
      H.annotation(ctx,'limit-note','Some trials succeeded; many had no response.',640,632,o,{align:'center'});
      H.annotation(ctx,'source-note','Konkoly et al., 2021 · schematic exchange',640,687,o,{align:'center',color:C.textDim});
    } else {
      H.sleeper(ctx,'sleeper',65,280,350,o);
      H.lines(ctx,'sleeper-label',o.labels === false ? ['Lucid dreamer'] : ['Lucid dreamer','during REM'],240,536,o,{align:'center'});
      H.text(ctx,'code-label','Pre-agreed eye signal',860,176,o,{align:'center',size:40});
      H.part(ctx,'eye-code','group',o,()=>{
        ['left-1','right-1','left-2','right-2'].forEach((id,i)=>H.part(ctx,id,'mark',o,q=>{
          const xx=605+i*166,dir=i%2?1:-1;
          H.arrow(ctx,[[xx-dir*39,263],[xx+dir*39,263]],H.color(o,id,C.amber),q);
          H.text(ctx,'label',dir===1?'R':'L',xx,330,o,{align:'center',size:44});
        }));
      });
      H.part(ctx,'eog','group',o,()=>{
        H.part(ctx,'trace','edge',o,q=>{
          const pts=[[540,429],[563,429]];
          for(let i=0;i<4;i++){const xx=605+i*166,dy=i%2?-35:35;pts.push([xx-25,429],[xx,429+dy],[xx+25,429]);}
          pts.push([1180,429]);H.line(ctx,pts,H.color(o,'trace',C.tealLt),5,q);
        });
        H.text(ctx,'label',o.labels === false ? 'Eye-signal trace' : 'Schematic eye-signal trace',860,516,o,{align:'center'});
      });
      H.annotation(ctx,'stage-note','Sleep checked with brain, eye and muscle recordings.',640,633,o,{align:'center'});
      H.annotation(ctx,'source-note','Lab evidence · LaBerge et al., 1981 · not raw data',640,687,o,{align:'center',color:C.textDim});
    }
  });}
  K.register('dreamsLabEvidence',{draw});
})();
