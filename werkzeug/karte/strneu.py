import cv2,numpy as np,math,pickle
from skimage.morphology import skeletonize
im=cv2.imread('strneu.png');H,B=im.shape[:2];q=im.astype(int)
MX,MZ=1.4849,1.4840
# Lage: Mitte der ersten Aufnahme
cx,cy=975.5,521.5+240;X0=1051+(6.7277-6.748)*69200;Z0=28.6-(51.5862-51.561)*111250
dun=255-q.min(2);m=(dun>105).astype(np.uint8)
# Feinabgleich gegen die alte Strassenmaske
alt=cv2.imread('strmaske.png',0);ax,az=map(float,open('ursprung.txt').read().split())
def alt_bild(dx,dz):
    A=np.float32([[1,0,(X0+dx-cx*MX-ax)/MX],[0,1,(Z0+dz-cy*MZ-az)/MZ]]);return cv2.warpAffine(alt,A,(B,H),flags=cv2.WARP_INVERSE_MAP|cv2.INTER_LINEAR)
mitte=cv2.distanceTransform((alt>0).astype(np.uint8),cv2.DIST_L2,5);best=None
for dx in np.arange(-6,6.1,1.5):
    for dz in np.arange(-6,6.1,1.5):
        A=np.float32([[1,0,(X0+dx-cx*MX-ax)/MX],[0,1,(Z0+dz-cy*MZ-az)/MZ]]);d=cv2.warpAffine(mitte,A,(B,H),flags=cv2.WARP_INVERSE_MAP|cv2.INTER_LINEAR);s=np.minimum(d,5)[m>0].mean()
        if best is None or s>best[0]: best=(s,dx,dz)
print('versatz',best);X0+=best[1];Z0+=best[2]
W=lambda x,y:(X0+(x+.0-cx)*MX,Z0+(y-cy)*MZ)
sk=skeletonize(m>0)
P=set(map(tuple,np.argwhere(sk)));nb=lambda p:[(p[0]+a,p[1]+c) for a in(-1,0,1) for c in(-1,0,1) if (a or c) and (p[0]+a,p[1]+c) in P]
N={p:nb(p) for p in P}
def cn(p):
    q=[(p[0]+a,p[1]+c) in P for a,c in((-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1),(-1,-1))];return sum((not q[i]) and q[(i+1)%8] for i in range(8))
knot={p for p in P if cn(p)!=2};km=np.zeros((H,B),np.uint8)
for p in knot:km[p]=1
kn,kl=cv2.connectedComponents(km,connectivity=8);cnt=np.bincount(kl.ravel());ys,xs=np.nonzero(kl);sy=np.bincount(kl[ys,xs],ys,minlength=kn);sx=np.bincount(kl[ys,xs],xs,minlength=kn);zen=np.stack([sy/np.maximum(1,cnt),sx/np.maximum(1,cnt)],1)
E=[];bes=set()
for p in knot:
    for r in N[p]:
        if r in knot or (p,r) in bes: continue
        L=[p,r];bes.add((p,r));prev,cur=p,r;G={p,r}
        while cur not in knot:
            c=[t for t in N[cur] if (t not in G) or (t in knot and t!=p) or (t==p and len(L)>4)]
            if not c: break
            kk=[t for t in c if t in knot];t=kk[0] if kk else min(c,key=lambda t:abs(t[0]-cur[0])+abs(t[1]-cur[1]));L.append(t);G.add(t);prev,cur=cur,t
        if cur in knot: bes.add((cur,L[-2]));E.append([int(kl[p]),int(kl[cur]),L])
        else: E.append([int(kl[p]),-1-len(E),L])
print('kanten',len(E),flush=True)
def grad():
    d={}
    for e in E:
        for v in e[:2]: d[v]=d.get(v,0)+1
    return d
