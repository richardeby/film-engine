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
    const R=window.EXPLAIN.parts;
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,H=EX.aiHelpers,C=F.C;
  const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
  const key=q=>q[0]+','+q[1];
  function make(o={}){
    const cols=Math.round(K.number(o.cols,{fallback:5,min:3,max:7})),rows=Math.round(K.number(o.rows,{fallback:4,min:3,max:6})),cell=q=>[Math.round(K.number(q&&q[0],{min:0,max:cols-1})),Math.round(K.number(q&&q[1],{min:0,max:rows-1}))];
    const start=cell(o.start||[0,rows-1]),goal=cell(o.goal||[cols-1,0]);
    if(key(start)===key(goal))goal[0]=(start[0]+1)%cols;
    const rawWalls=Array.isArray(o.walls)?o.walls:[[2,1],[2,2]],walls=Array.from(new Set(rawWalls.map(cell).map(key))).filter(k=>k!==key(start)&&k!==key(goal));
    const blocked=new Set(walls),episodes=Math.round(K.number(o.episodes,{fallback:180,min:1,max:300})),maxSteps=Math.round(K.number(o.maxSteps,{fallback:60,min:8,max:120})),seed=K.number(o.seed,{fallback:17});
    const alpha=F.clamp(K.number(o.alpha,{fallback:.4}),.001,1),gamma=F.clamp(K.number(o.gamma,{fallback:.95}),0,1),epsilon=F.clamp(K.number(o.epsilon,{fallback:.25}),0,1);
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
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Reinforcement learning','Act, observe the outcome, then act again',S)));
    R.fragment(ctx, "agent", 'card', null, () => (H.box(ctx,120,290,320,150,R.progress(K.progress(R.progress(S.p),{i:0,n:2,spread:.48,resolve:'none'})),R.hot(null, o.highlight==='agent')?C.teal:C.tealDk)));
    R.fragment(ctx, "environment", 'card', null, () => (H.box(ctx,840,290,320,150,R.progress(K.progress(R.progress(S.p),{i:1,n:2,spread:.48,resolve:'none'})),R.hot(null, o.highlight==='environment')?C.teal:C.blue)));
    const action=[[280,280],[280,218],[1000,218],[1000,280]],state=[[1000,450],[1000,505],[280,505],[280,450]],reward=[[1100,450],[1100,595],[180,595],[180,450]];
    [[action,C.amber],[state,C.tealLt],[reward,C.coral]].forEach(([pts,col],i)=>{ const _partC3743 = R.begin(ctx, ['action','state','reward'][i], 'edge', undefined); try {R.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,R.progress(K.progress(R.progress(S.p),{i,n:3,spread:.48,resolve:'none'})),{color:col,width:4,smooth:false,head:10})));R.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx,pts,S.t*.5-i*.25,R.progress(S.p),col)));} finally { R.end(_partC3743); } });
    {R.fragment(ctx, "agent", 'card', null, () => (K.text(ctx,{text:'Agent',x:280,y:372,p:R.progress(S.p),shadow:true,size:44,align:'center'})));R.fragment(ctx, "environment", 'card', null, () => (K.text(ctx,{text:'Environment',x:1000,y:372,p:R.progress(S.p),shadow:true,size:40,align:'center'})));R.link(ctx, 'caption', 'label', 'state', () => (K.text(ctx,{text:'next state',x:640,y:495,p:R.progress(S.p),shadow:true,align:'center',color:C.tealLt})));R.link(ctx, 'caption', 'label', 'reward', () => (K.text(ctx,{text:'reward',x:640,y:583,p:R.progress(S.p),shadow:true,align:'center',color:C.coral})));}
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,x:640,y:218,lx:720,ly:181,text:'action'})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,'The agent seeks expected cumulative reward',S)));
  }
  function grid(ctx,o,S){
    const m=o.model||DEFAULT,second=S.clock>=8,roundStart=second?8:1.5;
    const travelEnd=second?12.6:5.8,returnStart=travelEnd+.3,returnEnd=second?14.2:7.4;
    const episode=Math.round(K.number(o.episode,{fallback:second?m.episodes:0,min:0,max:m.episodes})),roll=m.rollouts[episode];
    const progress=K.number(o.progress,{fallback:F.seg(S.clock,roundStart,travelEnd),min:0,max:1});
    const move=progress*roll.moves,last=Math.floor(move),path=roll.path.slice(0,last+1),size=Math.min(90,490/m.cols,390/m.rows),x0=100,y0=205;
    const xy=q=>[x0+(q[0]+.5)*size,y0+(q[1]+.5)*size],blocked=new Set(m.walls);
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Learning in a grid world','Toy Q-learning • greedy evaluation after training',S)));
    for(let y=0;y<m.rows;y++)for(let x=0;x<m.cols;x++){ const _partC4815 = R.begin(ctx, 'cell-'+x+'-'+y, 'cell', undefined); try {
      const q=[x,y],p=H.reveal(S,.12+y*.22/m.rows,.22+y*.22/m.rows),wall=blocked.has(key(q));
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x0+x*size+3,y0+y*size+3,size-6,size-6,p,wall?C.dusk:C.tealDk,wall?.9:.65)));
      if(wall)R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[x0+x*size+18,y0+y*size+18],[x0+(x+1)*size-18,y0+(y+1)*size-18]],p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(C.blueLt,.4),dash:[]})));
    } finally { R.end(_partC4815); } }
    const compare=o.compareEpisode===undefined?null:m.rollouts[Math.round(K.number(o.compareEpisode,{min:0,max:m.episodes}))];
    if(compare)R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:compare.path.map(xy),p:F.ease.out(R.progress(H.reveal(S,.54,.64))),trim:true,stroke:F.rgba(C.blueLt,.22),dash:[4,8]})));
    const route=path.map(xy);
    // Interpolate inside each real grid move, including repeated blocked cells.
    const position=t=>{
      const v=K.number(o.progress,{fallback:F.seg(t,roundStart,travelEnd),min:0,max:1})*roll.moves,k=Math.floor(v);
      const a=xy(roll.path[k]),b=xy(roll.path[Math.min(k+1,roll.moves)]);
      return a.map((x,i)=>F.lerp(x,b[i],F.smooth(v-k)));
    };
    if(last<roll.moves)route.push(position(S.clock));R.fragment(ctx, "path", 'region', null, () => (K.path(ctx,{points:route,p:F.ease.out(R.progress(H.reveal(S,.68,.84))),trim:true,stroke:F.rgba(R.hot(null, o.highlight==='path')?C.coral:C.amber,.8),width:5,dash:[]})));
    const st=xy(m.start),goal=xy(m.goal),agent=position(S.clock);
    R.fragment(ctx, "goal", 'node', null, () => (H.dot(ctx,goal[0],goal[1],24,H.reveal(S,.44,.51),R.hot(null, o.highlight==='goal')?C.coral:C.teal)));
    {R.leaf(ctx, "s", 'label', () => (K.text(ctx,{text:'S',x:st[0],y:st[1]+13,p:R.progress(H.reveal(S,.38,.44)),shadow:true,align:'center'})));R.fragment(ctx, "goal", 'node', null, () => (K.text(ctx,{text:'G',x:goal[0],y:goal[1]+13,p:R.progress(H.reveal(S,.44,.51)),shadow:true,align:'center'})));}
    const atGoal=last===roll.moves && roll.reached;
    R.fragment(ctx, "agent", 'node', null, () => {
      if(S.clock<roundStart)H.dot(ctx,st[0],st[1],14,1,C.amber);
      EX.motion.mover(ctx,S.clock,{start:roundStart,end:travelEnd,position:position});
      if(S.clock>=travelEnd && S.clock<returnStart)H.dot(ctx,agent[0],agent[1],14,1,C.amber);
      EX.motion.mover(ctx,S.clock,{start:returnStart,end:returnEnd,path:[agent,[agent[0],170],[680,170],[680,511],[1035,511]],label:String(roll.total)});
      if(S.clock>=returnEnd)H.dot(ctx,agent[0],agent[1],atGoal?32:12,1,C.amber,atGoal);
      if(roll.reached)EX.motion.arrival(ctx,F.seg(S.clock,travelEnd,(travelEnd)+.3),[goal[0]-35,goal[1]-35,70,70]);
      EX.motion.arrival(ctx,F.seg(S.clock,returnEnd,(returnEnd)+.3),[720,477,440,47]);
    });
    const previous=second?m.rollouts[0]:roll;
    const rewardProgress=F.smooth(F.seg(S.clock,returnEnd,returnEnd+.6));
    const displayedReturn=Math.round(F.lerp(previous.total,roll.total,rewardProgress));
    const displayedMoves=Math.round(F.lerp(previous.moves,roll.moves,F.smooth(F.seg(S.clock,travelEnd,returnStart))));
    const displayedEpisode=Math.round(F.lerp(0,Math.round(K.number(o.episode,{fallback:m.episodes,min:0,max:m.episodes})),F.smooth(F.seg(S.clock,7.4,8))));
    {
      R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "episode") ? K.text(ctx,{text:'Episode '+(compare?Math.round(K.number(o.compareEpisode,{min:0,max:m.episodes}))+' → ':'')+displayedEpisode,x:730,y:240,p:R.progress(H.reveal(S,0.65,0.72)),shadow:true,size:40}) : undefined)));
      R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "moves") ? K.text(ctx,{text:'Moves: '+(compare?compare.moves+' → ':'')+displayedMoves,x:730,y:459,p:R.progress(H.reveal(S,0.84,0.9)),shadow:true}) : undefined)));
      R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "return") ? K.text(ctx,{text:'Return: '+(compare?compare.total+' → ':'')+displayedReturn,x:730,y:511,p:R.progress(H.reveal(S,0.84,0.9)),shadow:true}) : undefined)));
      R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "outcome") ? K.text(ctx,{text:roll.reached?'Goal reached':'Step limit reached',x:730,y:566,p:R.progress(H.reveal(S,0.84,0.9)),shadow:true,color:roll.reached?C.tealLt:C.coral}) : undefined)));
    }
    R.fragment(ctx, "goal", 'node', null, () => (K.callout(ctx,{p:R.progress((H.at(S,.44,.54)).p),t:(H.at(S,.44,.54)).t,labels:(H.at(S,.44,.54)).labels,role:'name',x:goal[0],y:goal[1],lx:730,ly:316,text:'Goal: +10',color:C.tealLt})));
    R.leaf(ctx, "other-moves-1", 'label', () => ((H.annotationEnabled(S, "reward-rule") ? K.text(ctx,{text:'Other moves: -1',x:730,y:394,p:R.progress(H.reveal(S,0.48,0.54)),shadow:true,color:C.textDim}) : undefined)));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,compare?'Dashed: earlier path • episodes need not improve one by one':'Episodes need not improve one by one',S)));
    return {episode,rollout:roll,shownMoves:last,comparison:compare};
  }
  function draw(ctx,V,o={}){const S=o.mode==='grid'?H.mechanism(o):K.state({p:o.p,t:o.t,labels:o.labels});if (R.build(R.progress(S.p)) <= 0)return;return K.view(ctx,{view:V},()=>{const result=o.mode==='grid'?grid(ctx,o,S):loop(ctx,o,S);return result;});}
  K.register('aiReinforcement',{draw,make,defaultModel:DEFAULT});
})();
