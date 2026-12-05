/* scenes/musicvideo/moves/chopwood.js [FIGURE move, Codex, 2026-12-04]: Raise a
   two-handed axe, split on beat three, crouch to replace the log, reset. opts: seed. 
   Blocks and axe switched to EXPLAIN objects; logs retain their exact nested perspective painter. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,L=.32,A=-.767,HIT_Y=.32-(L+.055)*Math.sin(A)+.075*Math.cos(A);
  const K=[
    {u:0,x:.22,y:.65,z:-.07,a:.30,lean:.18,py:.475,px:0},
    {u:.16,x:.18,y:.92,z:-.05,a:1.5,lean:0,py:.48,px:0},
    {u:.25,x:.015,y:.96,z:-.07,a:1.8,lean:-.06,py:.485,px:0},
    {u:.32,x:.015,y:.96,z:-.07,a:1.8,lean:-.06,py:.485,px:0},
    {u:.40,x:.28,y:.80,z:-.07,a:.4,lean:.25,py:.46,px:0},
    {u:.50,x:.22,y:HIT_Y,z:-.07,a:A,lean:.58,py:.44,px:0,hit:true},
    {u:.56,x:.23,y:.63,z:-.04,a:-.50,lean:.45,py:.45,px:0},
    {u:.67,x:.43,y:.45,z:.15,a:1.05,lean:.80,py:.33,px:.06},
    {u:.86,x:.43,y:.45,z:.15,a:1.05,lean:.80,py:.33,px:.06},
    {u:1,x:.22,y:.65,z:-.07,a:.30,lean:.18,py:.475,px:0}
  ].map(k=>({...k,stop:!k.hit}));
  const IMP=[.22+(L+.055)*Math.cos(A)+.075*Math.sin(A),.32,-.07];
  
  F.PROPS.chopwood_log={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;ctx.save();ctx.globalAlpha*=it.alpha;
    F.PROPS.block.draw(ctx,it,X,pass);ctx.restore();
  }};
  function grip(p,r,s,at){const h=[.6,-1,(s==='R'?1:-1)*1.5],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  F.define('chopwood',{
    about:'raise the axe, split a log on the beat and crouch to set the next one',
    beats:4,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const t=f=>U.track(K,u,f),p=F.stand({toe:0,width:.10}),h=[t('x'),t('y'),t('z')],d=[Math.cos(t('a')),Math.sin(t('a')),0];
      p.root.y=t('py');p.root.x=t('px');p.spine.lean=t('lean');p.head.nod=.12+.12*U.pulse(u,.5,.15);p.breath=.45+.03*U.hash(o.seed||0,2406);
      const r=F.solve(p),R=V.addk(h,d,.045),axeL=V.addk(h,d,-.015);
      const release=U.smooth(U.seg(u,.57,.67))*(1-U.smooth(U.seg(u,.85,.93))),carry=U.smooth(U.seg(u,.70,.85));
      const spare=[.30,.25,-.29],home=[IMP[0],.25,IMP[2]],load=V.lerp(spare,home,carry);
      load[1]+=.055*Math.sin(Math.PI*carry);
      const Lh=V.lerp(axeL,V.add(load,[0,.075,0]),release);grip(p,r,'R',R);grip(p,r,'L',Lh);
      const head=V.addk(h,d,L),edge=V.addk(V.addk(head,[d[1],-d[0],0],.075),d,d[1]<0?.055:-.055);
      p.props=[{piece:"objChoppingBlock",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[IMP[0],.09,IMP[2]],size:[.21,.18,.22],col:'#a45330',top:'#f0ad51'}}}},
        {piece:"objChoppingBlock",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.30,.09,-.29],size:[.11,.18,.12],col:'#a45330',top:'#f0ad51'}}}},
        {piece:"objAxe",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(h,d,-.065),b:head,r:.012,col:'#e08e39'}}}},
        {piece:"objAxe",at:"handR",o:{component:"chopwood-axe",geometry:{"chopwood-axe":{type:'chopwood_axe',at:head,axis:d}}}}];
      const fall=U.smooth(U.seg(u,.5,.58)),drop=U.smooth(U.seg(u,.58,.68)),refill=U.smooth(U.seg(u,.84,.88)),fade=1-U.smooth(U.seg(u,.70,.80))+refill,reset=U.smooth(U.seg(u,.80,.84));
      for(const sg of [-1,1]){
        const at=V.lerp([home[0]+.015*fall,home[1]-.19*drop,home[2]+sg*(.026+.20*fall)],[home[0],home[1],home[2]+sg*.026],reset),tilt=fall*1.45*(1-reset);
        p.props.push({type:'chopwood_log',at,axis:[0,Math.cos(tilt),sg*Math.sin(tilt)],len:.08,r:.03,col:'#b55c31',face:'#ffd06c',alpha:fade});
      }
      // The outgoing pieces fade only after landing; a spare is transferred by the left hand.
      const back=U.smooth(U.seg(u,.89,.95)),sp=V.lerp(load,spare,back),alpha=(1-refill)+U.smooth(U.seg(u,.95,1));
      p.props.push({type:'chopwood_log',at:sp,axis:[0,1,0],len:.046,r:.047,col:'#b55c31',face:'#ffd06c',alpha:U.clamp(alpha)});
      p.meta={grips:{R,L:Lh},axeEdge:edge,logTop:IMP,resetContact:release>.999&&u<.85?V.add(load,[0,.075,0]):null};return p;
    }
  });
})();
