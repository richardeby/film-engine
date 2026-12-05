/* scenes/musicvideo/moves/forehand.js [FIGURE move, Codex, 2026-12-04]: Four beats: split, shoulder turn, step and low-to-high strike on three, recover. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  

  const K=[[0,.4,.65,.23,0],[.15,-.55,.5,.5,.55],[.3,-.65,.35,.6,.65],[.43,.45,.2,.75,.2],[.5,1.2,.1,.7,-.25],[.65,1.25,.65,.65,-.75],[.76,1.25,.65,.65,-.75],[.98,.4,.65,.23,0],[1,.4,.65,.23,0]];
  const arc=(a,b,u,t0,t1)=>{const t=U.seg(u,t0,t1);return [U.lerp(a,b,s(u,t0,t1)),F.ANKLE+.055*Math.sin(Math.PI*t)**2,-.09];};
  function body(u,o){const k=track(K,u),split=.018*Math.sin(Math.PI*U.seg(u,0,.12))**2,step=env(u,.24,.4,.79,.97),p=F.stand({width:.09,toe:0,dip:.035});
    p.root.y+=split;p.legR.ik[1]+=split;p.legL.ik=u<.24?[0,F.ANKLE+split,-.09]:u<.4?arc(0,.12,u,.24,.4):u<.79?[.12,F.ANKLE,-.09]:arc(.12,0,u,.79,.97);
    p.root.x=.045*step;p.root.y-=.012*step;p.hips.yaw=k[3]*.35;p.spine.twist=k[3]*.65;p.spine.lean=.08;
    Object.assign(p.armR,{swing:k[0],bend:k[1],spread:k[2],hand:'fist'});
    Object.assign(p.armR,{ik:[.17,-.1+.14*s(u,.63,.7),-.12],w:env(u,.52,.64,.76,.94),elbow:[-.3,-.6,1]});
    Object.assign(p.armL,{swing:.4+.5*env(u,.06,.2,.4,.56),bend:.55,spread:.35,hand:'open'});
    p.head.turn=-k[3]*.7;p.head.tilt=.015*(U.hash(o.seed||0,1402)-.5);return p;}
  const axis=u=>V.norm(track([[0,.2,1,.1],[.2,-.5,.1,.8],[.4,.05,-.5,1],[.5,.4,.3,1],[.58,1,.2,0],[.65,.1,.8,-.6],[.76,.1,.8,-.6],[.98,.2,1,.1],[1,.2,1,.1]],u));
  const impact=V.addk(F.solve(body(.5,{})).armR.hand,axis(.5),.26);
  F.define('forehand',{about:'split step, coil, step in and drive the racket low to high',beats:4,accent:[.5],hold:[.7,.76],travel:0,views:['3q','front'],pose(u,o){
    const p=body(u,o),r=F.solve(p),head=V.addk(r.armR.hand,axis(u),.26);let ball,rad=.018;
    if(u<.5){const t=s(u,.08,.5);ball=V.add(impact,[2*(1-t),.16*(1-t),0]);rad*=s(u,.04,.1);}
    else if(u<.72){const t=(u-.5)/.22;ball=V.add(impact,[2.3*t,.25*t,-.5*t]);rad*=1-s(u,.68,.72);}
    else {ball=V.lerp(V.add(impact,[2.3,.25,-.5]),V.add(impact,[2,.16,0]),s(u,.72,.98));rad=.000001;}
    p.props=[{piece:"objTennisRacket",at:"handR",o:{component:"tennisserve-racket",geometry:{"tennisserve-racket":{type:'forehand_racket',grip:'handR',head,normal:[1,0,-.1]}}}},{piece:"objBall",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'ball',at:ball,r:Math.max(.000001,rad),col:'#d7ef42'}}}}];p.meta={grips:{R:r.armR.hand},racketHead:head,ball,strike:.5};return p;
  }});

})();
