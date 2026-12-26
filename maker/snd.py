import numpy as np,wave
sr=44100
class S:
    def __init__(s,D,seed): s.D=D;s.n=int(sr*D);s.L=np.zeros(s.n+sr*3);s.r=np.random.default_rng(seed)
    def add(s,x,t,g):
        i=int(t*sr); s.L[i:i+len(x)]+=x[:max(0,len(s.L)-i)]*g
    def save(s,f):
        x=np.tanh(s.L[:s.n]*1.5);x*=.7/abs(x).max();k=int(sr*.25);x[-k:]*=np.linspace(1,0,k)
        w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
    def noise(s,d,dec,hp=True):
        t=np.arange(int(sr*d))/sr;q=s.r.normal(size=len(t));return (np.diff(q,prepend=0) if hp else np.convolve(q,np.ones(9)/9,'same'))*np.exp(-t*dec)
    def whoosh(s):
        t=np.arange(int(sr*.45))/sr;q=np.cumsum(s.r.normal(size=len(t)));q-=np.convolve(q,np.ones(120)/120,'same');q/=abs(q).max();return q*np.sin(np.pi*t/.45)**2
def tone(f,d,dec,h=(1,.35,.12),att=400):
    t=np.arange(int(sr*d))/sr;return sum(a*np.sin(2*np.pi*f*(k+1)*t) for k,a in enumerate(h))*np.exp(-t*dec)*np.minimum(1,t*att)
m=lambda k:440*2**((k-69)/12)
def kick():
    t=np.arange(int(sr*.25))/sr;return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))/2.2))*np.exp(-t*16)
def pop(f=620):
    t=np.arange(int(sr*.12))/sr;return np.sin(2*np.pi*(f*t+f*1.8*t*t))*np.exp(-t*32)
def slide(a,b,d):
    t=np.arange(int(sr*d))/sr;f=a*(b/a)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,t*60)*(1-t/d)
ding=lambda:tone(1318,.9,5,(1,.3,.25))+tone(1976,.9,6,(.6,.1,0))
clank=lambda:tone(310,.7,7,(1,0,.6,0,.5))+tone(523,.7,9,(.7,0,.5))
