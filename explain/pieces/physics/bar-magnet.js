/* EXPLAIN.barMagnet.draw(ctx,V,o): schematic closed magnetic field lines.
   reverse:false swaps poles and ALL arrows. p,t,labels,highlight:'field',alpha.
   Exterior arrows N->S, interior arrows S->N. Decorative breathing is emphasis,
   never moving field-line material. Curves are schematic, not a field solution. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    K.scope(ctx,O.heading,() => (H.title(ctx,'Magnetic field of a bar magnet','Field lines form closed loops.',o)));
    H.part(ctx,o,0,3,520,365,()=>{
      for(const side of [-1,1])for(let j=0;j<4;j++){ K.scope(ctx,{...O.region,id:"ray-" + j},() => {
        const r=70+j*38;
        let pts=F.sample([[370,365],[300-j*12,365+side*r/2],[385,365+side*r],[655,365+side*r],[740+j*12,365+side*r/2],[670,365]],false,16);
        if(o.reverse)pts=pts.reverse();
        K.scope(ctx,{...O.route,id:"field"},() => (H.path(ctx,pts,H.color(o,'field',C.tealLt),K.progress(pr(o.p || bd(o.p)),{i:j,n:4,spread:.45}),3)));
        const P=F.poly(pts);F.arrow(ctx,F.sub(P,0.47,0.58),K.progress(pr(o.p || bd(o.p)),{i:j,n:4,spread:.45}),{color:C.tealLt,width:3,head:9,smooth:false});
      }); }
      K.scope(ctx,{...O.ref,id:"magnet"},()=>H.box(ctx,370,326,150,78,o.reverse?C.blue:C.coral,10));K.scope(ctx,{...O.ref,id:"magnet"},()=>H.box(ctx,520,326,150,78,o.reverse?C.coral:C.blue,10));
      K.scope(ctx,{...O.ref,id:"north-pole"},() => (H.content(ctx,o.reverse?'S':'N',405,377,o,{size:42})));K.scope(ctx,{...O.ref,id:"south-pole"},() => (H.content(ctx,o.reverse?'N':'S',597,377,o,{size:42})));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,o.reverse?[455,365]:[585,365],o.reverse?[585,365]:[455,365],C.text,K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));
    });
    K.scope(ctx,{...O.ref,id:'field'},() => (H.call(ctx,o,'outside: N → S',520,181,835,195,{name:'field'})));
    K.scope(ctx,{...O.label,id:"inside: S → N"},() => (H.text(ctx,'inside: S → N',835,365,o)));
    K.scope(ctx,{...O.label,id:"No isolated poles"},() => (H.text(ctx,'No isolated poles',835,465,o)));
    K.scope(ctx,{...O.label,id:"Schematic loops • line density is not a calibrated field strength."},() => (H.note(ctx,'Schematic loops • line density is not a calibrated field strength.',o)));
  });}
  K.register('barMagnet',{draw});
})();
