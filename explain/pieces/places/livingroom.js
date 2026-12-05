/* EXPLAIN.placeLivingroom.draw(ctx,V,o), EXPLAIN.placeLivingroom.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Terracotta and rose home, upholstered sofa, patterned rug, books, plants,
   soft lamp glow and cup steam. Art is abstract geometry; no text or faces. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{throw:'#da9c49',slippers:'#487f94',recordPlayer:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#8eb8c7',wall:'#d59c80',floor:'#ae704c',trim:'#4d5c7c',light:'#faecc9',accent:'#d85457',fixture:'#cd843f',pot:'#dd7244',window:'#a1dbb6',curtains:'#ee9c45',sofa:'#d85d6d',rug:'#efa34f',shelves:'#b76e3e',art:'#69bba8',plants:'#55a76f',lamp:'#f8deaf',table:'#bb6f40',air:'#faeac9'},
    dusk:{throw:'#c18963',slippers:'#5a6591',recordPlayer:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#dd909f',wall:'#d88d9b',floor:'#b87484',trim:'#875775',light:'#f8d8b0',accent:'#c46996',fixture:'#a87065',pot:'#c0666e',window:'#9995d1',curtains:'#ce7585',sofa:'#be5a87',rug:'#d58d76',shelves:'#9c6467',art:'#75a5be',plants:'#618e9d',lamp:'#f7d6ae',table:'#a76965',air:'#f9c4d5'},
    night:{throw:'#a98552',slippers:'#365975',recordPlayer:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#6c466c',wall:'#7a4d73',floor:'#785869',trim:'#46365e',light:'#f7daa6',accent:'#b96c9b',fixture:'#956a5a',pot:'#9f5672',window:'#2d5286',curtains:'#a46180',sofa:'#9f4f7e',rug:'#b98467',shelves:'#835b55',art:'#5a94ac',plants:'#42858b',lamp:'#f7daa4',table:'#996853',air:'#ddaed3'}
  };
  H.register('placeLivingroom',PALETTES,{sofa:[639,525,1],window:[266,481,1],table:[820,614,-1]},H.base(false,'wood',{window:[105,106,304],pools:[[475,560,270,90],[940,550,220,80]]}).concat([
    {id:'window',draw:(g,k)=>H.window(g,105,106,304,228,k)},
    {id:'curtains',draw:(g,k)=>{const c=g.ctx;H.line(c,[[75,88],[437,88]],g.C.trim,6);[78,368].forEach((x,i)=>g.part('panel-'+i,k,a=>{H.poly(c,[[x,94],[x+69,94],[x+58,263],[x+73,397],[x-4,397]],H.grad(c,x,94,73,303,a));for(let j=0;j<3;j++)H.line(c,[[x+12+j*18,102],[x+10+j*15,258],[x+12+j*19,390]],H.mix(a,'#ffffff',.15),3);}));}},
    {id:'art',draw:(g,k)=>{const c=g.ctx;H.panel(c,539,111,279,182,g.C.trim,4);g.part('print',k,a=>{H.panel(c,551,123,255,158,g.C.light,1);H.oval(c,645,184,43,43,a);H.poly(c,[[565,265],[661,201],[742,265]],g.C.sofa);H.poly(c,[[676,265],[756,162],[793,265]],H.mix(a,'#15202c',.14));});}},
    {id:'rug',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[301,499],[923,499],[1057,644],[218,644]],H.grad(c,218,499,839,145,k));H.line(c,[[320,513],[906,513],[1005,627],[260,627],[320,513]],H.mix(k,'#ffffff',.3),5);for(let i=0;i<7;i++)H.poly(c,[[354+i*73,558],[371+i*73,544],[388+i*73,558],[371+i*73,572]],H.mix(k,'#ffffff',.2));}},
    {id:'sofa',draw:(g,k)=>{const c=g.ctx;H.shadow(c,657,501,221,19,g.C.trim);H.panel(c,449,333,413,117,k,24);g.part('seat',H.mix(k,'#ffffff',.12),a=>{H.panel(c,457,413,397,59,a,16);H.line(c,[[654,420],[654,461]],k,3);});g.part('arms',k,a=>{H.panel(c,429,390,45,92,a,17);H.panel(c,841,390,45,92,a,17);});g.part('cushions',g.C.curtains,a=>{H.panel(c,478,360,69,61,a,12);H.panel(c,761,360,66,61,g.C.art,12);});H.line(c,[[465,480],[460,498]],g.C.trim,9);H.line(c,[[853,480],[858,498]],g.C.trim,9);}},
    {id:'shelves',draw:(g,k)=>H.shelf(g,991,187,196,4,k)},
    {id:'plants',draw:(g,k)=>{g.part('left',k,a=>H.plant(g,113,519,1.1,a));g.part('right',k,a=>H.plant(g,1190,519,.8,a));}},
    {id:'lamp',draw:(g,k)=>{const c=g.ctx;H.line(c,[[940,484],[940,276]],g.C.fixture,7);H.oval(c,940,488,36,8,g.C.fixture);H.poly(c,[[899,286],[912,223],[969,223],[984,286]],g.C.curtains);H.oval(c,941,286,41,8,k);H.glow(c,941,298,140,k,g.time==='day'?.25:.58);}},

    {id:'throw',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[470,353],[518,357],[529,413],[522,468],[476,470],[483,409]],H.grad(c,470,353,59,117,k));for(let i=0;i<5;i++)H.line(c,[[478+i*9,362],[488+i*8,410],[483+i*8,461]],g.C.rug,2);for(let i=0;i<6;i++)H.line(c,[[477+i*8,466],[477+i*8,479]],k,2);}},
    {id:'slippers',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<2;i++){H.shadow(c,854+i*26,526-i*4,16,5,g.C.shadow);H.oval(c,854+i*26,521-i*4,13,6,k);H.panel(c,850+i*26,513-i*4,17,10,k,5);}}},
    {id:'recordPlayer',draw:(g,k)=>{const c=g.ctx;H.slab(c,1010,371,109,17,k);H.oval(c,1048,368,26,8,g.C.trim);H.oval(c,1048,368,7,2,g.C.art);H.line(c,[[1104,367],[1082,365],[1074,369]],g.C.light,3);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'table',layer:'front',draw:(g,k)=>{const c=g.ctx;H.line(c,[[563,658],[556,696]],g.C.trim,8);H.line(c,[[788,658],[795,696]],g.C.trim,8);H.oval(c,675,655,151,33,k);H.oval(c,675,647,151,31,H.mix(k,'#ffffff',.2));g.part('books',g.C.art,a=>{H.slab(c,596,633,88,9,a);H.slab(c,604,625,80,8,g.C.sofa);});g.part('cup',g.C.light,a=>{H.panel(c,731,608,28,29,a,5);H.oval(c,761,621,8,9,a);H.oval(c,745,609,13,4,g.C.trim);H.steam(g,743,603,a);});}}
  ]));
})();
