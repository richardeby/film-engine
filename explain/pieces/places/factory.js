/* Original 1280x720 factory stage. Shared places contract, floor and materials.
   All motion is stateless; labels are accepted by H.register and never painted. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{far:'#789fac',wall:'#b9d6cf',floor:'#91b0af',trim:'#345568',shade:'#25476b',shadow:'#253e61',rim:'#ffe6ad',haze:'#9dcbd5',light:'#fff0bd',accent:'#ee9a38',fixture:'#446b7b',air:'#eaf8dc',windows:'#8acddd',structure:'#608a94',conveyor:'#447e89',products:'#e8bd71',robots:'#ed8540',station:'#53a79f',safety:'#f9d570',lights:'#fff2c2',frontConveyor:'#3d7d88'},
    dusk:{far:'#827996',wall:'#b5a7b2',floor:'#938f9e',trim:'#4e4d73',shade:'#44375f',shadow:'#343050',rim:'#ffd39b',haze:'#b8a5bd',light:'#ffcd8d',accent:'#ee8e68',fixture:'#665d7d',air:'#f3d7be',windows:'#d69e9c',structure:'#7a788d',conveyor:'#607e93',products:'#dfa46e',robots:'#dd765b',station:'#699a9a',safety:'#edbc65',lights:'#ffdb9c',frontConveyor:'#56687e'},
    night:{far:'#243c59',wall:'#38566a',floor:'#354e64',trim:'#20374f',shade:'#202d50',shadow:'#192940',rim:'#a7e9ec',haze:'#567d98',light:'#a9f4ee',accent:'#d88f48',fixture:'#456478',air:'#8ec5d2',windows:'#32637c',structure:'#3f6479',conveyor:'#306879',products:'#c89a63',robots:'#bb7043',station:'#3c8586',safety:'#c5a450',lights:'#c2fbef',frontConveyor:'#285367'}
  };
  function belt(g,x,y,w,col){const c=g.ctx;H.shadow(c,x+w/2,y+77,w*.53,13,g.C.shadow);for(const xx of [x+20,x+w-25]){H.box(c,xx,y+15,10,59,g.C.trim);H.panel(c,xx-9,y+68,29,7,g.C.structure,2);}H.slab(c,x,y,w,30,col);H.panel(c,x+5,y-9,w-9,17,g.C.trim,5);for(let i=0;i<Math.floor(w/22);i++){const xx=x+11+i*22;H.line(c,[[xx,y-5],[xx,y+4]],g.C.structure,7);}H.line(c,[[x+4,y+11],[x+w-4,y+11]],g.C.light,2);}
  H.register('placeFactory',PALETTES,{line:[390,545,1],robot:[800,540,-1],station:[1060,550,-1]},H.base(false,'tile',{pools:[[320,530,250,75],[960,540,250,80]]}).concat([
    {id:'windows',draw:(g,k)=>{for(let i=0;i<5;i++)g.part('pane-'+i,k,a=>H.window(g,120+i*217,99,170,102,a));}},
    {id:'structure',draw:(g,k)=>{const c=g.ctx;for(const x of [75,470,865,1200]){H.panel(c,x,55,16,369,k,2);H.box(c,x-8,407,32,19,g.C.trim,2);}H.line(c,[[50,223],[1230,223]],k,12);H.line(c,[[50,244],[1230,244]],g.C.trim,4);for(let i=0;i<11;i++)H.line(c,[[70+i*110,226],[120+i*110,243]],k,3);}},
    {id:'safety',draw:(g,k)=>{const c=g.ctx;H.line(c,[[115,506],[115,540],[545,540]],k,5);H.line(c,[[730,521],[915,521],[915,476]],k,5);H.line(c,[[1000,530],[1214,530]],k,5);for(let i=0;i<6;i++)H.line(c,[[130+i*23,520],[140+i*23,510]],k,4);}},
    {id:'conveyor',draw:(g,k)=>belt(g,135,416,495,k)},
    {id:'products',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<5;i++)g.part('housing-'+i,k,a=>{const x=152+F.mod(g.t*26+i*90+g.seed,440);H.slab(c,x,378,43,27,a);H.panel(c,x+9,364,25,14,g.C.station,4);H.line(c,[[x+7,387],[x+33,387]],g.C.light,3);});}},
    {id:'robots',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<2;i++)g.part('arm-'+i,k,a=>{const x=720+i*163,phase=g.t*.72+i*2+g.seed*.03,ex=x-35+Math.sin(phase)*19,ey=285+Math.cos(phase)*14,hx=x-107+Math.sin(phase)*28,hy=351+Math.cos(phase)*22;H.slab(c,x-33,423,72,27,g.C.structure);H.panel(c,x-20,377,45,45,a,8);H.line(c,[[x+2,383],[ex,ey],[hx,hy]],g.C.trim,28);H.line(c,[[x+2,383],[ex,ey],[hx,hy]],a,19);for(const [xx,yy] of [[x+2,383],[ex,ey],[hx,hy]]){H.oval(c,xx,yy,15,15,g.C.trim);H.oval(c,xx,yy,8,8,g.C.light);}const gap=12+Math.sin(phase)*4;H.line(c,[[hx-gap,hy+8],[hx-gap,hy+28],[hx-5,hy+32]],g.C.structure,5);H.line(c,[[hx+gap,hy+8],[hx+gap,hy+28],[hx+5,hy+32]],g.C.structure,5);});}},
    {id:'station',draw:(g,k)=>{const c=g.ctx;H.slab(c,1030,354,154,134,k);H.panel(c,1046,302,125,62,g.C.trim,7);H.panel(c,1056,312,105,41,g.C.windows,3);for(let i=0;i<4;i++)H.box(c,1065,321+i*7,61-i*9,3,g.C.light,1);H.slab(c,1019,373,177,14,g.C.structure);for(let i=0;i<4;i++)H.oval(c,1044+i*38,379,5,3,i===3?g.C.robots:g.C.light);H.panel(c,1045,409,125,63,k,3);H.line(c,[[1138,430],[1154,430]],g.C.trim,4);}},
    {id:'lights',draw:(g,k)=>{const c=g.ctx;for(const x of [215,590,965]){H.line(c,[[x,0],[x,63]],g.C.fixture,4);H.panel(c,x-95,61,190,12,g.C.fixture,3);H.box(c,x-87,73,174,7,k,3);H.glow(c,x,81,115,k,g.time==='day'?.18:.42);}}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontConveyor',layer:'front',draw:(g,k)=>{const c=g.ctx;belt(g,1000,648,300,k);H.slab(c,1118,613,66,30,g.C.products);H.panel(c,1130,595,39,18,g.C.station,5);H.panel(c,1016,663,44,18,g.C.robots,4);for(let i=0;i<4;i++)H.line(c,[[1080+i*23,665],[1090+i*23,678]],g.C.safety,5);}}
  ]));
})();
