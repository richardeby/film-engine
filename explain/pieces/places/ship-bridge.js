/* Space batch: original bridge stage. Shared places floor, marks and parts.
   All lights and stars are pure functions of seconds and seed; no text. */
(function(){
  'use strict';
  const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{far:'#dcecf0',wall:'#e3ebeb',floor:'#9aaebc',trim:'#3d596e',shade:'#254866',shadow:'#263951',rim:'#fff2d3',haze:'#94bccc',light:'#c2ffff',accent:'#638a9f',window:'#102b4c',planet:'#57b1b4',bands:'#abd2bd',consoles:'#63899c',panels:'#75f0df',chair:'#df9569',lights:'#e7ffff',rail:'#436579',air:'#cbe9ee'},
    dusk:{far:'#794e47',wall:'#bf8162',floor:'#775c62',trim:'#3b3c55',shade:'#443756',shadow:'#292d47',rim:'#ffdaa0',haze:'#ad8090',light:'#ffbc62',accent:'#b87552',window:'#201e40',planet:'#8a91bf',bands:'#e0b2b5',consoles:'#a16c5e',panels:'#ffc068',chair:'#d77651',lights:'#ffd18b',rail:'#72524f',air:'#ffce9c'},
    night:{far:'#172a42',wall:'#28455d',floor:'#29435c',trim:'#11263e',shade:'#122441',shadow:'#0b192b',rim:'#85bede',haze:'#456e8a',light:'#69deff',accent:'#42738b',window:'#07152e',planet:'#39718f',bands:'#78adbf',consoles:'#315a73',panels:'#65f7e4',chair:'#8d6e83',lights:'#8ce8ff',rail:'#25455a',air:'#72a9cc'}
  };
  // Broad, gently curved panes are kept behind the shared y=430 stage edge.
  function pane(c){c.beginPath();c.moveTo(105,125);c.quadraticCurveTo(640,17,1175,125);c.lineTo(1145,326);c.quadraticCurveTo(640,397,135,326);c.closePath();}
  H.register('placeShipBridge',PALETTES,{helm:[370,525,1],chair:[990,520,-1],window:[770,475,1]},H.base(false,'tile',{pools:[[290,510,200,65],[970,510,210,70]]}).concat([
    {id:'window',draw:(g,k)=>{const c=g.ctx;pane(c);c.fillStyle=g.C.trim;c.fill();c.save();pane(c);c.clip();H.box(c,90,45,1100,350,k);
      g.part('stars',g.C.light,a=>{const r=F.rng(g.seed+105);for(let i=0;i<85;i++){const x=105+F.mod(r()*1070-g.t*(1.5+i%3),1070),y=65+r()*300,sz=.8+r()*1.5;H.oval(c,x,y,sz,sz,a);}});
      g.part('planet',g.C.planet,a=>{H.glow(c,835,225,157,g.C.panels,.18);H.oval(c,835,225,121,121,a);c.save();c.beginPath();c.ellipse(835,225,121,121,0,0,F.TAU);c.clip();for(let i=0;i<5;i++)H.line(c,[[700,155+i*34],[775,168+i*34],[850,153+i*34],[975,174+i*34]],H.mix(a,g.C.bands,.3+i*.09),12+i*3);H.oval(c,887,206,78,125,H.mix(a,g.C.shade,.35));c.restore();H.line(c,[[771,138],[806,115],[843,108]],g.C.bands,3);});
      c.restore();c.strokeStyle=g.C.trim;c.lineWidth=15;pane(c);c.stroke();for(const x of [365,640,915])H.line(c,[[x,77+Math.abs(x-640)*.08],[x,352-Math.abs(x-640)*.04]],g.C.trim,9);
      H.line(c,[[160,364],[640,399],[1120,364]],g.C.light,3);
    }},
    {id:'consoles',draw:(g,k)=>{const c=g.ctx;[95,1030].forEach((x,i)=>g.part('station-'+i,k,a=>{H.shadow(c,x+78,455,97,13,g.C.shadow);H.panel(c,x+24,374,117,75,a,7);H.poly(c,[[x,368],[x+151,368],[x+177,408],[x-9,408]],H.mix(a,g.C.rim,.24));H.slab(c,x-9,409,186,13,a);g.part('panels',g.C.panels,b=>{H.poly(c,[[x+13,375],[x+137,375],[x+152,398],[x+6,398]],g.C.trim);for(let j=0;j<7;j++){const lit=.4+.6*(.5+.5*Math.sin(g.t*1.3+j+i));H.box(c,x+14+j*18,383,11,8,H.mix(g.C.trim,b,lit),2);}H.line(c,[[x+34,438],[x+110,438]],b,3);H.glow(c,x+80,390,65,b,g.time==='day'?.12:.35);});}));}},
    {id:'chair',draw:(g,k)=>{const c=g.ctx;H.slab(c,876,448,204,17,g.C.trim);H.slab(c,904,432,150,16,g.C.consoles);H.panel(c,947,377,57,55,g.C.trim,8);H.panel(c,934,290,84,105,k,18);H.panel(c,943,300,66,65,H.mix(k,g.C.rim,.15),12);H.slab(c,926,391,101,18,k);H.line(c,[[918,354],[918,397],[932,397]],g.C.trim,9);H.line(c,[[1034,354],[1034,397],[1021,397]],g.C.trim,9);H.panel(c,907,347,31,12,g.C.panels,4);H.panel(c,1014,347,31,12,g.C.panels,4);}},
    {id:'lights',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<5;i++){const x=180+i*206;H.panel(c,x,27,122,12,g.C.trim,4);H.box(c,x+5,30,112,5,k,2);H.glow(c,x+61,40,74,k,g.time==='day'?.15:.37);}for(const x of [26,1246]){H.panel(c,x,143,8,212,g.C.consoles,3);H.box(c,x+2,155,4,182,k,2);}}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'rail',layer:'front',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,702,1280,24,k,0);H.line(c,[[0,699],[1280,699]],g.C.panels,3);g.part('near-console',k,a=>{H.slab(c,1090,648,190,72,a);H.poly(c,[[1090,648],[1114,617],[1280,617],[1280,648]],g.C.trim);for(let i=0;i<4;i++)H.poly(c,[[1120+i*37,625],[1144+i*37,625],[1139+i*37,640],[1115+i*37,640]],g.C.panels);});}}
  ]));
})();
