/* EXPLAIN.quantumEntanglement.draw(ctx,V,{p,t,alpha,labels,highlight,angle:0 [0,180]}).
   Spin singlet, analyzer separation angle in degrees. model(o) returns
   joint:[P(++),P(+-),P(-+),P(--)], opposite, same, and localPlus:.5.
   Joint probabilities are ensemble predictions, not sample data or hidden instructions.
   t moves an ordinary-record-comparison icon only, not an instantaneous influence. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function model(o={}){const angle=H.bound(o.angle,0,0,180),c=Math.cos(angle*Math.PI/180),same=(1-c)/2,opposite=(1+c)/2;return {angle,same,opposite,joint:[same/2,opposite/2,opposite/2,same/2],localPlus:.5};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{const m=model(o);
    H.title(ctx,s,'Entanglement: correlated, locally random','Spin singlet • analyzer angle = '+H.fixed(m.angle,0)+'°');
    for(const [id,x,title,col] of [['alice',60,'Alice: fixed axis',C.tealLt],['bob',800,'Bob: chosen axis',C.blueLt]])H.part(ctx,s,id,'card',q=>{
      H.ink(ctx,q,()=>H.box(ctx,x,180,420,260,C.indigo));H.content(ctx,s,'heading',title,x+20,230);
      for(let i=0;i<2;i++)H.part(ctx,s,'local-'+i,'bar',b=>{
        H.ink(ctx,b,()=>{H.box(ctx,x+160,270+i*70,220,22,C.ink,10);H.box(ctx,x+160,270+i*70,110,22,H.accent(s,'local-'+i,col),10);});
        H.content(ctx,s,'label',(i?'−':'+')+'  50%',x+20,295+i*70);
      });H.content(ctx,s,'random','Cannot choose result',x+20,414,{color:C.textDim});
    });
    H.part(ctx,s,'pair','group',q=>{
      H.ink(ctx,q,()=>{H.dot(ctx,640,287,35,H.accent(s,'pair',C.teal));H.arrow(ctx,[[600,287],[500,287]],q,C.tealLt);H.arrow(ctx,[[680,287],[780,287]],q,C.blueLt);});
      H.content(ctx,s,'label','Singlet',640,365,{align:'center'});
    });
    H.part(ctx,s,'joint-results','group',()=>{
      H.content(ctx,s,'heading','Joint chances',60,493);
      const labels=['++','+−','−+','−−'];m.joint.forEach((prob,i)=>H.part(ctx,s,'pair-'+i,'bar',q=>{
        const xx=60+i*300;H.ink(ctx,q,()=>{H.box(ctx,xx,525,255,24,C.ink,10);H.box(ctx,xx,525,255*prob,24,H.accent(s,'pair-'+i,C.amber),10);});
        H.content(ctx,s,'value',labels[i]+'  '+H.pct(prob),xx,590);
      }));
    });
    H.part(ctx,s,'comparison','edge',q=>{
      H.ink(ctx,q,()=>{H.arrow(ctx,[[490,403],[780,403]],q,C.amber,3);H.dot(ctx,500+260*F.mod(s.t*.2,1),403,5,C.amberCore);});
      H.label(ctx,s,'label','Compare later',640,458,{align:'center'});
    });
    H.label(ctx,s,'no-signal','Bob’s axis changes joint chances; Alice still sees 50:50.',60,630);
    H.note(ctx,s,'Compare records by ordinary signals (≤ c).');
  });}
  K.register('quantumEntanglement',{draw,model});
})();
