function thumbUp(a,b,k){if(k<=0)return;x.save();x.translate(a,b);x.scale(k,k);x.rotate(-.12);rr(-44,-8,24,52,8);fs('#fff',INK,7);x.beginPath();x.moveTo(-14,-6);x.lineTo(4,-46);x.quadraticCurveTo(24,-48,20,-22);x.lineTo(17,-10);x.lineTo(42,-10);x.quadraticCurveTo(54,-6,50,8);x.lineTo(42,36);x.quadraticCurveTo(39,44,28,44);x.lineTo(-14,44);x.closePath();fs(SUN,INK,7);x.restore()}
function hangSub(t,t0,cx,cy,press){if(t<t0)return;const q=eo(P(t,t0,.38)),y=lp(-160,cy,q),a=.13*Math.sin((t-t0)*7.5)*Math.exp(-(t-t0)*1.7),on=t>=press,d=on?Math.exp(-(t-press)*9):0,k=on?1-.1*d*Math.cos((t-press)*24):1;
 x.save();x.translate(cx,-500);x.rotate(a);x.translate(0,500);
 x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(0,-40);x.lineTo(0,y-292);x.strokeStyle=INK;x.lineWidth=26;x.stroke();x.strokeStyle='#C9CEDC';x.lineWidth=10;x.stroke();
 const ring=()=>{x.beginPath();x.arc(0,y-122,42,0,7);x.strokeStyle=INK;x.lineWidth=34;x.stroke();x.strokeStyle=SUN;x.lineWidth=16;x.stroke()};
 const hook=()=>{x.beginPath();x.moveTo(0,y-292);x.lineTo(0,y-250);x.bezierCurveTo(74,y-232,74,y-150,6,y-148);x.quadraticCurveTo(-46,y-150,-50,y-196);x.strokeStyle=INK;x.lineWidth=46;x.stroke();x.strokeStyle='#C9CEDC';x.lineWidth=26;x.stroke()};
 ring();hook();
 x.translate(0,y);x.scale(k,k);rr(-250,-84,500,196,64);x.fillStyle=INK;x.fill();rr(-250,-104+(on?14:0),500,196,64);fs(on?'#fff':CORAL,INK,12);
 txt(on?'구독 중':'구독',on?-46:0,-4+(on?14:0),on?98:112,on?INK:'#fff');if(on){x.beginPath();x.moveTo(134,8);x.lineTo(158,34);x.lineTo(202,-22);x.strokeStyle='#17A38B';x.lineWidth=22;x.stroke()}x.restore()}
const DUR=27.6,CX0=500,CT=[4.5,5.5,6.3,7.1,11.95],FALL=11.95,BR=12.95,STOP=13.4;
const fallOff=t=>{const d=t-FALL;if(d<0)return 0;if(d<1)return 1400*d*d;const e=Math.min(d-1,.45);return 1400+2800*e-.5*(2800/.45)*e*e};
const dip=t=>CT.slice(0,4).reduce((s,q)=>s+(t>q?26*Math.exp(-(t-q)*5)*Math.sin((t-q)*22)+4:0),0);
function shaft(off){x.fillStyle='#4A5378';x.fillRect(0,0,1080,1920);x.fillStyle='#414A6D';x.fillRect(0,0,120,1920);x.fillRect(880,0,200,1920);
 for(let i=-1;i<5;i++){const y=((i*560-off)%2800+2800)%2800-560;x.fillStyle='#5B6590';x.fillRect(0,y,1080,46);x.fillStyle=INK;x.globalAlpha=.35;x.fillRect(0,y+46,1080,10);x.globalAlpha=1;
  rr(905,y+190,130,250,12);fs('#FFE9B8',INK,8);x.fillStyle=INK;x.fillRect(967,y+190,7,250)}
 for(const q of[-300,300]){x.fillStyle=INK;x.fillRect(CX0+q-25,0,50,1920);x.fillStyle='#C3CCDD';x.fillRect(CX0+q-15,0,30,1920);x.fillStyle='#8E9AB5';for(let i=0;i<12;i++){const y=((i*170-off)%2040+2040)%2040-60;x.fillRect(CX0+q-15,y,30,14)}}}
