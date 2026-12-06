/* Original ocean liner deck; level shared floor, only the ocean is animated. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#91d2e2',horizon:'#91c9d2',wall:'#3b94b4',floor:'#cfa778',trim:'#47758b',shade:'#315878',shadow:'#2e4c68',rim:'#fff0bd',haze:'#c0dfdf',light:'#fff0b0',accent:'#ea7958',fixture:'#d5e2d9',pot:'#b88860',air:'#f7efce',superstructure:'#eee5c8',funnel:'#e77955',lifeboats:'#f1a450',railings:'#d3e6dd',chairs:'#4b9eae',bow:'#e0e6d9',frontRail:'#bed4d4'},
    dusk:{keySide:-1,far:'#dea4b2',horizon:'#b2a1bf',wall:'#617ca8',floor:'#bc9387',trim:'#575e81',shade:'#444772',shadow:'#323557',rim:'#ffdbad',haze:'#c3b4cb',light:'#ffdda5',accent:'#e18a76',fixture:'#c1b9c7',pot:'#957185',air:'#ffe0c8',superstructure:'#cfbac0',funnel:'#bc717e',lifeboats:'#db9977',railings:'#b6bacb',chairs:'#628ca7',bow:'#c2bcc8',frontRail:'#969cb6'},
    night:{keySide:-1,far:'#263c62',horizon:'#3e577a',wall:'#284e78',floor:'#596679',trim:'#304662',shade:'#243653',shadow:'#182b46',rim:'#ffdfa4',haze:'#5a7193',light:'#ffe0a0',accent:'#d18a9f',fixture:'#8698b2',pot:'#6c5b7b',air:'#b5c9df',superstructure:'#7a8ca7',funnel:'#825877',lifeboats:'#af826c',railings:'#819cb5',chairs:'#386b88',bow:'#8195b1',frontRail:'#536b88'}
  };
  function railing(g,a,b,y,k){const c=g.ctx;for(let x=a+8;x<b;x+=41){H.line(c,[[x,y],[x,y+64]],k,4);H.oval(c,x,y+65,6,2,g.C.trim);}H.line(c,[[a,y],[b,y]],g.C.fixture,7);H.line(c,[[a,y+23],[b,y+23]],k,3);H.line(c,[[a,y+44],[b,y+44]],k,3);}
  const base=H.base(true,'wood',{pools:[[600,515,220,70],[1120,515,140,50]]});
  // Paint-only replacement: retain the shared floor rectangle and its lighting.
  // Long teak boards run fore/aft, with staggered short end joints, never a grid.
  base.find(d=>d.id==='floor').draw=(g,k)=>{
    const c=g.ctx,rand=F.rng(g.seed+9),xAt=(x,y)=>640+(x-640)*(.72+.28*(y-430)/290);
    H.panel(c,0,430,1280,290,k,0);
    c.save();c.beginPath();c.rect(0,430,1280,290);c.clip();
    for(let i=0;i<33;i++){
      const x=-320+i*60,tint=H.mix(k,i%3?g.C.rim:g.C.shade,.035+rand()*.055);
      H.poly(c,[[xAt(x,430),430],[xAt(x+60,430),430],[x+60,720],[x,720]],tint);
      c.save();c.globalAlpha*=.3;
      H.line(c,[[xAt(x,430),430],[x,720]],g.C.shade,1.6);
      H.line(c,[[xAt(x+3,430),430],[x+3,720]],g.C.rim,1);
      const joint=457+((i*97)%238);
      H.line(c,[[xAt(x,joint),joint],[xAt(x+60,joint),joint]],g.C.shade,1.4);
      // Irregular lengthwise fibres and occasional small knots follow each board.
      for(let j=0;j<4;j++){
        const offset=9+rand()*42,y=438+rand()*185,end=Math.min(714,y+36+rand()*72);
        H.line(c,[[xAt(x+offset,y),y],[xAt(x+offset+2,(y+end)/2),(y+end)/2],[xAt(x+offset-1,end),end]],j%2?g.C.rim:g.C.shade,.8);
      }
      if(i%5===2){const y=486+rand()*172;H.oval(c,xAt(x+29,y),y,2.5,7,g.C.shade);}
      c.restore();
    }
    c.restore();
    for(const [x,y,rx,ry] of [[600,515,220,70],[1120,515,140,50]]){
      H.pool(c,x,y,rx,ry,g.C.light,g.time==='day'?.3:.48);
      if(g.time!=='day'){
        H.pool(c,x,y+60,rx*.62,ry*.6,g.C.light,.21);c.save();c.globalAlpha*=.14;
        for(let i=0;i<7;i++)H.line(c,[[x-rx*.4+i*7,y+28+i*9],[x+rx*.4-i*7,y+28+i*9]],g.C.light,2);
        c.restore();
      }
    }
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
  };
  base.find(d=>d.id==='wall').draw=(g,k)=>{const c=g.ctx;H.panel(c,0,253,1280,177,k,0);H.line(c,[[0,254],[1280,254]],g.C.haze,3);for(let i=0;i<42;i++){const x=F.mod(i*103+g.t*(6+i%4)+g.seed,1430)-100,y=272+(i%9)*17;H.line(c,[[x,y],[x+18,y-2],[x+50+i%4*7,y]],H.mix(k,g.C.rim,.2+(i%3)*.08),1.5);}H.pool(c,1000,320,125,25,g.C.light,g.time==='day'?.2:.12);};
  H.register('placeCruiseDeck',PALETTES,{railing:[765,485,-1],chairs:[350,525,1],bow:[1090,535,-1]},base.concat([
    {id:'superstructure',draw:(g,k)=>{const c=g.ctx;H.slab(c,20,265,390,164,k);H.slab(c,5,258,420,15,g.C.fixture);for(let i=0;i<6;i++){H.panel(c,44+i*57,293,39,58,g.C.trim,12);H.panel(c,49+i*57,299,29,36,H.mix(g.C.wall,g.C.light,.25),8);}H.line(c,[[27,375],[403,375]],g.C.funnel,7);H.panel(c,304,371,64,59,g.C.trim,5);H.oval(c,350,403,3,3,g.C.light);}},
    {id:'funnel',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[114,258],[96,129],[236,129],[269,258]],k);H.poly(c,[[95,129],[114,111],[254,111],[236,129]],g.C.trim);H.poly(c,[[236,129],[254,111],[286,247],[269,258]],H.mix(k,g.C.shade,.2));H.poly(c,[[100,156],[244,156],[250,180],[104,180]],g.C.trim);for(let i=0;i<6;i++)H.line(c,[[135+i*17,200],[140+i*17,238]],g.C.fixture,3);H.line(c,[[320,258],[320,158],[299,158]],g.C.trim,5);H.oval(c,320,149,18,10,g.C.fixture);}},
    {id:'railings',draw:(g,k)=>{railing(g,426,947,365,k);railing(g,1200,1280,365,k);}},
    {id:'lifeboats',draw:(g,k)=>{const c=g.ctx;for(const [x,y,s] of [[986,352,1],[1135,327,.75]])g.part('boat-'+x,k,a=>{c.save();c.translate(x,y);c.scale(s,s);H.line(c,[[-18,68],[-18,-30],[32,-48]],g.C.fixture,7);H.line(c,[[142,68],[142,-30],[111,-48]],g.C.fixture,7);H.line(c,[[32,-48],[32,-5]],g.C.trim,2);H.line(c,[[111,-48],[111,-5]],g.C.trim,2);H.poly(c,[[-12,3],[146,3],[125,32],[16,32]],a);H.panel(c,17,-29,104,36,g.C.fixture,18);for(let i=0;i<4;i++)H.panel(c,31+i*22,-20,16,13,g.C.trim,4);H.line(c,[[-9,8],[140,8]],g.C.light,3);c.restore();});}},
    {id:'chairs',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<4;i++)g.part('chair-'+i,k,a=>{const x=459+i*100,y=427;H.shadow(c,x+32,y+21,42,7,g.C.shadow);H.line(c,[[x,y],[x-9,y+26]],g.C.fixture,4);H.line(c,[[x+62,y+6],[x+68,y+29]],g.C.fixture,4);H.poly(c,[[x,y],[x+7,y-46],[x+46,y-43],[x+42,y],[x+73,y+10],[x+63,y+18]],a);H.line(c,[[x,y],[x+7,y-46],[x+46,y-43],[x+42,y],[x+73,y+10]],g.C.fixture,4);for(let j=0;j<4;j++)H.line(c,[[x+8+j*9,y-40],[x+4+j*9,y-3]],g.C.light,2);});}},
    {id:'bow',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[933,431],[1280,383],[1280,455],[933,462]],k);H.line(c,[[933,431],[1280,383]],g.C.fixture,8);for(let i=0;i<9;i++){const x=947+i*42,y=429-i*5.8;H.line(c,[[x,y],[x,y+28]],g.C.trim,3);}H.oval(c,1185,443,24,9,g.C.trim);H.line(c,[[1185,443],[1185,424]],g.C.fixture,9);H.line(c,[[1167,425],[1203,425]],g.C.fixture,6);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'frontRail',layer:'front',draw:(g,k)=>{railing(g,0,283,679,k);railing(g,1012,1280,679,k);H.line(g.ctx,[[0,716],[1280,716]],g.C.fixture,8);}}
  ]));
})();
