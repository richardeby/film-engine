/* Movers pack shared helpers. Internal API: EXPLAIN.moversHelpers.
   FIGURE supplies geometry; FLAT supplies palette, build easing and labels.
   beat({t,bpm=120,beat,cues:[{beat,at}]}) maps seconds to monotonically warped beats.
   All placements use 1280x720 design units through {ox,oy,s}; angles are radians.
   No faces, text on people, network requests or frame-dependent simulation. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=window.FLAT,F=window.FIGURE,P=EX.parts,C=K.C,H={};
  const finite=(v,d)=>v===undefined?d:Number.isFinite(v)?v:(()=>{throw new TypeError('movers: finite number required');})();
  H.ids=['head','torso','arm-L','arm-R','hand-L','hand-R','leg-L','leg-R','foot-L','foot-R','held-L','held-R','shadow'];
  H.beat=function(o={}) {
    if(o.beat!==undefined)return finite(o.beat,0);
    const t=finite(o.t,0),rate=finite(o.bpm,120)/60;
    if(rate<=0)throw new RangeError('movers: bpm must be positive');
    const c=(o.cues||[]).map(q=>({at:finite(q.at,NaN),beat:finite(q.beat,NaN)}));
    if(c.some(q=>!Number.isFinite(q.at)||!Number.isFinite(q.beat)))throw new TypeError('movers: cues need finite at and beat');
    c.sort((a,b)=>a.at-b.at);
    for(let i=1;i<c.length;i++)if(c[i].at<=c[i-1].at||c[i].beat<=c[i-1].beat)throw new RangeError('movers: cue times and beats must strictly increase');
    if(!c.length)return t*rate;
    if(c.length===1)return c[0].beat+(t-c[0].at)*rate;
    const h=[],d=[],m=[];
    for(let i=0;i<c.length-1;i++){h[i]=c[i+1].at-c[i].at;d[i]=(c[i+1].beat-c[i].beat)/h[i];}
    m[0]=d[0];m[c.length-1]=d.at(-1);
    for(let i=1;i<c.length-1;i++){const a=2*h[i]+h[i-1],b=h[i]+2*h[i-1];m[i]=(a+b)/(a/d[i-1]+b/d[i]);}
    if(t<=c[0].at)return c[0].beat+(t-c[0].at)*m[0];
    if(t>=c.at(-1).at)return c.at(-1).beat+(t-c.at(-1).at)*m.at(-1);
    let i=0;while(t>c[i+1].at)i++;
    const u=(t-c[i].at)/h[i],u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*c[i].beat+(u3-2*u2+u)*h[i]*m[i]+(-2*u3+3*u2)*c[i+1].beat+(u3-u2)*h[i]*m[i+1];
  };
  H.style=function(o={},extra) {
    if(o.cast!==undefined&&!F.CAST[o.cast])throw new Error('movers: unknown cast '+o.cast);
    const raw=Object.assign({},o.cast?F.CAST[o.cast]:F.person(o.seed??1,{wardrobe:o.wardrobe===true}),extra,o.cast?F.CAST[o.cast]:null);
    if(o.look!=='figure') {
      const fixed=o.cast?F.CAST[o.cast]:{};
      const palette={shirt:C.teal,pants:C.blue,shoes:C.navy,topCol:C.teal,top2:C.blueLt,bottomCol:C.blue,hatCol:C.amber,bagCol:C.tealDk};
      for(const [k,v] of Object.entries(palette))if(fixed[k]===undefined)raw[k]=v;
      // Aliases must not override a cast's explicitly fixed main colours.
      if(fixed.shirt!==undefined&&fixed.topCol===undefined)delete raw.topCol;
      if(fixed.pants!==undefined&&fixed.bottomCol===undefined)delete raw.bottomCol;
      Object.assign(raw,{rim:C.amberCore,shade:C.ink,shadowCol:C.ink});
    }
    if(o.wardrobe&&typeof o.wardrobe==='object')Object.assign(raw,o.wardrobe);
    return F.style(raw);
  };
  H.view=function(V,o={}) {
    V=V||{ox:0,oy:0,s:1};const s=finite(V.s,1),h=finite(o.height,300);
    if(s<=0||h<=0)throw new RangeError('movers: view scale and height must be positive');
    return {x:finite(V.ox,0)+finite(o.x,640)*s,y:finite(V.oy,0)+finite(o.y,600)*s,h:h*s,angle:o.view??'3q',dir:o.facing??1,tilt:0,follow:!o.track};
  };
  H.pose=function(o,b) {
    if(o.track){const track=Array.isArray(o.track)?F.track(o.track,{seed:o.seed??1,spb:60/(o.bpm??120)}):o.track;
      if(typeof track.pose!=='function')throw new TypeError('movers: track must be clips or F.track result');return track.pose(b);}
    const name=o.move||'idle';if(!F.moves[name])throw new Error('movers: unknown move '+name);
    return F.pose(name,b/F.moves[name].beats,{seed:o.seed??1,t:o.t??b*60/(o.bpm??120)});
  };
  H.target=function(target,V={ox:0,oy:0,s:1},o={}) {
    if(Array.isArray(target)&&target.length===2&&target.every(Number.isFinite))return K.pt(target,V);
    if(target&&target.piece&&target.id){const d=target.piece;
      const rows=Array.isArray(d)?d:P.list(typeof d==='string'?d:d.name,d.V||V,d.o||{});
      const part=rows.find(p=>p.id===target.id);if(part){
        const at=target.at||'anchor';
        if(at==='anchor')return part.anchor.slice();
        if(at==='centre')return [part.box.x+part.box.w/2,part.box.y+part.box.h/2];
        if(at!=='edge')throw new TypeError('movers: target at must be anchor, edge or centre');
        const toward=target.toward?H.target(target.toward,V,o):o.hand;
        if(!toward)throw new TypeError('movers: edge needs toward or resolver option hand (screen pixels)');
        let best=null,distance=Infinity;
        for(let i=1;i<part.path.length;i++){
          const a=part.path[i-1],b=part.path[i],dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;
          const t=den?K.clamp(((toward[0]-a[0])*dx+(toward[1]-a[1])*dy)/den):0;
          const q=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(q[0]-toward[0],q[1]-toward[1]);
          if(d<distance){distance=d;best=q;}
        }
        if(!best)throw new Error('movers: target part has no captured edge '+target.id);return best;
      }
      throw new Error('movers: target part not found '+target.id);}
    throw new TypeError('movers: target must be [x,y] or {piece,id}');
  };
  H.aim=function(pose,o,V,view,style) {
    if((!o.look||typeof o.look==='string')&&!o.point)return pose;
    if(o.aimWeight===0||F.aimWeight(H.beat(o),{from:o.aimFrom,to:o.aimTo,ease:o.aimEase})===0)return pose;
    const rig=F.solve(pose,style),X=F.projector(F.view(view),style,[rig.pose.root.x,0,rig.pose.root.z]);
    // Lift a screen target onto the camera-facing plane through the person's root.
    const side=o.point?.side||'R',hand=X(rig['arm'+side].hand).slice(0,2);
    const lift=t=>{const a=H.target(t,V,{hand}),q=X([0,0,0]),dx=X([1,0,0]),dz=X([0,0,1]),up=X([0,1,0]);
      const vx=dx[0]-q[0],vz=dz[0]-q[0],den=vx*vx+vz*vz,x=(a[0]-q[0])*vx/den,z=(a[0]-q[0])*vz/den;
      return [x,(a[1]-q[1]-(dx[1]-q[1])*x-(dz[1]-q[1])*z)/(up[1]-q[1]),z];};
    const envelope={from:o.aimFrom,to:o.aimTo,ease:o.aimEase,weight:o.aimWeight,body:o.aimBody};
    if(o.point?.reach!==undefined&&!['aim','touch'].includes(o.point.reach))throw new TypeError('movers: reach must be aim or touch');
    if(o.point?.reach==='touch'||o.point?.with==='held')return H.touch(pose,o,V,view,style,hand,lift,envelope);
    return F.aim(()=>pose,{look:typeof o.look==='string'?undefined:o.look?lift(o.look):undefined,
      point:o.point?{side:o.point.side||'R',target:lift(o.point.target||o.point)}:undefined,style,...envelope})(0,{beat:H.beat(o)});
  };
  H.touch=function(pose,o,V,view,style,hand,lift,envelope){
    const side=o.point.side||'R',key='arm'+side,withWhat=o.point.with||'hand',contact=o.point.reach==='touch';
    if(!['L','R'].includes(side)||!['hand','held'].includes(withWhat))throw new TypeError('movers: invalid touch side or with');
    const weight=F.aimWeight(H.beat(o),envelope)*K.clamp(o.aimWeight??1);
    let p=F.aim(()=>pose,{look:typeof o.look==='string'?undefined:o.look?lift(o.look):undefined,style,...envelope})(0,{beat:H.beat(o)});
    const R=F.solve(p,style),X=F.projector(F.view(view),style,[R.pose.root.x,0,R.pose.root.z]);
    const target=H.target(o.point.target,V,{hand}),sh=X(R[key].sh),v=F.U.v;
    const rise=(1-K.ease.out(K.clamp(o.p??1)))*24*V.s;
    const desired=[target[0],target[1]-rise],dx=desired[0]-sh[0],dy=desired[1]-sh[1],len=Math.hypot(dx,dy);
    const direction=len?[dx/len,dy/len]:[1,0];
    let item,tipLength=0,localAngle=0;
    if(withWhat==='held'){
      item=o.hold?.[side];if(!item||o.props==='none')throw new Error('movers: held touch needs a visible hold.'+side);
      const meta=EX[item.piece]?.meta,tip=meta?.tips?.main,grip=meta?.grips?.[item.grip||'main'];
      if(!tip||!grip)throw new Error('movers: held touch needs meta.tips.main and selected grip');
      if(item.o?.geometry||item.o?.projection||item.o?.origin3D||item.o?.parts)throw new Error('movers: tip contact requires the authored object projection and geometry');
      tipLength=Math.hypot(tip[0]-grip[0],tip[1]-grip[1])*X.px/175;
      localAngle=Math.atan2(tip[1]-grip[1],tip[0]-grip[0]);
    }
    // Lift through the shoulder's camera plane, avoiding an artificial depth reach.
    let screen=[desired[0]-direction[0]*tipLength-(item?.dx||0)*X.px,desired[1]-direction[1]*tipLength-(item?.dy||0)*X.px];
    // Close targets can put a long tip's grip inside the arm's minimum radius.
    // Choose the adjacent circle intersection instead of falsely rejecting contact.
    const minRadius=(Math.abs(F.BONES.upper-F.BONES.fore-F.HAND)+1e-5)*X.px;
    if(item&&contact&&len>1e-8&&Math.abs(len-tipLength)<minRadius&&!item.dx&&!item.dy){
      const along=(len*len+minRadius*minRadius-tipLength*tipLength)/(2*len),cross=Math.sqrt(Math.max(0,minRadius*minRadius-along*along));
      screen=[sh[0]+direction[0]*along-direction[1]*cross,sh[1]+direction[1]*along+direction[0]*cross];
      direction[0]=(desired[0]-screen[0])/tipLength;direction[1]=(desired[1]-screen[1])/tipLength;
    }
    const q=F.view(view),dxx=(screen[0]-sh[0])/X.px,dyy=(screen[1]-sh[1])/X.px;
    const goal=v.add(R[key].sh,[dxx*q.cy,-dyy,-dxx*q.sy]);
    const reach=contact?'touch':undefined,full=F.pointAt(p,side,goal,{reach,style});
    p=F.pointAt(p,side,goal,{reach,style,weight});
    if(item){
      const solved=F.solve(p,style),arm=solved[key],a=X(arm.hand),d=X(v.addk(arm.hand,arm.fingers||arm.dir,.01));
      const desiredAngle=(contact?Math.atan2(direction[1],direction[0]):Math.atan2(desired[1]-a[1],desired[0]-a[0]))-localAngle-Math.atan2(d[1]-a[1],d[0]-a[0]);
      const start=item.angle||0,delta=desiredAngle-start,wrapped=delta-2*Math.PI*Math.round(delta/(2*Math.PI));
      p={...p,props:(p.props||[]).map(it=>it.at==='hand'+side&&it.piece===item.piece?{...it,angle:start+wrapped*weight}:it)};
    }
    p.meta={...p.meta,touch:{target,side,reach:contact?'touch':'aim',with:withWhat,weight,outOfReach:!!full.meta.aim.point?.outOfReach}};
    return p;
  };
  H.filterProps=function(pose,mode='all'){
    if(mode==='all')return pose;
    if(!['held','none'].includes(mode))throw new TypeError('movers: props must be all, held or none');
    const handRef=p=>typeof p==='string'?/^(hand|wrist)[LR]$/.test(p):Array.isArray(p)&&typeof p[0]==='string'&&handRef(p[0]);
    // A piece split into floor/seat/hand components is still one furnishing.
    const grounded=new Set((pose.props||[]).filter(it=>it.piece&&!handRef(it.at)).map(it=>it.piece));
    const props=mode==='none'?[]:(pose.props||[]).filter(it=>{
      if(it.piece)return handRef(it.at)&&!grounded.has(it.piece);
      const keys=F.PROPS[it.type]?.pts||F.PROP_PTS[it.type]||['at'];return keys.some(k=>handRef(it[k]));
    });return {...pose,props};
  };
  // Place floor coordinates are metres; FIGURE tracks use nominal 1.75 m units.
  const placeTracks=new WeakMap();
  H.inPlace=function(o,V,beat,style){
    const d=o.place,api=typeof d.piece==='string'?EX[d.piece]:d.piece;
    if(!api?.floor)throw new TypeError('movers: place needs floor(V,o)');
    const floor=api.floor(d.V||V,d.o||{}),marks=api.marks(d.V||V,d.o||{}),vw=F.view(H.view(V,o));
    const resolve=t=>{if(t?.mark){const m=marks[t.mark];if(!m)throw new Error('movers: unknown place mark '+t.mark);return [m.x,m.y];}return H.target(t,d.V||V);};
    const start=resolve(o.at||[o.x??640,o.y??600]),origin=floor.toFloor(start);
    const stage=p=>{const a=floor.toFloor(resolve(p));return [(a[0]*vw.cy-a[1]*vw.sy)/1.75,(-a[0]*vw.sy-a[1]*vw.cy)/1.75];};
    let pose;
    if(o.track){
      if(!Array.isArray(o.track))throw new TypeError('movers: place tracks must be clip arrays');
      const clips=o.track.map(c=>({...c,...(Array.isArray(c.to)||c.to?.mark?{to:stage(c.to)}:{}),...(c.walkTo?{walkTo:stage(c.walkTo)}:{}),...(Array.isArray(c.turnTo)?{turnTo:stage(c.turnTo)}:{})}));
      const options={seed:o.seed??1,spb:60/(o.bpm??120),size:style.size||1,start:{at:stage(o.at||[o.x??640,o.y??600])}},key=JSON.stringify([clips,options]);
      let cache=placeTracks.get(o.track);if(!cache){cache=new Map();placeTracks.set(o.track,cache);}
      if(!cache.has(key)){if(cache.size>=8)cache.delete(cache.keys().next().value);cache.set(key,F.track(clips,options));}
      pose=cache.get(key).pose(beat);
    }else pose=H.pose(o,beat);
    const size=(style.size||1)*1.75,r=pose.root;
    const metres=o.track?[(r.x*vw.cy-r.z*vw.sy)*size,(-r.x*vw.sy-r.z*vw.cy)*size]:origin;
    const screen=floor.fromFloor(metres),height=floor.height(metres[1]);
    const view={...H.view(V,o),x:screen[0],y:screen[1],h:height,follow:true};
    return {pose,view,placement:{point:screen,metres,height,depth:metres[1]}};
  };
  H.resolve=function(target,V={ox:0,oy:0,s:1},o={}){
    if(target?.at!=='edge'||target.toward||o.hand)return H.target(target,V,o);
    const style=H.style(o),beat=H.beat(o),placed=o.place?H.inPlace(o,V,beat,style):null;
    const pose=placed?placed.pose:H.pose(o,beat),view=placed?placed.view:H.view(V,o),R=F.solve(pose,style);
    const X=F.projector(F.view(view),style,[R.pose.root.x,0,R.pose.root.z]);
    return H.target(target,V,{hand:X(R['arm'+(o.point?.side||'R')].hand).slice(0,2)});
  };
  H.holds=function(pose,hold) {
    if(!hold)return pose;
    const props=(pose.props||[]).slice();for(const side of ['L','R'])if(hold[side])props.push({...hold[side],at:'hand'+side});
    return {...pose,props};
  };
  H.objects=function(info,pose,rise) {
    const R=info.rig,X=info.project,v=F.U.v;
    const resolve=(p,frame)=>{if(typeof p==='string')return F.jointPt(R,p);
      if(typeof p[0]==='string')return v.add(F.jointPt(R,p[0]),p[1]||[0,0,0]);
      if(frame==='hip')return v.add(R.pelvis,v.rotY(p,R.yawH));if(frame==='chest')return v.add(R.neck,v.rotY(p,R.yawC));return p;};
    return (pose.props||[]).map((it,index)=>{
      if(!it)return null;
      const keys=it.piece?['at']:(F.PROPS[it.type]?.pts||F.PROP_PTS[it.type]||['at']);
      const points=keys.map(k=>it[k]||(it.piece?'handR':null)).filter(Boolean).map(p=>resolve(p,it.frame));
      if(!points.length)return null;
      const at=points.reduce((a,b)=>v.add(a,v.mul(b,1/points.length)),[0,0,0]),screen=X(at);
      return {index,piece:it.piece,type:it.type,anchor:[screen[0]+(it.dx||0)*info.px,screen[1]+rise+(it.dy||0)*info.px],side:v.len(v.sub(at,R.armL.hand))<v.len(v.sub(at,R.armR.hand))?'L':'R'};
    }).filter(Boolean);
  };
  H.anchors=function(R,X) {
    const at=p=>X(p).slice(0,2),mid=(a,b)=>a.map((x,i)=>(x+b[i])/2);
    const a={head:at(R.head),torso:at(R.neck),shadow:at([R.pelvis[0],0,R.pelvis[2]])};
    for(const side of ['L','R']){const arm=R['arm'+side],leg=R['leg'+side];a['arm-'+side]=at(mid(arm.sh,arm.wrist));a['hand-'+side]=at(arm.hand);a['leg-'+side]=at(mid(leg.hip,leg.ankle));a['foot-'+side]=at(leg.ball);a['held-'+side]=at(arm.hand);}
    return a;
  };
  H.scope=function(o,parent='person',rootParent=null) {
    const declared=new WeakSet();let lastRig,anchors;
    return function(ctx,id,paint,R,X) {
      if(!P.enabled(ctx)){
        const e=K.ease.out(K.clamp(o.p??1));ctx.save();
        try{ctx.globalAlpha*=e*(o.alpha??1);ctx.translate(0,(1-e)*24*(o._scale??1));return paint();}finally{ctx.restore();}
      }
      if(lastRig!==R){lastRig=R;anchors=H.anchors(R,X);}
      return P.fragment(ctx,parent,'group',rootParent,()=>{
        // Declare the stable schema, including empty held slots, before any depth-sorted fragment.
        if(!declared.has(ctx)){
          declared.add(ctx);
          for(const name of H.ids){const id=parent+'/'+name,own=o.parts&&o.parts[id],q=K.clamp(own&&Number.isFinite(own.p)?own.p:P.progress(o.p??1));
            const a=[anchors[name][0],anchors[name][1]+(1-K.ease.out(q))*24*(o._scale??1)];
            P.wrap(ctx,null,{id,absolute:true,reuse:true,kind:'region',parent,anchor:a,box:{x:a[0],y:a[1],w:0,h:0}},()=>{});}
        }
        return P.fragment(ctx,parent+'/'+id,'region',parent,()=>{
          const q=K.clamp(P.progress(o.p??1)),e=K.ease.out(q);
          ctx.save();try{ctx.globalAlpha*=e*(o.alpha??1);ctx.translate(0,(1-e)*24*(o._scale??1));paint();}finally{ctx.restore();}
        });
      });
    };
  };
  H.pairShadows=function(ctx,name,phase,styles,view,opts={},placement={}) {
    const pp=F.pairPoses(name,phase,{builds:styles.map(s=>s.build||1),...opts}),views=F.pairViews(view,pp.gap,placement);
    for(let i=0;i<2;i++)F.drawPartShadow(ctx,i?pp.b:pp.a,{...styles[i],size:1},views[i]);
  };
  H.label=function(ctx,V,o) {
    if(o.labels!==false&&o.label)P.part(ctx,'label','label',()=>K.label(ctx,String(o.label),V.ox+(o.x??640)*V.s,V.oy+((o.y??600)+48)*V.s,o.p??1,{size:36*V.s,align:'center',alpha:o.alpha??1}));
  };
  H.register=function(name,api) {
    P.attach(api,name);
    const draw=api.draw;
    api.draw=function(ctx,V={ox:0,oy:0,s:1},o={}) {
      if(o.highlight){const root=name==='moverPair'?'pair':name==='moverCrowd'?'crowd':'person';
        const keys=typeof o.highlight==='string'?[o.highlight]:Array.isArray(o.highlight)?o.highlight:[root];
        const parts={...o.parts};for(const key of keys){const id=key===root||key.includes('/')?key:root+'/'+key;parts[id]={...parts[id],highlight:typeof o.highlight==='number'?o.highlight:1};}o={...o,parts};}
      const result=draw(ctx,V,o);
      if(name==='mover'&&P.active(o)&&!P.enabled(ctx)){
        const rows=P.capture(c=>draw(c,V,o)),anchor=id=>rows.find(r=>r.id==='person/'+id).anchor.slice();
        result.head=anchor('head');result.chest=anchor('torso');
        for(const side of ['L','R']){result.hands[side]=anchor('hand-'+side);result.feet[side]=anchor('foot-'+side);if(result.held[side])result.held[side]=anchor('held-'+side);}
      }
      return result;
    };
    EX[name]=EX.pieces[name]=api;
  };
  EX.moversHelpers=H;
})();
