const ROAD='#8C91AB',HOLE='#14122A';
function road(){x.fillStyle=ROAD;x.fillRect(0,0,1080,1920);for(let i=0;i<150;i++){x.fillStyle=i%2?'#7C819B':'#9EA3BB';x.beginPath();x.arc(R(i)*1080,R(i+500)*1920,4+R(i+9)*5,0,7);x.fill()}x.fillStyle=SUN;x.fillRect(975,-10,46,1940);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(975,-10,46,1940)}
function lid(sh,a,b,s,th=0,f=1,k=1){x.save();x.translate(a,b);x.rotate(th);x.scale(k,k);if(f<.12){rr(-s/2,-20,s,40,12);fs('#5B607C',INK,11);x.restore();return}x.scale(1,f);
 const p=q=>{if(sh)rr(-s*q/2,-s*q/2,s*q,s*q,26*q);else{x.beginPath();x.arc(0,0,s*q/2,0,7)}};
 p(1);fs('#5B607C',INK,12);p(.84);fs('#6E7492',INK,8);x.save();p(.84);x.clip();x.strokeStyle='#5B607C';x.lineWidth=16;for(let i=-6;i<=6;i++){x.beginPath();x.moveTo(i*s*.13-s/2,-s/2);x.lineTo(i*s*.13+s/2,s/2);x.moveTo(i*s*.13+s/2,-s/2);x.lineTo(i*s*.13-s/2,s/2);x.stroke()}x.restore();p(.84);fs(null,INK,8);
 for(const q of[-1,1]){rr(q*s*.27-16,-34,32,68,14);fs(HOLE,INK,6)}x.restore()}
function hole(sh,a,b){const p=q=>{if(sh)rr(a-q/2,b-q/2,q,q,24);else{x.beginPath();x.arc(a,b,q/2,0,7)}};p(530);fs('#B9BDD0',INK,12);p(440);fs(HOLE,INK,10)}
const CX=490,CY=990;
function a1(t){const z=lp(1.1,1,eo(P(t,0,1.2)));x.save();x.translate(CX,CY);x.scale(z,z);x.translate(-CX,-CY);road();lid(0,CX,CY,600);x.restore();mood=T(t,.4,2.3)?'o':'';mascot(190,1450,1.15,t,[.7,-.6],P(t,.4,.3));bub(t,.4,2.4,'네모면 안 돼?',600,1445,325,1450)}
function a2(t){road();hole(1,CX,CY);const f=lp(1,.05,io(P(t,3.9,.7))),th=io(P(t,6.7,.8))*Math.PI/4;const fall=P(t,8.1,.55);const wig=T(t,5,6.3)?Math.sin(t*26)*7:0;
 if(t>6.5&&t<8.6){const q=eo(P(t,6.6,.4));x.setLineDash([22,18]);x.lineCap='round';x.lineWidth=12;x.strokeStyle=SUN;x.beginPath();const d=212*q;x.moveTo(CX-d,CY-d);x.lineTo(CX+d,CY+d);x.stroke();x.setLineDash([])}
 if(fall<1){x.globalAlpha=1-fall*.6;lid(1,CX,CY+wig,500,th,f,1-fall*fall*.85);x.globalAlpha=1}
 if(T(t,5.1,6.5)){X(CX-235,CY,24);X(CX+235,CY,24)}
 const s=P(t,8.6,.6);if(s>0&&s<1)for(let i=0;i<3;i++){x.beginPath();x.arc(CX,CY,40+eo(s)*(110+i*40),0,7);x.strokeStyle=`rgba(255,255,255,${(1-s)*.8})`;x.lineWidth=12;x.stroke()}
 tag('옆으로는 걸림',CX,1330,T(t,5,6.5)?P(t,5,.25):0);tag('대각선이 더 길다',CX,1330,T(t,7,9.9)?P(t,7,.25):0,SUN);
 mood=t>8.3?'o':'';mascot(165,1530,1,t,[.8,-.7],P(t,8.4,.3));bub(t,8.6,9.8,'내 뚜껑!!',500,1500,290,1530)}
function a3(t){road();hole(0,CX,CY);const down=P(t,13.3,.45),f=lp(lp(1,.05,io(P(t,10.1,.6))),1,io(down)),th=io(P(t,10.8,2.4))*Math.PI*1.5*(down<1?1:1);
 lid(0,CX,CY,500,th,f);
 if(T(t,10.8,13.3)){const u=th;for(const q of[-1,1]){x.beginPath();x.arc(CX+Math.cos(u)*235*q,CY+Math.sin(u)*235*q,24,0,7);fs(CORAL,INK,8)}}
 if(T(t,13.75,14.3)){const s=P(t,13.75,.5);x.beginPath();x.arc(CX,CY,270+s*90,0,7);x.strokeStyle=`rgba(255,255,255,${1-s})`;x.lineWidth=16;x.stroke()}
 tag('어느 방향이든 걸림',CX,1345,T(t,11.1,13.2)?P(t,11.1,.25):0,SUN);
 mood=t>13.7?'d':'';mascot(165,1530,1,t,[.8,-.7],P(t,13.7,.3));bub(t,13.25,14.95,'든든하면 좋아요!',545,1500,290,1530);thumbUp(850,1498,bk(P(t,13.4,.25))*(1-P(t,14.83,.12))*(1.15+.12*Math.sin(t*13)))}
