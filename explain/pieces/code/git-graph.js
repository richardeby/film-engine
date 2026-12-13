/* EXPLAIN.gitGraph.draw(ctx,V,{p,t,labels,highlight,state:'conflict'|'merged',
     commits:[{id,x,y,parents:[],lane:'main'|'feature'}],heads:[{name,id}],
     conflictAt:'F',mergeId:'M'}).
   Parent arrows point from child to parent. A conflict is a working-tree state,
   NOT a commit. Default merged history has a genuine two-parent merge M.
   Custom positions use design pixels; up to 14 nodes. See ASSETS-CODE.md. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  const commits=[{id:'A',x:150,y:330,parents:[],lane:'main'},
    {id:'B',x:360,y:330,parents:['A'],lane:'main'},
    {id:'C',x:660,y:330,parents:['B'],lane:'main'},
    {id:'D',x:520,y:490,parents:['B'],lane:'feature'},
    {id:'F',x:820,y:490,parents:['D'],lane:'feature'},
    {id:'M',x:1060,y:330,parents:['C','F'],lane:'main'}];
  K.register('gitGraph',{example:()=>JSON.parse(JSON.stringify(commits)),draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}),clock=16*o.p; o.p=1; o.t=16;
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const merged=o.state==='merged',mergeId=String(o.mergeId??'M');
    const nodes=H.list(o.commits,commits,14).filter(n=>merged||n.id!==mergeId);
    const map=new Map(nodes.map(n=>[n.id,{...n,x:K.number(n.x,{fallback:640}),y:K.number(n.y,{fallback:350})}]));
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Version control','Commit history; arrows point to parents')));
    nodes.forEach((n,i)=>{const a=map.get(n.id);for(const id of Array.isArray(n.parents)?n.parents:[]){ const _partC1293 = P.begin(ctx, 'parent-'+n.id+'-to-'+id, 'edge', undefined); try {
      const b=map.get(id);if(!b)continue;const d=Math.hypot(b.x-a.x,b.y-a.y)||1;
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[a.x+(b.x-a.x)*28/d,a.y+(b.y-a.y)*28/d],[b.x-(b.x-a.x)*34/d,b.y-(b.y-a.y)*34/d]],K.progress(o.p,{i,n:nodes.length,spread:.48}),{color:n.lane==='feature'?C.blue:C.tealLt})));
    } finally { P.end(_partC1293); } }});
    nodes.forEach((n,i)=>{ const _partC1579 = P.begin(ctx, String(n.id), 'node', undefined); try {const a=map.get(n.id),p=K.progress(o.p,{i,n:nodes.length,spread:.48});
      P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a.x,a.y,23,P.hot(n.id, H.hot(o,n.id))?C.amber:n.lane==='feature'?C.blue:C.teal,p)));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,n.id,a.x,a.y+65,o,{align:'center',p,max:150})));
    } finally { P.end(_partC1579); } });
    const heads=H.list(o.heads,[{name:'main',id:merged?mergeId:'C'},{name:'feature',id:'F'}],4);
    heads.forEach((h,i)=>{ const _partC1910 = P.begin(ctx, 'branch-'+h.name, 'label', undefined, String(h.id)); try {const n=map.get(h.id);if(n)P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:n.x,y:n.y-23,lx:n.x-55,ly:n.y-95,text:String(h.name??''),sub:null,color:i?C.blueLt:C.tealLt,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));} finally { P.end(_partC1910); } });
    if(!merged){
      const n=map.get(o.conflictAt||'F');
      P.fragment(ctx, "conflict", 'card', null, () => (H.pop(ctx,1060,460,K.progress(o.p,{i:6,n:7,spread:.48}),()=>{P.leaf(ctx, "box", 'card', () => (H.box(ctx,955,418,225,92,C.coral)));P.leaf(ctx, "status", 'mark', () => (H.status(ctx,990,464,'fail')));P.leaf(ctx, "conflict", 'label', () => (H.text(ctx,'Conflict',1020,477,o,{max:150,p:1})));})));
      if(n)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[n.x+30,n.y],[933,464]],K.progress(o.p,{i:6,n:7,spread:.48}),{color:C.coral,dash:[7,7]})));
      P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Merge paused: resolve the conflict, then commit.','Simplified history; conflict is not a new commit.')));
    } else P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'M has two parents: C and F.','Example: conflict resolved; merge commit recorded.')));
    // Read the two ancestry chains in the arrows' child-to-parent direction.
    // Commits are fixed historical facts; the travelling query changes focus.
    const root=map.get(merged?mergeId:'C');
    const parents=Array.isArray(root?.parents)?root.parents.slice(0,2):[];
    parents.forEach((parent,round)=>{
      let child=root,next=map.get(parent);
      for(let step=0;step<3&&child&&next;step++){
        const start=1.2+round*6.7+step*1.9,end=start+1.3;
        EXPLAIN.motion.mover(ctx,clock,{start,end,path:[[child.x,child.y],[next.x,next.y]]});
        EXPLAIN.motion.mover(ctx,clock,{start:end,end:end+.5,point:[next.x,next.y],echoes:0});
        EXPLAIN.motion.arrival(ctx,F.seg(clock,end,end+.5),{x:next.x,y:next.y,r:32});
        child=next;next=map.get(Array.isArray(child.parents)?child.parents[0]:null);
      }
    });
  
    });
  }});
})();
