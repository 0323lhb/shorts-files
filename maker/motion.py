"""첫 화면이 얼마나 움직이는지 잰다.  python3 motion.py 영상.mp4 ...   (0~2초 평균이 10% 이상이면 좋다)"""
import subprocess,sys,numpy as np
for f in sys.argv[1:]:
    w,h=108,192
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'fps=10,scale={w}:{h}','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,h,w).astype(np.int16);c=(np.abs(np.diff(a,axis=0))>18).mean((1,2))*100
    print(f"{f.split('/')[-1]}: 0-1s {c[:10].mean():.1f}%  1-2s {c[10:20].mean():.1f}%  first 2s {c[:20].mean():.1f}%  all {c.mean():.1f}%")
