/* scenes/musicvideo/moves/shieldblock.js [FIGURE move, Codex, 2026-12-04]: Four beats: brace,
   shield impact on 1, absorb, counter shove on 3, recover. opts: seed. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  F.define('shieldblock',{
    about:'brace behind a round shield, absorb a hit and shove it forward',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const block=U.pulse(u,0,.22),push=U.pulse(u,.5,.19),jolt=U.pulse(u,.045,.075);
      const p=F.stand({width:.105,stagger:.14,dip:.025+.02*jolt,toe:0});
      p.root.x=-.025*jolt+.025*push;p.spine.lean=-.13*jolt+.15*push;p.head.nod=.09+.08*block;
      p.breath=.4+.04*U.hash(o.seed||0,2602);p.armR.swing=-.12-.25*push;p.armR.bend=.6;p.armR.hand='fist';
      p.armL.ik=[.13+.08*push,-.18+.12*block,-.18];p.armL.elbow=[-.6,-.8,-1];p.armL.hand='fist';
      const r=F.solve(p),h=r.armL.hand,axis=V.norm([1,.10*block,-.3]),c=V.addk(h,axis,.035);
      p.props=[{piece:"objShield",at:"handL",o:{component:"body",geometry:{["body"]:{type:'plate',at:c,axis,r:.165,th:.023,col:'#6c49df',ring:'#ffcb53'}}}},
        {piece:"objShield",at:"handL",o:{component:"inset",geometry:{["inset"]:{type:'plate',at:V.addk(c,axis,.018),axis,r:.105,th:.015,col:'#35bcdf'}}}},
        {piece:"objShield",at:"handL",o:{component:"boss",geometry:{["boss"]:{type:'ball',at:V.addk(c,axis,.035),r:.032,col:'#ffcf5e'}}}},
        {piece:"objShield",at:"handL",o:{component:"grip",geometry:{["grip"]:{type:'stick',a:V.add(h,[0,-.045,0]),b:V.add(h,[0,.045,0]),r:.012,col:'#f49f44'}}}},
        {piece:"objGlow",at:"handL",o:{component:"glow",geometry:{["glow"]:{type:'glow',at:V.addk(c,axis,.045),r:.20,a:.7*U.pulse(u,0,.045),col:'#8ef8ff'}}}}];
      p.meta={grips:{L:h},shieldCenter:c};return p;
    }
  });
})();
