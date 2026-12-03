/* EXPLAIN.thermohaline.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight:'sinking'|'deep'|'return'|'upwelling'|'southern'}).
   Topological global overturning schematic, not a map or a single literal
   current. Moving dots show connectivity/direction, never travel time. Density
   depends on temperature AND salinity; winds and mixing also sustain return.
   routes and anchor(name,V) are exposed for reuse. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.oceanHelpers,C=F.C;
  const routes={
    return:[[1080,300],[850,285],[600,300],[240,300]],
    sinking:[[240,300],[205,355],[220,460],[275,500]],
    deep:[[275,500],[490,505],[750,500],[1080,500]],
    upwelling:[[1080,500],[1125,445],[1125,350],[1080,300]],
    southern:[[500,300],[500,440],[610,500]],
  };
  const ANCH={sinking:[215,400],deep:[700,500],return:[650,295],upwelling:[1125,395],southern:[500,435]};
  function draw(ctx,V,options={}) {
    const o=H.options(options);if(!H.begin(ctx,V,o))return;
    H.title(ctx,o,'Thermohaline circulation');
    [[95,325],[465,350],[875,335]].forEach(([x,w],i)=>window.EXPLAIN.parts.part(ctx,String(['atlantic-basin','southern-basin','indian-pacific-basin'][i]),'group',()=> (H.item(ctx,o,i,3,x+w/2,425,()=>H.round(ctx,x,260,w,300,F.rgba(C.blue,0.13),28)))));
    Object.keys(routes).forEach((key,i)=>window.EXPLAIN.parts.part(ctx,String(key),'edge',()=> (H.item(ctx,o,i,5,...ANCH[key],p=>H.flow(ctx,routes[key],p,o.t,H.color(o,key,key==='return'?C.amber:C.blueLt),{width:9,count:key==='deep'?6:3})))));
    H.call(ctx,o,'sinking',ANCH.sinking,[60,150],'Cooling + saltier water','Dense water can sink');
    H.call(ctx,o,'upwelling',ANCH.upwelling,[825,150],'Mixing + upwelling','Return toward surface');
    window.EXPLAIN.parts.fragment(ctx,String("return"),'region',null,()=> (H.content(ctx,o,'Warmer upper return',650,250,{align:'center',color:C.amber})));
    window.EXPLAIN.parts.fragment(ctx,String("deep"),'region',null,()=> (H.content(ctx,o,'Colder deep flow',790,465,{align:'center',color:C.blueLt})));
    window.EXPLAIN.parts.fragment(ctx,String("southern"),'region',null,()=> (H.text(ctx,o,'Sinking also',650,360,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx,String("southern"),'region',null,()=> (H.text(ctx,o,'near Antarctica',650,403,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx,String("atlantic-basin"),'region',null,()=> (H.text(ctx,o,'Atlantic',250,610,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx,String("southern-basin"),'region',null,()=> (H.text(ctx,o,'Southern Ocean',650,610,{align:'center'})));
    window.EXPLAIN.parts.fragment(ctx,String("indian-pacific-basin"),'region',null,()=> (H.text(ctx,o,'Indian + Pacific',1045,610,{align:'center'})));
    H.note(ctx,o,'Schematic connections; winds and mixing also matter.');ctx.restore();
  }
  H.register('thermohaline',{draw,routes,anchor:(name,V)=>H.anchor(ANCH,name,V)});
})();
