import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
from snd import *
D=27.6;s=S(D,21);b=60/124  # 통통 튀는 마림바 + 핑거스냅, 실험 직전엔 비워서 긴장
def mar(k,d=.5): return tone(m(k),d,9,(1,.02,.02,.28))
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];ri=[0,1.5,2,3,3.5]
mute=lambda T:8.4<T<10.3
bars=int(D/(4*b))+1
for i in range(bars):
    T=i*4*b;c=prog[i%4]
    for q in(0,2):
        if not mute(T+q*b): s.add(tone(m(c[0]-12),.5,6,(1,.5,.15)),T+q*b,.2)
    for j,q in enumerate(ri):
        if not mute(T+q*b): s.add(mar(c[(j*2+i)%3]+(12 if j%2 else 24)),T+q*b,.085)
    for q in(1,3):
        if not mute(T+q*b): s.add(s.noise(.06,70),T+q*b,.07)
    for q in np.arange(0,4,.5):
        if not mute(T+q*b): s.add(s.noise(.025,160),T+q*b,.018)
me=[3.1,5.5,10.35,11.3,15,19.6,24,25.4];co=[1.7,4.3,7.5,13,16.7,21.4]
for t in me: s.add(pop(760),t,.2);s.add(tone(1175,.12,28,(1,)),t+.05,.06)
for t in co: s.add(pop(430),t,.2);s.add(tone(784,.18,18,(1,.2)),t+.04,.08)
for t in co:
    for k in range(3): s.add(tone(1500,.03,120,(1,)),t-.55+k*.17,.045)
for k in range(7): s.add(s.noise(.07,40),.05+k*.19,.09)          # 봉지 부스럭
s.add(slide(500,220,.35),.25,.12)
for i,k in enumerate((79,84,88)): s.add(mar(k),4.35+i*.09,.12)   # 질소 뿅
for k in range(9): s.add(tone(110+k*7,.09,26,(1,.6,.3)),8.45+k*.12,.10+.012*k)  # 긴장
s.add(slide(1100,260,.32),9.24,.13)
s.add(kick(),9.55,.95);s.add(clank(),9.55,.10);s.add(s.noise(.35,11,False),9.55,.5)
for k in range(8): s.add(s.noise(.05,60),9.58+k*.045,.16)        # 와그작
s.add(slide(240,620,.22),9.6,.12)
for i,k in enumerate((72,76,79)): s.add(mar(k),13.05+i*.08,.12)
for t in(13.98,15.14): s.add(slide(240,420,.16),t,.10)
s.add(slide(620,240,1.1),17.15,.05)
s.add(ding(),21.95,.15)
for k in range(10): s.add(tone(900+k*45,.04,90,(1,)),21.5+k*.05,.05)
for t in(7.92,12.67,16.47,21.17,24.72): s.add(s.whoosh(),t,.24)
for i,k in enumerate((76,79,84,88)): s.add(mar(k),25.35+i*.08,.09)
for t in(11.72,): s.add(s.whoosh(),t-.05,.16)
for i,k in enumerate((84,91)): s.add(mar(k),11.8+i*.1,.13)
s.add(pop(300),26.25,.32);s.add(s.noise(.03,150),26.25,.16)
for i,k in enumerate((79,84,88,91)): s.add(mar(k),26.33+i*.07,.12)
for i in range(22): s.add(s.noise(.05,48),.02+i*.052,.10+.05*(i%2))
for t in(.0,.37,.74): s.add(kick(),t,.4)
s.add(s.whoosh(),1.1,.26)
s.save(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/a.wav')
