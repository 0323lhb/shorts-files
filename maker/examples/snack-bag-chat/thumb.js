function thumb(){const t=.6;x.fillStyle='#FFD98A';x.fillRect(0,0,1080,1920);x.save();x.translate(560,1080);for(let i=0;i<14;i++){x.rotate(6.283/14);x.beginPath();x.moveTo(0,0);x.lineTo(1700,-170);x.lineTo(1700,170);x.closePath();x.fillStyle='rgba(255,255,255,.28)';x.fill()}x.restore();
 x.fillStyle='#E8A94C';x.fillRect(0,1650,1080,270);x.fillStyle=INK;x.fillRect(0,1642,1080,12);shade(660,320,1660);shade(210,170,1660);
 bag(665,1175,2.15,.05,{fill:.42,t,jump:0,open:0,inner:()=>{x.save();x.translate(0,-78);x.rotate(-.06);txt('텅~',0,0,104,CORAL);x.restore()}});
 mood='o';mascot(205,1470,1.45,t,[.9,-.7],1);
 bigText(['절반은','어디 갔어?'],330,205,['#fff',SUN])}
