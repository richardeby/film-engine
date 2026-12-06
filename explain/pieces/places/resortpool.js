/* Original resort, built on H.base's common y=430 floor. The pool is behind
   the performance lane; the pool mark is dry deck beside its near coping. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#91d9e3',horizon:'#89c6c9',wall:'#36a8bd',floor:'#e3c79b',trim:'#477a81',shade:'#2e6584',shadow:'#31546b',rim:'#fff1c5',haze:'#b6dddf',light:'#fff2b6',accent:'#f18463',fixture:'#b98c59',pot:'#d68e65',air:'#fff3d4',pool:'#25c8cf',loungers:'#f2dfa8',umbrellas:'#ef8565',palms:'#3b9b79',bar:'#c08b56',towels:'#58acc2',frontPalm:'#338d70',planter:'#c98263'},
    dusk:{keySide:-1,far:'#e6b0b3',horizon:'#bca6bc',wall:'#658fae',floor:'#c8a89f',trim:'#5b657c',shade:'#48597f',shadow:'#3b405e',rim:'#ffdeaa',haze:'#c8b1cd',light:'#ffdaa0',accent:'#e98b86',fixture:'#b38470',pot:'#bc7b7b',air:'#ffe1cb',pool:'#41a8b8',loungers:'#dac4a4',umbrellas:'#d17a89',palms:'#4a8b87',bar:'#a27c71',towels:'#78a6bf',frontPalm:'#3c747b',planter:'#a76e79'},
    night:{keySide:-1,far:'#263e64',horizon:'#3c577b',wall:'#285f81',floor:'#66788a',trim:'#304760',shade:'#253a60',shadow:'#1b304c',rim:'#ffe1a7',haze:'#5e7799',light:'#ffdf9b',accent:'#cf8cab',fixture:'#7f786d',pot:'#876b7d',air:'#b5d0e1',pool:'#2792ac',loungers:'#a3a6a0',umbrellas:'#9b6c9a',palms:'#326c70',bar:'#776e70',towels:'#507b9d',frontPalm:'#245459',planter:'#725a71'}
  };
  function palm(g,x,y,s,k,index){const c=g.ctx,sway=Math.sin(g.t*.65+index+g.seed*.1)*9;
    c.save();c.translate(x,y);c.scale(s,s);H.line(c,[[0,0],[-9,-80],[0,-164],[sway,-220]],g.C.fixture,14);
    for(let i=0;i<8;i++)H.line(c,[[-7,-16-i*23],[5,-21-i*23]],H.mix(g.C.fixture,g.C.shade,.25),2);
    for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6,dx=Math.cos(a)*112,dy=Math.sin(a)*45+34;
      H.poly(c,[[sway,-220],[sway+dx*.47,-245+dy*.3],[sway+dx,-220+dy],[sway+dx*.54,-217+dy*.28]],H.mix(k,g.C.rim,(i%3)*.09));H.line(c,[[sway,-220],[sway+dx*.55,-229+dy*.4],[sway+dx,-220+dy]],H.mix(k,g.C.shade,.15),1.4);}
    for(let i=0;i<3;i++)H.oval(c,sway-8+i*8,-214,6,8,g.C.fixture);c.restore();
  }
  const base=H.base(true,'tile',{pools:[[645,520,260,55],[1110,515,110,50]]});
  base.find(d=>d.id==='wall').draw=(g,k)=>{const c=g.ctx;H.panel(c,0,257,1280,173,k,0);H.line(c,[[0,258],[1280,258]],g.C.haze,3);for(let i=0;i<24;i++){const x=F.mod(i*113+g.t*(4+i%3),1380)-70,y=280+(i%6)*21;H.line(c,[[x,y],[x+38+i%4*9,y]],H.mix(k,g.C.rim,.35),1.5);}H.poly(c,[[0,365],[235,346],[390,366],[634,374],[935,351],[1280,364],[1280,430],[0,430]],g.C.floor);};
  H.register('placeResortPool',PALETTES,{pool:[640,510,1],loungers:[325,530,1],bar:[1035,515,-1]},base.concat([
    {id:'pool',draw:(g,k)=>{const c=g.ctx;H.panel(c,383,345,520,116,g.C.rim,38);H.panel(c,396,354,494,96,g.C.trim,31);H.panel(c,403,358,480,85,k,28);
      c.save();c.beginPath();F.rrect(c,405,359,476,82,26);c.clip();
      for(let row=0;row<6;row++)for(let j=0;j<8;j++){const x=414+j*64+Math.sin(g.t*.75+row+j)*9,y=368+row*12+Math.sin(g.t*.8+j)*2;H.line(c,[[x,y],[x+12,y-2],[x+33,y],[x+44,y-2]],H.mix(k,g.C.light,.42),1.6);}c.restore();
      H.line(c,[[820,451],[820,432],[829,424],[836,432],[836,451]],g.C.light,4);H.line(c,[[849,451],[849,432],[858,424],[865,432],[865,451]],g.C.light,4);
      for(const x of [465,620,775])H.pool(c,x,425,39,8,g.C.light,g.time==='night'?.5:.1);}},
    {id:'loungers',draw:(g,k)=>{const c=g.ctx;for(const [x,y] of [[153,402],[270,412],[1110,418]])g.part('chair-'+x,k,a=>{H.shadow(c,x+37,y+33,55,9,g.C.shadow);H.line(c,[[x,y],[x-7,y+35]],g.C.trim,4);H.line(c,[[x+69,y+14],[x+75,y+39]],g.C.trim,4);H.poly(c,[[x,y],[x+17,y-51],[x+59,y-46],[x+45,y+4],[x+91,y+16],[x+73,y+25]],a);H.line(c,[[x,y],[x+17,y-51],[x+59,y-46],[x+45,y+4],[x+91,y+16]],g.C.fixture,4);for(let i=0;i<5;i++)H.line(c,[[x+16-i*2,y-40+i*9],[x+53-i*2,y-36+i*9]],g.C.light,2);});}},
    {id:'umbrellas',draw:(g,k)=>{const c=g.ctx;for(const [x,y,s] of [[225,312,1],[1117,320,.9]])g.part('canopy-'+x,k,a=>{H.line(c,[[x,y-24],[x,y+121]],g.C.fixture,5);for(let i=0;i<6;i++){const left=x+(i-3)*32*s;H.poly(c,[[x,y-58*s],[left,y],[left+32*s,y]],i%2?g.C.light:a);}H.oval(c,x,y-59*s,5,4,g.C.fixture);H.oval(c,x,y+121,23,5,g.C.trim);});}},
    {id:'bar',draw:(g,k)=>{const c=g.ctx;H.panel(c,927,278,155,125,k,4);H.panel(c,940,294,128,62,g.C.trim,3);for(let i=0;i<6;i++){H.panel(c,950+i*18,321,10,26,i%2?g.C.pool:g.C.light,3);H.box(c,953+i*18,316,4,9,g.C.fixture);}H.slab(c,910,368,191,14,g.C.fixture);H.poly(c,[[895,277],[1004,231],[1110,277]],k);for(let i=0;i<13;i++)H.line(c,[[1004,238],[907+i*15,276]],g.C.rim,2);for(const x of [942,1004,1066]){H.line(c,[[x,408],[x,436]],g.C.trim,6);H.oval(c,x,405,17,6,g.C.umbrellas);}H.panel(c,883,401,217,39,g.C.pool,15);H.line(c,[[897,421],[933,418],[963,421],[995,418],[1030,421],[1081,418]],g.C.light,2);H.glow(c,1004,300,70,g.C.light,g.time==='day'?.08:.3);}},
    {id:'palms',draw:(g,k)=>{palm(g,49,422,.82,k,1);palm(g,1223,414,.87,k,2);}},
    {id:'towels',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[291,385],[320,388],[308,421],[278,414]],k);for(let i=0;i<4;i++)H.line(c,[[285+i*7,412],[283+i*7,419]],g.C.rim,2);H.panel(c,1104,391,34,12,k,5);H.line(c,[[1131,391],[1131,401]],g.C.light,2);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontPalm',layer:'front',draw:(g,k)=>palm(g,1230,690,1.45,k,4)},
    {id:'planter',layer:'front',draw:(g,k)=>{const c=g.ctx;H.slab(c,1156,652,124,68,k);H.oval(c,1218,652,62,13,g.C.shadow);for(let i=0;i<5;i++)H.poly(c,[[1205+i*8,658],[1163+i*24,604-i%2*24],[1198+i*10,624]],g.C.palms);H.line(c,[[1164,667],[1274,667]],g.C.rim,3);}}
  ]));
})();
