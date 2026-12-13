/* EXPLAIN.quantumInterpretations.draw(ctx,V,{p,t,alpha,labels,highlight,
   stage:'before'|'after',outcome:0|1}). Three schematic interpretation cards.
   stage default 'after'; outcome chooses the pictured observer/record, not a
   simulated result. t animates presentation emphasis only. No ontological
   claim, numerical solver, branching rate, collapse mechanism or Bohm trajectory.
   Pilot-wave card refers to nonrelativistic equilibrium Bohmian mechanics. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{const after=o.stage!=='before',outcome=o.outcome===1?1:0;
    H.title(ctx,s,'Interpretations, side by side','Different accounts of measurement — not settled science');
    const cards=[['copenhagen',60,'Copenhagen',['Collapse rule:','one result.']],['many-worlds',470,'Many-worlds',['Unitary law;','both branches.']],['pilot-wave',880,'Pilot wave',['Guiding wave;','one position.']]];
    for(const [id,x,title,lines] of cards)H.part(ctx,s,id,'card',q=>{
      H.ink(ctx,q,()=>H.box(ctx,x,175,340,445,C.indigo));H.content(ctx,s,'heading',title,x+18,230,{color:C.tealLt});
      H.part(ctx,s,'state','group',b=>{
        H.ink(ctx,b,()=>{H.dot(ctx,x+52,325,16,H.accent(s,'state',C.tealLt));H.line(ctx,[[x+75,325],[x+145,325]],C.blueLt,3);});
        H.content(ctx,s,'label','ψ',x+40,290);
      });
      for(let i=0;i<2;i++)H.part(ctx,s,'alternative-'+i,'group',b=>{
        const yy=300+i*110,selected=i===outcome;
        const visible=!after||id==='many-worlds'||id==='pilot-wave'||selected;
        H.ink(ctx,b,()=>{
          if(visible){H.line(ctx,[[x+145,325],[x+260,yy]],H.accent(s,'alternative-'+i,i?C.blueLt:C.tealLt),4,after?[]:[5,7]);H.box(ctx,x+248,yy-22,50,44,i?C.blue:C.teal,10);}
          if(after&&id==='pilot-wave'&&selected)H.dot(ctx,x+274,yy,8,C.amberCore);
          if(after&&id==='many-worlds'&&selected)H.line(ctx,[[x+246,yy+35],[x+299,yy+35]],C.amber,3+Math.sin(s.t)*.5);
        });
        if(visible)H.content(ctx,s,'label',String(i),x+272,yy+12,{align:'center'});
      });
      H.content(ctx,s,'line-1',lines[0],x+18,490);H.content(ctx,s,'line-2',lines[1],x+18,535);
      H.label(ctx,s,'scope',id==='copenhagen'?'Textbook view':id==='many-worlds'?'Decohered':'Equilibrium',x+18,590,{color:C.textDim});
    });
    H.note(ctx,s,'Symbolic records; matching Born predictions in this setup.');
  });}
  K.register('quantumInterpretations',{draw});
})();
