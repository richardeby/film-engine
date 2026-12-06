/* Space batch: lunar outpost. Black sky in every mood; no flags or text.
   Sun direction changes the base material world; shared floor geometry is retained. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#03060e',wall:'#818995',floor:'#9da5ad',trim:'#3d4b5c',shade:'#42536b',shadow:'#29384e',rim:'#fff0ce',haze:'#9ba8bd',light:'#c9edf3',accent:'#a4afb7',earth:'#4a9ec1',land:'#85c4b2',base:'#d4dce0',hatch:'#688693',window:'#a8f0df',lander:'#d1ab6c',craters:'#798696',solar:'#3d647f',rocks:'#737f8d',air:'#b7bec5'},
    dusk:{keySide:1,far:'#03060e',wall:'#767888',floor:'#8c8790',trim:'#3c4258',shade:'#433d5b',shadow:'#2a2c44',rim:'#ffd9ab',haze:'#9994ac',light:'#ffd0a0',accent:'#a7958a',earth:'#457ea7',land:'#8eaaa4',base:'#b5a6a1',hatch:'#7a6b7f',window:'#ffc781',lander:'#c4936a',craters:'#746b80',solar:'#4b526f',rocks:'#746a7c',air:'#bdb0bd'},
    night:{keySide:-1,far:'#03060e',wall:'#3a455b',floor:'#526177',trim:'#202d45',shade:'#1c2a43',shadow:'#142139',rim:'#a4bed6',haze:'#60728c',light:'#88dfff',accent:'#5b728d',earth:'#3573a5',land:'#7aa4a3',base:'#647d98',hatch:'#3a5f7a',window:'#7ee6ef',lander:'#8a7d6c',craters:'#3e5069',solar:'#294763',rocks:'#35495f',air:'#7a8fa7'}
  };
  function crater(g,x,y,rx,ry,k){const c=g.ctx;H.oval(c,x,y,rx,ry,H.mix(k,g.C.rim,.28));H.oval(c,x+g.C.keySide*4,y-3,rx*.86,ry*.77,H.mix(k,g.C.shade,.32));H.oval(c,x-g.C.keySide*6,y-ry*.26,rx*.65,ry*.37,k);}
  const base=H.base(false,'yard',{pools:[[401,478,100,35],[1020,510,140,35]]});
  base[2]={id:'floor',draw:(g,k)=>{
    const c=g.ctx,r=F.rng(g.seed+417);
    H.panel(c,0,430,1280,290,k,0);
    c.save();c.beginPath();c.rect(0,430,1280,290);c.clip();
    // Soft regolith patches and small impact bowls, sized with stage depth.
    for(let i=0;i<18;i++){
      const x=r()*1280,y=446+r()*264,s=.45+(y-430)/290;
      H.pool(c,x,y,(35+r()*65)*s,(8+r()*13)*s,i%2?g.C.rim:g.C.shadow,.13);
    }
    for(let i=0;i<26;i++){
      const x=16+r()*1248,y=444+r()*264,s=.4+(y-430)/290,rx=(4+r()*10)*s,ry=rx*.3;
      H.oval(c,x,y,rx,ry,H.mix(k,g.C.rim,.2));
      H.oval(c,x+g.C.keySide*s,y-s,rx*.83,ry*.7,H.mix(k,g.C.shade,.3));
      H.oval(c,x-g.C.keySide*s,y-ry*.22,rx*.52,ry*.32,H.mix(k,g.C.shade,.12));
    }
    for(let i=0;i<115;i++){
      const x=5+r()*1270,y=438+r()*278,s=.35+(y-430)/290,w=(.8+r()*2.9)*s;
      H.oval(c,x+g.C.keySide*w,y+w*.3,w*1.6,w*.45,H.mix(k,g.C.shadow,.28));
      H.poly(c,[[x-w,y],[x-w*.3,y-w],[x+w*.5,y-w*.7],[x+w,y],[x,y+w*.25]],H.mix(k,g.C.shade,.2));
      H.line(c,[[x-w*.4,y-w*.65],[x+w*.3,y-w*.6]],H.mix(k,g.C.rim,.32),Math.max(.6,s));
    }
    // A quiet, curved boot trail from the hatch. Impressions are part of the
    // ground paint and do not alter staging marks or the actor floor adapter.
    for(let i=0;i<18;i++){
      const u=i/17,y=479+u*211,s=.55+u*.65,side=i%2?1:-1;
      const x=405+u*261+Math.sin(u*4)*23+side*8*s;
      c.save();c.translate(x,y);c.rotate(-.8);c.globalAlpha*=.48;
      H.oval(c,0,-2*s,3.3*s,5.1*s,H.mix(k,g.C.shade,.48));
      H.oval(c,0,5*s,2.7*s,2*s,H.mix(k,g.C.shade,.48));
      H.line(c,[[-2.1*s,-4*s],[-2.7*s,-1*s]],H.mix(k,g.C.rim,.4),s);c.restore();
    }
    for(const [x,y,rx,ry] of [[401,478,100,35],[1020,510,140,35]])H.pool(c,x,y,rx,ry,g.C.light,g.time==='day'?.22:.35);
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
    c.restore();
  }};
  base[0]={id:'far',draw:(g,k)=>{const c=g.ctx;H.box(c,0,0,1280,440,k);const r=F.rng(g.seed+67);for(let i=0;i<75;i++){const x=r()*1280,y=r()*310;H.oval(c,x,y,.8+r()*.8,.8,g.C.haze);}}};
  base[1]={id:'wall',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,354],[100,311],[170,330],[270,301],[385,358],[485,325],[618,350],[735,297],[814,322],[930,289],[1060,350],[1185,316],[1280,352],[1280,430],[0,430]],H.grad(c,0,300,1280,130,k));H.poly(c,[[0,392],[200,380],[390,401],[620,380],[850,400],[1030,379],[1280,396],[1280,430],[0,430]],H.mix(k,g.C.shade,.2));}};
  H.register('placeMoonBase',PALETTES,{hatch:[410,488,1],lander:[980,520,-1],crater:[790,555,-1]},base.concat([
    {id:'earth',draw:(g,k)=>{const c=g.ctx;H.glow(c,694,126,78,k,.25);H.oval(c,694,126,58,58,k);c.save();c.beginPath();c.ellipse(694,126,58,58,0,0,F.TAU);c.clip();H.poly(c,[[651,93],[672,88],[680,105],[700,110],[694,128],[680,130],[677,149],[661,139],[665,119]],g.C.land);H.poly(c,[[714,130],[737,126],[743,140],[729,153],[718,171],[706,150]],g.C.land);H.line(c,[[645,106],[673,99],[697,106],[721,97],[741,105]],g.C.rim,4);H.line(c,[[666,157],[686,162],[710,153]],g.C.rim,4);H.oval(c,742,120,37,62,H.mix(k,g.C.shadow,.55));c.restore();}},
    {id:'base',draw:(g,k)=>{const c=g.ctx;H.shadow(c,276,435,235,18,g.C.shadow);c.beginPath();c.moveTo(65,418);c.bezierCurveTo(66,150,475,150,488,418);c.closePath();c.fillStyle=H.grad(c,65,200,423,220,k);c.fill();c.save();c.beginPath();c.moveTo(65,418);c.bezierCurveTo(66,150,475,150,488,418);c.closePath();c.clip();for(let i=0;i<5;i++){const x=90+i*83;H.line(c,[[278,201],[x,418]],H.mix(k,g.C.trim,.35),3);}H.line(c,[[65,340],[490,340]],H.mix(k,g.C.trim,.3),4);c.restore();H.slab(c,55,416,441,17,g.C.trim);g.part('lit-window',g.C.window,a=>{H.panel(c,150,285,168,66,g.C.trim,26);H.panel(c,160,295,148,46,a,19);for(let i=0;i<3;i++)H.line(c,[[185+i*41,295],[185+i*41,340]],g.C.trim,4);const pulse=.25+.08*Math.sin(g.t*.7);H.glow(c,231,318,90,a,pulse);});g.part('antenna',k,a=>{H.line(c,[[117,264],[105,171]],g.C.trim,5);H.oval(c,104,166,29,10,a);H.line(c,[[104,166],[111,143]],g.C.trim,3);H.oval(c,111,140,4,4,g.C.window);});}},
    {id:'hatch',draw:(g,k)=>{const c=g.ctx;H.panel(c,354,322,93,109,g.C.trim,24);H.panel(c,364,333,73,93,k,19);H.panel(c,376,349,49,23,g.C.window,8);H.line(c,[[420,385],[420,402]],g.C.rim,5);H.slab(c,351,435,99,9,g.C.base);H.slab(c,341,449,119,8,g.C.base);}},
    {id:'lander',draw:(g,k)=>{const c=g.ctx;H.shadow(c,1061,452,151,18,g.C.shadow);g.part('legs',g.C.trim,a=>{for(const d of [-1,1]){H.line(c,[[1060+d*60,362],[1060+d*98,443],[1060+d*124,452]],a,9);H.line(c,[[1060+d*16,371],[1060+d*98,443]],k,5);H.oval(c,1060+d*124,453,24,6,a);}});H.poly(c,[[986,270],[1020,239],[1097,239],[1134,270],[1120,367],[1001,367]],H.grad(c,986,239,148,128,k));H.panel(c,1029,213,61,27,g.C.base,7);H.panel(c,1008,276,103,52,g.C.trim,13);H.poly(c,[[1020,284],[1053,284],[1053,314],[1017,314]],g.C.window);H.poly(c,[[1063,284],[1098,284],[1102,314],[1063,314]],g.C.window);H.poly(c,[[1032,367],[1084,367],[1100,395],[1016,395]],g.C.trim);H.line(c,[[1050,398],[1050,445]],g.C.base,4);H.line(c,[[1073,398],[1073,445]],g.C.base,4);for(let i=0;i<4;i++)H.line(c,[[1050,401+i*12],[1073,401+i*12]],g.C.base,3);}},
    {id:'solar',draw:(g,k)=>{const c=g.ctx;H.line(c,[[534,414],[534,360],[617,360],[617,414]],g.C.trim,5);H.poly(c,[[496,321],[651,321],[630,382],[477,382]],k);for(let i=0;i<6;i++){const x=500+i*27;H.line(c,[[x,325],[x-17,378]],g.C.haze,2);}H.line(c,[[490,349],[641,349]],g.C.haze,2);}},
    {id:'craters',draw:(g,k)=>{crater(g,824,469,96,22,k);crater(g,158,537,49,13,k);crater(g,1140,583,61,17,k);crater(g,478,657,38,10,k);}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,r=F.rng(g.seed+97);for(let i=0;i<25;i++){const x=F.mod(r()*1280+g.t*3,1280),y=438+r()*265;c.save();c.globalAlpha*=.12;H.line(c,[[x,y],[x+4,y-1]],k,1.5);c.restore();}}},
    {id:'rocks',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const [x,y,w,h] of [[0,706,48,22],[1176,710,77,40],[1250,684,43,25]]){H.shadow(c,x+w*.5,y,w*.7,8,g.C.shadow);H.poly(c,[[x,y],[x+8,y-h*.75],[x+w*.55,y-h],[x+w,y-8],[x+w*.85,y+7],[x+11,y+9]],k);H.poly(c,[[x+8,y-h*.75],[x+w*.55,y-h],[x+w*.43,y-3],[x,y]],H.mix(k,g.C.rim,.26));}}}
  ]));
})();
