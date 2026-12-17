/* A retained upper wind ring is disturbed, warmed and displaced before the
   separate lower jet stream bends. Shared transformation; sixteen seconds.
   Schematic polar view, compressed time. Earth ledger V001-V014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[
    {label:'1. Strong winds hold the cold over the pole',transition:'2. Waves break; air above the pole warms'},
    {label:'2. Waves break; air above the pole warms',transition:'3. The ring slows and moves off the pole'},
    {label:'3. The ring slows and moves off the pole',transition:'4. Weeks later, the jet stream below can dip'},
    {label:'4. Weeks later, the jet stream below can dip'}
  ];
  // Authored reading beats feed the shared transformation's three changes.
  const beats=[0,2.6,6,6.4,9.6,10,13.2,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How the polar vortex can send cold south');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      H.stage(c,o,o.clock>=13.2?'Higher odds of cold, not a forecast':s.label);
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const struck=progress(0),off=F.smooth(progress(1)),dip=F.smooth(progress(2));
      const push=F.smooth(F.seg(struck,0,1.4/3.4)),warm=F.smooth(F.seg(struck,1.6/3.4,1));
      const cx=F.lerp(650,665,off),cy=F.lerp(400,311,off),rx=F.lerp(125,138,off),ry=F.lerp(125,78,off);
      // Points describe retained geography, not a motion algorithm.
      const jet=Array.from({length:160},(_,i)=>{
        const a=i*F.TAU/160,r=175+5*Math.sin(5*a),south=Math.pow(Math.max(0,Math.sin(a)),12);
        return [650+r*Math.cos(a),400+r*Math.sin(a)+40*dip*south];
      });
      const ring=Array.from({length:120},(_,i)=>{
        const a=i*F.TAU/120;
        const bulge=push*(1-off)*48*(Math.pow(Math.max(0,Math.cos(a-3.65)),24)+Math.pow(Math.max(0,Math.cos(a-2.65)),24));
        return [cx+(rx+bulge)*Math.cos(a),cy+(ry+bulge)*Math.sin(a)];
      });
      // The geographic rim leaves small gaps around adjacent captions.
      const captions=[
        [['polar vortex','10-30 miles up'],530,205,'right',42],
        [['waves from','below'],465,385,'right',40],
        [['up to 90 °F','in days'],810,245,'left',40],
        [['jet stream','5-9 miles up'],855,450,'left',40],
        [['cold air can','spill south'],520,553,'right',40],
        [['Asia'],580,183,'left',40],
        [['Europe'],938,370,'left',40],
        [['North America'],650,655,'center',40]
      ];
      c.save();c.font=F.font(36,500);
      const gaps=captions.flatMap(([lines,x,y,align,leading])=>lines.map((text,i)=>{
        const w=c.measureText(text).width;
        return {x:x-(align==='right'?w:align==='center'?w/2:0)-6,y:y+i*leading-35,w:w+12,h:48};
      }));c.restore();
      H.part(c,o,'hemisphere','region',hot=>{
        let run=[];
        for(let i=0;i<=360;i++){
          const a=i*F.TAU/360,p=[650+260*Math.cos(a),400+260*Math.sin(a)];
          const clear=!gaps.some(b=>p[0]>=b.x&&p[0]<=b.x+b.w&&p[1]>=b.y&&p[1]<=b.y+b.h);
          if(clear)run.push(p);
          else {if(run.length>1)K.path(c,{points:run,stroke:hot||C.blue,width:2});run=[];}
        }
        if(run.length>1)K.path(c,{points:run,stroke:hot||C.blue,width:2});
      });
      H.part(c,o,'arctic-air','region',hot=>K.path(c,{points:jet,closed:true,fill:hot||H.mix(C.navy,C.blueLt,.25),stroke:null}));
      H.part(c,o,'jet-stream','band',hot=>K.path(c,{points:jet,closed:true,stroke:hot||C.blueLt,width:4}));
      H.part(c,o,'polar-vortex','band',hot=>{
        K.path(c,{points:ring,closed:true,stroke:hot||H.mix(C.blueLt,C.amber,Math.max(push,off)),width:12});
        // Counterclockwise arrowheads retain their direction as they shorten.
        for(const a of [-.3,1.3,2.9,4.5]){
          const x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a),d=F.lerp(.22,.12,off);
          const back=[cx+rx*Math.cos(a+d),cy+ry*Math.sin(a+d)];
          K.path(c,{points:[back,[x,y]],stroke:hot||C.text,width:4,arrow:true,head:F.lerp(13,8,off),headStyle:'open'});
        }
      });
      H.part(c,o,'stratospheric-warming','region',hot=>{
        const x=F.lerp(725,730,off),y=F.lerp(345,282,off);
        K.path(c,{points:[[810,292],[x+30.4*warm,y-15.6*warm]],stroke:hot||H.mix(C.blue,C.amber,warm),width:2});
        K.marker(c,{x,y,rx:38*warm,ry:26*warm,fill:hot||C.amber,stroke:null});
      });
      H.part(c,o,'north-pole','mark',hot=>K.marker(c,{x:650,y:400,rx:6,fill:hot||C.text}));
      H.part(c,o,'vortex-leader','link',hot=>K.path(c,{points:[[530,254],ring[77]],stroke:hot||C.blue,width:2}));
      H.part(c,o,'jet-leader','link',hot=>K.path(c,{points:[[855,450],jet[7]],stroke:hot||C.blueLt,width:2}));
      H.part(c,o,'cold-leader','link',hot=>K.path(c,{points:[[520,593],jet[50]],stroke:hot||H.mix(C.blue,C.blueLt,dip),width:2}));
      H.part(c,o,'vortex-name','label',hot=>H.text(c,['polar vortex','10-30 miles up'],530,205,{align:'right',leading:42,color:hot||C.text}));
      H.part(c,o,'waves-name','label',hot=>H.text(c,['waves from','below'],465,385,{align:'right',leading:40,color:hot||C.textDim}));
      H.part(c,o,'warming-name','label',hot=>H.text(c,['up to 90 °F','in days'],810,245,{leading:40,color:hot||H.mix(C.textDim,C.amber,warm)}));
      H.part(c,o,'jet-name','label',hot=>H.text(c,['jet stream','5-9 miles up'],855,450,{leading:40,color:hot||C.text}));
      H.part(c,o,'cold-name','label',hot=>H.text(c,['cold air can','spill south'],520,553,{align:'right',leading:40,color:hot||H.mix(C.textDim,C.amber,dip)}));
      for(const [id,text,x,y,align] of [['asia','Asia',580,183,'left'],['europe','Europe',938,370,'left'],['north-america','North America',650,655,'center']])
        H.part(c,o,id,'label',hot=>H.text(c,text,x,y,{align,color:hot||C.textDim}));
    }});
    H.note(ctx,o,'Schematic, looking down on the North Pole.');
  });}
  K.register('earthPolarVortex',{draw});
})();
