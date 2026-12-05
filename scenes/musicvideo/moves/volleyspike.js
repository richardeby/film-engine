/* scenes/musicvideo/moves/volleyspike.js [FIGURE move, Codex, 2026-12-04]: Four beats: two approach steps, two-foot takeoff, beat-three hit, quiet two-foot landing and reset. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};

  const arc=(a,b,u,a0,b0,z)=>{const t=U.seg(u,a0,b0);return [U.lerp(a,b,s(u,a0,b0)),F.ANKLE+.055*Math.sin(Math.PI*t)**2,z];};
  function body(u,o){const prep=env(u,.14,.29,.34,.43),jump=.20*Math.sin(Math.PI*U.seg(u,.34,.66))**2,p=F.stand({width:.085,toe:0,dip:.02+.055*prep+.045*U.bump(u,.69,.05)});
    const shift=env(u,0,.3,.81,1);p.root.x=.14*shift;p.root.y+=jump;p.spine.lean=.16*prep+.08*env(u,.5,.6,.8,.98);
    for(const [key,z,start,end] of [['legR',.085,.02,.16],['legL',-.085,.16,.3]]){
      let a=u<start?[0,F.ANKLE,z]:u<end?arc(0,.14,u,start,end,z):u<.81?[.14,F.ANKLE,z]:arc(.14,0,u,.81,1,z);a[1]+=jump;p[key].ik=a;
    }
    const k=track([[0,.3,.4,.3],[.28,-1.05,.2,-1.05],[.42,2.55,.85,2.9],[.5,2.95,.06,2.65],[.59,1.5,.25,1.2],[.72,.2,.4,.2],[.8,.2,.4,.2],[1,.3,.4,.3]],u);
    Object.assign(p.armR,{swing:k[0],bend:k[1],spread:.42,hand:'open',fingers:[.6,-.8,.1]});
    Object.assign(p.armL,{swing:k[2],bend:.15,spread:.32,hand:'open'});p.head.nod=-.22*env(u,.1,.3,.5,.65);p.head.tilt=.015*(U.hash(o.seed||0,1403)-.5);return p;}
  const hit=V.add(F.solve(body(.5,{})).armR.hand,[.06,-.04,0]);
  F.define('volleyspike',{about:'approach, jump from two feet, spike high and land softly on both feet',beats:4,accent:[.5],hold:[.74,.8],travel:0,views:['side','front'],pose(u,o){
    const p=body(u,o);let ball,rad=.053;
    if(u<=.5){const t=U.seg(u,0,.5);ball=V.add(hit,[.55*(1-t),.35*Math.sin(Math.PI*t),0]);}
    else if(u<.73){const t=(u-.5)/.23;ball=V.add(hit,[1.4*t,-(hit[1]-.06)*t,0]);rad*=1-s(u,.69,.73);}
    else {ball=V.lerp([hit[0]+1.4,.06,hit[2]],V.add(hit,[.55,0,0]),s(u,.73,.94));rad*=s(u,.94,1);}
    p.props=[{piece:'objBall',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'ball',at:ball,r:Math.max(.000001,rad),col:'#ffcc48',hi:'#fff0a0'}}}}];p.meta={ball,strike:.5};return p;
  }});

})();
