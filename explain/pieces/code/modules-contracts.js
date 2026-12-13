/* EXPLAIN.modulesContracts.draw(ctx,V,{p,t,labels,highlight:'client'|'contract'|
     'provider'|'cohesion',activity:0..1,client:'Checkout',provider:'Pricing',
     contract:['quote(items)','-> Money'],left:['Validate','Submit'],
     right:['Price','Discount']}). Two modules, one explicit public interface.
   Coupling = dependence across boundary; cohesion = related work within it.
   No direct private-to-private edges; neither metric is numerically measured. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  K.register('modulesContracts',{...{},draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Modules and contracts','Define the interface; hide implementation details')));
    const activity=K.number(o.activity,{fallback:1,min:0,max:1}),contract=Array.isArray(o.contract)?o.contract:['quote(items)','-> Money'];
    const groups=[{x:60,name:String(o.client??'Checkout'),items:Array.isArray(o.left)?o.left:['Validate','Submit'],id:'client',col:C.teal},
      {x:880,name:String(o.provider??'Pricing'),items:Array.isArray(o.right)?o.right:['Price','Discount'],id:'provider',col:C.blue}];
    groups.forEach((g,i)=>P.part(ctx, g.id, 'card', () => (H.pop(ctx,g.x+170,350,K.progress(o.p,{i,n:3,spread:.48}),()=>{
      P.leaf(ctx, "box", 'card', () => (H.box(ctx,g.x,205,340,310,g.col,P.hot(g.id, H.hot(o,g.id)))));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,g.name,g.x+170,261,o,{align:'center',max:312,p:1})));
      for(let k=0;k<2;k++) { const _partC1290 = P.begin(ctx, 'responsibility-'+(k+1), 'card', undefined); try {P.leaf(ctx, "box", 'card', () => (H.box(ctx,g.x+35,295+k*112,270,70,g.col,P.hot('cohesion', H.hot(o,'cohesion')))));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,g.items[k]||'',g.x+170,344+k*112,o,{align:'center',max:245,p:1})));} finally { P.end(_partC1290); } }
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[g.x+170,370],[g.x+170,399]],1,{color:g.col,active:P.hot('cohesion', H.hot(o,'cohesion')),t:o.t})));
    }))));
    P.fragment(ctx, "contract", 'card', null, () => (H.pop(ctx,640,350,K.progress(o.p,H.stagger),()=>{P.leaf(ctx, "box", 'card', () => (H.box(ctx,490,275,300,150,C.tealLt,P.hot('contract', H.hot(o,'contract')))));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,contract[0]||'',640,332,o,{align:'center',max:275,p:1})));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,contract[1]||'',640,391,o,{align:'center',max:275,p:1,color:C.blueLt})));})));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[410,345],[480,345]],K.progress(o.p,H.stagger),{active:activity>0,t:o.t})));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[800,345],[870,345]],K.progress(o.p,H.stagger),{active:activity>0,t:o.t})));
    P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,400,345,9,C.tealLt,K.progress(o.p,H.stagger))));P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,880,345,9,C.blueLt,K.progress(o.p,H.stagger))));
    P.fragment(ctx, "contract", 'card', null, () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:275,lx:520,ly:192,text:'Contract',sub:null,color:C.tealLt,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:445,y:345,lx:470,ly:555,text:'Coupling',sub:null,color:C.amber,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'cohesion', 'label', 'provider', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:1050,y:477,lx:1000,ly:555,text:'Cohesion',sub:null,side:'left',color:C.blueLt,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Coupling: cross-module dependence. Cohesion: related work.','Simplified: signatures omit behavioral rules and error cases.')));
  
    });
  }});
})();
