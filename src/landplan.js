// Das Land um Dinslaken: Hiesfeld, Lohberg, Bruch. Weltmass in Metern, x nach Osten, z nach Sueden, wie der Stadtplan.
// Lagen von Kirche, Haus Hiesfeld, Rotbach, Gelaendestufen und Landstrassen aus OpenTopoMap/OpenStreetMap (ODbL, CC BY-SA) abgegriffen,
// heutige Halden und Zechenbauten weggelassen. Hofnamen am Lohberg: Klevisches Kataster, Kirchspiel Hiesfeld, fol. 9 (nach 1738).
import { rausch, innen, abstand, hoehe as hoeheKern, X0 as KX, Z0 as KZ, NX, NZ, D as KD } from './boden.js';
const M1=(x,y)=>[(x-173)*2.97+20.7,(y-503)*2.97+49.4], M2=(x,y)=>[(x+549.4)*2.97+20.7,(y-615.3)*2.97+49.4], M3=(x,y)=>[(x+339.7)*2.97+20.7,(y-1177)*2.97+49.4];
export const LX=-1200, LZ=-3630, KA=160, NI=32, NJ=40; // Rahmen und Kacheln (die Stadt deckt genau 6 x 5 Kacheln)
const KX1=KX+(NX-1)*KD, KZ1=KZ+(NZ-1)*KD, sm=(a,b,x)=>{ x=Math.min(1,Math.max(0,(x-a)/(b-a))); return x*x*(3-2*x); };
export const DORF=[2150,-120], HAUS=[2915,-572], MUEHLEH=[2984,-604], GALGENBERG=[2114,-1189], GIPFEL=[2680,-2880], MOTTE=[1882,2179];
// ---- Hoehen ueber der Stadt (Meter), aus den Hoehenlinien
const HP=[[620,470,1,1],[1,700,400,2],[1,700,700,2],[1,880,800,3],[2,167,557,7],[2,60,520,1.6],[2,300,437,2.4],[2,425,405,5.2],[2,600,290,8],[2,850,110,11],[2,1000,90,13],[2,405,665,12],[2,300,600,8],[2,560,560,12.5],[2,700,450,12],[2,857,337,12],[2,800,650,13],[2,500,850,11],[2,230,700,5],[2,120,650,3],[2,250,830,6],[2,417,140,12],[2,330,330,9],[2,440,330,8],[2,520,100,15],[2,230,380,5],[2,100,380,3],[2,60,430,2],
 [3,325,437,2],[3,200,300,.6],[3,118,72,.2],[3,465,457,21],[3,560,450,22],[3,627,703,12],[3,650,575,18],[3,760,575,19],[3,850,500,22],[3,690,45,33],[3,600,200,38],[3,560,180,41],[3,560,330,30],[3,470,250,17],[3,430,200,5],[3,420,60,5],[3,800,200,31],[3,900,300,27],[3,380,640,11],[3,365,760,13],[3,440,620,16],[3,440,760,11.5],[3,300,780,2.6],[3,280,600,1.5],[3,900,50,30],[3,1000,500,25],[3,60,820,.6],[3,100,600,.5]].map(q=>{ if(q.length===4&&q[0]===620) return [...M1(620,470),1]; const [a,x,y,h]=q; return [...(a===1?M1:a===2?M2:M3)(x,y),h]; });
