const PAN='#F3F0FB',BAGC='#17A38B',DUR=27.6;
// ---------- 채팅 ----------
const M=[
 {s:2,t:-3,l:['상담원이 연결됐습니다']},
 {s:1,t:-2,l:['저기요!!']},
 {s:1,t:-1,l:['봉지 *반*이 비었는데요?!']},
 {s:0,t:1.7,l:['그거 빈 거 *아니에요*']},
 {s:1,t:3.1,l:['그럼 뭔데요']},
 {s:0,t:4.3,l:['*질소*요']},
 {s:1,t:5.5,l:['과자를 샀는데','왜 *질소*가 와요?']},
 {s:0,t:7.5,l:['그럼 한번 *빼* 볼까요?']},
 {s:1,t:10.35,l:['헉']},
 {s:1,t:11.3,l:['과자가 *가루* 됐어요']},
 {s:0,t:13,l:['질소가 *에어백*이거든요']},
 {s:1,t:15,l:['그냥 *공기*는 안 돼요?']},
 {s:0,t:16.7,l:['*습기*엔 눅눅해지고','*산소*엔 맛이 변해요']},
 {s:1,t:19.6,l:['그럼 질소를','*잔뜩* 넣겠네요?']},
 {s:0,t:21.4,l:['아뇨, 빈 공간은','*법으로 35%까지*만']},
 {s:1,t:24,l:['오 *법*까지 있어요?']},
 {s:1,t:25.4,l:['다음엔 뭐 *따지지*']}];
const FZ=64,LH=80;
function parts(ln){return ln.split('*')}
function lw(ln){x.font=`900 ${FZ}px ${F}`;return parts(ln).reduce((s,q)=>s+x.measureText(q).width,0)}
function chat(t){
 x.fillStyle='rgba(30,27,58,.18)';rr(40,346,1000,664,48);x.fill();rr(40,334,1000,664,48);fs(PAN,INK,11);
 x.save();rr(46,340,988,652,42);x.clip();
 // 말풍선 (아래에서 위로 쌓기)
 let y=972;const L=M.filter(m=>t>=(m.s?m.t:m.t-.65));
 for(let i=L.length-1;i>=0;i--){const m=L[i];if(m.s===2){y-=92;if(y>330){rr(330,y,420,64,32);x.fillStyle='#E1DCF2';x.fill();txt(m.l[0],540,y+34,36,'#6A6590')}continue}const typing=!m.s&&t<m.t,t0=m.s?m.t:m.t-.65;const g=m.t<0?1:eo(P(t,t0,.2)),mm=m.s?1:(typing?0:eo(P(t,m.t,.18)));
  const h1=52+LH,hf=52+LH*m.l.length,h=(m.s?hf:lp(h1,hf,mm));y-=(h+20)*g;const top=y;if(top>990||top+h<330)continue;
  const pw=Math.max(...m.l.map(lw))+76,w=m.s?pw:lp(200,pw,mm);const p=m.t<0?1:bk(P(t,m.s?m.t:(typing?t0:m.t),.26));const sc=m.s?p:(typing?p:lp(.92,1,p));
  const ax=m.s?906:170;x.save();x.translate(ax,top+h/2);x.scale(sc,sc);x.translate(-ax,-top-h/2);const l=m.s?ax-w:ax;
  x.beginPath();if(m.s){x.moveTo(ax-34,top+16);x.lineTo(ax+26,top+10);x.lineTo(ax-8,top+56)}else{x.moveTo(ax+34,top+16);x.lineTo(ax-26,top+10);x.lineTo(ax+8,top+56)}x.closePath();const col=m.s?CORAL:'#fff';fs(col,INK,14);
  rr(l,top,w,h,40);fs(col,INK,8);x.beginPath();if(m.s){x.moveTo(ax-34,top+18);x.lineTo(ax+18,top+13);x.lineTo(ax-10,top+50)}else{x.moveTo(ax+34,top+18);x.lineTo(ax-18,top+13);x.lineTo(ax+10,top+50)}x.closePath();x.fillStyle=col;x.fill();
  if(typing){for(let k=0;k<3;k++){x.beginPath();x.arc(l+56+k*44,top+h/2-Math.max(0,Math.sin(t*11-k*.9))*16,13,0,7);x.fillStyle='#8E9AB5';x.fill()}}
  else{x.save();rr(l+4,top+4,w-8,h-8,36);x.clip();x.globalAlpha=m.s?1:cl(mm*1.6);m.l.forEach((ln,j)=>{let k=l+38;parts(ln).forEach((q,z)=>{txt(q,k,top+26+LH/2+j*LH+4,FZ,z%2?(m.s?SUN:'#E0401F'):(m.s?'#fff':INK),'left');k+=x.measureText(q).width})});x.restore()}
  x.restore();
  if(!m.s){x.beginPath();x.arc(98,top+46,38,0,7);fs(SUN,INK,7);chip(98,46+top,24,.3)}
  else{face(976,top+50)}
 }
 // 머리글
 x.fillStyle='#fff';x.fillRect(46,340,988,98);x.fillStyle=INK;x.fillRect(46,436,988,7);x.beginPath();x.arc(108,389,33,0,7);fs(SUN,INK,7);chip(108,389,21,.3);
 txt('아무개제과 고객센터',162,392,48,INK,'left');rr(808,360,196,60,30);x.fillStyle='#E4E0F3';x.fill();txt('가상 대화',906,392,38,'#5B5680');
 x.restore();rr(40,334,1000,664,48);fs(null,INK,11)}
