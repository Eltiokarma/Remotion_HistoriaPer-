import sys, os
from PIL import Image, ImageDraw
B=sys.argv[1]; OUT=sys.argv[2]; ids=sys.argv[3].split(',')
S=2; W,H=360*S,202*S
cols=3; rows=(len(ids)+cols-1)//cols
sheet=Image.new('RGB',(cols*(W+10)+10,rows*(H+30)+10),(60,60,60)); d=ImageDraw.Draw(sheet)
for i,f in enumerate(ids):
    p=os.path.join(B,'bocetos',f+'.png')
    if not os.path.exists(p): p=os.path.join(B,'cuadros',f+'.png')
    im=Image.open(p).convert('L').resize((W,H)).convert('RGB'); g=ImageDraw.Draw(im)
    for k in range(1,10):
        x=W*k//10; y=H*k//10
        g.line([(x,0),(x,H)],fill=(0,200,255) if k!=5 else (255,0,255),width=1)
        g.line([(0,y),(W,y)],fill=(0,200,255) if k!=5 else (255,0,255),width=1)
    x0=10+(i%cols)*(W+10); y0=10+(i//cols)*(H+30)
    sheet.paste(im,(x0,y0)); d.text((x0,y0+H+6),f,fill=(255,255,0))
sheet.save(os.path.join(OUT,sys.argv[4]))
