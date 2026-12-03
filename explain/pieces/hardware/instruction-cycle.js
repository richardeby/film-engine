/* EXPLAIN.instructionCycle.draw(ctx,V,{p,t,labels,alpha,highlight,phase,duration:6,a:5,b:3})
   phase:0..1 overrides time; otherwise repeats one isolated ADD example.
   Fetch [0,1/3), decode [1/3,2/3), execute/writeback [2/3,1].
   Highlight: fetch, decode, execute, memory, pc, ir, control, alu, registers.
   state(o) exposes stage, phase, fetched, written, a, b, result, pc. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function state(o = {}) {
    const phase = typeof o.phase === 'number' && Number.isFinite(o.phase) ? H.unit(o.phase)
      : F.mod(H.num(o.t) / Math.max(0.1, H.num(o.duration, 6)), 1);
    const a = H.int(o.a, 0, 99, 5), b = H.int(o.b, 0, 99, 3);
    return { phase, stage: Math.min(2, Math.floor(phase * 3)), fetched: phase >= 0.22, written: phase >= 0.92,
      a, b, result: a + b, pc: phase >= 0.28 ? '0x104' : '0x100' };
  }
  function draw(ctx, V, options = {}) {
    const o = H.options(options), S = state(o), stage = ['fetch', 'decode', 'execute'][S.stage];
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Fetch, decode, execute', 'One instruction: ADD R1, R2 (R1 gets R1 + R2)')));
    ['Fetch', 'Decode', 'Execute'].forEach((name, i) => window.EXPLAIN.parts.part(ctx, name.toLowerCase(), 'card', () => (window.EXPLAIN.parts.leaf(ctx, String(name.toLowerCase()), 'card', () => (H.panel(ctx, o, name.toLowerCase(), 60 + i * 410, 145, 340, 55,
      window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 3)), i === S.stage ? C.blue : C.indigo, () => {
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, (i + 1) + '  ' + name, 230 + i * 410, 185, 1, { align: 'center', color: i === S.stage ? C.amberCore : C.textDim })));
      }))))));
    const boxes = [
      ['memory', 60, 255, 300, 135, 'Memory / cache', 'ADD R1, R2'],
      ['pc', 60, 455, 300, 80, 'PC: ' + S.pc, ''],
      ['ir', 475, 255, 330, 110, 'Instruction reg.', S.fetched ? 'ADD R1, R2' : '(waiting)'],
      ['control', 475, 435, 330, 100, 'Control unit', S.stage >= 1 ? 'Decode ADD' : '(waiting)'],
      ['alu', 920, 255, 300, 135, 'ALU', S.stage === 2 ? S.a + ' + ' + S.b + ' = ' + S.result : '(waiting)'],
      ['registers', 920, 455, 300, 80, 'R1: ' + (S.written ? S.result : S.a) + '   R2: ' + S.b, ''],
    ];
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[210, 455], [210, 390]], o, S.stage === 0, 0.1)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[360, 310], [475, 310]], o, S.stage === 0, 0.2)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 365], [640, 435]], o, S.stage === 1, 0.3)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[805, 480], [855, 480], [855, 320], [920, 320]], o, S.stage === 2, 0.4)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1000, 455], [1000, 390]], o, S.stage === 2 && !S.written, 0.5)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[1140, 390], [1140, 455]], o, S.written, 0.6)));
    boxes.forEach(([id, x, y, w, h, top, bottom], i) => window.EXPLAIN.parts.part(ctx, id, 'card', () => (window.EXPLAIN.parts.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, boxes.length)), i < 2 ? C.tealDk : C.indigo, () => {
      
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, top, x + w / 2, y + (bottom ? 44 : 53), 1, { align: 'center' })));
      if (bottom) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, bottom, x + w / 2, y + 90, 1, { align: 'center', color: C.amberCore })));
    }))))));
    const captions = ['PC selects an instruction address.', 'The control unit interprets the instruction.', S.written ? 'Writeback: the result is now in R1.' : 'Operands go to the ALU; it adds them.'];
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, captions[S.stage], 640, 615, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 3)), { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'pc', () => (H.call(ctx, o, [210, 495], 60, 595, 'PC', undefined, 'right', C.coral)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Teaching sequence; pipelined CPUs overlap instruction stages.')));
    ctx.restore(); return Object.assign({ name: stage }, S);
  }
  H.register('instructionCycle', { draw, state });
})();
