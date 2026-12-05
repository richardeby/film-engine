/* scenes/musicvideo/moves/tennisserve.js [FIGURE move, Codex, 2026-12-04]: Four beats: toss, trophy, full-reach strike on three, follow and reset. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  

  const K=[[0,.15,.5,.2, .2,.3,.15,0],[.16,1.1,.7,.3, 2.5,.08,.2,-.18],[.30,2.35,1.35,.4, 2.85,.06,.25,-.22],[.42,2.4,1.35,.35, 1.8,.3,.3,-.15],[.5,2.98,.05,.16, .3,.75,.25,.06],[.63,1.05,1.1,.4, .2,.5,.15,.65],[.76,.4,.65,.25, .2,.3,.15,.4],[.80,.4,.65,.25, .2,.3,.15,.4],[.97,.15,.5,.2, .2,.3,.15,0],[1,.15,.5,.2, .2,.3,.15,0]];
  function body(u,o){const k=track(K,u),p=F.stand({width:.085,stagger:-.055,toe:0,dip:.018+.035*env(u,.15,.32,.42,.5)});
    p.spine.twist=-k[6];p.spine.lean=-.13*env(u,.18,.32,.42,.5)+.14*env(u,.5,.61,.8,.97);
    p.head.nod=-.35*env(u,.1,.22,.5,.65);p.head.tilt=.015*(U.hash(o.seed||0,1401)-.5);
    Object.assign(p.armR,{swing:k[0],bend:k[1],spread:k[2]+.7*env(u,.1,.18,.27,.34),hand:'fist'});
    Object.assign(p.armL,{swing:k[3],bend:k[4],spread:k[5],hand:'open'});return p;}
  // Rotate through angles: opposite racket directions must not lerp through zero.
  const axis=u=>{const a=track([[0,.1],[.30,-2.897],[.42,-2.85],[.5,.1194],[.63,3.02],[.76,3.02],[.80,3.02],[.97,.1],[1,.1]],u)[0];return [Math.sin(a),Math.cos(a),0];};
  const toss=F.solve(body(.18,{})).armL.hand,impact=V.addk(F.solve(body(.5,{})).armR.hand,axis(.5),.26);
  F.define('tennisserve',{about:'toss high, load the trophy and serve at full reach on beat three',beats:4,accent:[.5],hold:[.76,.8],travel:0,views:['3q','back-3q'],pose(u,o){
    const p=body(u,o),r=F.solve(p),head=V.addk(r.armR.hand,axis(u),.26);let ball,rad=.018;
    if(u<.18)ball=r.armL.hand;
    else if(u<=.5){const t=(u-.18)/.32;ball=V.lerp(toss,impact,t);ball[1]+=.53*4*t*(1-t);}
    else if(u<.7){const t=(u-.5)/.2;ball=V.add(impact,[2.2*t,-.8*t,0]);rad*=1-s(u,.66,.7);}
    else {ball=V.lerp(V.add(impact,[2.2,-.8,0]),r.armL.hand,s(u,.7,.86));rad*=s(u,.9,.98);}
    p.props=[{piece:"objTennisRacket",at:"handR",o:{component:"tennisserve-racket",geometry:{"tennisserve-racket":{type:'tennisserve_racket',grip:'handR',head,normal:[0,0,1]}}}}, {piece:"objBall",at:"handL",o:{component:"body",geometry:{"body":{type:'ball',at:ball,r:Math.max(.000001,rad),col:'#d7ef42'}}}}];
    p.meta={grips:{R:r.armR.hand},racketHead:head,ball,strike:.5};return p;
  }});

})();
