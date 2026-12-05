/* scenes/musicvideo/moves/jumprope.js [FIGURE move, Codex, 2026-12-04]: One-beat skipping loop.
   A depth-sorted rope circle clears the airborne soles on beat one; wrists circle, elbows stay in. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,N=40;
  // Flatten the bottom of the U so it clears BOTH shoe widths, not just the gap between them.
  const arc=Array.from({length:N+1},(_,i)=>i===0||i===N?0:Math.sin(Math.PI*i/N)**.25);
  F.define('jumprope',{
    about:'small springy hops while a rope circles overhead and beneath the lifted feet',
    beats:1,accent:[0],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const hop=U.pulse(u,0,.23),land=U.pulse(u,.25,.16),a=.97+.06*U.hash(o.seed||0,10008),theta=T*u;
      const p=F.stand({width:.065,toe:0,dip:.013+.025*land});p.root.y+=.065*a*hop;
      p.spine.lean=.025;p.head.nod=.06+.06*land;p.breath=.45;
      for(const [s,sg] of [['L',-1],['R',1]]){
        const pitch=.25,ank=F.footAt(F.BONES.ball,sg*.065,pitch,'ball');ank[1]+=.085*a*hop;
        Object.assign(p['leg'+s],{ik:ank,foot:pitch});
        Object.assign(p['arm'+s],{ik:[.035+.012*Math.sin(theta),-.205+.012*Math.cos(theta),sg*.23],elbow:[-.6,-1,sg*.6],hand:'fist'});
      }
      const r=F.solve(p),L=r.armL.hand,R=r.armR.hand,points=[];
      for(let i=0;i<=N;i++){
        const v=i/N,s=arc[i],q=V.lerp(L,R,v);
        q[0]+=s*(.55*Math.sin(theta)-.10*(1-Math.cos(theta)));
        q[1]-=.60*s*Math.cos(theta);points.push(q);
      }
      // Each short segment gets its own true depth, including behind the head at the top.
      p.props=[];
      for(let i=0;i<N;i++)p.props.push({piece:"objJumpRope", at:["handL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleL","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR","ankleR"][i], o:{component:"support", geometry:{"support":{type:'stick',a:points[i],b:points[i+1],r:.0035,col:'#edb855',shine:false}}}});
      for(const hand of [L,R])p.props.push({piece:"objJumpRope", at:["handL","handR"][hand===L?0:1], o:{component:"support", geometry:{"support":{type:'stick',a:V.add(hand,[0,0,-.024]),b:V.add(hand,[0,0,.024]),r:.010,col:'#e96a94'}}}});
      p.meta={grips:{L,R},rope:points,under:0};return p;
    }
  });
})();
