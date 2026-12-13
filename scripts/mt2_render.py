"""Round 2 output routing; reuse the unchanged round 1 renderer and backend."""
import mt_render
mt_render.OUT = mt_render.ROOT.parent / 'kitredo' / 'mt2'
if __name__ == '__main__':
    mt_render.main()
