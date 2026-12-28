import cv2,numpy as np,math,json,pickle
from skimage.morphology import skeletonize
im=cv2.imread('karte.png').astype(int);b,g,r=im[...,0],im[...,1],im[...,2];H,B=b.shape
ax,az=map(float,open('ursprung.txt').read().split());W=lambda x,y:(ax+x*1.4849,az+y*1.4840)
weiss=(im.min(2)>=246);gelb=(r>215)&(g>190)&(b<165)&(r-b>70)&(g-b>45);orange=(r>215)&(g>110)&(g<195)&(b<120)&(r-b>110)
fs=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
# schraffierte Kiesflaechen, helle Halden im Sueden raus
hell=cv2.morphologyEx(weiss.astype(np.uint8),cv2.MORPH_OPEN,np.ones((13,13),np.uint8));hell=cv2.dilate(hell,np.ones((5,5),np.uint8))
for (x0,z0,x1,z1) in [(-900,2050,3800,3400)]:
    pass
w=fs(weiss,6);ge=fs(gelb,6);o=fs(orange,6)
sued=np.zeros((H,B),bool);y=int((1500-az)/1.484);x0=int((900-ax)/1.4849);sued[y:,x0:]=1
w[(hell>0)&sued]=0
m=((w|ge|o)>0).astype(np.uint8);m=fs(m,6)
n,lab,st,_=cv2.connectedComponentsWithStats(m,connectivity=8)
gr=np.argsort(-st[1:,4])[:6]+1;print([st[i].tolist() for i in gr])
keep=np.zeros(n,bool)
for i in range(1,n):
    L=max(st[i][2],st[i][3]);keep[i]=st[i][4]>900 or (L>32 and st[i][4]/L<9 and st[i][4]>140)
m=keep[lab].astype(np.uint8)
# kleine Loecher im Strassenkoerper fuellen
n2,l2,s2,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);kl_=s2[:,4]<26;m[kl_[l2]]=1
cv2.imwrite('strmaske.png',m*255)
sk=skeletonize(m>0);dt=cv2.distanceTransform(m,cv2.DIST_L2,5)
# Graph
P=set(map(tuple,np.argwhere(sk)));nb=lambda p:[(p[0]+a,p[1]+c) for a in(-1,0,1) for c in(-1,0,1) if (a or c) and (p[0]+a,p[1]+c) in P]
N={p:nb(p) for p in P}
# Diagonal-Dopplungen meiden: Kreuzung = Uebergaenge >=3
def cn(p):
    q=[(p[0]+a,p[1]+c) in P for a,c in((-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1))];return sum((not q[i]) and q[(i+1)%8] for i in range(8))
C={p:cn(p) for p in P};knot={p for p in P if C[p]!=2}
# Knotenpixel gruppieren
km=np.zeros((H,B),np.uint8)
for p in knot:km[p]=1
kn,kl=cv2.connectedComponents(km,connectivity=8);zen={i:np.argwhere(kl==i).mean(0) for i in []}
cnt=np.bincount(kl.ravel());ys,xs=np.nonzero(kl);sy=np.bincount(kl[ys,xs],ys,minlength=kn);sx=np.bincount(kl[ys,xs],xs,minlength=kn);zen=np.stack([sy/np.maximum(1,cnt),sx/np.maximum(1,cnt)],1)
E=[];besucht=set()
for p in knot:
    for q in N[p]:
        if q in knot or (p,q) in besucht: continue
        L=[p,q];besucht.add((p,q));prev,cur=p,q
        while cur not in knot:
            c=[t for t in N[cur] if t!=prev and t not in L[-3:]]
            if not c: break
            kk=[t for t in c if t in knot];t=kk[0] if kk else min(c,key=lambda t:abs(t[0]-cur[0])+abs(t[1]-cur[1]))
            L.append(t);prev,cur=cur,t
            if len(L)>6000: break
        if cur in knot: besucht.add((cur,L[-2]));E.append([kl[p],kl[cur],L])
        else: E.append([kl[p],-1-len(E),L])
