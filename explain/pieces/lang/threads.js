/* EXPLAIN.langThreads.draw(ctx,V,{p,t,labels,highlight,mode:'race'|'lock',step})
   .make(mode) returns one sequentially consistent interleaving of two
   read-modify-write increments, starting at 0. Not a C/C++ data-race model.
   step is number of completed events (fractional animates transfer); otherwise
   t/0.9. highlight:'A'|'B'. Both threads use the same lock in lock mode. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(mode) {
    const events = mode === 'lock' ? [
      ['A', 'lock'], ['B', 'wait'], ['A', 'read'], ['A', 'write'], ['A', 'unlock'], ['B', 'lock'], ['B', 'read'], ['B', 'write'], ['B', 'unlock'],
    ] : [['A', 'read'], ['B', 'read'], ['A', 'write'], ['B', 'write']];
    const r = { A: null, B: null }; let value = 0, owner = null;
    const trace = [{ value, owner, registers: { ...r }, action: 'Start: counter = 0' }];
    events.forEach(([thread, op]) => {
      if (op === 'lock') owner = thread;
      if (op === 'unlock') owner = null;
      if (op === 'read') r[thread] = value;
      if (op === 'write') value = r[thread] + 1;
      const shown = op === 'read' ? r[thread] : op === 'write' ? value : null;
      trace.push({ thread, op, shown, value, owner, registers: { ...r }, action: thread + ': ' + op + (shown === null ? '' : ' ' + shown) });
    });
    return trace;
  }
  function draw(ctx, V, options = {}) {
    const o = K.state({...options,p:1}), locked = o.mode === 'lock', trace = make(locked ? 'lock' : 'race'), count = trace.length - 1;
    const time=Number.isFinite(options.step)?1+F.clamp(options.step,0,count)*13/count:K.number(options.t);
    const span=13/count,completed=K.number((time-1)/span,{round:'floor',min:0,max:count});
    const committing=completed<count&&time>=1+(completed+1)*span-.35;
    const s={i:completed+(committing?1:0),current:trace[completed+(committing?1:0)]};
    const update=F.smooth(F.seg(time,1+(completed+1)*span-.35,1+(completed+1)*span));
    const counter=Math.round(F.lerp(trace[completed].value,trace[Math.min(completed+1,count)].value,update));
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, locked ? 'A shared lock protects the increment' : 'A race: two increments, one lost update', 'Schematic: each increment reads, then writes the value + 1.', o)));
    ['A', 'B'].forEach((id, i) => { const _partC1814 = P.begin(ctx, id, 'group', undefined); try {
      const y = 270 + i * 180;
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(id),x:50,y:y + 12,p:P.progress(o.p),shadow:true, color: i ? C.blueLt : C.tealLt }))));
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[110, y], [1210, y]], P.progress(o.p), i ? C.blueLt : C.tealLt)));
    } finally { P.end(_partC1814); } });
    trace.slice(1).forEach((event, i) => { const _partC2047 = P.begin(ctx, 'event-'+(i+1)+'-'+event.op, 'card', undefined, event.thread); try {
      const x = 170 + i * (1000 / Math.max(1, count - 1)), y = event.thread === 'A' ? 270 : 450;
      const active = i === s.i - 1 || P.hot(null, o.highlight === event.thread);
      ctx.save(); // The entire event schedule is readable before any transfer runs.
      P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, locked ? 118 : 180, 100, [event.op, ...(event.shown === null ? [] : [event.shown])], K.progress(o.p,{i,n:count,spread:.48}), event.thread === 'A' ? C.tealDk : C.blue, active)));
      ctx.restore();
    } finally { P.end(_partC2047); } });
    trace.slice(1).forEach((event,i)=>{
      const start=1+i*span,end=start+span,arrival=end-.35;
      const x=170+i*(1000/Math.max(1,count-1)),y=event.thread==='A'?270:450;
      const read=event.op==='read',write=event.op==='write';
      // Values travel through the gaps between the event cards and above the counter text.
      const dock=event.thread==='A'?336:384;
      const route=read?[[640,530],[360,530],[360,365],[x,365],[x,dock]]:
        [[x,dock],[x,365],[360,365],[360,530],[640,530]];
      if(read||write)EXPLAIN.motion.mover(ctx,time,{start:start+.25,end:arrival,path:route,label:String(event.shown)});
      else EXPLAIN.motion.mover(ctx,time,{start:start+.25,end:arrival,path:[[110,y-70],[x,y-70]]});
      EXPLAIN.motion.arrival(ctx,F.seg(time,arrival,end),read?{x:x-(locked?59:90),y:y-50,w:locked?118:180,h:100}:{x:490,y:540,w:300,h:80});
    });
    P.fragment(ctx, "counter", 'card', null, () => (H.card(ctx, 640, 580, 300, 80, ['counter = ' + counter], P.progress(o.p), C.tealDk, true)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s.current.action),x:50,y:610,p:P.progress(o.p),shadow:true,role:'annotation',labels:o.labels!==false}))));
    if (locked) P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "lock-status") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('Lock: ' + (s.current.owner || 'free')),x:920,y:610,p:P.progress(o.p),shadow:true, color: C.amber })) : undefined)));
    else P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:540,lx:820,ly:545,text:s.i === count ? 'Expected 2; got 1' : 'Shared counter',color:FLAT.C.amber,p:P.progress(o.p),t:16,labels:o.labels!==false,role:s.i === count?'annotation':'name'}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, locked ? 'Both threads must use this lock around the entire read-modify-write.' : 'One possible schedule. Language memory models may impose other rules.', o)));
    });
  }
  K.register('langThreads',{ draw, make });
})();
