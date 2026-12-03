/* EXPLAIN.barMagnet.draw(ctx,V,o): schematic closed magnetic field lines.
   reverse:false swaps poles and ALL arrows. p,t,labels,highlight:'field',alpha.
   Exterior arrows N->S, interior arrows S->N. Decorative breathing is emphasis,
   never moving field-line material. Curves are schematic, not a field solution. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Magnetic field of a bar magnet','Field lines form closed loops.',o)));
    H.part(ctx,o,0,3,520,365,()=>{
      for(const side of [-1,1])for(let j=0;j<4;j++){ H.scope(ctx, "ray-" + j, 'region', () => {
        const r=70+j*38;
        let pts=F.sample([[370,365],[300-j*12,365+side*r/2],[385,365+side*r],[655,365+side*r],[740+j*12,365+side*r/2],[670,365]],false,16);
        if(o.reverse)pts=pts.reverse();
        H.reference(ctx, "field", 'edge', () => (H.path(ctx,pts,H.color(o,'field',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,j,4)),3)));
        const P=F.poly(pts);H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,F.sub(P,0.47,0.58),window.EXPLAIN.parts.progress(H.p(o,j,4)),{color:C.tealLt,width:3,head:9,smooth:false})));
      }); }
      H.reference(ctx, "magnet", 'region', () => (H.box(ctx,370,326,150,78,o.reverse?C.blue:C.coral,10)));H.reference(ctx, "magnet", 'region', () => (H.box(ctx,520,326,150,78,o.reverse?C.coral:C.blue,10)));
      H.reference(ctx, "north-pole", 'label', () => (H.content(ctx,o.reverse?'S':'N',405,377,o,{size:42})));H.reference(ctx, "south-pole", 'label', () => (H.content(ctx,o.reverse?'N':'S',597,377,o,{size:42})));
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,o.reverse?[455,365]:[585,365],o.reverse?[585,365]:[455,365],C.text,window.EXPLAIN.parts.progress(H.p(o,2,3)))));
    });
    H.reference(ctx, 'field', 'label', () => (H.call(ctx,o,'outside: N → S',520,181,835,195,{name:'field'})));
    H.leaf(ctx, "inside: S → N", 'label', () => (H.text(ctx,'inside: S → N',835,365,o)));
    H.leaf(ctx, "No isolated poles", 'label', () => (H.text(ctx,'No isolated poles',835,465,o)));
    H.leaf(ctx, "Schematic loops • line density is not a calibrated field strength.", 'label', () => (H.note(ctx,'Schematic loops • line density is not a calibrated field strength.',o)));
  });}
  H.register('barMagnet',{draw});
})();
