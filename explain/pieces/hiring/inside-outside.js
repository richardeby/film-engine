/* One bank, two routes into similar jobs. Pay is scaled; ratings are pattern only.
   Shared Comparison and page kit; one clock, neutral matching figures.
   Ledger H001-H010. Design frame 1280 by 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const PAY_X=480,PAY=480,LINE=11;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    // Keep the specified wording on one line, including at wider font metrics.
    const words=(id,name,x,y,extra={},width=Infinity)=>H.part(ctx,o,id,extra.size===56?'number':'label',hot=>{
      ctx.save();ctx.font=F.font(extra.size||36,extra.weight||500);
      ctx.translate(x,y);ctx.scale(Math.min(1,width/ctx.measureText(name).width),1);
      H.text(ctx,name,0,0,{...extra,color:hot||extra.color||C.text});
      if(hot&&extra.color===C.coral)K.path(ctx,{points:[[0,10],[ctx.measureText(name).width,10]],stroke:hot,width:5});
      ctx.restore();
    });
    H.title(ctx,o,'Promoted or hired from outside');
    if(o.labels)words('stage',t<3?'1. Two ways into similar jobs':t<6?'2. Outside hires start on more pay':
      t<9.6?"3. But they're rated lower at first":'4. After about two years, rated alike',64,124,{color:C.amber},1152);
    // One stepped outer wall: the upper start is inside, the lower start outside.
    H.part(ctx,o,'building','building',hot=>K.path(ctx,{
      points:[[64,180],[448,180],[448,429],[200,429],[200,428]],stroke:hot||C.blue,width:5}));
    H.part(ctx,o,'outside-door','door',hot=>K.path(ctx,{
      points:[[200,320],[200,308],[64,308],[64,180]],stroke:hot||C.blue,width:5}));
    H.part(ctx,o,'inside-door','door',hot=>{
      K.path(ctx,{points:[[200,180],[200,193]],stroke:hot||C.blue,width:3});
      K.path(ctx,{points:[[200,303],[200,308]],stroke:hot||C.blue,width:3});
    });
    M.comparison(ctx,t,{start:.6,end:12.8,steps:1000,ease:'linear',
      setting:{label:'where the person came from',values:['inside','outside']},
      sample:(step,route)=>route==='outside'?1.18:1,
      drawCopy(c,s){
        const outside=s.settingValue==='outside',id=outside?'outside':'inside',y=outside?362:233;
        const walking=F.seg(s.t,.6,3),x=M.moverPoint([[100,0],[350,0]],walking,{ease:F.smooth})[0];
        H.part(c,o,id+'-person','figure',hot=>{
          const ink=hot||(s.t>=.6&&s.t<3?C.amber:C.textDim),swing=walking>0&&walking<1?9*Math.sin(walking*6*Math.PI):0;
          K.marker(c,{x,y:y-22,rx:16,fill:ink});
          K.box(c,{x:x-18,y:y-1,w:36,h:40,radius:10,fill:ink,stroke:null});
          for(const side of [-1,1]){
            K.path(c,{points:[[x+side*15,y+6],[x+side*25+side*swing,y+32]],stroke:ink,width:8});
            K.path(c,{points:[[x+side*9,y+35],[x+side*13+side*swing,y+59]],stroke:ink,width:10});
          }
        });
        H.part(c,o,id+'-desk','desk',hot=>{
          K.path(c,{points:[[388,y+29],[432,y+29]],stroke:hot||C.blueLt,width:8});
          for(const dx of [392,428])K.path(c,{points:[[dx,y+29],[dx,y+59]],stroke:hot||C.blueLt,width:5});
        });
        words(id+'-pay-name',outside?'starting pay plus bonus, hired from outside':'starting pay plus bonus, promoted in own unit',PAY_X,y-16,{},736);
        const base=F.seg(s.t,3,4.8),extra=PAY*(s.value-1)*F.seg(s.t,4.8,6);
        H.part(c,o,id+'-pay','pay-bar',hot=>{
          K.box(c,{x:PAY_X,y,w:PAY,h:56,radius:0,fill:null,stroke:hot||C.blueLt,width:2});
          if(base>0)K.box(c,{x:PAY_X,y,w:PAY*base,h:56,radius:0,
            fill:hot||(s.t<4.8?C.amber:C.blueLt),stroke:null});
          if(extra>0)K.box(c,{x:PAY_X+PAY,y,w:extra,h:56,radius:0,fill:C.coral,
            stroke:hot?C.coral:null,width:hot?8:0});
        });
        // Centers are one stroke apart after year two: distinct, touching lanes.
        const year=s.t<9.6?2*F.seg(s.t,6,9.6):2+F.seg(s.t,9.6,12.8);
        const knots=outside?[[330,592],[616.6666666667,554.5],[903.3333333333,517],[1190,517]]:
          [[330,506],[616.6666666667,506],[903.3333333333,506],[1190,506]];
        const n=Math.min(2,Math.floor(year)),end=M.moverPoint([knots[n],knots[n+1]],year-n);
        const points=knots.slice(0,n+1).concat([end]),tone=outside?C.tealLt:C.blueLt;
        H.part(c,o,id+'-rating','rating-line',hot=>{
          K.path(c,{points,stroke:hot||tone,width:hot?15:LINE,dash:outside?[22,12]:[],cap:'butt'});
          K.marker(c,{x:330,y:knots[0][1],rx:10,fill:hot||tone});
        });
        words(id+'-rating-name',outside?'outside':'promoted',64,outside?604:518,{color:tone});
      },
      drawGap(){
        words('pay-gap',t>=6?'+18%':'?',1066,408,{size:56,weight:600,color:t>=4.8?C.coral:C.textDim},150);
      }
    });
    words('rating-heading','rating at work: higher is better',64,468,{color:C.textDim});
    H.part(ctx,o,'years-axis','axis',hot=>{
      K.path(ctx,{points:[[330,616],[1190,616]],stroke:hot||C.textDim,width:2});
      for(let year=0;year<=3;year++){
        const x=330+860*year/3;
        K.path(ctx,{points:[[x,611],[x,623]],stroke:hot||C.textDim,width:2});
      }
    });
    for(let year=0;year<=3;year++)words('year-'+year,String(year),330+860*year/3,657,{align:'center',color:C.textDim});
    words('years-unit','years',1047,657,{align:'center',color:C.textDim});
    if(o.labels)words('note','One US investment bank, 2003-2009. Rating lines: pattern only.',64,694,{color:C.textDim},1152);
  });}
  K.register('hiringInsideOutside',{draw},{prefix:'hiring'});
})();
