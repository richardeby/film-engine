/* EXPLAIN.placeStreet.draw(ctx,V,o), EXPLAIN.placeStreet.marks(V,o).
   V={ox,oy,s}, 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,
   labels,highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Pedestrian pavement, colourful unbranded shopfronts, distant passing traffic.
   Signs are blank shapes. Marks are stable floor points in screen pixels. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,drain:'#da9c49',cycleStand:'#487f94',deliveryCrates:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#78bddb',horizon:'#78bbca',wall:'#d9ab69',floor:'#bf9c79',trim:'#3d607a',light:'#f9edbd',accent:'#ee6f47',fixture:'#468189',pot:'#e56e44',shopLeft:'#ef6d52',shopRight:'#50bab0',windows:'#8ee5e5',door:'#4a8995',awning:'#edab3c',lamps:'#f7ecae',planters:'#4fa867',bench:'#d1833f',curb:'#7da6a8',traffic:'#dd442f',air:'#faf2cc'},
    dusk:{keySide:-1,drain:'#c18963',cycleStand:'#5a6591',deliveryCrates:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#ea90a5',horizon:'#9b7eb6',wall:'#c6878a',floor:'#bd9898',trim:'#5b5682',light:'#f6cc99',accent:'#e4665a',fixture:'#52609a',pot:'#b6556f',shopLeft:'#cf5175',shopRight:'#56a4b3',windows:'#f3b381',door:'#5669a2',awning:'#ee984a',lamps:'#f6d399',planters:'#619388',bench:'#af7565',curb:'#68739f',traffic:'#dc5b81',air:'#f9e0be'},
    night:{keySide:-1,drain:'#a98552',cycleStand:'#365975',deliveryCrates:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#403b73',horizon:'#3a417b',wall:'#6e5283',floor:'#5c5a81',trim:'#333664',light:'#f7dca8',accent:'#c27bc5',fixture:'#4e5b84',pot:'#a7527d',shopLeft:'#90416c',shopRight:'#348496',windows:'#f2be78',door:'#3a5e8d',awning:'#c78557',lamps:'#f6d99e',planters:'#3d8881',bench:'#956957',curb:'#435679',traffic:'#b45996',air:'#bba9df'}
  };
  H.register('placeStreet',PALETTES,{shop:[380,477,1],door:[873,481,-1],bench:[1080,558,-1]},H.base(true,'tile',{pools:[[580,550,170,75],[1200,560,170,75]],fromRight:true,window:[790,90,260]}).concat([
    {id:'traffic',draw:(g,k)=>{const c=g.ctx;H.box(c,0,330,1280,35,g.C.trim);const x=F.mod(g.t*28+g.seed*11+210,1460)-150;H.panel(c,x,338,112,21,k,5);H.poly(c,[[x+20,338],[x+34,321],[x+77,321],[x+92,338]],H.mix(k,'#ffffff',.3));H.wheel(c,x+24,359,8,g.C.trim);H.wheel(c,x+91,359,8,g.C.trim);}},
    {id:'shopLeft',draw:(g,k)=>{const c=g.ctx;H.panel(c,35,113,494,319,k,0);H.box(c,28,106,508,16,H.mix(k,'#ffffff',.3));g.part('upper-windows',g.C.windows,a=>{[79,244,409].forEach(x=>H.window(g,x,143,71,67,a));});g.part('sign',g.C.light,a=>H.panel(c,163,235,237,29,a,8));g.part('display',g.C.windows,a=>{H.window(g,66,290,277,122,a);H.panel(c,89,365,42,38,g.C.awning,4);H.panel(c,155,340,54,63,g.C.shopRight,4);H.oval(c,261,386,30,21,g.C.shopLeft);});}},
    {id:'shopRight',draw:(g,k)=>{const c=g.ctx;H.panel(c,719,151,520,281,k,0);H.box(c,711,142,536,17,H.mix(k,'#ffffff',.2));g.part('upper-windows',g.C.windows,a=>{[763,929,1095].forEach(x=>H.window(g,x,179,80,58,a));});g.part('display',g.C.windows,a=>{H.window(g,947,295,258,116,a);for(let i=0;i<4;i++){H.panel(c,967+i*55,363,34,41,H.mix(k,'#ffffff',i*.1),3);}H.line(c,[[958,361],[1196,361]],g.C.trim,4);});g.part('sign',g.C.light,a=>H.panel(c,931,253,211,24,a,12));}},
    {id:'door',draw:(g,k)=>{const c=g.ctx;[371,820].forEach((x,i)=>g.part('entry-'+i,k,a=>{H.panel(c,x,293,92,137,a,2);H.panel(c,x+9,302,74,95,g.C.windows,2);H.line(c,[[x+75,354],[x+75,378]],g.C.light,4);H.slab(c,x-8,428,108,10,g.C.trim);}));}},
    {id:'awning',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[48,274],[493,274],[515,299],[26,299]],k);for(let i=0;i<9;i++)g.part('stripe-'+i,H.mix(k,'#ffffff',.5),a=>{const x=48+i*49;H.poly(c,[[x,274],[x+25,274],[x+26,299],[x-2,299]],a);});H.box(c,27,299,487,10,k,3);}},
    {id:'lamps',draw:(g,k)=>{const c=g.ctx;[580,1250].forEach((x,i)=>g.part('post-'+i,k,a=>{H.line(c,[[x,474],[x,223]],g.C.fixture,7);H.panel(c,x-21,206,42,43,g.C.fixture,4);H.panel(c,x-15,213,30,27,a,3);H.glow(c,x,230,95,a,g.time==='day'?.22:.58);H.oval(c,x,476,18,5,g.C.fixture);}));}},
    {id:'bench',draw:(g,k)=>{const c=g.ctx;H.box(c,1020,460,9,78,g.C.trim);H.box(c,1165,460,9,78,g.C.trim);for(let i=0;i<3;i++)H.panel(c,1007,455+i*14,180,9,k,2);H.slab(c,1002,505,190,10,k);}},
    {id:'planters',draw:(g,k)=>{g.part('left',k,a=>H.plant(g,53,512,.8,a));g.part('right',k,a=>H.plant(g,1204,555,.8,a));}},

    {id:'drain',draw:(g,k)=>{const c=g.ctx;H.panel(c,733,645,118,23,k,3);for(let i=0;i<10;i++)H.line(c,[[743+i*10,650],[740+i*10,663]],g.C.shadow,4);}},
    {id:'cycleStand',draw:(g,k)=>{const c=g.ctx;H.shadow(c,683,507,85,12,g.C.shadow);H.line(c,[[622,501],[622,447],[694,447],[694,501]],k,5);for(const x of [609,722]){H.oval(c,x,477,29,29,g.C.trim);H.oval(c,x,477,24,24,g.C.floor);}H.line(c,[[609,477],[643,435],[676,477],[609,477],[660,443],[711,443],[722,477]],g.C.accent,5);H.line(c,[[711,443],[708,424],[695,421]],k,4);H.line(c,[[636,434],[653,434]],k,6);}},
    {id:'deliveryCrates',draw:(g,k)=>{const c=g.ctx;H.shadow(c,94,454,61,10,g.C.shadow);for(let j=0;j<2;j++){H.slab(c,48+j*15,433-j*32,78,28,k);for(let i=0;i<4;i++)H.line(c,[[54+j*15+i*18,439-j*32],[54+j*15+i*18,455-j*32]],g.C.trim,3);}H.panel(c,78,382,43,15,g.C.awning,4);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'curb',layer:'front',draw:(g,k)=>{const c=g.ctx;H.box(c,0,685,1280,35,k);H.line(c,[[0,687],[1280,687]],H.mix(k,'#ffffff',.4),5);for(let i=0;i<10;i++)H.line(c,[[i*140,688],[i*140,720]],g.C.trim,2);}}
  ]));
})();
