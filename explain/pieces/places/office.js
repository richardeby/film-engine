/* EXPLAIN.placeOffice.draw(ctx,V,o), EXPLAIN.placeOffice.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Airy open office, coral partitions, leafy planters, glowing blank screens.
   Gentle steam/dust only; no logos or written UI. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{keyboards:'#da9c49',cableTrays:'#487f94',folders:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#8dbacb',wall:'#a4c1c7',floor:'#648b9a',trim:'#355c7c',light:'#faeec6',accent:'#ec7e56',fixture:'#6c8c93',pot:'#e87d57',windows:'#9be1df',partitions:'#f1886b',desks:'#e0b46f',screens:'#71c3d9',chairs:'#4fa8a3',shelves:'#c19b6d',plants:'#4da37a',lamps:'#f9eec0',frontDesk:'#d1925e',air:'#effac6'},
    dusk:{keyboards:'#c18963',cableTrays:'#5a6591',folders:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#cea7b6',wall:'#c6a3b8',floor:'#908eaf',trim:'#5b6c96',light:'#f8dbaf',accent:'#ca6f8c',fixture:'#6d6597',pot:'#b96682',windows:'#b094cf',partitions:'#ca7595',desks:'#bf9680',screens:'#90bce1',chairs:'#5590ad',shelves:'#a77f7d',plants:'#529994',lamps:'#f8dab6',frontDesk:'#b47d79',air:'#f1cadb'},
    night:{keyboards:'#a98552',cableTrays:'#365975',folders:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#3c5b70',wall:'#466479',floor:'#466376',trim:'#294b60',light:'#f7d9a5',accent:'#ba7376',fixture:'#4f6d89',pot:'#a85f6d',windows:'#225e83',partitions:'#9d5d7e',desks:'#a48969',screens:'#5dc8df',chairs:'#378399',shelves:'#817a6b',plants:'#399286',lamps:'#f6da9f',frontDesk:'#906f63',air:'#aadddd'}
  };
  H.register('placeOffice',PALETTES,{desk:[303,518,1],meeting:[984,519,-1],window:[640,471,1]},H.base(false,'carpet',{window:[388,106,500],pools:[[312,540,220,85],[958,540,220,85]]}).concat([
    {id:'windows',draw:(g,k)=>{[85,388,691,994].forEach((x,i)=>g.part('bay-'+i,k,a=>H.window(g,x,106,199,216,a)));}},
    {id:'partitions',draw:(g,k)=>{const c=g.ctx;[98,828].forEach((x,i)=>g.part('panel-'+i,k,a=>{H.panel(c,x,333,354,113,a,8);H.line(c,[[x+8,340],[x+346,340]],H.mix(a,'#ffffff',.22),3);}));}},
    {id:'desks',draw:(g,k)=>{const c=g.ctx;[107,827].forEach((x,i)=>g.part('desk-'+i,k,a=>{H.box(c,x+10,421,10,83,g.C.trim);H.box(c,x+323,421,10,83,g.C.trim);H.slab(c,x,408,349,19,a);H.panel(c,x+244,432,81,59,g.C.partitions,3);H.line(c,[[x+263,451],[x+305,451]],g.C.trim,3);}));}},
    {id:'screens',draw:(g,k)=>{const c=g.ctx;[191,903].forEach((x,i)=>g.part('monitor-'+i,k,a=>{H.panel(c,x,325,124,74,g.C.trim,6);H.panel(c,x+7,332,110,60,a,2);H.line(c,[[x+61,397],[x+61,409]],g.C.trim,6);H.box(c,x+40,407,42,4,g.C.trim,2);H.glow(c,x+62,362,67,a,(g.time==='day'?.16:.34)+.025*Math.sin(g.t*.5+i));}));}},
    {id:'chairs',draw:(g,k)=>{[158,1074].forEach((x,i)=>g.part('chair-'+i,k,a=>{const c=g.ctx;H.panel(c,x,433,57,55,a,12);H.slab(c,x-2,495,62,10,a);H.line(c,[[x+28,506],[x+28,539]],g.C.trim,6);H.line(c,[[x+3,544],[x+28,536],[x+54,544]],g.C.trim,4);H.wheel(c,x+3,545,5,g.C.trim);H.wheel(c,x+54,545,5,g.C.trim);}));}},
    {id:'shelves',draw:(g,k)=>H.shelf(g,542,319,191,2,k)},
    {id:'plants',draw:(g,k)=>{g.part('left',k,a=>H.plant(g,54,502,1,a));g.part('right',k,a=>H.plant(g,1223,510,1,a));}},
    {id:'lamps',draw:(g,k)=>{[312,958].forEach((x,i)=>g.part('pendant-'+i,k,a=>H.lamp(g,x,64,a)));}},

    {id:'keyboards',draw:(g,k)=>{const c=g.ctx;for(const x of [191,903]){H.slab(c,x,404,113,6,k);for(let i=0;i<10;i++)H.line(c,[[x+5+i*10,399],[x+5+i*10,403]],g.C.trim,2);H.oval(c,x+132,405,10,5,k);}}},
    {id:'cableTrays',draw:(g,k)=>{const c=g.ctx;for(const x of [239,959]){H.line(c,[[x,428],[x+14,460],[x-5,479]],k,3);H.panel(c,x-45,452,108,13,k,3);for(let i=0;i<5;i++)H.line(c,[[x-37+i*19,455],[x-37+i*19,462]],g.C.desks,2);}}},
    {id:'folders',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<4;i++){H.panel(c,342+i*18,366,15,38,H.mix(k,g.C.partitions,i*.16),2);H.oval(c,349+i*18,395,3,3,g.C.trim);}H.slab(c,1070,399,65,6,k);H.slab(c,1074,392,65,6,g.C.partitions);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontDesk',layer:'front',draw:(g,k)=>{const c=g.ctx;H.slab(c,37,653,265,40,k);g.part('top',g.C.desks,a=>H.slab(c,26,639,287,17,a));g.part('cup',g.C.partitions,a=>{H.panel(c,245,608,24,29,a,5);H.oval(c,271,620,9,9,a);H.steam(g,254,602,g.C.light);});}}
  ]));
})();
