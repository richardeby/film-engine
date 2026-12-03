"""Tiny launch check: does Playwright's Chromium start, and what can its canvas do?"""
import site, sys, time
# Run with `python -I` (isolated). Playwright lives in the user site-packages, which -I hides,
# so add exactly that one folder back on purpose.
sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright

HTML = """<!doctype html><html><body style="margin:0;background:#000">
<canvas id="c" width="64" height="64"></canvas>
<script>
const c = document.getElementById('c');
const gl = c.getContext('webgl2', {preserveDrawingBuffer: true});
let info = {webgl2: !!gl};
if (gl) {
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  info.renderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  info.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  info.floatRT = !!gl.getExtension('EXT_color_buffer_float');
  info.halfFloatLinear = !!gl.getExtension('OES_texture_float_linear');
}
window.INFO = info;
</script></body></html>"""

ARGS_SETS = [
    [],
    ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
]

with sync_playwright() as p:
    for args in ARGS_SETS:
        t0 = time.time()
        b = p.chromium.launch(headless=True, args=args)
        pg = b.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
        pg.set_content(HTML)
        info = pg.evaluate("window.INFO")
        print("args", args, "->", info, "version", b.version, "launch+eval %.2fs" % (time.time() - t0))
        b.close()
