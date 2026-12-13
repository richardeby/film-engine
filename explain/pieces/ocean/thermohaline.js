/* EXPLAIN.thermohaline.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight:'sinking'|'deep'|'return'|'upwelling'|'southern'}).
   Topological global overturning schematic, not a map or a single literal
   current. Moving dots show connectivity/direction, never travel time. Density
   depends on temperature AND salinity; winds and mixing also sustain return.
   routes and anchor(name,V) are exposed for reuse. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const routes={
    return:[[1080,300],[850,285],[600,300],[240,300]],
    sinking:[[240,300],[205,355],[220,460],[275,500]],
    deep:[[275,500],[490,505],[750,500],[1080,500]],
    upwelling:[[1080,500],[1125,445],[1125,350],[1080,300]],
    southern:[[500,300],[500,440],[610,500]],
  };
  const ANCH={sinking:[215,400],deep:[700,500],return:[650,295],upwelling:[1125,395],southern:[500,435]};
  function draw(ctx,V,options={}) {
    const o=K.state(options,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,'Thermohaline circulation');
    [[95,325],[465,350],[875,335]].forEach(([x,w],i)=>P.part(ctx,String(['atlantic-basin','southern-basin','indian-pacific-basin'][i]),'group',()=> (H.item(ctx,o,i,3,x+w/2,425,()=>H.round(ctx,x,260,w,300,F.rgba(C.blue,0.13),28)))));
    Object.keys(routes).forEach((key,i)=>P.part(ctx,String(key),'edge',()=> (H.item(ctx,o,i,5,...ANCH[key],p=>H.flow(ctx,routes[key],p,o.t,H.color(o,key,key==='return'?C.amber:C.blueLt),{width:9,count:key==='deep'?6:3})))));
    H.call(ctx,o,'sinking',ANCH.sinking,[60,150],'Cooling + saltier water','Dense water can sink');
    H.call(ctx,o,'upwelling',ANCH.upwelling,[825,150],'Mixing + upwelling','Return toward surface');
    P.fragment(ctx,String("return"),'region',null,()=> (K.scope(ctx,{id:'label',kind:'label',label:String('Warmer upper return')},()=>K.text(ctx,{text:'Warmer upper return',x:650,y:250,p:P.progress(o.p),shadow:true,align:'center',color:C.amber}))));
    P.fragment(ctx,String("deep"),'region',null,()=> (K.scope(ctx,{id:'label',kind:'label',label:String('Colder deep flow')},()=>K.text(ctx,{text:'Colder deep flow',x:790,y:465,p:P.progress(o.p),shadow:true,align:'center',color:C.blueLt}))));
    P.fragment(ctx,String("southern"),'region',null,()=> (H.text(ctx,o,'Sinking also',650,360,{align:'center'})));
    P.fragment(ctx,String("southern"),'region',null,()=> (H.text(ctx,o,'near Antarctica',650,403,{align:'center'})));
    P.fragment(ctx,String("atlantic-basin"),'region',null,()=> (H.text(ctx,o,'Atlantic',250,610,{align:'center'})));
    P.fragment(ctx,String("southern-basin"),'region',null,()=> (H.text(ctx,o,'Southern Ocean',650,610,{align:'center'})));
    P.fragment(ctx,String("indian-pacific-basin"),'region',null,()=> (H.text(ctx,o,'Indian + Pacific',1045,610,{align:'center'})));
    H.note(ctx,o,'Schematic connections; winds and mixing also matter.');});
  }
  K.register('thermohaline',{draw,routes,anchor:(name,V)=>H.anchor(ANCH,name,V)});
})();
