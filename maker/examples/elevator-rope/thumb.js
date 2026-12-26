function thumb(){shaft(0);
 for(const [i,q] of [[0,-150],[1,-85],[2,85],[3,150]].entries()){const xx=540+q[1];rope([[xx,-20],[xx+(i%2?14:-14),120],[xx+(i%2?-22:22),235]],17)}
 rope([[540,-20],[540,1000]],30);for(const q of [[-1,150],[-1,85],[1,85],[1,150]]){const xx=540+q[0]*q[1];rope([[xx,985],[xx+q[0]*12,930],[xx+q[0]*62,948]],17)}
 x.save();x.translate(690,745);x.scale(1.85,1.85);scis(0,0,.25);x.restore();
 x.save();x.translate(540,1340);x.scale(1.2,1.2);x.translate(-500,-1180);mood='o';car(910,.6,{look:[0,-1],arm:1});x.restore();
 bigText(['추락할까?'],395,232,[SUN])}