// Hiesfeld liegt auf einer Stufe ueber der Stadt: Werte aus EU-DEM entlang der Strecke, Haeuser und Baeume abgezogen
HP.push([1881,-171,1.4],[2015,-190,1.8],[2030,-40,2.6],[2186,-83,7.2],[2130,-40,7],[2158,84,8.4],[2297,362,8.6],[2435,585,8],[2435,28,8.8],[2300,-60,8],[2573,-305,3.6],[2160,-285,2.8],[2290,-440,3],[2420,-330,3.4],[2850,362,10],[2989,807,8.5]);
HP.push([1882,2179,.4],[1000,1500,0],[2500,1500,4],[3400,1800,8],[2600,2500,1.5],[3800,2700,6],[700,2600,0],[0,1000,0],[0,2500,0],[-1100,0,-.2],[-1100,2500,-.4],[-1100,-3500,-.3],[0,-1200,0],[0,-3400,-.2],[800,-1200,.2],[900,-2400,.1],[1000,-3500,.1],[1500,1000,.8],[2000,900,2],[3800,-200,14],[3850,900,12],[3850,-1500,20],[3850,-3500,30],[700,0,0],[900,600,.3],[1300,250,1.2]);
const BG=80, BX=LX-3*BG, BZ=LZ-3*BG, BN=Math.ceil(NI*KA/BG)+7, BM=Math.ceil(NJ*KA/BG)+7; let G=null;
function gitter(){ G=new Float32Array(BN*BM); for(let j=0;j<BM;j++) for(let i=0;i<BN;i++){ const x=BX+i*BG,z=BZ+j*BG; let s=0,w=0; for(const p of HP){ const d2=(p[0]-x)**2+(p[1]-z)**2+2500,g=1/(d2*Math.sqrt(d2)); s+=g*p[2]; w+=g; } G[j*BN+i]=s/w; } }
const kern=(x,z)=>Math.hypot(Math.max(KX-x,0,x-KX1),Math.max(KZ-z,0,z-KZ1)); export { kern };
export function basis(x,z){ if(!G) gitter(); const a=Math.min(BN-3.001,Math.max(1,(x-BX)/BG)),b=Math.min(BM-3.001,Math.max(1,(z-BZ)/BG)),i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j; const k=t=>[(1-t)**3/6,(3*t*t*t-6*t*t+4)/6,(-3*t*t*t+3*t*t+3*t+1)/6,t*t*t/6],U=k(u),V=k(v); let h=0; for(let q=0;q<4;q++){ const r=(j+q-1)*BN+i-1; h+=V[q]*(U[0]*G[r]+U[1]*G[r+1]+U[2]*G[r+2]+U[3]*G[r+3]); } return h*sm(0,300,kern(x,z)); }
// ---- Wege
export const LWEGE=[
 {n:'Hiesfelder Weg',h:'von Dinslaken nach Hiesfeld',b:4.6,p:[[549,-213],[695,-250],[960,-290],[1240,-268],[1560,-258],[1840,-285],[2050,-290],[2098,-276],[2112,-238],[2106,-172]]},
 {n:'Hiesfeld',h:'das Dorf an der Kirche',b:4.4,dorf:1,p:[[2106,-172],[2100,-110],[2118,-72],[2160,-58],[2212,-70],[2236,-118],[2226,-180],[2192,-222],[2112,-238]]},
 {n:'Weg nach Haus Hiesfeld',h:'am Rotbach entlang',b:4.2,dorf:1,p:[[2226,-180],[2300,-196],[2395,-210],[2632,-293],[2820,-338],[2899,-380],[2938,-480],[2957,-560],[2959,-606],[2966,-680]]},
 {n:'Landstraße zur Lippe',h:'über den Oberlohberg',b:4.4,p:[[2966,-680],[2974,-798],[3040,-1050],[3107,-1273],[3236,-1481],[3256,-1778],[3168,-1991],[3049,-2362],[3079,-2481],[3227,-2852],[3391,-2926],[3702,-3446],[3780,-3625]]},
 {n:'Landstraße nach Sterkrade',h:'weiter nach Essen',b:4.4,p:[[2899,-380],[2826,4],[2737,345],[2811,449],[3078,746],[3345,1132],[3702,1785],[3910,2150]]},
 {n:'Hünxer Weg',h:'nach Hünxe',b:4.2,p:[[695,-250],[800,-430],[962,-657],[1170,-954],[1416,-1249],[1728,-1575],[1817,-1694],[1950,-2050],[1974,-2555],[1980,-2852],[1817,-3120],[1742,-3446],[1737,-3625]]},
 {n:'Weg auf den Lohberg',h:'zur Richtstätte',b:3.2,p:[[2050,-290],[2024,-531],[1979,-863],[2010,-1040],[2076,-1142],[2096,-1172]]},
 {n:'Weg über den Lohberg',h:'durch den Wald',b:2.8,p:[[2076,-1142],[2170,-1260],[2336,-1545],[2470,-1902],[2590,-2200],[2722,-2300],[2900,-2330],[3049,-2362]]},
 {n:'Waldweg',h:'zur höchsten Stelle des Lohbergs',b:2,p:[[2590,-2200],[2600,-2450],[2650,-2700],[2676,-2860]]},
 {n:'Hofweg',h:'zu Ennickhorst und Möellecke',b:2.6,p:[[1974,-2555],[1840,-2610],[1700,-2650],[1600,-2715],[1480,-2850],[1385,-2990]]},
 {n:'Weg ins Bruch',h:'nach Süden',b:2.8,p:[[2118,-72],[2090,120],[2060,400],[1950,900],[1905,1500],[1890,2000],[1884,2119]]},
 {n:'Weg nach Eppinghoven',h:'',b:4.6,p:[[-392,-22],[-440,-24],[-700,10],[-1190,30]]},
 {n:'Landstraße nach Duisburg',h:'über Walsum',b:4.8,p:[[1,338],[-20,420],[-60,700],[-200,1400],[-330,2760]]}
];
// Hofzufahrten werden aus den Hoefen ergaenzt
// ---- Baeche: b halbe Breite; das Wasser steht im Duerresommer niedrig. Verlauf bis 1540 unbegradigt, die Windungen sind angenommen.
const wind=(p,a=7)=>{ const r=[]; for(let i=0;i<p.length-1;i++){ const A=p[i],B=p[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(l/14)); for(let k=0;k<n;k++){ const t=k/n,x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t,m=kern(x,z)<60||A[2]||B[2]?0:a; r.push([x-(B[1]-A[1])/l*m*Math.sin(x*.045+z*.03+1.3*Math.sin(x*.011)),z+(B[0]-A[0])/l*m*Math.sin(x*.045+z*.03+1.3*Math.sin(x*.011))]); } } r.push(p.at(-1).slice(0,2)); return r; };
export const LBACH=[
 {n:'Rotbach',b:2,t:.55,p:wind([[3915,-1300],[3880,-1288],[3628,-1163],[3420,-1036],[3301,-917],[3271,-798],[3196,-733],[3120,-660,1],[3060,-634,1],[3010,-620,1],[2984,-612,1],[2959,-601,1],[2925,-606,1],[2880,-540,1],[2855,-516],[2736,-471],[2573,-471],[2425,-456],[2276,-471],[2205,-428,1],[2196,-385,1],[2190,-331,1],[2150,-250,1],[2112,-238,1],[2070,-226],[1883,-182],[1586,-93],[1319,-4],[1126,100],[992,219],[784,337],[660,330],[600,318],[560,309],[540,303],[500,293]])},
 {n:'Die Beeck',b:2.4,t:.7,p:wind([[-385,-120],[-440,-133],[-800,-165],[-1195,-215]])},
 {n:'Bruchgraben',b:1.4,t:.35,p:wind([[3000,1080],[2600,1180],[2200,1300],[1850,1380],[1400,1500],[900,1700],[300,2000],[-500,2400],[-1195,2600]],5)},
 {n:'Lohberger Graben',b:1.1,t:.3,p:wind([[2060,-3260],[1900,-3180],[1500,-3140],[1100,-2900],[700,-2700],[100,-2500],[-600,-2300],[-1195,-2200]],4)}
];
// ---- Stehende Gewaesser: Umriss, Spiegel, Tiefe
const oval=(x,z,a,b,w=0,n=18)=>Array.from({length:n},(_,i)=>{ const t=i/n*6.2832,k=1+.09*Math.sin(t*3+x),u=a*Math.cos(t)*k,v=b*Math.sin(t)*k; return [x+u*Math.cos(w)+v*Math.sin(w),z-u*Math.sin(w)+v*Math.cos(w)]; });
export const HAUSW=-.12; const hk=(u,v)=>[HAUS[0]+u*Math.cos(HAUSW)+v*Math.sin(HAUSW),HAUS[1]-u*Math.sin(HAUSW)+v*Math.cos(HAUSW)], rk=(a,b,r=5)=>{ const P=[]; for(const [sx,sz,t0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]) for(let i=0;i<=3;i++){ const t=(t0+i/3)*Math.PI/2; P.push(hk(sx*(a-r)+r*Math.cos(t),sz*(b-r)+r*Math.sin(t))); } return P; };
export const HAUSY=basis(...HAUS)+.55;
export const TEICHE=[
 {n:'Hausgraben',p:rk(29,25),insel:rk(18.5,14.5),yi:HAUSY,y:basis(...HAUS)-.75,t:.9,rand:3},
 {n:'Mühlenteich',p:oval(3052,-632,40,17,.28),y:basis(3052,-632)-.55,t:1,rand:2.6},
 {n:'Mühlenteich im Dorf',p:oval(2232,-447,22,9,.1),y:basis(2232,-447)-.6,t:.8,rand:2.4},
 ...[[1740,1980,19,12],[2010,2300,24,14],[1690,2330,16,20],[2090,2060,14,11],[1560,2130,22,13],[1400,1850,17,12],[2220,1880,13,16],[1180,2140,20,15],[1330,-1960,14,9],[1080,-2500,16,12],[3420,-1330,15,10],[3560,-1700,18,13]].map(([x,z,a,b],i)=>({n:'Kolk',p:oval(x,z,a,b,i),y:basis(x,z)-.62,t:.7,rand:4,kolk:1}))
];
let niedrig; for(const g of LBACH){ niedrig=1e9; g.y=g.p.map(q=>niedrig=Math.min(niedrig,basis(...q)-1.12)); }
// oberhalb der Muehlen staut sich der Bach auf die Hoehe des Teichs
for(const [t,x,z] of [[TEICHE[1],3008,-622],[TEICHE[2],2212,-436]]){ const g=LBACH[0]; let m=0,d=1e9; g.p.forEach((q,i)=>{ const e=Math.hypot(q[0]-x,q[1]-z); if(e<d){ d=e; m=i; } }); for(let i=0;i<=m;i++) g.y[i]=Math.max(g.y[i],t.y); }
for(const t of TEICHE){ t.k=[1e9,-1e9,1e9,-1e9]; for(const q of t.p){ t.k[0]=Math.min(t.k[0],q[0]-9); t.k[1]=Math.max(t.k[1],q[0]+9); t.k[2]=Math.min(t.k[2],q[1]-9); t.k[3]=Math.max(t.k[3],q[1]+9); } }
// Landwehr: Wall zwischen zwei Graeben, mit Dornhecke. Dass es sie im Kirchspiel gab, zeigen die Katasterblaetter; dieser Verlauf ist angenommen.
export const LANDWEHR=[[860,-1390],[1150,-1360],[1400,-1300],[1450,-1262],[1740,-1210],[1935,-1130]], SCHLAG=[1425,-1259];
// ---- Hoefe: x, z, Drehung, Groesse (2 Hof, 1 Kotten), Name
export const HOEFE=[
 [1330,-3035,.5,2,'Möelleckes Hof'],[1570,-2775,-.4,2,'Schult Ennickhorst'],[2318,-2560,1.5,2,'Hof op den Bergh'],[1500,-2260,-1.4,2,'Schneiders Hof'],[2900,-2745,2.4,2,'Houermanns Hof'],
 [3150,-1590,1.6,2],[3300,-1905,-1.5,1],[2985,-1740,1.2,1],[2890,-2090,.4,2],[3290,-2160,-1.2,1],[3180,-2620,-1.7,1],
 [1500,-1480,.8,2],[1330,-1090,-2.2,1],[1880,-1420,2.2,1],[1140,-760,1,2],[1690,-1000,.2,1],
 [2470,-150,0,2],[2700,-215,.3,1],[2560,120,-.6,2],[2210,210,1.3,1],[1880,40,.9,2],[1640,-370,3.1,1],[2745,-100,1.4,1],[2690,560,1.2,2],[2010,640,-1.4,1],[3010,480,-2.2,1],
 [1010,-400,3.0,1],[1290,-160,.1,2],[1050,430,.7,2],[640,620,2.6,1],[2280,1330,.5,2],[2500,1620,-1.1,1],[2050,1080,1.5,1],[-750,170,.2,2],[-900,-330,2.8,1],[-240,860,-1.5,2],[250,1200,.6,1],[3300,-420,-.4,2],[3500,300,1.1,1]
].map(([x,z,w,g,n])=>({x,z,w,g,n}));
// Dorf Hiesfeld: x, z, Drehung, Breite, Tiefe, Art
export const DORFHAUS=[ [2086,-196,1.5,10.5,19,'halle'],[2082,-140,1.7,8,11,'fach'],[2080,-98,1.35,7,10,'kate'],[2100,-46,.55,10,18,'halle',Math.PI],[2146,-30,.1,8,12,'fach',Math.PI],[2186,-34,-.15,7,9,'kate',Math.PI],[2236,-42,-.6,10,18,'halle',Math.PI],[2260,-100,-1.5,8.5,12,'fach'],[2258,-140,-1.6,7,9,'kate'],[2262,-226,-2.7,10.5,19,'halle',Math.PI],[2198,-250,-2.7,7.5,10,'fach',Math.PI],[2160,-282,-.2,9,12,'scheune'],[2316,-172,.15,7,10,'kate'],[2348,-228,3.3,9.5,17,'halle'],[2066,-318,3.1,7,9,'kate'],[1990,-262,.05,9.5,17,'halle'],[2050,-250,.3,6.5,8,'kate'] ];
// ---- Ebnen: Bauplaetze, Kirchhuegel, Galgenberg
const PLATT=[]; const platt=(x,z,r,h=basis(x,z),aus=9)=>PLATT.push([x,z,r,h,aus]);
export const DORFY=basis(...DORF)+1.5; platt(DORF[0],DORF[1],24,DORFY,26); platt(2988,-601.5,9,basis(2988,-601)+.25,4); platt(2209,-396,9,basis(2209,-396)+.2,4); platt(...hk(37,2),7,basis(...hk(37,2))+.1,6); platt(...hk(-4,43),17,basis(...hk(-4,43))+.1,8); platt(2142,-80,8,basis(2142,-80)+.1,5);
for(const h of HOEFE) platt(h.x,h.z,h.g>1?27:16); for(const [x,z,w,W,D] of DORFHAUS){ const q=[x-Math.sin(w)*D/2,z-Math.cos(w)*D/2]; platt(q[0],q[1],Math.max(W,D)*.55+1,basis(...q)+.05,5); }
const HUEGEL=[[GALGENBERG[0],GALGENBERG[1],6,78,14],[GIPFEL[0],GIPFEL[1],20,170,4]];
// Einzelne Baeume: Gerichtslinde, Hecke der Landwehr, Burghuegel
export const EXTRA=[['olmo',2141,-80.5,1.45],['quercia',2164,-1213,1.1],['olmo',1876,2172,1.05],['quercia',1893,2186,.95],['olmo',1888,2169,.8],['quercia',2700,-2868,1.3]];
for(let i=0;i<LANDWEHR.length-1;i++){ const a=LANDWEHR[i],b=LANDWEHR[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]); for(let t=2;t<l;t+=4.6){ const k=Math.abs(Math.sin(t*12.9+i)*43.7)%1; EXTRA.push([k<.6?'olmo':'olivo',a[0]+(b[0]-a[0])*t/l+(k-.5)*1.2,a[1]+(b[1]-a[1])*t/l+(k*7%1-.5)*1.2,.38+.24*k,1]); } }
// ---- Flaechen
const F3=s=>s.split(' ').map(q=>M3(...q.split(',').map(Number))), F2=s=>s.split(' ').map(q=>M2(...q.split(',').map(Number)));
export const WALD=[ F3('440,-60 452,120 440,250 412,330 428,420 400,520 392,600 420,662 455,640 490,500 540,520 600,480 560,440 660,372 700,300 740,215 790,130 850,0 860,-150'), F2('545,170 590,160 660,130 720,100 800,62 835,110 780,190 830,215 835,260 920,420 820,520 700,540 610,535 560,470 640,400 690,380 660,330 640,320 565,302 540,240'), F3('120,250 175,215 190,270 160,330 118,322'), F3('75,120 120,150 100,210 60,190'), F3('330,400 372,420 360,520 322,500'), [[1650,1700],[1800,1640],[1830,1900],[1760,2060],[1600,2080],[1540,1880]],[[1960,2260],[2150,2200],[2260,2360],[2080,2520],[1930,2450]],[[1200,1900],[1420,1960],[1380,2300],[1150,2360],[1060,2100]],[[3250,820],[3500,760],[3640,1050],[3480,1250],[3300,1080]],[[1420,520],[1600,470],[1660,640],[1500,760],[1380,660]],[[250,-1500],[520,-1620],[640,-1400],[420,-1230]] ];
export const HEIDE=[ F3('780,640 830,520 960,470 1060,560 1080,760 940,820 860,760'), F3('770,120 840,60 960,120 960,360 840,430 740,400 720,330'), F3('150,380 262,400 280,560 180,600 110,520'), F3('330,-60 420,-60 425,160 350,210 335,80'), M2B([[250,110],[400,60],[430,200],[330,250]]) ];
function M2B(L){ return L.map(q=>M2(...q)); }
export const BRUCH=[ [[900,1250],[1500,1120],[2150,1150],[2420,1500],[2400,2050],[2500,2700],[-200,2700],[200,1900]], [[-300,-1900],[500,-1750],[1150,-1700],[1330,-2050],[1260,-2700],[900,-3200],[-300,-3300]] ];
const kasten=p=>{ const k=[1e9,-1e9,1e9,-1e9]; for(const q of p){ k[0]=Math.min(k[0],q[0]); k[1]=Math.max(k[1],q[0]); k[2]=Math.min(k[2],q[1]); k[3]=Math.max(k[3],q[1]); } return k; }; const mk=L=>L.map(p=>({p,k:kasten(p)})), ZW=mk(WALD), ZH=mk(HEIDE), ZB=mk(BRUCH), drin=(Z,x,z)=>{ for(const q of Z) if(x>q.k[0]&&x<q.k[1]&&z>q.k[2]&&z<q.k[3]&&innen(q.p,x,z)) return true; return false; };
// Hofzufahrten: vom Hof zum naechsten Weg
{ const L=[]; for(const h of HOEFE){ const a=[h.x+Math.sin(h.w)*13,h.z+Math.cos(h.w)*13]; let b=null,m=1e9; for(const s of LWEGE) for(let i=0;i<s.p.length-1;i++){ const p=s.p[i],q=s.p[i+1],dx=q[0]-p[0],dz=q[1]-p[1],t=Math.max(0,Math.min(1,((a[0]-p[0])*dx+(a[1]-p[1])*dz)/(dx*dx+dz*dz))),c=[p[0]+t*dx,p[1]+t*dz],d=Math.hypot(a[0]-c[0],a[1]-c[1]); if(d<m){ m=d; b=c; } } if(m<700&&m>4) L.push({n:h.n||'Hofweg',h:'',b:2.2,hof:1,p:[a,[a[0]*.5+b[0]*.5+(b[1]-a[1])*.08,a[1]*.5+b[1]*.5-(b[0]-a[0])*.08],b]}); } LWEGE.push(...L); }
// ---- Index: welche Strecken liegen nahe einer Kachel
const IX=new Map(), kid=(i,j)=>i*1000+j; export const kachel=(x,z)=>[Math.floor((x-LX)/KA),Math.floor((z-LZ)/KA)];
const lege=(art,o,a,b,r)=>{ const [i0,j0]=kachel(Math.min(a[0],b[0])-r,Math.min(a[1],b[1])-r),[i1,j1]=kachel(Math.max(a[0],b[0])+r,Math.max(a[1],b[1])+r); for(let i=i0;i<=i1;i++) for(let j=j0;j<=j1;j++){ const k=kid(i,j); let e=IX.get(k); if(!e) IX.set(k,e={w:[],b:[],l:[],p:[],t:[],h:[]}); e[art].push(o); } };
for(const s of LWEGE) for(let i=0;i<s.p.length-1;i++) lege('w',{a:s.p[i],b:s.p[i+1],s},s.p[i],s.p[i+1],18);
for(const g of LBACH) for(let i=0;i<g.p.length-1;i++) lege('b',{a:g.p[i],b:g.p[i+1],ya:g.y[i],yb:g.y[i+1],g},g.p[i],g.p[i+1],32);
for(let i=0;i<LANDWEHR.length-1;i++) lege('l',{a:LANDWEHR[i],b:LANDWEHR[i+1]},LANDWEHR[i],LANDWEHR[i+1],14);
for(const p of PLATT) lege('p',p,p,p,p[2]+p[4]+2); for(const t of TEICHE) lege('t',t,[t.k[0],t.k[2]],[t.k[1],t.k[3]],4); for(const h of HUEGEL) lege('h',h,h,h,h[3]); lege('h',['motte'],MOTTE,MOTTE,70);
const LEER={w:[],b:[],l:[],p:[],t:[],h:[]}; export const nahbei=(x,z)=>{ const [i,j]=kachel(x,z); return IX.get(kid(i,j))||LEER; };
const st=(o,x,z)=>{ const dx=o.b[0]-o.a[0],dz=o.b[1]-o.a[1],t=Math.max(0,Math.min(1,((x-o.a[0])*dx+(z-o.a[1])*dz)/(dx*dx+dz*dz||1))); o.t=t; return Math.hypot(x-o.a[0]-t*dx,z-o.a[1]-t*dz); };
export const wegAb=(x,z,e=nahbei(x,z))=>{ let m=1e9; for(const o of e.w){ const d=st(o,x,z)-o.s.b/2; if(d<m) m=d; } return m; }, bachAb=(x,z,e=nahbei(x,z))=>{ let m=1e9; for(const o of e.b){ const d=st(o,x,z)-o.g.b; if(d<m) m=d; } return m; };
export const teichAb=(x,z,e=nahbei(x,z))=>{ let m=1e9; for(const t of e.t) if(x>t.k[0]&&x<t.k[1]&&z>t.k[2]&&z<t.k[3]) m=Math.min(m,innen(t.p,x,z)?0:abstand(t.p,x,z,true)); return m; };
// Zone: Wald, Heide, Bruch (0..1)
export function zone(x,z){ const q=x+(rausch(x*.021+5,z*.021)-.5)*54+(rausch(x*.08,z*.08+3)-.5)*12,r=z+(rausch(x*.021,z*.021+9)-.5)*54+(rausch(x*.08+7,z*.08)-.5)*12; const k=kern(x,z); if(k<40) return [0,0,0]; const b=drin(ZB,q,r); const lichtung=Math.min(Math.hypot(x-GALGENBERG[0],z-GALGENBERG[1])/75,Math.hypot(x-GIPFEL[0],z-GIPFEL[1])/26,Math.hypot(x-MOTTE[0],z-MOTTE[1])/50); if(lichtung<1) return [0,.6,b?1:0]; return [drin(ZW,q,r)?1:0,drin(ZH,q,r)?1:0,b?1:0]; }
// Hoehe des Landes, W: Belag (Strasse, Pflaster, Ufer, Feld), V: (Garten, Hof, Heide, Waldboden)
export function land(x,z,W=null,V=null,e=nahbei(x,z)){ const k=kern(x,z), [wa,he,br]=zone(x,z); let h=basis(x,z), klein=(rausch(x*.03,z*.03)-.5)*(br?.9:.5)+(rausch(x*.16+9,z*.16)-.5)*.1; if(he) klein+=(rausch(x*.017+4,z*.017)-.35)*1.7; if(wa) klein+=(rausch(x*.05+2,z*.05)-.5)*.5;
  let str=0,ufer=0,garten=0,hof=0; for(const g of e.h){ if(g[0]==='motte') continue; const d=Math.hypot(x-g[0],z-g[1]); h+=g[4]*(1-sm(g[2],g[3],d)); if(g[4]>9&&d<16) klein*=sm(5,16,d); }
  let eb=0,he_=0; for(const p of e.p){ const d=Math.hypot(x-p[0],z-p[1]),u=1-sm(p[2],p[2]+p[4],d); if(u>eb){ eb=u; he_=p[3]; } if(p[2]<30&&p[2]>12) garten=Math.max(garten,1-sm(p[2]*.8,p[2]+7,d)); }
  let we=1e9,wb=3; for(const o of e.w){ const d=st(o,x,z),u=1-sm(o.s.b/2-.5,o.s.b/2+1.5,d); if(u>str) str=u; if(d-o.s.b/2<we-wb){ we=d; wb=o.s.b/2; } }
  h+=klein*(1-.85*str)*(1-eb); if(eb>0) h=h*(1-eb)+he_*eb; h-=.12*str*(1-eb);
  { const q=e.h.find(q=>q[0]==='motte'); if(q){ const u=x-MOTTE[0],v=z-MOTTE[1],a=Math.max(Math.abs(u)-17.5-v*.06,Math.abs(v)-15),b=basis(...MOTTE); let m=h; if(a<34){ const innenH=b+2.5*(1-sm(-3,2.4,a)); const gr=b-.8*sm(2.2,4.5,a)*(1-sm(23,27,a)); const wall=1.5*sm(24.5,28.5,a)*(1-sm(30,34,a)); m=a<2.4?innenH:gr+wall; const t=1-sm(30,34,a); h=h*(1-t)+m*t; if(a>3&&a<25) ufer=Math.max(ufer,.6); } } }
  for(const o of e.l){ const d=st(o,x,z); if(d<11){ const luecke=sm(2.5,5,we-wb+2); h+=luecke*(1.5*(1-sm(.7,3.2,d))-.8*sm(3,4.6,d)*(1-sm(5.2,7.4,d))); } }
  if(k<44){ const g=hoeheKern(Math.min(KX1-.02,Math.max(KX+.01,x)),Math.min(KZ1-.02,Math.max(KZ+.01,z))); h=g+(h-g)*sm(0,44,k); }
  for(const t of e.t){ if(x<t.k[0]||x>t.k[1]||z<t.k[2]||z>t.k[3]) continue; const i=innen(t.p,x,z),a=abstand(t.p,x,z,true); if(!i){ ufer=Math.max(ufer,.9*(1-sm(.5,5,a))); continue; } let b=t.y-t.t+(h-(t.y-t.t))*(1-sm(0,t.rand,a)); if(t.insel){ if(innen(t.insel,x,z)) b=t.yi; else { const ai=abstand(t.insel,x,z,true); b=Math.max(b,t.yi-(t.yi-t.y+t.t)*sm(0,2,ai)); } } h=t.insel?b:Math.min(h,b); if(h<t.y+.4) ufer=1; }
  for(const o of e.b){ const d=st(o,x,z),b=o.g.b; if(d>b+16) continue; const y=o.ya+(o.yb-o.ya)*o.t,s=y-o.g.t; h=Math.min(h,s+(h-s)*sm(b*.45,b+2.6+Math.max(0,h-y-1.3)*1.6,d)); ufer=Math.max(ufer,(1-sm(b*.8,b+2.4,d)),.35*(1-sm(b+3,b+15,d))); }
  if(W){ let feld=0; const w0=wa||he||br; if(!w0&&!eb&&ufer<.05){ const f=rausch(x*.012+3,z*.012+7); feld=sm(.47,.51,f); } if(str>.02) feld=0; if(br) ufer=Math.max(ufer,.22+.35*rausch(x*.05,z*.05)); W[0]=str*255; W[1]=0; W[2]=ufer*255; W[3]=feld*255; V[0]=garten*150*(1-wa); V[1]=hof*255; V[2]=(wa?0:he)*255*(1-eb); V[3]=wa*255*(1-eb*.7); }
  return h; }
