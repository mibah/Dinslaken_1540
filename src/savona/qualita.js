// Guetestufe: leicht / mittel / voll (Taste G im Spiel, wird gemerkt)
const L=['leicht','mittel','voll'], q=new URLSearchParams(location.search).get('q'); let s=null; try{ s=localStorage.getItem('dinslaken-guete'); }catch{}
function schaetze(){ let g=''; try{ const c=document.createElement('canvas').getContext('webgl2'), e=c.getExtension('WEBGL_debug_renderer_info'); g=e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):''; c.getExtension('WEBGL_lose_context')?.loseContext(); }catch{}
  if(matchMedia('(pointer:coarse)').matches||(navigator.deviceMemory||8)<=4||/Intel(?!.*Arc)|SwiftShader|llvmpipe|Basic Render|Mali|Adreno|PowerVR/i.test(g)) return 'leicht'; return 'mittel'; }
export const stufe=L.includes(q)?q:L.includes(s)?s:schaetze();
export const leggera=stufe==='leicht', piena=stufe==='voll';
