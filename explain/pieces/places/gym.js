/* EXPLAIN.placeGym.draw(ctx,V,o), EXPLAIN.placeGym.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Commercial gym: racks, cable station, treadmill, dumbbells, ambient fan.
   Equipment remains parked, mirror is abstract planes, no faces or text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{chalkBucket:'#da9c49',benchTowel:'#487f94',waterBottle:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#82b2c3',wall:'#79a8a9',floor:'#355e70',trim:'#203e5c',light:'#ecf9c0',accent:'#ebc62c',fixture:'#467472',pot:'#b07845',windows:'#99dcd5',mirror:'#8ecabe',rack:'#ebbf24',weights:'#335d6e',cable:'#57ab95',treadmill:'#7dc478',bench:'#ec8233',fan:'#74b399',lights:'#f5f8ae',foreground:'#d8bb27',air:'#d7efb9'},
    dusk:{chalkBucket:'#c18963',benchTowel:'#5a6591',waterBottle:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#bfa29e',wall:'#bc9b92',floor:'#605b7a',trim:'#383d65',light:'#f6d89f',accent:'#eca238',fixture:'#5a527c',pot:'#a85950',windows:'#ad86bd',mirror:'#7b98b2',rack:'#dd9d34',weights:'#3f4975',cable:'#58959f',treadmill:'#7fad81',bench:'#cf7250',fan:'#7291a9',lights:'#f7daaa',foreground:'#c1963b',air:'#eeccb9'},
    night:{chalkBucket:'#a98552',benchTowel:'#365975',waterBottle:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#3b6066',wall:'#406f6f',floor:'#2f4e58',trim:'#1f3a4f',light:'#cef7aa',accent:'#b7d235',fixture:'#4b7d7e',pot:'#886d42',windows:'#225075',mirror:'#41838c',rack:'#a8c134',weights:'#294d6b',cable:'#399586',treadmill:'#69aa5d',bench:'#bc7c3d',fan:'#5ea390',lights:'#ddf7a8',foreground:'#95ac2f',air:'#9fdebe'}
  };
  H.register('placeGym',PALETTES,{rack:[315,505,1],machine:[1020,525,-1],bench:[807,563,-1]},H.base(false,'rubber',{window:[79,105,180],pools:[[460,540,230,85],[830,550,230,85]]}).concat([
    {id:'windows',draw:(g,k)=>{[79,1017].forEach((x,i)=>g.part('window-'+i,k,a=>H.window(g,x,105,180,111,a)));}},
    {id:'mirror',draw:(g,k)=>{const c=g.ctx;H.panel(c,381,153,507,243,g.C.trim,5);g.part('glass',k,a=>{H.panel(c,389,161,491,227,a,1);H.poly(c,[[392,165],[579,165],[836,384],[647,384]],H.mix(a,'#ffffff',.12));H.poly(c,[[723,165],[758,165],[880,279],[880,313]],H.mix(a,'#ffffff',.18));});H.line(c,[[637,160],[637,387]],g.C.trim,3);}},
    {id:'rack',draw:(g,k)=>{const c=g.ctx;g.part('frame',k,a=>{H.line(c,[[111,494],[111,247],[335,247],[335,494]],a,11);H.line(c,[[98,496],[148,496]],a,10);H.line(c,[[309,496],[355,496]],a,10);for(let i=0;i<7;i++){H.oval(c,112,280+i*24,2.5,2.5,g.C.trim);H.oval(c,335,280+i*24,2.5,2.5,g.C.trim);}});g.part('barbell',g.C.weights,a=>{H.line(c,[[67,330],[377,330]],g.C.mirror,7);[80,94,105,341,352,366].forEach((x,i)=>H.panel(c,x,303+(i%3)*3,9,54-(i%3)*6,a,3));});}},
    {id:'weights',draw:(g,k)=>{const c=g.ctx;H.line(c,[[421,404],[421,463],[823,463],[823,404]],g.C.trim,8);H.line(c,[[410,418],[836,418]],g.C.rack,9);for(let i=0;i<8;i++)g.part('dumbbell-'+i,k,a=>{const x=430+i*52;H.line(c,[[x,405],[x+29,405]],g.C.mirror,6);H.panel(c,x-4,394,12,24,a,3);H.panel(c,x+24,394,12,24,a,3);});}},
    {id:'cable',draw:(g,k)=>{const c=g.ctx;H.line(c,[[948,487],[948,246],[1185,246],[1185,487]],k,14);g.part('stack',g.C.weights,a=>{for(let i=0;i<9;i++)H.panel(c,1141,354+i*12,30,9,a,2);});g.part('pulley',g.C.mirror,a=>{H.wheel(c,958,258,13,a);H.wheel(c,1173,258,13,a);H.line(c,[[966,258],[1163,258],[1163,351]],a,2);H.line(c,[[957,272],[981,334]],a,2);H.line(c,[[969,337],[993,330]],a,6);});H.slab(c,1036,447,70,13,g.C.bench);H.line(c,[[1068,456],[1068,490]],k,9);}},
    {id:'treadmill',draw:(g,k)=>{const c=g.ctx;H.slab(c,44,549,161,17,g.C.weights);H.line(c,[[184,547],[200,447],[160,434]],k,9);H.panel(c,146,416,64,27,k,5);g.part('screen',g.C.light,a=>H.panel(c,156,422,44,14,a,2));H.line(c,[[78,546],[183,546]],k,3);}},
    {id:'bench',draw:(g,k)=>{const c=g.ctx;H.line(c,[[729,535],[723,574]],g.C.rack,9);H.line(c,[[890,535],[899,574]],g.C.rack,9);H.slab(c,709,520,200,17,k);}},
    {id:'fan',draw:(g,k)=>H.fan(g,938,120,33,k)},
    {id:'lights',draw:(g,k)=>{[365,735].forEach((x,i)=>g.part('strip-'+i,k,a=>{H.panel(g.ctx,x,79,198,8,a,4);H.glow(g.ctx,x+99,95,150,a,g.time==='day'?.25:.52);}));}},

    {id:'chalkBucket',draw:(g,k)=>{const c=g.ctx;H.shadow(c,387,509,32,9,g.C.shadow);H.panel(c,366,477,41,31,k,5);H.oval(c,386,477,21,6,g.C.light);H.line(c,[[366,481],[357,467],[365,455],[399,455],[414,469],[407,483]],g.C.mirror,3);H.pool(c,386,515,43,10,g.C.light,.18);}},
    {id:'benchTowel',draw:(g,k)=>{const c=g.ctx;H.panel(c,816,510,40,36,k,4);H.line(c,[[825,514],[825,542]],g.C.bench,3);H.line(c,[[847,514],[847,542]],g.C.bench,3);}},
    {id:'waterBottle',draw:(g,k)=>{const c=g.ctx;H.panel(c,871,485,16,32,k,5);H.box(c,874,480,10,7,g.C.trim,2);H.line(c,[[875,491],[875,510]],g.C.light,2);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'foreground',layer:'front',draw:(g,k)=>{const c=g.ctx;g.part('mat',k,a=>H.poly(c,[[35,646],[229,646],[262,711],[19,711]],a));g.part('plates',g.C.weights,a=>{for(let i=0;i<3;i++){H.oval(c,1159,686-i*12,64,15,a);H.oval(c,1159,684-i*12,12,4,g.C.floor);}});}}
  ]));
})();
