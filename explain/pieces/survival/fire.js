/* EXPLAIN.survivalFire.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'triangle'|'lay',remove:null|'heat'|'fuel'|'oxygen',lit:false,
   parts,only,except}). Conceptual combustion triangle or small teepee lay.
   Flame t is illustrative; no ignition, fire size, spacing or safety guarantee. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,F=window.FLAT,C=F.C,K=E.kit,M=E.motion;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const lay=o.mode==='lay';
    const time=q.t;
    if(!lay)q={...q,p:1,t:16};
    const removal=F.smooth(F.seg(time,11.8,13.8));
    H.header(ctx,q,lay?'Fire lay • small material to larger fuel':'Fire • the combustion triangle',
      lay?'Illustrative teepee lay • keep air gaps':'Heat + fuel + oxygen sustain ordinary combustion');
    if(!lay){
      H.paint(ctx,q,'triangle',()=>H.line(ctx,[[345,229],[126,480],[564,480],[345,229]],C.tealDk,12),'edge');
      [['heat','Heat',345,229],['fuel','Fuel',126,480],['oxygen','Oxygen',564,480]].forEach(([id,label,x,y])=>H.group(ctx,id,()=>{
        H.paint(ctx,q,'node',()=>{H.dot(ctx,x,y,66,H.color(q,id,o.remove===id?C.indigo:id==='oxygen'&&!o.remove?F.mixHex(C.tealDk,C.indigo,removal):C.tealDk));if(o.remove===id)H.line(ctx,[[x-38,y-38],[x+38,y+38]],C.coral,7);
          if(id==='oxygen'&&!o.remove&&removal>0)K.path(ctx,{points:[[x-38,y-38],[x+38,y+38]],p:removal,trim:true,stroke:C.coral,width:7});},'node');
        H.content(ctx,q,'label',label,x,y+13,{align:'center'});
      }));
      H.paint(ctx,q,'flame',()=>{if(!['heat','fuel','oxygen'].includes(o.remove)&&removal<1)H.flame(ctx,345,456,q.t,.75*(1-removal));},'mark');
      H.guide(ctx,q,'principle','Remove a side → fire stops',['Cooling removes heat.','Separating fuel breaks','the fuel supply.','Smothering limits oxygen.','This is a basic model,','not firefighting training.']);
      if(!o.remove){
        // Follow the existing triangle, then carry the smothering input from
        // its explanatory row to oxygen. That arrival interrupts combustion.
        const routes=[{start:1.2,end:3.7,path:[[345,229],[126,480]]},
          {start:4.3,end:6.8,path:[[126,480],[564,480]]},
          {start:7.4,end:9.5,path:[[564,480],[345,229]]},
          {start:10.1,end:11.8,path:[[670,396],[650,396],[620,430]]}];
        routes.forEach((leg,i)=>{
          // Nodes contain text, so the pulse traverses only the exposed side.
          const path=i<3?[M.moverPoint(leg.path,.24),M.moverPoint(leg.path,.76)]:leg.path;
          M.mover(ctx,time,{...leg,path});
          M.arrival(ctx,F.seg(time,leg.end,leg.end+.6),{x:[126,564,345,564][i],y:[480,480,229,480][i],r:66});
        });
      }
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
