/* EXPLAIN.langBubbleSort.draw(ctx,V,{p,t,labels,highlight,values,step}).
   .make(values) returns immutable sorting snapshots. See _helpers.js.
   t advances 1 trace step / 0.9 seconds; step overrides t. */
(function () {
  'use strict';
  const K=EXPLAIN.kit;
  const S = EXPLAIN.langSorting;
  K.register('langBubbleSort',{
    draw: (ctx,V,o = {}) => S.draw('bubble',ctx,V,o),
    make: (values) => S.make('bubble',values),
  });
})();
