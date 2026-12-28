import cv2,numpy as np,glob,os
F=sorted(glob.glob('/tmp/claude-tool-results/*/*.jpg'));T={int(f.split('blob-')[1].split('-')[0]):f for f in F}
S=[(1798465793082,0,0),(1798465810404,0,-1),(1798465830065,1,-1)]
a=[t for t in sorted(T) if 1798465852000<t<1798465880000];b=[t for t in sorted(T) if 1798465894000<t<1798465905000];c=[t for t in sorted(T) if 1798465906000<t<1798465932000]
for i,t in enumerate(a): S.append((t,1,i))
for i,t in enumerate(b): S.append((t,2+i,13))
for i,t in enumerate(c): S.append((t,8,12-i))
print(len(a),len(b),len(c),S[-1])
x0,y0=0,-240;W=1920+8*240;H=992+14*240
su=np.zeros((H,W,3),np.float32);n=np.zeros((H,W),np.float32)
M=np.ones((992,1920),np.float32);M[:56]=0;M[:,:36]=0;M[:300,:82]=0;M[:104,1450:]=0;M[950:]=0
for t,i,j in S:
    im=cv2.resize(cv2.imread(T[t]),(1920,992),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    y=j*240+240;x=i*240;su[y:y+992,x:x+1920]+=im*M[...,None];n[y:y+992,x:x+1920]+=M
im=(su/np.maximum(n,1)[...,None]);im[n==0]=255;cv2.imwrite('/tmp/karte/strneu.png',im.clip(0,255).astype(np.uint8));print(im.shape,(n==0).mean())
# Schaerfe pruefen: Streuung zwischen Aufnahmen
