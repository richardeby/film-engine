/* EXPLAIN.moverCrowd.draw(ctx,V,o) -> FIGURE crowd result {drawn,culled,lite,pairs,n,order}.
   V={ox,oy,s}; o: {people:FIGURE crowd entries,layout:'audience',count:12,seed:1,move:'idle',
   x:640,y:600,height:180,view:angle,facing:1,cast,wardrobe,t,bpm:120,beat,cues,p:1,alpha:1,
   look:'figure',labels:true,label,highlight,parts,only,except,layoutOptions,tilt:.2,dist:0}.
   Thin FIGURE crowd wrapper; full painter for editable parts. Parts: crowd, person-<i>/*.
   Floor shadows belong to each person. Supplied people are never mutated. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FIGURE,H=EX.moversHelpers,P=EX.parts;
  function draw(ctx,V,o={}) {
    const beat=H.beat(o),view=H.view(V,{...o,height:o.height??180});
    let people=o.people||F.crowdLayout(o.layout||'audience',o.seed??1,o.count??12,o.layoutOptions||{});
    if(!o.people)F.crowdMoves(people,{[o.move||'idle']:1},{seed:o.seed??1});
    people=people.map((p,i)=>({...p,i:p.i??i,face:(p.face||0)+(o.facing===-1?Math.PI:0)}));
    const a=typeof o.view==='number'?o.view:o.view==='front'?Math.PI/2:o.view==='3q'?Math.PI/4:0;
    const cam=F.stageCam({...view,angle:a,tilt:o.tilt??.2,dist:o.dist??0});
    const styles=new Map();
    for(const p of people){
      const state=F.crowdState(p,beat,{});if(!state)continue;
      if(state.pair)p.styles=(p.styles||[p.style,p.style]).map((s,i)=>({...H.style(o,s),partScope:H.scope({...o,_scale:V.s},'person-'+p.i+'/'+(i?'b':'a'),'crowd')}));
      styles.set(p.i,{...H.style(o,p.style),partScope:H.scope({...o,_scale:V.s},'person-'+p.i,'crowd')});
    }
    const result=P.part(ctx,'crowd','group',()=>{
      for(const p of people){const state=F.crowdState(p,beat,{});if(!state)continue;
        const v=cam.place(...state.at,state.face,{size:state.size,follow:state.follow,root:state.pose&&state.pose.root});
        if(state.pair)H.pairShadows(ctx,state.pair,state.phase,p.styles,v,state.opts,{turn:v.project?0:state.face});
        else F.drawPartShadow(ctx,state.pose,styles.get(p.i),v);
      }
      return F.drawCrowd(ctx,people,beat,cam,{lod:0,cull:false,shadows:false,
        style:(p,S,v,state)=>state.pair?{...S,shadow:0}:{...styles.get(p.i),alpha:state.alpha??styles.get(p.i).alpha}});
    });
    H.label(ctx,V,o);return result;
  }
  H.register('moverCrowd',{draw,beat:H.beat});
})();
