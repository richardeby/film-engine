/* EXPLAIN.longevityHealthspan.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'definition'|'compare',healthy:0.72,comparison:0.9}).
   Fractions clamp 0..1 and are ILLUSTRATIVE, never population estimates.
   Equal full lengths in compare mode hold lifespan constant deliberately.
   Parts: lifespan, healthspan, comparison; each owns band/healthy/limited/label.
   t pulses emphasis, p builds/fades, labels:false keeps content and colour keys, and suppresses annotations. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.longevityKit,F=window.FLAT,C=F.C,K=EX.kit;
  H.register('longevityHealthspan',(ctx,S)=>{
    const clock=K.unit(S.p)*16;
    S={...S,p:1};
    const elapsed=F.smooth(F.seg(clock,1.5,14));
    const compare=S.mode==='compare';
    H.header(ctx,S,compare?'Healthspan within an equal lifespan':'Lifespan and healthspan','Concept diagram | illustrative lengths, not measured years');
    function lane(id,y,fraction,label,split){
      H.group(ctx,id,'group',()=>{
        if(id !== 'comparison' || S.labels !== false) H.text(ctx,S,'label',S.labels === false ? label.split(':')[0] : label,80,y-25);
        H.mark(ctx,S,'band','bar',(q,hot)=>H.box(ctx,80,y,1120,55,C.indigo,hot?C.coral:undefined),id);
        if(split){
          H.mark(ctx,S,'healthy','bar',(q,hot)=>{ctx.fillStyle=hot?C.coral:C.teal;ctx.fillRect(80,y,1120*Math.min(fraction,elapsed),55);},id);
          H.mark(ctx,S,'limited','bar',(q,hot)=>{ctx.fillStyle=hot?C.coral:C.amber;ctx.fillRect(80+1120*fraction,y,1120*Math.max(0,elapsed-fraction),55);},id);
        }else H.mark(ctx,S,'lived','bar',(q,hot)=>H.box(ctx,80,y,1120,55,hot?C.coral:C.blue),id);
      });
    }
    lane('lifespan',212,1,'Lifespan: total time alive',false);
    lane('healthspan',365,K.unit(S.healthy,.72),'Healthspan: time in good health',true);
    if(compare){
      const a=K.unit(S.healthy,.72),b=K.unit(S.comparison,.9);
      lane('comparison',518,b,'Illustration: '+(b>a?'later':b<a?'earlier':'same')+' onset of poor health',true);
    }
    else{
      (S.labels !== false && H.panel(ctx,S,'definition',80,470,1120,131,'Health is not an on/off switch','Definitions and measures of healthspan differ.',null,C.navy));
    }
    H.group(ctx,'legend','legend',()=>{
      H.mark(ctx,S,'healthy-key','mark',()=>H.box(ctx,80,611,22,22,C.teal));
      H.text(ctx,S,'healthy-label','Good health',116,634);
      H.mark(ctx,S,'limited-key','mark',()=>H.box(ctx,440,611,22,22,C.amber));
      H.text(ctx,S,'limited-label','Poor health / limitations',476,634);
    });
    H.annotation(ctx,S,'limits','Simplified continuous spans; health can improve or fluctuate.',48,694,{color:C.textDim});
    // Total lifetime remains fixed above. This one time cursor lays down the
    // illustrative health history: good health stops, time alive continues.
    EX.motion.mover(ctx,clock,{start:1.5,end:14,path:[[80,392.5],[1200,392.5]]});
    EX.motion.arrival(ctx,F.seg(clock,14,14.7),[80,365,1120,55]);
  });
})();