function a4(t){const v=(t-15)*330;sky(0,0,1080,1300,t);for(let i=0;i<4;i++)cloud(((R(i+3)*1300-v*.15)%1300+1300)%1300-100,650+R(i)*130,.8+R(i+5)*.5);
 for(let i=0;i<9;i++){const w=190,px=((i*210-v*.45)%1890+1890)%1890-300,h=250+R(i+40)*260;rr(px,1300-h,w,h+20,14);fs(['#F7B267','#F4845F','#7FB7BE','#D3A4D0'][i%4],INK,9);for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/90);b++){rr(px+32+a*76,1300-h+34+b*84,46,46,8);fs('#FFF6E6',INK,6)}}
 x.fillStyle='#6E7492';x.fillRect(0,1300,1080,620);x.fillStyle=INK;x.fillRect(0,1294,1080,12);for(let i=0;i<7;i++){const px=((i*260-v)%1820+1820)%1820-260;rr(px,1440,150,30,10);x.fillStyle='#fff';x.fill()}
 const Rr=215;lid(0,640,1300-Rr,Rr*2,v/Rr);for(let i=0;i<3;i++){x.beginPath();x.moveTo(930+i*10-((t*400+i*50)%60),980+i*110);x.lineTo(990+i*10-((t*400+i*50)%60),980+i*110);x.strokeStyle='#fff';x.lineWidth=12;x.lineCap='round';x.stroke()}
 mood=t<17.1?'o':'d';mascot(300,1172,1.05,t*1.6,[1,0],.55);bub(t,15.5,17.1,'영차, 영차!',290,850,285,935);bub(t,17.5,19.2,'그냥 덮으면 끝!',330,850,285,935)}
function reul(a,mid,w,th){const v=[0,1,2].map(i=>[Math.cos(th+i*2*Math.PI/3)*w/Math.sqrt(3),Math.sin(th+i*2*Math.PI/3)*w/Math.sqrt(3)]);const pts=[];for(let i=0;i<3;i++){const c0=v[i],p=v[(i+1)%3];let s=Math.atan2(p[1]-c0[1],p[0]-c0[0]);for(let k=0;k<20;k++)pts.push([c0[0]+Math.cos(s+k/20*Math.PI/3)*w,c0[1]+Math.sin(s+k/20*Math.PI/3)*w])}
 const ys=pts.map(p=>p[1]),o=mid-(Math.max(...ys)+Math.min(...ys))/2;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(a+p[0],o+p[1]):x.moveTo(a+p[0],o+p[1]));x.closePath()}
function a5(t){x.fillStyle='#5B4BC4';x.fillRect(0,0,1080,1920);for(let i=0;i<10;i++){x.beginPath();x.arc(490,990,130*i+(t*50%130),0,7);x.lineWidth=22;x.strokeStyle='rgba(255,255,255,.07)';x.stroke()}
 const w=460,g=eo(P(t,19.6,.4))*(1-eo(P(t,24.35,.25)));x.lineCap='round';if(g>0)for(const y of[990-w/2-17,990+w/2+17]){x.beginPath();x.moveTo(490-330*g,y);x.lineTo(490+330*g,y);x.strokeStyle=INK;x.lineWidth=30;x.stroke();x.strokeStyle='#fff';x.lineWidth=14;x.stroke()}
 const k=bk(P(t,19.8,.35))*(1-eo(P(t,24.35,.25)));if(k>0){x.save();x.translate(490,990);x.scale(k,k);x.translate(-490,-990);reul(490,990,w-10,(t-19.8)*1.5);fs(SUN,INK,13);x.restore()}
 tag('어디로 굴려도 폭이 똑같음',590,1300,t<24.4?P(t,20.6,.3):0,'#fff',44);hangSub(t,24.5,540,1060,25.75);
 mood=t<22.2?'o':'d';mascot(165,1530,1,t,[.8,-.7],P(t,20,.3));bub(t,20.1,22,'세모가 왜 나와?',540,1500,290,1530);bub(t,22.4,24.4,'댓글로 알려 줘!',540,1500,290,1530)}
const SC=[[0,a1],[2.6,a2],[9.9,a3],[15,a4],[19.3,a5]],DUR=26.7;
function iris(t,b){const d=.26,q=t<b?1-P(t,b-d,d):P(t,b,d);const r=io(q)*1250;x.save();x.beginPath();x.rect(0,0,1080,1920);x.moveTo(CX+r,CY);x.arc(CX,CY,r,Math.PI*2,0,true);x.fillStyle=INK;x.fill('evenodd');x.restore()}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=SC.length-1;while(SC[i][0]>t)i--;x.save();SC[i][1](t);x.restore();
 for(const s of SC.slice(1))if(Math.abs(t-s[0])<.27)iris(t,s[0]);
 cap(t,0,2.45,['맨홀 뚜껑은','왜 *동그랄까*?']);cap(t,2.8,4.6,['네모 뚜껑으로','*실험*해 볼게요']);cap(t,4.7,6.5,['세워서 넣으면','*걸려요*']);cap(t,6.6,8.2,['근데 *대각선*으로','돌리면?']);cap(t,8.3,9.7,['*쏙* 빠집니다']);
 cap(t,10.1,12.2,['동그라미는 어디로','재도 *폭이 같아요*']);cap(t,12.4,14.8,['아무리 돌려도','*안 빠지죠*']);
 cap(t,15.2,17.2,['무거워도','*굴리면* 되고']);cap(t,17.3,19.1,['방향을 *맞출*','필요도 없어요']);
 cap(t,19.5,22,['안 빠지는 모양','*하나 더* 있는데']);cap(t,22.1,24.45,['이 *삼각형* 이름','아는 사람?']);cap(t,24.6,26.9,['*구독* 걸어 두면','또 알려 드림'])}
window.grab=t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)}
