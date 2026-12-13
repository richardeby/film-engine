/* EXPLAIN.reflection.draw(ctx,V,o): plane mirror, angle:40 degrees from normal.
   p,t,labels,highlight:'incident'|'reflected'|'normal',alpha.
   solve(o)->{incident,reflected} radians. Specular geometric optics, no roughness. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const solve=(o={})=>{const a=K.number(o.angle,O.n33)*Math.PI/180;return {incident:a,reflected:a};};
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=solve(o),x=550,y=445,L=300,source=[x-L*Math.sin(s.incident),y-L*Math.cos(s.incident)],end=[x+L*Math.sin(s.reflected),y-L*Math.cos(s.reflected)];
    K.scope(ctx,O.heading,() => (H.title(ctx,'Reflection: equal angles','Both angles are measured from the normal.',o)));
    H.part(ctx,o,0,3,x,y,()=>{
      K.scope(ctx,{...O.ref,id:"mirror"},()=>H.box(ctx,200,y,700,18,C.blue,9));for(let xx=220;xx<900;xx+=26)K.scope(ctx,{...O.region,id:"detail-" + xx},()=>H.line(ctx,[[xx,y+18],[xx-14,y+38]],C.tealDk,3));
      K.scope(ctx,{...O.route,id:"normal"},() => (H.line(ctx,[[x,160],[x,600]],H.color(o,'normal',C.textDim),2,[6,8])));
      K.scope(ctx,{...O.route,id:'incident'},() => (H.arrow(ctx,source,[x,y],H.color(o,'incident',C.amber),K.progress(pr(o.p || bd(o.p)),{i:1,n:3,spread:.45}))));
      K.scope(ctx,{...O.route,id:'reflected'},() => (H.arrow(ctx,[x,y],end,H.color(o,'reflected',C.coral),K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));
      for(const [a,b,col] of [[-Math.PI/2-s.incident,-Math.PI/2,C.amber],[-Math.PI/2,-Math.PI/2+s.reflected,C.coral]]){
        ctx.beginPath();ctx.arc(x,y,75,a,b);ctx.strokeStyle=col;ctx.lineWidth=3;K.scope(ctx,O.outline,() => (ctx.stroke()));
      }
    });
    K.scope(ctx,{...O.ref,id:'incident'},() => (H.call(ctx,o,'incident',...source,70,240,{color:C.amber,name:'incident'})));
    K.scope(ctx,{...O.ref,id:'reflected'},() => (H.call(ctx,o,'reflected',...end,925,240,{color:C.coral,name:'reflected'})));
    K.scope(ctx,{...O.ref,id:'normal'},() => (H.call(ctx,o,'normal',x,175,650,165,{color:C.textDim,name:'normal'})));
    K.scope(ctx,O.text,() => (H.text(ctx,`θᵢ = ${H.fmt(s.incident*180/Math.PI)}°`,270,580,o,{color:C.amber})));
    K.scope(ctx,O.text,() => (H.text(ctx,`θᵣ = ${H.fmt(s.reflected*180/Math.PI)}°`,700,580,o,{color:C.coral})));
    K.scope(ctx,{...O.label,id:"Smooth plane mirror • geometric rays • θᵢ = θᵣ."},() => (H.note(ctx,'Smooth plane mirror • geometric rays • θᵢ = θᵣ.',o)));
  });}
  K.register('reflection',{draw,solve});
})();
