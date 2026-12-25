/* A job booklet gains its hard parts; hopes shrink a little, the employer seems
   more honest and slightly fewer people quit. The gap is drawn larger than real.
   Shared Transformation and page kit; example pages. Ledger R001-R010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const PAGE={x:64,y:158,w:244,h:236};
  const ROWS=[{id:'good',name:'good parts only',y:480,quit:{8:0,2:1,6:2,4:3}},{id:'both',name:'both sides shown',y:573,quit:{7:0,3:2}}];
  const stages=[{label:'Hard parts too'},{label:'Lower hopes'},{label:'More honest'},{label:'Who quits'}];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const fit=(c,name,x,y,width,extra={})=>{
      c.save();c.font=F.font(extra.size||36,extra.weight||500);
      c.translate(x,y);c.scale(Math.min(1,width/c.measureText(name).width),1);
      H.text(c,name,0,0,extra);c.restore();
    };
    const words=(id,name,x,y,extra={},width=1152)=>part(id,'label',hot=>{
      fit(ctx,name,x,y,width,{...extra,color:hot||extra.color||C.text});
      // Coral is also the highlight color, so a selected coral label gains an underline.
      if(hot&&extra.color===C.coral){ctx.save();ctx.font=F.font(36,500);const w=Math.min(width,ctx.measureText(name).width);ctx.restore();
        K.path(ctx,{points:[[x,y+9],[x+w,y+9]],stroke:hot,width:5});}
    });
    H.title(ctx,o,'Realistic job preview');
    if(o.labels)words('stage',t<3.4?'1. The booklet adds the hard parts':t<6.2?'2. Hopes shrink a little':
      t<8.6?'3. The employer seems more honest':t<12.8?'4. Later, some people quit':'4. Slightly fewer quit with both sides shown',64,124,{color:C.amber});
    M.transformation(ctx,t,{duration:16,hold:3.2,ease:'linear',stages,draw(c){
      const open=F.smooth(F.seg(t,.6,3.4)),shrink=F.smooth(F.seg(t,4.6,6.2)),trust=F.smooth(F.seg(t,6.2,8.6));
      // The second page is folded at the spine from the start, then opens out.
      const spine=PAGE.x+PAGE.w,wide=F.lerp(.07,1,open);
      const sheet=(id,x,width,head,lines,tone,active)=>part(id,'page',hot=>{
        c.save();c.translate(x,PAGE.y);c.scale(width,1);
        K.box(c,{x:0,y:0,w:PAGE.w,h:PAGE.h,radius:8,fill:C.navy,stroke:hot||(active?C.amber:C.blueLt),width:4});
        fit(c,head,PAGE.w/2,52,210,{align:'center',weight:600,color:hot||tone});
        K.path(c,{points:[[24,74],[PAGE.w-24,74]],stroke:hot||C.blue,width:3});
        lines.forEach((line,i)=>fit(c,line,PAGE.w/2,130+58*i,210,{align:'center',color:hot||C.text}));
        c.restore();
      });
      sheet('good-page',PAGE.x,1,'good parts',['good team','steady hours'],C.tealLt,false);
      sheet('hard-page',spine,wide,'hard parts',['busy Mondays','upset callers'],C.amber,t>=.6&&t<3.4);
      words('example','example pages',PAGE.x,430,{color:C.textDim},300);
      // The reader takes in the new page: one slip of it travels across.
      M.mover(c,t,{start:3.4,end:4.6,echoes:0,sample:at=>({width:84,height:60,
        point:M.moverPoint([[522,300],[662,352]],F.seg(at,3.4,4.6),{ease:F.smooth})})});
      part('hopes','hopes',hot=>{
        const r=F.lerp(84,64,shrink);
        K.marker(c,{x:720,y:226,rx:84,fill:null,stroke:hot||C.blue,width:2});
        K.marker(c,{x:720,y:226,rx:r,fill:C.indigo,stroke:hot||(t>=4.6&&t<6.2?C.amber:C.blueLt),width:4});
      });
      words('hopes-word','hopes',720,238,{align:'center'},112);
      part('reader','person',hot=>{
        K.marker(c,{x:720,y:342,rx:23,fill:hot||C.textDim});
        K.box(c,{x:687,y:371,w:66,h:62,radius:18,fill:hot||C.textDim});
      });
      part('trust-line','link',hot=>K.path(c,{points:[[772,386],[1058,386]],
        stroke:hot||(t>=6.2?C.amber:C.blueLt),width:F.lerp(4,16,trust)+(hot?4:0)}));
      words('trust-word','seems honest',915,360,{align:'center',color:t>=6.2&&t<8.6?C.amber:C.text},270);
      part('employer','building',hot=>{
        K.box(c,{x:1076,y:264,w:128,h:168,radius:6,fill:C.navy,stroke:hot||C.blueLt,width:4});
        for(const x of [1097,1129,1161])for(const y of [284,322])K.box(c,{x,y,w:22,h:24,radius:2,fill:hot||C.blue,stroke:null});
        K.box(c,{x:1124,y:378,w:32,h:54,radius:2,fill:hot||C.blueLt,stroke:null});
      });
      words('employer-word','employer',1140,246,{align:'center'},170);
      part('divider','rule',hot=>K.path(c,{points:[[64,456],[1216,456]],stroke:hot||C.indigo,width:3}));
      // Ten new hires in each row. A person who quits leaves an empty outline.
      for(const row of ROWS){
        words(row.id+'-name',row.name,64,row.y+42,{},290);
        part(row.id+'-row','people',hot=>{
          for(let i=0;i<10;i++){
            const x=392+61*i,order=row.quit[i],q=order===undefined?0:F.smooth(F.seg(t,8.6+1.05*order,9.65+1.05*order));
            const tone=hot||(q>0&&q<1?C.amber:H.mix(C.blueLt,C.blue,q));
            for(const solid of [false,true]){
              if(solid&&q===1)continue;
              const lift=solid?-34*q:0,ink={fill:solid?tone:null,stroke:solid?null:hot||C.blue,width:3,alpha:solid?1-q:1};
              if(!solid&&q===0)continue;
              K.marker(c,{x,y:row.y+13+lift,rx:12,...ink});
              c.save();if(solid)c.globalAlpha*=1-q;
              K.box(c,{x:x-18,y:row.y+29+lift,w:36,h:40,radius:11,fill:ink.fill,stroke:ink.stroke,width:3});c.restore();
            }
          }
        });
      }
      words('gap-first','real gap is',1020,540,{color:C.coral},204);
      words('gap-second','smaller',1020,584,{color:C.coral},204);
    }});
    if(o.labels)words('note','From a 2011 paper that pooled 52 studies. Outline = someone who quit.',64,694,{color:C.textDim});
  });}
  K.register('hiringHardParts',{draw},{prefix:'hiring'});
})();
