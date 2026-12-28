// Stadtbrunnen auf dem Altmarkt (1985): sechseckiges Becken, in der Mitte eine Schwengelpumpe nach Dinslakener Art. Lage nach OpenStreetMap, Masse nach Foto 2011 geschaetzt.
// Die Bronzefiguren und Tafeln von Bernhard Kleinhans sind ein geschuetztes Werk und absichtlich nicht nachgebildet.
import * as THREE from 'three'; import { hoehe } from './gelaende.js'; import { h2 } from './stadt.js'; import { uni } from '../stoffe.js';
export const BRUNNEN=[-34.4,6.2], RA=2.15, RI=1.72, RH=.5;
// Wasser im Becken: flach, gruenlich, Steinboden schimmert durch, Ringe um den Strahl (uv = Abstand vom Auftreffpunkt in Metern)
export function brunnenWasser(licht){ const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.12,metalness:0,envMapIntensity:.38,vertexColors:true}); m.defines={USE_UV:''}; licht(m,s=>{ s.uniforms.uTempo=uni.uTempo; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uTempo;').replace('#include <color_fragment>',`{ vec2 q=vFogW.xz*3.1; float t=uTempo*1.1,r=length(vUv); for(int i=0;i<3;i++) q+=.5*vec2(sin(q.y*1.3+t+float(i)*1.7),cos(q.x*1.2-t*.8+float(i)*2.3)); float n=pow(1.-abs(sin(q.x*1.1)*cos(q.y*1.05)),6.),w=sin(r*34.-uTempo*9.)*exp(-r*1.9),sch=smoothstep(.30,.04,r+.07*sin(q.x*5.+t*4.)*sin(q.y*4.)); vec3 b=mix(vec3(.20,.25,.15),vec3(.29,.33,.20),.5+.5*sin(q.x*.7)*sin(q.y*.6)); b+=vec3(.10,.11,.08)*n+vec3(.09)*w; diffuseColor.rgb=mix(b,vec3(.72,.76,.74),sch*.8); }`); }); return m; }
export function brunnenStrahl(licht){ const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.15,envMapIntensity:1.1,transparent:true,depthWrite:false,vertexColors:true,side:THREE.DoubleSide}); m.defines={USE_UV:''}; licht(m,s=>{ s.uniforms.uTempo=uni.uTempo; s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uTempo;').replace('#include <color_fragment>',`{ float l=vUv.x-uTempo*1.5,a=vUv.y*6.2832; float n=.5+.5*sin(l*17.+sin(a*2.+l*5.)*1.6)*sin(a*3.+l*9.); diffuseColor=vec4(mix(vec3(.50,.57,.58),vec3(.95),n),mix(.38,.9,n)*mix(.9,.7,vUv.x)); }`); }); return m; }
export function baueBrunnen({B,K,lin}){
  const [X,Z]=BRUNNEN,y=hoehe(X,Z),W=.35,ST=lin('b3a78f'),BR=lin('4a4d42'),BD=lin('33362f'),P=(r,k,h)=>[Math.sin(k*Math.PI/3)*r,h,Math.cos(k*Math.PI/3)*r];
  B.setz(X,y,Z,W);
  for(let k=0;k<6;k++){ const s=ST.map(v=>v*(.93+.12*h2(k,7))), ring=(m,ra,ha,rb,hb,c)=>B.poly(m,[P(ra,k,ha),P(ra,k+1,ha),P(rb,k+1,hb),P(rb,k,hb)],c);
    ring('matt',RA+.22,-.3,RA+.22,.07,s.map(v=>v*.8)); ring('matt',RA+.22,.07,RA-.06,.07,s.map(v=>v*.8)); // Stufe
    ring('matt',RA-.06,.07,RA-.06,RH-.12,s.map(v=>v*.86)); ring('matt',RA-.06,RH-.12,RA+.03,RH-.12,s.map(v=>v*.5)); ring('matt',RA+.03,RH-.12,RA+.03,RH,s); ring('matt',RA+.03,RH,RI,RH,s.map(v=>v*1.06)); ring('matt',RI,RH,RI,.2,s.map(v=>v*.6));
    for(const r of [k]){ const a=P(RI,r,RH+.003),b=P(RA+.03,r,RH+.003),n=[Math.cos(r*Math.PI/3)*.006,0,-Math.sin(r*Math.PI/3)*.006]; B.poly('matt',[[a[0]-n[0],a[1],a[2]-n[2]],[b[0]-n[0],b[1],b[2]-n[2]],[b[0]+n[0],b[1],b[2]+n[2]],[a[0]+n[0],a[1],a[2]+n[2]]],[.09,.08,.06]); } }
  // Wasserspiegel, uv ab Auftreffpunkt
  const auf=[0,1.02]; for(let k=0;k<6;k++){ const v=[[0,.36,0],P(RI,k,.36),P(RI,k+1,.36)]; B.poly('brunnenw',v,[1,1,1],v.map(q=>[q[0]-auf[0],q[2]-auf[1]])); }
  // Pumpe: abgetreppter Fuss, sechseckiger Schaft, Haube, Auslauf nach vorn, Schwengel nach hinten
  const sechs=(y0,r0,r1,h,c=BR)=>{ const g=new THREE.CylinderGeometry(r1,r0,h,6,1,false).toNonIndexed(); g.computeVertexNormals(); g.translate(0,y0+h/2,0); B.form('lack',g,c); };
  sechs(.2,.40,.40,.24); sechs(.44,.40,.25,.10); sechs(.54,.215,.195,1.42); sechs(1.18,.235,.235,.06,BD); sechs(1.93,.25,.25,.07); sechs(2.0,.23,.05,.24); B.form('lack',new THREE.SphereGeometry(.065,10,7).translate(0,2.27,0),BR);
  const rohr=(Q,r,c)=>B.form('lack',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Q.map(q=>new THREE.Vector3(...q))),14,r,8),c);
  rohr([[0,1.36,.15],[0,1.37,.36],[0,1.34,.50],[0,1.27,.55]],.05,BR);
  B.kasten('lack',0,1.72,-.25,.07,.16,.14,BD,{unten:1}); rohr([[0,1.80,-.22],[0,1.90,-.42],[0,1.84,-.62],[0,1.50,-.74],[0,1.12,-.76],[0,.98,-.86]],.026,BD); B.form('lack',new THREE.SphereGeometry(.045,8,6).translate(0,.97,-.87),BD);
  // Strahl: Wurfparabel vom Auslauf zum Wasser
  { const n=16,m=8,R=i=>{ const t=i/n,z=.55+(auf[1]-.55)*t,h=1.24-(1.24-.35)*Math.pow(t,1.75),r=.036+.022*t; return [z,h,r]; }; for(let i=0;i<n;i++) for(let k=0;k<m;k++){ const q=(i,k)=>{ const [z,h,r]=R(i),a=k/m*6.2832; return [Math.cos(a)*r,h,z+Math.sin(a)*r]; }; B.poly('brunnens',[q(i,k),q(i+1,k),q(i+1,k+1),q(i,k+1)],[1,1,1],[[i/n,k/m],[(i+1)/n,k/m],[(i+1)/n,(k+1)/m],[i/n,(k+1)/m]]); } }
  K.kreis(X,Z,RA+.02,y-1,y+RH); K.kreis(X,Z,.45,y-1,y+2.3);
}
