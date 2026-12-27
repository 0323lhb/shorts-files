const DUR=27.6,NAVY='#2A2E57',RED='#1FB597';
function bolt(x0,y0,x1,y1,seed,w=26,br=3){const n=9,p=[[x0,y0]];for(let i=1;i<n;i++){const k=i/n;p.push([lp(x0,x1,k)+(R(seed*13+i)-.5)*190*(1-Math.abs(k-.5)*.7),lp(y0,y1,k)+(R(seed*7+i+40)-.5)*46])}p.push([x1,y1]);
 const ln=(q,s,ww)=>{x.beginPath();x.moveTo(...q[0]);for(let i=1;i<q.length;i++)x.lineTo(...q[i]);x.lineJoin='miter';x.miterLimit=4;x.lineCap='round';x.strokeStyle=s;x.lineWidth=ww;x.stroke()};
 const bs=[];for(let b=0;b<br;b++){const a=p[2+b*2],d=R(seed+b*9)>.5?1:-1,q=[a];for(let k=1;k<4;k++)q.push([a[0]+d*k*(44+R(seed+b+k)*34),a[1]+k*(50+R(seed*3+b+k)*30)]);bs.push(q)}
 x.save();x.globalAlpha*=.28;ln(p,SUN,w*3.4);x.restore();bs.forEach(q=>{ln(q,INK,w*.95);ln(q,SUN,w*.42)});ln(p,INK,w*1.75);ln(p,SUN,w);ln(p,'#fff',w*.4)}
function flash(t,a,k=.5){const p=(t-a)/.28;if(p<0||p>1)return;x.fillStyle=`rgba(255,250,220,${k*(1-p)})`;x.fillRect(0,0,1080,1920)}
function rain(t,n=34,sp=2600,al=.35){x.save();x.globalAlpha=al;x.strokeStyle='#CFE4FF';x.lineWidth=6;x.lineCap='round';for(let i=0;i<n;i++){const y=((R(i)*2200+t*sp*(.8+R(i+9)*.4))%2200)-140,a=R(i+60)*1250-60-y*.12;x.beginPath();x.moveTo(a,y);x.lineTo(a-11,y+82);x.stroke()}x.restore()}
function storm(t,sc=0,gy=1450){const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#23264C');g.addColorStop(1,'#5A6397');x.fillStyle=g;x.fillRect(0,0,1080,gy);
 x.fillStyle='#3C437A';for(let i=0;i<7;i++){const a=((i*230-sc*.18)%1610+1610)%1610-260,h=170+R(i+3)*220;x.fillRect(a,gy-h,170,h);x.fillStyle='#FFE08A';for(let k=0;k<4;k++)if(R(i*5+k)>.45)x.fillRect(a+26+(k%2)*70,gy-h+34+Math.floor(k/2)*70,36,38);x.fillStyle='#3C437A'}
 for(let i=0;i<5;i++)cloud(((i*300-sc*.08+t*14)%1500+1500)%1500-180,110+R(i)*90,1.9+R(i+4)*.7,i%2?'#4B5389':'#39407A');
 x.fillStyle='#343A5E';x.fillRect(0,gy,1080,1920-gy);x.fillStyle=INK;x.fillRect(0,gy-5,1080,12);for(let i=0;i<6;i++){const a=((i*270-sc)%1620+1620)%1620-270;x.fillStyle='#FFE9B8';x.fillRect(a,gy+118,150,22)}
 x.fillStyle='rgba(160,190,255,.16)';for(let i=0;i<4;i++){x.beginPath();x.ellipse(((i*340-sc)%1360+1360)%1360-140,gy+52,110,15,0,0,7);x.fill()}}
