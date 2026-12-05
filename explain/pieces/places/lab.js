/* EXPLAIN.placeLab.draw(ctx,V,o), EXPLAIN.placeLab.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Science workroom: benches, sink, hood, microscope, abstract glassware.
   Symbolic equipment, no experimental procedure, labels, brands or text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{pipetteRack:'#da9c49',washBottle:'#487f94',hoodStatus:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#83bbc8',wall:'#9bc9c4',floor:'#5a9e9f',trim:'#235b78',light:'#ebfacc',accent:'#64cda5',fixture:'#5db0a0',pot:'#af8961',windows:'#97eae4',benches:'#55bfaf',hood:'#96d2bf',glassware:'#50d9df',microscope:'#efa84e',sink:'#7ec0bb',shelves:'#7cc19a',lights:'#e9fac8',frontBench:'#55b4a9',air:'#e2facc'},
    dusk:{pipetteRack:'#c18963',washBottle:'#5a6591',hoodStatus:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#aacbc9',wall:'#a1cac4',floor:'#81b2b6',trim:'#4f8798',light:'#f7e6a5',accent:'#6fbfb9',fixture:'#67a0aa',pot:'#aa826b',windows:'#94b2e0',benches:'#5da5b2',hood:'#85b8c1',glassware:'#75cce2',microscope:'#d1966a',sink:'#78b1c3',shelves:'#77aaac',lights:'#f9eac1',frontBench:'#599faf',air:'#cbe2e8'},
    night:{pipetteRack:'#a98552',washBottle:'#365975',hoodStatus:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#2f7370',wall:'#3a7f78',floor:'#37807d',trim:'#215865',light:'#ccf8b4',accent:'#61c8ac',fixture:'#4e9590',pot:'#7b8b63',windows:'#245b87',benches:'#369f96',hood:'#63a79c',glassware:'#4fd5d1',microscope:'#c8a554',sink:'#60aaa5',shelves:'#53977e',lights:'#dbf9bb',frontBench:'#379188',air:'#a0ecce'}
  };
  function flask(g,x,y,col){const c=g.ctx;H.poly(c,[[x-9,y-48],[x+9,y-48],[x+9,y-28],[x+27,y],[x-27,y],[x-9,y-28]],H.mix(col,'#ffffff',.48));H.poly(c,[[x-17,y-18],[x+17,y-18],[x+23,y-3],[x-23,y-3]],col);H.line(c,[[x-10,y-48],[x+10,y-48]],g.C.trim,3);}
  H.register('placeLab',PALETTES,{bench:[327,507,1],hood:[1021,481,-1],sink:[767,479,-1]},H.base(false,'tile',{window:[60,103,435],pools:[[310,535,270,80],[825,545,270,85]]}).concat([
    {id:'windows',draw:(g,k)=>{[60,303].forEach((x,i)=>g.part('pane-'+i,k,a=>H.window(g,x,103,193,153,a)));}},
    {id:'shelves',draw:(g,k)=>{const c=g.ctx;[161,258].forEach((y,i)=>g.part('shelf-'+i,k,a=>{H.slab(c,554,y,236,10,a);for(let j=0;j<5;j++){H.panel(c,569+j*43,y-51,25,47,H.mix(g.C.glassware,'#ffffff',j*.08),5);H.box(c,568+j*43,y-56,27,7,g.C.trim,2);}}));}},
    {id:'hood',draw:(g,k)=>{const c=g.ctx;H.panel(c,881,112,318,318,k,8);g.part('chamber',g.C.windows,a=>{H.panel(c,898,184,284,147,H.mix(a,'#15202c',.23),3);H.panel(c,906,191,268,25,H.mix(a,'#ffffff',.28),2);H.glow(c,1040,239,98,g.C.light,g.time==='day'?.18:.38);});g.part('vent',g.C.trim,a=>{for(let i=0;i<13;i++)H.box(c,910+i*21,130,9,30,a,3);});H.slab(c,874,335,332,16,g.C.benches);}},
    {id:'benches',draw:(g,k)=>{const c=g.ctx;[51,630].forEach((x,i)=>g.part('bench-'+i,k,a=>{H.slab(c,x,359,544,86,a);H.slab(c,x-9,342,562,19,H.mix(a,'#ffffff',.48));for(let j=0;j<4;j++){H.line(c,[[x+13+j*132,375],[x+13+j*132,428]],g.C.trim,2);H.line(c,[[x+34+j*132,377],[x+92+j*132,377]],g.C.trim,4);}}));}},
    {id:'glassware',draw:(g,k)=>{[369,429,973,1041].forEach((x,i)=>g.part('flask-'+i,H.mix(k,i%2?'#f0c96b':'#ffffff',.2),a=>flask(g,x,337,a)));}},
    {id:'microscope',draw:(g,k)=>{const c=g.ctx;H.panel(c,175,328,98,12,k,5);H.line(c,[[247,328],[247,282],[220,262]],k,14);H.line(c,[[219,263],[202,234]],g.C.trim,18);H.line(c,[[199,230],[212,224]],k,9);H.line(c,[[191,300],[236,300]],g.C.trim,6);H.oval(c,244,284,10,10,g.C.trim);}},
    {id:'sink',draw:(g,k)=>{const c=g.ctx;H.oval(c,749,339,55,10,k);H.oval(c,749,339,43,6,g.C.trim);H.line(c,[[785,333],[785,289],[771,280],[757,289],[757,304]],k,6);}},
    {id:'lights',draw:(g,k)=>{const c=g.ctx;[174,686].forEach((x,i)=>g.part('tube-'+i,k,a=>{H.panel(c,x,68,277,12,g.C.fixture,3);c.save();c.globalAlpha*=.96+.04*Math.sin(g.t*9+i)*Math.sin(g.t*13+i);H.panel(c,x+5,73,267,8,a,3);H.glow(c,x+138,90,175,a,g.time==='day'?.25:.52);c.restore();}));}},

    {id:'pipetteRack',draw:(g,k)=>{const c=g.ctx;H.slab(c,493,330,73,8,k);H.line(c,[[503,329],[503,283],[558,283],[558,329]],k,5);for(let i=0;i<4;i++){H.panel(c,510+i*12,277,7,30,g.C.glassware,3);H.line(c,[[513+i*12,307],[513+i*12,319]],g.C.light,2);}}},
    {id:'washBottle',draw:(g,k)=>{const c=g.ctx;H.panel(c,681,307,27,31,k,7);H.line(c,[[695,308],[695,288],[715,281]],k,5);H.box(c,688,302,14,5,g.C.trim,2);}},
    {id:'hoodStatus',draw:(g,k)=>{const c=g.ctx;const pulse=.5+.5*Math.sin(g.t*2.5);H.panel(c,1130,165,42,12,g.C.trim,3);H.oval(c,1140,171,4,4,k);H.oval(c,1157,171,4,4,H.mix(k,g.C.shade,1-pulse));H.glow(c,1157,171,24,k,.15+.25*pulse);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontBench',layer:'front',draw:(g,k)=>{const c=g.ctx;H.slab(c,912,657,326,58,k);g.part('top',g.C.hood,a=>H.slab(c,899,642,351,18,a));g.part('tray',g.C.glassware,a=>{H.slab(c,1094,632,107,8,g.C.trim);for(let i=0;i<5;i++){H.panel(c,1107+i*18,600,8,31,H.mix(a,'#ffffff',.4),3);H.panel(c,1107+i*18,618,8,13,a,3);}});}}
  ]));
})();
