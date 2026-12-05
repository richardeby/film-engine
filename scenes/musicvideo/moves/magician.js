/* scenes/musicvideo/moves/magician.js [FIGURE move, Codex, 2026-12-04]: Four-beat hat trick.
   Tap on beat two, sparks and an audience flourish, then a modest head bow. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const H=[.22,.48,-.32], TIP=[.22,.617,-.32], AX=V.norm([.48,-.65,-.59]);
  
  F.define('magician',{
    about:'tap a top hat, scatter golden sparks and flourish to the audience',
    beats:4,accent:[.25],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const tap=U.pulse(u,.25,.16),show=U.pulse(u,.5,.24),bow=U.pulse(u,.75,.17);
      const a=.97+.06*U.hash(o.seed||0,2301),p=F.stand({toe:0,dip:.01+.008*bow});
      p.spine.lean=.035+.07*bow;p.head.nod=.05+.37*bow;p.head.turn=-.13*tap;
      p.breath=.4+.15*show;
      Object.assign(p.armR,{ik:[.05+.025*show,-.26+.30*show,.16+.15*show],elbow:[-.5,-.8,1],hand:'open'});
      const r=F.solve(p),grip=V.add(V.addk(TIP,AX,-.23),[-.025*(1-tap),.06*(1-tap),0]);
      const hint=[-.55,-.65,-.8],q=F.ik(r.armL.sh,grip,F.BONES.upper,F.BONES.fore+F.HAND,hint);
      Object.assign(p.armL,{ik:V.addk(grip,V.norm(V.sub(q.mid,grip)),F.HAND),from:'floor',elbow:hint,hand:'fist'});
      const end=V.addk(grip,AX,.23);
      p.props=[{piece:"objTable", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.22,.465,-.32],size:[.29,.03,.27],col:'#267eaa',top:'#49c5da'}}}},
        {piece:"objTable", at:[0,0,0], o:{component:"leg-left", geometry:{"leg-left":{type:'box',at:[.22,.225,-.32],size:[.055,.45,.055],col:'#5162a8'}}}},
        {piece:"objTable", at:[0,0,0], o:{component:"leg-right", geometry:{"leg-right":{type:'box',at:[.22,.012,-.32],size:[.25,.024,.22],col:'#5162a8'}}}},
        {piece:"objTopHat", at:[0,0,0], o:{component:"magician-hat", geometry:{"magician-hat":{type:'magician_hat',at:H}}}},{piece:"objMagicWand", at:"handL", o:{component:"support", geometry:{"support":{type:'stick',a:V.addk(grip,AX,-.035),b:end,r:.008,col:'#493b77'}}}},
        {piece:"objMagicWand", at:"handL", o:{component:"support", geometry:{"support":{type:'stick',a:V.addk(end,AX,-.032),b:end,r:.009,col:'#fff0b0'}}}}];
      const burst=U.smooth(U.seg(u,.25,.28))*(1-U.smooth(U.seg(u,.43,.58)));
      for(let j=0;j<7;j++){
        const theta=U.TAU*j/7,spread=.035+.16*U.smooth(U.seg(u,.25,.55))*(1-U.smooth(U.seg(u,.6,.8)));
        p.props.push({piece:"objGlow", at:"handL", o:{component:"glow", geometry:{"glow":{type:'glow',at:V.add(TIP,[Math.cos(theta)*spread,.04+spread*(.8+.5*Math.sin(theta)),Math.sin(theta)*spread]),r:.032*a,col:j%2?'#ff65c4':'#ffe26a',a:.9*burst}}}});
      }
      p.meta={grips:{L:grip},wandTip:end,hatTap:TIP};return p;
    }
  });
})();
