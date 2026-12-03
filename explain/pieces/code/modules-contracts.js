/* EXPLAIN.modulesContracts.draw(ctx,V,{p,t,labels,highlight:'client'|'contract'|
     'provider'|'cohesion',activity:0..1,client:'Checkout',provider:'Pricing',
     contract:['quote(items)','-> Money'],left:['Validate','Submit'],
     right:['Price','Discount']}). Two modules, one explicit public interface.
   Coupling = dependence across boundary; cohesion = related work within it.
   No direct private-to-private edges; neither metric is numerically measured. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  H.register('modulesContracts',(ctx,o)=>{
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Modules and contracts','Define the interface; hide implementation details')));
    const activity=H.unit(o.activity,1),contract=Array.isArray(o.contract)?o.contract:['quote(items)','-> Money'];
    const groups=[{x:60,name:H.str(o.client,'Checkout'),items:Array.isArray(o.left)?o.left:['Validate','Submit'],id:'client',col:C.teal},
      {x:880,name:H.str(o.provider,'Pricing'),items:Array.isArray(o.right)?o.right:['Price','Discount'],id:'provider',col:C.blue}];
    groups.forEach((g,i)=>window.EXPLAIN.parts.part(ctx, g.id, 'card', () => (H.pop(ctx,g.x+170,350,window.EXPLAIN.parts.progress(H.part(o,i,3)),()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,g.x,205,340,310,g.col,window.EXPLAIN.parts.hot(g.id, H.hot(o,g.id)))));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,g.name,g.x+170,261,o,{align:'center',max:312,p:1})));
      for(let k=0;k<2;k++) { const _partC1290 = window.EXPLAIN.parts.begin(ctx, 'responsibility-'+(k+1), 'card', undefined); try {window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,g.x+35,295+k*112,270,70,g.col,window.EXPLAIN.parts.hot('cohesion', H.hot(o,'cohesion')))));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,g.items[k]||'',g.x+170,344+k*112,o,{align:'center',max:245,p:1})));} finally { window.EXPLAIN.parts.end(_partC1290); } }
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[g.x+170,370],[g.x+170,399]],1,{color:g.col,active:window.EXPLAIN.parts.hot('cohesion', H.hot(o,'cohesion')),t:o.t})));
    }))));
    window.EXPLAIN.parts.fragment(ctx, "contract", 'card', null, () => (H.pop(ctx,640,350,window.EXPLAIN.parts.progress(H.part(o,2,3)),()=>{window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,490,275,300,150,C.tealLt,window.EXPLAIN.parts.hot('contract', H.hot(o,'contract')))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,contract[0]||'',640,332,o,{align:'center',max:275,p:1})));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,contract[1]||'',640,391,o,{align:'center',max:275,p:1,color:C.blueLt})));})));
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[410,345],[480,345]],window.EXPLAIN.parts.progress(H.part(o,2,3)),{active:activity>0,t:o.t})));
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[800,345],[870,345]],window.EXPLAIN.parts.progress(H.part(o,2,3)),{active:activity>0,t:o.t})));
    window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,400,345,9,C.tealLt,window.EXPLAIN.parts.progress(H.part(o,2,3)))));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,880,345,9,C.blueLt,window.EXPLAIN.parts.progress(H.part(o,2,3)))));
    window.EXPLAIN.parts.fragment(ctx, "contract", 'card', null, () => (H.nameCall(ctx,o,640,275,520,192,'Contract',null,C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,445,345,470,555,'Coupling',null,C.amber)));
    window.EXPLAIN.parts.link(ctx, 'cohesion', 'label', 'provider', () => (H.call(ctx,o,1050,477,1000,555,'Cohesion',null,C.blueLt,'left')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Coupling: cross-module dependence. Cohesion: related work.','Simplified: signatures omit behavioral rules and error cases.')));
  });
})();
