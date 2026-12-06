/* Travertine arcades and umbrella pines above a shared cobblestone plaza. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers;
  const PALETTES={
    day:{keySide:-1,far:'#92cbd9',wall:'#b1ba9c',horizon:'#93a99d',floor:'#c1ad95',shade:'#647084',shadow:'#48596c',rim:'#fff0bd',haze:'#bfd1ce',light:'#fff0bc',accent:'#cba378',trim:'#7c7a70',arcades:'#d2b18a',arches:'#655f59',pines:'#47785c',cobbles:'#cbbba2',steps:'#c4a982',fragments:'#bca080',bollards:'#878980',air:'#fae9c5'},
    dusk:{keySide:-1,far:'#dda0ad',wall:'#a38c98',horizon:'#9b8d9f',floor:'#b39b98',shade:'#60587c',shadow:'#4d486d',rim:'#ffd59e',haze:'#c3a8b9',light:'#ffdda6',accent:'#c1937b',trim:'#716679',arcades:'#c49c89',arches:'#655273',pines:'#4f7270',cobbles:'#c1a79c',steps:'#b89583',fragments:'#ad8f82',bollards:'#7b7481',air:'#f8d9b9'},
    night:{keySide:-1,far:'#293e65',wall:'#4b6075',horizon:'#536e86',floor:'#647789',shade:'#34445e',shadow:'#283d55',rim:'#ffdc9c',haze:'#7188a2',light:'#ffdc99',accent:'#b49a72',trim:'#4c5d70',arcades:'#aa9a80',arches:'#39485e',pines:'#2e514e',cobbles:'#7e8c97',steps:'#928f83',fragments:'#858b81',bollards:'#536677',air:'#bdd0d4'}
  };
  function pine(g,x,y,s,k){const c=g.ctx;H.line(c,[[x,y],[x-6*s,y-100*s],[x-37*s,y-136*s]],g.C.trim,8*s);H.line(c,[[x-4*s,y-104*s],[x+35*s,y-140*s]],g.C.trim,5*s);H.oval(c,x,y-150*s,77*s,24*s,k);H.oval(c,x+30*s,y-158*s,47*s,20*s,H.mix(k,g.C.rim,.14));H.oval(c,x-42*s,y-147*s,35*s,17*s,H.mix(k,g.C.shade,.12));}
  const base=H.base(true,'tile',{pools:[[320,530,210,75],[970,515,220,70]]});
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1020,94,120,g.C.light,.28);H.oval(c,1020,94,28,28,g.C.light);g.part('horizon',g.C.horizon,a=>{for(let i=0;i<17;i++){const y=350+Math.sin(i*3)*16;H.panel(c,i*85,y,88,90,a,0);}});};
  base[1].draw=(g,k)=>{H.panel(g.ctx,0,399,1280,31,k,0);H.line(g.ctx,[[0,416],[1280,416]],g.C.trim,2);};
  H.register('placeColosseum',PALETTES,{plaza:[620,570,1],arch:[510,478,1],steps:[980,530,-1]},base.concat([
    {id:'arcades',draw:(g,k)=>{const c=g.ctx;
      H.poly(c,[[187,411],[187,199],[215,158],[300,127],[430,108],[601,105],[696,115],[696,172],[770,173],[770,218],[860,218],[860,245],[1004,257],[1090,290],[1128,322],[1128,412]],H.grad(c,187,105,941,307,k));
      g.part('upperWall',k,a=>{H.poly(c,[[215,160],[300,129],[430,110],[600,107],[681,115],[681,170],[596,159],[431,161],[304,182],[215,209]],a);for(let i=0;i<11;i++){const x=247+i*39,y=145-Math.sin(i/10*Math.PI)*25;H.panel(c,x,y,10,22,g.C.arches,1);H.line(c,[[x-6,y-7],[x-6,y+38]],H.mix(a,g.C.rim,.25),3);}});
      g.part('arches',g.C.arches,a=>{for(let row=0;row<3;row++)for(let i=0;i<19;i++){
        const x=207+i*47,u=i/18,curve=Math.pow((u-.47)*2,2)*37,y=182+row*72+curve;
        if(row===0&&i>10||row===1&&i>15)continue;
        const w=28,h=48; c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+15);c.bezierCurveTo(x,y-5,x+w,y-5,x+w,y+15);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=a;c.fill();
        H.line(c,[[x+4,y+h-2],[x+4,y+17]],H.mix(k,g.C.shade,.35),4);H.line(c,[[x-7,y+4],[x-7,y+h+3]],H.mix(k,g.C.rim,.28),6);H.box(c,x-12,y+h+1,17,5,k);
        if(g.time!=='day'&&row===2)H.glow(c,x+14,y+39,21,g.C.light,.2);
      }});
      g.part('cornices',k,a=>{for(let j=0;j<4;j++){const xmax=j===0?682:j===1?770:j===2?1065:1122,pts=[];for(let x=198;x<=xmax;x+=16){const u=(x-207)/846;pts.push([x,171+j*72+Math.pow((u-.47)*2,2)*37]);}H.line(c,pts,H.mix(a,g.C.shade,.25),8);H.line(c,pts,H.mix(a,g.C.rim,.26),3);}H.line(c,[[187,413],[1128,413]],g.C.trim,6);});
    }},
    {id:'pines',draw:(g,k)=>{pine(g,94,430,1.02,k);pine(g,1192,441,.91,k);pine(g,1241,422,.6,k);}},
    {id:'cobbles',draw:(g,k)=>{const c=g.ctx;for(let row=0;row<7;row++){const y=445+row*36,w=30+row*9;for(let i=-1;i<1280/w;i++){const x=i*w+(row%2)*w*.5;c.save();c.globalAlpha*=.3;H.box(c,x+2,y,w-4,8+row*2,H.mix(k,i%3?g.C.shade:g.C.rim,.18),3);c.restore();}}}},
    {id:'steps',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<3;i++)H.slab(c,1060-i*15,435+i*13,169+i*15,10,H.mix(k,g.C.rim,i*.07));}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'fragments',layer:'front',draw:(g,k)=>{const c=g.ctx;H.slab(c,9,674,141,42,k);H.poly(c,[[22,672],[31,628],[65,617],[82,635],[80,674]],H.grad(c,22,617,60,57,k));H.line(c,[[38,633],[38,667]],g.C.rim,4);H.line(c,[[51,631],[51,670]],g.C.shade,3);H.slab(c,1164,686,101,34,k);}},
    {id:'bollards',layer:'front',draw:(g,k)=>{for(const x of [207,1073]){const c=g.ctx;H.shadow(c,x,709,22,5,g.C.shadow);H.panel(c,x-8,653,16,54,k,6);H.oval(c,x,651,10,6,H.mix(k,g.C.rim,.23));H.line(c,[[x-5,665],[x+5,665]],g.C.light,3);}}}
  ]));
})();
