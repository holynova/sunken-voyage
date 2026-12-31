import bpy as b,json,os
from mathutils.bvhtree import BVHTree
from mathutils import Vector as V
J=json.load(open(b.path.abspath('//path.json')));P=J['p'];ids=J['ids'];N=len(P)
def smooth(a):a=max(0,min(1,a));return a*a*(3-2*a)
G=b.context.evaluated_depsgraph_get()
for o in b.data.objects:
 if o.type!='MESH' or o.users_collection[0].name.startswith(('00','01C')):continue
 tree=BVHTree.FromObject(o,G);hits=[]
 for i,(x,y) in enumerate(P):
  z=-1.64*smooth((i-ids[10]+10)/21)*(1-smooth((i-ids[11]+35)/42))
  d=(V(P[(i+1)%N])-V(P[i-1])).normalized()
  for w in [-1,0,1]:
   if tree.ray_cast((x-d.y*w,y+d.x*w,z+.32),(0,0,1),2.1)[0]!=None:hits.append(i)
 if hits:print(o.users_collection[0].name,o.name,min(hits),max(hits),len(hits))
print('verified',N,ids)
