/* EXPLAIN.bodyMirroring.draw(ctx,V,{p,t,labels,highlight,alpha,
   matched:true,lag:.6,parts,only,except}). lag seconds 0..2; default right actor
   follows a similar arm/lean cycle after .6 s. matched:false uses another cycle.
   Demonstration timing, NOT measured mimicry latency. Parts: person-a,person-b,
   movement-a,movement-b,relationship. Similar movement is not a rapport meter.
   t drives smooth schematic gestures, with no audio or forced impersonation. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C,K=EX.kit;
  H.register('bodyMirroring',(ctx,S)=>{
    const matched=S.matched!==false,lag=F.clamp(K.num(S.lag,.6),0,2);
    const a=.5+.35*Math.sin(S.t*1.6),b=matched?.5+.35*Math.sin((S.t-lag)*1.6):.5+.35*Math.sin(S.t*2.3+2);
    H.header(ctx,S,'Mirroring and rapport','Similar movements can accompany social connection');
    [a,b].forEach((q,i)=>{
      const id=i?'b':'a',x=i?960:320;
      H.person(ctx,S,'person-'+id,x,535,1.2,{openness:q,lean:(q-.5)*1.8,gaze:i?-1:1,color:i?C.blue:C.teal});
      H.annotation(ctx,S,'movement-'+id,i?(matched?'Similar, with a lag':'Different movement'):'Example movement',x,188,{align:'center'});
    });
    (S.labels !== false && H.card(ctx,S,'relationship',475,332,330,150,'Rapport?\nCannot tell\nfrom this alone',C.indigo));
    H.footer(ctx,S,'Similar movement alone cannot establish rapport or its cause.');
  });
})();
