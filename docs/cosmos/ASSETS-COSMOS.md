# Cosmos pack

`EXPLAIN.cosmos` (explain/pieces/cosmos/cosmos.js): cinematic space drawings in the measured film look, made for a
documentary about the Boötes Void (2026-12-13). Built on `EXPLAIN.style` (docs/style/ASSETS-STYLE.md).

| Tool | What it draws |
| --- | --- |
| `space(ctx,t,{stars,deep,seed})` | Night ground with twinkling stars |
| `galaxy(ctx,x,y,r,o)` | A stylised spiral or elliptical galaxy, core lit by a light source; `knots` for star forming; `kind: 'young'` = an early clumpy galaxy (hot knots in a warm haze, `seed`, `glow`) |
| `field(ctx,n,seed,{skip})` | A deep field of galaxies at three sizes; `skip(x,y)` empties a region |
| `foam(ctx,o)` | The cosmic web as foam: walls, knots, and `mergeNear` for merged voids |
| `web(ctx,o)` | The same foam over any world rectangle with no seams, for a drifting camera: `region`, `view`, `voids` |
| `earth(ctx,x,y,r,o)` | Earth facing a light (`lx`,`ly`): clouds, atmosphere, soft terminator, night-side `cities`, or `frozen`. `deepTime: true` = Earth through deep time: `ice` 0..1 (poles to equator), `green` 0..1 (bare land to forest), `spin` (land and clouds turn) |
| `title(ctx,text,sub)` | A centred film title |

Painted backgrounds can sit under these; embed local images as data URLs so the canvas stays readable for grading.
Showcase: scenes/_assets-cosmos.js frame 0 (the approved card) and frames 1-5 (the promoted film parts).

## Promoted from the Boötes Void documentary (2026-12-13)

Each was drawn locally in a film scene and moved here unchanged; the film renders the same frames. Showcase: scenes/_assets-cosmos.js frames 1-5.

