/* EXPLAIN.bodyGaze.draw(ctx,V,{p,t,labels,highlight,alpha,
   turn:'auto'|'a'|'b',look:0..1,parts,only,except}). Auto alternates 3-second
   illustrative turns; not empirical timing. look defaults to a smooth scripted
   away/toward gaze within each turn; 1=toward partner, 0=away. No audio.
   Parts: person-a,person-b,turn-a,turn-b,gaze-a,gaze-b; pupils belong to heads.
   Mouth motion indicates the scripted speaker only. Gaze is not lie evidence. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C,K=EX.kit;
  H.register('bodyGaze',(ctx,S)=>{
    const phase=F.mod(S.t,6),speaker=H.pick(S.turn,['a','b'],phase<3?'a':'b');
    const look=K.unit(S.look,F.smooth(F.seg(F.mod(S.t,3),.7,2.2)));
    H.header(ctx,S,'Gaze and conversational turns','Illustrative sequence; gaze can help coordinate speaking');
    ['a','b'].forEach((id,i)=>{
      const x=i?965:315,sg=i?-1:1,active=id===speaker,gaze=active?sg*(look*2-1):sg;
      H.person(ctx,S,'person-'+id,x,535,1.2,{openness:active?.7:.45,gaze,mouth:active?.2+.25*(1+Math.sin(S.t*9))/2:0,color:i?C.blue:C.teal});
      H.group(ctx,S,'turn-'+id,'group',T=>{
        H.text(ctx,T,'caption',id.toUpperCase()+(active?' speaking':' listening'),x,180,{align:'center',color:active?C.amberCore:C.text});
        H.annotation(ctx,T,'gaze-label',active?(look>.5?'Looking toward':'Looking away'):'Looking toward',x,565,{align:'center'});
      });
      H.paint(ctx,S,'gaze-'+id,'edge',T=>H.line(ctx,[[x+sg*44,275],[x+gaze*155,260]],H.color(T,C.blueLt),3,[7,7]));
    });
    (S.labels !== false && H.card(ctx,S,'coordination',500,366,280,100,'Turn change',C.indigo));
    H.footer(ctx,S,'Gaze varies with culture, task and individual differences.');
  });
})();
