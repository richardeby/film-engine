/* scenes/musicvideo/moves/marshmallow.js [FIGURE move, Codex, 2026-12-04]: Sit on a
   log, turn a roasting stick, draw it beside the mouth, blow and bite. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const K=[{u:0,k:0},{u:.375,k:0},{u:.625,k:1},{u:.75,k:1},{u:.875,k:0},{u:1,k:0}].map(k=>({...k,stop:true}));
  function grip(p,r,s,at,hand){const hint=[-.65,-.7,s==='R'?1:-1],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand});}
  F.define('marshmallow',{
    about:'roast and turn a marshmallow, draw it beside the face, blow and take a bite',
    beats:8,accent:[.625,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const k=U.track(K,u,'k'),bite=U.smooth(U.seg(u,.70,.75))*(1-U.smooth(U.seg(u,.9,1))),p=F.stand({x:.12,width:.08,toe:0});
      p.root.x=-.15;p.root.y=.30;p.spine.lean=.13-.08*k;p.head.turn=-.30*k;p.head.nod=.13-.10*k+.045*U.pulse(u,.75,.04);
      p.breath=.4+.04*Math.sin(T*u+U.hash(o.seed||0,2408));const r=F.solve(p);
      const roast=V.add(r.neck,[.18,-.12,-.14]),near=V.add(r.neck,[.27,-.16,-.13]);
      const L=V.lerp(roast,near,k),angle=U.lerp(-.37,2.10,k),d=V.norm([Math.cos(angle),Math.sin(angle),-.25*(1-k)]);
      const tip=V.addk(L,d,.30),R=V.add(V.lerp(r.legR.hip,r.legR.knee,.55),[0,.05,0]);
      grip(p,r,'L',L,'fist');grip(p,r,'R',R,'open');p.armR.fingers=[1,0,0];
      const roll=.012*Math.sin(T*4*u)*(1-k)*(1-.65*bite),m=V.add(tip,[0,roll,roll]);
      p.props=[{piece:"objLogSeat", at:"pelvis", o:{component:"block", geometry:{"block":{type:'block',at:[-.19,.105,0],axis:[0,0,1],len:.40,r:.105,col:'#a45b30',face:'#e9ae56',depth:.08}}}},
        {piece:"objRoastingStick", at:"handL", o:{component:"support", geometry:{"support":{type:'stick',a:V.addk(L,d,-.075),b:tip,r:.005,col:'#d79a50'}}}},
        {piece:"objMarshmallow", at:"handL", o:{component:"block", geometry:{"block":{type:'block',at:m,axis:d,len:.028*(1-.65*bite),r:.024*(1-.65*bite),col:'#f5d49e',face:'#fff2d4'}}}}];
      const fire=[.39,.045,-.21];
      for(const sg of [-1,1])p.props.push({piece:"objCampfire", at:[[0,0,0],"ankleL"][sg<0?0:1], o:{component:"block", geometry:{"block":{type:'block',at:V.add(fire,[0,0,sg*.035]),axis:V.norm([1,0,sg*.4]),len:.16,r:.022,col:'#9d482c',face:'#d78031'}}}});
      for(let j=0;j<3;j++)p.props.push({piece:"objCampfire", at:["ankleL",[0,0,0],[0,0,0]][j], o:{component:"glow", geometry:{"glow":{type:'glow',at:V.add(fire,[(j-1)*.025,.065+.012*Math.sin(T*(4+j)*u+j),0]),r:.085+.01*Math.sin(T*(3+j)*u),a:.8,col:j===1?'#ffdf68':'#ff7632',rim:false}}}});
      p.meta={grips:{R,L},stickTip:tip,food:m};return p;
    }
  });
})();
