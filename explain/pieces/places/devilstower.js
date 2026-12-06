/* Bear Lodge / Devils Tower: landform, prairie and pines only.
   No invented cultural objects or symbols. Shared places floor and controls. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,trailEdges:'#a3ac68',far:'#8bcbdc',wall:'#79989b',floor:'#b8a377',shade:'#414f69',shadow:'#33485d',rim:'#ffe4ad',haze:'#bfd3ce',light:'#fff0bb',accent:'#a6a27c',trim:'#657451',tower:'#b4ac89',forest:'#426f61',prairie:'#b3ac60',boulders:'#99958a',grass:'#7f9b56',pines:'#386b59',air:'#ecdeb4',cloud:'#edf2df'},
    dusk:{keySide:-1,trailEdges:'#9a906b',far:'#d4a0b1',wall:'#8c859b',floor:'#b79b7c',shade:'#534967',shadow:'#3f3d58',rim:'#ffd19a',haze:'#c3b1bf',light:'#ffdb9c',accent:'#b79b85',trim:'#6c6b60',tower:'#ba9c88',forest:'#526c69',prairie:'#a39162',boulders:'#9e8d88',grass:'#858564',pines:'#426661',air:'#efd3b2',cloud:'#eac6b8'},
    night:{keySide:-1,trailEdges:'#5d7468',far:'#253c5a',wall:'#4f667c',floor:'#767d76',shade:'#283a55',shadow:'#23374c',rim:'#cdddc7',haze:'#637c90',light:'#dce8bd',accent:'#828d87',trim:'#435c61',tower:'#85928f',forest:'#2f5359',prairie:'#607565',boulders:'#6b7f85',grass:'#4b7061',pines:'#274c54',air:'#abc7ce',cloud:'#475e76'}
  };
  function pine(c,x,y,s,k,C){H.line(c,[[x,y],[x,y-95*s]],C.trim,5*s);for(let j=0;j<4;j++){const yy=y-96*s+j*20*s,w=(17+j*5)*s;H.poly(c,[[x,yy-26*s],[x-w,yy+20*s],[x+w,yy+20*s]],H.mix(k,C.rim,j*.035));}}
  const base=H.base(false,'earth',{pools:[]});
  // Paint only: the full shared y=430..720 rectangle stays the same floor.
  // A broad, gently bending dirt trail is bordered by flush prairie shoulders.
  base[2].draw=(g,k)=>{
    const c=g.ctx,rand=F.rng(g.seed+904);
    H.panel(c,0,430,1280,290,k,0);
    H.poly(c,[[342,441],[530,451],[674,476],[745,514],[690,540],[570,509],[446,487],[305,479]],H.mix(k,g.C.rim,.13));
    H.poly(c,[[162,576],[319,553],[486,569],[584,610],[695,637],[650,663],[484,631],[300,609],[126,616]],H.mix(k,g.C.shade,.07));
    H.poly(c,[[460,687],[616,664],[800,680],[916,720],[437,720]],H.mix(k,g.C.rim,.12));
    // Seeded scattered grit, soft scuffs and pebbles, never repeated seams.
    for(let i=0;i<120;i++){
      const x=10+rand()*1260,y=439+rand()*273,s=.5+(y-430)/290;
      const col=H.mix(k,i%3?g.C.rim:g.C.shade,.2);
      if(i%5===0)H.line(c,[[x,y],[x+5*s,y-1.2*s],[x+12*s,y+.6*s]],col,.9*s);
      else H.oval(c,x,y,(1+rand()*2)*s,.65*s,col);
    }
  };
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1070,93,150,g.C.light,.2);H.oval(c,1070,93,29,29,g.C.light);for(let i=0;i<4;i++){const x=F.mod(i*380+g.t*5+g.seed,1550)-120;H.oval(c,x,73+i%2*69,101,15,g.C.cloud);H.oval(c,x+34,62+i%2*69,48,22,g.C.cloud);}};
  base[1].draw=(g,k)=>{const c=g.ctx;H.poly(c,[[0,319],[102,292],[216,305],[341,273],[480,292],[603,274],[778,292],[895,265],[1059,293],[1170,278],[1280,301],[1280,430],[0,430]],H.mix(k,g.C.haze,.22));};
  const parts=[base[0],base[1],
    {id:'tower',draw:(g,k)=>{const c=g.ctx;
      const outline=[[411,354],[453,318],[473,259],[490,188],[503,105],[520,97],[557,95],[581,99],[607,93],[638,96],[666,91],[704,95],[732,94],[752,100],[766,153],[777,219],[795,282],[822,325],[859,355]];
      H.poly(c,outline,H.grad(c,411,91,448,265,k));
      // Long polygonal columns follow the flared, talus-covered base.
      for(let i=0;i<24;i++){const x=509+i*10.2,top=103+(i*7%9),flare=(x-632)*.42;H.poly(c,[[x,top],[x+6,top-1],[x+8,218],[x+flare+10,324],[x+flare,334],[x-1,221]],H.mix(k,i%3?g.C.shade:g.C.rim,i%3?.17:.22));H.line(c,[[x,top],[x-1,184],[x+2,239],[x+flare,322]],H.mix(k,g.C.shade,.38),1.5);}
      H.poly(c,[[503,105],[520,97],[557,95],[581,99],[607,93],[638,96],[666,91],[704,95],[732,94],[752,100],[739,109],[697,105],[661,106],[626,103],[580,108],[544,104]],H.mix(k,g.C.rim,.24));
      g.part('talus',g.C.boulders,a=>{H.poly(c,[[366,370],[411,343],[464,321],[506,335],[560,330],[615,340],[680,329],[746,339],[799,319],[848,340],[911,370]],a);const rand=F.rng(g.seed+220);for(let i=0;i<48;i++){const x=400+rand()*470,y=343+rand()*23,w=5+rand()*15;H.poly(c,[[x,y],[x+w*.5,y-9],[x+w,y-5],[x+w+3,y+5]],H.mix(a,i%2?g.C.shade:g.C.rim,.23));}});
    }},
    {id:'forest',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,366],[145,342],[284,361],[411,352],[547,378],[698,362],[845,357],[997,336],[1120,349],[1280,333],[1280,430],[0,430]],k);for(let i=0;i<49;i++){const x=i*28-12,y=385+(i*13%26);pine(c,x,y,.28+(i%4)*.06,k,g.C);}}},
    {id:'prairie',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,397],[170,387],[340,402],[520,395],[720,405],[895,388],[1076,396],[1280,381],[1280,430],[0,430]],k);for(let i=0;i<70;i++){const x=i*19,y=411+i*7%17;H.line(c,[[x,y],[x+Math.sin(g.t*.8+i)*3,y-7]],g.C.grass,2);}}},
    base[2],
    {id:'trailEdges',draw:(g,k)=>{const c=g.ctx;
      // Grass edges follow the trail rather than an inset rectangular plaza.
      // They are flush surface paint, so all marks and walking routes remain usable.
      const left=[[0,430],[302,430],[335,455],[305,478],[272,497],[251,524],[226,548],[179,573],[122,605],[76,634],[53,669],[93,696],[152,720],[0,720]];
      const right=[[1000,430],[1280,430],[1280,720],[1133,720],[1111,682],[1128,644],[1109,608],[1083,581],[1098,555],[1110,529],[1073,503],[1042,480],[1056,458]];
      H.poly(c,left,H.grad(c,0,430,335,290,k));H.poly(c,right,H.grad(c,1000,430,280,290,k));
      const rand=F.rng(g.seed+905);
      for(let i=0;i<110;i++){
        const y=440+rand()*271,s=.5+(y-430)/290;
        const x=i%2?1156+rand()*111:rand()*48;
        H.oval(c,x,y,9*s,2*s,H.mix(k,g.C.prairie,.3));
        const sway=Math.sin(g.t*.9+i)*2*s;
        H.line(c,[[x-3*s,y],[x-5*s+sway,y-7*s],[x,y],[x+2*s+sway,y-11*s],[x+4*s,y],[x+8*s+sway,y-6*s]],H.mix(g.C.grass,g.C.rim,i%3*.08),1.5*s);
      }
      // Tufts soften both irregular trail margins, with sparse shoots into dirt.
      for(const edge of [left.slice(1,-1),right.slice(3)])for(let i=0;i<edge.length;i++){
        const [x,y]=edge[i];if(y<442||y>706)continue;
        const s=.6+(y-430)/290,sway=Math.sin(g.t*.9+i)*2;
        H.line(c,[[x-5,y],[x-7+sway,y-7*s],[x,y],[x+2+sway,y-12*s],[x+4,y],[x+10+sway,y-6*s]],g.C.grass,2);
      }
    }},
    {id:'boulders',draw:(g,k)=>{const c=g.ctx;for(const [x,y,s] of [[63,478,1],[1203,489,1.2],[1160,463,.6]]){H.shadow(c,x,y,35*s,7*s,g.C.shadow);H.poly(c,[[x-37*s,y],[x-27*s,y-28*s],[x-9*s,y-43*s],[x+23*s,y-36*s],[x+40*s,y-12*s],[x+32*s,y]],H.grad(c,x-37*s,y-43*s,77*s,43*s,k));H.poly(c,[[x-27*s,y-28*s],[x-9*s,y-43*s],[x+23*s,y-36*s],[x+4*s,y-18*s]],H.mix(k,g.C.rim,.22));H.line(c,[[x+4*s,y-18*s],[x+9*s,y-3*s]],H.mix(k,g.C.shade,.25),2);}}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'grass',layer:'front',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<98;i++){const x=i*13.4,y=714+i%3*3,h=12+i*7%27,sway=Math.sin(g.t*.9+i*.7+g.seed)*5;H.line(c,[[x,y],[x+sway*.6,y-h*.55],[x+sway+4,y-h]],H.mix(k,g.C.rim,i%3*.08),3);if(i%4===0)H.oval(c,x+sway+4,y-h,2,5,g.C.prairie);}}},
    {id:'pines',layer:'front',draw:(g,k)=>{pine(g.ctx,-7,720,1.65,k,g.C);pine(g.ctx,1292,720,2.0,k,g.C);}}
  ];
  H.register('placeDevilsTower',PALETTES,{trail:[530,540,1],boulders:[1060,525,-1],meadow:[260,545,1]},parts);
})();
