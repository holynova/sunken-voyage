import bpy as b, math,random,json,os
from math import *
from mathutils import Vector as V
from collections import defaultdict
root=os.path.dirname(os.path.abspath(__file__))
b.ops.wm.read_factory_settings(use_empty=True)
S=b.context.scene;D=b.data;R=random.Random(12);u=R.uniform;pick=R.choice
S.render.engine='CYCLES';S.cycles.samples=10;S.cycles.use_denoising=True;S.cycles.max_bounces=4
S.render.resolution_x=1600;S.render.resolution_y=1000;S.render.resolution_percentage=100
S.world=D.worlds.new('Deep blue');S.world.use_nodes=True;S.world.node_tree.nodes.get('Background').inputs[0].default_value=(.006,.014,.038,1);S.view_settings.look='AgX - Medium High Contrast'
def material(name,h,scale=3,metal=0,glow=0):
 m=D.materials.new(name);m.use_nodes=True;t=m.node_tree;bs=t.nodes.get('Principled BSDF')
 c=tuple((v/255)**2.2 for v in bytes.fromhex(h))+(1,);m.diffuse_color=c;bs.inputs['Base Color'].default_value=c;bs.inputs['Metallic'].default_value=metal;bs.inputs['Roughness'].default_value=.33 if metal else .64
 if glow:bs.inputs['Emission Color'].default_value=c;bs.inputs['Emission Strength'].default_value=glow
 if scale:
  n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=5
  tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],n.inputs['Vector'])
  ramp=t.nodes.new('ShaderNodeValToRGB');a,z=ramp.color_ramp.elements;a.position=.24;z.position=.76;a.color=tuple(v*.28 for v in c[:3])+(1,);z.color=c
  t.links.new(n.outputs[0],ramp.inputs[0]);t.links.new(ramp.outputs[0],bs.inputs['Base Color'])
  bump=t.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.32;bump.inputs['Distance'].default_value=.09 if name!='Lagoon' else .23
  t.links.new(n.outputs[0],bump.inputs['Height']);t.links.new(bump.outputs[0],bs.inputs['Normal'])
 return m
wood=material('Mahogany','884429');oak=material('Teak','c1874b',5);tar=material('Pitch','36252a');brass=material('Brass','f4b452',4,.62);coin=material('Doubloon','ffbf39',8,.79,.16);iron=material('Cast iron','404750',5,.72);rope=material('Hemp','cfaa72',9);canvas=material('Linen','e1c296',2);green=material('Verdigris','387776');rock=material('Basalt','526277');sand=material('Sandstone','d1a475');brick=material('Terracotta','b54a2e');coral=material('Coral','e35440');leaf=material('Palm','308272');light=material('Lantern','ffae46',0,0,6);blue=material('Caustic','42dbe9',0,0,2);water=material('Lagoon','158a9b',1.8,.32,.09);water.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.19
deep=material('Abyss','10335f',.32,0,.42);fire=material('Sunset','b94d27',.23,0,.55);ink=material('Foundation','152237');purple=material('Kraken','963f65');bone=material('Bone','e7d0aa');foam=material('Foam','b9f2ef')
data=defaultdict(lambda:[[],[]]);O=V((0,0,0));A=0
def frame(x=0,y=0,z=0,a=0):
 global O,A
 O=V((x,y,z));A=a
def pt(p):
 x,y,z=p;return (O.x+x*cos(A)-y*sin(A),-O.y-x*sin(A)-y*cos(A),O.z+z)
def flush():
 for (name,m), (vs,fs) in data.items():
  me=D.meshes.new(name);me.from_pydata(vs,[],fs);me.materials.append(m);me.update()
  ob=D.objects.new(name+' • '+m.name,me);col.objects.link(ob)
  if name in ['砌体','木构','船体','炮门','箱匣','甲板']:
   mod=ob.modifiers.new('Chamfer','BEVEL');mod.width=.022;mod.segments=2;mod.limit_method='ANGLE';mod.harden_normals=True
 data.clear()
def section(name):
 global col
 flush();frame();col=D.collections.new(name);S.collection.children.link(col)
def geo(m,vs,fs,key='构件'):
 v,f=data[key,m];n=len(v);v.extend(map(pt,vs));f.extend([tuple(n+i for i in reversed(face)) for face in fs])