const CAB=[[-262,-262],[-196,-540],[176,-540],[282,-262]];
function cabPath(){x.beginPath();x.moveTo(-262,-262);x.quadraticCurveTo(-236,-540,-140,-552);x.lineTo(110,-552);x.quadraticCurveTo(196,-544,282,-262)}
function wheel(a,r,rot){x.save();x.translate(a,-r);x.rotate(rot);x.beginPath();x.arc(0,0,r,0,7);fs('#2B2F45',INK,12);x.beginPath();x.arc(0,0,r*.56,0,7);fs('#DCE3F0',INK,9);for(let i=0;i<5;i++){x.rotate(6.2832/5);x.beginPath();x.moveTo(0,-r*.14);x.lineTo(0,-r*.46);x.strokeStyle='#8E9AB5';x.lineWidth=r*.17;x.lineCap='round';x.stroke()}x.beginPath();x.arc(0,0,r*.13,0,7);x.fillStyle=INK;x.fill();x.restore()}
// 차: (0,0)은 두 바퀴 사이 땅. 앞은 오른쪽
function car(a,b,s,t,o={}){const soft=o.soft,col=o.col||RED;x.save();x.translate(a,b);x.scale(s,s);x.rotate(o.ro||0);
 x.save();x.globalAlpha=.3;x.fillStyle=INK;x.beginPath();x.ellipse(0,4,400,20,0,0,7);x.fill();x.restore();
 // 실내
 cabPath();x.closePath();x.fillStyle=o.inside||'#D8ECFA';x.fill();x.save();cabPath();x.lineTo(282,-200);x.lineTo(-262,-200);x.closePath();x.clip();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(-150,-250);x.lineTo(-30,-560);x.lineTo(40,-560);x.lineTo(-80,-250);x.fill();
 rr(-190,-400,86,240,30);fs('#4A5378',INK,9);if(!o.empty){mascot(o.mx??6,-318+(o.my||0),.86,t,o.look||[0,0],o.arm||0)}
 const w=o.win??1;if(w>0){x.fillStyle='rgba(190,235,255,.16)';x.fillRect(-280,-262-300*w,580,300*w);if(w<1){x.fillStyle='#EAF7FF';x.fillRect(-280,-266-300*w,580,9)}}x.restore();
 // 기둥과 지붕
 if(soft){cabPath();x.strokeStyle=INK;x.lineWidth=52;x.lineJoin='round';x.lineCap='butt';x.stroke();cabPath();x.strokeStyle='#D9B98A';x.lineWidth=30;x.stroke();cabPath();x.setLineDash([10,24]);x.strokeStyle='#A97F4C';x.lineWidth=30;x.stroke();x.setLineDash([])}
 else{cabPath();x.strokeStyle=INK;x.lineWidth=54;x.lineJoin='round';x.lineCap='butt';x.stroke();cabPath();x.strokeStyle=o.metal?'#DCE3F0':col;x.lineWidth=32;x.stroke();x.beginPath();x.moveTo(-126,-576);x.lineTo(-166,-672);x.strokeStyle=INK;x.lineWidth=17;x.lineCap='round';x.stroke();x.beginPath();x.moveTo(-126,-576);x.lineTo(-166,-672);x.strokeStyle='#C3CCDD';x.lineWidth=6;x.stroke()}
 // 몸통
 x.beginPath();x.moveTo(-372,-96);x.lineTo(-380,-214);x.quadraticCurveTo(-376,-270,-310,-272);x.lineTo(296,-272);x.quadraticCurveTo(392,-262,404,-176);x.lineTo(404,-96);x.quadraticCurveTo(402,-66,368,-66);x.lineTo(-340,-66);x.quadraticCurveTo(-370,-66,-372,-96);x.closePath();fs(o.metal?'#DCE3F0':col,INK,12);
 if(!o.metal){x.fillStyle='rgba(30,27,58,.24)';x.fillRect(-372,-112,772,40);x.fillStyle='rgba(255,255,255,.35)';rr(-330,-256,560,15,8);x.fill()}
 x.beginPath();x.moveTo(-96,-266);x.lineTo(-96,-72);x.moveTo(170,-266);x.lineTo(170,-72);x.strokeStyle=INK;x.lineWidth=8;x.stroke();rr(-72,-222,74,24,12);fs('#DCE3F0',INK,8);
 rr(352,-226,46,58,18);fs(o.light?'#FFF3B0':'#FFE08A',INK,9);rr(-384,-222,30,56,12);fs('#FF9A84',INK,8);
 if(o.light){x.save();x.globalAlpha=.32;x.fillStyle='#FFF3B0';x.beginPath();x.moveTo(396,-212);x.lineTo(900,-300);x.lineTo(900,10);x.lineTo(396,-176);x.fill();x.restore()}
 wheel(-222,84,o.rot||0);wheel(232,84,o.rot||0);if(o.over)o.over();x.restore()}
