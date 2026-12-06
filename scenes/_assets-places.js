/* Places review: 20 stills, day then night. Optional dependencies are loaded by
   the caller, never by this scene. FLAT cast look is the mover default. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT;
  const names=['Scrapyard','Street','Kitchen','Classroom','Gym','Stage','Office','Lab','Livingroom','Warehouse'];
  // Authored floor marks only. Small casts leave the place and its work readable.
  const casts=[
    [{mark:'sorting',cast:'builder',move:'sortline',view:'front',beat:1},{mark:'scale',cast:'grandpa',move:'idle'}],
    [{mark:'shop',cast:'student',move:'idle'},{mark:'bench',cast:'grandpa',move:'idle'},{mark:'left',cast:'runner',move:'idle'}],
    [{mark:'counter',cast:'cook',move:'stirpot',beat:1.3},{mark:'left',cast:'grandpa',move:'idle'}],
    [{mark:'teacher',cast:'scientist',move:'talkhands'},{mark:'left',cast:'student',move:'idle'},{mark:'right',cast:'kid1',move:'idle'}],
    [{mark:'center',cast:'runner',move:'squat',view:'side',beat:.56},{mark:'rack',cast:'builder',move:'idle'}],
    [{mark:'microphone',cast:'dj',move:'talkhands'},{mark:'wing',cast:'student',move:'idle'}],
    [{mark:'desk',cast:'student',move:'idle'},{mark:'meeting',cast:'grandpa',move:'talkhands'}],
    [{mark:'bench',cast:'scientist',move:'idle'},{mark:'hood',cast:'nurse',move:'idle'}],
    [{mark:'sofa',cast:'grandpa',move:'idle'},{mark:'window',cast:'kid2',move:'idle'}],
    [{mark:'jack',cast:'builder',move:'idle'},{mark:'loading',cast:'cook',move:'idle'}]
  ];
  // Appended batches a-g: day/night pairs, preserving original frames 0-19.
  names.push("CodeWorld","CircuitCity","Dreamscape","PixelWorld","ShipBridge","CargoBay","AlienWorld","MoonBase","Swamp","Desert","Waterfall","SnowPass","BigBen","Liberty","GrandCanyon","DevilsTower","Eiffel","Pyramids","Colosseum","GoldenGate","Casino","ThemePark","ResortPool","CruiseDeck","Factory","Hospital","Airport","TvStudio");
  casts.push(
    [{"mark":"terminal","cast":"student","move":"idle"},{"mark":"arch","cast":"grandpa","move":"idle"}],
    [{"mark":"chip","cast":"scientist","move":"idle"},{"mark":"socket","cast":"student","move":"idle"}],
    [{"mark":"stairs","cast":"builder","move":"idle"},{"mark":"door","cast":"grandpa","move":"idle"}],
    [{"mark":"platform","cast":"runner","move":"idle"},{"mark":"hill","cast":"student","move":"idle"}],
    [{"mark":"helm","cast":"grandpa","move":"idle"},{"mark":"chair","cast":"grandpa","move":"idle"}],
    [{"mark":"airlock","cast":"nurse","move":"idle"},{"mark":"crates","cast":"student","move":"idle"}],
    [{"mark":"crystal","cast":"cook","move":"idle"},{"mark":"pool","cast":"grandpa","move":"idle"}],
    [{"mark":"hatch","cast":"student","move":"idle"},{"mark":"lander","cast":"student","move":"idle"}],
    [{"mark":"boardwalk","cast":"scientist","move":"idle"},{"mark":"dock","cast":"grandpa","move":"idle"}],
    [{"mark":"dune","cast":"builder","move":"idle"},{"mark":"cactus","cast":"student","move":"idle"}],
    [{"mark":"ledge","cast":"runner","move":"idle"},{"mark":"pool","cast":"grandpa","move":"idle"}],
    [{"mark":"trail","cast":"grandpa","move":"idle"},{"mark":"signpost","cast":"student","move":"idle"}],
    [{"mark":"railing","cast":"nurse","move":"idle"},{"mark":"lamp","cast":"grandpa","move":"idle"}],
    [{"mark":"plaza","cast":"cook","move":"idle"},{"mark":"railing","cast":"student","move":"idle"}],
    [{"mark":"overlook","cast":"student","move":"idle"},{"mark":"railing","cast":"grandpa","move":"idle"}],
    [{"mark":"trail","cast":"scientist","move":"idle"},{"mark":"boulders","cast":"student","move":"idle"}],
    [{"mark":"path","cast":"builder","move":"idle"},{"mark":"lawn","cast":"grandpa","move":"idle"}],
    [{"mark":"plateau","cast":"runner","move":"idle"},{"mark":"stones","cast":"student","move":"idle"}],
    [{"mark":"plaza","cast":"grandpa","move":"idle"},{"mark":"arch","cast":"grandpa","move":"idle"}],
    [{"mark":"path","cast":"nurse","move":"idle"},{"mark":"overlook","cast":"student","move":"idle"}],
    [{"mark":"slots","cast":"cook","move":"idle"},{"mark":"table","cast":"grandpa","move":"idle"}],
    [{"mark":"booth","cast":"student","move":"idle"},{"mark":"gate","cast":"student","move":"idle"}],
    [{"mark":"pool","cast":"scientist","move":"idle"},{"mark":"loungers","cast":"grandpa","move":"idle"}],
    [{"mark":"railing","cast":"builder","move":"idle"},{"mark":"chairs","cast":"student","move":"idle"}],
    [{"mark":"line","cast":"runner","move":"idle"},{"mark":"robot","cast":"grandpa","move":"idle"}],
    [{"mark":"bed","cast":"grandpa","move":"idle"},{"mark":"monitor","cast":"student","move":"idle"}],
    [{"mark":"gate","cast":"nurse","move":"idle"},{"mark":"seats","cast":"grandpa","move":"idle"}],
    [{"mark":"desk","cast":"cook","move":"idle"},{"mark":"camera","cast":"student","move":"idle"}]
  );
  window.SCENE={explain:true,fps:24,duration:names.length*2/24,placeCasts:casts,
    draw(ctx,t,frame){
      const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,names.length*2-1)),index=Math.floor(f/2),piece=EX['place'+names[index]];
      const V={ox:0,oy:0,s:1},o={p:1,t:1.25,time:f%2?'night':'day',seed:42,labels:false};
      F.ground(ctx,1280,720,o.t,{top:piece.palettes[o.time].far,bottom:piece.palettes[o.time].floor,motes:{n:0,seed:42}});
      piece.draw(ctx,V,Object.assign({},o,{layer:'back'}));
      if(window.FIGURE&&EX.mover){
        const figure=window.FIGURE,marks=piece.marks(V,o);
        casts[index].map((a,i)=>({a,m:marks[a.mark],i})).sort((a,b)=>b.m.depth-a.m.depth).forEach(({a,m,i})=>{
          if(!figure.CAST[a.cast])throw new Error('Places showcase needs cast '+a.cast);
          const move=figure.moves[a.move]?a.move:'idle';
          EX.mover.draw(ctx,V,{x:m.x,y:m.y,height:m.height,facing:m.facing,
            cast:a.cast,move,view:a.view||'3q',t:o.t,beat:a.beat===undefined?o.t*1.4+i*.37:a.beat,
            seed:42+index*7+i,p:1,labels:false});
        });
      }
      piece.draw(ctx,V,Object.assign({},o,{layer:'front'}));
    }
  };
})();
