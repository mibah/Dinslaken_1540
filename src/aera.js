// Welche Zeit? 1540 oder 2000. Der Knopf auf dem Titel tauscht den ganzen Aufhaenger und laedt dann die andere Welt.
const lies=()=>{ const q=new URLSearchParams(location.search).get('jahr'); if(q) return q; try{ const v=localStorage.getItem('dinslaken-jahr'); if(v) return v; }catch{} const m=/dinslaken:(\d+)/.exec(window.name||''); return m?m[1]:'1540'; };
export const JAHR=lies()==='2000'?'2000':'1540', NEU=JAHR==='2000';
export const wechselAera=()=>self.ZEITSPRUNG?.();
export const aeraTitel=()=>self.ZEITFERTIG?.();
