/* scenes/musicvideo/moves/skateboard.js [FIGURE move, Codex, 2026-12-04]: Four beats: one stationary push contact, recover to deck, coast, small beat-four ollie. Travels .8 per cycle. opts: seed. 
   Objects-pack switch: board kept private for legacy cross-cycle travel. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  const DECK=.06,TRAVEL=.8;
  
  F.define('skateboard',{about:'push once, bring both feet aboard and pop a small ollie on beat four',beats:4,accent:[.25,.75],hold:null,travel:TRAVEL,views:['3q','side'],pose(u,o){
    const x=TRAVEL*u,jump=.11*Math.sin(Math.PI*U.seg(u,.63,.87))**2,push=env(u,.02,.11,.26,.43),p=F.stand({toe:0,dip:.02});
    p.root.x=x;p.root.y=.50-.052*push-.04*U.bump(u,.59,.08)-.035*U.bump(u,.89,.055)+jump;p.root.yaw=-1.2;
    p.spine.lean=.12;p.spine.side=.06*push;p.head.turn=.6;p.head.tilt=.015*(U.hash(o.seed||0,1405)-.5);
    p.legR.ik=[x+.12,F.ANKLE+DECK+jump,0];p.legR.yaw=-1.2;
    const aboard=[x-.12,F.ANKLE+DECK+jump,0],floor=[.13,F.ANKLE,-.17];
    let foot=aboard;
    if(u>=.02&&u<.11){const t=U.seg(u,.02,.11);foot=V.lerp(aboard,floor,s(u,.02,.11));foot[1]+=.055*Math.sin(Math.PI*t)**2;}
    else if(u>=.11&&u<=.26)foot=floor;
    else if(u>.26&&u<.43){const t=U.seg(u,.26,.43);foot=V.lerp(floor,aboard,s(u,.26,.43));foot[1]+=.085*Math.sin(Math.PI*t)**2;}
    p.legL.ik=foot;p.legL.yaw=-1.2+1.2*env(u,.03,.085,.3,.4);
    for(const [key,sign] of [['armL',-1],['armR',1]])Object.assign(p[key],{swing:.15+sign*.15*push,spread:.65+.18*jump/.11,bend:.25,hand:'open'});
    p.props=[{piece:"objSkateboard",at:"ankleR",o:{component:"skateboard-board",geometry:{["skateboard-board"]:{type:'skateboard_board',at:[x,.052+jump,0]}}}}];p.meta={deckY:DECK+jump,pushFoot:floor,boardX:x};return p;
  }});

})();
