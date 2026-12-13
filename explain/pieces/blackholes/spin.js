/* EXPLAIN.blackholesSpin.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   spin:0.8 [0,.98],parts,only,except}).
   Equal-M Schwarzschild/Kerr meridional coordinate diagrams, not camera views.
   .radii(spin,theta) -> {horizon,staticLimit} in GM/c²; theta from spin axis.
   Parts nonspinning/{horizon,caption}, kerr/{ergosphere,horizon,spin-axis,drag,caption},
   boundary-key, model-note. t moves an external spin annotation, not an orbit. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function radii(spin=.8,theta=Math.PI/2){const a=K.num(spin,.8,0,.98),th=K.num(theta,Math.PI/2);
    return {horizon:1+Math.sqrt(1-a*a),staticLimit:1+Math.sqrt(1-a*a*Math.cos(th)**2)};}
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{const a=K.num(s.spin,.8,0,.98),unit=72,rh=radii(a).horizon*unit;
    K.heading(ctx,s,'Spin changes the surroundings','Same mass · ideal uncharged black holes');
    K.group(ctx,s,'nonspinning',b=>{K.part(ctx,b,'horizon','region',(q,h)=>K.ellipse(ctx,310,350,144,144,C.ink,h?C.coral:C.tealLt,4));
      K.text(ctx,b,'caption','Non-spinning',310,555,{align:'center'});K.text(ctx,b,'name','Schwarzschild',310,601,{align:'center',color:C.textDim});});
    K.group(ctx,s,'kerr',b=>{
      K.part(ctx,b,'ergosphere','region',(q,h)=>{const outer=[],inner=[];
        for(let j=0;j<=128;j++){const th=j*F.TAU/128,rr=radii(a,th).staticLimit*unit;outer.push([850+rr*Math.sin(th),350-rr*Math.cos(th)]);inner.push([850+rh*Math.sin(th),350-rh*Math.cos(th)]);}
        ctx.beginPath();F.line(ctx,outer);ctx.closePath();F.line(ctx,inner);ctx.closePath();ctx.fillStyle=F.rgba(h?C.coral:C.blue,.62);ctx.fill('evenodd');K.line(ctx,outer,h?C.coral:C.blueLt,3,q);});
      K.part(ctx,b,'horizon','region',(q,h)=>K.ellipse(ctx,850,350,rh,rh,C.ink,h?C.coral:C.tealLt,4));
      K.part(ctx,b,'spin-axis','axis',(q,h)=>K.line(ctx,[[850,160],[850,510]],h?C.coral:C.textDim,2,q,[6,8]));
      K.part(ctx,b,'drag','mark',(q,h)=>{if(a===0)return;const pts=[];for(let j=0;j<=36;j++){const angle=s.t*.45+j/36*4.4;pts.push([1100+38*Math.cos(angle),430+38*Math.sin(angle)]);}K.arrow(ctx,pts,h?C.coral:C.amber,q);});
      if(a>0)K.text(ctx,b,'spin-cue','Spin cue',1100,515,{align:'center',color:C.amber});
      K.text(ctx,b,'caption','Spinning · Kerr',850,555,{align:'center'});K.content(ctx,b,'value','Spin a* = '+a.toFixed(2),850,601,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'boundary-key',b=>{K.content(ctx,b,'horizon','Teal: horizon',56,160,{color:C.tealLt});K.content(ctx,b,'ergo','Ergosphere',1020,260,{color:C.blueLt});K.content(ctx,b,'blue','Blue region',1020,306,{color:C.blueLt});});
    K.note(ctx,s,'Ergosphere: outside horizon; cannot remain stationary.',641);
    K.note(ctx,s,'MODEL · r–θ coordinates, not proper distances or a photo.');
  });}R.register('blackholesSpin',{draw,radii});
})();
