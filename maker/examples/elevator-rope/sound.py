import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
from snd import *
D=27.6;s=S(D,11);b=D/56   # 약 122bpm, 살금살금 → 신나게
bass=[[45,45,48,43],[41,41,45,40]];ch=[[57,60,64],[57,60,64],[53,57,60],[55,59,62]]
def on(T): return 2.3<=T<11.7 or T>=13.9
for bar in range(14):
    T0=bar*4*b;c=ch[bar%4];r=[33,33,29,31][bar%4]
    for i,k in((0,0),(1,12),(2,0),(3,7),(3.5,12)):
        if on(T0+i*b): s.add(tone(m(r+12+k),.32,9,(1,.5,.3,.12)),T0+i*b,.19)
    for i in(.5,1.5,2.5,3.5):
        if on(T0+i*b): [s.add(tone(m(k+12),.14,24,(1,.35,.2)),T0+i*b,.045) for k in c]
    for i in(0,2):
        if on(T0+i*b): s.add(kick(),T0+i*b,.32)
    if T0>=13.8:
        for i in(1,3): s.add(s.noise(.13,30),T0+i*b,.08)
        for i,k in enumerate((0,2,1,2)): s.add(tone(m(c[k]+24),.3,11,(1,.2,.05)),T0+(i+.25)*b,.05)
    for i in range(8):
        if on(T0+i*b/2): s.add(s.noise(.03,110),T0+i*b/2,.018)
# 가위 소리
for t in(10.0,10.4,10.8): s.add(s.noise(.04,90),t,.10);s.add(tone(2350,.08,45),t,.05)
for i,t in enumerate((4.5,5.5,6.3,7.1,11.95)): s.add(s.noise(.07,60),t,.26);s.add(tone(1800,.1,40),t-.03,.1);s.add(slide(520-60*i,190,.22),t+.02,.15);s.add(kick(),t+.05,.3)
# 떨어짐과 브레이크
s.add(slide(1100,170,1.25),12.0,.17)
w=s.whoosh()
for i in range(5): s.add(s.whoosh(),11.98+i*.26,.12+.05*i)
n=int(sr*.5);q=np.arange(n)/sr;s.add(np.sign(np.sin(2*np.pi*(1500-900*q)*q))*.4*np.exp(-q*3)+s.noise(.5,4)*.5,12.95,.13)
s.add(clank(),13.4,.42);s.add(kick(),13.4,.7);s.add(s.noise(.35,12,False),13.4,.3)
for t in(2.5,7.25,9.8,13.75,15.95,17.9,20.15,23.35,25.4): s.add(pop(),t,.17)
for t in(.5,5.75,7.6,9.9,14.4,18.5,21.95): s.add(pop(380),t,.17)
for i in range(9): s.add(tone(m(60+i*2),.09,30),15.95+i*.2,.05)
s.add(clank(),17.86,.26);s.add(s.noise(.4,9),17.87,.1)
s.add(s.noise(.07,60),21.45,.24);s.add(clank(),21.62,.2)
for i in range(16): s.add(s.noise(.05,50),21.95+i*.07+.02*(i%3),.05)
for i in range(6): s.add(tone(1568,.22,14,(1,.3,.25)),23.55+i*.28,.055)
for t in(15.62,19.8,23.0): s.add(s.whoosh(),t,.2)
s.add(pop(300),26.35,.34);s.add(ding(),26.4,.13)
for t in(.12,.42): s.add(s.noise(.07,60),t,.3);s.add(slide(600,180,.2),t,.18);s.add(kick(),t+.03,.5)
s.add(slide(1200,260,1.7),.45,.17)
for i in range(8): s.add(s.whoosh(),i*.27,.14+.02*i)
s.add(clank(),2.28,.2)
s.save(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/a.wav')
