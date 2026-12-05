/* scenes/musicvideo/moves/spotlight.js [FIGURE move, Codex, 2026-12-04]: Eight-beat reveal.
   Head bowed in a light pool; unfold to a high finale on beat eight, hold, return. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  
  F.define('spotlight',{
    about:'raise the bowed head and open wide to the sky in a golden spotlight',
    beats:8,accent:[.875],hold:[.875,.9],travel:0,views:['front','3q'],
    pose(u,o){
      const open=U.smooth(U.seg(u,.15,.875))*(1-U.smooth(U.seg(u,.9,1)));
      const p=F.stand({toe:0,width:.085,dip:.014*(1-open)});
      p.spine.lean=.09*(1-open)-.045*open;p.head.nod=.48*(1-open)-.23*open;
      p.breath=.22+.45*open;p.shrug=.1*open;
      const a=.98+.04*U.hash(o.seed||0,2307);
      // Open out sideways first, then rise beside the head instead of sweeping over it.
      for(const [key,sg] of [['armL',-1],['armR',1]]){
        const target=[.04-.065*open,-.26+.45*open,sg*(.16+.10*open+.13*Math.sin(Math.PI*open))*a];
        Object.assign(p[key],{ik:target,elbow:[-1,-.3,sg*.8],hand:'open',fingers:[0,1,sg*.3]});
      }
      p.props=[{piece:"objSpotlight",at:"ankleR",o:{component:"spotlight-cone",geometry:{"spotlight-cone":{type:'spotlight_cone',at:[0,.008,0],tip:[-.08,1.65,-.1],rim:false,depth:2}}}},
        {piece:"objSpotlight",at:"ankleR",o:{component:"glow",geometry:{"glow":{type:'glow',at:[0,.01,0],r:.32,col:'#ffd569',a:.28,depth:2}}}}];return p;
    }
  });
})();
