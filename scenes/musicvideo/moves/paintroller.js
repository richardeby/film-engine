/* scenes/musicvideo/moves/paintroller.js [FIGURE move, Codex, 2026-12-04]: Four-beat roller painting.
   Two long strokes on the left wall; a fresh band grows with the first pass and resets on return. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  F.define('paintroller',{
    about:'roll long strokes up a left-side wall, leaving a growing stripe of colour',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const k=.5-.5*Math.cos(2*T*u),theta=-.50+1.60*k,axis=[0,Math.sin(theta),-Math.cos(theta)];
      const p=F.stand({toe:0,width:.085,dip:.012+.016*(1-k)});
      p.spine.lean=.05;p.spine.twist=-.22;p.spine.side=-.03*k;p.head.turn=-.5;p.head.nod=.22-.43*k;
      p.breath=.4+.025*U.hash(o.seed||0,10011);
      const L=[.18,.61+.08*k,-.308+.36*Math.cos(theta)],roller=V.addk(L,axis,.36),r=F.solve(p),h=[-.5,-.8,-.9];
      const q=F.ik(r.armL.sh,L,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
      Object.assign(p.armL,{ik:V.addk(L,V.norm(V.sub(q.mid,L)),F.HAND),from:'floor',elbow:h,hand:'fist'});
      p.armR.hand='open';p.armR.swing=-.08;p.armR.bend=.3;
      const low=.61+.36*Math.sin(-.5),high=.69+.36*Math.sin(1.1);
      // The bottom follows the last return pass during reset, so no paint jumps at the seam.
      const grow=u<.25?roller[1]-low:high-low,reset=U.smooth(U.seg(u,.88,1)),height=.064+grow*(1-reset);
      p.props=[{piece:"objWall", at:[0,0,0], o:{component:"body", geometry:{"body":{type:'box',at:[.16,.575,-.365],size:[.74,1.15,.04],col:'#537d9f',top:'#77b4c7'}}}},
        {piece:"objWall", at:[0,0,0], o:{component:"body", geometry:{"body":{type:'box',at:[.18,low-.032+height/2,-.342],size:[.274,height,.004],col:'#df6d9d',top:'#f4a2c2'}}}},
        {piece:"objPaintRoller", at:"handL", o:{component:"shaft", geometry:{"shaft":{type:'stick',a:V.addk(L,axis,-.035),b:V.addk(L,axis,.30),r:.006,col:'#b6d5dc'}}}},
        {piece:"objPaintRoller", at:"handL", o:{component:"bracket", geometry:{"bracket":{type:'stick',a:V.addk(L,axis,.30),b:V.add(roller,[.13,0,.025]),r:.006,col:'#b6d5dc'}}}},
        {piece:"objPaintRoller", at:[0,0,0], o:{component:"axle", geometry:{"axle":{type:'stick',a:V.add(roller,[.13,0,.025]),b:V.add(roller,[.13,0,0]),r:.006,col:'#b6d5dc'}}}},
        {piece:"objPaintRoller", at:"handL", o:{component:"handle", geometry:{"handle":{type:'stick',a:V.addk(L,axis,-.035),b:V.addk(L,axis,.045),r:.013,col:'#e9ac50'}}}},
        {piece:"objPaintRoller", at:[0,0,0], o:{component:"roller", geometry:{"roller":{type:'block',at:roller,axis:[1,0,0],len:.21,r:.032,col:'#df6d9d',face:'#f6aac7'}}}}];
      p.meta={grips:{L},roller,wallZ:-.345,stripe:[low-.032,low-.032+height]};return p;
    }
  });
})();
