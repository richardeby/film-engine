"""Render EXPLAIN.Renderer SVG frames with installed GIMP librsvg/Cairo, no browser.
Usage: python -B scripts/mt_render.py transform|zoom|compare [stills]
Streams BGRA to installed ffmpeg; retains 12 evenly spaced PNGs and SVGs.
"""
from pathlib import Path
import ctypes as C
import hashlib, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT.parent/'kitredo'/'mt1'
DLL=Path('C:/Program Files/GIMP 3/bin')
dll_directory=os.add_dll_directory(str(DLL))
rsvg=C.CDLL(str(DLL/'librsvg-2-2.dll'))
cairo=C.CDLL(str(DLL/'libcairo-2.dll'))
gobject=C.CDLL(str(DLL/'libgobject-2.0-0.dll'))
def bind(lib,name,args,result):
    fn=getattr(lib,name);fn.argtypes=args;fn.restype=result;return fn
ptr=C.c_void_p
new=bind(rsvg,'rsvg_handle_new_from_data',[C.c_char_p,C.c_size_t,ptr],ptr)
paint=bind(rsvg,'rsvg_handle_render_cairo',[ptr,ptr],C.c_int)
surface_new=bind(cairo,'cairo_image_surface_create',[C.c_int,C.c_int,C.c_int],ptr)
context_new=bind(cairo,'cairo_create',[ptr],ptr)
data=bind(cairo,'cairo_image_surface_get_data',[ptr],ptr)
flush=bind(cairo,'cairo_surface_flush',[ptr],None)
destroy=bind(cairo,'cairo_destroy',[ptr],None)
surface_destroy=bind(cairo,'cairo_surface_destroy',[ptr],None)
unref=bind(gobject,'g_object_unref',[ptr],None)
def raster(svg):
    encoded=svg.encode();handle=new(encoded,len(encoded),None)
    if not handle:raise RuntimeError('Invalid SVG')
    surface=surface_new(0,1280,720);ctx=context_new(surface)
    try:
        if not paint(handle,ctx):raise RuntimeError('SVG raster failed')
        flush(surface);return C.string_at(data(surface),1280*720*4)
    finally:destroy(ctx);surface_destroy(surface);unref(handle)

def main():
    name=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else 'all'
    target=OUT/(name+'.mp4')
    sample_dir=OUT/(name+'-'+mode+'-samples')
    if mode=='all' and target.exists():raise RuntimeError('Preserve existing video; use a new output name')
    if sample_dir.exists() and any(sample_dir.iterdir()):raise RuntimeError('Preserve existing samples; choose a new stills revision')
    sample_dir.mkdir(parents=True,exist_ok=True)
    samples=[round(i*383/11) for i in range(12)];images=[];opening=[]
    proc=subprocess.Popen(['node',str(ROOT/'scripts/mt_render.cjs'),name,'stills' if mode!='all' else 'all'],stdout=subprocess.PIPE,cwd=ROOT)
    video=None
    if mode=='all':
        video=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','bgra','-s','1280x720','-r','24','-i','pipe:0','-an','-c:v','libx264','-threads','2','-preset','medium','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],stdin=subprocess.PIPE)
    count=0
    try:
        for line in proc.stdout:
            record=json.loads(line);f=record['frame'];pixels=raster(record['svg'])
            if video:video.stdin.write(pixels)
            if f<24:opening.append({'frame':f,'sha256':hashlib.sha256(pixels).hexdigest()})
            if f in samples:
                im=Image.frombytes('RGBA',(1280,720),pixels,'raw','BGRA').convert('RGB')
                im.save(sample_dir/f'f{f:04d}.png');(sample_dir/f'f{f:04d}.svg').write_text(record['svg'],encoding='utf-8');images.append((f,im))
            count+=1
            if count%48==0:print(name,count,flush=True)
        if proc.wait()!=0:raise RuntimeError('JS renderer failed')
    except BaseException:
        proc.terminate();proc.wait()
        if video:video.terminate();video.wait()
        raise
    finally:
        if video:video.stdin.close()
    if video and video.wait()!=0:raise RuntimeError('ffmpeg failed')
    sheet=Image.new('RGB',(1920,4*390),'#070b24');d=ImageDraw.Draw(sheet)
    font=ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf',22)
    for i,(f,im) in enumerate(images):
        x=i%3*640;y=i//3*390;sheet.paste(im.resize((640,360),Image.Resampling.LANCZOS),(x,y+30));d.text((x+14,y+3),f'{f/24:.2f} s  /  frame {f}',font=font,fill='#b4c2f0')
    sheet.save(OUT/(name+('-strip.png' if mode=='all' else '-'+mode+'-strip.png')))
    (OUT/(name+'-'+mode+'-render.json')).write_text(json.dumps({'frames':count,'renderer':'EXPLAIN.Renderer + offline-svg-canvas + installed librsvg/Cairo','firstSecond':opening,'firstSecondIdentical':len(set(r['sha256'] for r in opening))==1,'samples':samples},indent=2))
    print(name,'finished',count,flush=True)
if __name__=='__main__':main()
