/* EXPLAIN.workpsychRecencyBias.draw(ctx,V,{p,phase,t,alpha,labels,highlight})
   Same work in two orders, one comparison clock. Fixed outlines show work;
   amber fill shows schematic recall. The year passes before ratings rise.
   Example ratings, not a measured annual effect. Ledger R001-R012.
   Shared page kit and comparison; design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const X=64,PITCH=66,W=52,RX=880,RW=336,BH=34;
  const rating=(step,late)=>(late?4:3)*F.smooth(F.seg(1.6+11.8*step/1000,10.8,13.4));
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o,'How recency bias tilts a rating');
    // Complete shorter stage names keep the current stage on one line.
    H.stage(ctx,o,t<1.6?'Same year of work, in a different order':t<10.8?
      'The year passes; older months fade from memory':t<13.4?
      'Rating day: rate what is remembered':'Same work, different rating');
    H.part(ctx,o,'order-label','label',hot=>H.text(ctx,'Same work, different order',64,176,{color:hot||C.textDim}));
    H.part(ctx,o,'rating-label','label',hot=>{
      H.text(ctx,'rating',1216,220,{align:'right',color:hot||C.textDim});
      H.text(ctx,'from memory',1216,262,{align:'right',color:hot||C.textDim});
    });
    M.comparison(ctx,t,{start:1.6,end:13.4,steps:1000,ease:'linear',
      setting:{label:'Same work, different order',values:['early','late']},sample:(step,order)=>rating(step,order==='late'),
      drawCopy(c,s){
        const late=s.settingValue==='late',id=late?'b':'a',base=late?560:352;
        const clock=1.6+11.8*s.year/1000,year=12*F.seg(clock,1.6,10.4);
        H.part(c,o,id+'-name','label',hot=>H.text(c,late?'B: strong months late':'A: strong months early',X,base-132,{color:hot||C.text}));
        for(let i=0;i<12;i++){
          const strong=late?i>=8:i<4,h=strong?114:72,x=X+i*PITCH;
          H.part(c,o,id+'-month-'+(i+1),'month',hot=>{
            // Recall is an unnumbered schematic, never a fitted memory curve.
            const passed=year>i,brightness=passed?.10+.78*Math.exp(-.26*(year-i)):0;
            K.box(c,{x,y:base-h,w:W,h,radius:4,fill:passed?H.mix(C.navy,C.amber,brightness):null,
              stroke:hot||C.blueLt,width:2});
          });
        }
        const barY=late?428:318;
        H.part(c,o,id+'-rating-name','label',hot=>H.text(c,late?'B':'A',RX,barY-14,{color:hot||C.text}));
        H.part(c,o,id+'-rating-bar','bar',hot=>{
          K.box(c,{x:RX,y:barY,w:RW,h:BH,radius:0,fill:C.navy,stroke:hot||C.blueLt,width:2});
          const common=late?s.value*3/4:s.value;
          K.box(c,{x:RX,y:barY,w:RW*common/5,h:BH,radius:0,fill:hot||C.text});
          if(late)K.box(c,{x:RX+RW*common/5,y:barY,w:RW*(s.value-common)/5,h:BH,radius:0,fill:hot||C.coral});
        });
        // Two sections of the same cursor leave the fixed row labels clear.
        H.part(c,o,id+'-month-cursor','cursor',hot=>{
          const x=X-10+(12*PITCH-4)*year/12;
          K.path(c,{points:[[x,base-122],[x,base+8]],stroke:hot||C.text,width:2});
        });
      },
      drawGap(c,s){
        H.part(c,o,'rating-scale','scale',hot=>{
          K.path(c,{points:[[RX,474],[RX+RW,474]],stroke:hot||C.blueLt,width:2});
          for(let n=1;n<=5;n++)K.path(c,{points:[[RX+RW*n/5,470],[RX+RW*n/5,480]],stroke:hot||C.blueLt,width:2});
        });
        for(let n=1;n<=5;n++)H.part(c,o,'rating-'+n,'label',hot=>H.text(c,String(n),RX+RW*n/5,514,{align:'center',color:hot||C.textDim}));
        H.part(c,o,'gap-label','label',hot=>{
          const done=t>=13.4,color=hot||(done?C.coral:C.textDim);
          H.text(c,done?'3 vs 4':'gap',1216,558,{align:'right',color});
          // The label changes in place; its second line keeps the example clear.
          if(done)H.text(c,'(example)',1216,600,{align:'right',color});
        });
      }
    });
    'J F M A M J J A S O N D'.split(' ').forEach((name,i)=>H.part(ctx,o,'month-name-'+(i+1),'label',hot=>H.text(ctx,name,X+i*PITCH+W/2,610,{align:'center',color:hot||C.textDim})));
    H.note(ctx,o,'Schematic; example ratings.',652);
    if(o.labels)H.part(ctx,o,'recall-note','label',hot=>H.text(ctx,'Notes kept all year help recall early months.',64,694,{color:hot||C.textDim}));
  });}
  K.register('workpsychRecencyBias',{draw});
})();
