/* Original digital stage. Shared places floor/marks/parts contract; no text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{far:'#e5eff2',wall:'#cadfe4',floor:'#8bb7c1',trim:'#244557',shade:'#31506d',shadow:'#21445b',rim:'#fff5dc',haze:'#d2e4e9',light:'#e5ffef',accent:'#337d91',towers:'#f5f1e5',glyph:'#274b63',arches:'#4c95a6',streams:'#288f95',terminal:'#ebad61',grid:'#c7fff4',air:'#f8ffff',foreground:'#b7d7d9'},
    dusk:{far:'#72454d',wall:'#a66a57',floor:'#75524e',trim:'#493342',shade:'#493557',shadow:'#342c4b',rim:'#ffe5aa',haze:'#c7a078',light:'#ffdb8b',accent:'#f9ad5e',towers:'#e5b777',glyph:'#6a3b45',arches:'#b9744e',streams:'#ffcf78',terminal:'#db8d68',grid:'#edb97b',air:'#ffdeac',foreground:'#b5836c'},
    night:{far:'#131e35',wall:'#20344b',floor:'#26374e',trim:'#122338',shade:'#101e3d',shadow:'#0c1a31',rim:'#b3fff3',haze:'#366079',light:'#8ffff1',accent:'#ac8bfa',towers:'#35465e',glyph:'#87ffe2',arches:'#5c709a',streams:'#56efd6',terminal:'#9c7dd8',grid:'#3d9caa',air:'#9ae4f1',foreground:'#445a78'}
  };
  // Disconnected dashes and offset joints: abstract signal texture, never type.
  function glyphs(g,x,y,w,rows,col,phase=0){const c=g.ctx;for(let r=0;r<rows;r++)for(let j=0;j<4;j++){
    const xx=x+j*w/4,yy=y+r*17,a=.48+.42*Math.sin(g.t*1.2-r*.6-j*.8+phase);
    c.save();c.globalAlpha*=a;H.line(c,[[xx,yy],[xx+7,yy],[xx+7,yy-4]],col,2);H.line(c,[[xx+12,yy+5],[xx+20,yy+5]],col,2);c.restore();}}
  const base=H.base(false,'tile',{pools:[[300,505,190,60],[890,550,270,90]]});
  base[0].draw=(g,k)=>H.panel(g.ctx,0,0,1280,440,k,0);
  base[1].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,290,1280,140,k,0);for(let i=0;i<15;i++){const h=90+(i*47)%160;H.panel(c,i*92-20,430-h,61,h,H.mix(k,g.C.haze,.35),0);}};
  H.register('placeCodeWorld',PALETTES,{terminal:[280,515,1],arch:[659,487,1],stream:[957,525,-1]},base.concat([
    {id:'grid',draw:(g,k)=>{const c=g.ctx;c.save();c.globalAlpha*=.55;for(let x=-640;x<1900;x+=128)H.line(c,[[640+(x-640)*.4,430],[x,720]],k,2);for(const y of [441,460,486,522,570,634,713])H.line(c,[[0,y],[1280,y]],k,2);c.restore();}},
    {id:'towers',draw:(g,k)=>{const c=g.ctx;[[52,6,110],[219,4,122],[440,7,99],[819,5,116],[1085,7,119]].forEach(([x,n,w],i)=>g.part('column-'+i,k,a=>{for(let j=0;j<n;j++){const y=424-(j+1)*53;H.slab(c,x,y,w,46,a);glyphs(g,x+12,y+14,w-18,2,g.C.glyph,i);H.box(c,x+8,y+40,w-16,2,g.C.streams);}}));}},
    {id:'arches',draw:(g,k)=>{const c=g.ctx;[[565,283,215],[960,216,100]].forEach(([x,y,w],i)=>g.part('span-'+i,k,a=>{H.slab(c,x,y,21,430-y,a);H.slab(c,x+w-21,y,21,430-y,a);H.slab(c,x-13,y,w+26,26,a);H.line(c,[[x+28,y+34],[x+28,y+13],[x+w-28,y+13],[x+w-28,y+34]],g.C.light,3);H.box(c,x+2,417,17,12,g.C.light);H.box(c,x+w-19,417,17,12,g.C.light);}));}},
    {id:'streams',draw:(g,k)=>{const c=g.ctx;[384,782,1017,1253].forEach((x,i)=>g.part('fall-'+i,k,a=>{c.save();c.globalAlpha*=.2;H.line(c,[[x,20],[x,426]],a,2);c.restore();for(let j=0;j<14;j++){const y=22+F.mod(j*29+g.t*27+g.seed*7+i*19,396);c.save();c.globalAlpha*=.3+.6*j/14;H.box(c,x-4,y,8,3,a);H.box(c,x+6,y+6,3,8,a);c.restore();}H.glow(c,x,414,30,a,.25);}));}},
    {id:'terminal',draw:(g,k)=>{const c=g.ctx;H.slab(c,175,386,123,77,k);g.part('console',g.C.trim,a=>{H.poly(c,[[170,386],[201,352],[312,352],[298,386]],a);H.poly(c,[[185,379],[207,359],[300,359],[289,379]],g.C.light);H.line(c,[[202,370],[227,370],[234,363]],g.C.streams,3);H.box(c,246,366,30,3,g.C.streams);});H.panel(c,194,404,84,24,g.C.trim,2);glyphs(g,202,415,67,1,g.C.light);H.glow(c,244,375,65,g.C.light,.22);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'foreground',layer:'front',draw:(g,k)=>{const c=g.ctx;[[18,662,115],[1117,675,130],[1207,636,65]].forEach(([x,y,w],i)=>g.part('block-'+i,k,a=>{H.slab(c,x,y,w,56,a);glyphs(g,x+8,y+18,w-10,2,g.C.glyph,i);}));}}
  ]));
})();
