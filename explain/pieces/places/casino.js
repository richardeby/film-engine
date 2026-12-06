/* Original unbranded casino stage. Shared places contract, floor and materials.
   Reels contain only coloured discs; no writing, card ranks, logos or faces. */
(function(){
  'use strict'; const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{far:'#49395c',wall:'#796783',floor:'#784362',trim:'#33394e',shade:'#273b60',shadow:'#252c48',rim:'#ffe8b2',haze:'#9e96af',light:'#ffe7a0',accent:'#e8b453',fixture:'#b78b4c',pot:'#a25371',air:'#ffe6c0',columns:'#d8b17b',slots:'#447f88',tables:'#248878',bar:'#b66c61',chandeliers:'#e9be69',carpet:'#c98e63',frontSlots:'#3c627b'},
    dusk:{far:'#382c50',wall:'#674b73',floor:'#633854',trim:'#2c2949',shade:'#37315f',shadow:'#24213d',rim:'#ffd499',haze:'#9578a2',light:'#ffd188',accent:'#e29470',fixture:'#ae7852',pot:'#8d4669',air:'#ffd1ac',columns:'#bb8a69',slots:'#467d88',tables:'#317b79',bar:'#a55a6d',chandeliers:'#e3a365',carpet:'#b47674',frontSlots:'#36536c'},
    night:{far:'#1c2441',wall:'#343454',floor:'#392c4b',trim:'#18273c',shade:'#1a2549',shadow:'#131e36',rim:'#ffdb95',haze:'#4f567b',light:'#ffdc94',accent:'#ed789a',fixture:'#9d7653',pot:'#61395e',air:'#b4b9de',columns:'#7f6b69',slots:'#295968',tables:'#245c5a',bar:'#704c68',chandeliers:'#d8ad67',carpet:'#765773',frontSlots:'#243c53'}
  };
  function machine(g,x,y,s,k,index){
    const c=g.ctx; c.save();c.translate(x,y);c.scale(s,s);
    H.shadow(c,40,174,47,10,g.C.shadow);H.slab(c,0,20,80,153,k);
    H.panel(c,5,0,70,30,g.C.fixture,9);H.panel(c,12,6,56,17,g.C.light,6);
    H.panel(c,7,39,66,83,g.C.trim,5);H.panel(c,12,45,56,68,H.mix(k,g.C.light,.35),3);
    // Clipped windows reveal continuously scrolling plain coloured discs.
    g.part('reels',g.C.light,a=>{for(let j=0;j<3;j++){
      c.save();c.beginPath();c.rect(15+j*18,49,14,59);c.clip();H.box(c,15+j*18,49,14,59,a);
      for(let n=0;n<4;n++){const yy=49+F.mod(n*22+g.t*(18+j*3)+index*7+g.seed,88)-14;
        H.oval(c,22+j*18,yy,5,7,j===1?g.C.bar:k);}
      c.restore();
    }});
    H.poly(c,[[6,125],[74,125],[80,139],[0,139]],g.C.fixture);
    for(let j=0;j<4;j++)H.oval(c,18+j*15,133,4,2,j===0?g.C.accent:g.C.light);
    H.box(c,26,151,29,6,g.C.trim,2);H.line(c,[[84,65],[91,49]],g.C.fixture,4);H.oval(c,92,46,6,6,g.C.accent);
    for(let n=0;n<8;n++){const on=F.mod(n+Math.floor(g.t*3)+index+g.seed,8)<3;H.oval(c,n%2?74:6,38+Math.floor(n/2)*25,2,2,on?g.C.light:g.C.accent);}
    c.restore();
  }
  H.register('placeCasino',PALETTES,{slots:[270,515,1],table:[800,530,-1],bar:[1110,515,-1]},H.base(false,'carpet',{pools:[[250,535,180,65],[810,535,205,65]]}).concat([
    {id:'columns',draw:(g,k)=>{const c=g.ctx;for(const x of [30,445,935,1220]){H.panel(c,x,56,30,365,k,3);H.slab(c,x-8,73,46,12,g.C.fixture);H.slab(c,x-8,407,46,16,g.C.fixture);}for(let i=0;i<7;i++){const x=510+i*57;H.panel(c,x,102,36,207,H.mix(k,g.C.wall,.7),18);H.line(c,[[x+18,114],[x+18,280]],g.C.fixture,2);}}},
    {id:'carpet',draw:(g,k)=>{const c=g.ctx;c.save();c.globalAlpha*=.38;for(let row=0;row<4;row++)for(let col=0;col<13;col++){const x=col*105+(row%2)*48,y=455+row*69;H.line(c,[[x,y-12],[x+23,y],[x,y+12],[x-23,y],[x,y-12]],k,2);H.oval(c,x,y,3,2,g.C.light);}c.restore();}},
    {id:'slots',draw:(g,k)=>{for(let i=0;i<4;i++)g.part('machine-'+i,k,a=>machine(g,85+i*85,252,.9,a,i));}},
    {id:'bar',draw:(g,k)=>{const c=g.ctx;H.panel(c,995,197,217,134,g.C.trim,12);for(let row=0;row<2;row++){H.slab(c,1005,250+row*55,195,6,g.C.fixture);for(let i=0;i<8;i++){H.panel(c,1014+i*23,223+row*55,12,25,i%2?g.C.slots:g.C.light,3);H.box(c,1017+i*23,217+row*55,6,9,g.C.fixture);}}H.slab(c,975,345,255,83,k);H.slab(c,962,335,279,15,g.C.fixture);for(const x of [1010,1194]){H.line(c,[[x,409],[x,447]],g.C.trim,8);H.oval(c,x,406,23,8,g.C.tables);H.oval(c,x,449,22,5,g.C.trim);}H.line(c,[[987,407],[1215,407]],g.C.light,3);}},
    {id:'tables',draw:(g,k)=>{const c=g.ctx;for(const [x,y,s] of [[610,377,.73],[811,416,1]])g.part('felt-'+x,k,a=>{c.save();c.translate(x,y);c.scale(s,s);H.shadow(c,0,45,118,15,g.C.shadow);H.panel(c,-64,0,17,46,g.C.trim,3);H.panel(c,48,0,17,46,g.C.trim,3);H.oval(c,0,0,126,41,g.C.fixture);H.oval(c,0,-4,116,33,a);H.line(c,[[-75,-1],[-53,12],[53,12],[75,-1]],g.C.light,2);for(let i=0;i<4;i++){H.panel(c,-65+i*33,-16,20,12,g.C.light,2);for(let n=0;n<3;n++)H.oval(c,-62+i*33,12-n*3,6,2,g.C.accent);}c.restore();});}},
    {id:'chandeliers',draw:(g,k)=>{const c=g.ctx;[270,805].forEach((x,i)=>g.part('fixture-'+i,k,a=>{H.line(c,[[x,0],[x,98]],a,5);H.oval(c,x,103,103,18,a);H.oval(c,x,99,93,12,g.C.far);for(let j=0;j<9;j++){const xx=x-88+j*22,yy=121+22*Math.sin(j*Math.PI/8);H.line(c,[[xx,104],[xx,yy]],a,2);H.poly(c,[[xx,yy-3],[xx+6,yy+8],[xx,yy+20],[xx-6,yy+8]],g.C.light);H.glow(c,xx,yy+8,28,g.C.light,g.time==='day'?.15:.4);}H.glow(c,x,123,145,g.C.light,.24);}));}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontSlots',layer:'front',draw:(g,k)=>{for(let i=0;i<3;i++)g.part('machine-'+i,k,a=>machine(g,1090+i*91,539,1.06,a,i+7));}}
  ]));
})();
