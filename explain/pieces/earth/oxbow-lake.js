/* One schematic map. The channel changes at the two junctions while
   the bend holds its ground. Earth ledger O001-O010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[
    {label:'1. The river goes the long way',transition:'2. A flood cuts a shortcut'},
    {label:'2. A flood cuts a shortcut',transition:'3. The shortcut takes over'},
    {label:'3. The shortcut takes over',transition:'4. Sand closes both old ends'},
    {label:'5. The old loop is now a lake'}
  ];
  // A uniform cubic B-spline keeps position, tangent and curvature
  // continuous at each knot, including both entrances to the bend.
  const steps=72;
  function spline(knots){
    const points=[];
    for(let i=1;i<knots.length-2;i++){
      const [a,b,c,d]=knots.slice(i-1,i+3);
      for(let j=0;j<steps;j++){
        const t=j/steps,u=1-t;
        points.push([0,1].map(k=>(u*u*u*a[k]+(4-6*t*t+3*t*t*t)*b[k]+
          (4-6*u*u+3*u*u*u)*c[k]+t*t*t*d[k])/6));
      }
    }
    const [a,b,c]=knots.slice(-3);
    points.push([0,1].map(k=>(a[k]+4*b[k]+c[k])/6));
    return points;
  }
  const west=[[-170,575],[0,510],[170,445],[302,586],[416,600]];
  const east=[[836,587],[977,588],[1122,454],[1280,485],[1438,516]];
  const course=F.poly(spline([...west,[491,516],[460,441],[315,413],[247,313],
    [354,225],[550,202],[759,202],[969,223],[1040,325],[955,423],[814,434],[770,508],...east]));
  const main=F.poly(spline([...west,[590,580],[728,565],...east]));
  const radius=35,rim=4;
  const water=H.mix(C.blue,C.tealLt,.25),bank=H.mix(C.blueLt,C.tealLt,.52);
  const land=H.mix(H.mix(C.navy,C.teal,.38),C.amber,.095);
  const sandColor=H.mix(C.amber,C.amberCore,.42);
  const lakeArc=course.pts.slice(5*steps,14*steps+1);
  const arms=[course.pts.slice(0,5*steps+1),course.pts.slice(14*steps).reverse()];
  const fill=(c,points,color,alpha=1)=>K.path(c,{points,closed:true,stroke:null,fill:color,alpha});

  function ground(c,hot){
    K.box(c,{x:0,y:150,w:1280,h:502,radius:0,fill:hot||land});
    const leaf=H.mix(land,C.tealLt,.18);
    for(const [x,y,s] of [[94,260,.9],[154,311,.56],[177,209,.6],[1120,241,.83],
      [1187,358,.62],[1140,590,.87],[1220,565,.48],[150,580,.69],[64,597,.48]]){
      for(const [dx,dy,r] of [[-22,6,16],[13,14,14],[1,-13,21]]){
        const angle=x*.032,tx=dx*Math.cos(angle)-dy*Math.sin(angle),ty=dy*Math.cos(angle)+dx*Math.sin(angle);
        const crown=Array.from({length:10},(_,i)=>{
          const a=i*Math.PI/5,h=r*s*(i%2?.91:1.06);
          return [x+tx*s+h*Math.cos(a),y+ty*s+h*Math.sin(a)];
        });
        fill(c,F.sample(crown,true,5),leaf);
      }
      for(const [a,b] of [[35,-22],[45,-10],[-37,-17]]){
        K.path(c,{points:[[x+a*s,y+b*s],[x+(a+7)*s,y+(b-7)*s]],stroke:leaf,width:5*s,cap:'round'});
      }
    }
  }

  // Offset both banks along the local normal. The short course shares
  // the first and last two spans of the winding river exactly.
  function ribbon(points,edges){
    const left=[],right=[];
    points.forEach(([x,y],i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
      // Meet the vertical map edges flush, even on a sloping reach.
      const cut=F.smooth(F.seg(Math.min(x,1280-x),0,42));
      const at=d=>[x-cut*d*dy/len,y+d*(cut===1?dx/len:F.lerp(len/dx,dx/len,cut))];
      const [lo,hi]=edges(x,i);
      left.push(at(lo));right.push(at(hi));
    });
    return left.concat(right.reverse());
  }
  function throat(x){
    return F.smooth(F.seg(x,360,527))*F.smooth(F.seg(913-x,0,177));
  }
  function halfWidth(x,width){return F.lerp(radius,width/2,throat(x));}

  // The two lobes grow out of the inside banks. The water above them
  // defines their wet edges, including the round tips of the lake.
  function bar(c,o,i,q){
    const lip=[[503,475],[520,502],[541,516],[546,523],[522,527],[500,517],[491,502],[492,486]];
    const body=[[459,459],[500,481],[519,514],[540,541],[503,563],[428,560],[418,520],[430,477]];
    const place=(u,v)=>i?[1266-u+q*(v-510)*.18,v-10]:[u,v];
    const pts=lip.map(([x,y],j)=>{
      const spread=j>=5?q*q*q:q;
      const u=F.lerp(x,body[j][0],spread),v=F.lerp(y,body[j][1],q);
      return place(u,v);
    });
    H.part(c,o,i?'downstream-bar':'upstream-bar','sand',hot=>{
      fill(c,F.sample(pts,true,14),hot||sandColor);
      if(q>0){
        const line=[[443,513],[466,526],[492,531]].map(([x,y])=>{
          const u=F.lerp(519,x,q),v=F.lerp(514,y,q);
          return place(u,v);
        });
        K.path(c,{points:line,smooth:true,width:4*q,stroke:C.amberCore,cap:'round'});
      }
    });
  }

  function overbank(c,front,recede){
    const extent=Math.min(1,front*3)*(1-recede);
    if(extent<=0)return;
    const [end]=M.moverPoint([[407,0],[922,0]],front);
    const edge=[[0,-12],[.065,-47],[.23,-57],[.36,-78],[.53,-71],[.68,-80],
      [.84,-58],[.96,-51],[1,-12],[.94,20],[.79,37],[.65,35],[.46,55],
      [.31,44],[.18,49],[.06,29]];
    for(const scale of [1,.95,.9,.85,.8,.75,.7,.65]){
      const points=edge.map(([u,h])=>{
        const x=F.lerp(407,end,.5+scale*(u-.5));
        return [x,588-17*F.smooth(F.seg(x,460,720))+h*extent*scale];
      });
      fill(c,F.sample(points,true,10),bank,.18);
    }
  }

  // Ease each inside corner into the north bank of the chute. Walk
  // the two sampled edges to their crossing and round the join back
  // along both banks. As a mouth closes its join shrinks with it.
  function junction(c,side,top,i,size,ink){
    if(size<1)return;
    const sign=i?1:-1;
    let j=top.findIndex(([x])=>x>=640);
    if(j<0)j=top.length-1;
    let k=0;
    for(;k<side.length;k++){
      const [x,y]=side[k];
      while(top[j+sign]&&(x-top[j][0])*sign>0)j+=sign;
      if(y>=top[j][1])break;
    }
    if(!side[k]||j<2||j>=top.length-2)return;
    const [x,y]=side[k];
    let a=k,b=j;
    while(a>0&&y-side[a][1]<size)a--;
    while(top[b-sign]&&(x-top[b][0])*sign<size)b-=sign;
    const curve=Array.from({length:25},(_,n)=>{
      const t=n/24,u=1-t;
      return [0,1].map(d=>u*u*side[a][d]+2*t*u*side[k][d]+t*t*top[b][d]);
    });
    fill(c,[...curve,[x+sign*size*.35,y+size*.24]],ink);
  }

  function channels(c,o,front,recede,width,plugs){
    const river=paint=>K.scope(c,{id:'river',mode:'fragment'},paint);
    const bend=paint=>K.scope(c,{id:'bend',mode:'fragment'},paint);
    const color=id=>K.hot(o.highlight,{id,arrays:'map'})?C.coral:water;
    const [end]=M.moverPoint([[396,0],[872,0]],front);
    // Keep a narrow round leading edge even while entering the wider
    // downstream reach. Finish the taper inside the existing water.
    const tip=end+112*F.smooth(F.seg(front,.8,1));
    const route=front===1?main.pts:main.pts.filter(([x])=>x<=tip);
    if(front>0&&recede<1)river(()=>overbank(c,front,recede));
    // Lay down all the bank outlines before painting the connected
    // water. There is no cross-stroke at a fork or across an open mouth.
    for(const extra of [rim,0]){
      const r=radius+extra;
      river(()=>{
        const ink=extra?bank:color('river'),sides=[];
        arms.forEach((points,i)=>{
          const q=plugs[i];
          if(q===1)return;
          const covered=i?front===1:front>0;
          const neck=covered?points.slice(steps*2):points;
          // Move the wet edges asymmetrically as sand builds up.
          const offset=(i?24:-24)*q;
          const shape=ribbon(neck,()=>[offset-r*(1-q),offset+r*(1-q)]);
          fill(c,shape,ink);
          sides[i]=i?shape.slice(0,neck.length).reverse():shape.slice(neck.length);
        });
        if(front>0){
          const edges=x=>{
            const taper=front===1?1:F.smooth(F.seg(tip-x,0,76));
            const w=F.lerp(width/2,halfWidth(x,width),taper)+extra;
            return [-w,w];
          };
          const channel=ribbon(route,edges);
          fill(c,channel,ink);
          const top=channel.slice(0,route.length);
          sides.forEach((side,i)=>{
            const scale=F.smooth(F.seg(tip,i?758:515,i?801:565));
            junction(c,side,top,i,(32-extra*1.6)*scale*(1-plugs[i]),ink);
          });
          if(front<1&&tip<842){
            const [x,y]=route.at(-1);
            K.path(c,{points:[[x-1,y],[x,y]],stroke:ink,width:2*edges(x)[1],cap:'round'});
          }
        }
      });
      bend(()=>K.path(c,{points:lakeArc,stroke:extra?bank:color('bend'),width:2*r,cap:'round'}));
    }
  }

  // Seven marks run at a common speed until the fork opens. Returning
  // marks take the short route. Space them for the shorter trip, then
  // let the last mark in the bend slow to rest and rejoin at the edge.
  function current(c,t,width){
    const pitch=course.len/7,speed=(course.len-720-375)/(9.6-3.85),clock=F.clamp(t,.6,13.8);
    // Order at the merge, beginning with the mark nearest the inlet.
    const rank=[5,4,0,1,2,3,6];
    for(let i=0;i<7;i++){
      const slow=i===0?F.seg(clock,8.5,10.7):0;
      const d=375+speed*(Math.min(clock,9.6)-3.85)+pitch*i;
      let pose,short=false;
      if(clock>=9.6&&(i||clock>=10.7)){
        const start=i===0?1100:d<course.len?main.len+d-course.len:.76*(d-course.len);
        const finish=(5.5+rank[i])*main.len/7;
        const run=F.lerp(start,finish,F.seg(clock,9.6,13.8));
        if(!i&&run<main.len)continue;
        pose=F.at(main,F.mod(run,main.len)/main.len);
        short=true;
      }else if(d>=course.len){
        pose=F.at(main,.76*(d-course.len)/main.len);short=true;
      }else{
        const distance=i?d:375+speed*(clock-3.85-1.1*slow*slow);
        pose=F.at(course,F.mod(distance,course.len)/course.len);
      }
      const [x,y,dx,dy]=pose;
      const fit=short?Math.min(1,halfWidth(x,width)/20):1;
      const size=Math.min(1,x/22,(1280-x)/22)*(short?1:1-F.smooth(slow));
      if(size<=0)continue;
      const point=(u,v)=>[x+size*(u*dx-v*dy*fit),y+size*(u*dy+v*dx*fit)];
      K.path(c,{points:[point(-10,-13),point(10,0),point(-10,13)],stroke:C.text,
        width:size*(2+6*fit),join:'round',cap:'round'});
    }
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o,'How a river leaves a lake behind');
    // Use the three four-unit changes directly. The moving current spans
    // the intermediate boundaries without an extra pause.
    const time=t<3.6?F.seg(t,0,3.6):t<6.8?1+4*F.seg(t,3.6,6.8):
      t<9.6?6+4*F.seg(t,6.8,9.6):t<13?11+4*F.seg(t,9.6,13):15+F.seg(t,13,16);
    M.transformation(ctx,time,{duration:H.DURATION,hold:1,ease:'linear',stages,draw(c,s){
      H.stage(c,o,s.label,64,129);
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const spill=progress(0),widen=progress(1),sand=progress(2);
      const front=F.seg(spill,0,1.4/3.2),recede=F.seg(spill,1.4/3.2,1);
      const width=14+56*widen,lake=s.from===3;
      const plugs=[0,1].map(i=>F.lerp(F.seg(sand,i/2,(i+1)/2),H.sub(sand,i,2),.3));
      H.part(c,o,'land','land',hot=>ground(c,hot));
      plugs.forEach((q,i)=>bar(c,o,i,q));
      channels(c,o,front,recede,width,plugs);
      E.parts.unowned(c,()=>current(c,t,width));
      H.part(c,o,'bend-name','label',hot=>{
        const name=lake?'oxbow lake':'river bend',size=lake?56:36,weight=lake?600:500;
        c.save();c.font=F.font(size,weight);
        const w=c.measureText(name).width+26;c.restore();
        // A short pointer ties the name to the water, below the chevrons.
        const ink=hot||(lake?C.amber:C.textDim);
        K.path(c,{points:[[640,328-size*.6],[640,230]],stroke:C.navy,width:12,cap:'round'});
        K.path(c,{points:[[640,328-size*.6],[640,230]],stroke:ink,width:5,cap:'round'});
        K.marker(c,{x:640,y:229,rx:8,fill:ink,stroke:C.navy,width:3});
        K.box(c,{x:640-w/2,y:328-size*.65,w,h:size*1.3,radius:14,fill:C.navy});
        H.text(c,name,640,328+size*.34,{size,weight,align:'center',color:ink});
      });
    }});
    H.note(ctx,o,'Seen from above. Time compressed.');
  });}
  K.register('earthOxbowLake',{draw});
})();
