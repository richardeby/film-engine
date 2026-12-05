/* EXPLAIN.placeWarehouse.draw(ctx,V,o), EXPLAIN.placeWarehouse.marks(V,o).
   V={ox,oy,s}; 1280x720. o={p:1,t:0,time:'day'|'dusk'|'night',alpha:1,labels,
   highlight,colors,layout,seed:42,layer:'all'|'back'|'front',parts,only,except}.
   Warehouse with independent rack bays/levels, blank cartons, loading door,
   pallet jack and far yard. Subtle tube variation and drifting dust. No text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{strapping:'#da9c49',dockChain:'#487f94',safetyCylinder:'#efb863',shade:'#253f6a',shadow:'#243d68',rim:'#ffe4a0',haze:'#98c4da',detail:'#e7ac50',far:'#83b4c6',wall:'#7ba8b0',floor:'#65929a',trim:'#2f5671',light:'#f8ecb1',accent:'#ec9734',fixture:'#689687',pot:'#aa7e46',door:'#6dada7',yard:'#91d9cf',racks:'#ea7626',boxes:'#d5a154',jack:'#ecac2e',lights:'#f9eec0',fan:'#77ac9b',foreground:'#c89a54',air:'#f7f9bc'},
    dusk:{strapping:'#c18963',dockChain:'#5a6591',safetyCylinder:'#d6a071',shade:'#44306d',shadow:'#342757',rim:'#ffd294',haze:'#a59bc9',detail:'#d98c58',far:'#c8b598',wall:'#a2acb1',floor:'#8398aa',trim:'#52668c',light:'#f7d8a8',accent:'#d68349',fixture:'#6f7897',pot:'#a27b58',door:'#6f95b0',yard:'#c7a3be',racks:'#c96f4e',boxes:'#bd916b',jack:'#df9f46',lights:'#f8dbb1',fan:'#7193ae',foreground:'#af8665',air:'#eed4bd'},
    night:{strapping:'#a98552',dockChain:'#365975',safetyCylinder:'#b29965',shade:'#202957',shadow:'#1a254b',rim:'#ffd18a',haze:'#4e729b',detail:'#bb8c48',far:'#406a69',wall:'#44736e',floor:'#3d6f70',trim:'#1f505c',light:'#eef5ab',accent:'#cb9e41',fixture:'#548a7e',pot:'#84834a',door:'#458889',yard:'#275f75',racks:'#a76f3a',boxes:'#a19153',jack:'#c2a534',lights:'#f7edab',fan:'#659e8c',foreground:'#99894c',air:'#afdcb8'}
  };
  H.register('placeWarehouse',PALETTES,{rack:[312,505,1],loading:[641,482,1],pallet:[1049,567,-1],jack:[200,569,1]},H.base(false,'concrete',{window:[485,161,311],pools:[[252,550,220,85],[645,555,240,85],[1037,550,210,85]]}).concat([
    {id:'yard',draw:(g,k)=>{const c=g.ctx;H.panel(c,485,161,311,269,k,0);H.panel(c,485,348,311,82,H.mix(k,'#15202c',.26),0);H.poly(c,[[485,349],[585,296],[672,348],[796,291],[796,430],[485,430]],H.mix(k,'#15202c',.18));H.glow(c,726,218,62,g.C.light,.22);}},
    {id:'door',draw:(g,k)=>{const c=g.ctx;H.line(c,[[473,430],[473,139],[808,139],[808,430]],g.C.trim,17);g.part('shutter',k,a=>{H.panel(c,483,148,316,62,a,0);for(let i=0;i<5;i++)H.line(c,[[485,155+i*11],[796,155+i*11]],H.mix(a,'#ffffff',.18),3);});g.part('bumper',g.C.accent,a=>{[451,814].forEach(x=>{H.panel(c,x,354,17,79,a,3);for(let i=0;i<3;i++)H.poly(c,[[x,367+i*23],[x+17,355+i*23],[x+17,366+i*23],[x,378+i*23]],g.C.trim);});});}},
    {id:'racks',draw:(g,k)=>{[49,863].forEach((x,i)=>g.part('bay-'+i,k,a=>{const c=g.ctx;H.line(c,[[x,453],[x,139],[x+365,139],[x+365,453]],a,11);for(let row=0;row<3;row++)g.part('level-'+row,a,b=>{H.slab(c,x-6,237+row*95,377,11,b);for(let j=0;j<4;j++)g.part('box-'+j,g.C.boxes,d=>{const xx=x+14+j*86,yy=175+row*95;H.slab(c,xx,yy,70,59,d);H.box(c,xx+28,yy,12,59,H.mix(d,'#ffffff',.25));H.line(c,[[xx+7,yy+51],[xx+23,yy+51]],H.mix(d,'#15202c',.18),3);});});}));}},
    {id:'boxes',draw:(g,k)=>{const c=g.ctx;g.part('pallet',g.C.racks,a=>{H.slab(c,947,527,235,17,a);for(let i=0;i<7;i++)H.line(c,[[957+i*31,525],[970+i*31,515]],H.mix(a,'#ffffff',.18),17);});for(let i=0;i<3;i++)g.part('carton-'+i,k,a=>{H.slab(c,965+i*68,469-i%2*18,62,55+i%2*18,a);H.box(c,989+i*68,469-i%2*18,10,55+i%2*18,H.mix(a,'#ffffff',.22));});}},
    {id:'jack',draw:(g,k)=>{const c=g.ctx;H.line(c,[[100,538],[230,538]],k,14);H.line(c,[[108,554],[238,554]],k,13);H.panel(c,91,515,38,36,k,6);H.line(c,[[105,518],[87,464],[66,454],[56,466],[70,480],[87,464]],g.C.trim,6);H.wheel(c,110,555,12,g.C.trim);H.wheel(c,222,545,6,g.C.trim);}},
    {id:'lights',draw:(g,k)=>{[252,645,1037].forEach((x,i)=>g.part('fixture-'+i,k,a=>{const c=g.ctx;H.line(c,[[x,0],[x,82]],g.C.fixture,4);H.panel(c,x-61,82,122,12,g.C.fixture,4);c.save();c.globalAlpha*=.97+.03*Math.sin(g.t*7+i)*Math.sin(g.t*11+i);H.panel(c,x-53,94,106,7,a,3);H.glow(c,x,132,125,a,g.time==='day'?.24:.55);c.restore();}));}},
    {id:'fan',draw:(g,k)=>H.fan(g,849,102,27,k)},

    {id:'strapping',draw:(g,k)=>{const c=g.ctx;H.shadow(c,353,501,41,10,g.C.shadow);H.wheel(c,347,474,26,k);H.line(c,[[348,494],[370,505],[391,500]],k,4);H.panel(c,382,486,30,9,g.C.jack,2);}},
    {id:'dockChain',draw:(g,k)=>{const c=g.ctx;H.line(c,[[489,417],[520,435],[552,440],[581,432]],k,3);for(let i=0;i<7;i++){c.strokeStyle=k;c.lineWidth=2;c.beginPath();c.ellipse(490+i*13,419+Math.sin(i/6*Math.PI)*17,6,3,.3,0,Math.PI*2);c.stroke();}H.panel(c,573,427,21,13,g.C.jack,2);}},
    {id:'safetyCylinder',draw:(g,k)=>{const c=g.ctx;H.panel(c,824,298,22,54,k,7);H.box(c,831,288,8,13,g.C.trim,2);H.line(c,[[832,289],[849,289],[852,322]],g.C.trim,3);H.line(c,[[822,314],[849,314]],g.C.rim,4);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'foreground',layer:'front',draw:(g,k)=>{const c=g.ctx;g.part('cartons',k,a=>{H.slab(c,35,643,113,66,a);H.slab(c,152,669,87,40,H.mix(a,'#ffffff',.08));H.box(c,81,643,17,66,H.mix(a,'#ffffff',.22));});g.part('guard',g.C.jack,a=>{H.line(c,[[1110,716],[1110,650],[1256,650],[1256,716]],a,9);H.line(c,[[1110,685],[1256,685]],a,6);});}}
  ]));
})();
