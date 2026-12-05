/* scenes/musicvideo/moves/strapload.js [FIGURE move, Codex, 2026-12-04]: Eight beats: toss the webbing over a low pallet, four beat-locked ratchet pumps, hold and release for reset. opts: seed (small breathing variation). 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({type:'stick',a,b,r,col,...extra});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  const K=[{u:0,p:[.22,.59,.08]},{u:.125,p:[.245,.73,-.06]},{u:.25,p:[.25,.64,-.04]},{u:.31,p:[.28,.57,-.045]},{u:.82,p:[.28,.57,-.045]},{u:.90,p:[.22,.59,.08]},{u:1,p:[.22,.59,.08]}].map(k=>({...k,stop:true}));
  F.define('strapload',{
    about:'toss the strap across the pallet and tighten it with four firm ratchet pumps',
    beats:8,accent:[.125,.25,.375,.5,.625,.75],hold:[.76,.79],travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.10,toe:0,dip:.025}),pump=Math.min(u,.75),active=U.smooth(U.seg(u,.25,.31))*(1-U.smooth(U.seg(u,.79,.86)));
      p.spine.lean=.16+.035*active*U.dip(pump,8);p.head.nod=.22;life(p,u,o);
      const pivot=[.215,.545,-.08],L=[.215,.555,-.14],a=.45+.70*U.dip(pump,8),handle=V.add(pivot,[.075*Math.sin(a),.075*Math.cos(a),.035]);
      const R=V.lerp(get(K,u),handle,active),r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      let end;if(u<=.125)end=R;
      else if(u<.25){const t=(u-.125)/.125;end=t<.76?V.lerp([.245,.73,-.06],[.35,.54,-.55],t/.76):V.lerp([.35,.54,-.55],[.35,.075,-.55],U.smooth((t-.76)/.24));if(t<.76)end[1]+=.64*(t/.76)*(1-t/.76);}
      else if(u<.84)end=[.35,.075,-.55];
      else if(u<.89)end=V.lerp([.35,.075,-.55],[.35,.57,-.55],U.smooth(U.seg(u,.84,.89)));
      else end=V.lerp([.35,.57,-.55],R,U.smooth(U.seg(u,.89,.97)));
      const tight=U.smooth(U.seg(u,.25,.75))*(1-U.smooth(U.seg(u,.82,.96)));
      const crown=[.32,.54-.062*tight,-.31],far=[.35,.54-.062*tight,-.515];
      p.props=[{piece:"objPalletLoad",at:[0,0,0],o:{component:"pallet",geometry:{"pallet":box([.35,.035,-.34],[.40,.07,.42],'#b8783d')}}},
        {piece:"objPalletLoad",at:[0,0,0],o:{component:"box",geometry:{"box":box([.35,.265,-.34],[.30,.39,.32],'#bd7c43',{top:'#e6b86c'})}}},
        {piece:"objPalletLoad",at:"handL",o:{component:"box-top",geometry:{"box-top":box([.35,.465,-.34],[.30,.01,.32],'#e8ba6c')}}},
        {piece:"objPalletLoad",at:"handL",o:{component:"strap-left",geometry:{"strap-left":bar(L,crown,.008,'#f2a42f')}}},{piece:"objPalletLoad",at:"handL",o:{component:"strap-right",geometry:{"strap-right":bar(crown,far,.008,'#f2a42f')}}},{piece:"objPalletLoad",at:[0,0,0],o:{component:"strap-cross",geometry:{"strap-cross":bar(far,end,.008,'#f2a42f')}}},
        {piece:"objPalletLoad",at:"handL",o:{component:"ratchet",geometry:{"ratchet":box(pivot,[.055,.04,.05],'#8aa5b1')}}},{piece:"objPalletLoad",at:"handL",o:{component:"handle",geometry:{"handle":bar(pivot,handle,.012,'#e9be44')}}},
        {piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{"torchcut-hat":{type:'strapload_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},ratchet:handle,ratchetContact:active===1,strapEnd:end,tight};return p;
    }
  });
})();
