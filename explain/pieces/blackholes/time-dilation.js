/* EXPLAIN.blackholesTime.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   radiusRs:1.3333333333333333 [1.05,10],parts,only,except}); .model(radiusRs).
   Static supported clock at r>Rs vs ideal clock at infinity, Schwarzschild model.
   .model -> {radiusRs,rate,redshift,wavelengthRatio}. rate=sqrt(1-Rs/r).
   Parts hole, near-clock/{face,hand,caption}, far-clock/{face,hand,caption},
   light/{emitted,received,caption}, formula, model-note.
   t is far-clock display time (one turn/4s), near hand advances at rate*t.
   Wave samples have equal display propagation speed and frequency ratio rate. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function model(radiusRs=4/3){const r=K.num(radiusRs,4/3,1.05,10),rate=Math.sqrt(1-1/r);return{radiusRs:r,rate,redshift:1/rate-1,wavelengthRatio:1/rate};}
  function clock(ctx,s,id,x,y,rate,label,value){K.group(ctx,s,id,a=>{
    K.part(ctx,a,'face','region',(q,h)=>{K.ellipse(ctx,x,y,63,63,C.indigo,h?C.coral:C.tealLt,3);for(let j=0;j<12;j++){const ang=j*F.TAU/12;K.line(ctx,[[x+53*Math.cos(ang),y+53*Math.sin(ang)],[x+58*Math.cos(ang),y+58*Math.sin(ang)]],C.textDim,2);}});
    K.part(ctx,a,'hand','edge',(q,h)=>{const angle=s.t*rate*F.TAU/4-Math.PI/2;K.line(ctx,[[x,y],[x+45*Math.cos(angle),y+45*Math.sin(angle)]],h?C.coral:C.amber,5,q);});
    K.text(ctx,a,'caption',label,x,y+112,{align:'center'});K.content(ctx,a,'rate',value,x,y+158,{align:'center',color:C.textDim});
  });}
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{const m=model(s.radiusRs);
    K.heading(ctx,s,'Gravity changes clock rates and light','Schwarzschild MODEL · clock positions schematic');
    K.group(ctx,s,'hole',a=>{K.part(ctx,a,'horizon','region',(q,h)=>{K.ellipse(ctx,145,305,70,70,C.ink,h?C.coral:C.tealLt,3);});
      K.text(ctx,a,'caption','Horizon',145,392,{align:'center',color:C.tealLt});});
    clock(ctx,s,'near-clock',415,272,m.rate,'Supported near clock',m.rate.toFixed(3)+' × far-clock rate');
    clock(ctx,s,'far-clock',1015,272,1,'Far-away clock','Reference rate = 1');
    K.group(ctx,s,'light',a=>{
      for(const [id,x,lambda,col] of [['emitted',200,50,C.blueLt],['received',800,50*m.wavelengthRatio,C.amber]])K.part(ctx,a,id,'edge',(q,h)=>{const pts=[];
        for(let j=0;j<=140;j++){const xx=j/140*270;pts.push([x+xx,510+19*Math.sin(F.TAU*(xx-35*s.t)/lambda)]);}K.line(ctx,pts,h?C.coral:col,4,q);});
      K.text(ctx,a,'caption','Light received farther away: longer wavelength',640,578,{align:'center'});
      K.part(ctx,a,'direction','edge',(q,h)=>K.arrow(ctx,[[535,510],[725,510]],h?C.coral:C.amber,q));
    });
    K.group(ctx,s,'formula',a=>{K.text(ctx,a,'radius','r = '+m.radiusRs.toFixed(3)+' Rs',56,181);
      K.text(ctx,a,'relation','Rate = √(1 − Rs/r) · wavelength × '+m.wavelengthRatio.toFixed(3),56,631);});
    K.note(ctx,s,'Far reference at infinity; clocks supported, not falling.');
  });}R.register('blackholesTime',{draw,model});
})();
