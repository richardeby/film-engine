/* EXPLAIN.placeStage.draw(ctx,V,o), EXPLAIN.placeStage.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Outdoor concert platform with layered curtains, truss, parked instruments,
   slow light drift, edge of an empty crowd pit; no audience faces or text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{cableRuns:'#da9c49',spikeTape:'#487f94',roadCase:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#77b4cc',horizon:'#63a9a7',wall:'#ad466d',floor:'#784d6b',trim:'#302e60',light:'#f9ebbe',accent:'#df3f85',fixture:'#4b4475',pot:'#b65566',curtains:'#cd3f79',truss:'#8296af',lights:'#f5d496',speakers:'#47497b',drums:'#e07035',microphone:'#577993',monitors:'#545c88',pit:'#674973',air:'#f9d9bf'},
    dusk:{cableRuns:'#c18963',spikeTape:'#5a6591',roadCase:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#d98ca7',horizon:'#9269a9',wall:'#b94f9a',floor:'#83598f',trim:'#3f2d6a',light:'#f6d0a2',accent:'#ec60aa',fixture:'#4a407f',pot:'#b04f7f',curtains:'#923b94',truss:'#8575ad',lights:'#f5c292',speakers:'#3b3865',drums:'#c66560',microphone:'#7886b1',monitors:'#4a4676',pit:'#4a3564',air:'#f3bfea'},
    night:{cableRuns:'#a98552',spikeTape:'#365975',roadCase:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#402a60',horizon:'#43336d',wall:'#5e2e88',floor:'#5f427d',trim:'#2a2257',light:'#f6c49f',accent:'#dd72c9',fixture:'#5d478c',pot:'#954c8c',curtains:'#7f2e83',truss:'#7669a7',lights:'#f5c293',speakers:'#2b2b54',drums:'#ad4e88',microphone:'#7788be',monitors:'#393b6b',pit:'#212246',air:'#c794e1'}
  };
  H.register('placeStage',PALETTES,{microphone:[640,561,1],drums:[646,480,1],wing:[188,521,1],pit:[640,675,1]},H.base(true,'wood',{pools:[[395,550,160,70],[850,560,190,75]]}).concat([
    {id:'curtains',draw:(g,k)=>{const c=g.ctx;g.part('rear',k,a=>{H.panel(c,126,132,1028,298,a,0);for(let i=0;i<18;i++)H.panel(c,133+i*57,133,27,295,H.mix(a,i%2?'#ffffff':'#15202c',.12),7);});g.part('left',k,a=>H.poly(c,[[89,107],[244,107],[218,345],[170,458],[89,458]],H.mix(a,'#15202c',.15)));g.part('right',k,a=>H.poly(c,[[1036,107],[1191,107],[1191,458],[1110,458],[1062,345]],H.mix(a,'#15202c',.15)));}},
    {id:'truss',draw:(g,k)=>{const c=g.ctx;H.line(c,[[91,454],[91,84],[1189,84],[1189,454]],k,7);H.line(c,[[113,454],[113,110],[1167,110],[1167,454]],k,6);for(let i=0;i<25;i++){const x=111+i*42;H.line(c,[[x,85],[x+21,109],[x+42,85]],k,3);}for(let i=0;i<8;i++){const y=113+i*42;H.line(c,[[91,y],[113,y+21],[91,y+42]],k,3);H.line(c,[[1189,y],[1167,y+21],[1189,y+42]],k,3);}}},
    {id:'lights',draw:(g,k)=>{const c=g.ctx;[300,490,790,980].forEach((x,i)=>g.part('spot-'+i,i%2?g.C.accent:k,a=>{H.panel(c,x-21,114,42,33,g.C.fixture,6);H.oval(c,x,148,16,5,a);H.glow(c,x,148,65,a,g.time==='day'?.25:.55);const drift=Math.sin(g.t*.48+i)*58;c.save();c.globalAlpha*=g.time==='day'?.13:.24;H.poly(c,[[x-12,150],[x+12,150],[x+drift+98,570],[x+drift-98,570]],a);c.restore();H.glow(c,x+drift,498,117,a,g.time==='day'?.19:.4);}));}},
    {id:'speakers',draw:(g,k)=>{const c=g.ctx;[142,1019].forEach((x,i)=>g.part('stack-'+i,k,a=>{H.slab(c,x,287,118,184,a);[337,412].forEach(y=>{H.oval(c,x+59,y,35,35,H.mix(a,'#15202c',.45));H.oval(c,x+59,y,15,15,H.mix(a,'#ffffff',.1));});H.panel(c,x+17,299,84,12,g.C.trim,3);}));}},
    {id:'drums',draw:(g,k)=>{const c=g.ctx;g.part('kick',k,a=>{H.oval(c,640,423,48,48,a);H.oval(c,640,423,39,39,g.C.light);H.oval(c,655,439,10,10,g.C.trim);});g.part('toms',k,a=>{[591,669].forEach(x=>{H.panel(c,x,363,42,37,a,8);H.oval(c,x+21,363,21,7,g.C.light);});});g.part('cymbals',g.C.light,a=>{[548,738].forEach(x=>{H.line(c,[[x,339],[x,465]],g.C.microphone,4);H.line(c,[[x-20,470],[x,452],[x+20,470]],g.C.microphone,3);H.oval(c,x,339,39,5,a);});});}},
    {id:'microphone',draw:(g,k)=>{const c=g.ctx;H.line(c,[[640,564],[640,365],[665,351]],k,4);H.line(c,[[662,352],[677,345]],g.C.trim,10);H.line(c,[[609,568],[640,550],[674,568]],k,4);}},

    {id:'cableRuns',draw:(g,k)=>{const c=g.ctx;H.line(c,[[642,567],[691,581],[734,577],[776,596],[1049,595],[1071,476]],k,3);for(let i=0;i<3;i++){c.strokeStyle=k;c.lineWidth=3;c.beginPath();c.ellipse(1007+i*2,570+i*3,32,12,0,0,Math.PI*2);c.stroke();}H.panel(c,1039,586,33,16,k,3);}},
    {id:'spikeTape',draw:(g,k)=>{const c=g.ctx;for(const x of [604,681,884]){H.line(c,[[x,559],[x+16,567]],k,4);H.line(c,[[x+3,570],[x+13,556]],k,4);}}},
    {id:'roadCase',draw:(g,k)=>{const c=g.ctx;H.shadow(c,66,556,63,12,g.C.shadow);H.slab(c,12,472,94,69,k);H.line(c,[[15,494],[104,494]],g.C.truss,4);H.line(c,[[23,476],[23,537]],g.C.truss,5);H.line(c,[[95,476],[95,537]],g.C.truss,5);H.panel(c,49,508,23,9,g.C.trim,2);H.wheel(c,29,548,8,g.C.trim);H.wheel(c,91,548,8,g.C.trim);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'monitors',layer:'front',draw:(g,k)=>{[355,822].forEach((x,i)=>g.part('wedge-'+i,k,a=>{H.poly(g.ctx,[[x,628],[x+15,603],[x+94,603],[x+111,642],[x+2,642]],a);H.line(g.ctx,[[x+22,610],[x+84,610]],H.mix(a,'#ffffff',.16),4);}));}},
    {id:'pit',layer:'front',draw:(g,k)=>{const c=g.ctx;H.box(c,0,691,1280,29,k);H.line(c,[[0,692],[1280,692]],g.C.truss,5);for(let i=0;i<17;i++)H.line(c,[[i*80,695],[i*80,720]],g.C.truss,3);}}
  ]));
})();
