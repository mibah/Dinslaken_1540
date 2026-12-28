import cv2,numpy as np,math,json,pickle,base64,struct
im=cv2.imread('karte.png').astype(int);H,B=im.shape[:2];ax,az=map(float,open('ursprung.txt').read().split())
MX,MZ=1.4849,1.4840
W=lambda x,y:(ax+x*MX,az+y*MZ);PX=lambda X,Z:((X-ax)/MX,(Z-az)/MZ)
X0,X1,Z0,Z1=-1200,3720,-3700,2000
drin=lambda X,Z:X0<X<X1 and Z0<Z<Z1
def inpoly(P,x,z): return cv2.pointPolygonTest(np.array(P,np.float32),(float(x),float(z)),False)>=0
S=pickle.load(open('s.pkl','rb'));hs=pickle.load(open('h.pkl','rb'))
e2=lambda L:[W(x+2400,y+500) for x,y in L];e1=lambda L:[W(x+1000,y+2050) for x,y in L]
# ---- was es 2000 noch nicht gab
WEG=[e1([(658,368),(752,380),(745,505),(650,492)]),e2([(338,585),(425,580),(425,790),(300,790),(300,690),(338,650)]),e2([(362,500),(425,500),(425,585),(362,585)]),e2([(440,425),(525,430),(500,585),(440,580)]),e2([(480,300),(530,300),(530,350),(480,350)])]
WEGSTR=[e2([(296,300),(490,335),(470,365),(296,352)]),e2([(300,435),(480,380),(720,470),(1040,455),(1015,340),(1000,365),(720,455),(470,370),(440,360),(425,440),(400,700),(180,875),(205,905),(400,860),(440,700),(480,640),(420,560),(330,480)]),e2([(345,430),(465,430),(465,690),(345,690)]),e2([(700,455),(1000,360),(1012,385),(735,500),(715,500)]),e1([(705,380),(752,390),(748,470),(705,470)])]
# Schienen
rail=[(-1606,-2593),(-1369,-2336),(-834,-1802),(-478,-1446),(-355,-1305),(-50,-1015),(135,-874),(328,-691),(714,-424),(922,-283),(1208,-98),(1372,29),(1817,340),(2085,533),(2490,842),(2891,1132),(3098,1295),(3336,1473),(3760,1780)]
def abst(P,x,z):
    m=1e9
    for (a,b),(c,d) in zip(P,P[1:]):
        dx,dz=c-a,d-b;t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));m=min(m,math.hypot(x-a-t*dx,z-b-t*dz))
    return m
