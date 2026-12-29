// Eingaenge der langen Haeuser Industriestrasse 23/25 und 31/33. Lage der Vorbauten nach Karte und Luftbild 1998, Aussehen angenaehert.
import { hoehe } from './gelaende.js';
export function baueIndustrie({B,K,lin,tafel,T,lok}){ const WEISS=lin('f1f0ea'),GRAU=lin('9a9d9f'),BETON=lin('a9a8a2'),TUER=lin('6b4a35');
  for(const [p,w,W_,D,E] of [[[1230.7,-1983.4],1.266,47.4,12,[[9.5,'33'],[-11.6,'31']]],[[1185.8,-1938.9],2.84,41.2,11.2,[[10.2,'25'],[-10.5,'23']]]]){ const Q=lok(p,w),y=Math.min(...[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>hoehe(...Q(a*W_/2,b*D/2))))+.05;
    for(const [u,nr] of E){ const m=Q(u,D/2); B.setz(m[0],y,m[1],w); const s=.7;
      // Tuer mit Seitenlicht, Vordach auf einer Wange, Podest mit drei Stufen
      B.kasten('matt',0,s-.05,.03,2.9,2.75,.1,WEISS,{ohne:'h'}).kasten('matt',-.35,s+.02,.09,1.12,2.2,.07,TUER,{ohne:'h'}).kasten('scheibe',-.35,s+.75,.135,.72,1.3,.02).kasten('stahl',.08,s+.95,.15,.05,.32,.05,GRAU).kasten('stahl',.72,s+.02,.09,.72,2.2,.05,GRAU,{ohne:'h'}).kasten('scheibe',.72,s+.1,.125,.6,2.04,.02);
      B.kasten('matt',0,s+2.72,1,3.5,.17,2,BETON,{unten:1}).kasten('matt',1.6,-.4,.95,.14,s+3.1,1.7,WEISS); B.kasten('stahl',-1.05,s+1.15,.1,.3,.55,.06,GRAU); for(let i=0;i<4;i++) B.kasten('dunkel',-1.05,s+1.25+i*.1,.135,.2,.03,.01); B.kasten('lack',-.35,s+2.63,.9,.4,.09,.3,[1.4,1.35,1.2],{unten:1});
      tafel(B,T.neu(nr,{bg:'#2f4f86',fg:'#fff',s:84}),-1.05,s+2.0,.1,.34,.3);
      B.kasten('matt',0,-.5,.95,3,.5+s,1.9,BETON); for(let i=0;i<3;i++) B.kasten('matt',-.2,-.5,2.05+i*.3,2,.5+s-.175*(i+1),.31,i%2?BETON:BETON.map(v=>v*.93)); B.kasten('stahl',-1.42,s,1.8,.05,.95,.05,GRAU).kasten('stahl',-1.42,s+.9,.95,.05,.05,1.75,GRAU);
      K.podest(...Q(u,D/2+.95),1.5,.95,w,y+s); for(let i=0;i<3;i++) K.podest(...Q(u-.2,D/2+2.05+i*.3),1,.16,w,y+s-.175*(i+1)); K.kasten(...Q(u+1.6,D/2+.95),.08,.85,w,y-1,y+3.6); } } }
