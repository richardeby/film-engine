/* scenes/musicvideo/moves/snowball.js [FIGURE move, Codex, 2026-12-04]: Scoop low,
   pack with both palms, stand and throw on beat three; hold and recover. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,y:.49,l:.05,x:.15,h:-.20,z:.10},{u:.125,y:.19,l:.9,x:.10,h:-.292,z:.055},
    {u:.25,y:.39,l:.25,x:.18,h:-.15,z:.050},{u:.32,y:.47,l:.06,x:.18,h:-.12,z:.050},
    {u:.36,y:.48,l:0,x:.16,h:-.08,z:.24},{u:.40,y:.49,l:-.08,x:.02,h:-.07,z:.29},{u:.5,y:.46,l:.20,x:.26,h:-.035,z:.13},
    {u:.63,y:.47,l:.15,x:.285,h:-.06,z:.12},{u:.70,y:.47,l:.15,x:.285,h:-.06,z:.12},{u:.78,y:.49,l:.04,x:.18,h:-.18,z:.10},
    {u:1,y:.49,l:.05,x:.15,h:-.20,z:.10}].map(k=>({...k,stop:true}));
  function body(u,o){
    const p=F.stand({width:.10,toe:0});p.root.y=U.track(K,u,'y');p.spine.lean=U.track(K,u,'l');
    p.head.nod=.25*U.pulse(u,.125,.18)-.10*U.smooth(U.seg(u,.5,.56))*(1-U.smooth(U.seg(u,.70,.90)));
    const pack=U.smooth(U.seg(u,.17,.25))*(1-U.smooth(U.seg(u,.32,.4)));
    const z=U.track(K,u,'z')+.003*pack*Math.sin(U.TAU*16*u);
    p.armR.ik=[U.track(K,u,'x'),U.track(K,u,'h'),z];p.armR.hand=u>=.32&&u<.5?'fist':'open';
    const gather=1-U.smooth(U.seg(u,.32,.42))*(1-U.smooth(U.seg(u,.82,1)));
    p.armL.ik=[U.lerp(.15,U.track(K,u,'x'),gather),U.lerp(-.25,U.track(K,u,'h'),gather),-U.lerp(.12,z,gather)];p.armL.hand='open';
    p.breath=.4+.025*U.hash(o.seed||0,2205);return p;
  }
  const release=F.solve(body(.5,{})).armR.hand;
  
  F.define('snowball',{
    about:'scoop snow, press a snowball together and throw it on beat three',
    beats:4,accent:[.25,.5],hold:[.63,.70],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o),r=F.solve(p),t=U.seg(u,.5,.83),h=r.armR.hand;
      const fly=V.add(release,[1.75*t,.85*t-1.20*t*t,.13*t]);
      const pack=U.smooth(U.seg(u,.16,.22))*(1-U.smooth(U.seg(u,.32,.36)));
      const at=u<=.5?V.lerp(h,V.lerp(r.armL.hand,h,.5),pack):V.lerp(fly,h,U.smooth(U.seg(u,.83,.96)));
      const alpha=u<=.5?U.smooth(U.seg(u,.12,.18)):1-U.smooth(U.seg(u,.73,.83));
      p.props=[{piece:"objSnowball",at:"handR",o:{component:"snowball-snow",geometry:{"snowball-snow":{type:'snowball_snow',at,alpha}}}},
        {piece:"objSnowPatch",at:[0,0,0],o:{component:"disc",geometry:{"disc":{type:'plate',at:[.32,.012,0],axis:[0,1,0],r:.13,th:.020,col:'#addcf2'}}}}];
      p.meta={grips:u>=.18&&u<.5?{R:h}:{}};return p;
    }
  });
})();
