"""썸네일 그리기.  python3 thumb.py <편 폴더> <저장할.jpg>
편 폴더에 scene.js와 thumb.js(function thumb(){...}, 1080x1920 좌표)가 있어야 한다. 2160x3840으로 저장된다."""
import sys,os,base64
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));ep=os.path.abspath(sys.argv[1]);rd=lambda p:open(p,encoding='utf-8').read()
open(ep+'/page.html','w',encoding='utf-8').write('<!doctype html><meta charset=utf-8><body style="margin:0"><canvas id=c width=2160 height=3840></canvas><script>'+''.join(rd(f)+'\n' for f in(H+'/lib.js',H+'/cta.js',ep+'/scene.js',ep+'/thumb.js'))+'</script>')
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+ep+'/page.html');g.evaluate("document.fonts.load(\"900 100px 'Noto Sans CJK KR'\",'가')")
    open(sys.argv[2],'wb').write(base64.b64decode(g.evaluate("(()=>{x.setTransform(2,0,0,2,0,0);thumb();return c.toDataURL('image/jpeg',.9).slice(23)})()")))
