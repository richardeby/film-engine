/* EXPLAIN.placeWaterfall: native place layers, floor and stable floor marks.
   A high ribbon fall, wet basalt walls and an open rocky viewing ledge. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#b2dcd6',horizon:'#76a7a3',wall:'#496f77',floor:'#8e9b90',shade:'#31536b',shadow:'#284a59',rim:'#fff0bc',haze:'#bddbd3',light:'#eaf8e0',accent:'#70c7be',cliffs:'#517a7b',water:'#b7eee8',pool:'#368c99',ferns:'#429a6c',vines:'#588b65',rocks:'#6a8585',air:'#e2f6e8',rainbow:['#ef9e8d','#f3c779','#d9dd91','#80cbbb','#91b8dd']},
    dusk:{keySide:-1,far:'#c9adc1',horizon:'#8a91ae',wall:'#58657d',floor:'#929297',shade:'#3d426b',shadow:'#343b57',rim:'#ffd7b9',haze:'#bab6d0',light:'#f1d9d5',accent:'#8abdc4',cliffs:'#626e86',water:'#c1d5ea',pool:'#477d99',ferns:'#5d8786',vines:'#768b87',rocks:'#787e94',air:'#e6dbed',rainbow:['#ef9e8d','#f3c779','#d9dd91','#80cbbb','#91b8dd']},
    night:{keySide:-1,far:'#2c425d',horizon:'#41637b',wall:'#2b4e61',floor:'#596c7e',shade:'#21374f',shadow:'#1c3046',rim:'#b5d7e0',haze:'#6e91ab',light:'#d3eaf2',accent:'#76afc4',cliffs:'#385f70',water:'#89c4d9',pool:'#245b77',ferns:'#326e68',vines:'#467b78',rocks:'#466777',air:'#accfde',rainbow:['#ef9e8d','#f3c779','#d9dd91','#80cbbb','#91b8dd']}
  };
  function fern(g,x,y,s,k){const c=g.ctx;for(let i=-2;i<=2;i++){const tipx=x+i*20*s,tipy=y-(70-Math.abs(i)*11)*s;H.line(c,[[x,y],[tipx,tipy]],k,2*s);for(let j=1;j<6;j++){const u=j/6,xx=x+(tipx-x)*u,yy=y+(tipy-y)*u,w=(1-u)*21*s;H.poly(c,[[xx,yy+6*s],[xx-w,yy-12*s],[xx,yy],[xx+w,yy-14*s]],H.mix(k,g.C.rim,.05*j));}}}
  H.register('placeWaterfall',PALETTES,{ledge:[465,560,1],pool:[758,475,-1],rocks:[1050,540,-1]},[
    {id:'far',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);g.part('horizon',g.C.horizon,a=>{H.poly(c,[[0,175],[155,103],[259,168],[402,71],[557,143],[688,38],[856,131],[991,91],[1158,167],[1280,105],[1280,430],[0,430]],a);H.poly(c,[[221,159],[403,71],[471,118],[403,105],[360,135]],H.mix(a,g.C.haze,.55));});H.glow(c,883,73,170,g.C.light,.22);}},
    {id:'wall',draw:(g,k)=>H.panel(g.ctx,0,225,1280,205,k,0)},
    {id:'floor',draw:(g,k)=>{
      const c=g.ctx,rand=F.rng(g.seed+9);
      H.box(c,0,430,1280,290,H.grad(c,0,430,1280,290,k,.12,.2));
      // Unequal rock planes and branching fissures, never rectangular slabs.
      H.poly(c,[[0,486],[143,468],[284,512],[219,535],[0,564]],H.mix(k,g.C.shade,.1));
      H.poly(c,[[606,690],[754,602],[980,574],[1157,632],[1280,667],[1280,720],[781,720]],H.mix(k,g.C.rim,.09));
      const cracks=[[[0,503],[115,488],[201,520],[255,516]],[[201,520],[185,551],[232,575]],[[61,720],[102,665],[88,639],[150,612]],[[1280,479],[1176,465],[1109,489],[1052,483]],[[1109,489],[1131,516],[1102,538]],[[1280,646],[1189,621],[1129,632],[1068,602]],[[433,720],[470,681],[452,657]],[[740,438],[713,453],[728,469]]];
      for(const pts of cracks){H.line(c,pts.map(([x,y])=>[x,y+2]),H.mix(k,g.C.rim,.22),2.3);H.line(c,pts,H.mix(k,g.C.shadow,.48),1.7);}
      for(const [x,y,w,h] of [[365,493,90,12],[835,538,111,16],[614,653,125,21],[1021,690,74,12],[96,579,53,9]]){
        c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.8,y-h,x-w*.3,y-h*.4,x,y-h);c.bezierCurveTo(x+w*.65,y-h*1.2,x+w,y-h*.2,x+w,y);c.bezierCurveTo(x+w*.7,y+h,x+w*.2,y+h*.7,x-w*.2,y+h);c.bezierCurveTo(x-w*.7,y+h*.5,x-w*.4,y+h*.2,x-w,y);c.closePath();
        c.fillStyle=H.grad(c,x-w,y-h,w*2,h*2,H.mix(k,g.C.pool,.44),.12,.15);c.fill();
        H.line(c,[[x-w*.65,y-h*.45],[x-w*.28,y-h*.6],[x+w*.12,y-h*.5]],H.mix(g.C.water,k,.45),1.5);
      }
      for(let i=0;i<38;i++){
        const side=i%2,x=side?1110+rand()*150:14+rand()*145,y=444+rand()*258,w=4+rand()*14;
        H.poly(c,[[x-w,y],[x-w*.5,y-3],[x,y-1],[x+w*.4,y-5],[x+w,y],[x+w*.5,y+4],[x-w*.6,y+3]],H.mix(g.C.ferns,k,.25+rand()*.35));
      }
      for(let i=0;i<35;i++){const x=18+rand()*1244,y=438+rand()*273;H.oval(c,x,y,1+rand()*3,1,H.mix(k,g.C.shade,.15));}
    }},
    {id:'cliffs',draw:(g,k)=>{const c=g.ctx;g.part('west',k,a=>{H.poly(c,[[0,0],[220,0],[269,62],[403,79],[476,133],[489,260],[434,359],[363,430],[0,430]],H.grad(c,0,0,490,430,a));H.poly(c,[[338,88],[403,79],[476,133],[489,260],[434,359],[363,430],[300,430],[383,290]],H.mix(a,g.C.shade,.4));});g.part('east',k,a=>{H.poly(c,[[788,0],[1280,0],[1280,430],[974,430],[841,363],[807,253],[820,141],[766,86]],H.grad(c,780,0,500,430,a));H.poly(c,[[820,141],[881,121],[913,274],[1014,392],[974,430],[841,363],[807,253]],H.mix(a,g.C.shade,.36));});for(let i=0;i<14;i++){const x=i<7?20+i*54:870+(i-7)*60,y=70+i%4*72;H.line(c,[[x,y],[x+24,y+31],[x+17,y+102]],H.mix(k,g.C.shade,.45),3);H.line(c,[[x+3,y],[x+28,y+29]],H.mix(k,g.C.rim,.23),2);}for(let i=0;i<7;i++){H.line(c,[[24,85+i*49],[160,77+i*49],[281,102+i*49]],H.mix(k,g.C.rim,.18),4);H.line(c,[[1010,67+i*53],[1130,93+i*53],[1280,86+i*53]],H.mix(k,g.C.shade,.25),4);}}},
    {id:'pool',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[370,355],[475,333],[796,335],[913,362],[975,430],[300,430]],H.grad(c,300,333,675,97,k));for(let i=0;i<9;i++){const q=F.mod(g.t*.19+i/9,1);c.save();c.globalAlpha*=.6*(1-q);c.strokeStyle=g.C.water;c.lineWidth=2;c.beginPath();c.ellipse(631,380,43+q*239,6+q*38,0,0,F.TAU);c.stroke();c.restore();}H.line(c,[[305,428],[450,418],[534,423]],g.C.water,3);}},
    {id:'water',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[535,63],[721,63],[727,188],[709,281],[752,370],[691,390],[568,382],[512,369],[546,267]],H.grad(c,514,63,240,327,k,.32,.18));H.poly(c,[[535,63],[562,68],[575,195],[559,283],[573,366],[526,375],[512,369],[546,267]],H.mix(k,g.C.pool,.42));H.poly(c,[[700,65],[721,63],[727,188],[709,281],[752,370],[720,379],[686,273]],H.mix(k,g.C.light,.35));for(let i=0;i<21;i++){const x=568+i*6.2,y=76+F.mod(g.t*103+i*37+g.seed,274);H.line(c,[[x+Math.sin(i)*5,y],[x+Math.sin(i+.4)*6,y+19+i%3*9]],H.mix(k,g.C.light,.65),2+i%3);}H.line(c,[[535,63],[596,67],[661,62],[721,63]],g.C.light,6);for(let i=0;i<12;i++)H.oval(c,539+i*17,369+Math.sin(g.t*1.5+i)*5,20+i%3*6,9,g.C.water);}},
    {id:'vines',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<13;i++){const x=i<6?25+i*68:888+(i-6)*57,y=44+i%3*52;H.line(c,[[x,y],[x+8,y+57],[x-4,y+113]],k,3);for(let j=0;j<5;j++)H.oval(c,x+(j%2?11:-4),y+21+j*18,10,5,H.mix(k,g.C.rim,j*.04));}for(const [x,y,s] of [[164,413,.65],[365,347,.55],[955,394,.75],[1144,331,.6]])fern(g,x,y,s,g.C.ferns);}},
    {id:'rocks',draw:(g,k)=>{const c=g.ctx;[[192,491,1.2],[1166,494,1.1],[1241,568,.6]].forEach(([x,y,s],i)=>g.part('boulder-'+i,k,a=>{H.shadow(c,x,y+7,55*s,12,g.C.shadow);H.poly(c,[[x-54*s,y],[x-40*s,y-39*s],[x+3*s,y-56*s],[x+45*s,y-31*s],[x+57*s,y]],H.grad(c,x-54*s,y-56*s,111*s,56*s,a));H.poly(c,[[x+3*s,y-56*s],[x+45*s,y-31*s],[x+57*s,y],[x+12*s,y-7*s]],H.mix(a,g.C.shade,.35));H.line(c,[[x-40*s,y-39*s],[x+3*s,y-56*s],[x+31*s,y-40*s]],g.C.rim,2);fern(g,x-40*s,y, .35*s,g.C.ferns);}));}},
    {id:'rainbow',draw:(g)=>{if(g.time!=='day')return;const c=g.ctx;c.save();c.globalAlpha*=.25;g.C.rainbow.forEach((a,i)=>{c.beginPath();c.strokeStyle=a;c.lineWidth=5;c.ellipse(733,405,182-i*5,132-i*5,0,Math.PI,Math.PI*1.93);c.stroke();});c.restore();}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,rand=F.rng(g.seed+171);for(let i=0;i<30;i++){const a=rand()*F.TAU,u=F.mod(g.t*.24+rand(),1),x=635+Math.cos(a)*(35+u*150),y=375-Math.sin(u*Math.PI)*35+Math.sin(a)*11;c.save();c.globalAlpha*=Math.sin(u*Math.PI)*.55;H.oval(c,x,y,1+u*3,1+u*2,k);c.restore();}for(let i=0;i<3;i++)H.pool(c,568+i*80+Math.sin(g.t*.45+i)*18,376+i%2*12,87,18,k,.23);}},
    {id:'ferns',layer:'front',draw:(g,k)=>{[[20,725,1.55],[116,728,1.05],[1183,726,1.3],[1270,728,1.65]].forEach(([x,y,s],i)=>g.part('frond-'+i,k,a=>fern(g,x,y,s,a)));}}
  ]);
})();
