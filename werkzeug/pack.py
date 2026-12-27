# Packt Figuren, Bewegungen, Baeume, Texturen, Klaenge in daten/*.js (base64), damit die Seite ohne Server laeuft
import json, struct, gzip, base64, io, os, subprocess, numpy as np
from PIL import Image
S='/home/claude/ref/savona-1525/'; O='/home/claude/dinslaken/daten/'; os.makedirs(O,exist_ok=True)
A={}
gz=lambda b: gzip.compress(b,9)
# ---- Figuren
J=json.load(open(S+'data/gente.json')); B=open(S+'data/gente.bin','rb').read(); M=open(S+'data/gente_mov.bin','rb').read()
KEEP='popolano artigiano mercante nobile frate soldato contadino vecchio popolana giovane anziana dama lavandaia bimbo bimba garzone mendico pellegrino togato'.split()
out=bytearray(); corpi=[]
for c in J['corpi']:
    if c['n'] not in KEEP: continue
    liv=[]
    for o,n,i,ni in c['liv']:
        while len(out)%4: out.append(0)
        a=len(out); out+=B[o:o+n*24]; b=len(out); out+=B[i:i+ni*2]; liv.append([a,n,b,ni])
    c=dict(c); c['liv']=liv; corpi.append(c)
MOV='braccia annuisce nega siede siede_parla ripara raccoglie semina annaffia taglia porta chiama prende beve cammina passeggia lento corsetta corre fermo fianchi fermo2 fermo_v parla parla2 testa testa_ferma fermo_e secchio prega spazza martella lava fila tira guardia bastone bastone_fermo bordone spalla cammina2 gira_s gira_d cammina_n culla culla_va elemosina'.split()
NF=J['nf']; NB=len(J['ossa']); LQ=NF*NB*8; LP=NF*6
fr=[]; mov=[]
for m in J['mov']:
    if m['n'] in MOV:
        q=dict(m); q['i']=len(fr); fr+=range(m['i'],m['i']+m['f']); mov.append(q)
fr=np.array(fr); mb=b''
for k in (0,1):
    Q=np.frombuffer(M,np.int16,NF*NB*4,k*(LQ+LP)).reshape(NF,-1); P=np.frombuffer(M,np.int16,NF*3,k*(LQ+LP)+LQ).reshape(NF,3)
    mb+=Q[fr].tobytes()+P[fr].tobytes()
rest=len(M)-2*(LQ+LP); print('mov rest',rest)
J['corpi']=corpi; J['mov']=mov; J['nf']=len(fr)
A['data/gente.json']=('gz',gz(json.dumps(J,separators=(',',':')).encode())); A['data/gente.bin']=('gz',gz(bytes(out))); A['data/gente_mov.bin']=('gz',gz(mb))
# ---- Pflanzen
P=json.load(open(S+'data/piante.json')); PB=open(S+'data/piante.bin','rb').read(); print([t['n'] for t in P['tipi']])
W='olmo quercia olivo melo'.split(); o2=bytearray(); T=[]
for t in P['tipi']:
    if t['n'] not in W and t['n'] not in ('cavolo','cavoli','erba','secca','bordo','lattuga','edera','rovo','canna','rosa_muro','cipolla','rosa','siepe','cespuglio','insalata','vite'): continue
    q=dict(t); q['l']=[]
    for l in t['l']:
        while len(o2)%4: o2.append(0)
        a=len(o2); o2+=PB[l['o']:l['o']+l['n']*20+l['i']*2]; r=dict(l); r['o']=a; q['l'].append(r)
    T.append(q)
print('pflanzen',[t['n'] for t in T])
A['data/piante.json']=('gz',gz(json.dumps({'tipi':T}).encode())); A['data/piante.bin']=('gz',gz(bytes(o2)))
# ---- Texturen
def bild(p,size=None,q=80,name=None,alpha=False):
    im=Image.open(S+p); im=im.convert('RGBA' if alpha else 'RGB')
    if size: im=im.resize(size if isinstance(size,tuple) else (size,size),Image.LANCZOS)
    f=io.BytesIO(); im.save(f,'WEBP',quality=q,method=6); A[name or p]=('webp',f.getvalue())
for n in 'brick cobble dirt grass plaster roof trave wood stone'.split():
    bild(f'tex/{n}_diff.webp',1024,78,f't/{n}_d'); bild(f'tex/{n}_nor.jpg',1024,76,f't/{n}_n')
bild('tex/i_cotto_diff.webp',512,78,'t/cotto_d'); bild('tex/i_cotto_nor.jpg',512,78,'t/cotto_n')
bild('tex/insegne_diff.webp',(1024,1280),82,'t/schilder'); bild('tex/i_pane_diff.webp',512,75,'t/brot')
bild('tex/alberi.webp',(2048,1024) if Image.open(S+'tex/alberi.webp').size[0]>Image.open(S+'tex/alberi.webp').size[1] else 1024,82,'t/baeume',True)
bild('tex/verde.webp',1024,82,'t/kraut',True); bild('tex/corteccia.webp',512,78,'t/rinde')
print(Image.open(S+'tex/alberi.webp').size,Image.open(S+'tex/verde.webp').size)
for i in range(8): bild(f'tex/gente/pelle{i}.webp',None,72)
for i in range(12): bild(f'tex/gente/varie{i}.webp',512,80,alpha=True)
for i in range(6): bild(f'tex/gente/materia{i}.webp',512,82,alpha=True)
for n in ('viso_eroe','mani_eroe'): bild(f'tex/gente/{n}.webp',8,50)
# ---- Klang
def ton(src,name,args):
    r=subprocess.run(['ffmpeg','-v','error','-y','-i',S+src,*args,'-ac','1','-f','mp3','/tmp/t.mp3'],check=True); A[name]=('mp3',open('/tmp/t.mp3','rb').read())
ton('suoni/brusio.mp3','k/leute',['-b:a','56k']); ton('suoni/campane/lontane.mp3','k/glocken',['-t','38','-b:a','72k','-af','afade=t=out:st=33:d=5'])
ton('suoni/rondini.mp3','k/schwalben',['-b:a','64k']); ton('suoni/vento.mp3','k/wind',['-b:a','48k']); ton('suoni/effetti.flac','k/schritte',['-b:a','96k'])
for i in (1,2,3): ton(f'suoni/musica/quieto{i}.mp3',f'k/musik{i}',['-b:a','72k'])
A['data/effetti.json']=('gz',gz(open(S+'suoni/effetti.json','rb').read()))
# ---- schreiben
tot=0; teil=[]; gr=0; nr=0
def raus():
    global teil,gr,nr
    if teil: open(O+f'd{nr}.js','w').write('(self.DATEN=self.DATEN||{});\n'+''.join(teil)); nr+=1; teil=[]; gr=0
for k,(t,b) in A.items():
    s=f"DATEN[{json.dumps(k)}]=[{json.dumps(t)},\"{base64.b64encode(b).decode()}\"];\n"; 
    if gr+len(s)>3.6e6: raus()
    teil.append(s); gr+=len(s); tot+=len(s)
    if len(b)>250000: print(k,len(b)//1024)
raus(); print('Teile',nr,'gesamt MB',tot/1e6)
