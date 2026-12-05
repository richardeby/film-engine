/* scenes/musicvideo/moves/catchrain.js [FIGURE move, Codex, 2026-12-04]: Open palms
   catch falling drops and splashes while the lifted head slowly turns. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  F.define('catchrain',{
    about:'tip the head back and turn slowly while rain splashes into open palms',
    beats:8,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.008});
      p.head.nod=-.42;p.head.turn=.48*Math.sin(T*u);p.spine.lean=-.035;
      p.breath=.55+.15*Math.sin(T*u+U.hash(o.seed||0,2402));p.spine.side=.025*Math.sin(T*u);
      for(const [s,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{
        ik:[.125,-.08+.018*Math.sin(T*u),sg*.275],elbow:[-.6,-.8,sg],hand:'open',fingers:[1,-.1,0]});
      const r=F.solve(p);p.props=[];
      for(const [s,off] of [['L',0],['R',.5]])for(let j=0;j<3;j++){
        const h=r['arm'+s].hand,t=U.fract(4*u+j/3+off),fall=U.seg(t,0,.6),splash=U.seg(t,.6,.8);
        const end=[(j-1)*.07,.018,(j%2?1:-1)*.055],top=[0,.468,0];
        const offset=t<.6?[0,.018+.45*(1-fall),0]:t<.8?[(j-1)*.07*splash,.018+.07*Math.sin(Math.PI*splash),(j%2?1:-1)*.055*splash]:V.lerp(end,top,U.smooth(U.seg(t,.8,1)));
        p.props.push({piece:"objWaterDrops",at:s==='L'?(j===0?[0,0,0]:'handL'):(j===2?[0,0,0]:'handR'),o:{component:"glow",geometry:{"glow":{type:'glow',at:V.add(h,offset),r:.018-.006*U.smooth(splash)*(1-U.smooth(U.seg(t,.8,1))),col:'#7de7ff',a:t<.8?Math.sin(Math.PI*t/.8)**.5*.9:0,rim:false}}}});
      }
      return p;
    }
  });
})();