| Tool | What it draws | Options |
| --- | --- | --- |
| `filmLabel(ctx,t,text,x,y,t0,t1,o)` | The film's one label at a time a solid box that wipes in left to right with a small settle and wipes out at `t1` (null = stays); no fades; `text` may be an array of lines | `size` 30, `weight` 800, `pad` 12 or `'auto'`, `align`, `color`, `ink`, `font`, `plain` (text on a shadow), `inEase` `'out'`/`'cos'`, `inDur` 0.5, `outEase` `'smooth'`/`'cos'`, `outDur` 0.35, `rise` 10, `riseText`, `stack`, `clip` [side, top, extra, follow], `spark` |
| `orbitProj(phi,axis,m1)` | A projection that orbits round a galaxy field's middle and dollies back, so the flat sky gains depth | `axis` `'yaw'` (far = right) or `'pitch'` (far = up), `m1` 0.34 |
| `orbitField(n,seed)`, `orbitHero(sx,sy,z,rs,o)` | A field of galaxies at depths 0.3-1.75 that all look alike from Earth; one chosen galaxy | `o` = galaxy() options |
| `drawOrbitField(ctx,list,proj,g,ring)` | Draws a field far to near through a projection | `g` size boost, `ring(ctx,q,p,r)` marker |
| `spectrumColor(u)`, `spectrumGradient(ctx,x0,y0,x1,y1,a)` | The spectrum strip's colour at u (violet 0 to red 1); the strip as a gradient | `a` alpha |
| `lightWave(ctx,x0,x1,y,lam0,grow,amp,phase,c0,c1,lw)` | A travelling light wave whose wavelength grows along the way (redshift) | colours `c0` to `c1`, `lw` |
| `batchDot(ci,a,x,y,r)`, `flushDots(ctx,o)`, `clearDots()`, `dotPalette` | Batched points: tens of thousands of discs a frame, one path per colour and alpha step | `flushDots`: `rect`, `add`, `alpha` |
| `foamPoints(o)` | foam() as data: every point with its colour, size, alpha, cells, knot and merged-wall flags, to move, thin, recolour or zoom through | `region`, `cells`, `seed`, `samples`, `wall`, `voids`, `merged`, `mergeNear`, `seeds`, `margin` 100, `gridCell`, `precise` |
| `drawFoam(ctx,P,view,o)` | Queues a foamPoints set (then flushDots) | `alpha`, `r`, `thr` (merged walls thin out), `tint(i,ci)` |
| `makeSeeds(region,cells,seed,margin)`, `seedGrid(seeds,cell)`, `near3(G,x,y)`, `toWalls(G,x,y,iters)`, `cellPolys(seeds,box)` | The web's void centres; a fast exact nearest-three lookup; sliding a point onto the nearest wall (an even scatter becoming the web); each void's cell outline | |
| `surveyWedge(o)`, `drawWedge(ctx,Wd,p,o)`, `wedgeEmptiest(Wd,test)` | A redshift-survey slice that draws itself galaxy by galaxy; its emptiest spot | `apex`, `R`, `a0`, `a1`, `fans`, `count`, `cells`, `wall`, `seed`, `size`; draw: `lineA`, `lineW`, `scan` |
| `web3d(o)`, `draw3d(ctx,P,cam,o)` | The cosmic web in 3D for a moving camera: filaments, knots, a veil on the walls, an optional Great Wall | `box`, `cell`, `seed`, `fil`, `tube`, `walls`, `special`, `spCount`; draw: `fog0`, `fog1`, `size`, `gain`, `add`, `ball`, `highlight` |
| `zelField2d(o)`, `drawZel(ctx,Z,D,view,o)`, `zelBin`, `zelEmptiest` | Early-universe ripples growing into the web (Zel'dovich): the afterglow at D = 0, the web by D = 1 | `region`, `spacing`, `seed`, `lmin`, `lmax`, `modes`; draw: `dmax`, `r` |
| `zelCube3d(o)`, `drawZelCube(ctx,Z,D,cam,o)` | The same growth in a simulation cube inside its wire box | `L`, `n`, `seed`, `modes`; cam `yaw`, `pitch`, `dist`, `f`, `cx`, `cy` |
| `milkyBand(ctx,o)` | Our galaxy's band across the sky from inside: glowing stars and dark dust lanes | `x`, `y`, `angle`, `width`, `t` |
| `flowField(o)`, `drawFlowLines(ctx,F,t,view,scale)` | Streamlines of a smooth velocity field with dots gliding along them (cosmic flows) | `vel(x,y)`, `stop(x,y)`, `cols`, `rows`, `origin`, `cell`, `steps`, `step`, `seed` |
| `armPoint(i,seed,x,y,r,arms,rot,tilt)`, `knotLight(...)`, `starBirth(ctx,t,tb,x,y,size,color,steady)` | Points on a galaxy()'s arms; a bright knot; a new star switching on (a flash that settles) | |
| `surveyMap(o)`, `drawOldMap(ctx,M,t,scanX)`, `drawNewMap(ctx,M,t)` | One patch of sky as an old coarse survey map (warm archival cells, a scan line) and as a new map (every galaxy a dot) | `seed`, `cells`, `wall`, `count`, `samples`, `hole` [x,y,r,stretch,edge], `cell` |
| `nightSky(ctx,t,band,oy,ox)` | The night sky from a planet's surface: its galaxy's band of stars and glow | `band` `'earth'`, `'void'` or {a,b,w,glow,base,inBand}; `oy` tilt, `ox` pan |
| `horizonSilhouette(ctx,kind,oy,h0)` | The ground's silhouette: hills and pines (`'earth'`) or a rocky ridge | |
| `observatoryDome(ctx,x,y,w,slit)` | An observatory dome whose slit opens (0..1) onto warm light | |
| `rockyPlanet(ctx,x,y,r,o)` | A small airless rocky world lit from one side; craters fixed on the surface | `theta` (toward the star), `phase` 0 lit .. 1 night side, `seed` |
| `lightRoad(ctx,pt,head,o)` | The long road light travels: a dotted road along pt(k) and a photon with its trail | `dots`, `roadFrom`, `roadTo`, `road`, `color`, `size`, `trail` |
| `voidPatch(ctx,cx,cy,R,o)` | A void seen from far away: a dark heart, a few faint galaxies inside, crowds beyond | `seed`, `n`, `spread`, `sx`, `scale`, `spin`, `t` |
| `oldLightNoise(u,v)`, `oldLightRamp(v)`, `oldLightTexture()` | The cosmic background glow as an illustrative mottled texture (not sky data) | texture is null where there is no pixel canvas |
| `dinosaur(ctx,x,y,h,ang,k,color,flip)` | A long-necked dinosaur silhouette standing on a planet's limb, rising with k | |
| `lattice(ctx,a,o)` | Space as a sheet of galaxies tied by threads, stretched by scale factor a | `cx`, `cy`, `alpha` |
| `deepLayers(ctx,t,cz,o)` | A flight back through shells of galaxies to the old-light wall | `wall` (its opacity) |
| `milkyWay()`, `drawMilkyWay(ctx,v)` | A barred spiral of fixed-size star points that a camera can zoom through down to the Sun | `ox`, `oy`, `scale`, `rot`, `tilt` 0.58, `zoom`, `sunZoom` [2.5, 17] |
| `cityLights(o)`, `drawCityLights(ctx,CL,cam)` | Night-side lights and one town seen from above, whose streets resolve as a camera dives | `x`, `y`, `r`, `lx`, `ly`, `town` {x,y}; cam {x,y,s} |
| `street(ctx,t,o)`, `litWindow(ctx,win)` | A night street of houses under twinkling stars, one lit window with a person looking up; the world runs down into dark ground for a tilt into black | `houses`, `window` {x,y,w,h} |
