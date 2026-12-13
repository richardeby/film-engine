/* EXPLAIN.instructionCycle.draw(ctx,V,{p,t,labels,alpha,highlight,phase,duration:6,a:5,b:3})
   phase:0..1 overrides time; otherwise repeats one isolated ADD example.
   Fetch [0,1/3), decode [1/3,2/3), execute/writeback [2/3,1].
   Highlight: fetch, decode, execute, memory, pc, ir, control, alu, registers.
   state(o) exposes stage, phase, fetched, written, a, b, result, pc. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts,M=EXPLAIN.motion, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function state(o = {}) {
    const phase = typeof o.phase === 'number' && Number.isFinite(o.phase) ? K.number(o.phase,{fallback:1,min:0,max:1})
      : K.unit(K.number(o.t) / Math.max(0.1, K.number(o.duration,{fallback:16})), 0);
    const a = Math.round(K.number(o.a,{fallback:5,min:0,max:99})), b = Math.round(K.number(o.b,{fallback:3,min:0,max:99}));
    const time=phase*16;
    return { phase, time, stage: time<5 ? 0 : time<8 ? 1 : 2, fetched: time>=4, written: time>=14.4,
      a, b, result:a+b, pc:time>=4.7?'0x104':'0x100',
      register:time>=14?a+b:a};
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), S = state(o), stage = ['fetch', 'decode', 'execute'][S.stage], time=S.time;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Fetch, decode, execute', 'One instruction: ADD R1, R2 (R1 gets R1 + R2)')));
    ['Fetch', 'Decode', 'Execute'].forEach((name, i) => P.part(ctx, name.toLowerCase(), 'card', () => (P.leaf(ctx, String(name.toLowerCase()), 'card', () => (H.panel(ctx, o, name.toLowerCase(), 60 + i * 410, 145, 340, 55,
      K.progress(P.progress(o.p),{i,n:3,spread:.45}), i === S.stage ? C.blue : C.indigo, () => {
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, (i + 1) + '  ' + name, 230 + i * 410, 185, 1, { align: 'center', color: i === S.stage ? C.amberCore : C.textDim })));
      }))))));
    const boxes = [
      ['memory', 60, 255, 300, 135, 'Memory / cache', 'ADD R1, R2'],
      ['pc', 60, 455, 300, 80, 'PC: ' + S.pc, ''],
      ['ir', 475, 255, 330, 110, 'Instruction reg.', 'ADD R1, R2',4],
      ['control', 475, 435, 330, 100, 'Control unit', 'Decode ADD',6.4],
      ['alu', 920, 255, 300, 135, 'ALU', S.a + ' + ' + S.b + ' = ' + S.result,11],
      ['registers', 920, 455, 300, 80, 'R1: ' + S.register + '   R2: ' + S.b, ''],
    ];
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[210, 455], [210, 390]], o, false, 0.1)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[360, 310], [475, 310]], o, false, 0.2)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 365], [640, 435]], o, false, 0.3)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[805, 480], [855, 480], [855, 320], [920, 320]], o, false, 0.4)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1000, 455], [1000, 390]], o, false, 0.5)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1140, 390], [1140, 455]], o, false, 0.6)));
    boxes.forEach(([id, x, y, w, h, top, bottom,at], i) => P.part(ctx, id, 'card', () => (P.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, K.progress(P.progress(o.p),{i,n:boxes.length,spread:.45}), i < 2 ? C.tealDk : C.indigo, () => {
      
      P.leaf(ctx, "caption", 'label', () => {
        // not yet in EXPLAIN.kit: replace a discrete stored word without displaying false intermediate values.
        const at=id==='registers'?13.6:id==='pc'?4.3:null;
        const change=at===null?1:F.seg(time,at,at+.8);
        const reveal=change===0||change===1?1:change<.5?1-F.smooth(change*2):F.smooth((change-.5)*2);
        ctx.save();if(reveal<1){ctx.beginPath();ctx.rect(x,y+12,w,48*reveal);ctx.clip();}
        H.text(ctx,top,x+w/2,y+(bottom?44:53),1,{align:'center'});ctx.restore();
      });
      if (bottom) P.leaf(ctx, "caption", 'label', () => {
        // not yet in EXPLAIN.kit: reveal a computed full-size glyph through its result slot.
        const growth=at===undefined?1:F.smooth(F.seg(time,at,at+.6));
        ctx.save();if(growth<1){ctx.beginPath();ctx.rect(x,y+54,w,45*growth);ctx.clip();}
        H.text(ctx,bottom,x+w/2,y+90,1,{align:'center',color:C.amberCore});ctx.restore();
      });
    }))))));
    const captions = ['PC selects an instruction address.', 'The control unit interprets the instruction.', S.written ? 'Writeback: the result is now in R1.' : 'Operands go to the ALU; it adds them.'];
    if (o.labels) P.leaf(ctx, "caption", 'label', () => (H.text(ctx, captions[S.stage], 640, 615, K.progress(P.progress(o.p),{i:2,n:3,spread:.45}), { align: 'center' })));
    P.link(ctx, 'caption', 'label', 'pc', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[210, 495][0],y:[210, 495][1],lx:60,ly:595,text:'PC',sub:undefined,color:C.coral,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Teaching sequence; pipelined CPUs overlap instruction stages.')));
    // One dependency at a time, along the original six connections.
    const legs=[
      [1,2,[[210,455],[210,390]],'memory',[60,255,300,135]],
      [2.6,4,[[374,310],[461,310]],'ir',[475,255,330,110]],
      [5,6.4,[[640,379],[640,421]],'control',[475,435,330,100]],
      [7.2,9,[[805,480],[855,480],[855,320],[920,320]],'alu',[920,255,300,135]],
      [9.6,11,[[1000,455],[1000,390]],'alu',[920,255,300,135]],
      [12,13.6,[[1140,390],[1140,455]],'registers',[920,455,300,80]]
    ];
    for(const [start,end,path,id,target] of legs){
      M.mover(ctx,time,{start,end,path,...(id==='registers'?{label:String(S.result)}:{})});
      M.arrival(ctx,F.seg(time,end,end+.35),target);
    }
    return Object.assign({ name: stage }, S);
    });
  }
  K.register('instructionCycle',{ draw, state });
})();
