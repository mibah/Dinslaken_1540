import glob,os,math,numpy as np,cv2
D='/tmp/claude-tool-results/cae007d8-0dcd-577a-acd9-29f4e56dd2a7/'
V={'idrmnq':(51.56306,6.73498),'ymgsma':(51.56306,6.75521),'prsjzq':(51.56306,6.77543),
'vz7bnc':(51.57564,6.73498),'996xzd':(51.57564,6.75521),'w4ie4n':(51.57564,6.77543),
'pang2h':(51.58823,6.73498),'z1qnnb':(51.58823,6.75521),'jxik7l':(51.58823,6.77543),
'i1s9xz':(51.55047,6.73498),'wx0g7j':(51.55047,6.75521),'3f9nrm':(51.55047,6.77543),
'azhyxr':(51.56306,6.71475),'kdsq1b':(51.57564,6.71475),'vsm1om':(51.58823,6.71475),
'i9xyvj':(51.55047,6.71475),'pmqqll':(51.53788,6.73498),'7lcj23':(51.53788,6.75521),'n4ah7e':(51.53788,6.77543)}
import sys
for a in sys.argv[1:]:
    k,la,lo=a.split(',');V[k]=(float(la),float(lo))
W=256*65536
def px(la,lo):
    s=math.sin(math.radians(la));return (lo+180)/360*W,(0.5-math.log((1+s)/(1-s))/(4*math.pi))*W
im={};pos={}
for k,(la,lo) in V.items():
    f=glob.glob(D+f'*{k}-*.jpg')[0];im[k]=cv2.imread(f);x,y=px(la,lo);pos[k]=[x-520,y-496]
x0=min(p[0] for p in pos.values());y0=min(p[1] for p in pos.values())
for p in pos.values():p[0]-=x0;p[1]-=y0
# mask UI
M={}
for k,i in im.items():
    m=np.ones(i.shape[:2],np.uint8)
    m[0:24,90:228]=0;m[8:64,8:38]=0;m[70:212,8:38]=0;m[0:22,832:970]=0;m[8:48,990:1032]=0;m[974:,0:78]=0;m[974:,480:]=0
    # leere kacheln
    g=(np.abs(i.astype(int)-221).max(2)<=1).astype(np.uint8)
    g=cv2.morphologyEx(g,cv2.MORPH_OPEN,np.ones((41,41),np.uint8));m[g>0]=0
    M[k]=m
ks=list(im);fest={ks[0]};pos[ks[0]]=[round(pos[ks[0]][0]),round(pos[ks[0]][1])]
off={ks[0]:(0,0)}
base=np.array(pos[ks[0]])
gray={k:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32) for k,i in im.items()}
while len(fest)<len(ks):
    best=None
    for k in ks:
        if k in fest:continue
        for q in fest:
            dx,dy=pos[k][0]-pos[q][0],pos[k][1]-pos[q][1]
            a=max(0,1040-abs(dx))*max(0,992-abs(dy))
            if best is None or a>best[0]:best=(a,k,q)
    a,k,q=best;dx,dy=round(pos[k][0]-pos[q][0]),round(pos[k][1]-pos[q][1]);bb=None
    for ex in range(-4,5):
        for ey in range(-4,5):
            X,Y=dx+ex,dy+ey
            xa,xb=max(0,X),min(1040,1040+X);ya,yb=max(0,Y),min(992,992+Y)
            A=gray[q][ya:yb,xa:xb];B=gray[k][ya-Y:yb-Y,xa-X:xb-X];m=(M[q][ya:yb,xa:xb]&M[k][ya-Y:yb-Y,xa-X:xb-X])>0
            if m.sum()<2000:continue
            e=np.abs(A-B)[m].mean()
            if bb is None or e<bb[0]:bb=(e,ex,ey)
    print(k,'an',q,'fehler',bb,int(a));pos[k]=[pos[q][0]+dx+bb[1],pos[q][1]+dy+bb[2]];fest.add(k)
mx=min(p[0] for p in pos.values());my=min(p[1] for p in pos.values())
H=int(max(p[1] for p in pos.values())-my+992);B=int(max(p[0] for p in pos.values())-mx+1040)
out=np.zeros((H,B,3),np.uint8);w=np.zeros((H,B),np.float32)
yy,xx=np.mgrid[0:992,0:1040];d=np.minimum(np.minimum(xx,1039-xx),np.minimum(yy,991-yy)).astype(np.float32)+1
for k in ks:
    x,y=int(pos[k][0]-mx),int(pos[k][1]-my);ww=d*M[k];s=w[y:y+992,x:x+1040];t=ww>s
    out[y:y+992,x:x+1040][t]=im[k][t];s[t]=ww[t]
cv2.imwrite('/tmp/karte/karte.png',out)
# welt: X = x0w + px*1.4849
k='idrmnq';la,lo=V[k];xw=1051+(lo-6.748)*69200;zw=28.6-(la-51.561)*111250
print('groesse',B,H,'leer',(w==0).mean());ax=xw-(pos[k][0]-mx+520)*1.4849;az=zw-(pos[k][1]-my+496)*1.4840
print('ursprung',ax,az,'ende',ax+B*1.4849,az+H*1.484)
open('/tmp/karte/ursprung.txt','w').write(f'{ax} {az}')
cv2.imwrite('/tmp/karte/klein.jpg',cv2.resize(out,None,fx=.3,fy=.3,interpolation=cv2.INTER_AREA))
# Luecke aus z15
f=glob.glob(D+'*ncuecy-*.jpg')[0];z=cv2.imread(f)
s=lambda la,lo:tuple(v/2 for v in px(la,lo))
cx,cy=s(51.567,6.722)
big=cv2.resize(z,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
X=int(round((cx-520)*2-x0-mx));Y=int(round((cy-496)*2-y0-my))
bb=None
dX=max(0,-X);big=big[:,dX:];X+=dX;print(X,Y)
ref=out[Y:Y+1984,X:X+big.shape[1]]
w0=w[Y:Y+1984,X:X+big.shape[1]]>0
g1=cv2.cvtColor(ref,cv2.COLOR_BGR2GRAY).astype(np.float32);g2=cv2.cvtColor(big,cv2.COLOR_BGR2GRAY).astype(np.float32)
reg=(slice(500,1100),slice(700-dX,1500))
for ex in range(-6,7):
  for ey in range(-6,7):
    B2=np.roll(np.roll(g2,ex,1),ey,0);m=w0[reg]
    e=np.abs(g1[reg]-B2[reg])[m].mean()
    if bb is None or e<bb[0]:bb=(e,ex,ey)
print('z15',bb,X,Y)
b2=np.roll(np.roll(big,bb[1],1),bb[2],0);t=~w0;t[:40]=0;t[:,:40]=0
ii=np.zeros_like(t);ii[200:1500,600:1500]=1;t&=ii
out[Y:Y+1984,X:X+big.shape[1]][t]=b2[t]
cv2.imwrite('/tmp/karte/karte.png',out)
c=out[1950:2450,560:1060];cv2.imwrite('/tmp/karte/a.png',c)
c=out[2300:2560,1240:1560];cv2.imwrite('/tmp/karte/b.png',cv2.resize(c,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST))
