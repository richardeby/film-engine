/* EXPLAIN.research2ReplicationCrisis.draw(ctx,V,{p,t,labels,highlight,alpha,
   emphasis:'replication'|'original',parts,only,except}). Fixed OSC 2015 finding:
   100 psychology studies, about 36% replication results statistically significant;
   97% original results significant. 36/100 icons encode rounded published %, NOT
   individual study IDs/denominator reconstruction. No universal success rate.
   Parts: study-grid/study-01..100, metric, criterion, scope. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,C=FLAT.C, K=EXPLAIN.kit;
  K.register('research2ReplicationCrisis',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const original=S.emphasis==='original',n=original?97:36;
    H.title(ctx,S,'Replication in psychology: the 2015 project','Open Science Collaboration: 100 selected studies');
    K.scope(ctx,{id:'study-grid',kind:'group'},()=>{
      for(let i=0;i<100;i++)H.paint(ctx,S,'study-'+String(i+1).padStart(2,'0'),'cell',(q,hot)=>{
        const x=78+(i%10)*48,y=178+Math.floor(i/10)*40;
        ctx.beginPath();FLAT.rrect(ctx,x,y,30,26,6);ctx.fillStyle=hot?H.accent(S,hot):i<n?C.tealLt:C.indigo;ctx.fill();
        if(i>=n){ctx.strokeStyle=C.blueLt;ctx.lineWidth=1.5;ctx.stroke();}
      },i,100,'study-'+String(i+1).padStart(2,'0'));
    });
    K.scope(ctx,{id:'metric',kind:'group'},()=>{
      H.text(ctx,S,'percent',original?'97%':'~36%',650,256,{size:88,color:C.tealLt,i:2,n:5});
      H.text(ctx,S,'label',original?'of original results':'of replication results',650,316,{i:2,n:5});
    });
    H.card(ctx,S,'criterion',650,360,578,105,(S.labels === false ? 'Statistically significant' : 'Statistically significant\nby this criterion'),{i:3,n:5,fill:C.tealDk});
    H.annotation(ctx,S,'scope','Selected psychology studies;\nnot a rate for all science.',650,529,{i:4,n:5});
    H.note(ctx,S,'Grid encodes rounded percentages, not study-level data.\nSignificance is only one way to assess replication.');
  }),summary:()=>({projectStudies:100,replicationSignificantPercent:36,originalSignificantPercent:97,rounded:true})});
})();