for _ in range(2):
    d=grad();E=[e for e in E if not((d[e[0]]==1 or d[e[1]]==1) and len(e[2])<5) and not(e[0]==e[1] and len(e[2])<6)]
FA=dict(k3=(0,0,0),a=(170,0,170),b2=(255,0,0),g1=(0,170,0),r0=(0,0,255),o4=(0,136,255));NA=list(FA);C=np.array([FA[k] for k in NA])
def klasse(L):
    v=q[[p[0] for p in L],[p[1] for p in L]];i=((v[:,None]-C[None])**2).sum(2).argmin(1);
    if len(i)>8: i=i[2:-2]
    return i
# Kanten an Farbwechseln teilen
K=[];neu=kn+10
for a,b,L in E:
    i=klasse(L) if len(L)<9 else ((q[[p[0] for p in L],[p[1] for p in L]][:,None]-C[None])**2).sum(2).argmin(1)
    if len(L)>=9:
        i[:2]=i[2];i[-2:]=i[-3];w=np.array([np.bincount(i[max(0,j-3):j+4],minlength=6).argmax() for j in range(len(i))])
        s=0;ka=a
        for j in range(1,len(w)+1):
            if j==len(w) or w[j]!=w[s]:
                if j<len(w) and (j-s<5 or len(w)-j<5): w[j]=w[s];continue
                e=b if j==len(w) else neu;K.append([ka,e,L[s:min(j+1,len(L))],int(w[s])]);ka=neu;neu+=1;s=j
    else: K.append([a,b,L,int(np.bincount(i,minlength=6).argmax())])
print('nach teilung',len(K),np.bincount([k[3] for k in K],minlength=6))
def zusammen():
    ad={}
    for i,e in enumerate(K):
        if e: ad.setdefault(e[0],[]).append(i);ad.setdefault(e[1],[]).append(i)
    n=0
    for v,L in ad.items():
        if len(L)!=2 or L[0]==L[1]: continue
        i,j=L;e,f=K[i],K[j]
        if not e or not f or e[3]!=f[3] or v not in e[:2] or v not in f[:2]: continue
        a=e[2] if e[1]==v else e[2][::-1];ea=e[0] if e[1]==v else e[1];c=f[2] if f[0]==v else f[2][::-1];fb=f[1] if f[0]==v else f[0];K[i]=[ea,fb,a+c,e[3]];K[j]=None;n+=1
    return n
for _ in range(60):
    if not zusammen(): break
K=[e for e in K if e]
def rdp(P,eps):
    if len(P)<3:return P
    a,b_=P[0],P[-1];d=b_-a;l=np.hypot(*d);r=np.abs(d[0]*(P-a)[:,1]-d[1]*(P-a)[:,0])/l if l>1e-6 else np.hypot(*(P-a).T);i=int(r.argmax())
    if r[i]<eps:return np.array([a,b_])
    return np.vstack([rdp(P[:i+1],eps)[:-1],rdp(P[i:],eps)])
S=[]
for a,b,L,k in K:
    A=np.array(L,float)
    if len(A)>6:
        pad=np.vstack([np.repeat(A[:1],2,0),A,np.repeat(A[-1:],2,0)]);A2=np.stack([np.convolve(pad[:,i],np.ones(5)/5,'valid') for i in(0,1)],1);A2[0],A2[-1]=A[0],A[-1];A=A2
    if 0<a<kn:A[0]=zen[a]
    if 0<b<kn:A[-1]=zen[b]
    A=rdp(A,.75);S.append(dict(a=a,b=b,k=NA[k],p=[W(x,y) for y,x in A]))
le={}
for s in S: le[s['k']]=le.get(s['k'],0)+sum(math.dist(s['p'][i],s['p'][i+1]) for i in range(len(s['p'])-1))
print(len(S),'punkte',sum(len(s['p']) for s in S),{k:round(v/1000,1) for k,v in le.items()});pickle.dump(S,open('s2.pkl','wb'))