function rope(pts,w=16){x.lineCap='round';x.lineJoin='round';for(const s of[[INK,w+12],['#E8EDF7',w]]){x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)x.lineTo(...pts[i]);x.strokeStyle=s[0];x.lineWidth=s[1];x.stroke()}x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)x.lineTo(...pts[i]);x.strokeStyle='#8E9AB5';x.lineWidth=w;x.setLineDash([5,17]);x.lineCap='butt';x.stroke();x.setLineDash([])}
function ropes(t,top,ct=CT){for(let i=0;i<5;i++){const xx=CX0+(i-2)*58,d=t-ct[i];if(d<0){const v=ct.some(q=>t>q&&t<q+.4)?Math.sin(t*70+i)*5:Math.sin(t*3+i)*1.2;rope([[xx,-20],[xx+v,top*.5],[xx,top+8]])}else{const u=[],l=[],up=740-eo(cl(d/.5))*520;for(let k=0;k<=10;k++)u.push([xx+Math.sin(k*.75+d*13)*k*4.2*Math.exp(-d*1.1),-20+(up+20)*k/10]);rope(u);const ln=70,b=eo(cl(d/.35))*(i%2?1:-1)*1.5;for(let k=0;k<=7;k++)l.push([xx+Math.sin(b*k/7)*ln*k/7*.9,top+8-Math.cos(b*k/7)*ln*k/7]);rope(l)}}}
function scis(a,b,o,rot=0){x.save();x.translate(a,b);x.rotate(rot);for(const q of[-1,1]){x.save();x.rotate(q*o);x.beginPath();x.moveTo(18,-15*q);x.lineTo(-165,-3*q);x.quadraticCurveTo(-178,8*q,-150,15*q);x.lineTo(18,17*q);x.closePath();fs('#DCE3F0',INK,10);x.beginPath();x.ellipse(92,38*q,64,36,q*.32,0,7);x.strokeStyle=INK;x.lineWidth=44;x.stroke();x.strokeStyle=CORAL;x.lineWidth=24;x.stroke();x.restore()}x.beginPath();x.arc(8,0,15,0,7);fs(SUN,INK,8);x.restore()}
function car(y,t,{look=[0,0],arm=0,lift=0,br=0,sh=0}={}){const a=CX0,w=470,h=520;for(const q of[-1,1]){const bx=a+q*(w/2+30),c=lp(26,0,br);for(const s of[-1,1]){rr(bx+q*35+s*(33+c)-15,y+395,30,96,8);fs(br>.5?CORAL:'#FF9A84',INK,8)}rr(a+q*(w/2)-(q<0?70:0),y+420,70,44,8);fs('#8E9AB5',INK,8)}
 rr(a-150,y-38,300,54,14);fs('#8E9AB5',INK,10);rr(a-w/2,y,w,h,26);fs('#FFE9B8',INK,14);x.save();rr(a-w/2+8,y+8,w-16,h-16,20);x.clip();x.fillStyle='#F6D48C';for(const q of[-120,0,120])x.fillRect(a+q-5,y,10,h);x.fillStyle='#C98F4E';x.fillRect(a-w/2,y+h-62,w,70);x.fillStyle=INK;x.fillRect(a-w/2,y+h-68,w,8);rr(a-90,y+18,180,22,11);x.fillStyle='#fff';x.fill();x.restore();
 mascot(a+sh,y+318-lift,1.3,t,look,arm)}
