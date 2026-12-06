/* Liberty Island plaza. The tablet is blank and the sculpted head has no face.
   Original silhouette geometry; common H.floor/H.register stage contract. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#8dccde',wall:'#769bb5',floor:'#d2bfa0',shade:'#315477',shadow:'#2b4863',rim:'#fff0be',haze:'#bfdce1',light:'#fff1b9',accent:'#78b6a3',trim:'#3c6572',harbor:'#589ead',pedestal:'#c9b28a',statue:'#64ad9c',torch:'#f4bb53',trees:'#438d70',railing:'#3e6c74',air:'#f0edca',cloud:'#eaf3e9',fold:'#3a807e'},
    dusk:{keySide:-1,far:'#e2a7ad',wall:'#8b8ea8',floor:'#bda396',shade:'#514670',shadow:'#403657',rim:'#ffd49f',haze:'#c6b4cb',light:'#ffddaa',accent:'#79adac',trim:'#4d6478',harbor:'#787f9e',pedestal:'#c49880',statue:'#71aba0',torch:'#ffd080',trees:'#5b807b',railing:'#4c6278',air:'#f3d5bf',cloud:'#edc6ba',fold:'#4b777f'},
    night:{keySide:-1,far:'#223958',wall:'#3c5872',floor:'#687788',shade:'#213553',shadow:'#1c2e4a',rim:'#dfebc5',haze:'#506c86',light:'#f6e7ad',accent:'#61a29e',trim:'#2d5166',harbor:'#2c526e',pedestal:'#8c8c7c',statue:'#5e9f96',torch:'#ffcf76',trees:'#2b5c60',railing:'#264c60',air:'#accdd8',cloud:'#3d5771',fold:'#356c78'}
  };
  const base=H.base(false,'tile',{pools:[[850,490,160,45]]});
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1090,100,170,g.C.light,.22);H.oval(c,1090,100,31,31,g.C.light);for(let i=0;i<3;i++){const x=F.mod(i*440+g.t*3+g.seed,1500)-110;H.oval(c,x,54+i%2*45,100,14,g.C.cloud);H.oval(c,x+25,44+i%2*45,49,18,g.C.cloud);}};
  base[1].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,303,1280,127,g.C.haze,0);for(let i=0;i<38;i++){const x=i*35,h=23+(i*37%69);H.panel(c,x,334-h,31,h,k,0);if(i%4===0)H.line(c,[[x+15,334-h],[x+15,318-h]],k,3);if(g.time!=='day')for(let j=0;j<3;j++)H.box(c,x+6+j*8,339-h,3,4,g.C.light,0);}H.poly(c,[[184,251],[198,223],[211,251]],k);H.line(c,[[198,223],[198,203]],k,3);};
  const parts=[base[0],base[1],
    {id:'harbor',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,337,1280,93,k,0);for(let i=0;i<50;i++){const x=F.mod(i*131+g.t*(i%2?6:-4)+g.seed,1350)-30,y=345+i*17%77;c.save();c.globalAlpha*=.25;H.line(c,[[x,y],[x+22+i%4*11,y]],g.C.haze,2);c.restore();}H.poly(c,[[610,429],[683,408],[1047,408],[1130,429]],g.C.trees);}},
    {id:'pedestal',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[723,415],[743,399],[1006,399],[1031,415]],H.mix(k,g.C.rim,.3));H.panel(c,724,415,305,15,k,0);H.panel(c,772,361,210,54,k,1);H.panel(c,792,325,169,39,k,1);H.poly(c,[[811,325],[817,300],[938,300],[944,325]],k);H.slab(c,800,294,147,10,k);H.slab(c,784,354,184,12,k);H.slab(c,764,398,225,14,k);for(let i=0;i<7;i++)H.line(c,[[805+i*23,330],[805+i*23,351]],g.C.shade,2);H.panel(c,846,378,49,21,g.C.shadow,3);H.line(c,[[777,377],[978,377]],H.mix(k,g.C.shade,.2),2);}},
    {id:'statue',draw:(g,k)=>{const c=g.ctx;
      // Broad draped base, bent tablet arm and the high torch arm.
      H.poly(c,[[817,294],[824,255],[832,217],[833,184],[848,165],[877,162],[895,177],[910,212],[917,245],[931,294]],H.grad(c,817,164,114,130,k));
      H.poly(c,[[843,181],[824,176],[806,150],[789,104],[799,98],[820,132],[842,151],[858,167]],k);
      H.poly(c,[[887,174],[911,182],[929,217],[915,234],[888,214]],H.mix(k,g.C.rim,.16));
      H.poly(c,[[884,191],[909,184],[928,228],[903,242]],H.mix(k,g.C.shade,.2));
      H.line(c,[[889,196],[906,190],[921,225]],H.mix(k,g.C.rim,.35),3);
      // Featureless face and seven conspicuous crown rays.
      H.oval(c,862,146,16,22,k);H.poly(c,[[846,144],[841,131],[849,122],[874,122],[883,133],[878,151],[874,132],[854,131]],g.C.fold);
      for(let i=0;i<7;i++){const a=Math.PI+(i+1)*Math.PI/8,x=862+Math.cos(a)*18,y=134+Math.sin(a)*9;H.poly(c,[[x-4,y+3],[862+Math.cos(a)*40,134+Math.sin(a)*32],[x+4,y+3]],k);}
      H.line(c,[[845,135],[853,129],[872,129],[880,135]],H.mix(k,g.C.rim,.4),4);
      H.poly(c,[[841,163],[861,174],[881,162],[884,178],[862,190],[842,175]],H.mix(k,g.C.rim,.18));
      for(const [x,y,dx] of [[840,191,-13],[853,201,-5],[865,191,3],[878,198,9],[890,227,16]])H.line(c,[[x,y],[x+dx*.4,247],[x+dx,289]],g.C.fold,4);
      H.line(c,[[851,197],[857,242],[851,280]],H.mix(k,g.C.rim,.35),3);H.line(c,[[880,216],[885,252],[894,290]],H.mix(k,g.C.rim,.35),3);
      H.poly(c,[[812,293],[835,286],[853,294]],k);H.poly(c,[[893,294],[913,284],[935,294]],k);
      H.oval(c,795,101,7,10,k);H.line(c,[[792,103],[789,79]],g.C.trim,7);
    }},
    {id:'torch',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[776,78],[803,78],[799,88],[781,88]],g.C.statue);H.poly(c,[[779,77],[777,66],[787,55],[789,42],[800,56],[805,69],[799,77]],k);H.poly(c,[[786,73],[787,62],[793,55],[798,70],[794,77]],g.C.light);H.glow(c,790,66,44,k,g.time==='day'?.08:.48);}},
    base[2],
    {id:'air',draw:(g,k)=>{H.dust(g,k);g.part('gulls',g.C.cloud,a=>{for(let i=0;i<5;i++){const x=F.mod(85+i*205+g.t*13+g.seed,1450)-80,y=165+(i*43%90)+Math.sin(g.t*.4+i)*10;H.line(g.ctx,[[x-10,y-3],[x-4,y-5],[x,y],[x+6,y-5],[x+13,y-4]],a,2);}});}},
    {id:'railing',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const [a,b] of [[0,365],[1070,1280]]){H.line(c,[[a,665],[b,665]],k,8);H.line(c,[[a,701],[b,701]],k,4);for(let x=a+12;x<b;x+=37)H.line(c,[[x,667],[x,720]],k,5);}}},
    {id:'trees',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const [x,s] of [[-15,1.1],[1296,.95]]){H.line(c,[[x,720],[x+10,520],[x+42,483]],g.C.trim,18*s);for(let i=0;i<7;i++)H.oval(c,x+(i%3-1)*44*s,458+(i%4)*29*s,59*s,43*s,H.mix(k,g.C.rim,(i%3)*.06));H.line(c,[[x+8,579],[x-37,528]],g.C.trim,8*s);}}}
  ];
  H.register('placeLiberty',PALETTES,{plaza:[470,560,1],railing:[1060,625,-1],pedestal:[850,483,-1]},parts);
})();
