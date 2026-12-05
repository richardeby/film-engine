/* scenes/musicvideo/moves/darts.js [FIGURE move, Codex, 2026-12-04]: Four beats: set beside the eye, draw forearm back, release on three, hold then reload. opts: seed. */
// Shared objects switch: legacy nested arrow painter retained for perspective identity.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};

  F.PROPS.darts_dart={pts:['tail','tip'],draw(ctx,it,X,pass){if(pass!=='fill'||it.alpha<=0)return;ctx.save();ctx.globalAlpha*=it.alpha;F.PROPS.arrow.draw(ctx,it,X,pass);ctx.restore();}};
  // FK fixes the upper arm and elbow throughout the aiming and release window.
  function body(u,o){const bend=track([[0,1.35],[.25,1.35],[.4,1.55],[.5,.5],[.62,.18],[.72,.18],[.87,1.35],[1,1.35]],u)[0],p=F.stand({width:.075,stagger:.065,toe:0,dip:.012});
    Object.assign(p.armR,{swing:1.65,spread:.48,bend,hand:'fist'});Object.assign(p.armL,{swing:.16,spread:.12,bend:.6,hand:'open'});
    p.head.turn=.08;p.head.tilt=.012*(U.hash(o.seed||0,1412)-.5);return p;}
  const release=F.solve(body(.5,{})).armR.hand;
  F.define('darts',{about:'aim beside the eye, keep the elbow still and release on beat three',beats:4,accent:[.5],hold:[.62,.72],travel:0,views:['side','front'],pose(u,o){const p=body(u,o),r=F.solve(p);let tail=r.armR.hand,scale=1;
    if(u>=.5&&u<.76){const t=(u-.5)/.26;tail=V.add(release,[2.1*t,-.08*t*t,0]);scale=1-s(u,.71,.76);}
    else if(u>=.76){tail=V.lerp(V.add(release,[2.1,-.08,0]),r.armR.hand,s(u,.76,.87));scale=s(u,.88,.95);}
    p.props=[{type:'darts_dart',alpha:scale,tail,tip:V.add(tail,[.11,0,0]),col:'#d4e5f1',fletch:'#fc635b'}];p.meta={grips:{R:r.armR.hand},dartTail:tail,release:.5};return p;
  }});

})();