# ---- Strassen
R=[]
TXT=[e1([(385,425),(462,425),(462,470),(385,470)]),e1([(330,500),(412,500),(412,530),(330,530)])]
for s in S:
    p=s['p'];mx=sum(q[0] for q in p)/len(p);mz=sum(q[1] for q in p)/len(p);L=sum(math.dist(p[i],p[i+1]) for i in range(len(p)-1))
    if not any(drin(*q) for q in p): continue
    mitte=p[len(p)//2]
    rl=np.mean([abst(rail,*q)<16 for q in p])
    if s['k']==0 and rl>.55: continue
    if any(inpoly(P,*mitte) and inpoly(P,mx,mz) for P in WEGSTR): continue
    if any(inpoly(P,mx,mz) for P in TXT): continue
    if L<9 and s['br']<5: continue
    if s['k']==0 and all(-980<q[0]<-640 and -450<q[1]<-190 for q in p): continue
    R.append((s['k'],s['br'],p))
print('strassen',len(R),sum(len(r[2]) for r in R))
# Strassenraster fuer Abstand und Richtung
rm=np.ones((H,B),np.uint8)
for k,br,p in R:
    cv2.polylines(rm,[np.array([PX(*q) for q in p]).round().astype(int)],False,0,1)
dt,lb=cv2.distanceTransformWithLabels(rm,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
zy,zx=np.nonzero(rm==0);lk=np.zeros(lb.max()+1,int);lk[lb[zy,zx]]=np.arange(len(zy))
# ---- Haeuser
F=3;lab=np.zeros((H*F,B*F),np.int32)
hs=[h for h in hs if drin(*W(*(h['c'].mean(0)/F)))]
hs=[h for h in hs if not any(inpoly(P,*W(*(h['c'].mean(0)/F))) for P in WEG)]
for i,h in enumerate(hs): cv2.drawContours(lab,[h['c'].reshape(-1,1,2)],-1,i+1,-1)
RC=[];PO=[];
for i,h in enumerate(hs):
    c=h['c'].astype(np.float32)/F;A=h['A']
    (cx,cy),(w,d),a=cv2.minAreaRect(c)
    w*=MX;d*=MX;fuell=A/max(1,w*d)
    X,Z=W(cx,cy)
    xi,yi=int(min(B-1,max(0,cx))),int(min(H-1,max(0,cy)))
    if max(w,d)<62 and (h['sol']>.84 and fuell>(.60 if A<200 else .70) if A<330 else fuell>.80 if A<900 else fuell>.88):
        q=math.sqrt(max(.8,min(1,fuell/.97)));w*=q**.6;d*=q**.6
        ph=math.radians(a)
        # Nachbarn an den vier Seiten
        nb=[]
        for t in range(4):
            an=ph+t*math.pi/2;hl=(w if t%2==0 else d)/2+1.3;n=0;br=(d if t%2==0 else w)
            for f in(-.3,0,.3):
                x=X+math.cos(an)*hl-math.sin(an)*br*f;z=Z+math.sin(an)*hl+math.cos(an)*br*f;u,v=PX(x,z);l=lab[min(H*F-1,max(0,int(v*F))),min(B*F-1,max(0,int(u*F)))]
                if l and l!=i+1: n+=1
            nb.append(n>=2)
        # Front: Seite zur naechsten Strasse ohne Nachbar
        rx,rz=W(zx[lk[lb[yi,xi]]]+.5,zy[lk[lb[yi,xi]]]+.5);D=dt[yi,xi]*MX;wi=math.atan2(rz-Z,rx-X)
        best=min(range(4),key=lambda t:abs((ph+t*math.pi/2-wi+math.pi)%(2*math.pi)-math.pi)+(1.2 if nb[t] else 0))
        fw=ph+best*math.pi/2;nx,nz=math.cos(fw),math.sin(fw);WF,DF=(d,w) if best%2==0 else (w,d)
        # links = lokal -x. lokal x-Achse in Welt = (cos r,-sin r) mit r=atan2(nx,nz)
        r=math.atan2(nx,nz);lx,lz=math.cos(r),-math.sin(r)
        le=re=0
        for t in range(4):
            if not nb[t]: continue
            ux,uz=math.cos(ph+t*math.pi/2),math.sin(ph+t*math.pi/2);s=ux*lx+uz*lz
            if s>.7: re=1
            if s<-.7: le=1
        hinten=nb[(best+2)%4]
        first=1 if(le or re)or WF>=DF else 0
        if le: WF+=.35
        if re: WF+=.35
        RC.append((X,Z,WF,DF,r%(2*math.pi),le|re<<1|first<<2|(1 if hinten else 0)<<3,D))
    else:
        eps=.95 if A<2500 else 1.3
        q=cv2.approxPolyDP(c.reshape(-1,1,2),eps,True)[:,0,:].astype(float)
        # rechtwinklig machen
        ph=math.radians(a);co,si=math.cos(ph),math.sin(ph);U=[(x*co+y*si,-x*si+y*co) for x,y in q];n=len(U);K=[]
        for j in range(n):
            u,v=U[j],U[(j+1)%n];g=math.degrees(math.atan2(v[1]-u[1],v[0]-u[0]))%180
            K.append(('h',(u[1]+v[1])/2) if min(g,180-g)<20 else ('v',(u[0]+v[0])/2) if abs(g-90)<20 else ('s',(u,v)))
        def schnitt(k,l,ecke):
            if k[0]=='h'and l[0]=='v':return(l[1],k[1])
            if k[0]=='v'and l[0]=='h':return(k[1],l[1])
            if k[0]=='s'and l[0]=='h'or k[0]=='h' and l[0]=='s':
                y=k[1] if k[0]=='h' else l[1];return(ecke[0],y)
            if k[0]=='v'or l[0]=='v':
                x=k[1] if k[0]=='v' else l[1];return(x,ecke[1])
            return ecke
        V=[]
        for j in range(n):
            p=schnitt(K[j-1],K[j],U[j])
            if math.dist(p,U[j])>4: p=U[j]
            V.append(p)
        V=[p for j,p in enumerate(V) if math.dist(p,V[j-1])>.7]
        if len(V)<3: continue
        V=[W(x*co-y*si,x*si+y*co) for x,y in V]
        if sum(V[j-1][0]*V[j][1]-V[j][0]*V[j-1][1] for j in range(len(V)))<0:V.reverse()
        PO.append((A,dt[yi,xi]*MX,V))
print('rechtecke',len(RC),'vielecke',len(PO),sum(len(p[2]) for p in PO))
# ---- Flaechen
r,g,b=im[...,2],im[...,1],im[...,0]
def fl(m,zu,auf,minA,eps):
    m=m.astype(np.uint8);k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,k(zu));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,k(auf));cs,hi=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);O=[]
    for i,c in enumerate(cs):
        if hi[0][i][3]>=0 or cv2.contourArea(c)*2.2<minA: continue
        f=lambda c:[W(x+.5,y+.5) for x,y in cv2.approxPolyDP(c,eps,True)[:,0,:]]
        loe=[f(cs[j]) for j in range(len(cs)) if hi[0][j][3]==i and cv2.contourArea(cs[j])*2.2>900]
        p=f(c)
        if len(p)>2 and any(drin(*q) for q in p): O.append((p,[l for l in loe if len(l)>2]))
    return O
