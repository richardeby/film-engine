/* EXPLAIN.placeKitchen.draw(ctx,V,o), EXPLAIN.placeKitchen.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Sage and apricot home kitchen; kettle steam and soft window light. No text.
   Counter mark stands behind the separate foreground island face. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{prepBoard:'#da9c49',utensilCrock:'#487f94',teaTowel:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#91bfc9',wall:'#b4c9ae',floor:'#c09258',trim:'#356f70',light:'#faf0ca',accent:'#69b48b',fixture:'#d06f30',pot:'#db6d3c',window:'#90e1cc',cabinets:'#67b286',counter:'#f8e5b6',sink:'#8bc3ba',stove:'#5d8377',fridge:'#efaf56',shelves:'#cb793e',kettle:'#ed8042',pendants:'#f8eab5',island:'#5fa680',plants:'#4ea06e',air:'#faefcc'},
    dusk:{prepBoard:'#c18963',utensilCrock:'#5a6591',teaTowel:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#e5af9d',wall:'#e5b392',floor:'#b88064',trim:'#926155',light:'#f7d3a6',accent:'#60a18d',fixture:'#9f5648',pot:'#b75748',window:'#c099b6',cabinets:'#5e9a80',counter:'#f3be88',sink:'#7cada7',stove:'#54837c',fridge:'#d59052',shelves:'#ac6c49',kettle:'#d9774c',pendants:'#f7d9a7',island:'#5e9580',plants:'#589174',air:'#f9d9bd'},
    night:{prepBoard:'#a98552',utensilCrock:'#365975',teaTowel:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#618777',wall:'#587f6a',floor:'#836e53',trim:'#385d4e',light:'#f7e1ae',accent:'#4a9577',fixture:'#83593d',pot:'#a6633b',window:'#28627b',cabinets:'#43826d',counter:'#d7af72',sink:'#5fa59b',stove:'#35645b',fridge:'#b48d42',shelves:'#886b3e',kettle:'#c57533',pendants:'#f7dea9',island:'#3b7e64',plants:'#428b6c',air:'#badfa3'}
  };
  H.register('placeKitchen',PALETTES,{counter:[651,626,1],sink:[485,479,1],stove:[1035,476,-1]},H.base(false,'tile',{window:[365,117,300],pools:[[460,535,220,80],[830,550,240,85]]}).concat([
    {id:'window',draw:(g,k)=>H.window(g,365,117,300,187,k)},
    {id:'cabinets',draw:(g,k)=>{const c=g.ctx;[43,196,731,884,1037].forEach((x,i)=>g.part('door-'+i,k,a=>{H.panel(c,x,130,135,165,a,5);H.line(c,[[x+14,147],[x+121,147],[x+121,279],[x+14,279],[x+14,147]],H.mix(a,'#ffffff',.16),3);H.line(c,[[x+112,215],[x+112,238]],g.C.trim,4);}));}},
    {id:'counter',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<7;i++)g.part('base-'+i,g.C.cabinets,a=>{H.panel(c,253+i*132,346,124,89,a,3);H.line(c,[[280+i*132,361],[347+i*132,361]],g.C.trim,3);});H.slab(c,242,337,940,17,k);}},
    {id:'sink',draw:(g,k)=>{const c=g.ctx;H.oval(c,490,333,63,13,k);H.oval(c,490,332,49,8,H.mix(k,'#15202c',.4));H.line(c,[[523,326],[523,293],[508,283],[493,289],[493,303]],k,7);}},
    {id:'fridge',draw:(g,k)=>{const c=g.ctx;H.panel(c,58,306,148,181,k,10);H.line(c,[[60,369],[203,369]],g.C.trim,4);H.line(c,[[184,324],[184,351]],g.C.trim,5);H.line(c,[[184,391],[184,437]],g.C.trim,5);}},
    {id:'stove',draw:(g,k)=>{const c=g.ctx;H.panel(c,965,348,166,88,k,5);H.panel(c,986,369,125,48,H.mix(k,'#15202c',.45),5);H.line(c,[[993,361],[1104,361]],g.C.counter,4);for(let i=0;i<4;i++)H.oval(c,981+i*44,336,17,5,k);}},
    {id:'shelves',draw:(g,k)=>{const c=g.ctx;H.slab(c,713,305,185,9,k);for(let i=0;i<4;i++)g.part('jar-'+i,H.mix(g.C.kettle,'#ffffff',i*.15),a=>{H.panel(c,728+i*43,264-i%2*12,28,39+i%2*12,a,5);H.box(c,726+i*43,260-i%2*12,32,6,g.C.trim,2);});}},
    {id:'kettle',draw:(g,k)=>{const c=g.ctx;H.oval(c,900,321,24,17,k);H.line(c,[[882,313],[872,296],[881,294]],k,8);H.line(c,[[909,308],[922,301],[929,313],[923,325]],g.C.trim,4);H.box(c,892,300,16,6,g.C.trim,3);g.part('steam',g.C.light,a=>H.steam(g,882,291,a));}},
    {id:'pendants',draw:(g,k)=>{[430,812].forEach((x,i)=>g.part('lamp-'+i,k,a=>H.lamp(g,x,76,a)));}},
    {id:'plants',draw:(g,k)=>H.plant(g,1169,337,.5,k)},

    {id:'prepBoard',draw:(g,k)=>{const c=g.ctx;H.slab(c,580,322,101,7,k);H.oval(c,594,318,6,3,g.C.trim);H.line(c,[[611,314],[649,307]],g.C.sink,7);H.line(c,[[650,307],[665,304]],g.C.trim,6);for(let i=0;i<3;i++)H.oval(c,619+i*13,319,6,3,g.C.plants);}},
    {id:'utensilCrock',draw:(g,k)=>{const c=g.ctx;H.panel(c,1124,297,32,36,k,7);H.oval(c,1140,297,16,5,g.C.trim);for(let i=0;i<3;i++){H.line(c,[[1132+i*8,307],[1126+i*13,267-i%2*8]],g.C.shelves,4);H.oval(c,1126+i*13,263-i%2*8,5,9,g.C.shelves);}}},
    {id:'teaTowel',draw:(g,k)=>{const c=g.ctx;H.line(c,[[792,363],[875,363]],g.C.trim,4);H.panel(c,815,359,42,64,k,3);for(let i=0;i<3;i++)H.line(c,[[822+i*12,366],[822+i*12,417]],g.C.cabinets,2);H.line(c,[[818,410],[853,410]],g.C.kettle,4);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'island',layer:'front',draw:(g,k)=>{const c=g.ctx;H.shadow(c,645,705,202,13,g.C.trim);H.slab(c,453,652,380,50,k);g.part('top',g.C.counter,a=>H.slab(c,441,635,405,19,a));g.part('bowl',g.C.kettle,a=>{H.oval(c,780,620,32,12,a);H.poly(c,[[749,620],[759,636],[800,636],[812,620]],a);for(let i=0;i<3;i++)H.oval(c,767+i*13,615-i%2*8,10,9,g.C.fridge);});}}
  ]));
})();
