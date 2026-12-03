/* EXPLAIN.modelsMapTerritory.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'outdated'|'updated',parts,only,except}). Default outdated.
   Parts map/{panel,water,route,start,goal,bridge,caption},
   territory/{panel,water,route,start,goal,closure,caption}, check.
   Entirely invented schematic place: map route is checked against a closure.
   t animates a route-reading dot, not a traveller crossing a blocked bridge. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  function panel(ctx,s,id,x,real,updated){
    H.group(ctx,id,'region',()=>{
      H.paint(ctx,s,'panel','region',(q,hi)=>{if(q)H.box(ctx,x,200,530,325,C.indigo,hi?C.coral:undefined);});
      H.text(ctx,s,'caption',s.labels === false ? (real?'Territory':'Map') : real?'Territory: check it':'Map: selected details',x+265,166,{align:'center'});
      H.paint(ctx,s,'water','region',(q,hi)=>{
        if(!q)return;
        const pts=real?[[x+234,215],[x+258,280],[x+237,356],[x+260,432],[x+234,510]]:[[x+247,215],[x+247,510]];
        H.line(ctx,pts,hi?C.coral:C.blue,32);
      });
      const detour=real||updated;
      const pts=detour?[[x+75,370],[x+160,370],[x+160,245],[x+355,245],[x+355,370],[x+455,370]]:
        [[x+75,370],[x+455,370]];
      H.arrow(ctx,s,'route',pts,{color:C.tealLt,cue:!real});
      H.paint(ctx,s,'crossing','mark',(q,hi)=>{
        if(!q)return;H.line(ctx,[[x+211,231],[x+283,231]],hi?C.coral:C.textDim,4);
        H.line(ctx,[[x+211,259],[x+283,259]],hi?C.coral:C.textDim,4);
      });
      H.badge(ctx,s,'start',x+75,370,'A',C.tealLt);
      H.badge(ctx,s,'goal',x+455,370,'B',C.amber);
      H.paint(ctx,s,real?'closure':'bridge','mark',(q,hi)=>{
        if(!q)return;
        H.line(ctx,[[x+215,355],[x+280,355]],hi?C.coral:C.textDim,4);
        H.line(ctx,[[x+215,385],[x+280,385]],hi?C.coral:C.textDim,4);
        if(real||updated){H.line(ctx,[[x+226,346],[x+268,394]],hi?C.amber:C.coral,7);
          H.line(ctx,[[x+226,394],[x+268,346]],hi?C.amber:C.coral,7);}
      });
      H.text(ctx,s,'status',real?'Bridge closed':updated?'Closure added':'Closure missing',x+265,480,{align:'center',color:real||updated?C.coral:C.textDim});
    });
  }
  H.register('modelsMapTerritory',(ctx,s)=>{
    const mode=s.mode===undefined?'outdated':s.mode;
    if(!['outdated','updated'].includes(mode))return H.error(ctx,s,'mode: outdated or updated');
    H.heading(ctx,s,'The map is not the territory','A useful representation still leaves things out.');
    panel(ctx,s,'map',65,false,mode==='updated');panel(ctx,s,'territory',685,true,true);
    H.annotation(ctx,s,'check',mode==='updated'?'Revise the map when evidence changes.':'Compare the route with current conditions.',640,590,{align:'center'});
    H.note(ctx,s,'Heuristic: the diagram is an invented place, not a real map.\nA missing closure can make an otherwise useful route fail.');
    return {mode};
  });
})();
