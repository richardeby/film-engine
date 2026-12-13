/* EXPLAIN.opportunityCost.draw(ctx,V,{p,t,labels,highlight,choice:0,
   alternatives:[{name:'Project A',benefit:100},{name:'Project B',benefit:80},
   {name:'Project C',benefit:30}]}). 2–3 mutually exclusive uses of ONE resource,
   net benefits in comparable units. highlight: chosen | forgone.
   calculate(o) returns the highest-valued forgone alternative, never their sum.
   Change choice as a discrete timeline state; values are hypothetical. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  const DEFAULT = [{ name: 'Project A', benefit: 100 }, { name: 'Project B', benefit: 80 }, { name: 'Project C', benefit: 30 }];
  function calculate(o = {}) {
    const a = o.alternatives === undefined ? DEFAULT : o.alternatives, choice = K.num(o.choice, 0);
    if (!Array.isArray(a) || a.length < 2 || a.length > 3 || !a.every((v) => v && typeof v.name === 'string' && Number.isFinite(v.benefit) && v.benefit >= 0) ||
      !Number.isInteger(choice) || choice < 0 || choice >= a.length) return { valid: false, reason: 'Choose one of 2–3 uses with nonnegative net benefits.' };
    let forgone = choice === 0 ? 1 : 0;
    a.forEach((v, i) => { if (i !== choice && v.benefit > a[forgone].benefit) forgone = i; });
    return { valid: true, alternatives: a, choice, forgone, cost: a[forgone].benefit };
  }
  function draw(ctx, V, o = {}) {
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Opportunity cost', m.reason);
    if (!H.begin(ctx, V, o, 'Opportunity cost', 'One resource; choose one project. Benefits are hypothetical.')) return;
    const w = (1168 - 24 * (m.alternatives.length - 1)) / m.alternatives.length;
    const max = Math.max(1, ...m.alternatives.map((a) => a.benefit));
    m.alternatives.forEach((a, i) => window.EXPLAIN.parts.part(ctx,String(a.name),'group',()=> (H.item(ctx, o, i, m.alternatives.length, () => {
      const x = 56 + i * (w + 24), chosen = i === m.choice, forgone = i === m.forgone;
      H.box(ctx, x, 195, w, 292, chosen ? C.teal : C.blue, H.on(o, chosen ? 'chosen' : 'forgone') && (chosen || forgone), K.num(o.t, 0) + i);
      H.text(ctx, a.name, x + w / 2, 260, o, { align: 'center' });
      H.text(ctx, H.fmt(a.benefit) + ' units', x + w / 2, 327, o, { align: 'center', size: 42, color: chosen ? C.tealLt : C.blueLt });
      if (a.benefit > 0) { ctx.fillStyle = chosen ? C.teal : C.blue; ctx.beginPath(); F.rrect(ctx, x + 24, 355, (w - 48) * a.benefit / max, 24, 12); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); }
      H.text(ctx, chosen ? 'Chosen' : forgone ? 'Next best' : 'Also forgone', x + w / 2, 446, o, { align: 'center' });
    }))));
    H.callout(ctx, [56 + m.forgone * (w + 24) + w / 2, 487], 56, 570, 'Opportunity cost = ' + H.fmt(m.cost) + ' units', 'Value of the next-best alternative', o, C.coral);
    H.end(ctx, o, 'Simplified: comparable net benefits; mutually exclusive uses.');
  }
  K.register('opportunityCost', { draw, calculate, DEFAULT });
})();
