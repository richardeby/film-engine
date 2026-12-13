/* EXPLAIN.blackholesMerger.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   phase:0..1,parts,only,except}); phase defaults to clamped t/10.
   Inspiral <.65, merger .65.. .78, ringdown >=.78. Display time, not event seconds.
   Parts binary/{primary,secondary,remnant}, waves, event, chirp/{axis,signal,cursor,labels}.
   .wave(u) returns a synthetic continuous chirp, NOT detector data or a GR template.
   GW150914 original rounded source-frame masses; no fitted remnant-spin claim. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function wave(u){u=K.unit(u);const turn=.72,theta=F.TAU*(3*u+12*u*u+18*u**4),theta0=F.TAU*(3*turn+12*turn**2+18*turn**4);
    const omega=F.TAU*(3+24*turn+72*turn**3);
    return u<=turn?(.12+.88*(u/turn)**2)*Math.sin(theta):Math.exp(-15*(u-turn))*Math.sin(theta0+omega*(u-turn));}
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{const u=K.phase(s,10),blend=F.seg(u,.65,.78),angle=F.TAU*(u+2*u*u+2*u**4),sep=140*(1-Math.min(u/.78,1))**.6;
    K.heading(ctx,s,'Two black holes merge','GW150914 · detected 14 September 2015');
    K.part(ctx,s,'waves','region',(q,h)=>{for(let j=0;j<3;j++){const v=F.mod(s.t*.16+j/3,1);K.ellipse(ctx,310,300,80+150*v,45+90*v,null,F.rgba(h?C.coral:C.blueLt,(1-v)*.45),3);}});
    K.group(ctx,s,'binary',a=>{
      for(const [id,sign,r] of [['primary',1,33],['secondary',-1,27]])K.part(ctx,a,id,'region',(q,h)=>{ctx.globalAlpha*=1-blend;
        K.ellipse(ctx,310+sign*sep*Math.cos(angle),300+sign*sep*.6*Math.sin(angle),r,r,C.ink,h?C.coral:C.tealLt,3);});
      K.part(ctx,a,'remnant','region',(q,h)=>{ctx.globalAlpha*=blend;const wobble=blend?8*Math.exp(-12*(u-.78))*Math.sin((u-.78)*70):0;
        K.ellipse(ctx,310,300,54+wobble,54-wobble,C.ink,h?C.coral:C.tealLt,3);});
    });
    K.group(ctx,s,'event',a=>{
      K.text(ctx,a,'masses','Initial masses ≈ 36 + 29 Suns',650,199);
      K.text(ctx,a,'energy','Waves carry ≈ 3 Suns of energy',650,249,{color:C.amber});
      K.text(ctx,a,'units','Energy equivalent: E = mc²',650,295,{color:C.textDim});
      K.text(ctx,a,'phase',u<.65?'Inspiral: orbit shrinks':u<.78?'Merger: one horizon forms':'Ringdown: remnant settles',650,366);
    });
    K.group(ctx,s,'chirp',a=>{
      K.part(ctx,a,'axis','axis',(q,h)=>K.line(ctx,[[90,540],[1190,540]],h?C.coral:C.blueLt,2,q));
      K.part(ctx,a,'signal','edge',(q,h)=>{const pts=[];for(let j=0;j<=900;j++)pts.push([90+1100*j/900,540-52*wave(j/900)]);K.line(ctx,pts,h?C.coral:C.amber,3,q);});
      K.part(ctx,a,'cursor','mark',(q,h)=>K.line(ctx,[[90+1100*u,477],[90+1100*u,603]],h?C.coral:C.tealLt,3,q));
      K.content(ctx,a,'inspiral','Inspiral',90,460);K.content(ctx,a,'merger','Merger',790,460);K.content(ctx,a,'ringdown','Ringdown',1000,460);
    });
    K.note(ctx,s,'Chirp MODEL: rising frequency and amplitude; then damping.',634);
    K.note(ctx,s,'Synthetic strain vs display time; not sound in space.');
  });}R.register('blackholesMerger',{draw,wave});
})();
