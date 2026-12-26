import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
from snd import *
s=S(26.7,5);b=24.5/44  # 약 108bpm, 단조 펑크
bass=[38,38,41,43,45,43,41,36];ch=[[62,65,69],[62,65,69],[58,62,65],[60,64,67]]
for bar in range(12):
    T=bar*4*b;c=ch[bar%4];r=[38,38,34,36][bar%4]
    for i,k in((0,0),(.75,0),(1.5,12),(2.5,0),(3,7),(3.5,10)): s.add(tone(m(r+k),.4,7,(1,.6,.35,.15)),T+i*b,.2)
    for i in(1,1.5,2.75,3.5): [s.add(tone(m(k+12),.18,18,(1,.5,.4,.2)),T+i*b,.05) for k in c]
    for i in(0,1.75,2.5): s.add(kick(),T+i*b,.36)
    for i in(1,3): s.add(s.noise(.16,26),T+i*b,.09)
    for i in range(8): s.add(s.noise(.05,85),T+i*b/2,.022)
for t in(2.8,4.7,6.6,10.1,12.4,15.2,17.3,19.5,22.1): s.add(pop(),t,.2)
for t in(.4,8.6,13.8,15.5,17.5,20.1,22.4): s.add(pop(380),t,.2)
for t in(2.45,9.75,14.85,19.15): s.add(s.whoosh(),t,.24)
for t in(5.05,5.5,5.95): s.add(clank(),t,.1)
s.add(slide(1200,140,.6),8.1,.17);s.add(s.noise(.5,9,False),8.7,.35);s.add(clank(),13.72,.22);s.add(kick(),13.72,.5)
for i in range(16): s.add(clank(),15.1+i*.26,.025)
s.add(s.whoosh(),24.45,.2);s.add(clank(),24.8,.12);s.add(pop(300),25.75,.34);s.add(s.noise(.03,150),25.75,.15)
for i,k in enumerate((74,77,81,86)): s.add(tone(m(k),.5,7),25.84+i*.07,.1)
s.save(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/a.wav')
