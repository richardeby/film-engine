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
  window.SCENE={explain:true,fps:24,duration:20/24,placeCasts:casts,
    draw(ctx,t,frame){
      const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,19)),index=Math.floor(f/2),piece=EX['place'+names[index]];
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
