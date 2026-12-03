/* EXPLAIN.peopleCast.draw(ctx,x,feetY,height,o) -> screen anchors.
   o: {character:id|object, view:'front'|'threeQuarter'|'side', facing:1|-1,
   p:build 0..1, t:seconds, highlight:0..1, labels:true|false, label,lx,ly,side,
   pose,expression,skin,hair,shirt,trousers,alpha,motion}. Height is explicit.
   .characters is the eight-entry library; .get(id) returns a fresh descriptor.
   .views(ctx,x,feetY,height,{gap,...o}) draws the SAME character in all views.
   A broad skin-tone palette is not an exhaustive classification of humanity. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers;
  function draw(ctx,x,y,size,o={}) {
    const c=H.character(o.character),a=H.person(ctx,x,y,size,o);
    if(H.unit(o.alpha)>0) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,o.label||c.name,a.feet,o)));
    return a;
  }
  function views(ctx,x,y,size,o={}) {
    const gap=H.num(o.gap,size*0.72);
    return ['front','threeQuarter','side'].map((view,i)=>window.EXPLAIN.parts.part(ctx, "front-three-quarter-side" + '-' + (i + 1), 'group', () => (draw(ctx,x+(i-1)*gap,y,size,
      Object.assign({},o,{view,p:window.EXPLAIN.parts.progress(F.stagger(H.unit(o.p),i,3,0.25)),labels:o.labels===true,label:['Front','Three-quarter','Side'][i]})))));
  }
  H.register('peopleCast',{draw,views,characters:H.characters,get:H.character});
window.EXPLAIN.parts.attach(window.EXPLAIN.peopleCast, 'peopleCast', 4, ['views']);
})();
