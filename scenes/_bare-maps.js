/* Bare review: maps. Frame list: assets/maps/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"mapWorld":{"draw":2},"mapGlobe":{"draw":2},"mapRoutes":{"draw":2},"mapPlaces":{"draw":2},"mapCountry":{"draw":2},"mapLocator":{"draw":2}},cache=new Map(),contexts=new WeakMap();
  const paints=new Set(['fillText','strokeText','fill','stroke','fillRect','strokeRect','drawImage','putImageData']);
  let pieceDepth=0,groundDepth=0;
  function sceneContext(ctx){
    if(!contexts.has(ctx))contexts.set(ctx,new Proxy(ctx,{
      get(target,key){const value=Reflect.get(target,key,target);if(typeof value!=='function')return value;
        return function(...args){if(paints.has(key)&&!pieceDepth&&!groundDepth)return;return Reflect.apply(value,target,args);};},
      set(target,key,value){return Reflect.set(target,key,value,target);}
    }));
    return contexts.get(ctx);
  }
  const bare=new Proxy(realWindow.EXPLAIN,{get(target,name){
    if(!Object.prototype.hasOwnProperty.call(slots,name))return target[name];
    if(!cache.has(name))cache.set(name,new Proxy(target[name],{get(api,method){
      if(!Object.prototype.hasOwnProperty.call(slots[name],method))return api[method];
      return function(...args){const i=slots[name][method];args[i]=Object.assign({},args[i],{labels:false});pieceDepth++;try{return Reflect.apply(api[method],api,args);}finally{pieceDepth--;}};
    }}));return cache.get(name);
  }});
  const flat=new Proxy(realWindow.FLAT,{get(target,key){if(key!=='ground')return target[key];
    return function(...args){groundDepth++;try{return Reflect.apply(target.ground,target,args);}finally{groundDepth--;}};
  }});
  const sceneWindow=new Proxy(realWindow,{get(target,key){return key==='EXPLAIN'?bare:key==='FLAT'?flat:target[key];},set(target,key,value){target[key]=value;return true;}});
  (function(window,EXPLAIN,FLAT){
/* Maps review: 13 independent stills, not a video. No browser or raster review
   performed by the author. Render frames from assets/maps/showcase.json.
   Explicit 1280x720 positions; dates/data years/approximations named on-frame. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  const frames = [
    ['Equirectangular', 'Uniform degree spacing · shapes stretch toward the poles'],
    ['Mercator', 'Local angles preserved · polar areas enlarged; poles clipped'],
    ['A Pacific-centred world', 'Natural Earth I · the date line is now at the map centre'],
    ['Population by country · 2019', 'Natural Earth POP_EST · estimates; not current population'],
    ['A globe with a visible horizon', 'Orthographic · three African countries highlighted'],
    ['Day and night on a turning globe', '21 June 2026, 12:00 UTC · approximate solar model'],
    ['A great-circle route', 'New York to London · geometric shortest arc on a sphere'],
    ['Across the date line', 'Tokyo to Los Angeles · partial draw-on, moving dot'],
    ['Places on a world map', 'Approximate city centres · four of 40 reusable markers'],
    ['Dots and pins in a region', '50m data · approximate city centres, not city boundaries'],
    ['Japan · world context', 'A reusable country target before the camera moves'],
    ['Japan · zoom and pull-out', '50m detail · translated outline remains an editable part'],
    ['Europe with a globe locator', '50m regional map · the inset preserves world context'],
  ];
  const city = (id, extra = {}) => Object.assign({}, H.cities.find(c => c.id === id), extra);
  function base(ctx, o = {}) { return EX.mapWorld.draw(ctx, null, Object.assign({ p: 1, t: 2.4, labels: [], notice: true }, o)); }
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    reviewFrames: frames.map((r, frame) => ({ frame, label: r[0] + ': ' + r[1] })),
    draw(ctx, t, frame) {
      const i = F.clamp(Math.floor(Number.isFinite(frame) ? frame : 0), 0, frames.length - 1);
      F.ground(ctx, 1280, 720, 2.4, { motes: { n: 24, seed: 731, alpha: 0.3 } });
      H.text(ctx, frames[i][0], 48, 64, 1, { size: 46 });
      H.text(ctx, frames[i][1], 48, 116, 1, { color: C.textDim });
      if (i === 0) base(ctx, { projection: 'equirectangular', labels: ['CAN', 'BRA', 'CHN'], highlight: 'BRA' });
      if (i === 1) base(ctx, { projection: 'mercator', labels: ['GRL', 'BRA'], highlight: ['GRL', 'BRA'] });
      if (i === 2) base(ctx, { centralMeridian: 180, labels: ['RUS', 'FJI', 'AUS'], highlight: ['FJI', 'RUS'], labelOffsets: { AUS: [-60, 26] } });
      if (i === 3) base(ctx, { rect: [40, 170, 800, 440], maxLabels: 0, choropleth: { field: 'POP_EST', year: 2019, legendAt: [880, 200] } });
      if (i === 4) EX.mapGlobe.draw(ctx, { ox: 640, oy: 389, s: 226 }, { lon: 20, lat: 12, p: 1, t: 2.4,
        labels: ['DZA', 'NGA', 'ZAF'], highlight: ['DZA', 'NGA', 'ZAF'], labelOffsets: { DZA: [0, -6], NGA: [-10, 0], ZAF: [0, -36] } });
      if (i === 5) EX.mapGlobe.draw(ctx, { ox: 640, oy: 389, s: 226 }, { lon: 50, lat: 20, spin: 10, t: 4,
        p: 1, night: true, date: '2026-06-21T12:00:00Z', labels: ['IND', 'CHN'], highlight: 'IND' });
      if (i === 6) {
        const m = base(ctx, { bounds: [-100, 5, 30, 72], rect: [70, 160, 1140, 465] });
        EX.mapRoutes.draw(ctx, m.V, Object.assign({}, m.options, { t: 2.2, labels: false, routes: [{ id: 'atlantic', from: city('new-york').point, to: city('london').point }] }));
        EX.mapPlaces.draw(ctx, m.V, Object.assign({}, m.options, { labels: true, kind: 'dot', places: [city('new-york', { labelOffset: [-55, 55] }), city('london', { labelOffset: [18, -18] })] }));
        H.text(ctx, 'Route geometry only · not an actual flight path or travel time', 48, 646, 1, { color: C.textDim });
      }
      if (i === 7) {
        const m = base(ctx, { projection: 'equirectangular', centralMeridian: 0 });
        EX.mapRoutes.draw(ctx, m.V, Object.assign({}, m.options, { t: 2.4, progress: 0.83, labels: false,
          routes: [{ id: 'pacific', from: city('tokyo').point, to: city('los-angeles').point }] }));
        EX.mapPlaces.draw(ctx, m.V, Object.assign({}, m.options, { labels: true, kind: 'dot', places: [city('tokyo', { labelOffset: [-95, 49] }), city('los-angeles', { labelOffset: [-110, 52] })] }));
        H.text(ctx, 'Open path ends at the map cut are the same continuous route', 48, 646, 1, { color: C.textDim });
      }
      if (i === 8) {
        const m = base(ctx);
        EX.mapPlaces.draw(ctx, m.V, Object.assign({}, m.options, { labels: true, highlight: 'tokyo', t: 2.4,
          places: [city('new-york', { labelOffset: [-90, 50] }), city('london', { labelOffset: [-80, -44] }), city('tokyo', { labelOffset: [-20, -40] }), city('sydney', { labelOffset: [-70, 53] })] }));
      }
      if (i === 9) {
        const m = base(ctx, { bounds: [-13, 34, 25, 59], rect: [155, 155, 970, 470], resolution: '50m' });
        EX.mapPlaces.draw(ctx, m.V, Object.assign({}, m.options, { labels: true, t: 3,
          places: [city('london', { kind: 'pin', labelOffset: [-154, -30] }), city('paris', { kind: 'dot', labelOffset: [-110, 48] }), city('berlin', { kind: 'pin', labelOffset: [20, -24] }), city('rome', { kind: 'dot', labelOffset: [18, 8] })] }));
      }
      if (i === 10 || i === 11) EX.mapCountry.draw(ctx, null, { id: 'JPN', p: 1, t: 2.4, zoom: i === 10 ? 0 : 1, lift: i === 10 ? 0 : 1, labels: true });
      if (i === 12) {
        base(ctx, { bounds: [-12, 34, 33, 63], rect: [55, 170, 865, 460], resolution: '50m', labels: ['FRA', 'DEU', 'ITA'], highlight: ['FRA', 'DEU', 'ITA'], labelOffsets: { FRA: [-65, 0] } });
        EX.mapLocator.draw(ctx, { ox: 1090, oy: 323, s: 100 }, { focus: [11, 49], bounds: [-12, 34, 33, 63], p: 1, labels: true, label: 'Europe', labelAt: [1090, 470], highlight: ['FRA', 'DEU', 'ITA'] });
      }
    },
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
