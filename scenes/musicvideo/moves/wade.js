/* scenes/musicvideo/moves/wade.js [FIGURE move, Codex, 2026-12-04]: Two slow high
   steps out of knee-deep water; fixed landings, balance arms and ripples. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,T=U.TAU;
  
  F.define('wade',{
    about:'lift each foot clear of knee-deep water and settle through ripples',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.018});p.root.z=.018*Math.sin(T*u);p.spine.lean=.06;
      p.head.nod=.14;p.breath=.45+.04*U.hash(o.seed||0,2404);p.props=[];
      for(const [s,off,sg] of [['R',0,1],['L',.5,-1]]){
        const v=U.fract(u+off),w=U.seg(v,.04,.5),h=Math.sin(Math.PI*w)**2;
        p['leg'+s].ik=[.11*h,F.ANKLE+.285*h,sg*.075];
        Object.assign(p['arm'+s],{ik:[.07,-.17,sg*(.30+.015*h)],elbow:[-.6,-.7,sg],hand:'open',fingers:[1,0,0]});
        const t=U.fract(2*u+off*2);
        p.props.push({piece:'objWaterRipples',at:'ankle'+s,o:{component:'wade-water',geometry:{'wade-water':{type:'wade_water',at:[.025,.225,sg*.075],r:.04+.17*t,alpha:.16*Math.sin(Math.PI*t)**2,rim:false}}}});
      }
      p.props.unshift({piece:'objWaterRipples',at:'ankleR',o:{component:'wade-water',geometry:{'wade-water':{type:'wade_water',at:[.015,.22,0],r:.34,alpha:.20,rim:false}}}});return p;
    }
  });
})();