print('kanten',len(E),'knoten',kn)
deg={}
def grade():
    deg.clear()
    for a,c,_ in E: deg[a]=deg.get(a,0)+1;deg[c]=deg.get(c,0)+1
for _ in range(4):
    grade();E=[e for e in E if not ((deg[e[0]]==1 or deg[e[1]]==1) and len(e[2])<max(11,1.8*dt[e[2][0]]+1.8*dt[e[2][-1]]))and not(e[0]==e[1] and len(e[2])<14)]
grade()
# Klasse und Breite
fl=dict(w=w,g=ge,o=o);K=[]
for a,c,L in E:
    A=np.array(L);y,x=A[:,0],A[:,1];g_=ge[y,x].mean();o_=o[y,x].mean();k=2 if o_>.35 else 1 if g_>.4 else 0
    br=np.median(dt[y,x])*2;K.append([a,c,L,k,br])
# Grad-2-Knoten zusammenlegen
def merge():
    ad={}
    for i,e in enumerate(K):
        if e is None: continue
        ad.setdefault(e[0],[]).append(i);ad.setdefault(e[1],[]).append(i)
    ch=False
    for v,L in ad.items():
        if len(L)!=2 or L[0]==L[1]: continue
        i,j=L;e,f=K[i],K[j]
        if e is None or f is None or e[3]!=f[3] or abs(e[4]-f[4])>1.6: continue
        a=e[2] if e[1]==v else e[2][::-1];ea=e[0] if e[1]==v else e[1]
        c=f[2] if f[0]==v else f[2][::-1];fb=f[1] if f[0]==v else f[0]
        la,lc=len(a),len(c);K[i]=[ea,fb,a+c,e[3],(e[4]*la+f[4]*lc)/(la+lc)];K[j]=None;ch=True;ad={}
        return True
    return ch
while merge(): pass
K=[e for e in K if e]
print('nach merge',len(K))
def rdp(P,eps):
    if len(P)<3:return P
    a,b_=P[0],P[-1];d=b_-a;l=np.hypot(*d);q=np.abs(d[0]*(P-a)[:,1]-d[1]*(P-a)[:,0])/l if l>1e-6 else np.hypot(*(P-a).T);i=int(q.argmax())
    if q[i]<eps:return np.array([a,b_])
    return np.vstack([rdp(P[:i+1],eps)[:-1],rdp(P[i:],eps)])
S=[]
for a,c,L,k,br in K:
    A=np.array(L,float);n_=len(A)
    if n_>6:
        ker=5;pad=np.vstack([np.repeat(A[:1],ker//2,0),A,np.repeat(A[-1:],ker//2,0)]);A2=np.stack([np.convolve(pad[:,i],np.ones(ker)/ker,'valid') for i in (0,1)],1);A2[0],A2[-1]=A[0],A[-1];A=A2
    if a>0:A[0]=zen[a]
    if c>0:A[-1]=zen[c]
    A=rdp(A,1.0);S.append(dict(a=int(a),b=int(c),k=k,br=float(br*1.485),p=[W(x+.5,y+.5) for y,x in A]))
le=sum(math.dist(s['p'][i],s['p'][i+1]) for s in S for i in range(len(s['p'])-1));print('laenge km',le/1000,'punkte',sum(len(s['p']) for s in S))
print(np.percentile([s['br'] for s in S if s['k']==0],[5,20,50,80,95]),[np.median([s['br'] for s in S if s['k']==k]) for k in(1,2)])
pickle.dump(S,open('s.pkl','wb'))
v=(im*.45+130).clip(0,255).astype(np.uint8)
for s in S:
    q=np.array([((x-ax)/1.4849,(z-az)/1.484) for x,z in s['p']]);cv2.polylines(v,[(q*8).astype(int)],False,[(0,0,220),(0,140,255),(200,0,200)][s['k']],2 if s['br']>8 else 1,cv2.LINE_AA,3)
cv2.imwrite('e.png',v[2050:3050,1000:2100]);cv2.imwrite('e2.png',v[500:1500,2400:3500])
