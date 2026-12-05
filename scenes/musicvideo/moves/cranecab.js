/* scenes/musicvideo/moves/cranecab.js [FIGURE move, Codex, 2026-12-04]: Eight beats seated in an open cab; coordinated swing and lift sticks, fixed pedal contacts. opts: seed (small breathing variation). 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({type:'stick',a,b,r,col,...extra});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  F.define('cranecab',{
    about:'work the crane joysticks and pedals while watching the suspended load',
    beats:8,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,width:.075});p.root.x=-.12;p.root.y=.35;p.spine.lean=.045;
      p.head.nod=-.22-.10*Math.sin(TAU*u);p.head.turn=-.18+.23*Math.sin(TAU*u);life(p,u,o);
      const push=.025*U.dip(u,4),R=[.105+push,.555,.16],L=[.09,.55,-.17+.035*Math.sin(TAU*u)];
      const pedals={L:[.115,.028+.009*U.dip(u,2),-.075],R:[.15,.028+.009*U.dip(u+.25,2),.075]};
      for(const s of ['L','R'])p['leg'+s].ik=V.add(pedals[s],[-.035,F.ANKLE,0]);
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[({piece:"objCraneCab",at:"ankleL",o:{component:"body",geometry:{"body":bar([-.16,.03,0],[-.16,.10,0],.045,'#435c6b')}}}),({piece:"objCraneCab",at:"pelvis",o:{component:"body-2",geometry:{"body-2":box([-.16,.18,0],[.25,.18,.29],'#324c63',{depth:.08})}}}),({piece:"objCraneCab",at:"pelvis",o:{component:"body-2",geometry:{"body-2":box([-.29,.405,0],[.035,.27,.29],'#365971',{depth:.08})}}}),({piece:"objCraneCab",at:"ankleL",o:{component:"body-2",geometry:{"body-2":box([.015,.012,0],[.62,.024,.50],'#d99528')}}}),({piece:"objCraneCab",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.03,-.29],[-.32,.92,-.29],.016,'#e6a130')}}}),({piece:"objCraneCab",at:[0,0,0],o:{component:"body",geometry:{"body":bar([.39,.03,-.29],[.39,.92,-.29],.016,'#e6a130')}}}),({piece:"objCraneCab",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.92,-.29],[.39,.92,-.29],.018,'#ffc74b')}}}),({piece:"objCraneCab",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.92,-.29],[-.32,.92,.27],.018,'#ffc74b')}}}),
        ({piece:"objCraneCab",at:"handL",o:{component:"body-2",geometry:{"body-2":box([.065,.395,-.17],[.18,.045,.08],'#3c6275')}}}),({piece:"objCraneCab",at:"handR",o:{component:"body-2",geometry:{"body-2":box([.065,.395,.16],[.18,.045,.08],'#3c6275')}}}),
        ({piece:"objCraneCab",at:"handR",o:{component:"body",geometry:{"body":bar([.085,.415,.16],R,.009,'#42536a')}}}),({piece:"objCraneCab",at:"handL",o:{component:"body",geometry:{"body":bar([.085,.415,-.17],L,.009,'#42536a')}}}),
        {piece:"objCraneCab",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:R,r:.023,col:'#e77535'}}}},{piece:"objCraneCab",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:L,r:.023,col:'#e77535'}}}},
        ...['L','R'].map(s=>({piece:"objCraneCab",at:s==='L'?'ankleL':'ankleR',o:{component:"body-2",geometry:{"body-2":box(V.add(pedals[s],[0,-.007,0]),[.14,.014,.075],'#435965')}}})),
        {piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{"torchcut-hat":{type:'cranecab_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},pedals};return p;
    }
  });
})();
