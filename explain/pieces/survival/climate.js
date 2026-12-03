/* EXPLAIN.survivalClimate.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'bands'|'examples',parts,only,except}). Uses mapWorld.regions and
   mapProject.fit/forward from maps (110m Natural Earth). V is design pixels,
   NOT map radians. Latitude zones at +/-23.44 and +/-66.56 degrees are thermal
   context, NOT measured climate/Koppen boundaries. Four example points only.
   t pulses an example marker; geography never moves. See FACTS-SURVIVAL.md. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  const examples=[['sahara','1 • Sahara',[13,25],'Hot desert example'],
    ['amazon','2 • Amazon',[-62,-3],'Humid tropical example'],
    ['europe','3 • Central Europe',[10,50],'Temperate example'],
    ['greenland','4 • Greenland',[-40,75],'Polar example']];
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const ex=o.mode==='examples',rect=[48,178,800,400],mo={projection:'equirectangular',centralMeridian:0,rect,resolution:'110m',p:1};
    H.header(ctx,q,'World climates • broad geographic context',ex?
      'Selected environments • points are examples, not areas':
      'Simplified latitude zones • not a climate-boundary map');
    if(!E.mapWorld||!E.mapProject){H.text(ctx,q,'missing-map','Maps pack required: mapWorld + mapProject',48,360,{color:C.coral});return;}
    const mv=E.mapProject.fit([-180,-90,180,90],rect,mo),rows=E.mapWorld.regions(mv,mo);
    const xy=p=>E.mapProject.forward(p,mv,mo),yy=lat=>mv.oy-lat*Math.PI/180*mv.s;
    H.group(ctx,'world',()=>{
      H.paint(ctx,q,'ocean',()=>H.box(ctx,...rect,C.ink,0));
      H.paint(ctx,q,'land',()=>{ctx.fillStyle=H.color(q,'land',C.tealDk);for(const row of rows){ctx.beginPath();for(const ring of row.path){F.line(ctx,ring);ctx.closePath();}ctx.fill('evenodd');}});
    });
    if(!ex){
      [['polar',C.blueLt,[[66.56,90],[-90,-66.56]],'Polar',245],
        ['temperate',C.blue,[[23.44,66.56],[-66.56,-23.44]],'Temperate',354],
        ['tropical',C.teal,[[-23.44,23.44]],'Tropical',463]].forEach(([id,col,ranges,label,y])=>H.group(ctx,id,()=>{
          ranges.forEach(([lo,hi],i)=>H.paint(ctx,q,ranges.length===1?'belt':i?'south':'north',()=>{ctx.globalAlpha*=.43;H.box(ctx,rect[0],yy(hi),rect[2],yy(lo)-yy(hi),H.color(q,id,col),0);}));
          H.paint(ctx,q,'swatch',()=>H.box(ctx,898,y-28,28,28,H.color(q,id,col),3),'mark');
          H.content(ctx,q,'label',label,943,y);
        }));
      H.paint(ctx,q,'boundaries',()=>{for(const lat of [-66.56,-23.44,0,23.44,66.56])H.line(ctx,[[48,yy(lat)],[848,yy(lat)]],lat===0?C.amber:C.blueLt,lat===0?2:1,[6,7]);},'axis');
      H.content(ctx,q,'equator','Equator',59,yy(0)-10,{color:C.amberCore});
      H.text(ctx,q,'angles','±23.44° / ±66.56°',894,565,{color:C.textDim});
    }else{
      examples.forEach(([id,label,p,sub],i)=>H.group(ctx,id,()=>{
        const at=xy(p);
        H.paint(ctx,q,'pin',()=>{H.dot(ctx,...at,23+Math.sin(q.t*2+i),H.color(q,id,C.coral));H.line(ctx,[[at[0],at[1]+24],[at[0],at[1]+36]],C.coral,4);},'mark');
        H.content(ctx,q,'number',String(i+1),at[0],at[1]+13,{align:'center'});
        H.content(ctx,q,'name',label,889,214+i*97);
        // Detail is two lines to preserve 36 px labels in this narrow legend.
        const words=sub.split(' ');H.content(ctx,q,'type',words.slice(0,-1).join(' '),889,252+i*97,{color:C.textDim});
      }));
    }
    H.text(ctx,q,'map-source','Natural Earth land • equirectangular projection',48,603,{color:C.textDim});
    H.footer(ctx,q,['Rainfall, elevation and currents change local climates.',
      'Zones do not predict today’s weather or survival risk.']);
  });} H.register('survivalClimate',{draw,examples});})();
