/* EXPLAIN.instructionCycle.draw(ctx,V,{p,t,labels,alpha,highlight,phase,duration:6,a:5,b:3})
   phase:0..1 overrides time; otherwise repeats one isolated ADD example.
   Fetch [0,1/3), decode [1/3,2/3), execute/writeback [2/3,1].
   Highlight: fetch, decode, execute, memory, pc, ir, control, alu, registers.
   state(o) exposes stage, phase, fetched, written, a, b, result, pc. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function state(o = {}) {
    const phase = typeof o.phase === 'number' && Number.isFinite(o.phase) ? K.number(o.phase,{fallback:1,min:0,max:1})
      : F.mod(K.number(o.t) / Math.max(0.1, K.number(o.duration,{fallback:6})), 1);
    const a = Math.round(K.number(o.a,{fallback:5,min:0,max:99})), b = Math.round(K.number(o.b,{fallback:3,min:0,max:99}));
    return { phase, stage: Math.min(2, Math.floor(phase * 3)), fetched: phase >= 0.22, written: phase >= 0.92,
      a, b, result: a + b, pc: phase >= 0.28 ? '0x104' : '0x100' };
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), S = state(o), stage = ['fetch', 'decode', 'execute'][S.stage];
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Fetch, decode, execute', 'One instruction: ADD R1, R2 (R1 gets R1 + R2)')));
    ['Fetch', 'Decode', 'Execute'].forEach((name, i) => P.part(ctx, name.toLowerCase(), 'card', () => (P.leaf(ctx, String(name.toLowerCase()), 'card', () => (H.panel(ctx, o, name.toLowerCase(), 60 + i * 410, 145, 340, 55,
      K.progress(P.progress(o.p),{i,n:3,spread:.45}), i === S.stage ? C.blue : C.indigo, () => {
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, (i + 1) + '  ' + name, 230 + i * 410, 185, 1, { align: 'center', color: i === S.stage ? C.amberCore : C.textDim })));
      }))))));
    const boxes = [
      ['memory', 60, 255, 300, 135, 'Memory / cache', 'ADD R1, R2'],
      ['pc', 60, 455, 300, 80, 'PC: ' + S.pc, ''],
      ['ir', 475, 255, 330, 110, 'Instruction reg.', S.fetched ? 'ADD R1, R2' : '(waiting)'],
      ['control', 475, 435, 330, 100, 'Control unit', S.stage >= 1 ? 'Decode ADD' : '(waiting)'],
      ['alu', 920, 255, 300, 135, 'ALU', S.stage === 2 ? S.a + ' + ' + S.b + ' = ' + S.result : '(waiting)'],
      ['registers', 920, 455, 300, 80, 'R1: ' + (S.written ? S.result : S.a) + '   R2: ' + S.b, ''],
    ];
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[210, 455], [210, 390]], o, S.stage === 0, 0.1)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[360, 310], [475, 310]], o, S.stage === 0, 0.2)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 365], [640, 435]], o, S.stage === 1, 0.3)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[805, 480], [855, 480], [855, 320], [920, 320]], o, S.stage === 2, 0.4)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1000, 455], [1000, 390]], o, S.stage === 2 && !S.written, 0.5)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1140, 390], [1140, 455]], o, S.written, 0.6)));
    boxes.forEach(([id, x, y, w, h, top, bottom], i) => P.part(ctx, id, 'card', () => (P.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, K.progress(P.progress(o.p),{i,n:boxes.length,spread:.45}), i < 2 ? C.tealDk : C.indigo, () => {
      
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx, top, x + w / 2, y + (bottom ? 44 : 53), 1, { align: 'center' })));
      if (bottom) P.leaf(ctx, "caption", 'label', () => (H.text(ctx, bottom, x + w / 2, y + 90, 1, { align: 'center', color: C.amberCore })));
    }))))));
    const captions = ['PC selects an instruction address.', 'The control unit interprets the instruction.', S.written ? 'Writeback: the result is now in R1.' : 'Operands go to the ALU; it adds them.'];
    if (o.labels) P.leaf(ctx, "caption", 'label', () => (H.text(ctx, captions[S.stage], 640, 615, K.progress(P.progress(o.p),{i:2,n:3,spread:.45}), { align: 'center' })));
    P.link(ctx, 'caption', 'label', 'pc', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[210, 495][0],y:[210, 495][1],lx:60,ly:595,text:'PC',sub:undefined,color:C.coral,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Teaching sequence; pipelined CPUs overlap instruction stages.')));
    return Object.assign({ name: stage }, S);
    });
  }
  K.register('instructionCycle',{ draw, state });
})();