def box(m,x,y,z,w,d,h,key='木构'):
 geo(m,[(x+i*w/2,y+j*d/2,z+k*h/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],key)
def rod(m,p,q,r,r2=None,n=10,key='索具'):
 p=V(p);q=V(q);a=(q-p).normalized();e=a.orthogonal().normalized();f=a.cross(e);r2=r if r2==None else r2
 vs=[v+rad*(e*cos(i*tau/n)+f*sin(i*tau/n)) for v,rad in [(p,r),(q,r2)] for i in range(n)]
 geo(m,vs,[list(reversed(range(n))),list(range(n,n*2))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],key)
def post(m,x,y,z,r,h,n=12):rod(m,(x,y,z),(x,y,z+h),r,None,n,'柱')
def grid(m,rows,key):
 n=len(rows[0]);geo(m,sum(rows,[]),[(i,i+1,i+1+n,i+n) for i in range(n*(len(rows)-1)) if i%n<n-1],key)
def ball(m,x,y,z,w,d,h,bump=0,n=12):
 rows=[]
 for j in range(n//2+1):
  a=pi*(j/n*2-.5);row=[]
  for i in range(n):
   k=1+u(-bump,bump);t=tau*i/n;row.append((x+w*cos(t)*cos(a)*k,y+d*sin(t)*cos(a)*k,z+h*sin(a)*k))
  rows.append(row+[row[0]])
 grid(m,rows,'岩体' if bump else '雕饰')
def cable(m,p,q,r=.023,sag=.18):
 a=V(p)
 for i in range(1,9):
  t=i/8;c=V(p).lerp(V(q),t)-V((0,0,sag*sin(pi*t)));rod(m,a,c,r,None,6);a=c
def lamp(x,y,z,color=(1,.38,.09),power=140,size=.55):
 l=D.lights.new('Practical','POINT');l.energy=power;l.color=color;l.shadow_soft_size=size;ob=D.objects.new('灯光',l);ob.location=pt((x,y,z));col.objects.link(ob)
def lantern(x,y,z):
 post(light,x,y,z,.14,.4);post(iron,x,y,z-.05,.19,.06);rod(iron,(x,y,z+.4),(x,y,z+.58),.23,.05)
 for i in range(4):post(iron,x+.13*cos(i*pi/2),y+.13*sin(i*pi/2),z,.018,.41,6)
 lamp(x,y,z+.23,power=65)
def barrel(x,y,z):
 for h,r,s in [(0,.35,.43),(.55,.43,.35)]:rod(wood,(x,y,z+h),(x,y,z+h+.55),r,s,16)
 for h in [.1,.31,.78,.99]:post(iron,x,y,z+h,.38+.115*min(h,1-h),.055,16)
 post(oak,x,y,z+1.1,.32,.02)
def island(x,y,w,d,h):
 ball(rock,x,y,-.55,w,d,h,.13,24)
 for i in range(32):
  a=u(0,tau);r=u(.62,1);s=u(.28,.96);ball(rock,x+cos(a)*w*r,y+sin(a)*d*r,-.2,s,s,h*u(.3,1),.26,8)
def palm(x,y,h):
 rod(wood,(x,y,0),(x+.4,y,h),.24,.115)
 for i in range(15):
  a=i*2.4;k=u(.5,2);rows=[]
  for j in range(14):
   t=j/13;r=2.65*t;w=.39*sin(pi*t)**.6*u(.65,1)
   rows.append([(x+.4+r*cos(a)-s*w*sin(a),y+r*sin(a)+s*w*cos(a),h+sin(t*pi)*.7-t*k*.5-abs(s)*w*.65) for s in [-1,0,1]])
  grid(leaf,rows,'棕榈')
section('00 · 建筑底板')
box(ink,1,-2,-3.14,92,78,1,'砌体')
section('00 · 航道与护岸')
J=json.load(open(root+'/path.json'));P=J['p'];ids=J['ids'];N=len(P)
def smooth(a):a=max(0,min(1,a));return a*a*(3-2*a)
def route(i,w=0):
 i%=N;x,y=P[i];dx,dy=V(P[(i+1)%N])-V(P[i-1]);a=atan2(dy,dx)
 return x-sin(a)*w,-y-cos(a)*w,J['heights'][i]
grid(water,[[route(i,w) for w in [-2.55,2.55]] for i in range(N+1)],'水面')
for s in [-1,1]:
 grid(rock,[[(*route(i,s*2.55)[:2],-2.7),route(i,s*2.55)] for i in range(N+1)],'驳岸')
 for i in range(N):
  p=V(route(i,s*2.56));q=V(route(i+1,s*2.56));rod(green,p,q,.115,None,8,'驳岸')
  if i%7==0:post(wood,*p,.105,.46)
flush();section('00 · 航线标注 | 可隐藏')
for i in range(N):
 p=V(route(i));q=V(route(i+1));p.z+=.09;q.z+=.09
 if i%4!=0:rod(light,p,q,.042,None,6)
 if i%24==0:
  for k in [-1,1]:rod(light,q,V(route(i-1,k*.45))+V((0,0,.09)),.066)
for i,j in enumerate(ids):
 x,y,z=route(j);post(ink,x,y,z+.13,1.04,.1,40);font=D.curves.new('ID','FONT');font.body='%02d'%(i+1);font.align_x='CENTER';font.align_y='CENTER';font.size=1.16;font.materials.append(light);ob=D.objects.new(font.body,font);col.objects.link(ob);ob.location=pt((x,y,z+.25))
def cannon(x,y,z,s):
 box(wood,x,y,z-.23,.59,1.1,.33)
 for j in [-1,1]:
  for k in [-1,1]:rod(iron,(x+.28*k,y+j*.36,z-.36),(x+.4*k,y+j*.36,z-.36),.17)
 rod(iron,(x,y-.65*s,z),(x,y+1.25*s,z+.1),.235,.158,20)
 for t,r in [(-.52,.255),(0,.22),(.98,.187),(1.21,.2)]:rod(brass,(x,y+t*s,z+.05),(x,y+(t+.07)*s,z+.05),r)
 rod(tar,(x,y+1.28*s,z+.1),(x,y+1.3*s,z+.1),.13)
def vessel(x,y,a,cloth,wreck=False):
 frame(x,y,0,a)
 def hull(t,s,h):
  return (t*7.6,s*(.13+2.26*(1-abs(t)**3.2)**.68)*(.68+.32*h),-.66+h*(3.96+1.45*abs(t)**3))
 for s in [-1,1]:
  for j in range(19):
   if wreck and j>9 and j%3:continue
   rows=[]
   for i in range(61):
    t=i/30-1
    rows.append([hull(t,s,(j+k)/19) for k in [0,.98]])
   grid(pick([wood,wood,tar]) if j not in [9,15,18] else brass,rows,'船体')
  for i in range(-13,14):
   t=i/14;p=hull(t,s,.15);q=hull(t,s,1);rod(oak,p,q,.09)
   rod(oak,q,V(q)+V((0,0,.68 if not wreck else u(.3,2))),.063)
   if i<13 and not wreck:rod(brass,V(q)+V((0,0,.68)),V(hull(t+1/14,s,1))+V((0,0,.68)),.065)
  for i in range(-3,4):
   xx,yy,zz=hull(i*.157,s,.71)
   box(tar,xx,yy+s*.04,zz,.86,.18,.79,'炮门');box(oak,xx,yy+s*.29,zz+.47,.94,.74,.09)
   cannon(xx,yy-s*.44,zz,s)
  for j in range(2):
   for i in range(6):
    xx=-5.94+i*.46;yy=s*1.71;zz=3.84+j*.82
    box(wood,xx,yy,zz,.46,.24,.88);box(light,xx,yy+s*.132,zz,.31,.035,.52)
    post(brass,xx,yy+s*.16,zz-.27,.025,.57)
    box(brass,xx,yy+s*.16,zz,.34,.05,.04)
  if not wreck:lantern(-5.85,s*1.76,5.37)
 grid(oak,[[hull(i/32,s,1) for s in [-1,1]] for i in range(-32,33)],'甲板')
 box(wood,-4.75,0,4.08,2.8,3.33,1.86)
 for i in range(17):box(oak,-4.75,-1.78+i*.22,5.05,3.15,.208,.13)
 rod(oak,(5,0,3.2),(10,0,5.7),.19,.095)
 for j in [-1,0,1]:
  xx=j*3.92;h=[15,12.3,11.6][j]
  if wreck:h=u(5.5,9)
  rod(wood,(xx,0,3),(xx,0,h),.226,.076,16)
  for k in range(6):post(brass,xx,0,3.6+.68*k,.216-.008*k,.08)
  for s in [-1,1]:
   for k in range(5):rod(rope,(xx+(k-2)*.45,s*2,3.6),(xx+.05*k,0,h*.8),.021,None,6)
   for k in range(19):
    t=k/20;rod(rope,(xx-.9*(1-t),s*2*(1-t),3.6+(h*.8-3.6)*t),(xx+.9*(1-t)+.2*t,s*2*(1-t),3.6+(h*.8-3.6)*t),.017,None,5)
   cable(rope,(xx,0,h-.12),(s*6.75,0,4.1),.031,.47)
  if wreck:continue
  post(wood,xx,0,h*.79,.62,.28,20)
  for k in range(3):
   top=h-1.05-k*(h-5)/3;w=(1.69+.47*k)*(1 if j==0 else .84);height=(h-5)/3-.12
   rod(oak,(xx-.28*w,-w,top),(xx+.28*w,w,top),.085)
   def sail(t,v):
    y=w*t*(.91+.11*v)
    return xx+.28*y+(.23+.71*sin(pi*v))*(1-.68*t*t)+.034*cos(32*t),y,top-v*height+.39*v*t*t
   grid(cloth,[[sail(i/24,v/18) for i in range(-24,25)] for v in range(19)],'鼓帆')
   for i in range(-6,7):
    for l in range(9):rod(rope,sail(i/6,l/9),sail(i/6,(l+1)/9),.011,None,5)
   for s in [-1,1]:cable(rope,sail(s,1),(xx-1,s*2,3.8),.024)
  grid(brick,[[ (xx-i*.14,.21*sin(i*.7),h-v*.75-.12*sin(i*.45)) for i in range(17)] for v in [0,1]],'旗')
 frame()
def arch(x,y,z,r,m):
 for i in range(17):
  a=i*pi/17;c=a+pi/17-.009
  geo(m,[(x+cos(t)*w,y+d,z+sin(t)*w) for d in [-.42,.42] for t,w in [(a,r),(c,r),(c,r+.43),(a,r+.43)]],[(0,1,2,3),(7,6,5,4)]+[(i,i+4,4+(i+1)%4,(i+1)%4) for i in range(4)],'砌体')
 for k in [-1,1]:
  for j in range(6):box(m,x+k*(r+.215),y,z*(j+.5)/6,.43,.85,z/6-.014,'砌体')
def tower(x,y,h):
 post(sand,x,y,-1,2.16,h+1,40)
 for i in range(12):
  for j in range(26):
   a=(j+.5*(i%2))*tau/26;v=(a+tau/26-.007)
   for r in [2.18]:
    grid(sand if (i+j)%4 else oak,[[(x+r*cos(t),y+r*sin(t),h*(i+k)/12) for t in [a,v]] for k in [0,.965]],'石墙')
 post(oak,x,y,h,2.42,.25,40)
 for i in range(14):
  a=i*tau/14;box(sand,x+2.09*cos(a),y+2.09*sin(a),h+.68,.62,.62,.9,'砌体')
 post(wood,x,y,h,.064,4);grid(brick,[[(x+i*.16,y+.18*sin(i*.5),h+4-j-.12*sin(i*.4)) for i in range(15)] for j in [0,1]],'旗')
section('01 · 堡垒站台')
island(14,25,14,4,1.4)
for i in range(6):
 x=5.5+3.2*i;arch(x,22,2.65,1.36,sand);box(tar,x,23,2,3.2,.21,5)
 for j in range(7):box(oak,x-1.27+j*.42,22.67,1.64,.39,.15,3.25)
 box(sand,x,22,4.87,3.2,1.12,1.14,'砌体');lantern(x,21.35,3.1)
 for j in range(3):box(sand,x+j-1,22,5.83,.59,.91,.84,'砌体')
tower(3,23,6.2);tower(24,24,7.7);palm(29,23,6);palm(-1,23,5)
frame(14,15.35,1.2,.213)
for s in [-1,1]:
 for j in range(96):
  x=-11+j*.229;box(pick([wood,oak]),x,3.05*s,.39,.221,1.59,.21)
  if j%9==0:
   post(wood,x,s*3.64,-1,.14,2.55);post(brass,x,s*3.64,1.5,.17,.09)
   if j<90:cable(rope,(x,s*3.64,1.42),(x+2.061,s*3.64,1.42),.052,.33)
   if j%27==0:lantern(x,s*3.64,1.6)
section('01C · 游船')
frame(14,15.35,1.2,.213)
for s in [-1,1]:
 for j in range(10):box(oak,5,s*1.1,.17+j*.066,4+j*.07,.14,.068)
for j in range(6):box(wood,3+j*.78,0,.65,.35,2.17,.29)
for s in [-1,1]:
 for j in range(9):box(wood,5+s*(2.05+j*.039),0,.17+j*.066,.14,2.24,.071)
box(tar,5,0,.19,4.18,2.18,.17)
section('02 · 餐厅水岸')
island(40,7,3.3,10,1.1);frame(39,7,0,pi/2)
for i in range(5):
 x=i*3.5-7;box(sand,x,-2.8,3,3.52,3.9,6,'砌体');arch(x,0,2.34,1.52,sand)
 for k in [-1,1]:
  box(tar,x+k*.76,-.78,4.92,1.07,.14,1.92);box(light,x+k*.76,-.68,4.92,.84,.11,1.6)
  for j in range(5):box(wood,x+k*.76,-.61,4.26+j*.34,.95,.08,.06)
  post(wood,x+k*.76,-.61,4.1,.041,1.65)
 for j in range(14):rod(brick,(x-1.62+j*.25,.39,6),(x-1.62+j*.25,-2.5,7.54),.145)
 lantern(x,0,2.5);barrel(x,-.22,.25)
frame();palm(39,18,6);palm(38,-4,6)
section('03 · 洞窟与铁笼')
island(24,-5,5.4,3.6,3);island(21,11,5.8,1.8,2.1)
frame(25,2,0,.95)
for i in range(25):
 a=pi*i/24;ball(rock,4.87*cos(a),u(-.3,.3),5.7*sin(a),1.36,2,1.5,.29)
frame();frame(21,-.39)
for i in range(14):post(iron,-2+i*.31,0,0,.058,4.4)
for z in [.2,3.7,4.3]:box(wood,0,0,z,5,.33,.24)
for i in [-1,1]:
 ball(bone,i,-.36,2.6,.34,.32,.41)
 for j in [-1,1]:ball(tar,i+.146*j,-.085,2.66,.109,.07,.118)
 for j in range(6):rod(bone,(i-.36+j*.024,-.35,2-j*.118),(i+.36-j*.024,-.35,2-j*.118),.043)
 post(bone,i,-.38,.68,.07,1.67)
lantern(2.5,.3,2)
section('04 · 幻影船舵')
frame(5.88,-1,-1.26,-pi/2)
for i in range(20):box(wood,-3+i*.32,0,1,.308,3,.22)
for j in [-1,1]:post(wood,0,-.4,1,.28,2.36);lantern(j*2,0,1.2)
for i in range(64):
 a=i*tau/64;c=a+tau/64
 for r in [.69,.82]:rod(oak,(r*cos(a),0,3+r*sin(a)),(r*cos(c),0,3+r*sin(c)),.093)
 if i%8==0:rod(wood,(0,0,3),(1.02*cos(a),0,3+1.02*sin(a)),.087);ball(brass,0.82*cos(a),.08,3+0.82*sin(a),.1,.1,.1)
rod(brass,(0,-.5,3),(0,.34,3),.31)
def screen(m,x,y,r,a,l,h):
 grid(m,[[(x+r*sin(a+l*i/100),y+r*cos(a+l*i/100),z) for i in range(101)] for z in [-1,h]],'弧幕')
section('05 · 深海弧幕')
screen(deep,6,-20,18,.93,2.95,14)
for i in range(170):
 x=u(9,19);y=u(-21,-18);z=u(0,8);r=u(.012,.058);ball(blue,x,y,z,r,r,r,0,6)
for i in range(13):
 x=10+i*.73;h=2+sin(i*.32)*2.4;rod(wood,(x,-19,0),(x+.4,-18,h),.19,.096);rod(wood,(x,-19,0),(x+.3,-20,h),.19,.096)
lamp(13,-17,5,(.04,.55,1),1450,2)
section('06 · 沉船墓场')
vessel(1,-34.8,.08,green,True)
for j in range(6):
 x=17+j*.64;y=-27+j*1.66;h=u(4,9)
 def arm(t):return V((x+1.6*sin(t*tau)-2*t,y+1.1*sin(pi*t),h*sin(t*2.22)))
 for i in range(44):
  t=i/44;p=arm(t);q=arm(t+1/44);r=.84*(1-t)**.8+.033;rod(purple,p,q,r,r-.02,18,'触腕')
  if i%2==0:
   for s in [-1,1]:
    a=p+V((-.81,s*.44,0))*r;rod(coral,a,a+V((-.13,0,0)),r*.27,r*.32);rod(purple,a+V((-.131,0,0)),a+V((-.134,0,0)),r*.17)
lamp(14,-26,5,(.1,.42,1),1600,2)
section('07 · 海底宝藏')
def chest(x,y,z):
 box(wood,x,y,z+.47,1.84,1.05,.94,'箱匣')
 for j in range(7):box(oak,x,y+.49+j*.056,z+.93+j*.118,1.86,.16,.115)
 for i in [-1,1]:
  box(brass,x+i*.68,y,z+.49,.136,1.11,1)
  rod(brass,(x+i*.68,y+.45,z+.95),(x+i*.68,y+.8,z+1.71),.066)
 box(brass,x,y-.54,z+.7,.29,.1,.36)
 for i in range(190):post(coin,x+u(-.83,.83),y+u(-.43,.43),z+u(.95,1.13),.09,.038,10)
island(0,-22,3.2,4,1.3);chest(-1,-22,1);chest(.9,-24,1)
for i in range(1100):
 a=u(0,tau);r=u(.12,1);post(coin,2.76*cos(a)*r,-22+3.5*sin(a)*r,1.35-r*r+u(-.13,.19),u(.06,.14),.04,10)
def branch(p,a,h,n):
 q=p+V((cos(a)*h,sin(a)*h*.43,h*.86));rod(coral,p,q,.032*n,.026*n,7,'珊瑚')
 if n>1:
  for s in [-1,1]:branch(q,a+s*u(.36,.9),h*.68,n-1)
for i in range(28):
 a=i*2.4;branch(V((cos(a)*2.77,-22+3.56*sin(a),.32)),pi/2,u(.34,1),5)
lamp(-2,-22,3,(1,.5,.08),550)
section('08 · 幽灵船管风琴')
island(4,-10,1.65,4,1.2)
for i in range(33):
 y=-13.25+i*.2;h=3.7+abs(i-16)*.24+.34*cos(i*.8)
 post(green,4,y,0,.095,h);post(brass,4,y,h-.17,.113,.16);post(brass,4,y,2.4,.11,.12)
box(wood,3.42,-10,1.41,1,5,1.7)
for i in range(48):box(bone,2.82,-12.35+i*.098,2.17,.48,.087,.05)
for i in range(33):
 if i%7 not in [2,6]:box(tar,2.98,-12.29+i*.098,2.22,.32,.067,.05)
lamp(2,-9,4,(.08,.85,.7),620)
section('09A · 双舰海战 | 西舰')
vessel(-22.6,-11,1.04,canvas)
section('09B · 双舰海战 | 东舰')
vessel(-11.8,-20.5,1.04,green)
section('09C · 海战远景')
screen(fire,-20,-15,16,2.44,1.98,19)
lamp(-19,-13,4,(1,.22,.04),1600,1.6);lamp(-13,-17,6,(.17,.56,1),1250,1.8)
section('10 · 炮舱')
frame(-35,-8,0,-pi/2)
for i in range(38):box(wood,-7+i*.375,0,1.12,.36,4,.24)
for i in range(6):
 x=-6+i*2.34;cannon(x,.31,1.77,1);post(wood,x-1,1.48,1,.19,4.8)
 box(oak,x,1.48,3.89,2.35,.34,1.67);box(wood,x,1.48,1.21,2.35,.34,.41);box(oak,x,0,5.35,.26,4.82,.34)
 lantern(x-1,1.78,3.2);barrel(x-.68,-1.44,1.26)
 for k in range(6):ball(iron,x+.65+.21*(k%2),-.33+k//2*.245,1.36,.12,.12,.12)
section('11 · 倒退坡道')
for i in range(ids[10]-21,ids[10]+24):
 for s in [-1,1]:
  x,y,z=route(i,3.96*s);ball(rock,x,y,z-.39,u(.6,1.04),.85,u(.92,3.7),.22)
for i in range(340):
 x,y,z=route(ids[10]+R.randrange(17,23),u(-2.26,2.26));r=u(.03,.145);ball(foam,x,y,z+u(-.15,.08),r,r*1.6,r,0,6)
lamp(-23,10,2,(.08,.58,1),500)
section('12 · 搁浅海岸')
island(-3,20,2.4,5,1.2);palm(-3,22,6);chest(-4,18,.5)
for i in range(5):barrel(-3+i*.72,16,.06)
frame(-4,24,0,-1)
for i in range(7):
 grid(oak,[[ (3*cos(t*tau/48),(.58+.065*j)*sin(t*tau/48),.13*j+.3*cos(t*tau/48)**4) for t in range(49)] for j in [i,i+.95]],'小艇')
for i in range(-2,3):box(wood,i*.86,0,.83,.32,1.82,.14)
# Additional practical scenery and projected horizon
section('09D · 海战水域与远舰')
def basin(x,y,rx,ry):
 grid(water,[[(x+rx*cos(t*tau/120)*r,y+ry*sin(t*tau/120)*r,-.075) for t in range(121)] for r in [.0001,1]],'水域')
basin(-19,-16,16.8,14.8)
def horizon(m,stops):
 tr=m.node_tree;n=tr.nodes;coord=n.new('ShaderNodeTexCoord');split=n.new('ShaderNodeSeparateXYZ');r=n.new('ShaderNodeValToRGB');tr.links.new(coord.outputs['Generated'],split.inputs[0]);tr.links.new(split.outputs['Z'],r.inputs[0]);e=r.color_ramp.elements
 for j,(f,c) in enumerate(stops):
  el=e[j] if j<2 else e.new(f);el.position=f;el.color=(*c,1)
 bs=n.get('Principled BSDF');tr.links.new(r.outputs[0],bs.inputs['Emission Color']);tr.links.new(r.outputs[0],bs.inputs['Base Color']);bs.inputs['Emission Strength'].default_value=.95
horizon(fire,[(0,(.04,.008,.016)),(.095,(1,.4,.058)),(.19,(.8,.115,.028)),(.42,(.14,.025,.05)),(.78,(.009,.016,.055)),(1,(.001,.004,.02))])
horizon(deep,[(0,(.002,.012,.054)),(.42,(.002,.08,.29)),(.82,(.03,.46,.68)),(1,(.19,.74,.91))])
for xx,yy,size in [(-26,-27,1),(-17,-29,.65),(-22,-29,.49)]:
 frame(xx,yy,0,-.49)
 for j in range(6):box(tar,0,0,j*.12*size,(4+j*.36)*size,.75*size,.16*size)
 for k in [-1,0,1]:
  x=k*1.6*size;h=(5-abs(k)*1.2)*size
  post(tar,x,0,.5*size,.052*size,h)
  for j in range(3):
   z=h-j*(h-.8*size)/3;w=size*(.49+.12*j)
   rod(tar,(x-w,0,z),(x+w,0,z),.042*size)
   grid(tar,[[(x+w*t,.21*sin(pi*v),z-v*(h-.99*size)/3+.15*t*t*size) for t in [-1,-.5,0,.5,1]] for v in [0,.5,1]],'远帆')
  cable(tar,(x,0,h+.45*size),(2.86*size,0,.63*size),.019)
 for i in range(8):post(light,(i-3.5)*.55*size,.39*size,.41*size,.043*size,.081*size)
frame()
for i in range(140):
 x=u(-25,-17);y=u(-24,-19);z=u(.1,4.7);r=u(.008,.036);ball(light,x,y,z,r,r,r*1.7,0,6)
section('06B · 礁床与海底鱼群')
basin(5,-21,17.5,15)
for j in range(6):
 x=17+j*.64;y=-27+j*1.66;ball(rock,x,y,-.45,1.72,1.6,1.12,.26)
for i in range(68):
 x=u(12,19);y=u(-33,-25);z=5.6+sin(x*.67)+u(-1.3,1.3);k=u(.12,.42)
 ball(green,x,y,z,k,.12*k,.36*k,0,8)
 geo(green,[(x-k*.73,y,z),(x-k*1.64,y,z+.42*k),(x-k*1.64,y,z-.42*k)],[(0,1,2)],'鱼尾')
section('03B · 岩洞内壁')
for i in range(107,171,3):
 for s in [-1,1]:
  x,y,z=route(i,s*4.33)
  if 17<x<24 and -1<y<4:y=-2.55
  for j in range(3):ball(rock,x,y,j*1.49,1.41,1.35,1.61,.21)
  if i%2:rod(rock,(x,y,4.2),(x,y,u(5,6)),.62,.02)
section('12B · 岸边植被')
for i in range(9):
 x=-16+i*2.2;y=3.25+.55*cos(i);island(x,y,1.52,1.22,1.45)
 if i%2==0:palm(x,y,u(3.1,5.7))
section('01B · 港口护墙')
for i in range(9):
 x=5+i*2.26;arch(x,26.8,1.48,.91,sand);box(sand,x,26.11,1.7,2.26,1,3.4,'砌体')
 box(brick,x,26.7,3.42,2.26,1.54,.21)
 if i%2:lantern(x,27.48,2.15)

section('04B · 船舵后舱')
frame(2.55,-1.52,0,-1.3)
for i in range(32):
 x=-4.65+.30*i;box(wood,x,0,3.96,.295,.22,8.32)
 if i%5==0:post(oak,x,.18,0,.14,8)
for z in [1.3,5.2,6.6]:box(tar,0,.19,z,9.7,.18,.24)
for j in [-1,1]:
 for i in range(5):cable(rope,(j*4.55,.36,6+i*.37),(0,.38,4.8+i*.4),.042,.84)
lamp(0,3.4,4.4,(1,.48,.19),320)
frame();lamp(21,2.3,2.6,(.34,.6,1),138)
section('08B · 管风琴舱壁')
frame(4.95,-10,0,pi/2)
for i in range(36):
 x=-5.25+.3*i;box(tar,x,0,4.45,.296,.23,9.5)
 if i%5==0:post(green,x,.18,0,.136,9)
for s in [-1,1]:
 box(wood,4.27*s,1.33,3.7,.22,2.65,7.5)
 for j in range(5):post(brass,4.24*s,.55+j*.46,.36,.063,6.42)
 lantern(3.94*s,2.61,3.75)
import gzip
section('场景地标 · Static vignettes')
with gzip.open(root+'/props.json.gz') as stream:
 for name,coords,colors in json.load(stream):
  points=[(x,-z,y) for x,y,z in zip(*[iter(coords)]*3)]
  me=D.meshes.new(name);me.from_pydata(points,[],[(i,i+1,i+2) for i in range(0,len(points),3)])
  attr=me.color_attributes.new(name='Paint',type='FLOAT_COLOR',domain='POINT')
  attr.data.foreach_set('color',[v for rgb in zip(*[iter(colors)]*3) for v in (*rgb,1.)])
  mat=D.materials.new(name);mat.use_nodes=True;tr=mat.node_tree;node=tr.nodes.new('ShaderNodeVertexColor');node.layer_name='Paint'
  tr.links.new(node.outputs[0],tr.nodes.get('Principled BSDF').inputs['Base Color'])
  me.materials.append(mat);ob=D.objects.new(name,me);col.objects.link(ob)
lamp(20.5,2.6,3.7,(1,.68,.36),110)
lamp(6,-1,4.5,(1,.47,.17),120)
lamp(.6,-10,3,(.21,.71,1),120)

section('光照与镜头')
def cam(name,p,q,lens,ortho=False):
 c=D.cameras.new(name);o=D.objects.new(name,c);col.objects.link(o);o.location=pt(p);o.rotation_euler=(V(pt(q))-o.location).to_track_quat('-Z','Y').to_euler();c.clip_end=500
 if ortho:c.type='ORTHO';c.ortho_scale=lens
 else:c.lens=lens
 return o
S.camera=cam('Overview',(17,98,114),(1,-2,1),124,True)
cam('Plan',(1,-2,146),(1,-2,0),130,True)
cam('Battle',(-10,-6,3.4),(-21,-20,5.25),20)
cam('Treasure',(-6.4,-21,3.5),(0,-22,1.46),25)
cam('Harbor',(26,15,3.5),(13,22,3.12),24)
cam('Kraken',(8,-26,2.7),(17,-23,3.47),21)
cam('Dining',(33,10,1.85),(39,5,2.87),22)
cam('Cave',(21,5,1.55),(21,0,2.1),19)
cam('Helm',(9,-1,1.85),(4,-1,2.46),22)
cam('Dive',(11,-14,2.2),(14,-21,3.65),20)
cam('Organ',(-1,-10,2.25),(4,-10,3.4),19)
cam('Cannons',(-30,-9,2.1),(-35,-7,2.85),19)
cam('Drop',(-23,9,4.73),(-29,-7,1.65),21)
cam('Shore',(-10,15,.68),(-3,20,2.22),22)
for i,name in enumerate(['Overview','Plan','Harbor','Dining','Cave','Helm','Dive','Kraken','Treasure','Organ','Battle','Cannons','Drop','Shore']):
 marker=S.timeline_markers.new(name,frame=i*10+1);marker.camera=D.objects[name]
S.frame_end=140
L=D.lights.new('Moon','SUN');L.energy=2.05;L.angle=.21;L.color=(.72,.85,1);o=D.objects.new('Moon',L);col.objects.link(o);o.rotation_euler=(.53,-.42,-.65)
for area in b.context.screen.areas:
 if area.type=='VIEW_3D':
  v=area.spaces.active;v.region_3d.view_perspective='CAMERA';v.overlay.show_overlays=False;v.shading.color_type='MATERIAL';v.shading.show_cavity=True
S.render.image_settings.file_format='PNG';S.render.filepath='//renders/Overview.png';S.render.use_persistent_data=True
print('faces',sum(len(a.polygons) for a in D.meshes))
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=root+'/Voyage.blend',compress=True)
