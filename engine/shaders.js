/* GLSL for the painted engine (v3). The core keeps the camera ray set-up, the paint-layer
   compositing and the post chain (bloom, light shafts, flare, tone map, grade, paper grain).
   Everything about the place (sky, ground, water, its uniforms) comes from the set module's GLSL,
   which must define setWorld() (see SCENE below and SETS.md). The post chain is driven by uniforms
   the set returns each frame (uExposure, uSat, uBloomK, uVignette, tints, flare ...). */
(function (SE) {
  'use strict';

  const HEAD = `#version 300 es
precision highp float;
in vec2 vUV;
layout(location=0) out vec4 oCol;
uniform vec2 uRes; uniform vec3 uCam; uniform float uF; uniform vec2 uPP; uniform float uTime;
uniform vec3 uSunDir; uniform float uSunRad; uniform vec3 uSunCol; uniform float uSunVis;
uniform vec2 uSunUV;
uniform float uYaw;
vec3 toWorld(vec3 d){ float c = cos(uYaw), s = sin(uYaw); return vec3(c*d.x + s*d.z, d.y, -s*d.x + c*d.z); }
vec3 toCamS(vec3 w){ float c = cos(uYaw), s = sin(uYaw); return vec3(c*w.x - s*w.z, w.y, s*w.x + c*w.z); }
/* screen position (pixels, y down) of a world direction seen in the mirror pass */
vec2 dirToUV(vec3 r){ vec3 rc = toCamS(r); rc.z = max(rc.z, 0.02); return vec2(uPP.x + uF * rc.x / rc.z, uPP.y + uF * rc.y / rc.z) / uRes; }
`;

  const NOISE = `
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
float vnoise1(float x){ float i = floor(x), f = fract(x); float u = f*f*(3.0-2.0*f); return mix(hash11(i), hash11(i+1.0), u); }
vec3 vnoised(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f); vec2 du = 6.0*f*(1.0-f);
  float a = hash12(i), b = hash12(i+vec2(1,0)), c = hash12(i+vec2(0,1)), d = hash12(i+vec2(1,1));
  float k = a-b-c+d;
  return vec3(a + (b-a)*u.x + (c-a)*u.y + k*u.x*u.y, du * (vec2(b-a, c-a) + k*u.yx)); }
const mat2 ROT = mat2(1.6, 1.2, -1.2, 1.6);
float fbm3(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 3; i++){ s += a*vnoise(p); p = ROT*p + 3.1; a *= 0.5; } return s/0.875; }
float fbm5(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a*vnoise(p); p = ROT*p + 3.1; a *= 0.5; } return s/0.96875; }
float fbm1(float x){ return (0.5*vnoise1(x) + 0.25*vnoise1(x*2.03+5.1) + 0.125*vnoise1(x*4.1+1.7) + 0.0625*vnoise1(x*8.3+9.2))/0.9375; }
vec3 s2l(vec3 c){ return mix(c/12.92, pow((c+0.055)/1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 l2s(vec3 c){ c = max(c, 0.0); return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(vec3(0.0031308), c)); }
`;

  /* ------------------------------------------------------------------ */
  /* The world pass. The core owns the ray set-up and the compositing of the 2D paint layers;
     the SET supplies everything about the place as GLSL (see SETS.md):
       vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth)
         dc = view ray in camera space (z = 1), d = the same ray in world space, dn = normalize(d)
         returns the linear colour of sky / ground / water behind the paint layers,
         raySrc = light-shaft source strength (0 if the set has no shafts), depth = metres to the
         surface hit (1e6 for sky). */
  /* Effects (engine/fx.js, effects/*.js): the additive emit layer, up to 8 effect point lights and
     the weather state. Every set can call fxLight() / fxGlint() in its own ground and water shading
     (sets/shore-dawn does, and defines SET_FX_GROUND); a set that doesn't gets the generic
     fallback in main() below. With no effects all of this adds exactly zero. */
  const FXGLSL = `
uniform sampler2D uEmit; uniform float uEmitK;
uniform vec4 uFxL[8];      // xyz world position (m), w radius (m); w <= 0 = off
uniform vec3 uFxC[8];      // linear colour x intensity
uniform vec4 uWx;          // x wet ground, y snow cover, z fog density (1/m), w sky flash
uniform vec3 uFogCol, uFlashCol;
/* summed effect light at a ground point; flatK = how much a flat surface faces each light */
vec3 fxLight(vec3 P3, float flatK){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;          // a pool, not a flood
    float lam = clamp(d.y * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * mix(1.0, 0.3 + 0.7 * lam, flatK);
  }
  return s;
}
/* glints of the effect lights in a mirror-like surface (wet ground, water); r = reflected view ray */
vec3 fxGlint(vec3 P3, vec3 r, float sharp){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dl = length(d);
    float g = pow(max(dot(r, d / dl), 0.0), sharp);
    float f = 1.0 / (1.0 + dl * dl / (L.w * L.w * 9.0));
    s += uFxC[i] * g * f * f;
  }
  return s;
}
`;

  const SCENE = (setGLSL) => HEAD + NOISE + `
uniform sampler2D uMid, uRefl, uNear, uFg;
vec4 texLin(sampler2D s, vec2 uv){ vec4 c = texture(s, uv); if (c.a < 1e-5) return vec4(0.0); return vec4(s2l(c.rgb / c.a) * c.a, c.a); }
${FXGLSL}
${setGLSL}

void main(){
  vec2 sxy = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 dc = vec3((sxy.x - uPP.x) / uF, -(sxy.y - uPP.y) / uF, 1.0);   // camera space
  vec3 d = toWorld(dc);                                                 // world space (y unchanged)
  vec3 dn = normalize(d);
  float raySrc = 0.0, depth = 1e6;
  vec3 col = setWorld(dc, d, dn, raySrc, depth);
#ifndef SET_FX_GROUND
  // generic effect light and weather on the set's ground, for sets that don't shade it themselves
  if (depth < 1e5 && dc.y < 0.0){
    vec3 P3 = uCam + d * depth;
    float lc = max(max(col.r, col.g), col.b);
    if (uWx.y > 0.0){   // snow cover in drifts: the ground's own light, whitened
      float sn = smoothstep(0.62, 0.48, fbm3(P3.xz * vec2(0.45, 0.8) + 7.0) + (1.0 - uWx.y) * 0.55 - 0.25) * clamp(uWx.y * 1.6, 0.0, 1.0);
      col = mix(col, vec3(lc) * vec3(2.0, 2.1, 2.35) + 0.01, sn);
    }
    if (uWx.x > 0.0){   // rain: darker, with the effect lights glinting in it
      col *= 1.0 - 0.3 * uWx.x;
      col += fxGlint(P3, reflect(dn, vec3(0.0, 1.0, 0.0)), 40.0) * uWx.x * 0.8;
    }
    col += (col / max(lc, 1e-4)) * 0.42 * fxLight(P3, 1.0) * 1.6;   // a pool of light in the ground's own hue
  }
#endif
  // weather over the world: the sky flash of lightning, then depth fog
  if (uWx.w > 0.0) col += uFlashCol * uWx.w * (dc.y >= 0.0 ? (0.55 + 0.45 * smoothstep(0.0, 0.3, dc.y)) : 0.2);
  if (uWx.z > 0.0){ float fk = 1.0 - exp(-min(depth, 600.0) * uWx.z); col = mix(col, uFogCol, fk); raySrc *= 1.0 - fk; }
  vec2 uv = sxy / uRes;
  vec4 mid = texLin(uMid, uv);  col = col * (1.0 - mid.a) + mid.rgb;  raySrc *= 1.0 - mid.a;
  vec4 nr = texLin(uNear, uv);  col = col * (1.0 - nr.a) + nr.rgb;    raySrc *= 1.0 - nr.a;
  vec4 fg = texLin(uFg, uv);    col = col * (1.0 - fg.a) + fg.rgb;    raySrc *= 1.0 - fg.a * 0.85;
  // additive light from effects (flash cores, fire glow): HDR, so it blooms
  vec4 em = texLin(uEmit, uv);  col += em.rgb * uEmitK;
  oCol = vec4(col, raySrc);
}
`;

  /* ------------------------------------------------------------------ */
  const BRIGHT = HEAD + NOISE + `
uniform sampler2D uSrc; uniform float uBloomThresh;
void main(){
  vec2 t = 1.0 / vec2(textureSize(uSrc, 0));
  vec4 a = texture(uSrc, vUV + t * vec2(-0.5, -0.5)), b = texture(uSrc, vUV + t * vec2(0.5, -0.5));
  vec4 c = texture(uSrc, vUV + t * vec2(-0.5, 0.5)), d = texture(uSrc, vUV + t * vec2(0.5, 0.5));
  vec4 m = (a + b + c + d) * 0.25;
  float l = max(m.r, max(m.g, m.b));
  vec3 br = m.rgb * smoothstep(uBloomThresh, uBloomThresh * 2.2, l);
  oCol = vec4(br, m.a);
}`;

  const RAYS = HEAD + `
uniform sampler2D uSrc; uniform float uRayLen, uRayDecay;
void main(){
  vec2 uv = vUV;
  vec2 dl = (uv - uSunUV) * (uRayLen / 56.0);
  float acc = 0.0, w = 1.0;
  for (int i = 0; i < 56; i++){ uv -= dl; acc += texture(uSrc, uv).a * w; w *= uRayDecay; }
  oCol = vec4(vec3(acc / 56.0), 1.0);
}`;

  const BLUR = HEAD + `
uniform sampler2D uSrc; uniform vec2 uDir, uTexel;
void main(){
  const float W[5] = float[5](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 s = texture(uSrc, vUV).rgb * W[0];
  for (int i = 1; i < 5; i++){ vec2 o = uDir * uTexel * float(i) * 1.35; s += (texture(uSrc, vUV + o).rgb + texture(uSrc, vUV - o).rgb) * W[i]; }
  oCol = vec4(s, 1.0);
}`;

  const FINAL = HEAD + NOISE + `
uniform sampler2D uScene, uBloomA, uBloomB, uRays;
uniform vec3 uRayCol, uFlareCol, uShadowTint, uHighTint;
uniform float uExposure, uBloomK, uSat, uVignette, uFlare, uDebug;
vec3 tonemap(vec3 x){
  vec3 a = vec3(0.70);
  vec3 hi = a + (1.0 - a) * (1.0 - exp(-(x - a) / (1.0 - a)));
  return mix(x, hi, step(a, x));
}
void main(){
  vec3 c = texture(uScene, vUV).rgb;
  vec3 bl = texture(uBloomA, vUV).rgb * 0.6 + texture(uBloomB, vUV).rgb * 0.55;
  float r = texture(uRays, vUV).r;
  c += bl * uBloomK + r * uRayCol;
  // soft lens ghosts along the sun-centre axis
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 axis = vec2(0.5) - uSunUV;
  vec3 ghc = vec3(0.0);
  const float GK[4] = float[4](0.55, 1.25, 1.6, 2.1);
  const float GR[4] = float[4](0.035, 0.07, 0.025, 0.12);
  const float GA[4] = float[4](0.5, 0.25, 0.4, 0.12);
  for (int i = 0; i < 4; i++){
    vec2 p = uSunUV + axis * GK[i];
    float dd = length((vUV - p) * asp);
    float g = (1.0 - smoothstep(GR[i] * 0.55, GR[i], dd)) * GA[i];
    ghc += g * mix(uFlareCol, uFlareCol.bgr, float(i) * 0.3);
  }
  vec3 D4 = c;
  c += ghc * uFlare * uSunVis;
  vec3 D5 = c;
  c *= uExposure;
  c = tonemap(c);
  vec3 D6 = c;
  vec3 s = l2s(c);
  vec3 D7 = s;
  float l = dot(s, vec3(0.299, 0.587, 0.114));
  s = mix(s, s * uShadowTint, (1.0 - smoothstep(0.05, 0.55, l)) * 0.35);
  s = mix(s, s * uHighTint, smoothstep(0.55, 1.0, l) * 0.25);
  s = mix(vec3(l), s, uSat);
  vec3 D8 = s;
  vec2 q = (vUV - 0.5) * asp;
  s *= 1.0 - uVignette * smoothstep(0.38, 1.1, length(q));
  if (uDebug > 3.5) { oCol = vec4(uDebug > 7.5 ? D8 : uDebug > 6.5 ? D7 : uDebug > 5.5 ? D6 : uDebug > 4.5 ? D5 : D4, 1.0); return; }
  vec2 px = gl_FragCoord.xy;
  float paper = vnoise(px * 0.47) * 0.55 + vnoise(px * 1.31 + 7.0) * 0.45;
  float fib = vnoise(vec2(px.x * 0.06 + px.y * 0.02, px.y * 0.9));
  float gr = hash12(px + fract(uTime * 7.13) * 517.0) + hash12(px * 1.7 + fract(uTime * 3.7) * 97.0);
  s += (paper - 0.5) * 0.026 + (fib - 0.5) * 0.010 + (gr - 1.0) * 0.012;
  oCol = vec4(clamp(s, 0.0, 1.0), 1.0);
  if (uDebug > 0.5) oCol = vec4(uDebug > 2.5 ? vec3(r) : uDebug > 1.5 ? bl : texture(uScene, vUV).rgb, 1.0);
}`;

  SE.buildShaders = function (setGLSL) {
    return { scene: SCENE(setGLSL), bright: BRIGHT, rays: RAYS, blur: BLUR, final: FINAL };
  };
})(window.SE);