function face(a,b){x.save();x.translate(a,b);x.beginPath();x.moveTo(0,-34);x.lineTo(0,-44);x.quadraticCurveTo(12,-50,8,-62);x.strokeStyle=INK;x.lineWidth=10;x.lineCap='round';x.stroke();rr(-34,-36,68,72,22);fs(CORAL,INK,7);for(const q of[-13,13]){x.beginPath();x.arc(q,-4,10,0,7);fs('#fff',INK,4);x.beginPath();x.arc(q-3,-3,4.5,0,7);x.fillStyle=INK;x.fill()}x.restore()}
// ---------- 과자 ----------
function chip(a,b,r,ro,col='#FFD45E',lnw=6){x.save();x.translate(a,b);x.rotate(ro);const sd=Math.abs(Math.round(a*.7+r));x.beginPath();for(let k=0;k<=18;k++){const an=k/18*6.2832,w=1+.07*Math.sin(an*3+sd)+.05*Math.sin(an*5+sd*2),px=Math.cos(an)*r*w,py=Math.sin(an)*r*.72*w+Math.cos(an*2)*r*.12;k?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();
 const g=x.createRadialGradient(0,-r*.1,r*.1,0,0,r*1.05);g.addColorStop(0,'#FFE48A');g.addColorStop(.7,col);g.addColorStop(1,'#E79A2E');fs(g,INK,Math.min(lnw,r*.26));
 if(r>16){x.strokeStyle='rgba(196,116,24,.55)';x.lineWidth=Math.max(2,r*.08);x.lineCap='round';for(const q of[-.42,-.08,.26]){x.beginPath();x.moveTo(-r*.6,r*(q+.1));x.quadraticCurveTo(0,r*(q-.16),r*.6,r*(q+.1));x.stroke()}x.fillStyle='rgba(150,80,20,.6)';for(const q of[[.42,-.2],[-.36,.28],[.1,.36]]){x.beginPath();x.arc(q[0]*r,q[1]*r,r*.06,0,7);x.fill()}}x.restore()}
function crumb(a,b,r,i){x.save();x.translate(a,b);x.rotate(R(i)*6);x.beginPath();x.moveTo(-r,-r*.4);x.lineTo(r*.2,-r);x.lineTo(r,r*.1);x.lineTo(-r*.1,r*.8);x.closePath();fs('#FFC23D',INK,4);x.restore()}
function body(p,k=1){const w=lp(112,150,p)*k,h=172*k,o=lp(-26,20,p)*k;x.beginPath();x.moveTo(-w+10,-h);x.bezierCurveTo(-w-o,-h*.5,-w-o,h*.5,-w+10,h);x.lineTo(w-10,h);x.bezierCurveTo(w+o,h*.5,w+o,-h*.5,w-10,-h);x.closePath()}
const WT=-84,WB=150,WH=WB-WT; // 투명 창 위아래
function crimp(yy,p,d){const w=lp(112,150,p)-6;x.beginPath();x.moveTo(-w,yy);x.lineTo(-w,yy+d*40);for(let i=0;i<=14;i++)x.lineTo(-w+w*2*i/14,yy+d*(i%2?52:38));x.lineTo(w,yy);x.closePath();fs('#C93A22',INK,9);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=5;x.lineCap='round';for(let i=1;i<12;i++){const q=-w+w*2*i/12;x.beginPath();x.moveTo(q,yy+d*8);x.lineTo(q,yy+d*30);x.stroke()}}
function logo(y,z){x.save();x.translate(0,y);x.rotate(-.05);x.font=`900 ${z}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=z*.3;x.strokeText('감자칩',0,3);x.fillStyle=SUN;x.fillText('감자칩',0,0);x.restore()}
function bag(a,b,s,ro,o={}){const p=o.puff??1;x.save();x.translate(a,b);x.rotate(ro);x.scale(s*(o.sx??1),s*(o.sy??1));crimp(168,p,1);if(!o.open)crimp(-168,p,-1);
 body(p);fs('#F0452C',INK,11);x.save();body(p);x.clip();x.fillStyle='#FF7A55';x.beginPath();x.moveTo(-180,-172);x.lineTo(-96,-172);x.lineTo(-150,180);x.lineTo(-200,180);x.fill();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(118,-20,15,120,.06,0,7);x.fill();x.restore();
 if(o.fill!=null){logo(-127,62);
  const wp=()=>{x.beginPath();x.moveTo(-112,WT);for(let i=1;i<=8;i++)x.lineTo(-112+28*i,WT+(i%2?9:0));x.bezierCurveTo(134,-30,134,96,112,WB);for(let i=7;i>=0;i--)x.lineTo(-112+28*i,WB-(i%2?9:0));x.bezierCurveTo(-134,96,-134,-30,-112,WT);x.closePath()};
  x.save();wp();x.fillStyle='#FFFDF6';x.fill();x.clip();const ly=WB-WH*o.fill,rw=[];for(let yy=WB-8;yy>ly+12;yy-=30)rw.push(yy);rw.reverse().forEach((yy,i)=>{for(let k=0;k<5;k++){const id=i*7+k;const j=(o.jump||0)*Math.abs(Math.sin(o.t*17+id*1.7))*(1-i/rw.length)*46;chip(-116+k*58+(i%2)*24+R(id)*12-6,yy+R(id+50)*10-5-j,39,R(id+9)*2.4-1.2,'#FFD45E',7)}});if(o.inner)o.inner(ly);x.restore();wp();fs(null,INK,8)}
 else{if(o.crumple){x.strokeStyle='rgba(30,27,58,.45)';x.lineWidth=7;for(const q of[[-60,-90,-10,-40],[50,-110,20,-50],[-70,60,-20,30],[64,80,14,40],[-20,120,10,80]]){x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()}}
  logo(-72,68);for(const q of[[-52,46,46,-.5],[46,40,48,.4],[-4,86,50,-.1]])chip(q[0]*lp(.8,1,p),q[1],q[2],q[3],'#FFD45E',7)}
 x.restore()}
function n2(a,b,r,s='질소'){x.beginPath();x.arc(a,b,r,0,7);fs('#CDEBFA',INK,6);x.beginPath();x.arc(a-r*.35,b-r*.4,r*.2,0,7);x.fillStyle='#fff';x.fill();txt(s,a,b+3,r*.72,INK)}
// ---------- 무대 ----------
function floor(bg,fl,t,dots=1){x.fillStyle=bg;x.fillRect(0,0,1080,1920);if(dots){x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++)for(let j=0;j<14;j++){x.beginPath();x.arc(((i*150+(j%2)*75+t*22)%1200)-60,j*150-20,13,0,7);x.fill()}}x.fillStyle=fl;x.fillRect(0,1500,1080,420);x.fillStyle=INK;x.fillRect(0,1494,1080,11)}
function shade(a,w,b=1508){x.beginPath();x.ellipse(a,b,w,15,0,0,7);x.fillStyle='rgba(30,27,58,.22)';x.fill()}
const ZO=1.15;
function sA(t){floor('#FFD98A','#E8A94C',t);const z=io(P(t,ZO,.42)),big=1-z,sh=t<ZO?Math.sin(t*34)*.16:Math.sin(t*3)*.02,bx=lp(560,720,z)+(t<ZO?Math.sin(t*41)*26:0),by=lp(1010,1268,z)+(t<ZO?Math.abs(Math.sin(t*17))*-46:0),bs=lp(2.25,1.1,z);
 if(big>0){x.save();x.globalAlpha=big;x.translate(560,1010);x.rotate(t*.9);for(let i=0;i<12;i++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(0,0);x.lineTo(1700,-210);x.lineTo(1700,210);x.closePath();x.fillStyle='rgba(255,255,255,.42)';x.fill()}x.restore()}
 shade(lp(210,270,z),150);shade(bx,lp(330,190,z));const gas=P(t,4.35,.35);
 bag(bx,by,bs,sh,{fill:lp(.4,.47,z),t,jump:t<ZO?.55:t<1.9?.35:.2,open:0,inner:ly=>{if(gas<=0){const k=1+.1*Math.sin(t*14)*(t<ZO?1.6:.7);x.save();x.translate(0,lp(-36,-24,z));x.scale(k,k);txt('텅~',0,0,84,CORAL);x.restore()}else [[-78,-46,32],[4,-34,34],[80,-50,31],[-38,14,28],[50,12,28]].forEach((q,i)=>{const p=bk(P(t,4.35+i*.09,.3));if(p>0)n2(q[0]+Math.sin(t*2+i)*6,q[1]+Math.sin(t*3+i*2)*6,q[2]*p)})}});
 if(t<ZO+.3)for(let i=0;i<9;i++){const u=(t*1.5+R(i))%1,sx=R(i+20)>.5?1:-1;x.globalAlpha=(1-u)*big;chip(560+sx*(330+u*260),980+(R(i+5)-.5)*700-u*160,34+R(i)*14,t*6+i);x.globalAlpha=1}
 mood=t<1.9?'o':T(t,4.3,5.4)?'o':'';mascot(lp(190,265,z),lp(1420,1345,z),lp(1.5,1.26,z),t,[.8,t<3?-.5:-.5],t<ZO?.6+.4*Math.sin(t*30):P(t,5.5,.25)*(1-P(t,7.2,.3)));bub(t,-.5,1.12,'반이 비었는데?!',640,1560,335,1475)}
const DROP=9.55;
function weight(a,b){x.save();x.translate(a,b);x.beginPath();x.arc(0,-92,34,Math.PI,0);x.strokeStyle=INK;x.lineWidth=34;x.stroke();x.strokeStyle='#6E7596';x.lineWidth=16;x.stroke();x.beginPath();x.moveTo(-92,-84);x.lineTo(92,-84);x.lineTo(124,40);x.lineTo(-124,40);x.closePath();fs('#565D80',INK,10);txt('쿵!',0,-20,70,'#fff');x.restore()}
function sB(t){floor('#BFE9FB','#86BEDB',t,0);const pd=t-DROP;const imp=pd>=0?Math.exp(-pd*7):0;x.save();if(pd>0&&pd<.4)x.translate(0,Math.sin(pd*70)*14*(1-pd/.4));shade(300,190);shade(745,190);
 const fall=cl(1-Math.max(0,-pd)/.3),wy=lp(700,0,fall*fall);
 // 있음: 튕김 / 없음: 납작
 const sq=pd>=0?1-.34*imp*Math.cos(pd*16):1;bag(300,1500-207*.92*sq+4,.92,0,{puff:1,sy:sq,sx:1+(1-sq)*.35,...(t>10.95?{fill:.62,t}:{})});
 const fl=pd>=0?.42:.9;bag(745,1500-207*.92*fl+4,.92,0,{puff:pd>=0?.25:.12,sy:fl,sx:pd>=0?1.18:1,crumple:1});
 if(t>8.9){const off=pd<0?-wy:0;const up=pd>=0?Math.abs(Math.sin(cl(pd/.75)*Math.PI))*150:0;const away=eo(P(t,DROP+.85,.45));if(pd<0){weight(300,1040+off*.6);weight(745,1040+off*.6)}
  else{const topA=1500-414*.92*sq-44;if(away<1){weight(300-620*away,topA-up);}weight(745+640*away,1500-414*.92*fl-46)}}
 if(pd>=0&&pd<.8)for(let i=0;i<18;i++){const an=-Math.PI*(.05+.9*R(i)),v=260+R(i+30)*330;crumb(745+Math.cos(an)*v*pd*1.5,1400+Math.sin(an)*v*pd*1.6+900*pd*pd,14+R(i+3)*12,i)}
 const op=P(t,10.95,.3);if(op>0){const k=bk(op);x.save();x.translate(745,1300);x.scale(k,k);for(let i=0;i<22;i++)crumb((R(i)-.5)*270,-Math.pow(R(i+40),1.3)*78+30,12+R(i+7)*11,i);x.restore()}
 x.restore();
 const lb=P(t,8.35,.25)*(1-0);tag('질소 있음',300,1062,t<8.95||t>11?P(t,t<9?8.35:11,.25):0,'#CDEBFA',46);tag('질소 없음',745,t>11?1170:1100,t<8.95||t>11?P(t,t<9?8.35:11,.25):0,'#fff',46);
 mood=pd>=0?'o':'';mascot(522,1430,.62,t,[pd>=0?.9:Math.sin(t*4),-.1],pd>=0?1:.2)}
function sC(t){floor('#9BE3D2','#5FBFA9',t);shade(720,200);shade(265,150);const u=t-12.9,pr=T(t,13.7,16)?Math.max(0,Math.sin((t-13.7)*5.4)):0;
 bag(720,1268,1.1,0,{fill:.6,t,jump:0,sx:1-.09*pr,sy:1+.03*pr,inner:()=>{[[-90,-54,28],[-30,-58,29],[32,-56,28],[90,-52,28],[-60,-8,26],[2,-10,28],[62,-6,26]].forEach((q,i)=>n2(q[0]*(1-.1*pr),q[1]+Math.sin(t*3+i)*4,q[2]))}});
 for(const q of[-1,1]){x.save();x.translate(720+q*(238-22*pr),1270);if(q>0)x.scale(-1,1);x.globalAlpha=P(t,13.5,.2);arrow(-44,0,78,28);x.restore();x.globalAlpha=1}
 mood='d';mascot(218,1345,1.26,t,[.8,-.3],P(t,13.1,.3)*(1-P(t,14.9,.3)))}
function sD(t){const u=t;x.fillStyle='#C9CFDC';x.fillRect(0,0,540,1920);x.fillStyle='#BFE9FB';x.fillRect(540,0,540,1920);x.fillStyle='#A7AFC2';x.fillRect(0,1500,540,420);x.fillStyle='#86BEDB';x.fillRect(540,1500,540,420);x.fillStyle=INK;x.fillRect(0,1494,1080,11);x.fillRect(534,0,12,1920);
 const w=io(P(t,17.1,1.3));
 // 유리 돔
 for(const s of[0,1]){const a=s?790:290;shade(a,190);x.beginPath();x.moveTo(a-190,1486);x.lineTo(a-190,1260);x.arc(a,1260,190,Math.PI,0);x.lineTo(a+190,1486);x.closePath();fs(s?'rgba(255,255,255,.55)':'rgba(240,236,222,.6)',INK,9);
  x.save();x.translate(a,1385);if(s){x.rotate(Math.sin(t*3)*.05);chip(0,0,112,-.18,'#FFC23D',10);const k=.6+.4*Math.sin(t*6);x.strokeStyle='#fff';x.lineWidth=11;x.lineCap='round';for(const q of[[-96,-104],[112,-84]]){x.beginPath();x.moveTo(q[0]-24*k,q[1]);x.lineTo(q[0]+24*k,q[1]);x.moveTo(q[0],q[1]-24*k);x.lineTo(q[0],q[1]+24*k);x.stroke()}}
  else{const d=w*44;x.beginPath();x.moveTo(-112,d);x.bezierCurveTo(-110,-70+d*.5,-50,-84,0,-80);x.bezierCurveTo(50,-84,110,-70+d*.5,112,d);x.bezierCurveTo(96,60+d,60,70+d*.2,0,62-d*.6);x.bezierCurveTo(-60,70+d*.2,-96,60+d,-112,d);x.closePath();fs(w>0?`rgb(${lp(255,196,w)},${lp(194,160,w)},${lp(61,92,w)})`:'#FFC23D',INK,10);x.globalAlpha=w;for(const q of[[-58,-20],[8,-44],[60,-6]]){x.beginPath();x.moveTo(q[0],q[1]-18);x.quadraticCurveTo(q[0]+15,q[1]+6,q[0],q[1]+12);x.quadraticCurveTo(q[0]-15,q[1]+6,q[0],q[1]-18);fs(SKY,INK,5)}x.globalAlpha=1}
  x.restore();for(let i=0;i<4;i++){const q=s?'질소':(i%2?'산소':'습기');n2(a-125+i*82+Math.sin(t*2+i)*8,1195+(i%2)*-52+Math.sin(t*3+i*2)*8+18,33,q)}}
 tag('공기',290,1062,P(t,16.85,.25),'#fff',52);tag('질소',790,1062,P(t,16.95,.25),'#CDEBFA',52)}
function sE(t){floor('#DCD3F5','#B3A5DD',t);shade(690,200);shade(250,150);const p=eo(P(t,21.5,.55));
 bag(690,1268,1.1,Math.sin(t*2)*.012,{fill:.65,t,jump:0,inner:()=>{const y0=WT,h=WH*.35;x.globalAlpha=.9;x.fillStyle='#CDEBFA';x.fillRect(-170,y0,340,h*p);x.globalAlpha=1;x.setLineDash([20,14]);x.beginPath();x.moveTo(-170,y0+h*p);x.lineTo(170,y0+h*p);x.strokeStyle=CORAL;x.lineWidth=10;x.stroke();x.setLineDash([]);const n=Math.round(35*p);txt(n+'%',0,y0+44,68,INK)}});
 const bx=924,yt=1268+WT*1.1,yh=WH*.35*1.1*p;x.strokeStyle=INK;x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(bx-18,yt);x.lineTo(bx,yt);x.lineTo(bx,yt+yh);x.lineTo(bx-18,yt+yh);x.stroke();
 mood=t>24?'o':'d';mascot(250,1345,1.26,t,[.8,-.5],P(t,21.7,.3)*(1-P(t,23.6,.3)));tag('제품 포장 규칙 기준',690,1532,P(t,21.95,.25),'#fff',40)}
const PRESS=26.25;
function sF(t){floor('#FFD98A','#E8A94C',t);shade(255,150);shade(735,215);const on=t>=PRESS,d=on?Math.exp(-(t-PRESS)*9):0,k=(on?1-.1*d*Math.cos((t-PRESS)*24):1+.03*Math.sin(t*9))*bk(P(t,25.05,.3));
 if(on&&t<PRESS+.7)for(let i=0;i<14;i++){const an=i/14*6.283,v=230+R(i)*150,q=(t-PRESS)/.7;x.globalAlpha=1-q;chip(735+Math.cos(an)*v*(.55+q),1290+Math.sin(an)*v*.62*(.55+q),20,an)}x.globalAlpha=1;
 x.save();x.translate(735,1290);x.scale(k,k);rr(-222,-76,444,178,60);x.fillStyle=INK;x.fill();rr(-222,-96+(on?14:0),444,178,60);fs(on?'#fff':CORAL,INK,11);txt(on?'구독 중':'구독',on?-42:0,-4+(on?14:0),on?88:100,on?INK:'#fff');if(on){x.beginPath();x.moveTo(118,8);x.lineTo(140,32);x.lineTo(180,-18);x.strokeStyle='#17A38B';x.lineWidth=20;x.lineCap='round';x.lineJoin='round';x.stroke()}x.restore();
 mood=on?'d':'';mascot(255,1345,1.26,t,[.8,-.1],on?.9+.1*Math.sin(t*16):.55+.3*Math.max(0,Math.sin((t-25.1)*5.4)))}
const SC=[[0,sA],[8.15,sB],[12.9,sC],[16.7,sD],[21.4,sE],[24.95,sF]];
function tear(t,b){const d=.26,q=(t-b)/d;const a=lp(-1300,1300,(q+1)/2);x.beginPath();x.moveTo(a-120,980);for(let y=980,i=0;y<=1960;y+=70,i++)x.lineTo(a-120+(i%2?46:0),y);for(let y=1960,i=0;y>=980;y-=70,i++)x.lineTo(a+1200+(i%2?46:0),y);x.closePath();fs(BAGC,INK,14)}
const HD=[[0,'과자 회사에 ','따졌더니'],[11.7,'놀랐으면 ','좋아요!',1],[13.35,'과자 회사에 ','따졌더니'],[25.3,'구독하면 ','대신 따져드림']];
function thumb(a,b,k){x.save();x.translate(a,b);x.scale(k,k);x.rotate(-.12);rr(-44,-8,24,52,8);fs('#fff',INK,7);x.beginPath();x.moveTo(-14,-6);x.lineTo(4,-46);x.quadraticCurveTo(24,-48,20,-22);x.lineTo(17,-10);x.lineTo(42,-10);x.quadraticCurveTo(54,-6,50,8);x.lineTo(42,36);x.quadraticCurveTo(39,44,28,44);x.lineTo(-14,44);x.closePath();fs(SUN,INK,7);x.restore()}
function head(t){let i=HD.length-1;while(HD[i][0]>t)i--;const h=HD[i],p=i?bk(P(t,h[0],.26)):1,like=h[3];x.save();x.translate(540,220);x.scale(1,Math.max(.02,p));x.font=`900 94px ${F}`;const w1=x.measureText(h[1]).width,w=w1+x.measureText(h[2]).width+(like?120:0);rr(-w/2-42,-78,w+84,156,32);x.fillStyle=like?CORAL:INK;x.fill();txt(h[1],-w/2,5,94,'#fff','left');txt(h[2],-w/2+w1,5,94,SUN,'left');if(like)thumb(w/2-40,2,1.05+.16*Math.sin((t-h[0])*13));x.restore()}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=SC.length-1;while(SC[i][0]>t)i--;x.save();SC[i][1](t);x.restore();x.globalAlpha=1;for(const s of SC.slice(1))if(Math.abs(t-s[0])<.26)tear(t,s[0]);{const q=1-eo(P(t,ZO,.42));if(q<1){x.save();x.translate(0,-900*q);chat(t);x.restore()}}head(t)}
window.grab=t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)}
