import cv2
im=cv2.imread('/tmp/plan.png')
def crop(x0,y0,x1,y1,s,out):
    c=cv2.resize(im[y0:y1,x0:x1],None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    for x in range((x0+49)//50*50,x1,50):
        cv2.line(c,(int((x-x0)*s),0),(int((x-x0)*s),c.shape[0]),(0,0,255) if x%100==0 else (255,160,0),1); cv2.putText(c,str(x),(int((x-x0)*s)+2,10),0,.4,(0,0,255),1)
    for y in range((y0+49)//50*50,y1,50):
        cv2.line(c,(0,int((y-y0)*s)),(c.shape[1],int((y-y0)*s)),(0,0,255) if y%100==0 else (255,160,0),1); cv2.putText(c,str(y),(2,int((y-y0)*s)-2),0,.4,(0,0,255),1)
    cv2.imwrite(out,c)
crop(380,540,1280,1000,2,'/tmp/g1.png'); crop(380,900,1280,1420,2,'/tmp/g2.png'); crop(860,60,1930,740,1.8,'/tmp/g3.png'); crop(40,20,960,900,1.6,'/tmp/g4.png')
