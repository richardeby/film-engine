/* EXPLAIN.aiReinforcement.draw(ctx,V,{mode:'loop'|'grid',p,t,labels,highlight,
     model,episode,progress,compareEpisode})
   make({cols=5,rows=4,walls=[[2,1],[2,2]],start=[0,3],goal=[4,0],seed=17,
     episodes=180,maxSteps=60,alpha=.4,gamma=.95,epsilon=.25})
   -> deterministic tabular Q-learning model with greedy evaluation rollouts
      before training and after every episode. Supplied cells are integer [x,y].
   Reward +10 on entering goal, -1 otherwise (including blocked moves); terminal
     goal has no bootstrap. Evaluation ties are seeded. No online state mutation.
   grid compareEpisode optionally draws an earlier rollout in dashed blue.
     episode defaults floor(t*30), capped at model.episodes; progress=0..1
     reveals that rollout (default 1). highlight='path'|'goal'; loop highlight
     is 'agent'|'environment'. Genuine tiny learner; not general task competence. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.aiHelpers,C=F.C;
  const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
  const key=q=>q[0]+','+q[1];
  function make(o={}){
    const cols=H.int(o.cols,5,3,7),rows=H.int(o.rows,4,3,6),cell=q=>[H.int(q&&q[0],0,0,cols-1),H.int(q&&q[1],0,0,rows-1)];
    const start=cell(o.start||[0,rows-1]),goal=cell(o.goal||[cols-1,0]);
    if(key(start)===key(goal))goal[0]=(start[0]+1)%cols;
    const rawWalls=Array.isArray(o.walls)?o.walls:[[2,1],[2,2]],walls=Array.from(new Set(rawWalls.map(cell).map(key))).filter(k=>k!==key(start)&&k!==key(goal));
    const blocked=new Set(walls),episodes=H.int(o.episodes,180,1,300),maxSteps=H.int(o.maxSteps,60,8,120),seed=H.num(o.seed,17);
    const alpha=F.clamp(H.num(o.alpha,.4),.001,1),gamma=F.clamp(H.num(o.gamma,.95),0,1),epsilon=F.clamp(H.num(o.epsilon,.25),0,1);
    const Q=Array.from({length:cols*rows},()=>[0,0,0,0]),R=F.rng(seed),index=q=>q[1]*cols+q[0];
    function transition(q,a){const d=DIRS[a],n=[q[0]+d[0],q[1]+d[1]];const next=n[0]<0||n[0]>=cols||n[1]<0||n[1]>=rows||blocked.has(key(n))?q.slice():n;const done=key(next)===key(goal);return {next,reward:done?10:-1,done};}
    function greedy(q,rng){const row=Q[index(q)],best=Math.max(...row),choices=row.map((v,i)=>Math.abs(v-best)<1e-10?i:-1).filter(i=>i>=0);return choices[Math.floor(rng()*choices.length)];}
    function evaluate(){const rng=F.rng(seed+811),path=[start.slice()];let q=start.slice(),total=0,reached=false;for(let k=0;k<maxSteps;k++){const tr=transition(q,greedy(q,rng));q=tr.next;path.push(q.slice());total+=tr.reward;if(tr.done){reached=true;break;}}return {path,total,reached,moves:path.length-1};}
    const rollouts=[evaluate()],trainingReturns=[];
    for(let ep=1;ep<=episodes;ep++){
      let q=start.slice(),total=0;
      for(let k=0;k<maxSteps;k++){
        const action=R()<epsilon?Math.floor(R()*4):greedy(q,R),tr=transition(q,action),row=Q[index(q)];
        row[action]+=alpha*(tr.reward+(tr.done?0:gamma*Math.max(...Q[index(tr.next)]))-row[action]);
        q=tr.next;total+=tr.reward;if(tr.done)break;
      }
      trainingReturns.push(total);rollouts.push(evaluate());
    }
    return {cols,rows,walls,start,goal,episodes,maxSteps,alpha,gamma,epsilon,seed,Q,rollouts,trainingReturns};
  }
  const DEFAULT=make();
  function loop(ctx,o,S){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Reinforcement learning','Act, observe the outcome, then act again',S)));
    window.EXPLAIN.parts.fragment(ctx, "agent", 'card', null, () => (H.box(ctx,120,290,320,150,window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),0,2)),window.EXPLAIN.parts.hot(null, o.highlight==='agent')?C.teal:C.tealDk)));
    window.EXPLAIN.parts.fragment(ctx, "environment", 'card', null, () => (H.box(ctx,840,290,320,150,window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),1,2)),window.EXPLAIN.parts.hot(null, o.highlight==='environment')?C.teal:C.blue)));
    const action=[[280,280],[280,218],[1000,218],[1000,280]],state=[[1000,450],[1000,505],[280,505],[280,450]],reward=[[1100,450],[1100,595],[180,595],[180,450]];
    [[action,C.amber],[state,C.tealLt],[reward,C.coral]].forEach(([pts,col],i)=>{ const _partC3743 = window.EXPLAIN.parts.begin(ctx, ['action','state','reward'][i], 'edge', undefined); try {window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,3))),{color:col,width:4,smooth:false,head:10})));window.EXPLAIN.parts.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx,pts,S.t*.5-i*.25,window.EXPLAIN.parts.progress(S.p),col)));} finally { window.EXPLAIN.parts.end(_partC3743); } });
    {window.EXPLAIN.parts.fragment(ctx, "agent", 'card', null, () => (H.label(ctx,'Agent',280,372,window.EXPLAIN.parts.progress(S.p),{size:44,align:'center'})));window.EXPLAIN.parts.fragment(ctx, "environment", 'card', null, () => (H.label(ctx,'Environment',1000,372,window.EXPLAIN.parts.progress(S.p),{size:40,align:'center'})));window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'state', () => (H.label(ctx,'next state',640,495,window.EXPLAIN.parts.progress(S.p),{align:'center',color:C.tealLt})));window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'reward', () => (H.label(ctx,'reward',640,583,window.EXPLAIN.parts.progress(S.p),{align:'center',color:C.coral})));}
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:640,y:218,lx:720,ly:181,text:'action'})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'The agent seeks expected cumulative reward',S)));
  }
  function grid(ctx,o,S){
    const m=o.model||DEFAULT,episode=H.int(o.episode,Math.floor(Math.max(0,S.t)*30),0,m.episodes),roll=m.rollouts[episode];
    const progress=H.unit(o.progress),last=Math.floor(progress*roll.moves),path=roll.path.slice(0,last+1),size=Math.min(90,490/m.cols,390/m.rows),x0=100,y0=205;
    const xy=q=>[x0+(q[0]+.5)*size,y0+(q[1]+.5)*size],blocked=new Set(m.walls);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Learning in a grid world','Toy Q-learning • greedy evaluation after training',S)));
    for(let y=0;y<m.rows;y++)for(let x=0;x<m.cols;x++){ const _partC4815 = window.EXPLAIN.parts.begin(ctx, 'cell-'+x+'-'+y, 'cell', undefined); try {
      const q=[x,y],p=window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),y*m.cols+x,m.cols*m.rows)),wall=blocked.has(key(q));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x0+x*size+3,y0+y*size+3,size-6,size-6,p,wall?C.dusk:C.tealDk,wall?.9:.65)));
      if(wall)window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[x0+x*size+18,y0+y*size+18],[x0+(x+1)*size-18,y0+(y+1)*size-18]],p,C.blueLt,3,[],.4)));
    } finally { window.EXPLAIN.parts.end(_partC4815); } }
    const compare=o.compareEpisode===undefined?null:m.rollouts[H.int(o.compareEpisode,0,0,m.episodes)];
    if(compare)window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,compare.path.map(xy),window.EXPLAIN.parts.progress(S.p),C.blueLt,3,[4,8],.22)));
    const route=path.map(xy);window.EXPLAIN.parts.fragment(ctx, "path", 'region', null, () => (H.path(ctx,route,window.EXPLAIN.parts.progress(S.p),window.EXPLAIN.parts.hot(null, o.highlight==='path')?C.coral:C.amber,5,[],.8)));
    const st=xy(m.start),goal=xy(m.goal),agent=xy(path[path.length-1]);
    window.EXPLAIN.parts.fragment(ctx, "goal", 'node', null, () => (H.dot(ctx,goal[0],goal[1],24,window.EXPLAIN.parts.progress(S.p),window.EXPLAIN.parts.hot(null, o.highlight==='goal')?C.coral:C.teal)));
    {window.EXPLAIN.parts.leaf(ctx, "s", 'label', () => (H.label(ctx,'S',st[0],st[1]+13,window.EXPLAIN.parts.progress(S.p),{align:'center'})));window.EXPLAIN.parts.fragment(ctx, "goal", 'node', null, () => (H.label(ctx,'G',goal[0],goal[1]+13,window.EXPLAIN.parts.progress(S.p),{align:'center'})));}
    window.EXPLAIN.parts.fragment(ctx, "agent", 'node', null, () => (F.glow(ctx,agent[0],agent[1],34,C.amber,window.EXPLAIN.parts.progress(S.p)*(.45+.05*Math.sin(S.t*3)))));
    const atGoal=key(path[path.length-1])===key(m.goal);window.EXPLAIN.parts.fragment(ctx, "agent", 'node', null, () => (H.dot(ctx,agent[0],agent[1],atGoal?32:12,window.EXPLAIN.parts.progress(S.p),C.amber,atGoal)));
    {
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "episode") ? H.label(ctx,'Episode '+(compare?H.int(o.compareEpisode,0,0,m.episodes)+' → ':'')+episode,730,240,window.EXPLAIN.parts.progress(S.p),{size:40}) : undefined)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "moves") ? H.label(ctx,'Moves: '+(compare?compare.moves+' → ':'')+roll.moves,730,459,window.EXPLAIN.parts.progress(S.p)) : undefined)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "return") ? H.label(ctx,'Return: '+(compare?compare.total+' → ':'')+roll.total,730,511,window.EXPLAIN.parts.progress(S.p)) : undefined)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "outcome") ? H.label(ctx,roll.reached?'Goal reached':'Step limit reached',730,566,window.EXPLAIN.parts.progress(S.p),{color:roll.reached?C.tealLt:C.coral}) : undefined)));
    }
    window.EXPLAIN.parts.fragment(ctx, "goal", 'node', null, () => (H.nameCall(ctx,S,{x:goal[0],y:goal[1],lx:730,ly:316,text:'Goal: +10',color:C.tealLt})));
    window.EXPLAIN.parts.leaf(ctx, "other-moves-1", 'label', () => ((H.annotationEnabled(S, "reward-rule") ? H.label(ctx,'Other moves: -1',730,394,window.EXPLAIN.parts.progress(S.p),{color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,compare?'Dashed: earlier path • episodes need not improve one by one':'Episodes need not improve one by one',S)));
    return {episode,rollout:roll,shownMoves:last,comparison:compare};
  }
  function draw(ctx,V,o={}){const S=H.state(o);if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0)return;H.begin(ctx,V);const result=o.mode==='grid'?grid(ctx,o,S):loop(ctx,o,S);H.end(ctx);return result;}
  H.register('aiReinforcement',{draw,make,defaultModel:DEFAULT});
})();
