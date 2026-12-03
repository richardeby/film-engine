/* EXPLAIN.reflection.draw(ctx,V,o): plane mirror, angle:40 degrees from normal.
   p,t,labels,highlight:'incident'|'reflected'|'normal',alpha.
   solve(o)->{incident,reflected} radians. Specular geometric optics, no roughness. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  const solve=(o={})=>{const a=H.range(o.angle,40,5,75)*Math.PI/180;return {incident:a,reflected:a};};
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=solve(o),x=550,y=445,L=300,source=[x-L*Math.sin(s.incident),y-L*Math.cos(s.incident)],end=[x+L*Math.sin(s.reflected),y-L*Math.cos(s.reflected)];
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Reflection: equal angles','Both angles are measured from the normal.',o)));
    H.part(ctx,o,0,3,x,y,()=>{
      H.reference(ctx, "mirror", 'region', () => (H.box(ctx,200,y,700,18,C.blue,9)));for(let xx=220;xx<900;xx+=26)H.scope(ctx, "detail-" + xx, 'region', () => (H.line(ctx,[[xx,y+18],[xx-14,y+38]],C.tealDk,3)));
      H.reference(ctx, "normal", 'edge', () => (H.line(ctx,[[x,160],[x,600]],H.color(o,'normal',C.textDim),2,[6,8])));
      H.reference(ctx, 'incident', 'edge', () => (H.arrow(ctx,source,[x,y],H.color(o,'incident',C.amber),window.EXPLAIN.parts.progress(H.p(o,1,3)))));
      H.reference(ctx, 'reflected', 'edge', () => (H.arrow(ctx,[x,y],end,H.color(o,'reflected',C.coral),window.EXPLAIN.parts.progress(H.p(o,2,3)))));
      for(const [a,b,col] of [[-Math.PI/2-s.incident,-Math.PI/2,C.amber],[-Math.PI/2,-Math.PI/2+s.reflected,C.coral]]){
        ctx.beginPath();ctx.arc(x,y,75,a,b);ctx.strokeStyle=col;ctx.lineWidth=3;H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      }
    });
    H.reference(ctx, 'incident', 'label', () => (H.call(ctx,o,'incident',...source,70,240,{color:C.amber,name:'incident'})));
    H.reference(ctx, 'reflected', 'label', () => (H.call(ctx,o,'reflected',...end,925,240,{color:C.coral,name:'reflected'})));
    H.reference(ctx, 'normal', 'label', () => (H.call(ctx,o,'normal',x,175,650,165,{color:C.textDim,name:'normal'})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`θᵢ = ${H.fmt(s.incident*180/Math.PI)}°`,270,580,o,{color:C.amber})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`θᵣ = ${H.fmt(s.reflected*180/Math.PI)}°`,700,580,o,{color:C.coral})));
    H.leaf(ctx, "Smooth plane mirror • geometric rays • θᵢ = θᵣ.", 'label', () => (H.note(ctx,'Smooth plane mirror • geometric rays • θᵢ = θᵣ.',o)));
  });}
  H.register('reflection',{draw,solve});
})();
