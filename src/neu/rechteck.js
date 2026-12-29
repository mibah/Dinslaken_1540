// Grobe, verzogene Umrisse in rechtwinklige Hauskoerper zerlegen: Hauptrichtung aus den Kanten, dann hoechstens vier Rechtecke
export const flaeche=p=>{ let a=0; for(let i=0;i<p.length;i++){ const q=p[(i+1)%p.length]; a+=p[i][0]*q[1]-q[0]*p[i][1]; } return Math.abs(a/2); };
const drin=(P,x,y)=>{ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; };
// groesstes Rechteck aus freien Zellen (Saeulenverfahren)
function groesstes(M,w,h){ let best=null; const H=new Int16Array(w+1),S=[]; for(let j=0;j<h;j++){ for(let i=0;i<w;i++) H[i]=M[j*w+i]?H[i]+1:0; S.length=0; for(let i=0;i<=w;i++){ let s=i; while(S.length&&S.at(-1)[1]>=(i<w?H[i]:0)){ const [a,k]=S.pop(); if(k*(i-a)>(best?best.n:0)&&k>0) best={n:k*(i-a),i0:a,i1:i,j0:j-k+1,j1:j+1}; s=a; } S.push([s,i<w?H[i]:0]); } } return best; }
export function rechtecke(P){ const A=flaeche(P); let bs=-1,w=0; const K=P.map((a,i)=>{ const b=P[(i+1)%P.length]; return [Math.atan2(b[1]-a[1],b[0]-a[0]),Math.hypot(b[0]-a[0],b[1]-a[1])]; });
  for(const [a,l] of K){ if(l<1.5) continue; let s=0; for(const [b,m] of K) s+=m*Math.pow(Math.max(0,Math.cos(4*(a-b))),3); if(s>bs){ bs=s; w=a; } }
  { let sx=0,sy=0; for(const [b,m] of K){ const c=Math.cos(4*(w-b)); if(c>.7){ sx+=m*Math.cos(4*b); sy+=m*Math.sin(4*b); } } const f=Math.atan2(sy,sx)/4; let d=((f-w)%(Math.PI/2)+Math.PI*.75)%(Math.PI/2)-Math.PI/4; w+=d; }
  const c=Math.cos(w),s=Math.sin(w),Q=P.map(([x,z])=>[x*c+z*s,-x*s+z*c]); let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; for(const [x,y] of Q){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); } const B=(x1-x0)*(y1-y0);
  const raus=R=>R.map(([a,b,u,v])=>{ const m=(a+b)/2,n=(u+v)/2; return {x:m*c-n*s,z:m*s+n*c,W:b-a,D:v-u,w:-w}; });
  if(A<95||A/B>.76){ const k=Math.sqrt(A/B),m=(x0+x1)/2,n=(y0+y1)/2; return raus([[m-(x1-x0)/2*k,m+(x1-x0)/2*k,n-(y1-y0)/2*k,n+(y1-y0)/2*k]]); }
  const z=A>900?1:.5,W=Math.ceil((x1-x0)/z)+2,H=Math.ceil((y1-y0)/z)+2,M0=new Uint8Array(W*H),M=new Uint8Array(W*H); for(let j=0;j<H;j++) for(let i=0;i<W;i++) M0[j*W+i]=drin(Q,x0+(i-.5)*z,y0+(j-.5)*z)?1:0;
  // eine Zelle Spielraum gegen gezackte Raender
  for(let j=0;j<H;j++) for(let i=0;i<W;i++){ let v=M0[j*W+i]; if(!v) v=(i&&M0[j*W+i-1])||(i<W-1&&M0[j*W+i+1])||(j&&M0[(j-1)*W+i])||(j<H-1&&M0[(j+1)*W+i])?1:0; M[j*W+i]=v; }
  const R=[]; let da=0; for(let k=0;k<4;k++){ const r=groesstes(M,W,H); if(!r) break; const b=(r.i1-r.i0)*z,t=(r.j1-r.j0)*z; if(k&&(b*t<Math.max(14,A*.09)||Math.min(b,t)<2.8)) break; if(Math.min(b,t)<2.4) break; for(let j=r.j0;j<r.j1;j++) for(let i=r.i0;i<r.i1;i++) M[j*W+i]=0; R.push([x0+(r.i0-1)*z,x0+(r.i1-1)*z,y0+(r.j0-1)*z,y0+(r.j1-1)*z]); da+=b*t; if(da>A*.96) break; }
  if(!R.length) return []; // Anbauten in den Hauptkoerper hineinziehen, damit die Daecher sauber aneinanderstossen
  const [a,b,u,v]=R[0]; for(let k=1;k<R.length;k++){ const r=R[k]; const ox=Math.min(b,r[1])-Math.max(a,r[0]),oy=Math.min(v,r[3])-Math.max(u,r[2]),tx=(b-a)*.5,ty=(v-u)*.5; if(oy>1.5&&Math.abs(r[0]-b)<1.2) r[0]=b-tx; else if(oy>1.5&&Math.abs(r[1]-a)<1.2) r[1]=a+tx; else if(ox>1.5&&Math.abs(r[2]-v)<1.2) r[2]=v-ty; else if(ox>1.5&&Math.abs(r[3]-u)<1.2) r[3]=u+ty; r[4]=1; }
  const kl=Math.min(1,Math.sqrt(A/da)*1.02); const O=raus(R); O[0].W*=kl; O[0].D*=kl; O.forEach((o,k)=>{ if(k) o.an=1; }); return O; }
