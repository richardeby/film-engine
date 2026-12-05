/* EXPLAIN.mover.draw(ctx,V,o) -> FIGURE screen anchors plus held:{L,R} and beat.
   V={ox,oy,s} maps 1280x720 design units. o: {move:'idle'|FIGURE name,track:clips|track,
   x:640,y:600,height:300,view:'side'|'3q'|'front'|radians,facing:1|-1,cast,wardrobe,seed:1,
   t:seconds,bpm:120,beat,cues:[{beat,at:seconds}],p:1,alpha:1,labels:true,label,highlight,
   look:[x,y]|{piece,id}|'figure',point:[x,y]|{piece,id}|{side,target},hold:{L,R},parts,only,except}.
   hold slots: {piece:EXPLAIN name,o,grip:'main',angle:0}. No label unless supplied.
   Parts: person group; head,torso,arm-L/R,hand-L/R,leg-L/R,foot-L/R,held-L/R,shadow. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FIGURE,H=EX.moversHelpers;
  function draw(ctx,V,o={}) {
    const beat=H.beat(o),style=H.style(o),placed=o.place?H.inPlace(o,V,beat,style):null,view=placed?placed.view:H.view(V,o);
    let pose=placed?placed.pose:H.pose(o,beat);
    if(o.point?.reach==='touch'||o.point?.with==='held')pose=H.aim(H.holds(pose,o.hold),o,V,view,style);
    else pose=H.holds(H.aim(pose,o,V,view,style),o.hold);
    pose=H.filterProps(pose,o.props);
    view.partScope=H.scope({...o,_scale:V.s});
    const a=F.draw(ctx,pose,style,view);
    const rise=(1-window.FLAT.ease.out(window.FLAT.clamp(o.p??1)))*24*V.s;
    for(const key of ['head','chest','pelvis'])a[key]=[a[key][0],a[key][1]+rise];
    for(const key of ['hands','feet'])for(const side of ['L','R'])a[key][side]=[a[key][side][0],a[key][side][1]+rise];
    a.objects=H.objects(a,pose,rise);a.held={};for(const obj of a.objects)a.held[obj.side]=obj.anchor.slice();
    for(const side of ['L','R'])if(o.props!=='none'&&o.hold&&o.hold[side])a.held[side]=a.hands[side].slice();
    a.tips={};
    for(const it of pose.props||[]){
      const side=it.at==='handL'?'L':it.at==='handR'?'R':null,meta=EX[it.piece]?.meta;
      if(!side||!meta?.tips||it.o?.geometry||it.o?.projection||it.o?.origin3D)continue;
      const arm=a.rig['arm'+side],q=a.project(arm.hand),v=F.U.v;
      const d=a.project(v.addk(arm.hand,arm.fingers||arm.dir,.01)),angle=Math.atan2(d[1]-q[1],d[0]-q[0])+(it.angle||0),g=meta.grips[it.grip||'main'];
      a.tips[side]={};for(const [name,tip] of Object.entries(meta.tips)){
        const x=(tip[0]-g[0])*a.px/175,y=(tip[1]-g[1])*a.px/175;
        a.tips[side][name]=[q[0]+(it.dx||0)*a.px+x*Math.cos(angle)-y*Math.sin(angle),q[1]+rise+(it.dy||0)*a.px+x*Math.sin(angle)+y*Math.cos(angle)];
      }
    }
    if(pose.meta?.touch){const t=pose.meta.touch,endpoint=t.with==='held'?a.tips[t.side].main:a.hands[t.side];
      a.point={...t,endpoint,distance:Math.hypot(endpoint[0]-t.target[0],endpoint[1]-t.target[1])};}
    if(placed)a.floor=placed.placement;
    a.beat=beat;H.label(ctx,V,o);return a;
  }
  H.register('mover',{draw,beat:H.beat,resolve:H.resolve});
})();