function badge(n,t,t0){const k=1+.3*Math.exp(-Math.max(0,t-t0)*7)*(t>=t0?1:0);x.save();x.translate(160,735);x.scale(k,k);rr(-105,-100,210,200,40);fs(n<2?CORAL:'#fff',INK,11);txt('남은 줄',0,-52,46,n<2?'#fff':INK);txt(''+n,0,34,120,n<2?SUN:CORAL);x.restore()}
function snap(a,b,t,t0){const p=(t-t0)/.35;if(p<0||p>1)return;x.save();x.translate(a,b);x.globalAlpha=1-p;for(let i=0;i<9;i++){x.rotate(6.283/9);x.beginPath();x.moveTo(40+90*eo(p),0);x.lineTo(80+130*eo(p),0);x.strokeStyle=INK;x.lineWidth=22;x.lineCap='round';x.stroke();x.strokeStyle=SUN;x.lineWidth=11;x.stroke()}x.restore()}
function sparks(a,b,t,t0,t1){if(t<t0||t>t1)return;for(let i=0;i<16;i++){const u=((t-t0)*3.4+R(i))%1,an=-1.57+(R(i+30)-.5)*2.4,r=40+u*210;x.globalAlpha=1-u;x.beginPath();x.moveTo(a+Math.cos(an)*r,b+Math.sin(an)*r);x.lineTo(a+Math.cos(an)*(r+38),b+Math.sin(an)*(r+38));x.strokeStyle=i%2?SUN:CORAL;x.lineWidth=11;x.lineCap='round';x.stroke()}x.globalAlpha=1}
// 1) 줄 끊기 실험
function c1(t){const off=fallOff(t),falling=T(t,FALL,STOP),j=falling?Math.sin(t*90)*7:t>STOP?Math.exp(-(t-STOP)*7)*Math.sin((t-STOP)*60)*34:0;x.save();if(t>STOP&&t<STOP+.5)x.translate(Math.sin(t*95)*9*(1-(t-STOP)/.5),0);
 shaft(off);if(falling){x.globalAlpha=.55;for(let i=0;i<16;i++){const xx=R(i+5)*1000+20,y=((R(i)*2200-(t-FALL)*4200)%2200+2200)%2200-200;x.fillStyle='#fff';x.fillRect(xx,y,8,190)}x.globalAlpha=1}
 const top=920+dip(Math.min(t,FALL))+j,n=CT.filter(q=>t<q).length;ropes(t,top-30);
 // 가위
 let tgt=-1;for(let i=0;i<5;i++)if(t<CT[i]+.16){tgt=i;break}
 if(tgt>=0){const xx=CX0+(tgt-2)*58,pr=tgt?CT[tgt-1]+.16:2.6,go=tgt===4?10.9:tgt?pr:2.6;const from=tgt?(tgt===4&&t<10.9?760:CX0+(tgt-3)*58+30):lp(800,690,.5+.5*Math.sin(t*4));const q=io(P(t,go,Math.max(.2,CT[tgt]-go-.15)));const sx=lp(tgt===4?lp(CX0+(3-2)*58+30,790,eo(P(t,pr,.4))):from,xx+66,q);const cut=cl((t-CT[tgt]+.1)/.1);const o=t<2.6||(tgt===4&&t<10.9)?.22+.2*Math.abs(Math.sin(t*8)):lp(.42,.03,cut);scis(sx+70,700+Math.sin(t*5)*4,o)}else if(t<12.6)scis(800+(t-12.1)*900,700,.3);
 CT.forEach((q,i)=>snap(CX0+(i-2)*58,705,t,q));
 const lift=falling?70*eo(P(t,FALL,.3))*(1-P(t,STOP-.15,.15)):0;mood=t<2.2||T(t,4.4,6.0)||T(t,9.8,STOP+.7)?'o':t<4.4?'':'d';
 car(top,t,{look:t<FALL?[.2,-1]:t<STOP?[0,1]:[0,-.2],arm:t<2.4?.6+.4*Math.sin(t*22):T(t,9.8,FALL)?.6+.4*Math.sin(t*26):falling?1:P(t,14.3,.25),lift,br:eo(P(t,BR,.12)),sh:t<2.4||T(t,9.8,FALL)?Math.sin(t*46)*5:0});
 for(const q of[-300,300])sparks(CX0+q,top+440,t,BR,STOP+.25);
 if(t>2.3&&t<FALL+.3)badge(n,t,CT.filter(q=>t>=q).pop()??2.3);if(T(t,2.3,2.6)){}
 if(T(t,STOP,STOP+.95)){const p=bk(P(t,STOP,.2))*(1-P(t,STOP+.8,.15));x.save();x.translate(500,760);x.rotate(-.07);x.scale(p,p);txt('덜컥!',0,0,190,INK);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=40;x.strokeText('덜컥!',0,0);txt('덜컥!',0,0,190,SUN);x.restore()}
 x.restore();
 bub(t,5.75,7.0,'어... 멀쩡하네?',500,1505,500,1400);bub(t,7.6,9.4,'한 가닥도 튼튼!',500,1505,500,1400);bub(t,9.9,11.8,'하지 마! 하지 마!',500,1505,500,1400);bub(t,12.05,13.3,'으아아아악!',500,1505,500,1400);
 bub(t,14.4,15.75,'살았으면 좋아요!',470,1505,470,1400);thumbUp(800,1500,bk(P(t,14.55,.25))*(1-P(t,15.63,.12))*(1.25+.13*Math.sin(t*13)))}
