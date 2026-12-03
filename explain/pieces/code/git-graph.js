/* EXPLAIN.gitGraph.draw(ctx,V,{p,t,labels,highlight,state:'conflict'|'merged',
     commits:[{id,x,y,parents:[],lane:'main'|'feature'}],heads:[{name,id}],
     conflictAt:'F',mergeId:'M'}).
   Parent arrows point from child to parent. A conflict is a working-tree state,
   NOT a commit. Default merged history has a genuine two-parent merge M.
   Custom positions use design pixels; up to 14 nodes. See ASSETS-CODE.md. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  const commits=[{id:'A',x:150,y:330,parents:[],lane:'main'},
    {id:'B',x:360,y:330,parents:['A'],lane:'main'},
    {id:'C',x:660,y:330,parents:['B'],lane:'main'},
    {id:'D',x:520,y:490,parents:['B'],lane:'feature'},
    {id:'F',x:820,y:490,parents:['D'],lane:'feature'},
    {id:'M',x:1060,y:330,parents:['C','F'],lane:'main'}];
  H.register('gitGraph',(ctx,o)=>{
    const merged=o.state==='merged',mergeId=H.str(o.mergeId,'M');
    const nodes=H.list(o.commits,commits,14).filter(n=>merged||n.id!==mergeId);
    const map=new Map(nodes.map(n=>[n.id,{...n,x:H.num(n.x,640),y:H.num(n.y,350)}]));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Version control','Commit history; arrows point to parents')));
    nodes.forEach((n,i)=>{const a=map.get(n.id);for(const id of Array.isArray(n.parents)?n.parents:[]){ const _partC1293 = window.EXPLAIN.parts.begin(ctx, 'parent-'+n.id+'-to-'+id, 'edge', undefined); try {
      const b=map.get(id);if(!b)continue;const d=Math.hypot(b.x-a.x,b.y-a.y)||1;
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[a.x+(b.x-a.x)*28/d,a.y+(b.y-a.y)*28/d],[b.x-(b.x-a.x)*34/d,b.y-(b.y-a.y)*34/d]],window.EXPLAIN.parts.progress(H.part(o,i,nodes.length)),{color:n.lane==='feature'?C.blue:C.tealLt})));
    } finally { window.EXPLAIN.parts.end(_partC1293); } }});
    nodes.forEach((n,i)=>{ const _partC1579 = window.EXPLAIN.parts.begin(ctx, String(n.id), 'node', undefined); try {const a=map.get(n.id),p=window.EXPLAIN.parts.progress(H.part(o,i,nodes.length));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a.x,a.y,23,window.EXPLAIN.parts.hot(n.id, H.hot(o,n.id))?C.amber:n.lane==='feature'?C.blue:C.teal,p)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,n.id,a.x,a.y+65,o,{align:'center',p,max:150})));
    } finally { window.EXPLAIN.parts.end(_partC1579); } });
    const heads=H.list(o.heads,[{name:'main',id:merged?mergeId:'C'},{name:'feature',id:'F'}],4);
    heads.forEach((h,i)=>{ const _partC1910 = window.EXPLAIN.parts.begin(ctx, 'branch-'+h.name, 'label', undefined, String(h.id)); try {const n=map.get(h.id);if(n)window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,n.x,n.y-23,n.x-55,n.y-95,H.str(h.name),null,i?C.blueLt:C.tealLt)));} finally { window.EXPLAIN.parts.end(_partC1910); } });
    if(!merged){
      const n=map.get(o.conflictAt||'F');
      window.EXPLAIN.parts.fragment(ctx, "conflict", 'card', null, () => (H.pop(ctx,1060,460,window.EXPLAIN.parts.progress(H.part(o,6,7)),()=>{window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,955,418,225,92,C.coral)));window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,990,464,'fail')));window.EXPLAIN.parts.leaf(ctx, "conflict", 'label', () => (H.text(ctx,'Conflict',1020,477,o,{max:150,p:1})));})));
      if(n)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[n.x+30,n.y],[933,464]],window.EXPLAIN.parts.progress(H.part(o,6,7)),{color:C.coral,dash:[7,7]})));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Merge paused: resolve the conflict, then commit.','Simplified history; conflict is not a new commit.')));
    } else window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'M has two parents: C and F.','Example: conflict resolved; merge commit recorded.')));
  },{example:()=>JSON.parse(JSON.stringify(commits))});
})();
