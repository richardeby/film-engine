/* EXPLAIN.worldsClimate.draw(ctx,V,{seed=731,wind='eastward'|'westward',
   p=1,t=0,alpha=1,labels=true,highlight,parts,only,except}).
   model(o) returns terrain plus biome fragments. Idealized northern latitude
   bands and imposed moist cross-ridge winds, NOT a climate simulation.
   Parts: biomes/{cool,wet,steppe,scrub}, ridge/peak-1..6, wind, rain,
   latitude/{north,middle,south}, key, title, note. Wind reversal swaps wet/dry
   sides. t moves wind cues and rain marks; neither encodes a measured speed. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,F=window.FLAT,C=F.C;
  function model(o={}){o=o||{};const terrain=H.terrain(o.seed),wind=o.wind==='westward'?'westward':'eastward';return {terrain,wind,biomes:H.biomes(terrain,wind)};}
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const m=model(s),east=m.wind==='eastward';
    H.heading(ctx,s,'Latitude, wind and rain shadow','Idealized bands; seasons and ocean currents omitted');
    H.scope(ctx,s,'biomes','group',()=>m.biomes.forEach(b=>H.scope(ctx,s,b.id,'region',(q,h)=>H.paint(ctx,q,()=>{
      ctx.beginPath();b.polygons.forEach(poly=>{F.line(ctx,poly);ctx.closePath();});ctx.fillStyle=H.color(b.color,h);ctx.fill();
    }))));
    H.scope(ctx,s,'coast','edge',(q,h)=>H.paint(ctx,q,()=>H.line(ctx,m.terrain.coast.concat([m.terrain.coast[0]]),H.color(C.tealLt,h),3,q)));
    H.scope(ctx,s,'latitude','axis',()=>[['north',48,220],['middle',36,400],['south',24,580]].forEach(([id,lat,y])=>H.scope(ctx,s,id,'axis',(q,h)=>{
      H.paint(ctx,q,()=>H.line(ctx,[[105,y],[750,y]],H.color(C.textDim,h),1,q,[6,8]));H.text(ctx,s,'label',lat+'°N',72,y-9,{width:100});
    })));
    H.scope(ctx,s,'ridge','group',()=>m.terrain.mountains.forEach(peak=>H.scope(ctx,s,peak.id,'mark',(q,h)=>H.paint(ctx,q,()=>{const [x,y]=peak.point;H.poly(ctx,[[x-20,y+20],[x,y-25],[x+20,y+20]],H.color(C.blue,h),C.blueLt);}))));
    H.edge(ctx,s,'wind',east?[[195,250],[380,250]]:[[650,250],[464,250]],{color:C.amber});
    H.scope(ctx,s,'rain','mark',(q,h)=>H.paint(ctx,q,()=>{for(let i=0;i<8;i++){const x=(east?270:520)+(i%4)*24,y=320+Math.floor(i/4)*54+F.mod(s.t*18+i*7,26);H.line(ctx,[[x,y],[x-5,y+14]],H.color(C.blueLt,h),3);}}));
    H.scope(ctx,s,'key','legend',()=>{
      H.text(ctx,s,'wind','Moist wind '+(east?'→':'←'),850,210,{width:370,color:C.amber});
      H.text(ctx,s,'cool','Cool forest',850,286,{color:C.blueLt});
      H.text(ctx,s,'wet','Wet forest',850,353,{color:C.tealLt});
      H.text(ctx,s,'steppe','Dry steppe',850,420,{color:C.amber});
      H.text(ctx,s,'scrub','Dry scrub',850,487,{color:C.textDim});
      H.annotation(ctx,s,'shadow','Drier leeward\nof the ridge',850,559,{width:365});
    });
  });}
  H.register('worldsClimate',{draw,model});
})();
