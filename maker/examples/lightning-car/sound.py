import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
from snd import *
D=27.6;s=S(D,29);b=D/60   # 약 130bpm, 단조 추격 → 밝게
def thunder(d=1.9,dec=2.6):
    t=np.arange(int(sr*d))/sr;q=np.cumsum(s.r.normal(size=len(t)));q-=np.convolve(q,np.ones(900)/900,'same');q/=abs(q).max()
    return q*np.exp(-t*dec)*np.minimum(1,t*300)*(1+.5*np.sin(2*np.pi*7*t))
def zap(d=.3):
    t=np.arange(int(sr*d))/sr;return (np.sign(np.sin(2*np.pi*(1700-3600*t)*t))*.35+s.r.normal(size=len(t))*.6)*np.exp(-t*15)
rain=np.convolve(s.r.normal(size=int(sr*D)),np.ones(5)/5,'same');T=np.arange(len(rain))/sr
env=np.where((T<6.4)|((T>=15.6)&(T<27.6)),1,.0);env=np.convolve(env,np.ones(4000)/4000,'same');s.add(rain*env,0,.028)
# 음악: 6.4초부터 가볍게, 10.3초부터 신나게
prog=[(38,(62,65,69)),(34,(58,62,65)),(41,(60,65,69)),(36,(60,64,67))]
def on(t): return t<8.25 or t>=8.9
for bar in range(15):
    T0=bar*4*b;r0,c=prog[bar%4]
    for i,k in((0,0),(.75,0),(1.5,12),(2.5,7),(3.25,12)):
        if on(T0+i*b): s.add(tone(m(r0+k),.26,11,(1,.55,.3,.15)),T0+i*b,.17)
    for i in(0,1,2,3):
        if on(T0+i*b) and T0>1.5: s.add(kick(),T0+i*b,.26)
    if T0>=6.2:
        for i in(.5,1.5,2.5,3.5):
            if on(T0+i*b): [s.add(tone(m(k+12),.13,26,(1,.4,.2)),T0+i*b,.04) for k in c]
    if T0>=10.2:
        for i in(1,3): s.add(s.noise(.12,32),T0+i*b,.075)
        for i,k in enumerate((0,1,2,1,2,1,0,1)): s.add(tone(m(c[k]+24),.2,15,(1,.15,.05)),T0+i*b/2,.042)
# 천둥과 번개
for t,g in((0,.62),(.95,.5),(8.3,.42),(18.15,.55),(25.75,.42)): s.add(zap(),t,.34*g/.5);s.add(thunder(),t+.03,g);s.add(kick(),t,.6)
s.add(thunder(2.4,1.8),22.6,.16)
s.add(slide(900,300,1.0),.35,.10)
for i in range(6): s.add(tone(1046+i*70,.18,16),2.6+i*.27,.04)
s.add(ding(),4.5,.13)
s.add(tone(196,.55,5,(1,.6,.5,.3)),8.5,.24);s.add(tone(147,.6,5,(1,.6,.5,.3)),8.66,.22)
# 전기가 겉으로 도는 소리
n=int(sr*4.4);q=np.arange(n)/sr;s.add((np.sin(2*np.pi*120*q)+.4*np.sin(2*np.pi*240*q))*(.6+.4*np.sin(2*np.pi*9*q))*np.minimum(1,q*3)*np.minimum(1,(4.4-q)*3),10.8,.05)
for i in range(7): s.add(tone(m(62+i*3),.12,24),10.8+i*.13,.06)
for i in range(5): s.add(s.whoosh(),17.45+i*.14,.10)
s.add(slide(380,980,1.0),20.75,.08);s.add(clank(),21.85,.12)
s.add(tone(233,.3,9,(1,.6,.4)),22.4,.17);s.add(tone(196,.35,9,(1,.6,.4)),22.58,.17)
for t in(2.5,4.45,6.6,8.45,10.5,12.6,15.8,18.3,20.5,22.4,24.4): s.add(pop(),t,.16)
for t in(.3,4.55,6.95,12.75,14.15,16.1,17.5): s.add(pop(400),t,.16)
for t in(6.2,10.1,15.4,20.1,24.0): s.add(s.whoosh(),t,.24)
s.add(ding(),25.95,.17)
s.save(os.path.dirname(os.path.abspath(__file__))+'/a.wav')
