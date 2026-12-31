import bpy as b,sys
s=b.context.scene
for name in sys.argv[sys.argv.index('--')+1:]:
 s.frame_set(next(m.frame for m in s.timeline_markers if m.name==name));s.camera=b.data.objects[name];s.render.filepath='//renders/'+name+'.png'
 overview=name in ['Overview','Plan']
 b.data.collections['00 · 航线标注 | 可隐藏'].hide_render=not overview
 b.data.lights['Moon'].energy=2.05 if overview else .48
 s.render.resolution_x=1680 if overview else 1280;s.render.resolution_y=1120 if overview else 720
 b.ops.render.render(write_still=True)