wa=fl((abs(r-163)<16)&(abs(g-221)<14)&(abs(b-232)<14),3,3,170,1.0)
wald=fl((r>192)&(r<222)&(g>222)&(b>135)&(b<182)&(g-b>50),9,7,900,1.8)
park=fl((g>232)&(r>205)&(g-r>8)&(b>198)&(b<232)&(g-b>10),7,5,500,1.5)
print('wasser',len(wa),'wald',len(wald),sum(len(p[0]) for p in wald),'park',len(park),sum(len(p[0]) for p in park))
pickle.dump(dict(R=R,RC=RC,PO=PO,wa=wa,wald=wald,park=park),open('alles.pkl','wb'))

# ---- packen: alles in Dezimetern ab (-1200,-3700)
buf=bytearray();kopf={}
def u16(v): return struct.pack('<H',max(0,min(65535,int(round(v)))))
def pt(q): return u16((q[0]+1300)*10)+u16((q[1]+3800)*10)
def ab(n,L): kopf[n]=[len(buf),L]
RC.sort(key=lambda r:(int((r[1]+3700)//160),int((r[0]+1200)//160)))
ab('haus',len(RC))
for X,Z,w,d,r_,f,D in RC: buf+=pt((X,Z))+bytes([min(255,round(w*4)),min(255,round(d*4)),round(r_/(2*math.pi)*256)%256,f,min(255,round(D*2))])
if len(buf)%2: buf+=b'\0'
ab('viel',len(PO))
for A,D,V in PO:
    V=V[:250];buf+=bytes([len(V),min(255,round(D*2))])+b''.join(pt(q) for q in V)
ab('str',len(R))
n=0
for k,br,p in R:
    for a in range(0,len(p),240):
        q=p[a:a+241]
        if len(q)<2: continue
        buf+=bytes([len(q),k<<6|min(63,round(br*2))])+b''.join(pt(v) for v in q);n+=1
kopf['str'][1]=n
for nm,L in (('wasser',wa),('wald',wald),('park',park)):
    ab(nm,len(L))
    for p,lo in L: buf+=struct.pack('<HH',len(p),len(lo))+b''.join(pt(q) for q in p)+b''.join(struct.pack('<H',len(l))+b''.join(pt(q) for q in l) for l in lo)
print(kopf,len(buf))
import os;os.makedirs('/home/claude/dinslaken/src/neu',exist_ok=True)
open('/home/claude/dinslaken/src/neu/daten.js','w').write('// Grundriss von Dinslaken, abgeleitet aus OpenStreetMap (ODbL) ueber OpenTopoMap (CC BY-SA). Erzeugt mit werkzeug/karte/*.py\nexport const KOPF='+json.dumps(kopf)+';\nexport const ROH="'+base64.b64encode(bytes(buf)).decode()+'";\n')
