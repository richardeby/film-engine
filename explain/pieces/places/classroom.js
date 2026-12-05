/* EXPLAIN.placeClassroom.draw(ctx,V,o), EXPLAIN.placeClassroom.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Blank board, books by colour, front desks, rotating ventilation fan. No writing. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{pencilPot:'#da9c49',coatHooks:'#487f94',clock:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#8eb9c6',wall:'#d5b66c',floor:'#bd874f',trim:'#386675',light:'#f8eab5',accent:'#ed7839',fixture:'#a6674c',pot:'#df6a34',board:'#238a7c',windows:'#96dfc2',door:'#e18442',shelves:'#bb7237',desk:'#da8439',chairs:'#56ab9b',fan:'#8fbd98',lights:'#faefc6',frontDesks:'#e18d3d',air:'#faf1cc'},
    dusk:{pencilPot:'#c18963',coatHooks:'#5a6591',clock:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#e3aa8d',wall:'#d69b8c',floor:'#c4956d',trim:'#87655a',light:'#f7d3a6',accent:'#d16a55',fixture:'#93646d',pot:'#b96848',board:'#32777e',windows:'#c79bbd',door:'#bc7658',shelves:'#9f7450',desk:'#bc7853',chairs:'#5b9aa1',fan:'#86a6aa',lights:'#f8e1b7',frontDesks:'#bd7a55',air:'#f9dcc0'},
    night:{pencilPot:'#a98552',coatHooks:'#365975',clock:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#6f6286',wall:'#6c6489',floor:'#8b7764',trim:'#46436a',light:'#f7e1ae',accent:'#a77c63',fixture:'#555b7e',pot:'#9f6153',board:'#26666f',windows:'#36538f',door:'#96705b',shelves:'#836a54',desk:'#a17d5b',chairs:'#4a8098',fan:'#6c91a8',lights:'#f8dfaf',frontDesks:'#9c7e5b',air:'#d3bde7'}
  };
  H.register('placeClassroom',PALETTES,{board:[650,468,1],teacher:[933,530,-1],desk:[303,624,1]},H.base(false,'tile',{window:[67,119,310],pools:[[400,525,260,80],[890,555,240,85]]}).concat([
    {id:'windows',draw:(g,k)=>{[67,245].forEach((x,i)=>g.part('window-'+i,k,a=>H.window(g,x,119,131,195,a)));}},
    {id:'board',draw:(g,k)=>{const c=g.ctx;H.panel(c,443,134,529,220,g.C.trim,7);g.part('surface',k,a=>H.panel(c,455,146,505,196,a,3));g.part('tray',g.C.desk,a=>{H.slab(c,439,352,539,9,a);H.box(c,899,346,36,7,g.C.light,2);});}},
    {id:'door',draw:(g,k)=>{const c=g.ctx;H.panel(c,1080,167,126,264,k,5);H.panel(c,1102,191,82,112,g.C.windows,4);H.line(c,[[1188,327],[1188,348]],g.C.light,5);}},
    {id:'shelves',draw:(g,k)=>{const c=g.ctx;H.slab(c,41,340,338,101,k);for(let row=0;row<2;row++)g.part('books-'+row,g.C.chairs,a=>{for(let i=0;i<14;i++){const x=56+i*22;H.panel(c,x,352+row*43,14,30,H.mix(a,i%2?'#dc9b53':'#ffffff',(i%4)*.16),1);}H.line(c,[[49,386+row*43],[371,386+row*43]],g.C.trim,4);});}},
    {id:'desk',draw:(g,k)=>{const c=g.ctx;H.box(c,1006,458,9,82,g.C.trim);H.box(c,1191,458,9,82,g.C.trim);H.slab(c,989,446,227,21,k);g.part('books',g.C.board,a=>{for(let i=0;i<3;i++)H.slab(c,1116+i*3,437-i*9,66,8,H.mix(a,'#ffffff',i*.16));});}},
    {id:'chairs',draw:(g,k)=>{[97,1123].forEach((x,i)=>g.part('chair-'+i,k,a=>{const c=g.ctx;H.panel(c,x,486,55,52,a,8);H.slab(c,x-3,544,61,9,a);H.line(c,[[x+3,550],[x,584]],g.C.trim,5);H.line(c,[[x+49,550],[x+55,584]],g.C.trim,5);}));}},
    {id:'fan',draw:(g,k)=>H.fan(g,1027,106,29,k)},
    {id:'lights',draw:(g,k)=>{const c=g.ctx;[300,790].forEach((x,i)=>g.part('tube-'+i,k,a=>{H.panel(c,x,66,211,9,g.C.fixture,3);H.panel(c,x+4,72,203,7,a,3);H.glow(c,x+100,91,128,a,g.time==='day'?.24:.48);}));}},

    {id:'pencilPot',draw:(g,k)=>{const c=g.ctx;H.panel(c,1020,419,25,26,k,3);for(let i=0;i<4;i++)H.line(c,[[1025+i*5,426],[1021+i*7,397-i%2*7]],i%2?g.C.chairs:g.C.desk,3);}},
    {id:'coatHooks',draw:(g,k)=>{const c=g.ctx;H.slab(c,991,293,66,7,k);for(let i=0;i<3;i++)H.line(c,[[1000+i*22,300],[1000+i*22,309],[1006+i*22,305]],g.C.trim,3);H.panel(c,1007,315,39,51,g.C.chairs,8);H.line(c,[[1018,315],[1018,308],[1030,308],[1030,315]],g.C.trim,3);H.panel(c,1013,344,27,16,k,4);}},
    {id:'clock',draw:(g,k)=>{const c=g.ctx;H.oval(c,1019,207,28,28,g.C.trim);H.oval(c,1019,207,23,23,k);for(let i=0;i<12;i++){const a=i*Math.PI/6;H.line(c,[[1019+18*Math.cos(a),207+18*Math.sin(a)],[1019+21*Math.cos(a),207+21*Math.sin(a)]],g.C.trim,2);}H.line(c,[[1007,198],[1019,207],[1026,191]],g.C.trim,3);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontDesks',layer:'front',draw:(g,k)=>{[124,896].forEach((x,i)=>g.part('desk-'+i,k,a=>{const c=g.ctx;H.box(c,x+18,652,10,63,g.C.trim);H.box(c,x+198,652,10,63,g.C.trim);H.panel(c,x+12,655,204,31,a,3);H.slab(c,x,641,230,16,H.mix(a,'#ffffff',.15));}));}}
  ]));
})();
