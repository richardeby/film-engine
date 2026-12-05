/* scenes/musicvideo/moves/cheerleader.js [FIGURE move, Codex, 2026-12-04]: Four-beat pom routine.
   Snap high V, T, low V and L on the beats; high right kick on four. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const SHAPES=[{r:[.005,.19,.24],l:[.005,.19,-.24]},
    {r:[0,-.015,.37],l:[0,-.015,-.37]},
    {r:[.025,-.22,.25],l:[.025,-.22,-.25]},
    {r:[-.04,.25,.16],l:[0,-.015,-.37]}];
  
  F.define('cheerleader',{
    about:'snap bright pom poms through high V, T, low V and L with a high kick',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const v=u*4,i=Math.floor(v)%4,w=U.fract(v),e=U.smooth(U.seg(w,.60,1));
      const a=SHAPES[i],b=SHAPES[(i+1)%4],k=U.seg(u,.63,.87),kick=Math.sin(Math.PI*k)**2;
      const reach=Math.sin(Math.PI*U.smooth(U.seg(k,.2,.8)))**2,p=F.stand({toe:0,width:.09,dip:.018+.012*U.dip(u,4)});
      p.legR.ik=[.25*reach,F.ANKLE+.20*kick,.09];p.root.z=-.012*kick;
      p.spine.lean=-.055*kick;p.head.nod=-.1;p.breath=.55+.025*U.hash(o.seed||0,2312);
      for(const [key,field,sg] of [['armR','r',1],['armL','l',-1]]){
        const target=V.lerp(a[field],b[field],e);
        // The low V to L travels outside the head, including the pom's full fringe.
        if(i===2&&sg===1)target[2]+=.065*Math.sin(Math.PI*e);
        Object.assign(p[key],{ik:target,elbow:[-1,-.3,sg*.8],hand:'fist'});
      }
      p.props=[{piece:"objPomPom",at:"handR",o:{component:"cheerleader-pom",geometry:{"cheerleader-pom":{type:'cheerleader_pom',at:'handR',col:'#ff52a5'}}}},{piece:"objPomPom",at:"handL",o:{component:"cheerleader-pom",geometry:{"cheerleader-pom":{type:'cheerleader_pom',at:'handL',col:'#ffd23f'}}}}];return p;
    }
  });
})();
