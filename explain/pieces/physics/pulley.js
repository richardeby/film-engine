/* Ideal steady comparison, P001-P010. All distances are schematic.
   Each rope is one continuous path of constant length, including wheel arcs.
   sample(p) exposes the same geometry and force scale used by the painter. */
(function(){
  'use strict';
  const EXPLAIN=window.EXPLAIN,K=EXPLAIN.kit,H=EXPLAIN.pageKit;
  const M=EXPLAIN.motion,F=window.FLAT,C=F.C;
  const R=56,FIXED=236,BEAM=170,TOP=518,HEIGHT=96,LOWER=438,HAND=296,STEP=110;
  function sample(p=0){
    const t=16*K.number(p,{min:0,max:1}),u=F.seg(t,6.4,10),e=.06;
    // Constant speed between short, symmetric start and stop ramps.
    const q=u<e?u*u/(2*e*(1-e)):u>1-e?1-(1-u)*(1-u)/(2*e*(1-e)):(u-e/2)/(1-e);
    const rise=STEP*q;
    return {t,rise,loadTop:TOP-rise,loadBottom:TOP+HEIGHT-rise,
      copies:[false,true].map(moving=>{
        const n=moving?2:1,handY=HAND+n*rise,cy=LOWER-rise;
        const runs=moving?[cy-BEAM,cy-FIXED,handY-FIXED]:[TOP-rise-FIXED,handY-FIXED];
        return {moving,supports:n,handY,handTravel:n*rise,wheelY:moving?cy:FIXED,
          runs,arcLength:Math.PI*R*n,ropeLength:runs.reduce((a,b)=>a+b,0)+Math.PI*R*n,
          weightArrow:84,supportArrows:Array(n).fill(84/n),pullArrow:84/n,
          lostLengths:Array(n).fill(rise),pathLength:n*rise};
      })};
  }
  function wheel(c,o,id,x,y,angle){
    H.part(c,o,id,'wheel',hot=>{
      K.marker(c,{x,y,rx:R-5,fill:hot||C.tealLt});
      K.marker(c,{x,y,rx:39,fill:C.tealDk});
      for(let i=0;i<3;i++){
        const a=angle+i*Math.PI/3,dx=40*Math.cos(a),dy=40*Math.sin(a);
        K.path(c,{points:[[x-dx,y-dy],[x+dx,y+dy]],stroke:hot||C.teal,width:10});
      }
      K.marker(c,{x,y,rx:16,fill:hot||C.tealLt,stroke:C.tealDk,width:3});
      K.marker(c,{x,y,rx:7,fill:C.navy});
    });
  }
  function result(c,o,id,text,x,y,size,color){
    H.part(c,o,id,'label',hot=>{
      c.save();c.font=F.font(size,600);
      const w=c.measureText(text).width;
      c.translate(x,y);c.scale(Math.min(1,214/w),1);
      H.text(c,text,0,0,{size,weight:600,align:'center',color:hot||color});
      if(hot)K.path(c,{points:[[-w/2,9],[w/2,9]],stroke:hot,width:4});
      c.restore();
    });
  }
  function force(c,x,y,length,growth,color){
    const sign=Math.sign(length),h=Math.abs(length);
    if(growth<1){
      const tip=y+length,neck=tip-sign*18;
      K.path(c,{points:[[x-4,y],[x-4,neck],[x-13,neck],[x,tip],[x+13,neck],
        [x+4,neck],[x+4,y]],closed:true,stroke:color,width:2.5,alpha:.38*(1-growth)});
    }
    if(growth>0){
      const tip=y+length*growth,head=Math.min(20,growth*h*.5),neck=tip-sign*head;
      const wing=Math.min(14,head*.8),shaft=Math.min(4,wing);
      K.path(c,{points:[[x-shaft,y],[x-shaft,neck],[x-wing,neck],[x,tip],
        [x+wing,neck],[x+shaft,neck],[x+shaft,y]],closed:true,stroke:null,fill:color});
    }
  }
  // Slide a fixed length of rope along two straights joined by a rounded U.
  // Cut each line and circular arc by distance, so bending never shortens it.
  function transfer(c,x,y,tx,ty,progress,width){
    const r=52,bottom=594,turn=bottom-r,down=turn-y,across=tx-x-2*r,arc=Math.PI*r/2;
    const from=progress*(down+2*arc+across+turn-ty-STEP),to=from+STEP;
    let d=0;
    function span(length,draw){
      const lo=Math.max(0,from-d),hi=Math.min(length,to-d);
      if(hi>lo)draw(lo,hi);
      d+=length;
    }
    function line(x,y,dx,dy,length){
      span(length,(a,b)=>{
        if(d<=from)c.moveTo(x+a*dx,y+a*dy);
        c.lineTo(x+b*dx,y+b*dy);
      });
    }
    c.save();c.beginPath();
    line(x,y,0,1,down);
    span(arc,(a,b)=>c.arc(x+r,turn,r,Math.PI-a/r,Math.PI-b/r,true));
    line(x+r,bottom,1,0,across);
    span(arc,(a,b)=>c.arc(tx-r,turn,r,Math.PI/2-a/r,Math.PI/2-b/r,true));
    line(tx,turn,0,-1,turn-ty);
    c.lineCap='butt';c.lineWidth=width;c.strokeStyle=C.coral;c.stroke();c.restore();
  }
  function lengths(c,o,id,g,x,sx,rise,t){
    const slide=F.smooth(F.seg(t,10,12.8)),bottom=g.moving?LOWER:TOP;
    for(let i=0;i<g.supports;i++)H.part(c,o,id+'-lost-'+(i+1),'length',hot=>{
      const side=i?1:-1,source=x+side*90,run=g.moving?x+side*R:x,top=bottom-STEP;
      // A light core on the strand shows exactly how much is still to be taken up.
      if(rise<STEP)K.path(c,{points:[[run,top],[run,bottom-rise]],stroke:hot||C.amberCore,
        cap:'butt',width:hot?9:4});
      if(!rise)return;
      const width=hot?20:16;
      if(!slide){
        K.path(c,{points:[[source,bottom-rise],[source,bottom]],stroke:C.coral,cap:'butt',width});
        return;
      }
      const edge={stroke:C.coral,width:hot?5:3};
      for(const y of [top,bottom])K.path(c,{...edge,points:[[source-8,y],[source+8,y]]});
      for(const x of [source-8,source+8])K.path(c,{...edge,points:[[x,top],[x,bottom]],
        dash:[10,10],cap:'butt'});
      // The nearer piece leads around the bend, the farther one follows below it.
      transfer(c,source,top,sx,HAND+(g.supports-1-i)*STEP,slide,width);
    });
  }
  function copy(c,o,s){
    const moving=s.settingValue,id=moving?'two':'one',a=sample(s.t/16),g=a.copies[moving?1:0];
    const x=moving?800:204,fx=x+g.supports*R,handX=fx+R,sx=handX+52;
    const cy=g.wheelY;
    H.part(c,o,id+'-hanger','fixture',hot=>{
      K.box(c,{x:fx-9,y:BEAM-2,w:18,h:FIXED-BEAM,radius:2,fill:hot||C.blueLt});
      if(moving){
        K.box(c,{x:x-R-15,y:BEAM-7,w:30,h:19,radius:5,fill:hot||C.blueLt});
        K.box(c,{x:x-8,y:cy,w:16,h:a.loadTop-cy+3,radius:2,fill:hot||C.blueLt});
      }
    });
    wheel(c,o,id+'-fixed-wheel',fx,FIXED,g.handTravel/R);
    if(moving)wheel(c,o,'two-moving-wheel',x,cy,-a.rise/R);
    const pulse=moving?[[x-R,BEAM],[x-R,cy]]:[[x,a.loadTop],[x,FIXED]];
    function wrap(cx,y,below){
      for(let i=1;i<=40;i++){
        const angle=Math.PI+(below?-1:1)*Math.PI*i/40;
        pulse.push([cx+R*Math.cos(angle),y+R*Math.sin(angle)]);
      }
    }
    H.part(c,o,id+'-rope','rope',hot=>{
      c.save();c.strokeStyle=hot||C.amber;c.lineWidth=hot?12:9;c.beginPath();
      c.moveTo(...pulse[0]);c.lineTo(...pulse[1]);
      if(moving){
        c.arc(x,cy,R,Math.PI,0,true);c.lineTo(x+R,FIXED);
        wrap(x,cy,true);pulse.push([x+R,FIXED]);
      }
      c.arc(fx,FIXED,R,Math.PI,2*Math.PI);c.lineTo(handX,g.handY);c.stroke();c.restore();
      wrap(fx,FIXED,false);pulse.push([handX,g.handY]);
    });
    H.part(c,o,id+'-load','load',hot=>{
      K.box(c,{x:x-75,y:a.loadTop,w:150,h:HEIGHT,radius:11,fill:hot||C.blue});
      K.box(c,{x:x-75,y:a.loadTop,w:150,h:HEIGHT-9,radius:10,fill:hot||C.blueLt});
    });
    H.part(c,o,id+'-load-word','label',hot=>H.text(c,'load',x,a.loadTop+58,
      {size:40,weight:600,align:'center',color:hot||C.ink}));
    const quiet=F.smooth(F.seg(s.t,6.4,7.2));
    H.part(c,o,id+'-weight','force',hot=>force(c,x-121,a.loadTop+6,g.weightArrow,1,
      hot||H.mix(C.textDim,C.blue,.64*quiet)));
    const support=F.smooth(F.seg(s.t,3.6,5)),pull=F.smooth(F.seg(s.t,5,6.4));
    H.part(c,o,id+'-supports','force',hot=>{
      const xs=moving?[x-79,x+79]:[x-24],base=moving?cy-6:a.loadTop-4;
      xs.forEach((sx,i)=>force(c,sx,base,-g.supportArrows[i],support,
        hot||H.mix(C.tealLt,H.mix(C.tealDk,C.ink,.32),quiet)));
    });
    H.part(c,o,id+'-hand','handle',hot=>{
      K.box(c,{x:handX-30,y:g.handY-9,w:60,h:18,radius:7,fill:hot||C.text});
    });
    H.part(c,o,id+'-pull','force',hot=>force(c,handX,g.handY+14,g.pullArrow,pull,hot||C.amber));
    lengths(c,o,id,g,x,sx,a.rise,s.t);
    H.part(c,o,id+'-travel-scale','scale',hot=>{
      const end=HAND+STEP*g.supports;
      K.path(c,{points:[[sx-14,HAND],[sx-14,end]],stroke:hot||C.blue,width:3});
      for(let i=0;i<=g.supports;i++)K.path(c,{points:[[sx-16,HAND+STEP*i],[sx+16,HAND+STEP*i]],
        stroke:hot||C.textDim,width:4});
    });
    const column=sx+128;
    result(c,o,id+'-pull-name',moving?'half pull':'full pull',column,348,42,H.mix(C.textDim,C.amber,pull));
    result(c,o,id+'-distance',s.t>=12.8?(moving?'2 steps':'1 step'):'?',column,423,60,
      s.t>=12.8?C.coral:C.blue);
    M.mover(c,s.t,{start:.6,end:3.6,path:pulse,ease:'linear',
      diameter:30,color:C.amberCore,outline:C.amber,echoes:4});
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    H.title(ctx,o,'One wheel or two');
    ctx.save();ctx.font=F.font(36,500);
    const final='Half the pull, twice the travel, same work';
    const hold=ctx.measureText(final).width<=1152?final:'Half the pull, twice the travel';ctx.restore();
    H.stage(ctx,o,o.clock<3.6?'1. Same load, one rope each':o.clock<6.4?
      '2. One rope length holds it, or two':o.clock<10?'3. Lift both by one step':o.clock<12.8?
      '4. The lost rope comes out where you pull':hold);
    H.part(ctx,o,'ceiling','structure',hot=>{
      K.box(ctx,{x:40,y:150,w:1200,h:20,radius:3,fill:hot||C.blue});
      K.box(ctx,{x:40,y:150,w:1200,h:13,radius:3,fill:hot||C.blueLt});
    });
    H.part(ctx,o,'divider','structure',hot=>K.path(ctx,{points:[[624,183],[624,648]],stroke:hot||C.dusk,width:2}));
    H.part(ctx,o,'starting-level','scale',hot=>K.path(ctx,{points:[[64,614],[1216,614]],
      stroke:hot||C.dusk,width:2,dash:[7,10]}));
    M.comparison(ctx,o.clock,{start:.6,end:12.8,steps:1000,ease:'linear',
      setting:{label:'Wheel riding with the same load',values:[false,true]},
      sample:(step,moving)=>sample((.6+12.2*step/1000)/16).copies[moving?1:0].handTravel,
      drawCopy:(c,s)=>copy(c,o,s),drawGap(){}});
    const note='Ideal: steady lift, no friction, weightless wheels.';
    ctx.save();ctx.font=F.font(36,500);const noteFits=ctx.measureText(note).width<=1152;ctx.restore();
    H.note(ctx,o,noteFits?note:'Ideal: steady, frictionless, weightless.');
  });}
  K.register('physicsPulley',{draw,sample});
})();
