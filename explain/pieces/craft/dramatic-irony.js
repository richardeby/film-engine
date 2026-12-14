/* EXPLAIN.craftDramaticIrony.draw(ctx,V,{p,t,alpha,labels,highlight})
   Dramatic irony as a comparison: the Romeo and Juliet tomb scene drawn twice
   on one clock, large. The single setting is whether the viewer knows the
   hidden fact (Juliet took a sleeping potion). The drawing shows that
   knowledge as something seen: in the audience's copy Juliet breathes, with a
   warm outline; in Romeo's copy the same Juliet is completely still. Each beat
   is one breath (audience copy only), then one step of Romeo toward the
   poison (both copies), so one thing moves at a time. Breathing is a drawing
   device for the audience's knowledge, not stage business from the play.
   Source: craft ledger C021-C027. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const beats=['Same scene; only what the viewer knows differs','Romeo enters the tomb','He sees Juliet lying still','He believes she is dead','He lifts the poison'];
  const xs=[66,128,182,226,226];
  const copies=[{id:'audience',x:48,head:'The audience sees',caption:'Asleep: the audience knows'},
    {id:'romeo',x:660,head:'Romeo sees',caption:'Still: to him, she is dead'}];
  const TOP=184,PH=384;
  // Shared timing (the comparison's own clock: start 2 s, end 14 s, 4 steps).
  const phase=clock=>{const e=F.seg(clock,2,14)*4,step=Math.min(3,Math.floor(e)),frac=e-step;
    return {e,breath:e>0&&e<4&&frac<.25?Math.sin(Math.PI*frac/.25):0,count:Math.min(4,Math.floor(e+.75))};};
  function romeo(c,x,arm,color){
    const y=TOP;
    K.marker(c,{x,y:y+118,rx:28,fill:color,isolate:true});
    K.box(c,{x:x-30,y:y+150,w:60,h:108,radius:22,fill:color,stroke:null,isolate:true});
    for(const dx of [-14,14])K.path(c,{points:[[x+dx,y+250],[x+dx,y+326]],stroke:color,width:22,cap:'round',isolate:true});
    const hand=[F.lerp(x+30,x+40,arm),F.lerp(y+250,y+128,arm)];
    K.path(c,{points:[[x+20,y+166],hand],stroke:color,width:16,cap:'round',isolate:true});
    if(arm>0)K.box(c,{x:hand[0]-8,y:hand[1]-34,w:16,h:30,radius:5,fill:C.tealLt,stroke:null,isolate:true});
  }
  function juliet(c,o,knows,breath,hot){
    const y=TOP,rise=knows?7*breath:0;
    K.box(c,{x:508,y:y+226,w:56,h:26,radius:10,fill:C.navy,stroke:null,isolate:true});
    K.path(c,{points:[[322,y+250],[500,y+250]],stroke:hot||C.blueLt,width:46,cap:'round',isolate:true});
    c.save();c.fillStyle=hot||C.blueLt;c.beginPath();c.ellipse(452,y+238-rise,40,16+rise,0,0,F.TAU);c.fill();c.restore();
    K.marker(c,{x:530,y:y+222,rx:26,fill:hot||C.blueLt,isolate:true});
    if(knows){
      // The shown fact: a warm living outline, brightest at the top of each breath.
      c.save();c.globalAlpha*=.6+.4*breath;c.strokeStyle=hot||C.amber;c.lineWidth=4;
      c.beginPath();c.ellipse(430,y+236-rise/2,138,46+rise/2,0,0,F.TAU);c.stroke();c.restore();
    }
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Dramatic irony');
    const ph=phase(o.clock);
    M.comparison(ctx,o.clock,{steps:4,setting:{label:'Knows the hidden fact',values:[1,0]},
      sample:(step,knows)=>knows?step:0,
      drawCopy(c,s){
        const P=copies[s.index],knows=s.settingValue===1,pos=s.step+s.p;
        const x=F.lerp(xs[Math.min(4,Math.floor(pos))],xs[Math.min(4,Math.floor(pos)+1)],pos%1),arm=F.smooth(F.seg(pos,3,4));
        c.save();c.translate(P.x,0);
        H.part(c,o,P.id,'copy',hot=>{
          H.part(c,o,'heading','label',h=>H.text(c,P.head,0,TOP-16,{color:h||hot||C.text}));
          H.part(c,o,'scene','region',h=>{
            K.box(c,{x:0,y:TOP,w:572,h:PH,radius:16,fill:C.navy,stroke:h||hot||C.blue,width:3,isolate:true});
            K.box(c,{x:3,y:TOP+330,w:566,h:51,radius:12,fill:'#141a3e',stroke:null,isolate:true});
            K.box(c,{x:300,y:TOP+272,w:258,h:58,radius:8,fill:C.dusk,stroke:null,isolate:true});
          });
          H.part(c,o,'juliet','figure',h=>juliet(c,o,knows,ph.breath,h||hot));
          H.part(c,o,'romeo','figure',h=>romeo(c,x,arm,h||hot||C.tealLt));
          H.part(c,o,'caption','label',h=>H.text(c,P.caption,0,TOP+PH+40,{color:h||hot||(knows?C.amber:C.textDim)}));
          H.part(c,o,'count','label',h=>H.text(c,'Breaths seen: '+(knows?ph.count:0),0,TOP+PH+82,{color:h||hot||(knows&&ph.count?C.amber:C.textDim)}));
        },s.index);
        c.restore();
      },
      drawGap(c,s){
        const beat=Math.min(4,Math.floor(ph.e+.45));
        H.stage(c,o,beat?'Beat '+beat+' of 4: '+beats[beat]:beats[0]);
        const done=s.phase==='hold';
        if(done||o.labels)H.part(c,o,'gap','label',hot=>H.text(c,done?'Breaths seen: 4 vs 0. That gap is the tension.':'Watch Juliet in both copies',48,694,{color:hot||(done?C.amber:C.textDim)}));
      }});
  });}
  K.register('craftDramaticIrony',{draw});
})();
