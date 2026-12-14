/* EXPLAIN.craftDramaticIrony.draw(ctx,V,{p,t,alpha,labels,highlight})
   Dramatic irony as a comparison: one tomb scene from Romeo and Juliet, drawn
   twice on one clock. The single setting is whether the viewer knows the hidden
   fact (Juliet took a potion and is asleep). Romeo moves through four beats in
   both copies; only the audience's "sees the mistake coming" bar fills, and the
   gap between the two bars is the tension. Schematic figures, no dialogue.
   Source: craft ledger C021-C027. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const beats=['Same scene; only the hidden fact differs','Romeo enters the tomb','He sees Juliet lying still','He believes she is dead','He lifts the poison'];
  const xs=[52,128,196,236,236];
  const copies=[{id:'audience',x:40,head:'The audience sees'},{id:'romeo',x:660,head:'Romeo sees'}];
  function romeo(c,x,arm,color){
    // Head, body and one arm; the arm lifts a small vial on the last beat.
    K.marker(c,{x,y:282,rx:19,fill:color,isolate:true});
    K.box(c,{x:x-20,y:306,w:40,h:126,radius:18,fill:color,stroke:null,isolate:true});
    const hand=[F.lerp(x+22,x+30,arm),F.lerp(392,296,arm)];
    K.path(c,{points:[[x+12,322],hand],stroke:color,width:10,cap:'round',isolate:true});
    if(arm>0)K.box(c,{x:hand[0]-6,y:hand[1]-26,w:12,h:24,radius:4,fill:C.tealLt,stroke:null,isolate:true});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Dramatic irony');
    let beat=0;
    M.comparison(ctx,o.clock,{steps:4,setting:{label:'Knows the hidden fact',values:[1,0]},
      sample:(step,knows)=>knows?step:0,
      drawCopy(c,s){
        const P=copies[s.index],walk=F.smooth(F.seg(s.p,0,.55)),pos=s.step+(s.p===1?1:walk);
        beat=s.step+(s.p>=.55?1:0);
        const x=F.lerp(xs[Math.min(4,Math.floor(pos))],xs[Math.min(4,Math.floor(pos)+1)],pos%1),arm=F.smooth(F.seg(pos,3,4));
        c.save();c.translate(P.x,0);
        H.part(c,o,P.id,'copy',hot=>{
          H.part(c,o,'heading','label',h=>H.text(c,P.head,0,168,{color:h||hot||C.text}));
          H.part(c,o,'scene','region',h=>{
            K.box(c,{x:0,y:186,w:580,h:266,radius:16,fill:C.navy,stroke:h||hot||C.blue,width:3,isolate:true});
            K.box(c,{x:300,y:394,w:250,h:40,radius:8,fill:C.dusk,stroke:null,isolate:true});
          });
          H.part(c,o,'juliet','figure',h=>{
            K.path(c,{points:[[338,378],[492,378]],stroke:h||hot||C.tealLt,width:28,cap:'round',isolate:true});
            K.marker(c,{x:522,y:370,rx:17,fill:h||hot||C.tealLt,isolate:true});
          });
          H.part(c,o,'romeo','figure',h=>romeo(c,x,arm,h||hot||C.blueLt));
          H.part(c,o,'hidden-fact','card',h=>{
            if(s.settingValue){
              K.box(c,{x:0,y:466,w:580,h:100,radius:14,fill:C.navy,stroke:h||hot||C.amber,width:4,isolate:true});
              H.text(c,'Potion: she is asleep,',22,505,{color:h||hot||C.text});H.text(c,'not dead',22,549,{color:h||hot||C.text});
            }else{
              c.save();c.setLineDash([10,10]);K.box(c,{x:0,y:466,w:580,h:100,radius:14,fill:null,stroke:h||hot||C.tealDk,width:3,isolate:true});c.restore();
              H.text(c,'?',290,530,{align:'center',color:h||hot||C.textDim,size:44});
            }
          });
          H.part(c,o,'meter','bar',h=>{
            H.text(c,'Sees the mistake coming',0,606,{color:h||hot||C.textDim});
            K.box(c,{x:0,y:620,w:580,h:30,radius:10,fill:C.navy,stroke:h||hot||C.blue,width:2,isolate:true});
            const fill=s.settingValue?s.before+(s.after-s.before)*F.smooth(F.seg(s.p,.6,1)):0;
            if(fill>0)K.box(c,{x:0,y:620,w:580*fill/4,h:30,radius:10,fill:h||hot||C.amber,stroke:null,isolate:true});
          });
        },s.index);
        c.restore();
      },
      drawGap(c,s){
        H.stage(c,o,beat?'Beat '+beat+' of 4: '+beats[beat]:beats[0]);
        const done=s.phase==='hold';
        H.part(c,o,'gap','label',hot=>H.text(c,done?'Gap 4 of 4: only the audience sees it coming':'The gap between the bars is the tension',64,694,{color:hot||(done?C.amber:C.textDim)}));
      }});
  });}
  K.register('craftDramaticIrony',{draw});
})();
