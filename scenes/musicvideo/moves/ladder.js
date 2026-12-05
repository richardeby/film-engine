/* scenes/musicvideo/moves/ladder.js [FIGURE move, Codex, 2026-12-04]: Climb in place.
   Repeating rungs descend one spacing per beat; fixed grips ride their rung. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v,D=.14,YAW=-Math.PI/2,PLANE=.26;
  function rung(u,offset,base){
    const v=U.fract(2*u+offset);
    const lift=U.smooth(U.seg(v,.5,1));
    return {y:base-2*D*v+2*D*lift,air:Math.sin(Math.PI*U.seg(v,.5,1))**2};
  }
  F.define('ladder',{
    about:'climb alternating rungs as the ladder scrolls one rung down each beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.y=.56+.012*Math.cos(U.TAU*4*u);p.root.yaw=YAW;
      p.spine.lean=.12;p.head.nod=-.18;p.breath=.35+.025*U.hash(o.seed||0,906);
      const r=F.solve(p),grips={},pedals={};
      // The ladder plane is left of the chest, with rails beyond the grip widths.
      for(const [s,z,off] of [['R',.10,0],['L',-.10,.5]]){
        const h=rung(u,off,.99),f=rung(u,off+.5,.29);
        const at=V.rotY([PLANE-.07*h.air,h.y,z],YAW),hint=[-.7,-.4,s==='R'?.8:-.8];
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(hint,r.yawC));
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});grips[s]=at;
        const sole=V.rotY([PLANE-.07*f.air,f.y+.009,z],YAW);pedals[s]=sole;
        const ankle=V.rotY(F.footAt(PLANE-.07*f.air,z,.45,'ball'),YAW);ankle[1]+=f.y+.009;
        Object.assign(p['leg'+s],{ik:ankle,yaw:YAW,toe:0,foot:.45,knee:[.45,0,s==='R'?1:-1]});
      }
      p.props=[];
      const pt=(x,y,z)=>V.rotY([x,y,z],YAW);
      for(const z of [-.23,.23])p.props.push({piece:"objLadder", at:[[0,0,0],"ankleR"][z<0?0:1], o:{component:"support", geometry:{"support":{type:'bar',a:pt(PLANE,.025,z),b:pt(PLANE,1.35,z),r:.013,col:'#58758b'}}}});
      for(let i=-1;i<11;i++){
        const y=i*D-D*U.fract(4*u)+.01,fade=U.smooth(U.seg(y,0,.07))*(1-U.smooth(U.seg(y,1.25,1.34)));
        if(fade>0)p.props.push({piece:"objLadder", at:[[0,0,0],"ankleL","ankleL","ankleL","ankleL","handL","handL","handL",[0,0,0],[0,0,0]][Math.min(9,Math.max(0,i))], o:{component:"support", geometry:{"support":{type:'bar',a:pt(PLANE,y,-.23),b:pt(PLANE,y,.23),r:.009*fade,col:'#a1c7ce'}}}});
      }
      p.meta={grips,pedals};return p;
    }
  });
})();
