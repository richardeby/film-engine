/* scenes/musicvideo/moves/walktext.js [FIGURE move, Codex, 2026-12-04]: Slow two-step walk, thumbs tap a chest-height phone; pause in double support and glance up. opts: seed. */
// Shared objects switch: props retained for legacy travel/contact/overlap helpers.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  // A short stride: fixed flat contacts, then eased translation under a squared-sine lift.
  function walk(v,S){
    const p=F.stand({toe:0});p.root.x=2*S*v;p.root.y=.486-.007*Math.cos(2*TAU*v);
    p.root.z=.009*Math.sin(TAU*v);
    for(const [key,sg,offset] of [['legR',1,0],['legL',-1,.5]]){
      const t=U.fract(v-offset),cycle=Math.floor(v-offset),x=.5*S+2*S*(cycle+offset);
      const w=U.seg(t,.62,1),e=U.smooth(w);
      p[key].ik=[x+2*S*e,F.ANKLE+.055*Math.pow(Math.sin(Math.PI*w),2),sg*.075];
      p[key].foot=0;
    }
    p.spine.lean=.045;p.spine.twist=.025*Math.cos(TAU*v);return p;
  }

  F.PROPS.walktext_thumb={pts:['at'],draw(ctx,it,X,pass){F.PROPS.ball.draw(ctx,{at:it.at,r:.009,col:X.S.skin},X,pass);}};
  const timing=[{u:0,v:0,stop:true},{u:.5,v:.5,stop:true},{u:.62,v:.5,stop:true},{u:1,v:1,stop:true}];
  F.define('walktext',{about:'walk slowly while texting, pause with both feet down and glance up',
    beats:2,accent:[0,.5],hold:null,travel:.24,views:['3q','side'],
    pose(u,o){
      const v=U.track(timing,u,'v'),p=walk(v,.12),look=env(u,.44,.52,.65,.77),tap=Math.sin(TAU*8*u)*(1-look);
      p.head.nod=.35*(1-look);p.head.turn=.10*look;p.spine.lean=.065;
      p.breath=.35+.035*Math.sin(TAU*u+U.hash(o.seed||0,1512));
      const c=[p.root.x+.22,.685+.006*Math.cos(2*TAU*v),0],R=V.add(c,[0,-.025,.043]),L=V.add(c,[0,-.025,-.043]),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armR.hand=p.armL.hand='thumb';
      p.props=[{type:'box',at:c,size:[.018,.105,.087],col:'#7062bb',top:'#ac8de0'},
        {type:'box',at:V.add(c,[-.011,.005,0]),size:[.003,.078,.065],col:'#67dfd5'},
        {type:'walktext_thumb',at:V.add(R,[-.012,.019+.003*tap,-.015])},
        {type:'walktext_thumb',at:V.add(L,[-.012,.019-.003*tap,.015])}];
      p.meta={grips:{R,L},pause:[.5,.62]};return p;
    }});

})();
