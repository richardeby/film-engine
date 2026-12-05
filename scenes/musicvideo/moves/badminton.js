/* scenes/musicvideo/moves/badminton.js [FIGURE move, Codex, 2026-12-04]: Four-beat smash: retreat, cock a racket beside the head, jump, strike on beat three and recover. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[[0,.14,-.16,.18,.6,.8],[.16,-.14,-.12,.23,-.5,.866],[.32,-.14,.17,.23,-.5,.866],[.38,-.14,.19,.23,-.5,.866],[.44,0,.25,.20,0,1],[.5,.17,.13,.21,.25,.968],[.62,.24,-.16,.17,.75,-.66],[.72,.24,-.16,.17,.75,-.66],[.96,.14,-.16,.18,.6,.8],[1,.14,-.16,.18,.6,.8]].map(a=>({u:a[0],x:a[1],y:a[2],z:a[3],ax:a[4],ay:a[5],stop:true}));
  
  
  function body(u,o){const p=F.stand({width:.095,dip:.025,toe:0}),back=U.smooth(U.seg(u,.05,.24))*(1-U.smooth(U.seg(u,.75,.95))),j=.095*Math.sin(Math.PI*U.seg(u,.39,.64))**2;
    p.legL.ik=[.04,F.ANKLE+j,-.095];p.legR.ik=[-.12*back,F.ANKLE+j,.095];
    // The retreat and reset are real lifted steps, with horizontal travel delayed until clear.
    for(const [a,b,from,to] of [[.05,.24,0,-.12],[.75,.95,-.12,0]])if(u>a&&u<b){const t=(u-a)/(b-a);p.legR.ik=[U.lerp(from,to,U.smooth(U.seg(t,.15,.85))),F.ANKLE+.055*Math.sin(Math.PI*t)**2,.095];}
    const follow=U.smooth(U.seg(u,.38,.5))*(1-U.smooth(U.seg(u,.62,.66)));
    p.root.y=.48+j-.02*U.pulse(u,.33,.13);p.root.x=-.035*back;p.spine.lean=.06+.12*follow;p.head.nod=-.20+.35*follow;p.breath=.4;
    Object.assign(p.armR,{ik:['x','y','z'].map(f=>U.track(K,u,f)),elbow:[-1,-.7,2.5],hand:'fist'});Object.assign(p.armL,{swing:.5,spread:.7+.02*U.hash(o.seed||0,17005),bend:.5,hand:'open'});return p;}
  const axis=u=>V.norm([U.track(K,u,'ax'),U.track(K,u,'ay'),0]);
  const ax0=axis(.5),hit=V.add(V.addk(F.solve(body(.5,{})).armR.hand,ax0,.22),[ax0[1]*.023,-ax0[0]*.023,0]);
  F.define('badminton',{
    about:'step back, jump and smash a falling shuttle on beat three',
    beats:4,accent:[.5],hold:[.66,.72],travel:0,views:['front','side'],
    pose(u,o){const p=body(u,o),r=F.solve(p),ax=axis(u),grip=r.armR.hand,head=V.addk(grip,ax,.22);let at,alpha=1,dir;
      const home=V.add(hit,[.35,.55,0]),far=V.add(hit,[1.25,-.80,0]);
      if(u<=.5){const t=U.smooth(u/.5);at=V.lerp(home,hit,t);dir=V.norm(V.sub(hit,home));}
      else if(u<.79){const t=(u-.5)/.29;at=V.lerp(hit,far,t);alpha=1-U.smooth(U.seg(t,.72,1));dir=V.norm(V.sub(far,hit));}
      else{at=V.lerp(far,home,U.smooth(U.seg(u,.79,.95)));alpha=U.smooth(U.seg(u,.95,1));dir=V.norm(V.sub(hit,home));}
      p.props=[{piece:"objBadmintonRacket",at:"handR",o:{component:"badminton-racket",geometry:{"badminton-racket":{type:'badminton_racket',grip,at:head,axis:ax}}}},{piece:"objShuttlecock",at:[0,0,0],o:{component:"badminton-shuttle",geometry:{"badminton-shuttle":{type:'badminton_shuttle',at,alpha,axis:dir}}}}];p.meta={grips:{R:grip},racket:head,ball:at,contact:hit};return p;}
  });
})();
