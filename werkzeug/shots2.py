import json,sys
def w(n,pos,ziel,p=.02,extra='',h=3): # pos/ziel als JS-Ausdruecke [x,z]
    return {"n":n,"js":f"(()=>{{const s=SPIEL; if(s.modus()!=='spiel') s.oeffne('spiel'); {extra}; const a={pos},b={ziel}; s.ich.x=a[0];s.ich.z=a[1];s.ich.yaw=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]));s.ich.pitch={p};s.ich.vx=s.ich.vz=0;s.ich.boden=true;s.ich.y=s.K.boden(a[0],a[1],{h},s.hoehe(a[0],a[1]),9); s.bild(.03); s.bild(.03); s.bild(.03); document.querySelector('#ort').classList.remove('an'); return Math.round(s.ich.y*100)/100}})()"}
def P(x,y): return f"s.P({x},{y})"
def r(n,id): return {"n":n,"js":f"(()=>{{const s=SPIEL; if(s.modus()!=='spiel') s.oeffne('spiel'); const g=s.RD.find(q=>q.def.id==='{id}'); s.ich.x=g.x+Math.sin(g.d)*1.75; s.ich.z=g.z+Math.cos(g.d)*1.75; s.ich.y=g.y; s.ich.yaw=g.d; s.ich.pitch=0; s.bild(.03); s.rede(g); for(let i=0;i<9;i++) s.bild(.05); for(let i=0;i<5;i++) s.waehle(9); s.bild(.4); return [g.name,Math.round(g.y*100)/100]}})()"}
json.dump(eval(sys.argv[1]),open('/tmp/p.json','w'))
