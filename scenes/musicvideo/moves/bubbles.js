/* scenes/musicvideo/moves/bubbles.js [FIGURE move, Codex, 2026-12-04]: Dip the ring,
   raise it beside the face, breathe on beat three, wave and return. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  function grip(p,r,s,at){const key='arm'+s,h=[-.55,-.45,s==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  
  
  F.define('bubbles',{
    about:'dip a wand, blow beside the face, then wave a cloud of bubbles away',
    beats:4,accent:[.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const up=U.smooth(U.seg(u,.12,.36))*(1-U.smooth(U.seg(u,.78,1)));
      const wave=U.pulse(u,.75,.16),blow=U.pulse(u,.5,.10);
      const p=F.stand({toe:0,dip:.012+.008*wave});p.spine.lean=.025+.08*blow;p.head.nod=.08-.10*up;
      p.breath=.45-.28*blow+.025*U.hash(o.seed||0,2204);
      const r=F.solve(p),L=V.add(r.neck,[.17,-.17,-.09]);
      const R=V.lerp(V.add(L,[0,.10,.12]),V.add(r.neck,[.17+.09*wave,-.005,.20+.04*wave]),up);
      grip(p,r,'L',L);grip(p,r,'R',R);
      const end=V.add(R,V.lerp([0,-.10,-.12],[.025,.14,0],up));
      const handleEnd=V.lerp(R,end,.80);
      p.props=[{piece:"objBubbleBottle",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:V.add(L,[0,-.040,0]),size:[.075,.080,.075],col:'#b54df1',top:'#f0a0ff'}}}},
        {piece:"objBubbleWand",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:R,b:handleEnd,r:.006,col:'#ff69ac'}}}},{piece:"objBubbleWand",at:"handL",o:{component:"bubbles-ring",geometry:{"bubbles-ring":{type:'bubbles_ring',at:end}}}}];
      for(let i=0;i<6;i++){
        const birth=.48+i*.025,t=U.seg(u,birth,.98),a=U.smooth(U.seg(u,birth,birth+.04))*(1-U.smooth(U.seg(u,.88,.98)));
        const bw=U.pulse(birth,.75,.16),bb=U.pulse(birth,.5,.10);
        const home=[.202+.0225*bb+.09*bw,.912-.0045*bb-.008*bw,.20+.04*bw];
        const at=V.lerp(V.add(home,[(.65+.03*i)*t,.50*t+.025*Math.sin(Math.PI*t)*Math.sin(U.TAU*t+i),.04*i*t]),home,U.smooth(U.seg(u,.98,1)));
        p.props.push({piece:"objSoapBubble",at:"handR",o:{component:"bubbles-bubble",geometry:{"bubbles-bubble":{type:'bubbles_bubble',at,
          r:.022+.006*(i%3),alpha:a}}}});
      }
      p.meta={grips:{R,L},ring:end,potOpening:L};return p;
    }
  });
})();