// 0) 여는 장면: 이미 떨어지는 중
function c0(t){const ct=[-.5,-.35,-.2,.12,.42],n=ct.filter(q=>t<q).length,v=t<.42?900:900+2600*Math.min(1,(t-.42)/.5),off=t<.42?900*t:900*.42+900*(t-.42)+2600*(t<.92?(t-.42)*(t-.42):.25+(t-.92)*1);
 const sk=t<.42?10:16;x.save();x.translate(Math.sin(t*83)*sk,Math.cos(t*71)*sk*.6);x.translate(540,1150);const zz=1.12+.05*Math.sin(t*9);x.scale(zz,zz);x.rotate(Math.sin(t*13)*.035);x.translate(-540,-1150);
 shaft(off);x.globalAlpha=.6;for(let i=0;i<22;i++){const xx=R(i+5)*1040+20,y=((R(i)*2300-t*4600)%2300+2300)%2300-220;x.fillStyle='#fff';x.fillRect(xx,y,9,210)}x.globalAlpha=1;
 const top=900+(t>.42?Math.sin(t*60)*9:Math.sin(t*50)*14);ropes(t,top-30,ct);ct.slice(3).forEach((q,i)=>snap(CX0+(i+1)*58,690,t,q));
 mood='o';car(top,t,{look:[Math.sin(t*20)*.6,.9],arm:.5+.5*Math.sin(t*34),lift:lp(10,78,eo(P(t,.4,.3))),sh:Math.sin(t*46)*12});x.restore();
 bub(t,.5,2.2,'으아아아악!',500,1560,500,1450)}
// 2) 브레이크 확대
function c2(t){x.fillStyle='#FFC94A';x.fillRect(0,0,1080,1920);x.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<9;i++){x.save();x.translate(i*180-160,0);x.transform(1,0,-.25,1,0,0);x.fillRect(300,0,70,1920);x.restore()}
 const G=17.85,run=t<G?.5*3000*Math.pow(t-15.8,2)*.4:.2*3000*Math.pow(G-15.8,2)+(2460*(1-Math.exp(-(t-G)*7))/7),g=eo(P(t,G,.13)),a=650;
 x.save();rr(480,620,340,890,40);fs('#4A5378',INK,14);x.clip();rr(a-48,560,96,1000,4);fs('#DCE3F0',INK,14);for(let i=0;i<9;i++){const y=((i*150-run)%1350+1350)%1350+480;x.fillStyle='#8E9AB5';x.fillRect(a-41,y,82,22)}x.restore();rr(480,620,340,890,40);fs(null,INK,14);
 const sk=t>G?Math.sin(t*80)*6*Math.exp(-(t-G)*6):0;for(const q of[-1,1]){x.save();x.translate(a+q*lp(118,48,g),1060+sk);x.scale(q,1);x.beginPath();x.moveTo(0,-130);x.lineTo(62,-160);x.lineTo(100,-160);x.lineTo(100,160);x.lineTo(0,130);x.closePath();fs(CORAL,INK,13);x.fillStyle='#C93A22';for(let k=-3;k<=3;k++)x.fillRect(5,k*34-6,26,12);x.restore()}
 sparks(a-60,960,t,G,G+.8);sparks(a+60,960,t,G,G+.8);
 // 속도계
 const v=t<G?io(P(t,15.9,1.7)):1-eo(P(t,G,.5)),an=lp(-2.5,.35,v)+(v>.8?Math.sin(t*50)*.05:0);x.beginPath();x.arc(245,850,165,0,7);fs('#fff',INK,14);x.beginPath();x.arc(245,850,122,-2.65,-.75);x.strokeStyle='#8BE0A4';x.lineWidth=36;x.lineCap='butt';x.stroke();x.beginPath();x.arc(245,850,122,-.75,.5);x.strokeStyle=CORAL;x.stroke();x.beginPath();x.moveTo(245,850);x.lineTo(245+Math.cos(an)*112,850+Math.sin(an)*112);x.strokeStyle=INK;x.lineWidth=20;x.lineCap='round';x.stroke();x.beginPath();x.arc(245,850,20,0,7);x.fillStyle=INK;x.fill();txt('속도',245,945,46,INK);
 tag('레일',650,1450,P(t,16.0,.25),'#fff',48);tag('브레이크',300,1080,P(t,17.95,.25),SUN,48);
 mood=t<G?'o':'d';mascot(200,1430,1.05,t,[.8,-.5],P(t,18.1,.3));bub(t,18.5,19.95,'꽉!',375,1310,285,1385)}
