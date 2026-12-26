"""장면 그리기.  python3 build.py <편 폴더> stills 0 1.5 3 ...   |   python3 build.py <편 폴더> render [출력이름.mp4]
편 폴더에는 scene.js(DUR과 window.grab 정의)와 a.wav(소리)가 있어야 한다. lib.js와 cta.js는 자동으로 앞에 붙는다."""
import sys,os,base64,subprocess,re
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));ep=os.path.abspath(sys.argv[1]);mode=sys.argv[2]
rd=lambda p:open(p,encoding='utf-8').read()
def page():
    open(ep+'/page.html','w',encoding='utf-8').write('<!doctype html><meta charset=utf-8><body style="margin:0"><canvas id=c width=1080 height=1920></canvas><script>'+rd(H+'/lib.js')+rd(H+'/cta.js')+rd(ep+'/scene.js')+'\nwindow.DURATION=DUR;</script>')
def opened(p):
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+ep+'/page.html');g.evaluate("document.fonts.load(\"900 100px 'Noto Sans CJK KR'\",'가')");return g
def seg(a,z,out):
    with sync_playwright() as p:
        g=opened(p);f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],stdin=subprocess.PIPE)
        for i in range(a,z): f.stdin.write(base64.b64decode(g.evaluate(f'grab({i/30})')))
        f.stdin.close();sys.exit(f.wait())
if mode=='seg': seg(int(sys.argv[3]),int(sys.argv[4]),sys.argv[5])
page()
if mode=='stills':
    with sync_playwright() as p:
        g=opened(p)
        for t in sys.argv[3:]: open(f'{ep}/st_{float(t):05.2f}.jpg','wb').write(base64.b64decode(g.evaluate(f'grab({t})')))
    subprocess.run(f"ffmpeg -v error -y -pattern_type glob -i '{ep}/st_*.jpg' -vf 'scale=300:-1,tile=8x4:padding=6' -frames:v 1 '{ep}/sheet.jpg'",shell=True,check=True)
elif mode=='render':
    with sync_playwright() as p: d=opened(p).evaluate('DURATION')
    n=round(d*30);m=n//2;out=ep+'/'+(sys.argv[3] if len(sys.argv)>3 else 'out.mp4')
    ps=[subprocess.Popen([sys.executable,__file__,ep,'seg',str(a),str(z),f'{ep}/p{i}.mp4']) for i,(a,z) in enumerate(((0,m),(m,n)))]
    if any(q.wait() for q in ps): sys.exit('render failed')
    open(ep+'/l.txt','w').write("file 'p0.mp4'\nfile 'p1.mp4'\n")
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',ep+'/l.txt','-i',ep+'/a.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',ep+'/tmp.mp4'],check=True)
    os.replace(ep+'/tmp.mp4',out);print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames:format=duration,size','-of','compact',out],capture_output=True,text=True).stdout)
