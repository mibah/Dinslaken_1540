# Tauscht nur den Teil 'str' in daten.js gegen das saubere Strassennetz (s2.pkl aus strneu.py)
import re,json,base64,struct,pickle,math,sys,cv2,numpy as np
K='/tmp/karte/';D='/home/claude/dinslaken/src/neu/daten.js'
ax,az=map(float,open(K+'ursprung.txt').read().split());MX,MZ=1.4849,1.4840;W=lambda x,y:(ax+x*MX,az+y*MZ)
e2=lambda L:[W(x+2400,y+500) for x,y in L];e1=lambda L:[W(x+1000,y+2050) for x,y in L]
inpoly=lambda P,q:cv2.pointPolygonTest(np.array(P,np.float32),(float(q[0]),float(q[1])),False)>=0
q=open(K+'export.py').read();WEGSTR=eval(re.search(r'^WEGSTR=(.*)$',q,re.M).group(1))
S=pickle.load(open(K+'s2.pkl','rb'));R=[]
KL=dict(a=(2,30),b2=(2,10),g1=(1,9),r0=(0,9),k3=(0,5),o4=(3,6))
def teil(p,ok):
    L=[];c=[]
    for a in p:
        if ok(a): c.append(a)
        else:
            if len(c)>1:L.append(c)
            c=[]
    if len(c)>1:L.append(c)
    return L
def dicht(p):
    o=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,math.ceil(math.dist(a,b)/18));o+=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(1,n+1)]
    return o
weg=0
for s in S:
    p=[tuple(x) for x in s['p']];k,br=KL[s['k']];l=sum(math.dist(a,b) for a,b in zip(p,p[1:]))
    if s['k']=='o4' and p[0][0]>250 and p[0][1]>-60 : 
        if not inpoly(e1([(400,300),(700,300),(700,365),(400,520)]),p[len(p)//2]): weg+=1;continue
    if k!=2 or s['k']!='b2':
        if any(inpoly(P,x) for P in WEGSTR for x in p[1:-1] or p):
            for t in teil(dicht(p),lambda x:not any(inpoly(P,x) for P in WEGSTR)):
                if sum(math.dist(a,b) for a,b in zip(t,t[1:]))>25: R.append((k,br,t))
            weg+=1;continue
    R.append((k,br,p))
print('strassen',len(R),'veraendert/weg',weg)
t=open(D).read();kopf=json.loads(re.search(r'KOPF=(\{.*?\});',t).group(1));roh=base64.b64decode(re.search(r'ROH="(.*?)"',t).group(1))
o=sorted(kopf,key=lambda n:kopf[n][0]);teile={n:roh[kopf[n][0]:(kopf[o[i+1]][0] if i+1<len(o) else len(roh))] for i,n in enumerate(o)}
u16=lambda v:struct.pack('<H',max(0,min(65535,int(round(v)))));pt=lambda q:u16((q[0]+1300)*10)+u16((q[1]+3800)*10)
b=bytearray();n=0
for k,br,p in R:
    p=[q for q in p if -1290<q[0]<5000 and -3790<q[1]<2600]
    for a in range(0,len(p),240):
        q=p[a:a+241]
        if len(q)<2: continue
        b+=bytes([len(q),k<<6|min(63,round(br*2))])+b''.join(pt(v) for v in q);n+=1
teile['str']=bytes(b);neu=bytearray();kk={}
for m in o: kk[m]=[len(neu),n if m=='str' else kopf[m][1]];neu+=teile[m]
print(kk,len(neu))
open(D,'w').write(t[:t.index('export const KOPF')]+'export const KOPF='+json.dumps(kk)+';\nexport const ROH="'+base64.b64encode(bytes(neu)).decode()+'";\n')