// 3) 1854년 공개 실험
function c3(t){x.fillStyle='#F3DDB3';x.fillRect(0,0,1080,1920);x.fillStyle='#E5C68E';for(let i=0;i<7;i++){x.beginPath();x.arc(80+i*160,640,80,Math.PI,0);x.fill();x.fillRect(72+i*160+72,640,16,900)}
 for(let i=0;i<12;i++){const a=i*98-10;x.beginPath();x.moveTo(a,610);x.lineTo(a+84,610);x.lineTo(a+42,700);x.closePath();fs([CORAL,'#fff',MINT][i%3],INK,8)}x.fillStyle=INK;x.fillRect(0,600,1080,12);
 const C=21.45,d=t-C,py=1230+(d>0?(d<.16?46*d/.16:46+Math.exp(-(d-.16)*9)*Math.sin((d-.16)*50)*12):0);
 for(const q of[-1,1]){const px=500+q*270;rr(px-26,690,52,860,6);fs('#A9713A',INK,12);x.fillStyle=INK;for(let k=0;k<11;k++){x.beginPath();x.moveTo(px-q*26,760+k*70);x.lineTo(px-q*52,784+k*70);x.lineTo(px-q*26,800+k*70);x.closePath();fs('#D9A766',INK,7)}}rr(200,672,600,50,10);fs('#A9713A',INK,12);
 if(d<0)rope([[500,700],[500,py-270]],18);else{const u=[];for(let k=0;k<=8;k++)u.push([500+Math.sin(k*.8+d*12)*k*5*Math.exp(-d),700+(190-120*eo(cl(d/.4)))*k/8]);rope(u,18);const l=[];for(let k=0;k<=6;k++)l.push([500+k*k*2.4*eo(cl(d/.3)),py-270-k*13+k*k*3*eo(cl(d/.3))]);rope(l,18)}
 snap(500,880,t,C);x.beginPath();x.moveTo(265,py);x.lineTo(500,py-270);x.lineTo(735,py);fs(null,INK,24);fs(null,'#D9A766',12);
 for(const q of[-1,1]){x.beginPath();x.moveTo(500+q*200,py+22);x.lineTo(500+q*(d>.1?246:206),py-6);fs(null,INK,30);fs(null,CORAL,16)}
 mood=d<0?'':'d';mascot(500,py-122,.95,t,[0,d<0?-.8:.1],d>.3?1:.4);x.save();x.translate(500,py-122+Math.sin(t*5)*5-108);rr(-62,-118,124,104,10);fs(INK,INK,8);x.fillStyle=CORAL;x.fillRect(-62,-44,124,20);rr(-94,-22,188,26,12);fs(INK,INK,8);x.restore();
 rr(250,py,500,50,10);fs('#D9A766',INK,12);
 for(let i=0;i<8;i++){const h=d>.35?Math.abs(Math.sin(t*9+i))*34:0,xx=40+i*140;x.beginPath();x.arc(xx,1590-h,66,0,7);x.rect(xx-84,1620-h,168,400);x.fillStyle=['#3B3566','#4A4378'][i%2];x.fill()}
 bub(t,21.95,23.15,'안 떨어지죠?',500,1440,500,1330)}
