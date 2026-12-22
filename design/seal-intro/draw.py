"""Draws the seal intro artwork into src/assets/images/seal-intro.
Needs Pillow and numpy. Run: python3 design/seal-intro/draw.py"""
import sys, os, math, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFilter
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'../../src/assets/images/seal-intro')
os.makedirs(OUT,exist_ok=True)
SRC=os.path.join(HERE,'seal-original.png')
RED=(224,64,84); PAPER=(255,250,247); INNER=(248,200,211)
S=2; PAD=12
def lown(rng,w,h,cell):
    g=rng.random((h//cell+3,w//cell+3))*255
    return np.asarray(Image.fromarray(g.astype('uint8')).resize((w,h),3)).astype(float)/255
def dens(pts,step=3):
    o=[]
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        n=max(1,int(math.hypot(x1-x0,y1-y0)/step))
        o+=[(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n) for i in range(n)]
    return o+[pts[-1]]
def bez(a,b,c,d,n=30):
    return [tuple((1-t)**3*a[k]+3*(1-t)**2*t*b[k]+3*(1-t)*t*t*c[k]+t**3*d[k] for k in(0,1)) for t in np.linspace(0,1,n)]
def rrect(x,y,w,h,r):
    p=[]
    for cx,cy,a in((x+w-r,y+r,-90),(x+w-r,y+h-r,0),(x+r,y+h-r,90),(x+r,y+r,180)):
        p+=[(cx+r*math.cos(math.radians(a+i*10)),cy+r*math.sin(math.radians(a+i*10))) for i in range(10)]
    return p+[p[0]]
def frame(w,h,strokes,fill,seed):
    """strokes: (points,width); fill: list of (polygon,color)"""
    W,H=(w+2*PAD)*S,(h+2*PAD)*S; rng=np.random.default_rng(seed)
    dx,dy=(lown(rng,W,H,90)-.5)*5,(lown(rng,W,H,90)-.5)*5
    def mv(p):
        x,y=(p[0]+PAD)*S,(p[1]+PAD)*S
        i,j=min(max(int(y),0),H-1),min(max(int(x),0),W-1)
        return x+dx[i,j],y+dy[i,j]
    base=Image.new('RGBA',(W,H),(*PAPER,0))
    for poly,c in fill:
        m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([mv(p) for p in dens(poly+[poly[0]])],fill=255)
        base.paste(Image.new('RGBA',(W,H),(*c,255)),(0,0),m.filter(ImageFilter.GaussianBlur(.8)))
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    for pts,sw in strokes:
        ph=rng.random(3)*6.28
        for i,p in enumerate(dens(pts,1)):
            x,y=mv(p); r=sw*S/2*(1+.10*math.sin(i/23+ph[0])+.08*math.sin(i/9+ph[1]))
            d.ellipse((x-r,y-r,x+r,y+r),fill=255)
    a=np.asarray(m.filter(ImageFilter.GaussianBlur(2.0))).astype(float)/255
    grain=np.asarray(Image.fromarray((rng.random((H,W))*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))).astype(float)/255
    grain=(grain-.5)*2.6
    dry=np.clip((lown(rng,W,H,46)-.77)*3.2,0,.5)
    v=a+grain*.42-dry*.75
    al=np.clip((v-.42)*4,0,1)*(a>.06)
    ink=Image.new('RGBA',(W,H),(*RED,255)); ink.putalpha(Image.fromarray((al*250).astype('uint8')))
    base.alpha_composite(ink); return base
def strip(name,w,h,strokes,fill,seed):
    f=[frame(w,h,strokes,fill,seed+i) for i in range(3)]
    o=Image.new('RGBA',(f[0].width*3,f[0].height),(0,0,0,0))
    for i,x in enumerate(f): o.paste(x,(i*x.width,0))
    if name=='flap-open': o=o.transpose(Image.FLIP_TOP_BOTTOM)  # points up while open
    p=f'{OUT}/{name}.webp'; o.save(p,quality=82,alpha_quality=85,method=4)
    return name,(w+2*PAD,h+2*PAD),os.path.getsize(p)//1024
L=7
def petal(cx,cy,ln,wd,ang):
    A=math.radians(ang); R=lambda x,y:(cx+x*math.cos(A)-y*math.sin(A),cy+x*math.sin(A)+y*math.cos(A))
    o=bez((0,0),(-wd*.9,-ln*.45),(-wd*.7,-ln),(0,-ln))+bez((0,-ln),(wd*.8,-ln*.95),(wd*.8,-ln*.4),(0,0))
    return [R(*p) for p in o],[[R(-wd*.14,-ln*.42),R(-wd*.2,-ln*.72)],[R(wd*.12,-ln*.34),R(wd*.2,-ln*.66)]]
def flower(cx,cy,s,sw):
    o=[]
    for a in(-8,62,134,200,278):
        q,v=petal(cx,cy,s,s*.62,a); o.append((q,sw)); o+=[(x,sw*.6) for x in v]
    return o
jobs=[]
W,H=560,360
body=rrect(0,0,W,H,16)
jobs.append(('back',W,H,[(body,L)],[(body,INNER)],1))
V=bez((4,6),(120,95),(225,178),(262,192),24)+bez((262,192),(272,197),(288,197),(298,192),6)+bez((298,192),(335,178),(440,95),(556,6),24)
low=[p for p in body if p[1]>200]
front=V+[(560,16),(560,344),(556,355),(544,360),(16,360),(4,355),(0,344),(0,16)]
side=[(560,14)]+rrect(0,0,W,H,16)[10:30][0:20]+[(0,14)]
jobs.append(('front',W,H,[(V,L),(side,L),(bez((10,352),(110,268),(190,212),(246,184)),L),(bez((550,352),(450,268),(370,212),(314,184)),L)],[(front,PAPER)],11))
FH=236
flap=bez((4,4),(110,100),(215,205),(256,228),24)+bez((256,228),(270,236),(290,236),(304,228),8)+bez((304,228),(345,205),(450,100),(556,4),24)
jobs.append(('flap',W,FH,[(flap,L),([(4,4),(556,4)],L)],[(flap,PAPER)],21))
jobs.append(('flap-open',W,FH,[(flap,L),([(4,4),(556,4)],L)],[(flap,INNER)],31))
lt=rrect(0,0,470,300,8)
ls=[(lt,L)]+[([(44,y),(x,y+2)],5) for y,x in((48,170),(88,424),(124,408),(160,426),(196,300))]
jobs.append(('letter',470,300,ls,[(lt,PAPER)],41))
# carved stone chop: block with a knob
blk=rrect(0,112,146,220,14)
knob=bez((34,112),(44,84),(18,66),(22,40))+bez((22,40),(28,-10),(118,-10),(124,40))+bez((124,40),(128,66),(102,84),(112,112))
st=[(blk,L),(knob,L),([(8,296),(138,296)],5)]
st+=[([(132,140+i*24),(118,154+i*24)],4) for i in range(6)]+[(bez((44,44),(46,24),(60,16),(74,15)),4),([(40,58),(42,64)],4)]
jobs.append(('stamp',146,332,st,[(blk,PAPER),(knob+[(34,112)],PAPER),(rrect(2,298,142,32,8),RED)],51))
q,v=petal(24,56,52,34,0)
jobs.append(('petal',48,58,[(q,5)]+[(x,3.5) for x in v],[(q,PAPER)],61))
b=[]
for i in range(16):
    a=i/16*6.283+.12; r0=1.0; l=(1.26,1.17)[i%2]
    b.append(([(210+math.cos(a)*130*r0,210+math.sin(a)*160*r0),(210+math.cos(a)*130*l*1.12,210+math.sin(a)*160*l)],6))
jobs.append(('burst',420,420,b,[],71))
def seal(_):
    im=Image.open(SRC).convert('RGBA').crop((101,90,325,452))   # 224x362 of the real art, untouched
    im.save(f'{OUT}/seal.webp',lossless=True); return 'seal',im.size,os.path.getsize(f'{OUT}/seal.webp')//1024
def run(j): return strip(*j)
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        for r in list(ex.map(run,jobs))+[seal(0)]: print(*r,'KB')
