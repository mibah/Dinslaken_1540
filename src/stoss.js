// Zusammenstoss und Standflaechen: gedrehte Kaesten, Kreise, ebene oder geneigte Podeste, im 8-m-Raster
const Z=8, key=(i,j)=>i*4096+j;
export class Stoss{ constructor(){ this.g=new Map(); this.f=new Map(); this.n=0; }
  _ein(m,o,x,z,r){ for(let i=Math.floor((x-r)/Z);i<=Math.floor((x+r)/Z);i++) for(let j=Math.floor((z-r)/Z);j<=Math.floor((z+r)/Z);j++){ const k=key(i,j); (m.get(k)||m.set(k,[]).get(k)).push(o); } }
  kasten(x,z,hw,hd,w,y0=-5,y1=30){ const o={x,z,hw,hd,c:Math.cos(w),s:Math.sin(w),y0,y1}; this._ein(this.g,o,x,z,Math.hypot(hw,hd)+.6); return o; }
  kreis(x,z,r,y0=-5,y1=30){ const o={x,z,r,y0,y1}; this._ein(this.g,o,x,z,r+.6); return o; }
  // Podest: Hoehe ya bei lokal z=-hd, yb bei z=+hd
  podest(x,z,hw,hd,w,ya,yb=ya){ const o={x,z,hw,hd,c:Math.cos(w),s:Math.sin(w),ya,yb}; this._ein(this.f,o,x,z,Math.hypot(hw,hd)+.3); return o; }
  grube(x,z,hw,hd,w,ya,yb,lt){ (this.gr??=[]).push({x,z,hw,hd,c:Math.cos(w),s:Math.sin(w),ya,yb,lt}); } // Treppe nach unten: von ya bei z=-hd nach lt Metern auf yb
  boden(x,z,y,gel,stufe=.62){ let h=gel; if(this.gr) for(const o of this.gr){ const dx=x-o.x,dz=z-o.z; if(dx*dx+dz*dz>9) continue; const u=dx*o.c-dz*o.s,v=dx*o.s+dz*o.c; if(Math.abs(u)<=o.hw&&Math.abs(v)<=o.hd) h=o.ya+(o.yb-o.ya)*Math.min(1,(v+o.hd)/o.lt); } const L=this.f.get(key(Math.floor(x/Z),Math.floor(z/Z))); if(L) for(const o of L){ const dx=x-o.x,dz=z-o.z,u=dx*o.c-dz*o.s,v=dx*o.s+dz*o.c; if(Math.abs(u)>o.hw||Math.abs(v)>o.hd) continue; const q=o.ya+(o.yb-o.ya)*(v/o.hd*.5+.5); if(q<=y+stufe&&q>h) h=q; } return h; }
  schiebe(p,r,y){ let t=false; for(let k=0;k<3;k++){ const L=this.g.get(key(Math.floor(p.x/Z),Math.floor(p.z/Z))); if(!L) return t; let was=false; for(const o of L){ if(y+.45>=o.y1||y+1.7<=o.y0) continue; if(o.aus) continue; const dx=p.x-o.x,dz=p.z-o.z; if(o.r!==undefined){ const d=Math.hypot(dx,dz),m=o.r+r; if(d<m){ const q=d>1e-4?m/d:0; p.x=o.x+(q?dx*q:m); p.z=o.z+dz*q; was=true; } continue; }
        const u=dx*o.c-dz*o.s,v=dx*o.s+dz*o.c,cu=Math.max(-o.hw,Math.min(o.hw,u)),cv=Math.max(-o.hd,Math.min(o.hd,v)); let eu=u-cu,ev=v-cv; const d2=eu*eu+ev*ev; if(d2>=r*r) continue; let nu,nv; if(d2>1e-8){ const d=Math.sqrt(d2); nu=cu+eu/d*r; nv=cv+ev/d*r; } else { const a=o.hw-Math.abs(u),b=o.hd-Math.abs(v); if(a<b){ nu=(u<0?-1:1)*(o.hw+r); nv=v; } else { nu=u; nv=(v<0?-1:1)*(o.hd+r); } } p.x=o.x+nu*o.c+nv*o.s; p.z=o.z-nu*o.s+nv*o.c; was=true; } if(!was) break; t=true; } return t; }
  frei(x,z,r,y=0){ const p={x,z}; return !this.schiebe(p,r,y); }
  // Sichtlinie grob pruefen
  sicht(ax,az,bx,bz,y=0){ const n=Math.ceil(Math.hypot(bx-ax,bz-az)/.5); for(let i=1;i<n;i++) if(!this.frei(ax+(bx-ax)*i/n,az+(bz-az)*i/n,.05,y)) return false; return true; } }
