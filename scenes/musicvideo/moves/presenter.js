/* scenes/musicvideo/moves/presenter.js [FIGURE move, Codex, 2026-12-04]: Eight-beat stage pacing.
   Two steps out, a two-step about-face, two back, two to face front. Click each beat. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,PI=Math.PI,W=.075;
  const STATES=[{x:.14,yaw:0},{x:.28,yaw:0},{x:.28,yaw:PI/2},{x:.28,yaw:PI},
    {x:.14,yaw:PI},{x:0,yaw:PI},{x:0,yaw:PI*1.5},{x:0,yaw:PI*2}];
  const foot=(state,sg)=>V.add([state.x,F.ANKLE,0],V.rotY([0,0,sg*W],state.yaw));
  const INITIAL_R=foot(STATES[6],1),INITIAL_L=foot(STATES[7],-1);
  F.define('presenter',{
    about:'pace the stage, step around at each end and click through the talk',
    beats:8,accent:[0,.125,.25,.375,.5,.625,.75,.875],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const t=u>.89?u-1:u;
      let L=INITIAL_L,R=INITIAL_R,yL=0,yR=-PI/2,body=0,lift=0;
      for(let i=0;i<8;i++){
        const end=i/8,start=end-.105;if(t<start)break;
        const w=U.seg(t,start,end),e=U.smooth(U.seg(w,.2,.8)),sg=i%2?-1:1,state=STATES[i];
        const old=sg===1?R:L,target=foot(state,sg),at=V.lerp(old,target,e);
        lift=.075*Math.sin(PI*w)**2;at[1]+=lift;
        const oldYaw=sg===1?yR:yL,yaw=U.lerp(oldYaw,state.yaw,e);
        body=U.lerp(i?STATES[i-1].yaw:0,state.yaw,U.smooth(w));
        if(sg===1){R=at;yR=yaw;}else{L=at;yL=yaw;}
        if(t<end)break;
      }
      const p=F.stand({toe:0,dip:.028});p.root.x=(L[0]+R[0])/2;p.root.z=(L[2]+R[2])/2;p.root.yaw=body;
      p.legL.ik=L.slice();p.legR.ik=R.slice();p.legL.yaw=yL;p.legR.yaw=yR;
      p.spine.lean=.035;p.head.turn=.12*Math.sin(U.TAU*u);p.head.nod=.04+.06*U.dip(u,8);
      p.breath=.4+.02*U.hash(o.seed||0,2304);
      const click=U.dip(u,8),gesture=.5+.5*Math.sin(U.TAU*2*u);
      Object.assign(p.armR,{ik:[.15,-.18-.018*click,.18],elbow:[-.55,-.7,.9],hand:'fist'});
      Object.assign(p.armL,{ik:[.10+.05*gesture,-.20+.10*gesture,-.20-.07*gesture],elbow:[-.55,-.7,-.9],hand:'open'});
      p.props=[{piece:'objClicker',at:'handR',o:{component:'block',geometry:{'block':{type:'block',at:'handR',axis:[0,1,0],len:.045,r:.014,col:'#6350cc',face:'#95f0e2'}}}},
        {piece:'objClicker',at:'handR',o:{component:'detail',geometry:{'detail':{type:'ball',at:['handR',[.014,.018-.005*click,0]],r:.008,col:'#ffce61'}}}}];
      return p;
    }
  });
})();
