/* [econ2] EXPLAIN.supplyChain.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     names:['Raw inputs','Mill','Factory','Warehouse','Shelf'],
     capacities:[12,10,4,8,9], release:9, hours:2})
   model(o): five serial stages, identical units/hour, zero transit delay,
   empty initial queues and constant input. Stage output=min(input,capacity);
   queue=(input-output)*hours. No yield loss, batching or feedback control.
   highlight:'bottleneck' or a stage index. t animates symbolic goods; hours
   controls the quantitative queue snapshot independently of animation time.
   Small boxes are symbols, not counted units. Editable for other processes. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.econ2, K=EX.kit;
  function model(o = {}) {
    const names = o.names === undefined ? ['Raw inputs', 'Mill', 'Factory', 'Warehouse', 'Shelf'] : o.names;
    const capacities = o.capacities === undefined ? [12, 10, 4, 8, 9] : o.capacities;
    const release = o.release === undefined ? 9 : o.release, hours = o.hours === undefined ? 2 : o.hours;
    if (!Array.isArray(names) || names.length !== 5 || !names.every(H.short) || !Array.isArray(capacities) || capacities.length !== 5 || !capacities.every((v) => H.valid(v, 0, 1000000))) return H.bad('Use five names and five nonnegative capacities.');
    if (!H.valid(release, 0, 1000000) || !H.valid(hours, 0, 10000)) return H.bad('Use nonnegative input rate and elapsed hours.');
    let incoming = release;
    const stages = capacities.map((capacity, i) => {
      const input = incoming, output = Math.min(input, capacity); incoming = output;
      return { name: names[i], capacity, input, output, queueRate: input - output, queue: (input - output) * hours };
    });
    const capacity = Math.min(...capacities), bottlenecks = capacities.map((c, i) => c === capacity ? i : -1).filter((i) => i >= 0);
    return { ok: true, names: names.slice(), capacities: capacities.slice(), release, hours, stages, capacity, bottlenecks, throughput: incoming };
  }
  function draw(ctx, V, o = {}) {
    const S = K.state(o,{labels:'boolean'}), M = model(o);
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      H.heading(ctx, 'A supply chain is only as fast as its constraint', 'Serial flow model; capacities in units / hour; input ' + K.format(M.release,{...H.locale,digits:1}) + ' / hour.', S);
      M.stages.forEach((s, i) => K.scope(ctx,{id:String(s.name),kind:'group'},()=> (H.part(ctx, S, i, 5, () => {
        const x = 150 + i * 245, bottleneck = M.bottlenecks.includes(i);
        const lit = window.EXPLAIN.parts.hot(null,S.highlight === i) || (window.EXPLAIN.parts.hot(null,S.highlight === 'bottleneck') && bottleneck);
        H.panel(ctx, x - 105, 265, 210, 230, bottleneck ? C.coral : C.teal, lit ? S.emphasis : 0);
        H.icon(ctx, ['raw', 'factory', 'factory', 'warehouse', 'shelf'][i], x, 340, bottleneck ? C.coral : C.teal, S.t);
        H.text(ctx,s.name,x,432,S,H.center);
        H.text(ctx, K.format(s.capacity,{...H.locale,digits:1}) + ' / h', x, 480, S, { align: 'center', color: bottleneck ? C.coral : C.tealLt });
        if (i < 4) {
          H.flow(ctx, [x + 76, 244], [x + 169, 244], S, C.amber, i / 4);
          const u = F.mod(S.t * .2 + i / 4, 1);
          if (S.p >= 1) H.rect(ctx, x + 78 + u * 70, 230, 13, 13, C.amber, 3);
        }
      }))));
      const first = M.bottlenecks[0], at = 150 + first * 245;
      H.call(ctx, S, { x: at, y: 265, lx: F.clamp(at - 90, 60, 980), ly: 185, text: M.bottlenecks.length > 1 ? 'Tied constraint' : 'Bottleneck', color: C.coral });
      const queue = M.stages.find((s) => s.queueRate > 0);
      H.annotation(ctx, 'Output: ' + K.format(M.throughput,{...H.locale,digits:1}) + ' units / hour', 60, 557, S, { size: 42, color: C.amber });
      H.annotation(ctx, 'Chain capacity: ' + K.format(M.capacity,{...H.locale,digits:1}) + ' / hour', 680, 557, S, { size: 38 });
      H.note(ctx, queue ? 'Queue before ' + queue.name + ': +' + K.format(queue.queueRate,{...H.locale,digits:1}) + ' / h; ' + K.format(queue.queue,{...H.locale,digits:1}) + ' after ' + K.format(M.hours,{...H.locale,digits:1}) + ' h.' : 'No queue grows: input does not exceed any stage capacity.', 620, S);
      H.note(ctx, 'Empty initial queues; no transit delay or losses; symbolic boxes.', 676, S);
    });
  }
  K.register('supplyChain',{ draw, model });
})();
