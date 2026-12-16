from lxml import html
import fitz,base64
from fontTools.ttLib import TTFont
from fontTools import subset
import io,re
root=html.parse('summary.html')
url=root.xpath('//link[@rel="canonical"]/@href')[0].rsplit('/',1)[0]+'/'
doc=fitz.open()
ink=(.13,.18,.24);blue=(.16,.33,.52);gray=(.29,.36,.44)
def text(x,y,t,size=10,c=ink,b=False):
 page.insert_text((x,y),t,fontname='tc',fontsize=size,color=c,render_mode=int(b)*2,border_width=.023)
def line(y):
 page.draw_line((40,y),(555,y),color=(.78,.82,.86),width=.5)
def para(x,y,t,w=510,size=10):
 buf=''
 for u in re.findall(r'[A-Za-z0-9.#]+|.',t):
  if font.text_length(buf+u,fontsize=size)>w-8 and u not in '，。；、）':
   text(x,y,buf,size);y+=size*1.52;buf=''
  buf+=u
 if buf:text(x,y,buf,size);y+=size*1.52
 return y
f=TTFont('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',fontNumber=3)
sub=subset.Subsetter();sub.populate(text=root.getroot().text_content()+'互動履歷與作品集薛仲堯個人簡歷專案管理成果工作案例點選標題閱讀完整決策過程設計技術管理學歷與語言工具國立中興大學生學士生命科學·｜0123456789 /ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.:#—–、');sub.subset(f);out=io.BytesIO();f.save(out);data=out.getvalue();font=fitz.Font(fontbuffer=data)
for num in [1,2]:
 page=doc.new_page(width=595,height=842);page.insert_font(fontname='tc',fontbuffer=data)
 text(40,39,'薛仲堯     /     軟體產品與專案管理',10,blue,True);text(515,39,'0'+str(num)+' / 02',10,gray);line(50)
 text(40,88,'薛仲堯' if num==1 else '工作案例',24,ink,True)
 text(170,86,'設計   /   技術   /   管理' if num==1 else '點選標題閱讀完整決策過程',11,blue)
 if num==1:
  y=para(40,115,root.xpath('//main/p')[0].text_content(),514,11)+16
  for a in root.xpath('//article[@class="role"]'):
   line(y-15);text(40,y+3,a.find('time').text,10,blue)
   text(132,y+3,a.xpath('.//h3')[0].text,13,ink,True);text(340,y+3,a.xpath('.//div[@class="company"]')[0].text,10,gray)
   y=para(132,y+22,a.xpath('.//p')[0].text_content(),423)+23
  line(y-15);text(40,y+3,'學歷',11,blue,True);text(132,y+3,'國立中興大學   /   生命科學學士');y+=25
  for a in root.xpath('//div[contains(@class,"tool-groups")]/div'):
   text(40,y,a.find('b').text,10,blue,True);y=para(132,y,a.find('span').text,423)+5
 else:
  y=120
  for n,a in enumerate(root.xpath('//article[@class="brief"]'),1):
   line(y-15);text(40,y+3,str(n).zfill(2),12,blue,True);text(78,y+3,a.find('h3').text_content()[3:],12,blue,True)
   page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(40,y-11,550,y+7),'uri':url+'#case-'+str(n)})
   y=para(78,y+20,a.find('p').text_content(),476,9.7);text(78,y+1,a.find('strong').text,10,ink,True);y+=32
 print(y);assert y<805
 line(797);text(40,817,'互動作品集   /   '+url,9,blue);page.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(40,802,510,823),'uri':url})
doc.set_metadata({'title':'薛仲堯｜簡歷與工作案例','author':'薛仲堯'})
pdf=doc.tobytes(garbage=4,deflate=True);open('resume-pdf.txt','wb').write(base64.b64encode(pdf));print(len(pdf))
