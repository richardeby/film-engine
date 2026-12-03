/* ============================================================================
   THE PAINTED ENGINE — a multiplane gouache style engine (Canvas 2D + WebGL2)
   ----------------------------------------------------------------------------
   A scene is assembled from:
     - a CAMERA (pin-hole, level, multiplane: x right, y up, z forward, water y=0)
     - a LIGHT state (sun direction + a keyframed palette), sampled per frame
     - a WORLD SHADER (sky, cloud decks, far land layers, water, ground) whose
       land shape is a small GLSL hook supplied by the scene
     - 2D PAINT LAYERS drawn in world units each frame:
           mid  : things that stand on/over the water (mirrored into refl)
           refl : the mirror images, distorted by the water shader
           near : beach-standing things in front of the shoreline
           fg   : out-of-focus foreground, blurred (depth of field)
     - a POST chain: bloom, crepuscular rays, flare, tone map, gouache grade,
       paper grain.
   Everything is deterministic: frame N always renders identically.
   ========================================================================== */
(function (global) {
  'use strict';
  const SE = {};

  /* ---------------- deterministic randomness & noise ---------------- */
  SE.rng = function (seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  function hash1(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return s - Math.floor(s); }
  function hash2(x, y) { const s = Math.sin(x * 127.1 + y * 311.7 + 74.7) * 43758.5453123; return s - Math.floor(s); }
  SE.noise1 = function (x) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return hash1(i) * (1 - u) + hash1(i + 1) * u;
  };
  SE.noise2 = function (x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
  };
  SE.fbm1 = function (x, oct) {
    let s = 0, a = 0.5, f = 1, n = 0;
    for (let i = 0; i < (oct || 3); i++) { s += a * SE.noise1(x * f + i * 17.3); n += a; a *= 0.5; f *= 2.03; }
    return s / n;
  };
  SE.snoise1 = (x) => SE.noise1(x) * 2 - 1;
  /* [docks-lab] two word arrays equal? (the renderer's two-renders-agree check) */
  SE.sameWords = function (a, b) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };   // [docks-lab]

  /* ---------------- math helpers ---------------- */
  SE.clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  SE.lerp = (a, b, t) => a + (b - a) * t;
  SE.smooth = (a, b, x) => { const t = SE.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  SE.easeInOut = (t) => 0.5 - 0.5 * Math.cos(Math.PI * SE.clamp(t, 0, 1));

  /* ---------------- colour (sRGB authored, mixed in linear) ---------------- */
  SE.hex = function (h) {
    const v = parseInt(h.replace('#', ''), 16);
    return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
  };
  const s2l = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const l2s = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055);
  SE.toLin = (c) => { if (typeof c === 'string') c = SE.hex(c); return [s2l(c[0]), s2l(c[1]), s2l(c[2])]; };
  SE.toSRGB = (c) => [l2s(c[0]), l2s(c[1]), l2s(c[2])];
  SE.mix = function (a, b, t) { // sRGB in, sRGB out, linear-light mix
    const A = SE.toLin(a), B = SE.toLin(b);
    return SE.toSRGB([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
  };
  SE.scale = (c, k) => SE.toSRGB(SE.toLin(c).map((v) => v * k));
  SE.css = function (c, a) {
    const r = Math.round(SE.clamp(c[0], 0, 1) * 255), g = Math.round(SE.clamp(c[1], 0, 1) * 255), b = Math.round(SE.clamp(c[2], 0, 1) * 255);
    return a === undefined || a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${SE.clamp(a, 0, 1).toFixed(4)})`;
  };

  /* Keyframed palette: keys = [{u, c:{name:'#hex' | [r,g,b]}}], u in 0..1 */
  SE.Palette = function (keys) {
    const conv = keys.map((k) => {
      const c = {};
      for (const n in k.c) c[n] = typeof k.c[n] === 'string' ? SE.hex(k.c[n]) : k.c[n];
      return { u: k.u, c };
    });
    return function at(u) {
      let i = 0;
      while (i < conv.length - 2 && u > conv[i + 1].u) i++;
      const A = conv[i], B = conv[Math.min(i + 1, conv.length - 1)];
      const t = B.u > A.u ? SE.smooth(0, 1, (u - A.u) / (B.u - A.u)) : 0;
      const out = {};
      for (const n in A.c) out[n] = SE.mix(A.c[n], B.c[n] || A.c[n], t);
      return out;
    };
  };

  /* ---------------- multiplane camera ---------------- */
  /* v2: the camera can also turn (yaw about the vertical axis; positive turns the view
     towards +x). It stays level, so verticals stay vertical; "tilt" is done with a lens
     shift (py, the horizon's screen row), which keeps the painted multiplane look. */
  SE.Camera = class {
    constructor(W, H, F, horizonY) { this.W = W; this.H = H; this.F = F; this.px = W / 2; this.py = horizonY; this.x = 0; this.y = 2; this.z = 0; this.yaw = 0; }
    set(x, y, z, yaw) { this.x = x; this.y = y; this.z = z; if (yaw !== undefined) this.yaw = yaw; }
    /* world -> camera space [xc, y, zc] */
    toCam(x, y, z) {
      const dx = x - this.x, dz = z - this.z, c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      return [c * dx - s * dz, y, s * dx + c * dz];
    }
    depthXZ(x, z) { const dx = x - this.x, dz = z - this.z; return Math.max(Math.sin(this.yaw) * dx + Math.cos(this.yaw) * dz, 0.05); }
    depth(z) { return Math.max(z - this.z, 0.05); }   // legacy (yaw = 0 cards)
    /* world -> screen; mirror=true reflects the point in the water plane y=0 */
    p(x, y, z, mirror) {
      const q = this.toCam(x, y, z), k = this.F / Math.max(q[2], 0.05);
      return [this.px + k * q[0], this.py - k * ((mirror ? -y : y) - this.y)];
    }
    /* same, plus camera depth and pixels per metre at that depth */
    pk(x, y, z, mirror) {
      const q = this.toCam(x, y, z), d = Math.max(q[2], 0.05), k = this.F / d;
      return [this.px + k * q[0], this.py - k * ((mirror ? -y : y) - this.y), d, k];
    }
    /* Canvas transform that maps a vertical card at depth z, drawn in world metres
       (y up), onto the screen. With mirror it draws the card's reflection. (yaw = 0 only) */
    card(ctx, z, mirror) {
      const k = this.F / this.depth(z);
      ctx.setTransform(k, 0, 0, mirror ? k : -k, this.px - k * this.x, this.py + k * this.y);
      return k;
    }
    /* billboard card anchored at world (x0, z0): local x is world x relative to x0 */
    cardAt(ctx, x0, z0, mirror) {
      const q = this.toCam(x0, 0, z0), k = this.F / Math.max(q[2], 0.05);
      ctx.setTransform(k, 0, 0, mirror ? k : -k, this.px + k * (q[0] - x0), this.py + k * this.y);
      return k;
    }
    pxPerM(z) { return this.F / this.depth(z); }
    pxPerMXZ(x, z) { return this.F / this.depthXZ(x, z); }
    ground(x, z) { return this.p(x, 0, z, false); }
  };

  /* ---------------- 2D painter toolkit ---------------- */
  const Paint = {};
  /* tapered stroke through points [[x,y],...], width from w0 to w1 (current transform units) */
  Paint.taper = function (ctx, pts, w0, w1) {
    const n = pts.length; if (n < 2) return;
    const L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, n - 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const w = (w0 + (w1 - w0) * (i / (n - 1))) * 0.5;
      L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
    for (let i = 1; i < n; i++) ctx.lineTo(L[i][0], L[i][1]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
    ctx.closePath(); ctx.fill();
  };
  /* quadratic bezier sampled to points */
  Paint.qpts = function (x0, y0, cx, cy, x1, y1, n) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      out.push([a * x0 + b * cx + c * x1, a * y0 + b * cy + c * y1]);
    }
    return out;
  };
  /* Rim-lit gouache fill: the shape is filled with the rim colour, then the
     same shape shifted away from the light covers it with the body colour,
     leaving a crescent of light on the edges that face the sun. */
  Paint.rim = function (ctx, path, body, rim, ox, oy, rimAlpha) {
    ctx.save();
    path(ctx); ctx.clip();
    ctx.fillStyle = body; path(ctx); ctx.fill();
    if (rimAlpha > 0.003) {
      ctx.globalAlpha = rimAlpha; ctx.fillStyle = rim; path(ctx); ctx.fill();
      ctx.globalAlpha = 1; ctx.translate(-ox, -oy); ctx.fillStyle = body; path(ctx); ctx.fill();
    }
    ctx.restore();
  };
  /* soft round blob (radial gradient) in current transform units */
  Paint.blob = function (ctx, x, y, r, rgb, a, hard) {
    if (a <= 0.002 || r <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, SE.css(rgb, a)); g.addColorStop(hard || 0.4, SE.css(rgb, a * 0.6)); g.addColorStop(1, SE.css(rgb, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  };
  /* polygon from projected points */
  Paint.poly = function (ctx, pts) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  };
  SE.Paint = Paint;

  /* ---------------- WebGL2 pipeline ---------------- */
  function compile(gl, type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      const lines = src.split('\n').map((l, i) => (i + 1) + ': ' + l).join('\n');
      throw new Error('shader compile failed: ' + log + '\n' + lines.slice(0, 200));
    }
    return s;
  }
  const VS = `#version 300 es
  in vec2 aPos; out vec2 vUV;
  void main(){ vUV = aPos*0.5+0.5; gl_Position = vec4(aPos,0.0,1.0); }`;

  SE.GL = class {
    constructor(canvas, shaders) {
      const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false, alpha: false });
      if (!gl) throw new Error('WebGL2 unavailable');
      this.gl = gl; this.W = canvas.width; this.H = canvas.height;
      if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('no float render targets');
      gl.getExtension('OES_texture_float_linear');
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      this.progs = {};
      for (const name in shaders) this.progs[name] = this.program(shaders[name]);
      this.tex = {}; this.fbo = {};
      const W = this.W, H = this.H;
      this.target('scene', W, H); this.target('half', W >> 1, H >> 1); this.target('rays', W >> 1, H >> 1);
      this.target('q1', W >> 2, H >> 2); this.target('q2', W >> 2, H >> 2);
      this.target('e1', W >> 3, H >> 3); this.target('e2', W >> 3, H >> 3);
    }
    program(fsrc) {
      const gl = this.gl, p = gl.createProgram();
      gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fsrc));
      gl.bindAttribLocation(p, 0, 'aPos'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link failed: ' + gl.getProgramInfoLog(p));
      const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const nm = info.name.replace(/\[0\]$/, ''); u[nm] = { loc: gl.getUniformLocation(p, info.name), type: info.type, size: info.size }; }
      return { p, u };
    }
    target(name, w, h) {
      const gl = this.gl, t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      this.tex[name] = t; this.fbo[name] = { f, w, h };
    }
    /* upload a 2D canvas as a premultiplied texture (optionally mipmapped for blur) */
    upload(name, canvas, mip) {
      const gl = this.gl;
      let t = this.tex[name];
      if (!t) { t = gl.createTexture(); this.tex[name] = t; }
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    }
    pass(progName, target, uniforms, textures) {
      const gl = this.gl, pr = this.progs[progName];
      if (target) { const fb = this.fbo[target]; gl.bindFramebuffer(gl.FRAMEBUFFER, fb.f); gl.viewport(0, 0, fb.w, fb.h); }
      else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H); }
      gl.useProgram(pr.p);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      let unit = 0;
      for (const nm in textures) {
        if (!pr.u[nm]) continue;
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, this.tex[textures[nm]]);
        gl.uniform1i(pr.u[nm].loc, unit); unit++;
      }
      for (const nm in uniforms) {
        const u = pr.u[nm]; if (!u) continue;
        const v = uniforms[nm];
        switch (u.type) {
          case gl.FLOAT: u.size > 1 ? gl.uniform1fv(u.loc, v) : gl.uniform1f(u.loc, v); break;
          case gl.FLOAT_VEC2: gl.uniform2fv(u.loc, v); break;
          case gl.FLOAT_VEC3: gl.uniform3fv(u.loc, v); break;
          case gl.FLOAT_VEC4: gl.uniform4fv(u.loc, v); break;
          case gl.INT: gl.uniform1i(u.loc, v); break;
        }
      }
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
  };

  /* ---------------- the frame renderer ---------------- */
  SE.Renderer = class {
    constructor(opts) {
      const { canvas, scene } = opts;
      this.scene = scene;
      this.W = canvas.width; this.H = canvas.height;
      this.cam = new SE.Camera(this.W, this.H, scene.focal, scene.horizonY);
      const mk = () => { const c = document.createElement('canvas'); c.width = this.W; c.height = this.H; return c; };
      this.layers = {};
      // 'emit' is the additive light layer of the effects (glows, flash cores: HDR, so they bloom);
      // 'fxA'/'fxB' are scratch canvases for figures and props lit by effect light (engine/fx.js)
      for (const n of ['mid', 'refl', 'near', 'fg', 'fgSharp', 'fgSharp2', 'shadow', 'emit', 'fxA', 'fxB']) { const c = mk(); this.layers[n] = { canvas: c, ctx: c.getContext('2d') }; }
      const shaders = SE.buildShaders(scene.glsl || '');
      this.gl = new SE.GL(canvas, shaders);
      scene.init(this);
    }
    render(frame) {
      /* the very first frame drawn in a fresh page can differ from the same frame drawn later by one
         level on a pixel or two (found with soft effect puffs, the canvas blur in FX.P.mass). In a scene
         with effects that first frame is drawn twice, so it matches any later render. Scenes without
         effects stay as they were: the beach reference frames were captured that way, and one of them
         (t4-carry-slope f30) carries that one-level pixel (port-back 2026-11-25, notes.md) */
      const fxScene = !!(this.scene.effects && this.scene.effects.length);   // [docks-lab]
      if (!this._warmed) { this._warmed = true; if (fxScene) this._draw(frame); }   // [docks-lab] the warm-up calls _draw (was this.render)
      if (!fxScene || this.verify === false) return this._draw(frame);   // [docks-lab] scenes without effects: exactly as before
      /* [docks-lab] the GPU-accelerated 2D canvases sometimes come out wrong in one 8x8 tile (an alpha level or more off;
         [docks-lab] seen in docks-sneak's emit, near and fxA layers, more often when another browser loads the GPU; CPU
         [docks-lab] canvases never do). A frame is accepted only when two renders in a row give the same final image; a
         [docks-lab] bad tile is random, so two matching renders are the clean frame, the image every other render gives. */
      let st = this._draw(frame), a = this._pixels(0);   // [docks-lab]
      for (let i = 0; i < 6; i++) {   // [docks-lab]
        st = this._draw(frame); const b = this._pixels((i + 1) & 1);   // [docks-lab]
        if (SE.sameWords(a, b)) return st;   // [docks-lab]
        a = b; this.retries = (this.retries || 0) + 1;   // [docks-lab] counted for the checks
      }   // [docks-lab]
      return st;   // [docks-lab] six disagreements in a row: give the last render (never seen)
    }   // [docks-lab]
    /* [docks-lab] the final image as 32-bit words (two buffers, reused) */
    _pixels(k) {   // [docks-lab]
      const gl = this.gl.gl;   // [docks-lab]
      if (!this._px) this._px = [new Uint8Array(this.W * this.H * 4), new Uint8Array(this.W * this.H * 4)];   // [docks-lab]
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);   // [docks-lab]
      gl.readPixels(0, 0, this.W, this.H, gl.RGBA, gl.UNSIGNED_BYTE, this._px[k]);   // [docks-lab]
      return new Uint32Array(this._px[k].buffer);   // [docks-lab]
    }   // [docks-lab]
    /* [docks-lab] one render of a frame (the body of the old render) */
    _draw(frame) {   // [docks-lab]
      const sc = this.scene, t = frame / sc.fps;
      const st = sc.frame(t, this.cam);         // camera + light state + uniforms
      for (const n in this.layers) { const L = this.layers[n]; L.ctx.setTransform(1, 0, 0, 1, 0, 0); L.ctx.clearRect(0, 0, this.W, this.H); L.ctx.filter = 'none'; L.ctx.globalAlpha = 1; L.ctx.globalCompositeOperation = 'source-over'; }
      sc.draw(t, this.layers, st, this.cam);
      const G = this.gl;
      G.upload('mid', this.layers.mid.canvas, false);
      G.upload('refl', this.layers.refl.canvas, true);
      G.upload('near', this.layers.near.canvas, false);
      G.upload('fg', this.layers.fg.canvas, false);
      G.upload('emit', this.layers.emit.canvas, false);
      const U = Object.assign({
        uRes: [this.W, this.H], uCam: [this.cam.x, this.cam.y, this.cam.z], uF: this.cam.F, uPP: [this.cam.px, this.cam.py], uTime: st.shaderTime !== undefined ? st.shaderTime : t,
        uYaw: this.cam.yaw,
      }, st.uniforms);
      G.pass('scene', 'scene', U, { uMid: 'mid', uRefl: 'refl', uNear: 'near', uFg: 'fg', uEmit: 'emit' });
      G.pass('bright', 'half', U, { uSrc: 'scene' });
      G.pass('rays', 'rays', U, { uSrc: 'half' });
      G.pass('blur', 'q1', Object.assign({}, U, { uDir: [1, 0], uTexel: [4 / this.W, 4 / this.H] }), { uSrc: 'half' });
      G.pass('blur', 'q2', Object.assign({}, U, { uDir: [0, 1], uTexel: [4 / this.W, 4 / this.H] }), { uSrc: 'q1' });
      G.pass('blur', 'e1', Object.assign({}, U, { uDir: [1, 0], uTexel: [8 / this.W, 8 / this.H] }), { uSrc: 'q2' });
      G.pass('blur', 'e2', Object.assign({}, U, { uDir: [0, 1], uTexel: [8 / this.W, 8 / this.H] }), { uSrc: 'e1' });
      G.pass('final', null, U, { uScene: 'scene', uBloomA: 'q2', uBloomB: 'e2', uRays: 'rays' });
      G.gl.finish();
      return st;
    }
  };

  global.SE = SE;
})(window);
