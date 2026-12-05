/* scenes/musicvideo/moves/sitsofa.js [FIGURE move, Codex, 2026-12-04]: Crossed legs, a resting arm, remote clicks each beat and a laugh on beat six. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.7:-.7],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  F.define('sitsofa',{
    about:'cross the legs on a sofa, click the remote and laugh at the screen',
    beats:8,accent:[0,.125,.25,.375,.5,.625,.75,.875],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const laugh=U.pulse(u,.625,.14),p=F.stand({toe:0});
      p.root.x=-.17;p.root.y=.33;p.spine.lean=-.17-.045*laugh*Math.cos(U.TAU*16*u);
      p.head.nod=-.05-.15*laugh;p.head.tilt=.045+.015*U.hash(o.seed||0,1902);p.breath=.4+.25*laugh;
      // The crossed shoe rests above the left knee, not through its shin.
      p.legR.ik=[.065,.35,-.08];p.legR.knee=[1,.05,1];p.legR.foot=-.12;
      const L=[-.20,.475,-.215],R=[.015,.50+.006*U.dip(u,8),.14],r=F.solve(p);
      grip(p,r,'L',L);grip(p,r,'R',R);p.armL.hand='open';
      p.props=[{piece:"objSofa",at:"pelvis",o:{component:"seat",geometry:{"seat":{type:'box',at:[-.235,.12,0],size:[.37,.24,.54],col:'#7751b7',top:'#ae7cde',depth:.08}}}},
        {piece:"objSofa",at:"pelvis",o:{component:"back",geometry:{"back":{type:'box',at:[-.405,.365,0],size:[.075,.45,.56],col:'#684798',top:'#ad80d2',depth:.09}}}},
        {piece:"objSofa",at:"handL",o:{component:"arm-left",geometry:{"arm-left":{type:'box',at:[-.23,.345,-.255],size:[.36,.22,.085],col:'#8855bd',top:'#c18be4',depth:.06}}}},
        {piece:"objSofa",at:"pelvis",o:{component:"arm-right",geometry:{"arm-right":{type:'box',at:[-.23,.345,.255],size:[.36,.22,.085],col:'#8855bd',top:'#c18be4'}}}},
        {piece:"objSofa",at:"handR",o:{component:"base",geometry:{"base":{type:'box',at:V.add(R,[.025,.005,0]),size:[.11,.026,.043],col:'#3c466d',top:'#657ba4'}}}},
        {piece:"objSofa",at:"handR",o:{component:"cushion",geometry:{"cushion":{type:'ball',at:V.add(R,[.04,.021,0]),r:.008,col:'#f9b64f'}}}}];
      p.meta={grips:{L,R},remoteClick:U.dip(u,8)};return p;
    }
  });
})();
