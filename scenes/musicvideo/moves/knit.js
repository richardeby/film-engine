/* scenes/musicvideo/moves/knit.js [FIGURE move, Codex, 2026-12-04]: Two seated knitting strokes, crossing needles and looping yarn; the hanging swatch breathes with the stitches. opts: seed. 
   Shared source geometry uses library pieces; track transforms traverse it. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  F.define('knit',{
    about:'cross knitting needles and loop yarn into a soft hanging swatch',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0}),s=Math.sin(U.TAU*2*u),c=Math.cos(U.TAU*2*u);
      p.root.x=-.17;p.root.y=.33;p.spine.lean=.08;p.head.nod=.30+.025*c;p.breath=.35+.035*U.hash(o.seed||0,1907);
      const r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const at=[.015+sg*.006*s,.48+sg*.012*s,sg*(.07+.009*c)],h=[-.55,-.65,sg*.7],q=F.ik(r['arm'+side].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+side],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[side]=at;
      }
      const tips={L:V.add(grips.L,[.055,.037,.10]),R:V.add(grips.R,[.04,.045,-.10])},yarn=[.09,.05,-.25];
      p.props=[{piece:"objSeat",at:"pelvis",o:{component:"body",geometry:{["body"]:{type:'box',at:[-.22,.125,0],size:[.26,.25,.32],col:'#477fae',top:'#76b6cd',depth:.08}}}},
        {piece:"objKnittedCloth",at:"handL",o:{component:"knit-swatch",geometry:{["knit-swatch"]:{type:'knit_swatch',a:V.lerp(grips.L,tips.L,.4),b:V.lerp(grips.R,tips.R,.4),len:.11+.025*(1-Math.cos(U.TAU*u))}}}},
        {piece:"objYarn",at:"ankleL",o:{component:"detail",geometry:{["detail"]:{type:'ball',at:yarn,r:.05,col:'#e772a5'}}}},
        {piece:"objYarn",at:"ankleL",o:{component:"support",geometry:{["support"]:{type:'stick',a:yarn,b:grips.L,r:.0025,col:'#f3a4c1'}}}}];
      for(const side of ['L','R'])p.props.push({piece:"objKnittingNeedle",at:'hand'+side,o:{component:"support",geometry:{["support"]:{type:'stick',a:V.addk(grips[side],V.norm(V.sub(grips[side],tips[side])),.035),b:tips[side],r:.0035,col:'#ffe5a2'}}}});
      for(let j=-2;j<=2;j++)p.props.push({piece:"objYarn",at:"ankleL",o:{component:"support",geometry:{["support"]:{type:'stick',a:V.add(yarn,[-.025,.028,j*.013]),b:V.add(yarn,[.025,.033,j*.013]),r:.002,col:'#ffbbd4'}}}});
      p.meta={grips,needleTips:tips};return p;
    }
  });
})();
