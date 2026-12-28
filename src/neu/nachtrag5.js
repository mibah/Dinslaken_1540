// Altstadt genauer: Adler-Apotheke, Zorbas, Eiscafe am Altmarkt; dazu die Ecke Karl-Heinz-Klingen-Strasse / Krengelstrasse nach dem Luftbild von 1998
import { LAGE as L } from './stoffe2.js'; import { linb, wand } from './haeuser2.js'; import { hoehe } from './gelaende.js'; import * as THREE_ from 'three'; import { baueGarten } from './garten.js'; import { baueMuseum } from './museum.js'; import { baueTheater } from './theater.js';
export function baueNachtrag5({B,N,K,T,lin,fe,tafel,balken3,bau,lok,an,walm,flach,stoss,recht}){
  const WEISS=lin('f1efe8'),GRAU=lin('8f9294'),DUNKEL=lin('2f3133'),STEIN=lin('d6d2c6'),EISEN=lin('26282a'),HOLZ=[.8,.62,.48];
  const vier=(P,y,sock,n,gh,lage,f,o={})=>{ for(let i=0;i<4;i++) wand(N,P[i],P[(i+1)%4],y,sock,n,gh,lage,f,{stein:o.stein,achse:o.achse||3,egu:1,u0:i,tief:o.tief,blind:(o.blind||[]).includes(i)}); };
  const schirm=(x,y,z,r,f)=>{ B.setz(x,y,z,0); B.kasten('stahl',0,0,0,.07,2.75,.07,GRAU).kasten('stein',0,0,0,.6,.12,.6,[.9,.9,.9]); for(let k=0;k<8;k++){ const a=k*.7854,b=a+.7854; for(const [p,q,g] of [[a,b,1],[b,a,.62]]) B.poly('matt',[[r*Math.sin(p),2.2,r*Math.cos(p)],[r*Math.sin(q),2.2,r*Math.cos(q)],[0,2.8,0]],f.map(v=>v*g)); } };
  const tisch=(x,z,o={})=>{ const y=hoehe(x,z),f=o.f||EISEN; B.setz(x,y,z,0); B.rund('matt',0,.7,0,.42,.42,.04,14,o.t||WEISS,{offen:false}).kasten('stahl',0,0,0,.06,.7,.06,GRAU).kasten('stahl',0,0,0,.44,.03,.44,GRAU); for(let k=0;k<(o.n||4);k++){ const a=(o.a||0)+k*Math.PI*2/(o.n||4),q=[x+Math.sin(a)*.82,z+Math.cos(a)*.82]; B.setz(q[0],y,q[1],a+Math.PI); B.kasten('matt',0,.44,0,.42,.04,.42,f,{unten:1}).kasten('matt',0,.48,-.2,.42,.42,.04,f); for(const [u,v] of [[-.18,-.18],[.18,-.18],[.18,.18],[-.18,.18]]) B.kasten('stahl',u,0,v,.03,.44,.03,GRAU); } K.kreis(x,z,.62,y-1,y+1.1); if(o.s) schirm(x,y,z,o.r||1.5,o.s); };
  const kuebel=(x,z,h=1)=>{ const y=hoehe(x,z); B.setz(x,y,z,0); B.rund('matt',0,0,0,.26,.34,.5,12,lin('8a8d8c')); B.form('laub',new THREE_.IcosahedronGeometry(.42*h,1).translate(0,.5+.34*h,0),[.55,.72,.42]); K.kreis(x,z,.34,y-1,y+1.2); };

  // ==== Adler-Apotheke, Duisburger Strasse 51: Haus 13,5 x 16,1 m, links daneben das Tor zum Garten. Fassade nach Fotos
  { const g0=[100.9,130.9],w=4.73,D=16.1,W=13.5,q0=lok(g0,w),p=q0(.95,0),P=recht(p,w,W,D),y=Math.min(...P.map(q=>hoehe(...q)))+.03,e0=4.2,H=y+11.7, ROT=linb('a66552'),PUTZG=linb('a39c8b'),CREME=linb('e8e0cd');
    vier(P,y,.45,1,e0-.45,L.glatt,PUTZG,{blind:[0,1,2,3]}); wand(N,P[0],P[1],y+e0,0,2,3.75,L.klinker,ROT,{stein:1,blind:true,tief:0}); for(const i of [1,2,3]) wand(N,P[i],P[(i+1)%4],y+e0,0,2,3.75,L.putz,CREME,{achse:3.6,tief:0,egu:1,u0:i,eg:L.putz}); walm(P,H,4.4,4.6,4.6,linb('4c4a4c'),.55); stoss(P,y-5,H+2);
    const F=()=>{ const q=lok(p,w)(0,D/2); B.setz(q[0],y,q[1],w); }; F();
    // Sockel, Gesimse, Fallrohre
    B.kasten('matt',0,-.5,.03,W,.85,.1,lin('55524c'),{ohne:'h'}).kasten('matt',0,e0+3.72,.05,W+.1,.32,.16,lin('ded8c6'),{ohne:'h',unten:1}).kasten('matt',0,11.3,.14,W+.5,.42,.36,WEISS,{ohne:'h',unten:1}); for(const x of [-3.3,3.35]) B.kasten('stahl',x,0,.12,.12,11.3,.12,GRAU,{ohne:'h'});
    // Erdgeschoss: vier Schaufenster, oben Bleiglas, in der Mitte die Tuer mit zwei Stufen
    for(const [x,b] of [[-4.7,1.8],[-1.95,1.4],[1.98,1.4],[4.92,1.92]]){ fe(B,x,.95,b,2.6,.02); B.kasten('matt',x,2.72,.1,b-.1,.8,.03,lin('6b7d74'),{ohne:'h'}).kasten('matt',x,2.68,.12,b,.07,.04,WEISS,{ohne:'h'}); for(let i=1;i<6;i++) B.kasten('matt',x-b/2+i*b/6,2.74,.13,.025,.76,.01,EISEN,{ohne:'h'}); }
    B.kasten('dunkel',0,.38,.02,1.3,3.15,.05).kasten('matt',0,.4,.06,1.08,2.2,.06,lin('4b3626'),{ohne:'h'}).kasten('scheibe',0,1.05,.1,.7,1.4,.03).kasten('matt',0,2.7,.06,1.16,.85,.04,lin('6b7d74'),{ohne:'h'}).kasten('matt',0,2.62,.09,1.26,.08,.05,WEISS,{ohne:'h'}).kasten('stein',0,-.05,.55,1.9,.25,1.1,[.95,.95,.94]).kasten('stein',0,.18,.36,1.6,.2,.72,[.95,.95,.94]); for(const x of [-.86,.86]) B.kasten('eisen',x,2.0,.14,.14,.5,.16);
    // Vordach an der Stelle des alten Balkons
    B.kasten('matt',0,e0-.12,.6,6.6,.32,1.2,STEIN,{unten:1}).kasten('stahl',0,e0+.2,.6,6.6,.05,1.22,GRAU);
    // Obergeschosse: Mitte dreiteilig, aussen je ein breites Sprossenfenster
    for(const [yy,h] of [[e0+.78,1.95],[e0+4.5,1.75]]) for(const [x,b,n] of [[-4.62,1.55,4],[-1.9,.95,3],[0,1.5,4],[1.9,.95,3],[4.78,1.55,4]]){ B.kasten('matt',x,yy-.15,.02,b+.38,h+.3,.08,STEIN,{ohne:'h'}).kasten('matt',x,yy-.24,.1,b+.46,.11,.2,STEIN,{ohne:'h',unten:1}); fe(B,x,yy,b,h,.05,{n,q:[.26,.5,.74]}); }
    // Ausleger und Schrift
    balken3(B,'eisen',[-6.1,5.1,.05],[-6.1,5.1,1.15],.05,.05); balken3(B,'eisen',[-6.1,5.6,.05],[-6.1,5.12,.8],.035,.035); B.kasten('matt',-6.1,4.24,.8,.1,.78,.7,lin('2c3a30'),{unten:1}); tafel(B,T.neu('Adler-Apotheke',{bg:'#efe9d8',fg:'#7d1d16',s:74}),0,4.1,1.215,2.8,.28);
    const gruen=baueGarten({B,N,K,lin,fe,balken3,bau,lok,an,recht,q0,w,D,P,y,PUTZG,EISEN,WEISS}); baueMuseum({B,N,K,T,lin,fe,tafel,balken3,lok,an,flach,stoss,gruen}); baueTheater({B,K,T,lin,tafel,balken3,an,gruen}); }

  // ==== Zorbas, Duisburger Strasse 40
  { const p=[70.9,99],w=1.885,W=10.8,D=14.5,P=recht(p,w,W,D),y=Math.min(...P.map(q=>hoehe(...q)))+.03,H=y+6.4; vier(P,y,.4,2,3,L.putz,linb('ece7da'),{blind:[0]}); walm(P,H,4.2,4,4,linb('7d4436')); stoss(P,y-5,H+2);
    const q=lok(p,w),F=q(0,D/2); B.setz(F[0],y,F[1],w); const BLAU=lin('1f4f8f'); B.kasten('matt',0,-.4,.03,W,.8,.1,lin('7d786c'),{ohne:'h'}).kasten('matt',0,6.05,.12,W+.4,.3,.3,WEISS,{ohne:'h',unten:1});
    for(const x of [-3.6,3.6]){ fe(B,x,.95,2.4,1.65,.03,{n:3,r:BLAU}); B.kasten('matt',x,.8,.18,2.6,.14,.34,lin('6d4a33'),{ohne:'h'}); for(let i=0;i<6;i++) B.kasten('laub',x-1.05+i*.42,.93,.2,.34,.22,.26,i%2?[.9,.35,.35]:[.5,.75,.4],{ohne:'h'}); }
    B.kasten('stein',0,-.1,.5,2,.24,1,[.95,.95,.94]).kasten('matt',0,.12,.05,1.35,2.45,.08,BLAU,{ohne:'h'}).kasten('scheibe',0,.9,.1,.85,1.45,.03); for(const x of [-1.15,1.15]){ B.kasten('eisen',x,1.95,.16,.18,.42,.2); K.kreis(...q(x*1.35,D/2+.55),.3,y-1,y+1.3); const v=q(x*1.35,D/2+.55); B.setz(v[0],y,v[1],0); B.rund('matt',0,0,0,.2,.27,.5,10,BLAU); B.form('laub',new THREE_.IcosahedronGeometry(.34,1).translate(0,.82,0),[.55,.72,.45]); B.setz(F[0],y,F[1],w); }
    for(const x of [-3.7,-1.25,1.25,3.7]) fe(B,x,3.95,1.2,1.45,.03,{n:2}); tafel(B,T.neu('ZORBAS',{bg:'#1f4f8f',fg:'#ffffff',s:84}),0,2.95,.12,3.6,.62); tafel(B,T.neu('Griechisches Restaurant',{bg:'#f4f1e8',fg:'#1f4f8f'}),0,2.62,.13,3.6,.3);
    B.poly('matt',[[-W/2+.3,2.55,1.15],[-1.95,2.55,1.15],[-1.95,3.0,.1],[-W/2+.3,3.0,.1]],WEISS).poly('matt',[[1.95,2.55,1.15],[W/2-.3,2.55,1.15],[W/2-.3,3.0,.1],[1.95,3.0,.1]],WEISS).poly('matt',[[-1.95,2.54,1.15],[-W/2+.3,2.54,1.15],[-W/2+.3,2.99,.1],[-1.95,2.99,.1]],lin('b9b6ac')).poly('matt',[[W/2-.3,2.54,1.15],[1.95,2.54,1.15],[1.95,2.99,.1],[W/2-.3,2.99,.1]],lin('b9b6ac')); for(const s of [-1,1]) for(let i=0;i<5;i++) balken3(B,'matt',[s*(2.3+i*.68),2.565,1.14],[s*(2.3+i*.68),3.015,.1],.3,.012,BLAU);
    // Biergarten neben dem Haus, zur Strasse hin eine niedrige Hecke
    const G=q(W/2,0); void G; for(const [u,v,s] of [[W/2+2.1,4.6,1],[W/2+2.1,1.4,1],[W/2+4.4,3,0]]){ const t=q(u,v); if(K.frei(t[0],t[1],1.1,hoehe(...t))) tisch(t[0],t[1],{f:BLAU,a:u,s:s?WEISS:null}); }
    { const a=q(W/2+.5,D/2-.4),b=q(W/2+5,D/2-.4),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],yh=hoehe(...m); B.setz(m[0],yh,m[1],w); for(let i=0;i<8;i++) if(i!==3&&i!==4) B.kasten('laub',-2+i*.57,-.2,0,.6,1.15,.5,[.42,.6,.36]); for(const u of [-1.4,1.4]){ const c=lok(m,w)(u,0); K.kasten(c[0],c[1],.85,.28,w,yh-1,yh+1); } } }

  // ==== Eiscafe am Altmarkt 3
  { const P=[[6.1,5],[5.6,16.3],[14.3,19.1],[15.8,2.4]],y=Math.min(...P.map(q=>hoehe(...q)))+.03,H=y+6.5; vier(P,y,.3,2,3.1,L.putz,linb('efe3c6'),{blind:[0]}); walm(P,H,3.7,4.2,4.2,linb('6f4337')); stoss(P,y-5,H+1.8);
    const q=an(P[0],P[1],y),W=q.l,R=lin('b5342c'); B.kasten('matt',0,6.1,.12,W+.4,.3,.3,WEISS,{ohne:'h',unten:1}); fe(B,-3.5,.55,3.4,2.05,.03,{n:3}); fe(B,3.9,.55,2.7,2.05,.03,{n:2}); B.kasten('matt',-.55,.02,.05,1.5,2.6,.08,WEISS,{ohne:'h'}).kasten('scheibe',-.55,.15,.1,1.2,2.3,.03).kasten('matt',1.35,.02,.25,1.7,1.12,.55,WEISS).kasten('scheibe',1.35,1.14,.38,1.6,.4,.28).kasten('dunkel',1.35,1.55,.04,1.6,1.05,.05);
    for(const [i,c] of [[0,'f3c6cf'],[1,'c9e0b4'],[2,'f1e3a6'],[3,'7a4a30'],[4,'f4efe2'],[5,'c0455a']].map(([i,c])=>[i,lin(c)])) B.kasten('matt',.72+i*.25,1.15,.4,.22,.14,.24,c); for(const x of [-4,-1.4,1.4,4]) fe(B,x,3.95,1.15,1.5,.03,{n:2,q:.6});
    tafel(B,T.neu('Eis-Boutique',{bg:'#ffffff',fg:'#b5342c',s:80}),-.4,2.95,.12,4.4,.66); tafel(B,T.neu('Massimo · Eiscafé',{bg:'#b5342c',fg:'#ffffff'}),3.6,3.0,.12,2.7,.46);
    for(let i=0;i<14;i++){ const x=-W/2+.3+(i+.5)*(W-.6)/14; balken3(B,'matt',[x,2.45,1.5],[x,2.9,.1],(W-.6)/14,.02,i%2?R:WEISS); }
    // Eistuete als Aufsteller
    { const t=[4.6,3.6],yt=hoehe(...t); B.setz(t[0],yt,t[1],0); B.rund('matt',0,.05,0,.05,.26,.95,14,lin('d9a55c')).rund('stein',0,0,0,.22,.2,.08,12,[.8,.8,.8]); for(const [x,z,c,h] of [[-.12,.05,'f3c6cf',1.12],[.13,.03,'7a4a30',1.12],[0,-.02,'f4efe2',1.36]]) B.form('matt',new THREE_.IcosahedronGeometry(.2,2).translate(x,h,z),lin(c)); K.kreis(...t,.35,yt-1,yt+1.7); }
    // Draussen sitzen: die hellen Schirme sind auf dem Luftbild von 1998 zu sehen
    let n=0; for(const x of [-3.3,-.6]) for(const z of [4.2,7.2,10.2,13.2]){ if(K.frei(x,z,.9,hoehe(x,z))) tisch(x,z,{f:lin('c8c2b2'),a:z,s:n++%2?null:lin('efe6cf'),r:1.75}); } }

  // Johannahaus suedlich der Kirche: der Nordfluegel, die anderen beiden stehen in haeuser98.js
  bau([48.3,67.6],.507,12,8,{n:2,gh:2.8,lage:L.klinker,f:linb('a87a68'),stein:1,st:.9,dach:linb('4a4a4e')},hoehe(48.3,67.6)+.05,6);

  // ==== Ecke Karl-Heinz-Klingen-Strasse / Krengelstrasse, Stand Luftbild 1998. Ohne Firmennamen
  { const halle={n:1,gh:6.4,lage:L.blech,f:linb('b9bdbd'),flach:true,achse:4,sock:.2},dunkel={...halle,f:linb('8f9696'),gh:5.6},klein={n:1,gh:3.6,lage:L.putz,f:linb('cfcabd'),flach:true,achse:3.4,sock:.2};
    for(const [x,z,W,D,w,s] of [[1182.4,-194,75,16.6,-.167,halle],[1181.3,-179.2,71,12,-.167,dunkel],[1190.5,-166.5,46,14,-.19,{...dunkel,gh:4.6}],[1257,-160,9.6,28,-.05,klein],[1250.5,-116.5,17,27,-.1,{...halle,gh:5}],[1232.5,-100,42,8,-.69,{...klein,f:linb('e6e6e2')}],[1211.5,-123,13,10,-.69,klein],[1338,-76,17,34,-.1,{...halle,f:linb('9a6a55'),gh:5}],[1340.8,-172.5,18.5,31,-.06,{n:1,gh:5,lage:L.buero,f:linb('eceae4'),flach:true,achse:3.4,sock:.2}],[1325,-172,13,27,-.06,{n:1,gh:4.4,lage:L.tor,f:linb('d5d2c8'),flach:true,achse:4.2,sock:.1}]]) bau([x,z],w,W,D,s,hoehe(x,z));
    // Oberlichter der weissen Halle
    { const y=hoehe(1340.8,-172.5)+5.75; B.setz(1340.8,y,-172.5,-.06); for(let i=0;i<8;i++) B.kasten('scheibe',0,.0,-9+i*2.6,11,.35,1.5,[.7,.75,.8]).kasten('stahl',0,.35,-9+i*2.6,11.2,.06,1.7,GRAU); }
    // Das Schnellrestaurant: 27 x 20 m, flach, rundum ein schraeges rotes Dachband
    { const p=[1283.6,-162.8],w=-.05,W=26.6,D=19.6,y=hoehe(...p)+.05,h=3.5,Q=lok(p,w),R=linb('8e3b2c'); const P=recht(p,w,W,D); vier(P,y,.3,1,h-.3,L.klinker,linb('b98d6f'),{stein:1,blind:[0,1,2,3]}); stoss(P,y-3,y+h+1.4);
      const au=recht(p,w,W+1.3,D+1.3),ob=recht(p,w,W-1.1,D-1.1); for(let i=0;i<4;i++){ const j=(i+1)%4,l=Math.hypot(au[j][0]-au[i][0],au[j][1]-au[i][1]),nx=-(au[j][1]-au[i][1])/l,nz=(au[j][0]-au[i][0])/l; N.quad([au[i][0],y+h-.35,au[i][1]],[au[j][0],y+h-.35,au[j][1]],[ob[j][0],y+h+1.35,ob[j][1]],[ob[i][0],y+h+1.35,ob[i][1]],[nx*.82,.57,nz*.82],L.pfanne,0,.33,l/6.4,0,R); N.quad([P[i][0],y+h-.35,P[i][1]],[P[j][0],y+h-.35,P[j][1]],[au[j][0],y+h-.35,au[j][1]],[au[i][0],y+h-.35,au[i][1]],[0,-1,0],L.glatt,0,0,1,.05,[225,222,212]); } flach(ob,y+h+1.3,linb('8f8d88'));
      for(const [i,n] of [[0,7],[1,5],[2,5],[3,3]]){ const q=an(P[i],P[(i+1)%4],y),d=q.l/n; for(let k=0;k<n;k++) if(!(i===1&&k===2)&&!(i===0&&k===5)) fe(B,-q.l/2+(k+.5)*d,.75,d-1.1,1.9,.03,{n:2,r:lin('4a3a30')}); if(i===1) B.kasten('matt',0,.02,.05,2.4,2.6,.1,lin('4a3a30'),{ohne:'h'}).kasten('scheibe',0,.15,.12,2,2.3,.03); }
      { const q=lok(p,w)(5,0); B.setz(q[0],y+h+1.3,q[1],w); B.kasten('stahl',0,0,0,2.4,1.1,1.8,GRAU).kasten('stahl',-9,0,2,1.8,.9,1.8,GRAU); }
      // Terrasse mit rotem Pflaster und Schirmen
      const t=Q(W/2+3.4,-1),yt=hoehe(...t)+.03; B.setz(t[0],yt,t[1],w); B.kasten('matt',0,-.6,0,5.6,.63,15,lin('a5523c')); for(const z of [-5,-1.4,2.2,5.6]){ const q=Q(W/2+3.6,-1+z); tisch(q[0],q[1],{n:4,a:.78,f:lin('8e3b2c'),s:z===-1.4||z===5.6?lin('d9b23a'):null}); }
      { const q=Q(-W/2-1.6,-6); B.setz(q[0],hoehe(...q),q[1],w-1.57); B.kasten('stahl',0,0,0,.12,2.4,.12,GRAU); tafel(B,T.neu('DRIVE-IN',{bg:'#f0b400',fg:'#8f1f1c'}),0,1.9,.08,1.9,.5); K.kreis(...q,.2,hoehe(...q)-1,hoehe(...q)+2.5); } } }
}
