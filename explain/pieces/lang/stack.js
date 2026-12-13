/* EXPLAIN.langStack.draw(ctx,V,{p,t,labels,highlight,op,u,values,insert,index,
   query,lookupIndex,edges,attach}). EXPLAIN.langStack.make(options) returns
   the operation data. See _helpers.js and ASSETS-LANG.md for this kind. */
(function () {
  'use strict';
  const K=EXPLAIN.kit;
  const S = EXPLAIN.langStructures;
  K.register('langStack',{
    draw: (ctx, V, o = {}) => S.draw('stack', ctx, V, o),
    make: (o = {}) => S.make('stack', o),
  });
})();
