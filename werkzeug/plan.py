import cv2, numpy as np, glob, json
d=glob.glob('/tmp/claude-tool-results/*/')[0]
f=lambda k:[cv2.imread(x) for x in glob.glob(d+'*') if k in x][0]
A,B,C=f('i8pxe5'),f('n5636b'),f('d68eja')
print(A.shape,B.shape,C.shape)
W=np.full((1480,1940,3),255,np.uint8)   # origin plan px (2640,2104)
def put(im,x,y): 
    h,w=im.shape[:2]; h=min(h,W.shape[0]-y); w=min(w,W.shape[1]-x); W[y:y+h,x:x+w]=im[:h,:w]
put(C,2880-2640,2800-2104); put(A,0,0); put(B,960,0)
cv2.imwrite('/tmp/plan.png',W)