// 4) 버튼판
function c4(t){x.fillStyle='#B9C4DE';x.fillRect(0,0,1080,1920);x.fillStyle='#A9B6D2';for(const q of[60,960])x.fillRect(q,0,14,1920);
 rr(250,600,500,900,50);fs('#EEF3FB',INK,14);const S0=26.35,on=t>=S0,sub=t>25.3;rr(300,645,400,130,20);fs(INK,INK,8);txt(on?'구독 완료':sub?'▲ 다음 층':'■ 정지',500,714,72,on?'#8BE0A4':'#FF8A70');
 [['3',390],['4',610],['1',390],['2',610]].forEach((q,i)=>{const y=880+Math.floor(i/2)*150;x.beginPath();x.arc(q[1],y,58,0,7);fs('#fff',INK,11);txt(q[0],q[1],y+4,64,INK)});
 const sk=sub?(on?1-.12*Math.exp(-(t-S0)*9)*Math.cos((t-S0)*24):1.03+.04*Math.sin(t*10)):1;x.save();x.translate(500,1185);x.scale(sk,sk);if(sub){x.globalAlpha=.5;rr(-196,-76,392,152,76);x.fillStyle=SUN;x.fill();x.globalAlpha=1}rr(-175,-58,350,116,58);fs(on?'#8BE0A4':sub?CORAL:'#fff',INK,12);txt(on?'구독 중':'구독',on?-26:0,3,70,on||!sub?INK:'#fff');if(on){x.beginPath();x.moveTo(100,2);x.lineTo(118,22);x.lineTo(148,-20);x.strokeStyle=INK;x.lineWidth=15;x.lineCap='round';x.lineJoin='round';x.stroke()}x.restore();
 const bl=!sub?1.05+.06*Math.sin(t*12):1;x.save();x.translate(500,1375);x.scale(bl,bl);if(!sub){for(let r=0;r<2;r++){const p=((t*1.6+r*.5)%1);x.globalAlpha=1-p;x.beginPath();x.arc(0,0,70+p*80,0,7);x.strokeStyle=CORAL;x.lineWidth=12;x.stroke()}x.globalAlpha=1}x.beginPath();x.arc(0,0,72,0,7);fs(SUN,INK,12);x.save();x.rotate(!sub?Math.sin(t*26)*.22:0);x.beginPath();x.moveTo(-34,20);x.quadraticCurveTo(-26,8,-26,-10);x.arc(0,-10,26,Math.PI,0);x.quadraticCurveTo(26,8,34,20);x.closePath();fs('#fff',INK,9);x.beginPath();x.arc(0,30,9,0,7);x.fillStyle=INK;x.fill();x.restore();x.restore();
 tag('문은 억지로 열지 않기',500,1552,sub?0:P(t,24.0,.25),'#fff',46);
 mood=on||!sub?'d':'';mascot(140,lp(1380,1230,io(P(t,25.3,.3))),.95,t,[.8,.1],sub?(on?1:.55+.3*Math.sin(t*8)):.5)}
const SC=[[0,c0],[2.3,c1],[15.8,c2],[20,c3],[23.2,c4]];
function doors(t,b){const d=.24,q=t<b?io(P(t,b-d,d)):1-io(P(t,b,d));if(q<=0)return;for(const s of[-1,1]){x.fillStyle='#8E9AB5';const w=540*q;x.fillRect(s<0?0:1080-w,0,w,1920);x.fillStyle=INK;x.fillRect(s<0?w-9:1080-w,0,9,1920)}}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=SC.length-1;while(SC[i][0]>t)i--;x.save();SC[i][1](t);x.restore();x.globalAlpha=1;for(const s of SC.slice(1))doors(t,s[0]);
 cap(t,0,2.25,['엘리베이터 줄이','*끊어지면*?']);cap(t,2.5,4.4,['줄은 보통','*여러 가닥*인데']);cap(t,4.6,7.0,['하나씩','*잘라 볼게요*']);cap(t,7.25,9.6,['*한 가닥*만 남아도','보통 버팁니다']);cap(t,9.8,11.9,['그럼 *전부*','끊어 볼까요?']);
 cap(t,13.75,15.6,['떨어지다','*멈췄습니다*']);cap(t,15.95,17.8,['너무 빨라지면','*브레이크*가']);cap(t,17.9,19.8,['양쪽 *레일*을','꽉 물거든요']);cap(t,20.15,23.0,['1854년 발명가는','*직접 타고* 증명했죠']);cap(t,23.35,25.25,['혹시 갇히면','*비상벨*부터!']);cap(t,25.4,27.7,['다음 층은','*구독*입니다'])}
window.grab=t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)}
