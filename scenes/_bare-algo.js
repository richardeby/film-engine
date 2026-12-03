/* Bare review C: same frame list as assets/algo/showcase.json. All piece calls force labels:false. */
/* Algorithms review atlas: 20 independent stills, not a video.
   Frame descriptions: assets/algo/showcase.json. Fixed p and time; no audio.
   Per-piece events are computed by the same make() functions as the drawings. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,H=EX.algoKit,V={ox:0,oy:0,s:1};
  const index=(name,predicate)=>EX[name].make().trace.findIndex(predicate);
  const frames=[
    {asset:'algoGraphSearch',options:{step:3},label:'BFS and DFS after three events'},
    {asset:'algoGraphSearch',options:{step:999},label:'BFS and DFS complete: different visit orders'},
    {asset:'algoDijkstra',options:{step:index('algoDijkstra',s=>s.action==='Relax C → B')},label:'Dijkstra improves B through C'},
    {asset:'algoDijkstra',options:{step:999},label:'Shortest route A–C–B–D–F costs 7'},
    {asset:'algoMemoFib',options:{step:index('algoMemoFib',s=>s.action==='Cache hit: F(3) = 2')},label:'Memoised Fibonacci reuses cached F(3)'},
    {asset:'algoMemoFib',options:{step:999},label:'F(6) = 8 with cached subproblems'},
    {asset:'algoKnapsack',options:{step:18},label:'Capacity 6: compare skipping C with taking C'},
    {asset:'algoKnapsack',options:{step:999},label:'Choose A and C: weight 6, value 8'},
    {asset:'algoCoinChange',options:{coins:[1,2,5],amount:6,step:999},label:'Greedy succeeds here: 5 + 1'},
    {asset:'algoCoinChange',options:{step:999},label:'Greedy fails: 4 + 1 + 1 versus 3 + 3'},
    {asset:'algoRecursion',options:{step:10},label:'Recursive calls and returned child values'},
    {asset:'algoRecursion',options:{step:999},label:'F(4) call tree: repeated arguments are distinct calls'},
    {asset:'algoMergeSort',options:{step:index('algoMergeSort',s=>s.merging&&s.active==='range-root'&&s.shown['range-root'].length===2)},label:'Merge sorted child runs into the root buffer'},
    {asset:'algoMergeSort',options:{step:999},label:'Split and merge tree with sorted root'},
    {asset:'algoHeap',options:{step:index('algoHeap',s=>s.action==='Insertion complete')},label:'Insert priority 1 and sift to the root'},
    {asset:'algoHeap',options:{step:999},label:'Extract minimum and restore heap order'},
    {asset:'algoBST',options:{step:1},label:'Insert 6: compare the two search paths'},
    {asset:'algoBST',options:{step:999},label:'Insertion finished: 2 comparisons versus 5'},
    {asset:'algoTopological',options:{step:999},label:'A valid topological task order'},
    {asset:'algoTopological',options:{cycle:true,step:999},label:'Cycle E → A blocks a complete order'},
  ];
  if(frames.some(f=>f.options.step<0))throw Error('algo showcase event is missing');
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=frames[Math.max(0,Math.min(frames.length-1,Math.floor(H.num(frame))))];
      F.ground(ctx,1280,720,2,{motes:{n:24,seed:61,alpha:.45}});
      EX[f.asset].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2,labels:false},f.options), {labels:false}));
    }
  };
})();
