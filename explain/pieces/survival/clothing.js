/* EXPLAIN.survivalClothing.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'layers'|'cotton',parts,only,except}). Torso-layer diagram or wet-cotton
   cooling concept. t moves heat/moisture cues, not measured drying rates.
   Cotton is a wet/cold risk; no claim that it is dangerous in every climate. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  const shirt=(x,y,w,h)=>[[x+w*.3,y],[x+w*.7,y],[x+w,y+h*.18],[x+w*.88,y+h*.42],
    [x+w*.76,y+h*.32],[x+w*.76,y+h],[x+w*.24,y+h],[x+w*.24,y+h*.32],[x+w*.12,y+h*.42],[x,y+h*.18]];
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const cotton=o.mode==='cotton';
    H.header(ctx,q,cotton?'Wet cotton • a cold-weather risk':'Clothing • build an adaptable layer system',
      cotton?'Wet fabric and lost insulation increase cooling':'Keep dry • adjust insulation before overheating');
    if(!cotton){
      [['shell',C.blue,90,186,510,378],['insulation',C.teal,163,240,364,293],['base',C.blueLt,232,292,226,214]].forEach(([id,col,x,y,w,h])=>H.group(ctx,id,()=>{
        H.paint(ctx,q,'fabric',()=>H.poly(ctx,shirt(x,y,w,h),H.color(q,id,col)));
      }));
      H.text(ctx,q,'cutaway-label','Layers shown as a cutaway',87,611);
      H.guide(ctx,q,'roles','Each layer has a job',['Base: manage moisture.','Middle: trap insulating air.','Shell: resist wind and rain.','Wool or suitable synthetics','are useful in cold weather.','Vent or remove layers','before you sweat heavily.']);
      H.group(ctx,'layer-key',()=>{[C.blueLt,C.teal,C.blue].forEach((c,i)=>H.paint(ctx,q,'swatch-'+i,()=>H.box(ctx,652,238+i*44,22,22,c,3),'mark'));});
    }else{
      H.group(ctx,'cotton',()=>{H.paint(ctx,q,'shirt',()=>H.poly(ctx,shirt(135,210,420,340),H.color(q,'cotton',C.blueLt)));
        H.paint(ctx,q,'wet-patches',()=>{H.ellipse(ctx,335,390,47,82,C.blue);H.ellipse(ctx,412,459,35,57,C.blue);});
        H.text(ctx,q,'label','Wet cotton',242,610);});
      H.flow(ctx,q,'heat-loss-left',[[254,382],[80,382]],C.amber);
      H.flow(ctx,q,'heat-loss-right',[[476,382],[620,382]],C.amber);
      H.guide(ctx,q,'risk','Why it can chill you',['Cotton absorbs water.','It can stay wet for a','long time in cold weather.','Wet clothing insulates','less and promotes cooling.','Change into dry layers.','Keep insulation dry.']);
    }
    H.footer(ctx,q,['Material, wind, activity and wetness all matter.',
      'Schematic layers and arrows • not measured heat flow.']);
  });} H.register('survivalClothing',{draw});})();
