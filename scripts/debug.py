"""Debug helper: render one frame and print pixel probes from the GL targets and 2D layers."""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]

JS = """(f) => {
  const ms = window.renderFrame(f);
  const R = window.RENDERER;
  const c = document.getElementById('view');
  const gl = c.getContext('webgl2');
  const px = new Uint8Array(4);
  const out = {ms, probes: {}};
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  for (const [x, y] of [[640, 100], [470, 290], [640, 400], [640, 650], [1100, 250]]) {
    gl.readPixels(x, 720 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); out.probes['final ' + x + ',' + y] = Array.from(px);
  }
  out.err = gl.getError();
  const G = R.gl;
  const fp = new Float32Array(4);
  for (const name of ['scene', 'half', 'q2', 'rays']) {
    const fb = G.fbo[name];
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb.f);
    out['status_' + name] = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    for (const [x, y] of [[640, 100], [470, 290], [640, 400], [640, 650]]) {
      const sx = Math.floor(x * fb.w / 1280), sy = Math.floor((720 - y) * fb.h / 720);
      gl.readPixels(sx, sy, 1, 1, gl.RGBA, gl.FLOAT, fp);
      out.probes[name + ' ' + x + ',' + y] = Array.from(fp).map(v => +v.toFixed(3));
    }
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  out.err2 = gl.getError();
  for (const dbg of [1, 2, 3, 4, 5, 6, 7, 8]) {
    G.pass('final', null, {uDebug: dbg, uRes: [1280, 720]}, { uScene: 'scene', uBloomA: 'q2', uBloomB: 'e2', uRays: 'rays' });
    for (const [x, y] of [[640, 100], [640, 400]]) { gl.readPixels(x, 720 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); out.probes['dbg' + dbg + ' ' + x + ',' + y] = Array.from(px); }
  }
  const pr = G.progs.final;
  out.vals = ['uExposure','uSat','uVignette','uBloomK','uFlare'].map(k => k + '=' + gl.getUniform(pr.p, pr.u[k].loc)).join(' '); out.finalUniforms0 = Object.keys(pr.u).map(k => k + ':' + pr.u[k].type + ':' + pr.u[k].size).join(' ');
  // 2D layers alpha coverage
  for (const n of ['mid', 'refl', 'near', 'fg']) {
    const cv = R.layers[n].canvas; const d = cv.getContext('2d').getImageData(0, 0, 1280, 720).data;
    let cov = 0; for (let i = 3; i < d.length; i += 4 * 97) if (d[i] > 0) cov++;
    out['layer_' + n] = cov;
  }
  return out;
}"""

with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=ARGS)
    pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    logs = []
    pg.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
    pg.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
    pg.goto(URL)
    pg.wait_for_function("window.renderFrame !== undefined")
    print("engine error:", pg.evaluate("window.ENGINE_ERROR"))
    print(pg.evaluate(JS, int(sys.argv[1]) if len(sys.argv) > 1 else 0))
    for l in logs:
        print(l)
    b.close()
