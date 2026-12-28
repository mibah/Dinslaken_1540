import cv2,numpy as np,json,math
im=cv2.imread('karte.png');H,B=im.shape[:2];F=3
print(im[2370:2374,1262:1266].tolist())
g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);sat=im.max(2).astype(int)-im.min(2)
u=cv2.resize(g,None,fx=F,fy=F,interpolation=cv2.INTER_CUBIC)
su=cv2.resize(sat.astype(np.uint8),None,fx=F,fy=F,interpolation=cv2.INTER_LINEAR)
hist=np.bincount(g[(g<130)&(sat<12)],minlength=130);print({i:int(hist[i]) for i in range(20,130,4)})
core=((u>63)&(u<108)&(su<26)).astype(np.uint8)
core=cv2.morphologyEx(core,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3)))
n,lab,st,ce=cv2.connectedComponentsWithStats(core,connectivity=4)
dt=cv2.distanceTransform(core,cv2.DIST_L2,3)
mx=np.zeros(n);np.maximum.at(mx,lab.ravel(),dt.ravel())
ax,az=map(float,open('ursprung.txt').read().split())
out=[];k3=np.ones((3,3),np.uint8)
for i in range(1,n):
    x,y,w,h,a=st[i]
    if mx[i]<3.4 or a<60: continue
    s=(lab[max(0,y-4):y+h+4,max(0,x-4):x+w+4]==i).astype(np.uint8)
    s=cv2.dilate(s,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(4,4)));s=cv2.morphologyEx(s,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    cs,hi=cv2.findContours(s,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    if not cs: continue
    j=max(range(len(cs)),key=lambda j:cv2.contourArea(cs[j]) if hi[0][j][3]<0 else 0);c=cs[j]
    A=cv2.contourArea(c);hull=cv2.contourArea(cv2.convexHull(c))
    if A<40: continue
    ox,oy=max(0,x-4),max(0,y-4)
    out.append(dict(c=c[:,0,:]+[ox,oy],A=A*(1.4849/F)**2,sol=A/max(1,hull),holes=[cs[q][:,0,:]+[ox,oy] for q in range(len(cs)) if hi[0][q][3]==j and cv2.contourArea(cs[q])>150],dt=mx[i]/F))
print(len(out));A=np.array([o['A'] for o in out]);print(np.percentile(A,[1,5,20,50,80,95,99,100]))
import pickle;pickle.dump(out,open('h.pkl','wb'))
v=im[2300:2560,1240:1560];v=cv2.resize(v,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC)
for o in out:
    c=((o['c']/F-[1240,2300])*4).astype(int)
    if c[:,0].max()<0 or c[:,0].min()>1280 or c[:,1].max()<0 or c[:,1].min()>1040: continue
    cv2.polylines(v,[c],True,(0,0,255) if o['sol']>.8 else (255,120,0),2)
cv2.imwrite('c.png',v)
