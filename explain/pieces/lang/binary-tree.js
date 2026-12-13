/* EXPLAIN.langBinaryTree.draw(ctx,V,{p,t,labels,highlight,op,u,values,insert,index,
   query,lookupIndex,edges,attach}). EXPLAIN.langBinaryTree.make(options) returns
   the operation data. See _helpers.js and ASSETS-LANG.md for this kind. */
(function () {
  'use strict';
  const K=EXPLAIN.kit;
  const S = EXPLAIN.langStructures;
  K.register('langBinaryTree',{
    draw: (ctx, V, o = {}) => S.draw('tree', ctx, V, o),
    make: (o = {}) => S.make('tree', o),
  });
})();
