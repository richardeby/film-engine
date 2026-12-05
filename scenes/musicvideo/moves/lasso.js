/* scenes/musicvideo/moves/lasso.js [FIGURE move, Codex, 2026-12-04]: Eight-beat overhead lasso.
   Three circles, throw on 4, extend, reel in with the spare hand, lift and repeat. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  F.define('lasso',{
    about:'circle a golden rope overhead, cast on four and reel the loop home',
    beats:8,accent:[.375],hold:null,travel:0,views:['front','side'],
    pose(u,o){
      const cast=U.smooth(U.seg(u,.29,.375))*(1-U.smooth(U.seg(u,.72,.94))),out=U.smooth(U.seg(u,.375,.52))*(1-U.smooth(U.seg(u,.59,.85)));
      const turn=U.TAU*3*U.smooth(U.seg(u,0,.29)),swirl=1-cast,p=F.stand({width:.11,stagger:.07,dip:.018,toe:0});
      p.spine.lean=.11*cast;p.spine.twist=.07*Math.sin(turn)*swirl;p.head.nod=-.11*swirl;p.breath=.4+.03*U.hash(o.seed||0,2612);
      p.armR.ik=[.03+.23*cast+.035*Math.cos(turn)*swirl,.23-.295*cast,.19+.03*Math.sin(turn)*swirl+.11*Math.sin(Math.PI*cast)];
      p.armR.elbow=[-.7,-.3,1.3];p.armR.hand='fist';
      const reel=U.smooth(U.seg(u,.52,.59))*(1-U.smooth(U.seg(u,.81,.92)));
      p.armL.swing=.1+.5*reel+.15*reel*Math.sin(U.TAU*8*u);p.armL.bend=.4+.5*reel;p.armL.hand='fist';
      const r=F.solve(p),R=r.armR.hand,L=r.armL.hand;
      const center=V.lerp([.03,1.18,.06],[.53+.85*out,.79+.12*out,.08],cast);
      const rad=.28-.05*cast,point=a=>V.add(center,[rad*Math.cos(a),.065*Math.sin(a)*swirl+rad*.72*Math.sin(a)*cast,rad*Math.sin(a)*swirl+.09*Math.sin(a)*cast]);
      p.props=[];
      // Independent rope segments give an actual near and far half to the overhead loop.
      for(let i=0;i<32;i++)p.props.push({piece:"objLasso", at:[[0,0,0],"handR","handR","handR","handR","handR","handR","handR","handR","handR","handR",[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]][i], o:{component:"support", geometry:{"support":{type:'stick',a:point(i*U.TAU/32),b:point((i+1)*U.TAU/32),r:.006,col:i%4===0?'#ffde75':'#e9a33e'}}}});
      const knot=point(turn),mid=V.lerp(R,knot,.5);mid[1]-=.045*cast;
      p.props.push({piece:"objLasso", at:"handR", o:{component:"support", geometry:{"support":{type:'stick',a:R,b:mid,r:.006,col:'#ffcc60'}}}},{piece:"objLasso", at:"handR", o:{component:"support", geometry:{"support":{type:'stick',a:mid,b:knot,r:.006,col:'#ffcc60'}}}});
      // Slack bows forward of the chest between hands instead of cutting through the torso.
      const control=[.46,.60,0],slack=t=>V.add(V.add(V.mul(L,(1-t)*(1-t)),V.mul(control,2*t*(1-t))),V.mul(R,t*t));
      for(let i=0;i<12;i++)p.props.push({piece:"objLasso", at:["handL","handL","handL","handL","handL","handL",[0,0,0],[0,0,0],[0,0,0],"handR","handR","handR"][i], o:{component:"support", geometry:{"support":{type:'stick',a:slack(i/12),b:slack((i+1)/12),r:.006,col:'#ffcc60'}}}});
      p.meta={grips:{R,L},loopCenter:center,knot};return p;
    }
  });
})();
