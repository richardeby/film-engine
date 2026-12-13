/* EXPLAIN.gyres.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   hemisphere:'both'|'north'|'south',highlight:'north'|'south'|'wind'}).
   Idealized SUBTROPICAL gyres in bounded basins; north is up. Northern loop
   clockwise, southern counterclockwise. Dashed arrows are winds; solid loops
   are currents. Not all currents/gyres obey these patterns (see FACTS-OCEAN).
   orbit(hemisphere,u,cx,cy) gives a local point on a displayed current loop. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function orbit(hemisphere,u,cx,cy) {
    const a=-Math.PI/2+(hemisphere==='south'?-1:1)*F.TAU*u;
    return [cx+160*Math.cos(a),cy+115*Math.sin(a)];
  }
  function draw(ctx,V,options={}) {
    const o=K.state(options,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,'Surface currents and subtropical gyres');
    ['north','south'].forEach((hem,i)=> { return P.part(ctx,String(hem),'group',()=>{
      if(o.hemisphere && o.hemisphere!=='both' && o.hemisphere!==hem)return;
      const cx=o.hemisphere==='north'||o.hemisphere==='south'?640:i===0?330:950, cy=380;
      H.item(ctx,o,i,2,cx,cy,p=> {
        H.round(ctx,cx-240,205,480,355,F.rgba(C.tealDk,0.35),36);
        const pts=Array.from({length:65},(_,j)=>orbit(hem,j/64,cx,cy));
        // Separate arrows preserve the circulation direction at four places.
        for(let k=0;k<4;k++)H.flow(ctx,pts.slice(k*16,k*16+15),p,o.t,H.color(o,hem,C.tealLt),{smooth:false,width:7,count:2});
        const north=hem==='north';
        H.flow(ctx,[[cx+(north?-145:145),222],[cx+(north?145:-145),222]],p,o.t,H.color(o,'wind',C.amber),{dash:[9,9],count:2});
        H.flow(ctx,[[cx+(north?145:-145),540],[cx+(north?-145:145),540]],p,o.t,H.color(o,'wind',C.amber),{dash:[9,9],count:2});
      });
      H.call(ctx,o,hem,[cx+125,310],[cx-220,155],hem==='north'?'Clockwise':'Counterclockwise');
      H.text(ctx,o,'Coriolis:',cx,357,{align:'center'});
      H.text(ctx,o,hem==='north'?'turns motion right':'turns motion left',cx,404,{align:'center'});
      H.text(ctx,o,hem==='north'?'Northern Hemisphere':'Southern Hemisphere',cx,610,{align:'center'});
    }); });
    H.note(ctx,o,'Dashed: winds · Solid: currents · Basins constrain flow.');});
  }
  K.register('gyres',{draw,orbit});
})();
