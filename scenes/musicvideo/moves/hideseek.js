/* scenes/musicvideo/moves/hideseek.js [FIGURE move, Codex, 2026-12-04]: Count into
   the forearms at a far-side tree, step round, cup the mouth and call, step back.
   Three steps each way preserve every planted foot's facing. opts: seed, t. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,PI=Math.PI;
  const HOME=-PI/2,CENTER=[0,0,-.08],W=.075;
  const at=(s,yaw)=>V.add(CENTER,V.rotY([0,F.ANKLE,s*W],yaw));
  const steps=[{a:.375,b:.458333,y:-PI/6,s:1},{a:.458333,b:.541667,y:PI/6,s:-1},{a:.541667,b:.625,y:PI/2,s:1},
    {a:.75,b:.833333,y:PI/6,s:-1},{a:.833333,b:.916667,y:-PI/6,s:1},{a:.916667,b:1,y:HOME,s:-1}];
  F.define('hideseek',{
    about:'cover the eyes at a tree, turn around and cup the hands to call',
    beats:8,accent:[0,.125,.25,.625],hold:[.625,.75],travel:0,views:['3q','front'],
    pose(u,o){
      let yL=HOME,yR=-PI/6,body=HOME,L=at(-1,yL),R=at(1,yR),lift=0;
      for(const st of steps){
        if(u<st.a)break;
        const w=U.seg(u,st.a,st.b),e=U.smooth(U.seg(w,.18,.82)),old=st.s===1?yR:yL;
        const yaw=U.lerp(old,st.y,e),q=at(st.s,yaw);q[1]+=.075*Math.sin(PI*w)**2;
        body=U.lerp(body,st.y,U.smooth(w));
        if(st.s===1){yR=yaw;R=q;}else{yL=yaw;L=q;}
        lift=.075*Math.sin(PI*w)**2;if(u<st.b)break;
      }
      const count=1-U.smooth(U.seg(u,.30,.43))*(1-U.smooth(U.seg(u,.79,1)));
      const call=U.smooth(U.seg(u,.50,.625))*(1-U.smooth(U.seg(u,.75,.86)));
      const p=F.stand({toe:0}),bounce=.006*count*U.dip(u,8);
      p.root.x=(L[0]+R[0])*.5;p.root.z=(L[2]+R[2])*.5;p.root.y=.481-bounce-.04*lift;p.root.yaw=body;
      p.legL.ik=L;p.legR.ik=R;p.legL.yaw=yL;p.legR.yaw=yR;
      p.spine.lean=.27*count+.06*call;p.head.nod=.25*count-.12*call;
      p.breath=.38+.10*call*Math.sin((o.t===undefined?U.TAU*u*8:o.t*4))+.025*U.hash(o.seed||0,2208);
      for(const [key,s] of [['armL',-1],['armR',1]]){
        const rest=[.06,-.26,s*.14],cover=s<0?[.14,.10,.06]:[.14,.03,.12],mouth=[.11,.075,s*.15];
        p[key].ik=V.lerp(V.lerp(rest,cover,count),mouth,call);p[key].hand='open';
        p[key].elbow=s<0?V.lerp([-.55,-.5,-.8],[1,0,-.6],count):[-.55,-.5,.8];p[key].fingers=[.2,.1,-s];
      }
      // A slim tree just ahead on the left meets the counting forearm. Keep the
      // scenery behind the body in both views, including the front-view contact.
      // The compact crown's lowest edge stays above the entire head silhouette.
      p.props=[{piece:"objTree",at:"ankleL",o:{component:"support",geometry:{"support":{type:'stick',a:[.04,.03,-.31],b:[.04,1.10,-.31],r:.03,depth:.42,col:'#b86b40'}}}},
        {piece:"objTree",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:[.04,1.14,-.32],r:.10,depth:.42,col:'#23bd82'}}}},
        {piece:"objTree",at:[0,0,0],o:{component:"detail",geometry:{"detail":{type:'ball',at:[-.005,1.19,-.32],r:.065,depth:.42,col:'#39d59a'}}}},
        {piece:"objTree",at:[0,0,0],o:{component:"detail",geometry:{"detail":{type:'ball',at:[.085,1.19,-.33],r:.065,depth:.42,col:'#66e1a1'}}}}];return p;
    }
  });
})();
