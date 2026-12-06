/* Layered canyon country from a stone rim overlook. Original flat landforms.
   Common y=430 floor, static marks and native part editing via placesHelpers. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,cloudShadows:'#5d4d76',far:'#82c5dc',wall:'#c59b9e',floor:'#c7a179',shade:'#5d4d76',shadow:'#414762',rim:'#ffe5af',haze:'#b7c2d2',light:'#fff0bf',accent:'#d97848',trim:'#6c6559',canyon:'#ce7148',cream:'#ebc48c',rust:'#a74f42',river:'#79c4bc',junipers:'#487b62',railing:'#656e69',air:'#f4d9ae',cloud:'#edf1de'},
    dusk:{keySide:-1,cloudShadows:'#5d426c',far:'#d3a4be',wall:'#ab83a5',floor:'#b9917b',shade:'#5d426c',shadow:'#493a5e',rim:'#ffc98f',haze:'#b9a9c5',light:'#ffd3a1',accent:'#d97251',trim:'#696078',canyon:'#c66f66',cream:'#dba485',rust:'#92495f',river:'#a1b2bc',junipers:'#5b7370',railing:'#666179',air:'#f7c7ac',cloud:'#edc2bd'},
    night:{keySide:-1,cloudShadows:'#2e355c',far:'#233a5e',wall:'#605c88',floor:'#777082',shade:'#2e355c',shadow:'#263151',rim:'#c4d4db',haze:'#697d9f',light:'#d4e4da',accent:'#9c7588',trim:'#45516c',canyon:'#806680',cream:'#a497a1',rust:'#5c4d70',river:'#7eb4c5',junipers:'#354e60',railing:'#404e63',air:'#a9bed1',cloud:'#4c6280'}
  };
  const base=H.base(false,'stone',{pools:[]});
  // Replace only the floor's paint. The shared floor rectangle, mark height law
  // and metric adapter still come from H.register; there are no paving seams.
  base[2].draw=(g,k)=>{
    const c=g.ctx,rand=F.rng(g.seed+903);
    H.panel(c,0,430,1280,290,k,0);
    // Dust worn across low, irregular patches of exposed rim rock.
    H.poly(c,[[0,454],[144,446],[250,466],[285,493],[214,517],[83,509],[0,529]],H.mix(k,g.C.cream,.24));
    H.poly(c,[[0,598],[111,575],[204,591],[270,637],[243,683],[321,720],[0,720]],H.mix(k,g.C.rust,.15));
    H.poly(c,[[403,453],[521,447],[647,463],[731,489],[665,509],[564,489],[458,494]],H.mix(k,g.C.cream,.14));
    H.poly(c,[[729,453],[876,448],[1004,476],[965,511],[836,505],[782,524],[688,504]],H.mix(k,g.C.rust,.13));
    H.poly(c,[[343,641],[411,618],[482,633],[545,688],[638,720],[398,720]],H.mix(k,g.C.cream,.17));
    // Disconnected, branching fractures do not form rows or a perspective grid.
    c.save();c.globalAlpha*=.32;
    for(const pts of [
      [[14,482],[68,473],[109,489],[158,485]],
      [[109,489],[121,506],[150,512]],
      [[33,641],[91,622],[147,637],[182,674]],
      [[91,622],[77,603]],
      [[433,467],[489,477],[530,466]],
      [[778,481],[818,475],[848,489],[895,487]],
      [[423,668],[446,683],[451,710]],
      [[1150,520],[1190,504],[1239,515],[1279,508]]
    ])H.line(c,pts,g.C.shade,1.7);
    c.restore();
    for(let i=0;i<125;i++){
      const x=8+rand()*1264,y=450+rand()*260,s=.55+(y-430)/290;
      H.oval(c,x,y,(1+rand()*2.8)*s,(.5+rand()*.8)*s,H.mix(k,i%3?g.C.rim:g.C.shade,.25));
    }
    // One small, flush natural-stone overlook around railing=(910,635).
    // Its outline is a weathered rock pad, not a raised step or tiled plaza.
    H.poly(c,[[773,600],[897,580],[1080,589],[1143,618],[1190,677],[1087,702],[867,694],[749,657]],H.grad(c,749,580,441,122,H.mix(k,g.C.cream,.44)));
    H.line(c,[[773,602],[897,582],[1078,591]],H.mix(k,g.C.rim,.48),2.4);
    c.save();c.globalAlpha*=.3;
    H.line(c,[[749,657],[800,650],[825,662],[857,659]],g.C.shade,1.6);
    H.line(c,[[1101,603],[1076,623],[1088,640]],g.C.shade,1.6);
    c.restore();
    for(let i=0;i<27;i++){const x=817+rand()*280,y=613+rand()*65;H.oval(c,x,y,1.4,.65,H.mix(k,g.C.cream,.65));}
  };
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.oval(c,1100,90,32,32,g.C.light);H.glow(c,1100,90,145,g.C.light,.18);for(let i=0;i<4;i++){const x=F.mod(i*380+g.t*4+g.seed,1550)-100;H.oval(c,x,73+(i%2)*50,91,13,g.C.cloud);H.oval(c,x+27,64+(i%2)*50,50,18,g.C.cloud);}};
  base[1].draw=(g,k)=>{const c=g.ctx;H.poly(c,[[0,188],[94,188],[116,162],[203,162],[238,188],[327,188],[340,177],[420,177],[448,206],[520,206],[537,181],[651,181],[675,210],[774,210],[795,174],[910,174],[932,196],[1043,196],[1074,170],[1171,170],[1198,189],[1280,189],[1280,430],[0,430]],H.mix(k,g.C.haze,.24));H.line(c,[[0,222],[1280,222]],H.mix(k,g.C.rim,.18),6);H.line(c,[[0,248],[1280,248]],H.mix(k,g.C.shade,.15),4);};
  const parts=[base[0],base[1],
    {id:'canyon',draw:(g,k)=>{const c=g.ctx;
      g.part('far-mesas',g.C.cream,a=>{H.poly(c,[[0,224],[122,224],[148,206],[261,206],[284,227],[386,227],[433,278],[514,314],[679,353],[805,375],[1280,397],[1280,430],[0,430]],H.mix(a,g.C.haze,.25));H.poly(c,[[1280,217],[1179,217],[1155,200],[1059,200],[1038,225],[951,225],[926,256],[859,267],[808,309],[709,338],[653,400],[1280,430]],H.mix(k,g.C.haze,.22));});
      g.part('terraces',k,a=>{H.poly(c,[[0,260],[140,260],[169,242],[279,242],[307,282],[373,299],[390,329],[474,340],[495,368],[607,390],[630,430],[0,430]],H.grad(c,0,240,630,190,a));H.poly(c,[[1280,259],[1191,259],[1167,245],[1068,245],[1037,282],[974,282],[954,312],[891,324],[871,350],[819,364],[774,416],[1280,430]],H.grad(c,780,245,500,180,a));
        for(let i=0;i<5;i++){const y=279+i*23,x=270+i*56;H.poly(c,[[0,y],[x,y],[x+18,y+10],[x+48,y+15],[x+51,y+21],[0,y+8]],i%2?g.C.rust:g.C.cream);const xr=1064-i*52;H.poly(c,[[1280,y-9],[xr,y-9],[xr-16,y+4],[xr-48,y+9],[xr-53,y+15],[1280,y+1]],i%2?g.C.cream:g.C.rust);}
        for(let i=0;i<11;i++){const x=35+i*30;H.line(c,[[x,273+i%3*18],[x+12,306+i%4*17],[x+26,353+i%3*17]],H.mix(a,g.C.shade,.25),3);}for(let i=0;i<9;i++){const x=989+i*32;H.line(c,[[x,283+i%2*20],[x-7,326+i%3*14],[x-28,380]],H.mix(a,g.C.shade,.3),3);}
      });
      g.part('inner-gorge',g.C.rust,a=>{H.poly(c,[[0,355],[111,342],[173,361],[249,366],[304,396],[431,412],[480,430],[0,430]],a);H.poly(c,[[1280,340],[1176,351],[1127,381],[1039,380],[1000,409],[868,430],[1280,430]],a);H.line(c,[[0,366],[111,353],[172,372],[245,377],[300,407],[422,423]],g.C.cream,5);});
      g.part('river',g.C.river,a=>{H.poly(c,[[648,343],[681,353],[705,367],[685,379],[671,395],[709,409],[725,430],[707,430],[698,416],[656,397],[670,376],[693,366],[676,358]],a);H.line(c,[[677,355],[697,367],[678,378]],g.C.haze,2);});
    }},
    {id:'cloudShadows',draw:(g,k)=>{const c=g.ctx;c.save();c.globalAlpha*=.12;for(let i=0;i<3;i++){const x=F.mod(g.t*10+i*490+g.seed,1700)-240;H.poly(c,[[x,230],[x+120,230],[x+230,303],[x+280,337],[x+164,337],[x+72,282]],k);}c.restore();}},
    base[2],
    {id:'rim',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,430],[1280,430],[1280,445],[1010,440],[877,448],[694,439],[447,445],[203,439],[0,449]],k);for(let i=0;i<12;i++){const x=i*116;H.line(c,[[x,431],[x+18,440],[x+76,440]],H.mix(k,g.C.rim,.35),3);}H.poly(c,[[0,448],[52,455],[80,480],[0,479]],g.C.cream);H.poly(c,[[1206,448],[1280,446],[1280,486],[1189,475]],g.C.cream);}},
    {id:'junipers',draw:(g,k)=>{const c=g.ctx;for(const [x,s] of [[55,.75],[1227,.95]]){H.line(c,[[x,488],[x+8,446],[x-13,415],[x-28,402]],g.C.trim,9*s);H.line(c,[[x+4,450],[x+31,421]],g.C.trim,7*s);for(let i=0;i<6;i++)H.oval(c,x+(i%3-1)*25*s,400+i%2*25*s,34*s,19*s,H.mix(k,g.C.rim,i%3*.09));}H.poly(c,[[1135,461],[1160,442],[1190,447],[1205,469]],g.C.rust);}},
    {id:'air',draw:(g,k)=>{H.dust(g,k);g.part('soaring-bird',g.C.shadow,a=>{const x=640+Math.sin(g.t*.17+g.seed)*210,y=158+Math.sin(g.t*.24)*23;H.line(g.ctx,[[x-19,y-5],[x-9,y-7],[x,y],[x+10,y-5],[x+22,y-3]],a,3);});}},
    {id:'railing',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const [a,b] of [[0,410],[1010,1280]]){H.panel(c,a,699,b-a,21,g.C.rust,0);for(let x=a+15;x<b;x+=62)H.line(c,[[x,666],[x,710]],k,7);H.line(c,[[a,666],[b,666]],k,9);H.line(c,[[a,663],[b,663]],H.mix(k,g.C.rim,.35),3);}}}
  ];
  H.register('placeGrandCanyon',PALETTES,{overlook:[610,535,1],railing:[910,635,-1],trail:[255,530,1]},parts);
})();
