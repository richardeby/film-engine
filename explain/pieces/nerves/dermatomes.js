/* EXPLAIN.nervesDermatomes.draw(ctx,V,o={page:0|1,p,t,alpha,labels,highlight}).
   Selected anterior landmark POINTS, not filled exclusive territories.
   page 0:C5,C6,C7,C8,T1,T4,T10,L1; page 1:L2,L3,L4,L5,S1.
   Approximate educational landmarks; overlap and individual/map variation are
   explicit. Posterior, perineal and other segments are omitted, not absent.
   Not a clinical examination/localisation chart. t animates highlighted markers. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  const pages=[[
    {id:'C5',words:['C5','Lateral elbow'],pt:[533,351],x:65,y:173,side:-1},
    {id:'C6',words:['C6','Thumb'],pt:[469,420],x:65,y:290,side:-1},
    {id:'C7',words:['C7','Middle finger'],pt:[484,455],x:65,y:407,side:-1},
    {id:'C8',words:['C8','Little finger'],pt:[504,438],x:65,y:524,side:-1},
    {id:'T1',words:['T1','Medial elbow'],pt:[736,351],x:866,y:173,side:1},
    {id:'T4',words:['T4','Nipple level'],pt:[668,307],x:866,y:290,side:1},
    {id:'T10',words:['T10','Umbilicus'],pt:[640,370],x:866,y:407,side:1},
    {id:'L1',words:['L1','Inguinal region'],pt:[679,432],x:866,y:524,side:1}
  ],[
    {id:'L2',words:['L2','Anterior thigh'],pt:[680,474],x:65,y:220,side:-1},
    {id:'L3',words:['L3','Medial knee'],pt:[615,516],x:65,y:370,side:-1},
    {id:'L4',words:['L4','Medial ankle'],pt:[609,583],x:65,y:520,side:-1},
    {id:'L5',words:['L5','Dorsum of foot'],pt:[694,603],x:866,y:325,side:1},
    {id:'S1',words:['S1','Lateral foot'],pt:[569,607],x:866,y:510,side:1}
  ]];
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    const page=K.num(o.page)===1?1:0;H.body(ctx,o);
    H.group(ctx,'hands','region',()=>{for(const side of [-1,1]){const flip=x=>side===-1?x:1280-x;for(const end of [[469,420],[477,447],[484,455],[494,450],[504,438]])H.stroke(ctx,[[flip(491),423],[flip(end[0]),end[1]]],C.dusk,7,o);}});
    H.text(ctx,'view','Anterior landmarks',640,123,o,{align:'center',color:C.textDim});
    pages[page].forEach((r,i)=>H.group(ctx,r.id,'region',()=>{
      const col=H.col(o,r.id,i%2?C.blueLt:C.tealLt),elbow=r.side===-1?388:831;
      H.leader(ctx,'leader',[[r.side===-1?r.x+278:r.x-12,r.y+28],[elbow,r.y+28],r.pt],col,o);
      H.group(ctx,'marker','mark',()=>{H.oval(ctx,...r.pt,8,8,col,o);if(H.hot(o,r.id))H.paint(ctx,o,()=>F.ring(ctx,...r.pt,11,23,F.mod(H.time(o)*.4,1),C.coral,2));});
      H.lines(ctx,'label',r.words,r.x,r.y,o,{color:col});
    }));
    H.note(ctx,['Selected landmarks only; dermatomes overlap and vary.','Posterior / perineal regions omitted. Not a clinical chart.'],o);
  }finally{ctx.restore();}}
  K.register('nervesDermatomes',{draw,landmarks:pages});
})();
