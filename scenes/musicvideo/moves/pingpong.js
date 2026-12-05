/* scenes/musicvideo/moves/pingpong.js [FIGURE move, Codex, 2026-12-04]: Two-beat forehand rally; every beat connects the paddle face and returning ball. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const K=[[0,.245,-.115,.18],[.16,.25,-.07,.10],[.50,.12,-.16,.25],[.73,.10,-.16,.27],[1,.245,-.115,.18]].map(a=>({u:a[0],x:a[1],y:a[2],z:a[3],stop:true}));
  
  function body(u,o){const t=U.fract(u*2),p=F.stand({width:.12,stagger:.035,dip:.035+.012*U.dip(u,2),toe:0});p.spine.lean=.10;p.spine.twist=.09*Math.sin(T*t);p.head.nod=.18;p.breath=.4;
    Object.assign(p.armR,{ik:['x','y','z'].map(f=>U.track(K,t,f)),elbow:[-.6,-.8,.9],hand:'fist'});Object.assign(p.armL,{swing:.25,spread:.32+.02*U.hash(o.seed||0,17004),bend:.65,hand:'open'});return p;}
  const offset=[.085,.035,0],hit=V.add(V.add(F.solve(body(0,{})).armR.hand,offset),[.022,0,0]);
  const path=[[0,...hit],[.23,.79,.458,hit[2]],[.48,1.12,.63,hit[2]],[.73,.73,.458,hit[2]],[1,...hit]].map(a=>({u:a[0],x:a[1],y:a[2],z:a[3],stop:false}));
  // Linear segments plus an arch give a sharp bounce without dipping through the tabletop.
  function ball(t){let i=0;while(i<3&&t>path[i+1].u)i++;const a=path[i],b=path[i+1],w=(t-a.u)/(b.u-a.u),q=['x','y','z'].map(f=>U.lerp(a[f],b[f],w));q[1]+=.055*Math.sin(Math.PI*w);return q;}
  F.define('pingpong',{
    about:'meet a bouncing table tennis ball with a quick forehand on every beat',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){const p=body(u,o),r=F.solve(p),grip=r.armR.hand,at=V.add(grip,offset),b=ball(U.fract(u*2));
      p.props=[{piece:'objPingPongTable',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.85,.42,0],size:[.85,.04,.64],col:'#2869a1',top:'#42a3be'}}}},
        ...[-.27,.27].map(z=>({piece:'objPingPongTable',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[1.16,.02,z],b:[1.16,.40,z],r:.018,col:'#3e547b'}}}})),
        {piece:'objPingPongPaddle',at:'handR',o:{component:'pingpong-paddle',geometry:{'pingpong-paddle':{type:'pingpong_paddle',grip,at}}}},{piece:'objBall',at:'handR',o:{component:'body',geometry:{'body':{type:'ball',at:b,r:.018,col:'#fff1bd'}}}}];
      p.meta={grips:{R:grip},paddle:at,ball:b,contact:hit};return p;}
  });
})();
