// Baukasten: sammelt Flaechen je Oberflaeche und Feld (80 m) und macht daraus wenige grosse Netze.
import * as THREE from 'three'; import { MASS } from './stoffe.js';
const FELD=80, a=new THREE.Vector3(), b=new THREE.Vector3(), n=new THREE.Vector3();
export class Bau{
  constructor(){ this.t=new Map(); this.M=new THREE.Matrix4(); this.k=0; }
  topf(mat,x,z){ const q=mat+'|'+Math.floor(x/FELD)+'|'+Math.floor(z/FELD); let t=this.t.get(q); if(!t) this.t.set(q,t={mat,p:[],n:[],u:[],c:[],i:[]}); return t; }
  // Ortssystem: Ursprung, X entlang der Fassade, Z nach aussen
  setz(x,y,z,w=0){ this.M.makeRotationY(w).setPosition(x,y,z); return this; }
  poly(mat,P,col=[1,1,1],uv=null,norm=null){ const V=P.map(p=>new THREE.Vector3(p[0],p[1],p[2]).applyMatrix4(this.M)); n.set(0,0,0); for(let i=1;i<V.length-1;i++){ a.subVectors(V[i],V[0]); b.subVectors(V[i+1],V[0]); n.add(a.cross(b)); } n.normalize();
    const t=this.topf(mat,V[0].x,V[0].z), k=t.p.length/3, s=1/(MASS[mat]||1); let U=uv;
    if(!U){ // Masse in Metern: waagrechte Kante als u
      const h=new THREE.Vector3(-n.z,0,n.x); if(h.lengthSq()<.02) h.set(1,0,0); h.normalize(); const v=new THREE.Vector3().crossVectors(n,h); if(v.y<0){ v.negate(); } const loc=P[0]; U=V.map(q=>[q.dot(h),q.dot(v)]); void loc; }
    V.forEach((q,i)=>{ t.p.push(q.x,q.y,q.z); const N=norm?new THREE.Vector3(...norm[i]).transformDirection(this.M):n; t.n.push(N.x,N.y,N.z); t.u.push(U[i][0]*s,U[i][1]*s); const c=Array.isArray(col[0])?col[i]:col; t.c.push(c[0],c[1],c[2]); }); for(let i=1;i<V.length-1;i++) t.i.push(k,k+i,k+i+1); return this; }
  // Quader um Mitte x,z mit Unterkante y; ohne: weggelassene Seiten
  kasten(mat,x,y,z,sx,sy,sz,col=[1,1,1],o={}){ const A=x-sx/2,B=x+sx/2,C=y,D=y+sy,E=z-sz/2,F=z+sz/2, u=o.u||0; const S=[['v',[[A,C,F],[B,C,F],[B,D,F],[A,D,F]],sx,sy],['h',[[B,C,E],[A,C,E],[A,D,E],[B,D,E]],sx,sy],['r',[[B,C,F],[B,C,E],[B,D,E],[B,D,F]],sz,sy],['l',[[A,C,E],[A,C,F],[A,D,F],[A,D,E]],sz,sy],['o',[[A,D,F],[B,D,F],[B,D,E],[A,D,E]],sx,sz],['u',[[A,C,E],[B,C,E],[B,C,F],[A,C,F]],sx,sz]];
    const lang=mat==='balken'; for(const [q,P,w,h] of S){ if(o.ohne?.includes(q)) continue; if(q==='u'&&!o.unten) continue; const du=(this.k=(this.k*7+3)%11)*.13+u; this.poly(mat,P,col,lang?(w>=h?[[du,du],[du+w,du],[du+w,du+h],[du,du+h]]:[[du,du],[du,du+w],[du+h,du+w],[du+h,du]]):o.frei?[[0,0],[w,0],[w,h],[0,h]]:null); } return this; }
  // Balken von p nach q in der Ebene (fuer Streben), Dicke d, Breite w, Aussenrichtung +Z
  strebe(mat,p,q,w,d,col){ const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2,z=p[2],e=z+d; const A=[p[0]+nx,p[1]+ny],B=[p[0]-nx,p[1]-ny],C=[q[0]-nx,q[1]-ny],D=[q[0]+nx,q[1]+ny]; const f=[[...B,e],[...C,e],[...D,e],[...A,e]]; const cr=(C[0]-B[0])*(D[1]-B[1])-(C[1]-B[1])*(D[0]-B[0]); if(cr<0) f.reverse(); this.poly(mat,f,col,[[0,0],[l,0],[l,w],[0,w]]);
    for(const [u,v] of [[B,C],[D,A]]) this.poly(mat,[[...u,z],[...v,z],[...v,e],[...u,e]].map(x=>x),col,[[0,0],[l,0],[l,d],[0,d]]); return this; }
  // beliebige Geometrie (three) aufnehmen
  form(mat,g,col=[1,1,1],m=null,uvs=1){ const q=m?new THREE.Matrix4().multiplyMatrices(this.M,m):this.M, G=g.index?g:g, p=G.attributes.position, no=G.attributes.normal, u=G.attributes.uv, nm=new THREE.Matrix3().getNormalMatrix(q); a.set(p.getX(0),p.getY(0),p.getZ(0)).applyMatrix4(q); const t=this.topf(mat,a.x,a.z), k=t.p.length/3; for(let i=0;i<p.count;i++){ a.fromBufferAttribute(p,i).applyMatrix4(q); b.fromBufferAttribute(no,i).applyMatrix3(nm).normalize(); t.p.push(a.x,a.y,a.z); t.n.push(b.x,b.y,b.z); t.u.push(u?u.getX(i)*uvs:0,u?u.getY(i)*uvs:0); const c=typeof col==='function'?col(i,a):col; t.c.push(c[0],c[1],c[2]); } if(G.index) for(let i=0;i<G.index.count;i++) t.i.push(k+G.index.getX(i)); else for(let i=0;i<p.count;i++) t.i.push(k+i); return this; }
  // Wand mit Oeffnungen: Umriss und Loecher in (x,y), Dicke d nach -Z; Leibungen eingeschlossen
  wand(mat,umriss,loecher,d,col,z=0){ const sh=new THREE.Shape(umriss.map(q=>new THREE.Vector2(...q))); for(const l of loecher) sh.holes.push(new THREE.Path(l.map(q=>new THREE.Vector2(...q)))); const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:1}); g.translate(0,0,z-d); return this.form(mat,g,col,null,1/(MASS[mat]||1)); }
  // Walze/Kegel mit Metermassen in uv
  rund(mat,x,y,z,r0,r1,h,seg,col,o={}){ const g=new THREE.CylinderGeometry(r1,r0,h,seg,1,o.offen??true,o.von||0,o.weit||Math.PI*2); const u=g.attributes.uv, um=Math.PI*(r0+r1)*((o.weit||Math.PI*2)/(Math.PI*2)); for(let i=0;i<u.count;i++) u.setXY(i,u.getX(i)*um,u.getY(i)*Math.hypot(h,r0-r1)); g.translate(x,y+h/2,z); return this.form(mat,g,col,null,1/(MASS[mat]||1)); }
  fertig(S,mats,name='stadt'){ const L=[]; for(const t of this.t.values()){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(t.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(t.n,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(t.u,2)); g.setAttribute('color',new THREE.Float32BufferAttribute(t.c,3)); g.setIndex(t.i); g.computeBoundingSphere(); const m=new THREE.Mesh(g,mats[t.mat]); if(!mats[t.mat]) console.error('Oberflaeche fehlt',t.mat); m.castShadow=t.mat!=='glas'; m.receiveShadow=true; m.matrixAutoUpdate=false; m.name=name+'_'+t.mat; S.add(m); L.push(m); } this.t.clear(); return L; }
}
export const spitzbogen=(x,y,w,h,seg=7)=>{ // Oeffnung: Mitte x, Sohle y, Breite w, Scheitelhoehe h (gegen den Uhrzeigersinn)
  const r=w*.95, k=h-Math.sqrt(r*r-(r-w/2)**2), P=[[x-w/2,y],[x+w/2,y]]; for(let i=0;i<=seg;i++){ const t=i/seg*Math.acos((r-w/2)/r); P.push([x+w/2-r+r*Math.cos(t),y+k+r*Math.sin(t)]); } for(let i=seg-1;i>=0;i--){ const t=i/seg*Math.acos((r-w/2)/r); P.push([x-w/2+r-r*Math.cos(t),y+k+r*Math.sin(t)]); } return P; };
export const rundbogen=(x,y,w,h,seg=10)=>{ const r=w/2,P=[[x-r,y],[x+r,y]]; for(let i=0;i<=seg;i++){ const t=i/seg*Math.PI; P.push([x+r*Math.cos(t),y+h-r+r*Math.sin(t)]); } return P; };
