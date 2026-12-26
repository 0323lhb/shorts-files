
const c=document.getElementById('c'),x=c.getContext('2d');
const INK='#1E1B3A',CREAM='#FFF6E6',WALL='#F2DFC2',WALL2='#E3C9A3',CORAL='#FF5A3C',SKY='#5EC4F2',SKY2='#BFE9FB',DEEP='#23408F',SUN='#FFD23F',MINT='#17A38B',GLASS='rgba(190,235,255,.55)';
const F="'Noto Sans CJK KR'";
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),P=(t,a,d)=>cl((t-a)/d),eo=p=>1-Math.pow(1-p,3),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const bk=p=>{const s=1.7;p-=1;return p*p*((s+1)*p+s)+1},lp=(a,b,p)=>a+(b-a)*p,R=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const tri=v=>{v=((v%2)+2)%2;return v<1?v:2-v};
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function fs(f,s=INK,w=10){if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.lineJoin='round';x.lineCap='round';x.stroke()}}
function txt(s,a,b,z,col,al='center'){x.font=`900 ${z}px ${F}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(s,a,b)}
function cloud(a,b,s,col='#fff'){x.save();x.translate(a,b);x.scale(s,s);x.fillStyle=col;x.beginPath();x.arc(-70,0,45,0,7);x.arc(-15,-32,62,0,7);x.arc(60,-6,50,0,7);x.rect(-70,0,130,44);x.fill();x.restore()}
function arrow(a,b,len,w=26,col=CORAL){if(len<8)return;x.save();x.translate(a,b);x.beginPath();const h=Math.min(48,len*.6);x.moveTo(0,-w/2);x.lineTo(len-h,-w/2);x.lineTo(len-h,-w*1.25);x.lineTo(len,0);x.lineTo(len-h,w*1.25);x.lineTo(len-h,w/2);x.lineTo(0,w/2);x.closePath();fs(col,INK,8);x.restore()}
// 채널 캐릭터: 물음표 꼭지 달린 콩
function mascot(a,b,s,t,look=[0,0],arm=0){x.save();x.translate(a,b+Math.sin(t*5)*5);x.scale(s,s);
 x.beginPath();x.moveTo(-34,88);x.lineTo(-34,122);x.moveTo(34,88);x.lineTo(34,122);fs(null,INK,16);
 x.beginPath();x.moveTo(82,10);x.quadraticCurveTo(128,lp(40,-10,arm),lp(118,146,arm),lp(66,-84,arm));fs(null,INK,16);
 x.beginPath();x.moveTo(-82,10);x.quadraticCurveTo(-120,40,-108,68);fs(null,INK,16);
 x.save();x.translate(0,-96);x.rotate(Math.sin(t*4)*.07);
 const hk=()=>{x.beginPath();x.moveTo(0,0);x.lineTo(0,-24);x.quadraticCurveTo(2,-44,24,-56);x.arc(4,-86,36,.95,Math.PI*1.02,true)};
 const tip=()=>{x.beginPath();x.moveTo(-41,-88);x.lineTo(-36,-44);x.lineTo(-10,-68);x.lineTo(-23,-72);x.lineTo(-23,-88);x.closePath()};
 x.lineCap='butt';x.lineJoin='round';hk();x.strokeStyle=INK;x.lineWidth=36;x.stroke();tip();x.lineWidth=18;x.stroke();
 hk();x.strokeStyle='#C3CCDD';x.lineWidth=18;x.stroke();tip();x.fillStyle='#C3CCDD';x.fill();
 x.save();x.translate(-3,-2);hk();x.strokeStyle='#fff';x.lineWidth=5;x.stroke();x.restore();
 rr(-27,-14,54,24,8);fs('#8E9AB5',INK,9);x.restore();
 rr(-97,-100,194,204,58);fs(CORAL,INK,11);
 x.beginPath();x.moveTo(-70,-38);x.quadraticCurveTo(-70,-76,-34,-78);x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=11;x.lineCap='round';x.stroke();
 if(back){x.restore();return}
 const bl=(((t+1.4)%2.7+2.7)%2.7)<.11?.12:1;for(const q of[-36,36]){x.save();x.translate(q,-18);x.scale(1,bl);x.beginPath();x.arc(0,0,29,0,7);fs('#fff',INK,7);x.beginPath();x.arc(look[0]*11,look[1]*11,13,0,7);x.fillStyle=INK;x.fill();x.restore()}
 if(mood==='o'){x.beginPath();x.ellipse(0,40,15,20,0,0,7);fs(INK,INK,4)}else if(mood==='d'){x.beginPath();x.arc(0,26,24,0,Math.PI);x.closePath();fs('#fff',INK,8)}else{x.beginPath();x.arc(0,30,17,.15,Math.PI-.15);fs(null,INK,8)}x.restore()}
function sky(a,b,w,h,t){const g=x.createLinearGradient(0,b,0,b+h);g.addColorStop(0,SKY);g.addColorStop(1,SKY2);x.fillStyle=g;x.fillRect(a,b,w,h)}
const HX=540,HY=1330;
function cabin(t,z,ring,fog=0){x.fillStyle=WALL;x.fillRect(0,0,1080,1920);x.save();x.translate(HX,lp(HY,1130,cl(z-1)));x.scale(z,z);x.translate(-HX,-HY);
 x.fillStyle=WALL2;x.fillRect(-60,-400,14,3000);x.fillRect(1126,-400,14,3000);
 rr(180,590,720,980,300);fs('#FFF3DC',INK,12);rr(250,660,580,840,235);fs('#D9BE97',INK,10);
 x.save();rr(280,690,520,780,210);x.clip();sky(280,690,520,780);x.beginPath();x.arc(660,860,62,0,7);x.fillStyle=SUN;x.fill();
 for(let i=0;i<4;i++){const px=((R(i)*900-t*(40+i*18))%900+900)%900+90;cloud(px,[1010,1160,900,1300][i],[1,1.25,.7,.9][i])}
 x.beginPath();x.moveTo(280,1400);x.lineTo(560,1408);x.lineTo(690,1360);x.lineTo(720,1362);x.lineTo(650,1470);x.lineTo(280,1470);x.closePath();fs('#fff',INK,8);
 if(fog>0){x.globalAlpha=fog*.88;x.fillStyle='#EEF6FA';x.fillRect(280,690,520,780);x.globalAlpha=1}
 x.globalAlpha=.35;x.beginPath();x.moveTo(330,1000);x.lineTo(560,690);x.lineTo(640,690);x.lineTo(330,1110);x.closePath();x.fillStyle='#fff';x.fill();x.globalAlpha=1;
 x.restore();rr(280,690,520,780,210);fs(null,INK,10);
 x.beginPath();x.arc(HX,HY,15,0,7);fs(INK,'#fff',6);
 if(ring>0){x.beginPath();x.arc(HX,HY,62,-Math.PI/2,-Math.PI/2+Math.PI*2*ring);fs(null,INK,24);fs(null,CORAL,14)}
 x.restore()}
function cap(t,a,b,lines,y=330){if(t<a||t>=b)return;const o=1-P(t,b-.14,.14);lines.forEach((ln,i)=>{const p=a<=0?1:bk(P(t,a+i*.1,.28));if(p<=0)return;const parts=ln.split('*');x.font=`900 100px ${F}`;let w=parts.reduce((s,q)=>s+x.measureText(q).width,0);
 x.save();x.globalAlpha=cl(p*2)*o;x.translate(540,y+i*152);x.scale(p,p);rr(-w/2-38,-72,w+76,144,30);x.fillStyle=INK;x.fill();let k=-w/2;parts.forEach((q,j)=>{txt(q,k,4,100,j%2?SUN:'#fff','left');k+=x.measureText(q).width});x.restore()})}
let mood='',back=false;
function bub(t,a,b,s,cx,cy,tx,ty){if(t<a||t>=b)return;const p=bk(P(t,a,.25))*(1-P(t,b-.12,.12));if(p<=0)return;x.save();x.translate(tx,ty);x.scale(p,p);x.translate(cx-tx,cy-ty);x.font=`900 58px ${F}`;const w=x.measureText(s).width+76;
 const dx=tx-cx,dy=ty-cy;const tail=()=>{x.beginPath();const sx=dx<0?-w/2+10:w/2-10,sy=dy<0?-40:40;if(Math.abs(dx)>Math.abs(dy)){x.moveTo(sx,-20);x.lineTo(dx,dy);x.lineTo(sx,24)}else{const m=Math.max(-w/2+50,Math.min(w/2-50,dx));x.moveTo(m-26,sy);x.lineTo(dx,dy);x.lineTo(m+26,sy)}x.closePath()};
 tail();fs('#fff',INK,18);rr(-w/2,-54,w,108,44);fs('#fff',INK,9);tail();x.fillStyle='#fff';x.fill();txt(s,0,3,58,INK);x.restore()}

const T=(t,a,b)=>t>=a&&t<b;
function X(a,b,s){x.beginPath();x.moveTo(a-s,b-s);x.lineTo(a+s,b+s);x.moveTo(a+s,b-s);x.lineTo(a-s,b+s);x.lineCap='round';x.strokeStyle=INK;x.lineWidth=30;x.stroke();x.strokeStyle=CORAL;x.lineWidth=16;x.stroke()}
function tag(s,a,b,p,col='#fff',z=52){if(p<=0)return;x.save();x.translate(a,b);const k=bk(cl(p));x.scale(k,k);x.font=`900 ${z}px ${F}`;const w=x.measureText(s).width+56;rr(-w/2,-z*.88,w,z*1.76,26);fs(col,INK,8);txt(s,0,3,z,INK);x.restore()}
