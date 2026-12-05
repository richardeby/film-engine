/* scenes/musicvideo/moves/warmhands.js [FIGURE move, Codex, 2026-12-04]: Reach toward
   a low fire, rub palms, cup beside the mouth, shiver and relax. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const K=[{u:0,x:.25,y:-.17,z:.12,l:.23},{u:.25,x:.25,y:-.17,z:.12,l:.23},
    {u:.375,x:.20,y:-.10,z:.028,l:.12},{u:.5,x:.20,y:-.10,z:.028,l:.12},
    {u:.625,x:.12,y:.035,z:.028,l:.04},{u:.75,x:.12,y:.035,z:.028,l:.04},
    {u:.875,x:.25,y:-.17,z:.12,l:.23},{u:1,x:.25,y:-.17,z:.12,l:.23}].map(k=>({...k,stop:true}));
  F.define('warmhands',{
    about:'warm the palms, rub them, blow into cupped hands and relax by the fire',
    beats:4,accent:[0,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const t=f=>U.track(K,u,f),rub=U.smooth(U.seg(u,.28,.36))*(1-U.smooth(U.seg(u,.50,.59))),
        blow=U.smooth(U.seg(u,.51,.625))*(1-U.smooth(U.seg(u,.75,.85))),p=F.stand({toe:0,dip:.045});
      p.spine.lean=t('l');p.head.nod=.12;p.head.turn=-.27*blow;
      p.shrug=.15+.18*U.pulse(u,.75,.1)*Math.sin(T*12*u)**2;p.breath=.4+.08*Math.sin(T*u+U.hash(o.seed||0,2412));
      for(const [s,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{
        ik:[t('x')+sg*.015*rub*Math.sin(T*12*u),t('y'),sg*t('z')-.12*blow],
        elbow:[-.65,-.8,sg],hand:'open',fingers:blow>.5?[0,1,-sg]:[0,1,0]});
      const c=[.49,.055,-.18];p.props=[];
      for(const z of [-1,1])p.props.push({piece:'objCampfire',at:[0,0,0],o:{component:'block',geometry:{'block':{type:'block',at:V.add(c,[0,0,z*.045]),axis:V.norm([1,0,z*.35]),len:.21,r:.026,col:'#a95432',face:'#e8983f'}}}});
      for(let j=0;j<3;j++)p.props.push({piece:'objCampfire',at:[0,0,0],o:{component:'glow',geometry:{'glow':{type:'glow',at:V.add(c,[(j-1)*.035,.07+.018*Math.sin(T*(4+j)*u+j),0]),
        r:.095+.012*Math.sin(T*(3+j)*u),a:.75,col:j===1?'#ffe479':'#ff732f',rim:false}}}});
      return p;
    }
  });
})();
