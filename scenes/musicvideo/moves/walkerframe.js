/* scenes/musicvideo/moves/walkerframe.js [FIGURE move, Codex, 2026-12-04]:
   Lift and plant the frame on beat two, left then right steps on beats three and four. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('walkerframe',{about:'lift a walking frame, set it still, then carefully step each foot up',beats:4,accent:[.25,.5,.75],hold:null,travel:.14,views:['side','3q'],
    pose(u,o){
      const advance=U.smooth(U.seg(u,0,.25)),lift=.045*Math.pow(Math.sin(Math.PI*U.seg(u,0,.25)),2),x=.14*U.smooth(U.seg(u,.25,.90)),fx=.24+.14*advance,p=F.stand({toe:0});
      p.root.x=x;p.root.y=.483;p.spine.lean=.07;p.head.nod=.10+.02*U.hash(o.seed||0,2512);p.breath=.32;
      for(const [s,z,a,b] of [['L',-1,.25,.5],['R',1,.5,.75]]){const v=U.seg(u,a,b);Object.assign(p['leg'+s],{ik:[.14*U.smooth(v),F.ANKLE+.042*Math.pow(Math.sin(Math.PI*v),2),z*.065]});}
      const r=F.solve(p),grips={};p.props=[];
      for(const [s,z] of [['L',-1],['R',1]]){
        const at=[fx-.065,.65+lift,z*.16],h=[-.7,-.6,z],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=at;
        for(const dx of [-.075,.075])p.props.push({piece:"objWalker",at:dx<0?'ankle'+s:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[fx+dx,.012+lift,z*.175],b:[fx+dx,.65+lift,z*.16],r:.010,col:'#65b4cc'}}}},
          {piece:"objWalker",at:dx<0?'ankle'+s:[0,0,0],o:{component:"detail",geometry:{["detail"]:{type:'ball',at:[fx+dx,.012+lift,z*.175],r:.012,col:'#354c79'}}}});
        p.props.push({piece:"objWalker",at:z<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:[fx-.075,.65+lift,z*.16],b:[fx+.075,.65+lift,z*.16],r:.013,col:'#8bdbe1'}}}},
          {piece:"objWalker",at:z<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:[fx-.075,.65+lift,z*.16],b:[fx-.025,.65+lift,z*.16],r:.019,col:'#7563ba'}}}});
      }
      p.props.push({piece:"objWalker",at:"handL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[fx+.075,.65+lift,-.16],b:[fx+.075,.65+lift,.16],r:.013,col:'#8bdbe1'}}}},
        {piece:"objWalker",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[fx+.075,.32+lift,-.167],b:[fx+.075,.32+lift,.167],r:.010,col:'#65b4cc'}}}});
      p.meta={grips,frameX:fx,frameLift:lift,planted:u>=.25};return p;
    }});
})();
