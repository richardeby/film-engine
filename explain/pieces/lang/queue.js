/* EXPLAIN.langQueue.draw(ctx,V,{p,t,labels,highlight,op,u,values,insert,index,
   query,lookupIndex,edges,attach}). EXPLAIN.langQueue.make(options) returns
   the operation data. See _helpers.js and ASSETS-LANG.md for this kind. */
(function () {
  'use strict';
  const K=EXPLAIN.kit;
  const S = EXPLAIN.langStructures;
  K.register('langQueue',{
    draw: (ctx, V, o = {}) => S.draw('queue', ctx, V, o),
    make: (o = {}) => S.make('queue', o),
  });
})();
