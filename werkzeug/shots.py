import json,sys
# name, von(px), nach(px), pitch, zeit, extra
def s(n,a,b,p=.03,extra='',h=3): return {"n":n,"js":f"(()=>{{const s=SPIEL; if(s.modus()!=='spiel') s.oeffne('spiel'); {extra}; const a=s.P({a[0]},{a[1]}),b=s.P({b[0]},{b[1]}); s.ich.x=a[0];s.ich.z=a[1];s.ich.yaw=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]));s.ich.pitch={p};s.ich.vx=s.ich.vz=0;s.ich.boden=true;s.ich.y=s.K.boden(a[0],a[1],{h},s.hoehe(a[0],a[1]),9); for(const g of s.V.L) g.dt_=0; s.bild(.03); s.bild(.03); document.querySelector('#ort').classList.remove('an'); return [Math.round(s.ich.y*100)/100,s.R.info.render.calls,s.R.info.render.triangles]}})()"}
json.dump(eval(sys.argv[1]),open('/tmp/p.json','w'))
