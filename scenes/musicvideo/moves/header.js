/* scenes/musicvideo/moves/header.js [FIGURE move, Codex, 2026-12-04]: Four-beat soccer header: arch, forehead strike on beat three, follow through, hold and recover. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[[0,0,0],[.28,-.20,-.12],[.38,-.20,-.12],[.5,.16,.28],[.61,.27,.34],[.72,.27,.34],[.95,0,0],[1,0,0]].map(a=>({u:a[0],lean:a[1],nod:a[2],stop:true}));
  F.PROPS.header_ball={pts:['at'],draw(ctx,it,X,pass){if(pass==='rim'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;F.PROPS.ball.draw(ctx,{at:it.at,r:.065,col:'#e9f2ff',hi:'#ffffff'},X,'fill');
    const q=X.p(V.add(it.at,[.02,.015,.057]));ctx.fillStyle='#516ab0';ctx.beginPath();ctx.arc(q[0],q[1],.021*X.px,0,U.TAU);ctx.fill();ctx.restore();}};
  function body(u,o){const p=F.stand({width:.12,stagger:.07,dip:.025+.016*U.pulse(u,.32,.22),toe:0});p.spine.lean=U.track(K,u,'lean');p.head.nod=U.track(K,u,'nod');p.root.x=.022*U.smooth(U.seg(u,.38,.5))*(1-U.smooth(U.seg(u,.72,.95)));p.breath=.4;
    for(const side of ['L','R'])Object.assign(p['arm'+side],{swing:.35-.5*p.spine.lean,spread:.70,bend:.48+.02*U.hash(o.seed||0,17010),hand:'open'});return p;}
  const normal=[.8,.6,0],r0=F.solve(body(.5,{})),hit=V.addk(r0.head,normal,r0.headR+.065);
  F.define('header',{
    about:'arch back then snap forward into a high ball with the forehead',
    beats:4,accent:[.5],hold:[.62,.72],travel:0,views:['side','3q'],
    pose(u,o){const p=body(u,o);let at,alpha=1;
      const home=V.add(hit,[.85,.50,0]),far=V.add(hit,[2.2,.32,0]);
      if(u<=.5){const t=U.smooth(u/.5);at=V.lerp(home,hit,t);at[1]+=.12*Math.sin(Math.PI*t);}
      else if(u<.80){const t=(u-.5)/.30;at=V.lerp(hit,far,t);at[1]+=.18*Math.sin(Math.PI*t);alpha=1-U.smooth(U.seg(t,.7,1));}
      else {at=V.lerp(far,home,U.smooth(U.seg(u,.80,.95)));alpha=U.smooth(U.seg(u,.95,1));}
      p.props=[{type:'header_ball',at,alpha}];p.meta={ball:at,contact:hit,normal};return p;}
  });
})();
