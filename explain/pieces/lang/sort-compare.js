/* EXPLAIN.langSortCompare.draw(ctx,V,{p,t,labels,highlight,values,step}).
   Same input and trace index for bubble/merge/quicksort; not a timing benchmark.
   The trace implementation is in _helpers.js. */
(function () {
  'use strict';
  const K=EXPLAIN.kit;
  K.register('langSortCompare',{ draw: EXPLAIN.langSorting.drawComparison });
})();
