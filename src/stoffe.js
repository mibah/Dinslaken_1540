// Licht, Luft und Oberflaechen
import * as THREE from 'three';
import { vv } from './savona/versione.js'; import { leggera, piena } from './savona/qualita.js';
export const uni={ uSoleDir:{value:new THREE.Vector3(.4,.7,.2).normalize()}, uSoleCol:{value:new THREE.Color(1,.9,.8)}, uTempo:{value:0}, uAmb:{value:new THREE.Color(.5,.55,.6)}, uFernP:{value:null}, uFernM:{value:new THREE.Matrix4()}, uFernK:{value:0}, uDunst:{value:new THREE.Color(.8,.75,.65)}, uKirche:{value:new THREE.Matrix4()}, uHell:{value:1} };
const SC=THREE.ShaderChunk;
SC.fog_pars_vertex=`#ifdef USE_FOG\n varying vec3 vFogW;\n#endif`;
SC.fog_vertex=`#ifdef USE_FOG\n vFogW=(inverse(viewMatrix)*mvPosition).xyz;\n#endif`;
SC.fog_pars_fragment=`#ifdef USE_FOG
 varying vec3 vFogW; uniform vec3 fogColor; uniform float fogDensity;
 #ifdef DINSLAKEN
 uniform highp sampler2DShadow uFernP; uniform mat4 uFernM; uniform float uFernK; uniform vec3 uDunst; uniform vec3 uSonne; uniform mat4 uKirche;
 float fernSchatten(vec3 w,vec4 nah){ vec3 c=nah.xyz/nah.w; vec2 e=smoothstep(vec2(.40),vec2(.49),abs(c.xy-.5)); float drin=1.-max(e.x,e.y); if(uFernK<.5||drin>.999) return 1.; vec3 q=(uFernM*vec4(w,1.)).xyz*.5+.5; if(any(lessThan(q.xy,vec2(.003)))||any(greaterThan(q.xy,vec2(.997)))) return 1.; float s=0.; vec2 p=1./vec2(textureSize(uFernP,0)); for(int i=0;i<4;i++) s+=texture(uFernP,vec3(q.xy+p*.9*vec2(i<2?-1.:1.,(i&1)==0?-1.:1.),q.z-.0016)); return mix(s*.25,1.,drin); }
 float drinnen(vec3 w){ vec3 q=(uKirche*vec4(w,1.)).xyz; vec2 d=abs(q.xz)-vec2(14.4,8.3); return (1.-smoothstep(-.3,.1,max(d.x,d.y)))*step(q.y,17.)*step(-.6,q.y); }
 #endif
 vec3 dunst(vec3 c,vec3 w){ vec3 d=w-cameraPosition; float l=length(d); d/=l; float f=1.-exp(-pow(l*fogDensity,1.25)*exp(-max(0.,.5*(w.y+cameraPosition.y))/70.));
 #ifdef DINSLAKEN
  float s=pow(max(dot(d,uSonne),0.),6.); return mix(c,mix(fogColor,uDunst,s),f);
 #else
  return mix(c,fogColor,f);
 #endif
 }
#endif`;
// Ungueltige Werte (NaN, unendlich) gleich hier abfangen, am Bitmuster: Vergleiche mit NaN rechnen manche Grafiktreiber weg
SC.fog_fragment=`#ifdef USE_FOG\n gl_FragColor.rgb=dunst(gl_FragColor.rgb,vFogW);\n#endif\n { uvec4 b_=floatBitsToUint(gl_FragColor)&uvec4(0x7f800000u); if(b_.r==0x7f800000u||b_.g==0x7f800000u||b_.b==0x7f800000u||b_.a==0x7f800000u) gl_FragColor=vec4(.10,.08,.06,1.); gl_FragColor.rgb=clamp(gl_FragColor.rgb,vec3(0.),vec3(80.)); }`;
SC.lights_fragment_begin=SC.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\([^;]*directionalShadowMap[^;]*;)/,`$1\n #if defined(DINSLAKEN) && defined(USE_FOG)\n directLight.color*=fernSchatten(vFogW,vDirectionalShadowCoord[ i ]);\n #endif\n`);
if(!SC.lights_fragment_begin.includes('fernSchatten')) console.warn('Fernschatten nicht eingesetzt');
// jede beleuchtete Oberflaeche bekommt Fernschatten und Dunst
export function licht(m,extra){ if(m.userData.licht) return m; m.userData.licht=1; const ob=m.onBeforeCompile, k=m.customProgramCacheKey; m.defines={...(m.defines||{}),DINSLAKEN:1}; m.onBeforeCompile=(s,r)=>{ Object.assign(s.uniforms,{uFernP:uni.uFernP,uFernM:uni.uFernM,uFernK:uni.uFernK,uDunst:uni.uDunst,uSonne:uni.uSoleDir,uKirche:uni.uKirche,uTempo:uni.uTempo}); ob?.call(m,s,r); extra?.(s,r); }; const e=extra?String(extra).length+'x':''; m.customProgramCacheKey=()=>e+(k?k.call(m):''); return m; }
const TL=new THREE.TextureLoader();
export async function bild(k,srgb=true,rep=true){ const t=await TL.loadAsync(vv(k)); if(srgb) t.colorSpace=THREE.SRGBColorSpace; if(rep) t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=leggera?8:16; return t; }
const leinwand=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); return c; };
let z=77; const R=()=>(z=z*48271%2147483647)/2147483647;
const NOISE=`float h2_(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n2_(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2_(i),h2_(i+vec2(1,0)),f.x),mix(h2_(i+vec2(0,1)),h2_(i+vec2(1,1)),f.x),f.y); }`;
export { NOISE };
// Waende: grossflaechige Verfaerbung, Schmutz am Sockel, Regenspuren; innen gedaempftes Himmelslicht
const wand=(art)=>s=>{ s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>
 { vec3 w=vFogW; float g=n2_(w.xz*.35+w.y*.21)*.6+n2_(vec2(w.x+w.z,w.y)*1.3)*.4; diffuseColor.rgb*=mix(.74,1.16,g); ${art==='dach'?'float mo=smoothstep(.60,.86,n2_(w.xz*.55)*.55+n2_(w.xz*2.7+w.y)*.45); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.09,.035),mo*.45);':'float so=1.-smoothstep(.0,.55+.7*n2_(w.xz*1.7),w.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.095,.065),so*.62); float re=smoothstep(.62,.95,n2_(vec2((w.x+w.z)*2.6,w.y*.18))); diffuseColor.rgb*=1.-.22*re;'} }`)
 .replace('#include <aomap_fragment>',`#include <aomap_fragment>
 { float d=drinnen(vFogW); vec3 wn=inverseTransformDirection(normal,viewMatrix); float bo=1.-.45*exp(-max(vFogW.y,0.)*.9)*step(abs(wn.y),.6); reflectedLight.indirectDiffuse*=mix(bo*(.72+.28*(wn.y*.5+.5)),1.,d); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,reflectedLight.indirectDiffuse*vec3(.78,.70,.58)+diffuseColor.rgb*vec3(.10,.080,.055)*(.8+.4*max(wn.y,0.)),d); reflectedLight.indirectSpecular*=mix(1.,.25,d); }`); };
export async function stoffe(riceve){
  const M={}, T={}; const norm=async(n,srgb)=>T[n]=await bild('t/'+n,srgb);
  await Promise.all(['brick','cobble','dirt','grass','plaster','roof','trave','wood','stone','cotto'].flatMap(n=>[norm(n+'_d',true),norm(n+'_n',false)]));
  T.schilder=await bild('t/schilder',true,false); T.brot=await bild('t/brot'); T.rinde=await bild('t/rinde');
  const std=(o,art)=>{ const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0,...o}); licht(m,wand(art)); return riceve(m); };
  M.back=std({map:T.brick_d,normalMap:T.brick_n,normalScale:new THREE.Vector2(1.1,1.1)}); M.putz=std({map:T.plaster_d,normalMap:T.plaster_n,normalScale:new THREE.Vector2(.7,.7)});
  M.balken=std({map:T.trave_d,normalMap:T.trave_n,roughness:.88}); M.bretter=std({map:T.wood_d,normalMap:T.wood_n,roughness:.85}); M.stein=std({map:T.stone_d,normalMap:T.stone_n}); M.fliese=std({map:T.cotto_d,normalMap:T.cotto_n,roughness:.75});
  M.pflaster=std({map:T.cobble_d,normalMap:T.cobble_n,roughness:.86}); M.dach=std({map:T.roof_d,normalMap:T.roof_n,normalScale:new THREE.Vector2(1.3,1.3),roughness:.88,side:THREE.DoubleSide},'dach'); 
  // Stroh: Halme als Striche, dazu ein Relief
  const halme=rel=>leinwand(512,512,(x,w,h)=>{ x.fillStyle=rel?'#777':'#6d5b3b'; x.fillRect(0,0,w,h); z=99; for(let i=0;i<9000;i++){ const a=R()*w,b=R()*h,l=18+R()*60,v=R(); x.strokeStyle=rel?`rgba(${v*255|0},${v*255|0},${v*255|0},.5)`:`rgba(${95+v*95|0},${78+v*82|0},${44+v*58|0},.55)`; x.lineWidth=.6+R()*1.4; for(const o of [0,-h]){ x.beginPath(); x.moveTo(a,b+o); x.lineTo(a+(R()-.5)*7,b+l+o); x.stroke(); } } for(let k=0;k<4;k++){ const y=k*h/4; const g=x.createLinearGradient(0,y,0,y+26); g.addColorStop(0,rel?'rgba(0,0,0,.30)':'rgba(20,14,6,.20)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(0,y,w,26); } });
  const cv=(c,srgb=true)=>{ const t=new THREE.CanvasTexture(c); if(srgb) t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=8; return t; };
  M.stroh=std({map:cv(halme(0)),bumpMap:cv(halme(1),false),bumpScale:4,roughness:1,side:THREE.DoubleSide},'dach');
  // Bleiverglasung: Rauten, gruenliches Waldglas
  const rauten=k=>leinwand(256,256,(x,w,h)=>{ x.fillStyle=k?'#fff':'#26332f'; x.fillRect(0,0,w,h); z=5; const s=32; for(let j=-1;j<17;j++) for(let i=-1;i<9;i++){ const cx=i*s+(j%2?s/2:0), cy=j*s/2; const v=R(); x.fillStyle=k?`rgb(${v*70|0},0,0)`:`rgb(${38+v*34|0},${52+v*40|0},${46+v*36|0})`; x.beginPath(); x.moveTo(cx,cy-s/2); x.lineTo(cx+s/2,cy); x.lineTo(cx,cy+s/2); x.lineTo(cx-s/2,cy); x.fill(); } x.strokeStyle=k?'#fff':'#0c0d0d'; x.lineWidth=3.4; for(let i=-9;i<18;i++){ x.beginPath(); x.moveTo(i*s-s/2,0); x.lineTo(i*s-s/2+h,h); x.moveTo(i*s-s/2,0); x.lineTo(i*s-s/2-h,h); x.stroke(); } });
  M.glas=licht(new THREE.MeshStandardMaterial({vertexColors:true,map:cv(rauten(0)),roughness:.22,metalness:0,envMapIntensity:1.6,emissive:0xffa64a,emissiveIntensity:0,emissiveMap:cv(rauten(0))}));
  // Kirchenfenster: aussen dunkles Glas, von innen leuchtet der Tag hindurch
  M.kglas=licht(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,map:M.glas.map,roughness:.25,envMapIntensity:.7}),s=>{ Object.assign(s.uniforms,{uAmb:uni.uAmb,uSoleCol:uni.uSoleCol,uHell:uni.uHell}); s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uAmb,uSoleCol; uniform float uHell;').replace('#include <emissivemap_fragment>',`{ float in_=drinnen(vFogW-normalize(cross(dFdx(vFogW),dFdy(vFogW)))*0.); if(!gl_FrontFacing){ vec2 z=floor(vMapUv*8.); float h=fract(sin(dot(z,vec2(12.9,78.2)))*43758.5); float b=dot(diffuseColor.rgb,vec3(.33)); vec3 t=h<.72?vec3(1.,.96,.82):h<.82?vec3(.95,.62,.22):h<.91?vec3(.32,.50,.85):vec3(.80,.24,.18); totalEmissiveRadiance+=t*b*30.*uHell*(uAmb*.5+uSoleCol*.28); } }`); });
  M.dunkel=licht(new THREE.MeshStandardMaterial({color:0x0b0907,roughness:1})); M.eisen=licht(new THREE.MeshStandardMaterial({color:0x2b2a29,roughness:.55,metalness:.6}));
  M.schilder=licht(new THREE.MeshStandardMaterial({map:T.schilder,roughness:.7,side:THREE.DoubleSide,vertexColors:true}));
  // Tuch: Webstruktur, Farbe je Bahn
  M.tuch=riceve(licht(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.97,bumpScale:1.2,bumpMap:cv(leinwand(64,64,x=>{ for(let j=0;j<32;j++) for(let i=0;i<32;i++){ const v=(i+j)%2?150:105; x.fillStyle=`rgb(${v},${v},${v})`; x.fillRect(i*2,j*2,2,2); } }),false)}),s=>{ s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTempo;').replace('#include <begin_vertex>',`#include <begin_vertex>\n transformed+=normal*.03*sin(uTempo*1.1+position.x*1.7+position.y*2.3+position.z*1.3);`); }));
  M.gold=licht(new THREE.MeshStandardMaterial({color:0xc08a2e,roughness:.34,metalness:.75,envMapIntensity:2.2,emissive:0x3a2407,emissiveIntensity:.5})); M.wachs=licht(new THREE.MeshStandardMaterial({color:0xe9dcb8,roughness:.6})); M.bunt=riceve(licht(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8})));
  M.T=T; M.cv=cv; M.leinwand=leinwand; return M; }
export const MASS={back:3.1,putz:3,balken:1.1,bretter:1.9,stein:2.6,fliese:1.8,pflaster:1.75,dach:3.4,stroh:2,glas:.62,kglas:.62,tuch:.4,dunkel:1,eisen:1,schilder:1,bunt:1};
