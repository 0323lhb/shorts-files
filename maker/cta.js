function thumbUp(a,b,k){if(k<=0)return;x.save();x.translate(a,b);x.scale(k,k);x.rotate(-.12);rr(-44,-8,24,52,8);fs('#fff',INK,7);x.beginPath();x.moveTo(-14,-6);x.lineTo(4,-46);x.quadraticCurveTo(24,-48,20,-22);x.lineTo(17,-10);x.lineTo(42,-10);x.quadraticCurveTo(54,-6,50,8);x.lineTo(42,36);x.quadraticCurveTo(39,44,28,44);x.lineTo(-14,44);x.closePath();fs(SUN,INK,7);x.restore()}
function hangSub(t,t0,cx,cy,press){if(t<t0)return;const q=eo(P(t,t0,.38)),y=lp(-160,cy,q),a=.13*Math.sin((t-t0)*7.5)*Math.exp(-(t-t0)*1.7),on=t>=press,d=on?Math.exp(-(t-press)*9):0,k=on?1-.1*d*Math.cos((t-press)*24):1;
 x.save();x.translate(cx,-500);x.rotate(a);x.translate(0,500);
 x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(0,-40);x.lineTo(0,y-292);x.strokeStyle=INK;x.lineWidth=26;x.stroke();x.strokeStyle='#C9CEDC';x.lineWidth=10;x.stroke();
 const ring=()=>{x.beginPath();x.arc(0,y-122,42,0,7);x.strokeStyle=INK;x.lineWidth=34;x.stroke();x.strokeStyle=SUN;x.lineWidth=16;x.stroke()};
 const hook=()=>{x.beginPath();x.moveTo(0,y-292);x.lineTo(0,y-250);x.bezierCurveTo(74,y-232,74,y-150,6,y-148);x.quadraticCurveTo(-46,y-150,-50,y-196);x.strokeStyle=INK;x.lineWidth=46;x.stroke();x.strokeStyle='#C9CEDC';x.lineWidth=26;x.stroke()};
 ring();hook();
 x.translate(0,y);x.scale(k,k);rr(-250,-84,500,196,64);x.fillStyle=INK;x.fill();rr(-250,-104+(on?14:0),500,196,64);fs(on?'#fff':CORAL,INK,12);
 txt(on?'구독 중':'구독',on?-46:0,-4+(on?14:0),on?98:112,on?INK:'#fff');if(on){x.beginPath();x.moveTo(134,8);x.lineTo(158,34);x.lineTo(202,-22);x.strokeStyle='#17A38B';x.lineWidth=22;x.stroke()}x.restore()}

// 썸네일 글자: 줄마다 굵은 테두리. 가운데 2:3 칸(y 150~1770) 안에 둔다.
function bigText(lines,y,z,col,rot=-.04){x.save();x.translate(540,y);x.rotate(rot);x.font=`900 ${z}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';lines.forEach((s,i)=>{let zz=z;x.font=`900 ${zz}px ${F}`;while(x.measureText(s).width>930){zz-=4;x.font=`900 ${zz}px ${F}`}const yy=i*z*1.08;x.strokeStyle=INK;x.lineWidth=zz*.30;x.strokeText(s,0,yy+8);x.fillStyle=col[i]||'#fff';x.fillText(s,0,yy)});x.restore()}
