// Ersatz fuer versione.js der Vorlage: Adressen zeigen auf die eingebetteten Daten (daten/*.js) statt auf Dateien.
// Bewusst ohne blob:-Adressen: in abgeschotteten Rahmen sind sie gesperrt oder sehr langsam.
const B=new Map(), ROH=new Map(); const TYP={webp:'image/webp',mp3:'audio/mpeg'};
const roh=s=>{ const t=atob(s),n=t.length,a=new Uint8Array(n); for(let i=0;i<n;i++) a[i]=t.charCodeAt(i); return a; };
export async function bytes(k){ const e=self.DATEN[k]; if(!e) throw new Error('fehlt: '+k); const a=roh(e[1]); if(e[0]!=='gz') return a; const d=new DecompressionStream('gzip'),w=d.writable.getWriter(); w.write(a).catch(()=>{}); w.close().catch(()=>{}); return new Uint8Array(await new Response(d.readable).arrayBuffer()); }
export async function bereite(k){ if(B.has(k)) return; const e=self.DATEN[k]; if(e[0]==='gz'){ ROH.set('mem:'+k,await bytes(k)); B.set(k,'mem:'+k); } else B.set(k,`data:${TYP[e[0]]};base64,${e[1]}`); e[1]=''; }
export const vv=k=>{ const u=B.get(k); if(!u) throw new Error('nicht bereit: '+k); return u; };
const f0=self.fetch.bind(self); self.fetch=(u,o)=>{ const b=typeof u==='string'&&ROH.get(u); return b?Promise.resolve(new Response(b,{status:200})):f0(u,o); };