function sparkle(a,b,t,n=12,r0=40,r1=230){for(let i=0;i<n;i++){const u=(t*2.6+R(i))%1,an=R(i+30)*6.283,r=r0+u*r1;x.globalAlpha=1-u;x.beginPath();x.moveTo(a+Math.cos(an)*r,b+Math.sin(an)*r);x.lineTo(a+Math.cos(an)*(r+34),b+Math.sin(an)*(r+34));x.strokeStyle=i%2?SUN:'#fff';x.lineWidth=11;x.lineCap='round';x.stroke()}x.globalAlpha=1}
function smoke(a,b,t,al=1){for(let i=0;i<7;i++){const u=(t*.55+i/7)%1;x.globalAlpha=al*(1-u)*.75;x.beginPath();x.arc(a+Math.sin(i*2+t*2)*26+u*46,b-u*250,20+u*52,0,7);x.fillStyle='#C9CEDC';x.fill()}x.globalAlpha=1}
function stamp(s,a,b,p,z,col=SUN,ro=-.08){if(p<=0)return;const k=bk(cl(p));x.save();x.translate(a,b);x.rotate(ro);x.scale(k,k);x.font=`900 ${z}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=z*.26;x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore()}
// 0) 달리다가 바로 맞는다
function s0(t){const sc=t*1500,hit=[0,.95],on=hit.some(q=>t>=q&&t<q+.36),e=Math.min(...hit.map(q=>t>=q?t-q:9)),sk=Math.exp(-e*3.2);x.save();x.translate(540,1100);const z=1.06+.07*sk;x.scale(z,z);x.rotate(Math.sin(t*52)*.02*sk);x.translate(-540+Math.sin(t*88)*20*sk,-1100+Math.cos(t*79)*14*sk);
 storm(t,sc);const hop=46*Math.max(0,Math.sin(Math.min(e,.42)/.42*Math.PI));const cy=1450-hop;if(on)bolt(t<.5?760:250,-60,t<.5?500:470,cy-642,Math.floor(t*14)+3,34,3);
 mood='o';car(490,cy,1.12,t,{light:1,rot:t*17,ro:Math.sin(t*40)*.028*sk,look:[Math.sin(t*22)*.6,-.9],arm:.5+.5*Math.sin(t*32),mx:6+Math.sin(t*46)*9});if(on)sparkle(490,cy-630,t,16);rain(t);x.restore();flash(t,-.14,.26);flash(t,.95,.4);bub(t,.3,2.2,'으아악!',800,960,650,1085)}
// 1) 괜찮나?
function s1(t){storm(t,3450);const up=t<4.35;mood=up?'o':'d';car(490,1450,1.12,t,{look:up?[Math.sin(t*3)*.9,.2]:[.1,-.1],arm:up?0:.5+.5*Math.sin(t*12),my:up?26:0,light:t>4.35||Math.sin(t*9)>0});smoke(350,730,t,1-.5*P(t,4.4,.6));rain(t);
 if(up)for(let i=0;i<3;i++){const a=t*3+i*2.09;x.save();x.translate(497+Math.cos(a)*120,905+Math.sin(a)*30);x.rotate(t*3);x.beginPath();for(let k=0;k<10;k++){const r=k%2?11:26;x.lineTo(Math.cos(k*.628)*r,Math.sin(k*.628)*r)}x.closePath();fs(SUN,INK,6);x.restore()}
 bub(t,4.55,6.2,'어? 멀쩡해!',745,965,620,1080)}
// 2) 타이어 덕분?
function s2(t){x.fillStyle='#FFC94A';x.fillRect(0,0,1080,1920);x.save();x.translate(560,1080);x.rotate(t*.35);x.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<14;i++){x.rotate(6.2832/14);x.beginPath();x.moveTo(0,0);x.lineTo(1700,-150);x.lineTo(1700,150);x.fill()}x.restore();const H=8.3,on=T(t,H,H+.42),e=t-H,k=e>0?Math.exp(-e*4)*Math.sin(e*46):0;
 x.save();x.translate(560,1080);x.scale(1+k*.05,1-k*.05);x.rotate(t<H?t*1.3:H*1.3+k*.05);x.beginPath();x.arc(0,0,360,0,7);fs('#2B2F45',INK,18);for(let i=0;i<26;i++){x.rotate(6.2832/26);rr(-15,-352,30,46,8);x.fillStyle='#4A5070';x.fill()}x.beginPath();x.arc(0,0,206,0,7);fs('#DCE3F0',INK,16);for(let i=0;i<5;i++){x.rotate(6.2832/5);rr(-26,-184,52,130,24);fs('#A9B6D2',INK,9)}x.beginPath();x.arc(0,0,48,0,7);fs('#8E9AB5',INK,11);x.restore();
 tag('고무',560,810,P(t,6.75,.25),SUN,64);if(on){bolt(700,-60,570,730,Math.floor(t*14)+5,36,3);bolt(545,1430,500,1720,Math.floor(t*14)+9,30,1);sparkle(565,740,t,14)}if(e>0){smoke(560,790,t,.8)}
 stamp('땡!',610,1110,P(t,H+.12,.2),250,CORAL);mood=t<H?'':'o';mascot(205,1390,1.12,t,[.9,-.5],t<H?.8+.2*Math.sin(t*9):0);flash(t,H,.4);bub(t,6.95,8.15,'이게 날 지켰나?',350,1010,245,1135)}
// 3) 금속 껍데기로 돌아 나간다
const PL=[[0,-576],[-140,-560],[-216,-470],[-262,-262],[-376,-214],[-372,-84],[-222,-60],[-222,14]],PR=[[0,-576],[112,-560],[190,-470],[282,-262],[400,-200],[402,-84],[232,-60],[232,14]];
function along(p,u){let L=0;const d=[];for(let i=1;i<p.length;i++){const q=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);d.push(q);L+=q}let s=u*L;for(let i=0;i<d.length;i++){if(s<=d[i]){const k=s/d[i];return[lp(p[i][0],p[i+1][0],k),lp(p[i][1],p[i+1][1],k),Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0])]}s-=d[i]}const n=p.length-1;return[p[n][0],p[n][1],1.57]}
function s3(t){x.fillStyle='#20254A';x.fillRect(0,0,1080,1920);x.fillStyle='rgba(120,150,255,.09)';for(let i=0;i<9;i++)for(let k=0;k<13;k++){x.beginPath();x.arc(60+i*120,60+k*150,9,0,7);x.fill()}x.fillStyle='#6B4F3A';x.fillRect(0,1450,1080,500);x.fillStyle=INK;x.fillRect(0,1444,1080,13);x.fillStyle='#8A6A4F';for(let i=0;i<12;i++){x.beginPath();x.ellipse(R(i)*1080,1490+R(i+7)*300,22,10,0,0,7);x.fill()}
 const st=10.75,g=P(t,st,.9);if(t>st-.15)bolt(690,-60,490,1450-1.12*592,Math.floor(t*9)+2,32,2);mood=t<11.2?'o':'d';
 car(490,1450,1.12,t,{metal:1,inside:'#FFF3DC',look:[Math.sin(t*4),-.6],arm:t>13.9?1:0,over:()=>{for(const p of[PL,PR]){x.beginPath();x.moveTo(...p[0]);for(let i=1;i<=40;i++){const q=along(p,i/40*g);x.lineTo(q[0],q[1])}x.lineCap='round';x.lineJoin='round';x.globalAlpha=.35;x.strokeStyle=SUN;x.lineWidth=58+8*Math.sin(t*20);x.stroke();x.globalAlpha=1;x.strokeStyle=SUN;x.lineWidth=20;x.stroke();
  for(let i=0;i<8;i++){const u=(t*.75+i/8)%1;if(u>g)continue;const q=along(p,u);x.save();x.translate(q[0],q[1]);x.rotate(q[2]);x.beginPath();x.moveTo(-20,-24);x.lineTo(24,0);x.lineTo(-20,24);x.closePath();fs('#fff',INK,8);x.restore()}}}});
 if(g>=1)for(const q of[-222,232])for(let r=0;r<3;r++){const u=(t*1.3+r/3)%1;x.globalAlpha=1-u;x.beginPath();x.ellipse(490+q*1.12,1462,30+u*150,8+u*34,0,0,Math.PI);x.strokeStyle=SUN;x.lineWidth=11;x.stroke()}x.globalAlpha=1;
 flash(t,st,.3);tag('금속',820,850,P(t,11.1,.25)*(1-P(t,12.45,.15)),SUN,56);bub(t,12.75,13.95,'나만 빼고 가네?',760,700,585,985);bub(t,14.15,15.4,'찌릿했다면 좋아요!',470,1545,470,1405);thumbUp(850,1535,bk(P(t,14.3,.25))*(1-P(t,15.28,.12))*(1.25+.13*Math.sin(t*13)))}
// 4) 천 지붕이면?
function s4(t){const H=18.15,e=t-H,run=P(t,17.45,.75);storm(t,900);const on=T(t,H,H+.4);if(on)bolt(300,-60,470,1450-1.12*560,Math.floor(t*14)+8,36,3);
 mood='o';car(470,1450,1.12,t,{col:'#FF9DB8',soft:1,empty:t>17.5,look:[.2,-1],arm:t>16.4?.5+.5*Math.sin(t*24):0,mx:6+(t>16.4?Math.sin(t*40)*6:0),ro:e>0?Math.exp(-e*4)*Math.sin(e*50)*.03:0,over:e>.05?()=>{x.save();cabPath();x.clip();x.restore();for(const q of[[-40,-556,.4],[40,-552,-.3]]){x.save();x.translate(q[0],q[1]);x.rotate(q[2]+Math.sin(t*9)*.12);x.beginPath();x.moveTo(-46,-34);x.lineTo(52,-26);x.lineTo(18,8);x.lineTo(40,36);x.lineTo(-30,26);x.closePath();fs('#2B2F45',INK,9);x.restore()}}:null});
 if(run>0&&run<1){mascot(lp(500,1260,run),lp(1080,1330,run)-Math.sin(run*Math.PI)*300,1,t*2.5,[1,0],1)}if(on)sparkle(470,830,t,16);if(e>.1)smoke(470,820,t,1);rain(t);flash(t,H,.42);bub(t,16.1,17.4,'천은... 금속이 아닌데?',600,705,545,985);bub(t,17.5,18.2,'건물로 뛰어!',560,700,Math.min(900,lp(500,1260,run)),lp(1080,1330,run)-Math.sin(run*Math.PI)*300-200)}
// 5) 창문 올리고 금속에서 손 떼기
function s5(t){storm(t,300,1700);const w=lp(.12,1,io(P(t,20.75,1.1))),b=P(t,22.35,.25);mood=t<22.4?'':'o';car(430,1790,1.95,t,{win:w,look:t<22.4?[.1,-.9]:[-.7,.9],arm:0,light:0,mx:10});rain(t,34,2600,.4);
 if(t<22.3){for(let i=0;i<3;i++){const u=(t*1.4+i/3)%1;x.globalAlpha=Math.sin(u*Math.PI);x.save();x.translate(905,1230-u*230);x.rotate(-Math.PI/2);arrow(-40,0,90,30,SUN);x.restore()}x.globalAlpha=1}
 if(b>0){const hx=362,hy=1379,o=1+.12*Math.sin(t*12);x.save();x.translate(hx,hy);x.scale(bk(b)*o,bk(b)*o);x.beginPath();x.arc(0,0,112,0,7);x.strokeStyle=INK;x.lineWidth=44;x.stroke();x.strokeStyle=CORAL;x.lineWidth=24;x.stroke();x.beginPath();x.moveTo(-78,-78);x.lineTo(78,78);x.strokeStyle=INK;x.lineWidth=44;x.stroke();x.strokeStyle=CORAL;x.lineWidth=24;x.stroke();x.restore()}
 tag('마지막 천둥 뒤 30분까지',520,640+14,P(t,22.75,.25),SUN,52)}
// 6) 구독 표지판에 번개
function s6(t){const H=25.75,on=t>=H,e=t-H;storm(t,1300);x.save();if(on)x.translate(Math.sin(t*90)*12*Math.exp(-e*7),0);cloud(650,760,3,'#4B5389');cloud(510,720,2.2,'#5A6397');if(T(t,H,H+.5))bolt(670,820,670,1010,Math.floor(t*14)+4,34,0);
 rr(646,1180,48,300,8);fs('#8E9AB5',INK,12);const k=on?1+.16*Math.exp(-e*8)*Math.cos(e*26):1;x.save();x.translate(670,1110);x.scale(k,k);if(on){x.globalAlpha=.4;rr(-300,-122,600,244,80);x.fillStyle=SUN;x.fill();x.globalAlpha=1}rr(-262,-92,524,184,56);fs(on?SUN:'#4A5378',INK,14);txt(on?'구독 중':'구독',on?-44:0,4,104,on?INK:'#A9B6D2');if(on){x.beginPath();x.moveTo(140,4);x.lineTo(164,32);x.lineTo(212,-28);x.strokeStyle=INK;x.lineWidth=22;x.lineCap='round';x.lineJoin='round';x.stroke()}x.restore();if(T(t,H,H+.6))sparkle(670,1010,t,16);
 mood=on?'d':'';car(228,1450,.56,t,{look:[1,-.7],arm:on?1:0,rot:0});x.restore();rain(t,26,2600,.28);flash(t,H,.4)}
const SC=[[0,s0],[2.3,s1],[6.4,s2],[10.3,s3],[15.6,s4],[20.3,s5],[24.2,s6]];
function wipe(t,b){const d=.2,q=(t-(b-d))/(2*d);if(q<=0||q>=1)return;const L=lp(-1500,1500,q);x.save();x.translate(L,0);const z=(o)=>{x.beginPath();x.moveTo(o,-20);for(let i=0;i<=8;i++)x.lineTo(o+(i%2?130:0),i*245);x.lineTo(o+1300,1960);for(let i=8;i>=0;i--)x.lineTo(o+1300+(i%2?130:0),i*245);x.closePath()};z(-110);fs(SUN,INK,20);x.restore()}
function draw(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=SC.length-1;while(SC[i][0]>t)i--;x.save();SC[i][1](t);x.restore();x.globalAlpha=1;for(const s of SC.slice(1))wipe(t,s[0]);
 cap(t,0,2.2,['달리는 차에','*번개*가 떨어지면?']);cap(t,2.5,4.3,['안에 탄 사람은','*괜찮을까요?*']);cap(t,4.45,6.25,['보통은','*무사합니다*']);cap(t,6.6,8.2,['*고무 타이어*','덕분일까요?']);cap(t,8.45,10.15,['고무로는 번개를','*못 막아요*']);cap(t,10.5,12.4,['진짜 비밀은','*금속 껍데기*']);cap(t,12.6,15.45,['전기가 *겉으로*','돌아 땅으로!']);
 cap(t,15.8,17.5,['그럼 지붕이','*천*이라면?']);cap(t,18.3,20.15,['오픈카는 지붕을','*닫아도* 위험해요']);cap(t,20.5,22.25,['차 안에선','*창문* 끝까지!']);cap(t,22.4,24.05,['*금속*에서','손 떼고 기다리기']);cap(t,24.4,27.7,['다음 번개는','*구독*에 쾅!'])}
window.grab=t=>{draw(t);return c.toDataURL('image/jpeg',.92).slice(23)}
