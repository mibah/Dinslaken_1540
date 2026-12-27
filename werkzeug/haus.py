import cv2, numpy as np, json
im=cv2.imread('/tmp/plan.png'); g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
b=cv2.GaussianBlur(g,(5,5),0)
# lokaler Untergrund
bg=cv2.dilate(cv2.medianBlur(g,31),np.ones((61,61)))
bg=cv2.GaussianBlur(bg,(0,0),25)
r=b.astype(float)/bg
core=((r>.50)&(r<.80)).astype(np.uint8)
core=cv2.morphologyEx(core,cv2.MORPH_OPEN,np.ones((9,9)))
n,l,s,c=cv2.connectedComponentsWithStats(core,connectivity=4)
out=im.copy(); H=[]
for i in range(1,n):
    a=s[i,4]
    if a<110: continue
    m=(l==i).astype(np.uint8)
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    rc=cv2.minAreaRect(max(cs,key=cv2.contourArea)); (cx,cy),(w,h),an=rc
    fill=a/max(1,w*h)
    if fill<.5 or min(w,h)<9: continue
    H.append([round(cx,1),round(cy,1),round(w+4,1),round(h+4,1),round(an,1),round(fill,2)])
    cv2.polylines(out,[np.int32(cv2.boxPoints(((cx,cy),(w+4,h+4),an)))],True,(0,0,255),2)
    cv2.putText(out,str(len(H)-1),(int(cx)-8,int(cy)+4),0,.35,(255,0,0),1)
print(len(H)); json.dump(H,open('/tmp/haus.json','w'))
cv2.imwrite('/tmp/h1.png',out[560:1460,240:1290]); cv2.imwrite('/tmp/h2.png',out[60:740,860:1935])
