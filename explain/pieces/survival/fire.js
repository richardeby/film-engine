/* EXPLAIN.survivalFire.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'triangle'|'lay',remove:null|'heat'|'fuel'|'oxygen',lit:false,
   parts,only,except}). Conceptual combustion triangle or small teepee lay.
   Flame t is illustrative; no ignition, fire size, spacing or safety guarantee. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const lay=o.mode==='lay';
    H.header(ctx,q,lay?'Fire lay • small material to larger fuel':'Fire • the combustion triangle',
      lay?'Illustrative teepee lay • keep air gaps':'Heat + fuel + oxygen sustain ordinary combustion');
    if(!lay){
      H.paint(ctx,q,'triangle',()=>H.line(ctx,[[345,229],[126,480],[564,480],[345,229]],C.tealDk,12),'edge');
      [['heat','Heat',345,229],['fuel','Fuel',126,480],['oxygen','Oxygen',564,480]].forEach(([id,label,x,y])=>H.group(ctx,id,()=>{
        H.paint(ctx,q,'node',()=>{H.dot(ctx,x,y,66,H.color(q,id,o.remove===id?C.indigo:C.tealDk));if(o.remove===id)H.line(ctx,[[x-38,y-38],[x+38,y+38]],C.coral,7);},'node');
        H.content(ctx,q,'label',label,x,y+13,{align:'center'});
      }));
      H.paint(ctx,q,'flame',()=>{if(!['heat','fuel','oxygen'].includes(o.remove))H.flame(ctx,345,456,q.t,.75);},'mark');
      H.guide(ctx,q,'principle','Remove a side → fire stops',['Cooling removes heat.','Separating fuel breaks','the fuel supply.','Smothering limits oxygen.','This is a basic model,','not firefighting training.']);
    }else{
      H.paint(ctx,q,'site',()=>H.ellipse(ctx,344,521,269,45,C.ink));
      H.group(ctx,'fuel',()=>{H.paint(ctx,q,'logs',()=>{H.line(ctx,[[160,518],[359,239]],H.color(q,'fuel',C.tealDk),25);H.line(ctx,[[535,518],[359,239]],H.color(q,'fuel',C.tealDk),25);});
        H.text(ctx,q,'label','Larger fuel',88,211);});
      H.group(ctx,'kindling',()=>{H.paint(ctx,q,'twigs',()=>{for(let i=0;i<5;i++)H.line(ctx,[[238+i*55,514],[347+(i-2)*8,360]],H.color(q,'kindling',C.teal),10);});
        H.text(ctx,q,'label','Kindling',70,362);});
      H.group(ctx,'tinder',()=>{H.paint(ctx,q,'bundle',()=>{for(let i=0;i<7;i++)H.line(ctx,[[283+i*18,513],[300+i*12,475+(i%2)*11]],H.color(q,'tinder',C.amber),5);});
        H.text(ctx,q,'label','Tinder',286,604);});
      H.flow(ctx,q,'air-gap',[[595,476],[491,476],[443,497]],C.blueLt);
      if(o.lit===true)H.paint(ctx,q,'flame',()=>H.flame(ctx,348,508,q.t,.6),'mark');
      H.guide(ctx,q,'sequence','Prepare before ignition',['Dry tinder catches first.','Small kindling takes over.','Add larger fuel gradually.','Leave gaps for airflow.','Keep water nearby.','Never leave it unattended.']);
    }
    H.footer(ctx,q,['Only where fires are allowed and conditions are safe.',
      'Drown, stir and check until cold • never burn indoors.']);
  });} H.register('survivalFire',{draw});})();
