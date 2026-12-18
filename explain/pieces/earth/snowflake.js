/* One cloud droplet becomes a plate, then a branched star in place.
   Shared transformation, schematic geometry; Earth ledger C001-C014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[
    {label:'In a cloud below freezing',transition:'1. A droplet freezes into six sides'},
    {label:'2. Vapor grows ice; droplets shrink',transition:'3. Corners grow fastest: six arms'},
    {label:'3. Corners grow fastest: six arms',transition:'4. Shared changes grow side branches'},
    {label:'Six arms, grown in the same conditions'}
  ];
  // Reading beats map onto the shared component's three retained changes.
  const beats=[0,0.6,6.6,6.8,10,10.2,13,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const cx=915,cy=418;
  const at=(a,r,v=0)=>[cx+r*Math.cos(a)-v*Math.sin(a),cy+r*Math.sin(a)+v*Math.cos(a)];
  // Fixed liquid sources sit in the spaces beside the finished arms.
  const droplets=[[640,230,28,12,4],[915,230,26,11,5],[1185,200,24,10,5],
    [1205,550,27,11,0],[915,615,25,10,1],[650,610,28,12,2]];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How a snowflake grows');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const first=progress(0),arms=F.smooth(progress(1)),branches=F.smooth(progress(2));
      const frozen=F.smooth(F.seg(first,0,2.6/5.2));
      const vapor=F.smooth(F.seg(first,2.8/5.2,1));
      const radius=F.lerp(32.5,65,frozen)+15*vapor,tip=radius+195*arms;
      const evaporated=.65*vapor+.35*arms;
      const active=o.clock>=3.8&&o.clock<10?1:0;
      const branchLight=o.clock>=10.2&&o.clock<13?1:0;
      const label=o.clock<0.6?stages[0].label:o.clock<3.8?stages[0].transition:
        o.clock<6.8?stages[1].label:o.clock<10.2?stages[1].transition:
        o.clock<13?stages[2].transition:stages[3].label;
      H.stage(c,o,label,64,112);
      H.part(c,o,'cloud-temperature','label',hot=>H.text(c,'cloud: about −15 °C (5 °F)',1216,148,{align:'right',color:hot||C.textDim}));
      H.part(c,o,'humidity','label',hot=>H.text(c,'humid air',1084,300,{align:'left',color:hot||H.mix(C.textDim,C.amber,branchLight)}));
      // A planar molecular symbol, not the three-dimensional lattice itself.
      H.part(c,o,'six-sided-lattice','molecules',hot=>{
        const tone=hot||H.mix(C.dusk,C.blueLt,frozen),pts=[];
        for(let i=0;i<6;i++){const a=i*F.TAU/6;pts.push([200+55*Math.cos(a),245+55*Math.sin(a)]);}
        K.path(c,{points:pts,closed:true,stroke:tone,width:3,dash:[6,6]});
        for(let i=0;i<6;i++){
          const [x,y]=pts[i],a=i*F.TAU/6;
          K.marker(c,{x,y,rx:12,fill:tone});
          for(const side of [-1,1]){
            const h=a+side*.9,hx=x+23*Math.cos(h),hy=y+23*Math.sin(h);
            K.path(c,{points:[[x,y],[hx,hy]],stroke:tone,width:3});
            K.marker(c,{x:hx,y:hy,rx:6,fill:hot||H.mix(C.dusk,C.textDim,frozen)});
          }
        }
      });
      H.part(c,o,'lattice-name','label',hot=>H.text(c,'ice locks into six sides',64,350,{color:hot||H.mix(C.textDim,C.blueLt,frozen)}));
      for(const [i,[x,y,r,endRadius]] of droplets.entries())
        H.part(c,o,'droplet-'+(i+1),'droplet',hot=>
          K.marker(c,{x,y,rx:F.lerp(r,endRadius,evaporated),fill:hot||C.blue,alpha:.65,stroke:hot||C.blueLt,width:2}));
      H.part(c,o,'droplets-name','label',hot=>H.text(c,'supercooled droplets',526,642,{align:'right',color:hot||C.textDim}));
      H.part(c,o,'droplets-leader','link',hot=>K.path(c,{points:[[526,614],[619,610]],stroke:hot||C.textDim,width:2}));
      // One retained vapor direction per source, aimed at its nearest corner.
      // The shaft stays beside its shrinking droplet; no liquid travels.
      for(const [i,[x,y,r,endRadius,corner]] of droplets.entries())H.part(c,o,'vapor-arrow-'+(i+1),'arrow',hot=>{
          const target=at(corner*F.TAU/6,tip),dx=target[0]-x,dy=target[1]-y,d=Math.hypot(dx,dy);
          const start=F.lerp(r,endRadius,evaporated)+8,length=i===1||i===4?60:80;
          const point=s=>[x+dx*s/d,y+dy*s/d];
          K.path(c,{points:[point(start),point(start+length)],stroke:hot||H.mix(C.dusk,C.amber,active),width:4.5,
            arrow:true,head:15,headStyle:'open'});
      });
      H.part(c,o,'vapor-name','label',hot=>H.text(c,'water vapor',230,518,{color:hot||H.mix(C.textDim,C.amber,active)}));
      // The same contour changes from a circle into a thin hexagonal plate.
      H.part(c,o,'crystal','ice',hot=>{
        const pts=Array.from({length:96},(_,i)=>{
          const a=i*F.TAU/96,sector=a%(Math.PI/3)-Math.PI/6;
          const hex=radius*Math.cos(Math.PI/6)/Math.cos(sector);
          const r=F.lerp(radius,hex,frozen);
          return at(a,r);
        });
        K.path(c,{points:pts,closed:true,fill:hot||H.mix(C.blue,C.blueLt,frozen),alpha:.27,
          stroke:null});
        K.path(c,{points:pts,closed:true,stroke:hot||H.mix(C.blueLt,C.textDim,frozen),width:2});
        });
      // Each arm starts at a retained plate corner with zero extension.
      for(let i=0;i<6;i++)H.part(c,o,'arm-'+(i+1),'ice',hot=>{
          const a=i*F.TAU/6,root=at(a,radius),end=at(a,tip);
          const w=13*arms;
          K.path(c,{points:[root,at(a,radius+30*arms,w),at(a,tip-22*arms,5*arms),end,
            at(a,tip-22*arms,-5*arms),at(a,radius+30*arms,-w)],closed:true,
            fill:hot||C.blueLt,alpha:.28,stroke:null});
          K.path(c,{points:[root,at(a,radius+30*arms,w),at(a,tip-22*arms,5*arms),end,
            at(a,tip-22*arms,-5*arms),at(a,radius+30*arms,-w),root],
            stroke:hot||C.blueLt,width:2});
          K.path(c,{points:[root,end],stroke:hot||C.textDim,width:1.5});
          // Matched positions and styles with small fixed differences, on one clock.
          for(let j=0;j<3;j++)for(const side of [-1,1]){
            const r=radius+(53+j*47)*arms;
            const variation=[-2,1,3,-1,2,-3][(i+j+(side===1?1:0))%6];
            const length=(66-j*13+variation)*branches*arms;
            const rootPoint=at(a,r),endPoint=at(a,r+length*.65,side*length*.76);
            K.path(c,{points:[rootPoint,at(a,r+length*.29,side*length*.47+side*4*branches),endPoint,
              at(a,r+length*.47,side*length*.24)],closed:true,
              fill:hot||C.blueLt,alpha:.24,stroke:null});
            K.path(c,{points:[rootPoint,endPoint],stroke:hot||C.blueLt,width:3});
          }
      });
      H.part(c,o,'dust-speck','speck',hot=>K.marker(c,{x:cx,y:cy,rx:3.5,fill:hot||C.ink,stroke:hot||C.textDim,width:1}));
      // The adjacent caption follows the left edge, remaining outside the ice.
      const nameX=cx-tip-56;
      H.part(c,o,'crystal-name','label',hot=>H.text(c,frozen<1?'droplet on a dust speck':'one ice crystal',nameX,430,{align:'right',color:hot||C.textDim}));
      H.part(c,o,'crystal-leader','link',hot=>K.path(c,{points:[[nameX+8,418],at(Math.PI,tip+4)],stroke:hot||C.textDim,width:2}));
    }});
    H.note(ctx,o,'Schematic. Most snow crystals are less regular.');
  });}
  K.register('earthSnowflake',{draw});
})();
