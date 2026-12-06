/* EXPLAIN.reactions: plain-data moments(o,{from,to}), auto(o,{map,from,to}), defaultMap.
   Range is [from,to), seconds on the mover clock (bpm/cues supported); explicit beat freezes it.
   anchor(ref,V,drawn) resolves mover draw RETURNS, place marks, piece parts or design points.
   draw(ctx,V,{t,cues,drawn}) draws active cues and returns their screen anchors. Never re-solves a mover.
   Land detection: native plan contacts where available; otherwise a 1/128-beat sole-height scan,
   refined to 1e-10 figure units. Maximum query 120 seconds / 16384 beats. Compile once per query.
   See docs/reactions/ASSETS-REACTIONS.md for timing precision and pair editing limits. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FIGURE,H=EX.moversHelpers,I={ox:0,oy:0,s:1};
  const fail=s=>{throw new Error('reactions: '+s);};
  const effect=(name,point='head')=>({effect:name,point});
  const defaultMap={
    startle:{accent:[effect('pop'),effect('shock','chest')],land:[effect('dust')]},
    surprise:{accent:[effect('pop')]},freeze:{accent:[effect('shock','chest')]},
    flinch:{accent:[effect('shock','chest')]},scared:{accent:[effect('shock','chest')]},
    celebrate:{accent:[effect('sparkle')]},cheer:{accent:[effect('sparkle')]},victory:{accent:[effect('sparkle')]},
    angry:{accent:[effect('steam')]},thinking:{accent:[effect('question')]},shrug:{accent:[effect('question')]},
    idea:{accent:[effect('idea')]},sigh:{accent:[effect('gloom')]},sad:{accent:[effect('gloom')]},slump:{accent:[effect('gloom')]},
    deadlift:{accent:[effect('sweat')]},curls:{accent:[effect('sweat')]},
    run:{accent:[effect('speedLines','chest'),effect('sweat')]},
    sprint:{accent:[effect('speedLines','chest'),effect('sweat')]},
    spin:{accent:[effect('speedLines','chest')]},jump:{land:[effect('dust')]},stomp:{land:[effect('dust')]},
    yawnstretch:{accent:[effect('zzz')]},
    highfive:{impact:[effect('burst')]},fistbump:{impact:[effect('burst')]},chestbump:{impact:[effect('burst')]}
  };
  // Compile exactly the public mover's place conversion. No global hooks, patches or frame caches.
  function timeline(o){
    if(!o.track)return null;
    if(!Array.isArray(o.track)){
      if(!o.place&&o.track.segs&&o.track.pose)return o.track;
      return fail('track must be clips (or a native compiled track without place)');
    }
    if(!o.place)return F.track(o.track,{seed:o.seed??1,spb:60/(o.bpm??120)});
    const d=o.place,api=typeof d.piece==='string'?EX[d.piece]:d.piece,V=d.V||I;
    const floor=api.floor(V,d.o||{}),marks=api.marks(V,d.o||{}),vw=F.view(H.view(I,o));
    const resolve=q=>q?.mark?[marks[q.mark]?.x,marks[q.mark]?.y]:H.target(q,V);
    const stage=q=>{const a=floor.toFloor(resolve(q));return [(a[0]*vw.cy-a[1]*vw.sy)/1.75,(-a[0]*vw.sy-a[1]*vw.cy)/1.75];};
    const clips=o.track.map(c=>({...c,...(Array.isArray(c.to)||c.to?.mark?{to:stage(c.to)}:{}),
      ...(c.walkTo?{walkTo:stage(c.walkTo)}:{}),...(Array.isArray(c.turnTo)?{turnTo:stage(c.turnTo)}:{})}));
    return F.track(clips,{seed:o.seed??1,spb:60/(o.bpm??120),size:H.style(o).size||1,start:{at:stage(o.at||[o.x??640,o.y??600])}});
  }
  const bisect=(fn,value,lo,hi)=>{for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(fn(mid)<value)lo=mid;else hi=mid;}return (lo+hi)/2;};
  function moments(o={},range={}){
    const from=range.from??0,to=range.to;
    if(!Number.isFinite(from)||!Number.isFinite(to)||to<from||to-from>120)fail('finite range of at most 120 seconds required');
    if(to===from||o.beat!==undefined)return [];
    const beat=t=>EX.mover.beat({...o,t}),b0=beat(from),b1=beat(to);
    if(b1-b0>16384)fail('range exceeds 16384 beats');
    const time=b=>{
      if(!o.cues?.length)return b/((o.bpm??120)/60);
      let lo=from,hi=to,span=Math.max(1,to-from);
      while(beat(lo)>b){lo-=span;span*=2;}span=Math.max(1,to-from);
      while(beat(hi)<b){hi+=span;span*=2;}
      return bisect(beat,b,lo,hi);
    },T=timeline(o),who=o.who??'person',out=[];
    const add=(b,kind,name,point,role,extra={})=>{
      if(b<b0-1e-9||b>=b1-1e-9)return;
      const t=Math.abs(b-b0)<1e-9?from:time(b);
      out.push({t,kind,who:role?who+'/'+role:who,move:name,point,...extra});
    };
    let segments=T?T.segs.map((s,i)=>({s,lo:Math.max(b0,s.t0),hi:Math.min(b1,T.segs[i+1]?.t0??b1)})):
      [{s:{move:o.move||'idle',t0:-Infinity,t1:Infinity,phase:b=>b/F.moves[o.move||'idle'].beats},lo:b0,hi:b1}];
    if(T)segments=segments.flatMap(entry=>{
      const s=entry.s,upper=s.carry||s.clip?.upper;
      if(!upper)return [entry];
      return [entry,{...entry,s:{move:upper.move,t0:s.t0,role:s.role,layer:s.carry?'carry':'upper',
        phase:b=>(b-T.db)/(s.carry?F.moves[upper.move].beats:(upper.beats||F.moves[upper.move].beats))+(s.carry?0:(upper.offset||0))}}];
    });
    for(const {s,lo,hi} of segments){
      if(hi<=lo)continue;
      const name=s.move||(s.kind==='walk'?'walk':null),M=F.moves[name];
      if(!M)continue;
      // Authored clips expose phase(); planned travel preserves F.pose's own phase metadata.
      let phase=s.phase;
      if(s.kind==='walk')phase=b=>(b-s.plan.Tk(1))/(2*s.plan.c)+(s.plan.footK(1)==='R'?0:.5);
      if(s.kind==='travel')phase=b=>{
        const W=s.plan;
        // The travel planner's source clock (perform.js travelSeg); checked against
        // its source metadata and foot plan, including tagrun's four falls per cycle.
        const q=Math.max(0,Math.min(W.m+1,(b-s.t0)/W.c));
        const eased=q<1?2*q*q-q*q*q:q>W.m?W.m+(q-W.m)+(q-W.m)**2-(q-W.m)**3:q;
        const count=name==='tagrun'?4:2;
        return (eased-1)/count+(W.lead===(s.clip.mirror?'L':'R')?0:1/count);
      };
      if(!phase)continue;
      const a=phase(lo),z=phase(hi-1e-10);
      if(Number.isFinite(a)&&Number.isFinite(z)&&z>=a){
        const events=(M.accent||[]).map(p=>({p,kind:'accent',point:'chest'}));
        if(M.pair&&!s.layer)for(const [contact,m] of (M.meet||[]).entries())events.push({p:m.from,kind:'impact',point:m.a,peerPoint:m.b,contact});
        for(const e of events)for(let cycle=Math.floor(a)-1;cycle<=Math.ceil(z);cycle++){
          const target=cycle+e.p;if(target<a-1e-9||target>z+1e-9)continue;
          const b=Math.abs(target-a)<1e-9?lo:bisect(phase,target,lo,hi);
          // A held phase is not a new accent on every query window.
          if(Math.abs(target-a)<1e-12&&lo>s.t0+1e-8&&Math.abs(phase(lo-1e-4)-target)<1e-12)continue;
          if(e.kind==='impact')add(b,e.kind,name,e.point,null,{peerPoint:e.peerPoint,contact:e.contact,phase:e.p,cycle,role:s.role||'a'});
          else for(const role of !T&&M.pair?['a','b']:[s.role])add(b,e.kind,name,e.point,role,{phase:e.p,cycle,...(s.layer?{layer:s.layer}:{})});
        }
      }
      // Plan contacts are exact, including the closing step and stepping turns (below).
    }
    const planned=[];
    if(T)for(const s of T.segs)if(s.plan?.feet)for(const side of ['L','R'])for(const ct of s.plan.feet[side]||[]){
      if(Number.isFinite(ct.land)&&ct.land>=s.t0){planned.push({b:ct.land,side});
        add(ct.land,'land',s.move||(s.kind==='walk'?'walk':s.kind),'foot-'+side,s.role,{source:'plan'});}
    }
    const style=H.style({...o,cast:Array.isArray(o.cast)?o.cast[0]:o.cast});
    const directName=o.move||'idle',pair=!T&&F.moves[directName]?.pair;
    const roles=pair?['a','b']:[null],step=1/128,tolerance=1e-10;
    const sample=(b,role)=>{
      const pose=T?T.pose(b):F.pose(directName,b/F.moves[directName].beats,{seed:(o.seed??1)+(role==='b'?1:0),role:role||'a',gap:o.gap,t:time(Math.max(b0,Math.min(b1,b)))});
      const rig=F.solve(pose,style),s=T?.segs[T.segAt(b)];
      return {rig,name:s?(s.move||(s.kind==='walk'?'walk':s.kind)):directName,role:s?.role};
    };
    const height=(v,side)=>Math.min(...['heel','ball','toe'].map(k=>v.rig['leg'+side][k][1]));
    // Beat-aligned sampling makes overlapping range queries agree. Refine downward crossings only.
    for(const role of roles){
      let prevB=(Math.floor(b0/step)-1)*step,prev=sample(prevB,role);
      for(let n=Math.floor(b0/step);n<=Math.ceil(b1/step);n++){
        const b=n*step,now=sample(b,role);
        for(const side of ['L','R'])if(height(prev,side)>tolerance&&height(now,side)<=tolerance){
          let lo=prevB,hi=b;for(let k=0;k<35;k++){const m=(lo+hi)/2;if(height(sample(m,role),side)>tolerance)lo=m;else hi=m;}
          const land=(lo+hi)/2;
          if(!planned.some(p=>p.side===side&&Math.abs(p.b-land)<.002))add(land,'land',now.name,'foot-'+side,role||now.role,{source:'sole',tolerance});
        }
        prev=now;prevB=b;
      }
    }
    return out.sort((a,b)=>a.t-b.t||a.kind.localeCompare(b.kind)||a.who.localeCompare(b.who)||a.point.localeCompare(b.point));
  }
  function auto(o={},range={}){
    const map=range.map??defaultMap;
    return moments(o,range).flatMap(m=>{
      const rules=Object.hasOwn(map,m.move)?map[m.move]?.[m.kind]:null;
      return (rules||[]).map((r,i)=>{
        const key='react'+r.effect[0].toUpperCase()+r.effect.slice(1),piece=EX[key];
        if(!piece?.duration)fail('unknown effect '+r.effect);
        const anchor=m.kind==='impact'?{kind:'contact',who:m.who,point:m.point,peerPoint:m.peerPoint}:
          {kind:'mover',who:m.who,point:m.kind==='land'?m.point:(r.point||m.point)};
        return {t:m.t,effect:r.effect,duration:r.duration??piece.duration,anchor,seed:(o.seed??1)+i,
          ...(r.o?{o:{...r.o}}:{}),moment:{...m}};
      });
    });
  }
  function anchor(ref,V=I,drawn={}){
    if(ref.kind==='point')return window.FLAT.pt(ref.point,V);
    if(ref.kind==='mark'){
      const d=ref.place,api=EX[d.piece],m=api.marks(d.V||V,d.o||{})[ref.mark];
      if(!m)fail('unknown place mark '+ref.mark);return [m.x,m.y];
    }
    if(ref.kind==='part'){
      const d=ref.piece,row=EX.parts.list(d.name,d.V||V,d.o||{}).find(p=>p.id===ref.id);
      if(!row)fail('unknown piece part '+ref.id);return row.anchor.slice();
    }
    const a=drawn[ref.who];if(!a)fail('missing draw result '+ref.who);
    if(ref.kind==='contact'){
      if(!a.a||!a.b)fail('contact anchor needs moverPair draw result');
      const pa=a.a.project(F.pairJoint(a.a.rig,ref.point)),pb=a.b.project(F.pairJoint(a.b.rig,ref.peerPoint));
      return [(pa[0]+pb[0])/2,(pa[1]+pb[1])/2];
    }
    let p=a[ref.point];const m=/^(hand|foot)-([LR])$/.exec(ref.point);
    if(m)p=a[m[1]==='hand'?'hands':'feet'][m[2]];
    if(!p)fail('unknown mover body point '+ref.point);return p.slice(0,2);
  }
  function draw(ctx,V=I,{t=0,cues=[],drawn={}}={}){
    const result=[];
    for(const cue of cues){const age=t-cue.t;if(age<0||age>=cue.duration)continue;
      const p=anchor(cue.anchor,V,drawn),name='react'+cue.effect[0].toUpperCase()+cue.effect.slice(1);
      EX[name].draw(ctx,{ox:p[0],oy:p[1],s:V.s},{...cue.o,t:age,duration:cue.duration,seed:cue.seed,labels:false});
      result.push({cue,anchor:p});
    }
    return result;
  }
  if(EX.reactions)fail('name collision');
  EX.reactions={moments,auto,anchor,draw,defaultMap};
})();
