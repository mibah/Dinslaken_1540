// Burgtheater: Grundriss nach der freien Karte (OpenStreetMap) und dem Luftbild von 1998. Innerer Bogen = Rand vor der Buehne, aeusserer Bogen = oberste Reihe
const ST=[[0,[-111.3,-121.6],[-133.8,-128.8]],[.33,[-110.6,-117.3],[-134.1,-118]],[.66,[-109,-113],[-130.3,-104]],[.85,[-107.3,-110.8],[-123.6,-96]],[1,[-105.8,-109.4],[-116.9,-92]],[1.5,[-99.2,-107],[-105.8,-86.6]],[2,[-92.1,-106.2],[-92.5,-84.5]],[2.5,[-87,-106.5],[-81.5,-84.3]],[3,[-82.1,-107.6],[-73.3,-85.9]]];
const misch=(k,s)=>{ let i=0; while(i<ST.length-2&&s>ST[i+1][0]) i++; const p=j=>ST[Math.max(0,Math.min(ST.length-1,j))],a=p(i),b=p(i+1),t=(s-a[0])/(b[0]-a[0]),m=(u,v,c)=>(p(v)[k][c]-p(u)[k][c])/((p(v)[0]-p(u)[0])||1)*(b[0]-a[0]),t2=t*t,t3=t2*t; return [0,1].map(c=>{ const ma=m(i-1<0?0:i-1,i+1,c),mb=m(i,i+2>ST.length-1?ST.length-1:i+2,c); return (2*t3-3*t2+1)*a[k][c]+(t3-2*t2+t)*ma+(-2*t3+3*t2)*b[k][c]+(t3-t2)*mb; }); };
export const innenB=s=>misch(1,s), aussenB=s=>misch(2,s), platz=(s,t)=>{ const a=innenB(s),b=aussenB(s); return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]; };
const N=48, S=Array.from({length:N+1},(_,i)=>i*3/N); export const BOGEN_I=S.map(innenB), BOGEN_A=S.map(aussenB);
// Buehnenplatz bis an Turm und Burgmauer
export const BUEHNE=[...BOGEN_I,[-77.5,-112.5],[-76.5,-121],[-82,-127],[-85,-130],[-91.5,-130],[-96,-133],[-99,-141],[-105.5,-136]], RAENGE=[...BOGEN_I,...[...BOGEN_A].reverse()], THEATERP=[...BOGEN_A,BOGEN_I[BOGEN_I.length-1],[-77.5,-112.5],[-76.5,-121],[-82,-127],[-85,-130],[-91.5,-130],[-96,-133],[-99,-141],[-105.5,-136],[-111.3,-121.6]];
export const TIEF=-3.5, PODIUM=-2.7, RAND=.3;
const ab=(L,x,z)=>{ let m=1e9; for(let i=0;i<L.length-1;i++){ const a=L[i],b=L[i+1],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz); if(d<m) m=d; } return m; }, sm=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
// Hoehe im Theater, relativ zum Park
export const rangHoehe=(x,z)=>{ const i=ab(BOGEN_I,x,z),a=ab(BOGEN_A,x,z); return TIEF+(RAND-TIEF)*i/(i+a||1); }, buehnenHoehe=(x,z)=>TIEF+(PODIUM-TIEF)*sm(4.4,7.4,ab(BOGEN_I,x,z));
