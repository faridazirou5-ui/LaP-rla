# Trust carousel from the real courier-office photo (sent by the owner 19/12). Labels/slip blurred, blurred person cropped out.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R='/home/claude/lap-rla/'
OUT=R+'posts/2026-12-19-qaila/delivery/'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
GOLD=(212,175,55); W,H=1080,1350
f=lambda s: ImageFont.truetype(BOLD,s)

src=Image.open('/tmp/claude-0/-home-claude-lap-rla/54d9afed-021b-5167-b29d-2c44b7970149/scratchpad/delivery-originals/ecom-office-orders-raw.jpg').convert('RGB')
for box in [(275,325,410,430),(1090,400,1345,460),(1980,400,2080,450)]:   # shipping labels, slip, laptop sticker
    src.paste(src.crop(box).filter(ImageFilter.GaussianBlur(14)),box[:2])
src.save('/tmp/claude-0/-home-claude-lap-rla/54d9afed-021b-5167-b29d-2c44b7970149/scratchpad/delivery-originals/ecom-office-orders-clean.jpg',quality=95)

def logo(im):
    lay=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(lay)
    t='La Pérla Élégance'; tw=d.textlength(t,font=f(40))
    d.text((W/2,70),t,font=f(40),fill=(255,255,255,225),anchor='mm',stroke_width=2,stroke_fill=(0,0,0,140))
    for s in(-1,1): d.text((W/2+s*(tw/2+30),70),'✦',font=f(34),fill=GOLD+(255,),anchor='mm')
    d.text((W/2,H/2),'La Pérla Élégance',font=f(70),fill=(255,255,255,45),anchor='mm')
    d.rectangle((12,12,W-13,H-13),outline=GOLD+(220,),width=5)
    im.paste(lay,(0,0),lay)

def band(im,lines,y):
    lay=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(lay)
    tot=sum(s*1.35 for _,s in lines); bw=min(W-60,max(d.textlength(t,font=f(s)) for t,s in lines)+90)
    d.rounded_rectangle(((W-bw)/2,y-30,(W+bw)/2,y+tot+30),28,fill=(0,0,0,185),outline=GOLD+(255,),width=4)
    cy=y
    for i,(t,s) in enumerate(lines):
        d.text((W/2,cy+s*.675),t,font=f(s),fill=(GOLD if i==0 else (255,255,255))+(255,),anchor='mm',stroke_width=2,stroke_fill=(0,0,0,255)); cy+=s*1.35
    im.paste(lay,(0,0),lay)

def crop45(im,box): return im.crop(box).resize((W,H),Image.LANCZOS)

s1=crop45(src,(300,60,1100,1060))
band(s1,[('هاذو ماشي غير باكيات…',64),('كل وحدة فيهم زبونة',52),('وثقت في La Pérla',52)],960); logo(s1); s1.save(OUT+'1-office.jpg',quality=92)

pk=Image.open(R+'library/jean/packaging-real.png').convert('RGB')
s2=crop45(pk,(0,40,1086,1398))
band(s2,[('وكي توصلك…',64),('مغلّفة بالمحبة',52),('وبطاقة شكر معاها',52)],960); logo(s2); s2.save(OUT+'2-packaging.jpg',quality=92)

s3=crop45(src,(250,40,1250,1290)).filter(ImageFilter.GaussianBlur(3))
s3=Image.blend(s3,Image.new('RGB',(W,H),(0,0,0)),0.35)
band(s3,[('يوصلك لباب الدار',68),('والخلاص كي تستلمي',56),('شكراً على ثقتكم',52)],520); logo(s3); s3.save(OUT+'3-thanks.jpg',quality=92)

# 9:16 still for the story video (cover crop of packages + sign)
st=src.crop((330,40,1030,1284)).resize((1080,1920),Image.LANCZOS); st.save(OUT+'story-base.jpg',quality=95)
