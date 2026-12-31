import {landmarks} from './landmarks.js'; import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const V=(x,y,z)=>new T.Vector3(x,y,z)
let root,seed=84
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const wood=0x884c32,oak=0xc0854e,dark=0x392633,gold=0xffbd58,stone=0x536374,red=0xac4230
const cube=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1),mats=new Map()
function mesh(g,c,x,y,z){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true,side:T.DoubleSide,emissive:c===gold?0xb65d14:0}))
 let m=new T.Mesh(g,mats.get(c));root.add(m);m.position.set(x,y,z);return m
}
function box(x,y,z,w,h,d,c,a=0){let m=mesh(cube,c,x,y,z);m.scale.set(w,h,d);m.rotation.y=a;return m}
function lump(x,y,z,w,h,d,c){let m=mesh(rock,c,x,y,z);m.scale.set(w,h,d);m.rotation.y=rand()*6;return m}
function cyl(x,y,z,r,h,c,t=r,n=12){return mesh(new T.CylinderGeometry(t,r,h,n),c,x,y,z)}
function pole(a,b,r,c){let d=b.clone().sub(a),m=cyl(...a.clone().lerp(b,.5),r,d.length(),c,r,6);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m}
function group(x,z,a,s,fn,y=0){let p=root;root=new T.Group();p.add(root);root.position.set(x,y,z);root.rotation.y=a;root.scale.setScalar(s);fn();root=p}
function isle(x,z,w,d,h=1){
 lump(x,-.45,z,w,h,d,0x354455).rotation.y=0
 for(let i=0;i<32;i++){let a=i*2.4,r=Math.sqrt(rand()),k=.4+rand();lump(x+w*r*Math.cos(a),-.1,z+d*r*Math.sin(a),k,k*h*(1.4-r*.7),k,[0x485769,0x64717c,0x314259,0x485462][i%4])}
}
function chest(x,z){
 box(x,.8,z,2,1.1,1.3,wood);box(x,1.7,z-.6,2,1,.22,oak).rotation.x=-.35
 for(let j of [-.72,.72])box(x+j,.8,z,.13,1.15,1.36,gold)
 for(let j=0;j<55;j++)cyl(x+rand()*2-1,1.4+rand()*.3,z+rand()-.5,.14,.09,gold)
}
function ship(x,z,a,s,sail,broken=false){
 group(x,z,a,s,()=>{
 for(let i=0;i<6;i++){
 let l=5+i*.32,w=1.32+i*.19
 box(0,.32+i*.45,0,l*1.55,.48,w*2,i===4?oak:wood)
 for(let k of [-1,1])box(k*l*.93,.32+i*.45,0,l*.55,.48,w*1.55,i===4?oak:wood,k*.12)
 }
 for(let k of [-1,1]){
 box(0,2.94,k*2.16,10,.18,.18,oak)
 for(let j=-4;j<=4;j++){box(j,1.78,k*1.94,.58,.55,.32,dark);box(j,2.75,k*2.12,.1,.7,.1,oak)}
 }
 box(-5,3.25,0,3,1.9,3.6,wood);box(-5,4.26,0,3.4,.22,4,oak)
 for(let k of [-1,1])for(let j=0;j<4;j++)box(-6+j*.68,3.5,k*1.82,.42,.69,.08,gold)
 pole(V(5,2,0),V(9,4,0),.14,oak)
 for(let j of [-1,0,1]){
 let x=j*3.9,h=(j===0?13:10)*(broken?.55:1)
 cyl(x,h/2+1,0,.18,h-2,oak,.09)
 for(let k of [-1,1])for(let i=-1;i<=1;i++)pole(V(x+i,2.8,k*1.86),V(x,h*.88,0),.029,0xb39b7a)
 for(let i=0;i<(broken?1:2);i++){
 let y=h-1.1-i*3.5,w=2+i*.7
 pole(V(x-.65,y,-w),V(x+.65,y,w),.1,oak)
 if(!broken){
 let g=new T.PlaneGeometry(w*1.86,2.95,9,7),p=g.attributes.position
 for(let n=0;n<p.count;n++){let u=p.getX(n)/w,v=p.getY(n)/1.48;p.setXYZ(n,.32*u*w+.86*(1-v*v),p.getY(n)+.33*u*u,p.getX(n)*(1-.09*v))}
 mesh(g,sail,x,y-1.68,0)
 }
 }
 if(!broken){box(x-.87,h-.42,0,1.72,.8,.07,red);cyl(x,h,0,.15,.22,gold)}
 }
 if(broken)for(let j=-4;j<=4;j++)pole(V(j,1,-1.8),V(j,3+rand()*2,-2.5),.14,oak)
 })
}
function tower(x,z,h){
 cyl(x,h/2,z,2.22,h,0xc28c5d,2,14);cyl(x,h,z,2.38,.55,0xf2bb78)
 for(let i=0;i<10;i++){let a=i*.628;box(x+2*Math.cos(a),h+.6,z+2*Math.sin(a),.74,.82,.65,0xd7ab77,-a);box(x+2.1*Math.cos(a),h-.95,z+2.1*Math.sin(a),.19,.82,.34,dark,-a)}
 cyl(x,h+1.75,z,.07,3.5,oak);box(x+.84,h+3,z,1.7,.95,.08,red)
}
function palm(x,z,h){
 pole(V(x,0,z),V(x+.6,h,z),.19,oak)
 for(let i=0;i<10;i++){let a=i*2.4;let m=lump(x+.6+1.1*Math.cos(a),h+rand()*.5,z+1.1*Math.sin(a),1.8,.18,.5,i%2?0x349473:0x1d6861);m.rotation.set(0,-a,-.27)}
}
function screen(x,z,r,a,len,h,c){
 let g=new T.CylinderGeometry(r,r,h,46,8,true,a,len),p=g.attributes.position,cols=[]
 for(let i=0;i<p.count;i++){let t=p.getY(i)/h+.5;cols.push(...new T.Color(c).multiplyScalar(.11+.85*Math.sin(t*2.9)**2+rand()*.06).toArray())}
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 let m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.position.set(x,h/2-.35,z);root.add(m)
 for(let i=0;i<46;i++){let at=t=>V(x+r*Math.sin(t),h-.35,z+r*Math.cos(t));pole(at(a+i*len/46),at(a+(i+1)*len/46),.072,0x8abfff)}
}
function arch(x,z,a){
 group(x,z,a,1,()=>{
 for(let i of [-1,1])for(let j=0;j<4;j++)lump(i*4.6,j*1.35,0,1.6,1.6,2,stone)
 for(let j=-3;j<=3;j++)lump(j*1.25,6-j*j*.12,0,1.6,1.15,1.7,0x495369)
 })
}
function batch(g){
 g.updateMatrixWorld();let pieces=new Map(),remove=[]
 g.traverse(m=>{
 if(!m.isMesh||m.material.isMeshBasicMaterial)return
 const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
 geo.applyMatrix4(m.matrixWorld);geo.deleteAttribute('uv')
 let colors=new Float32Array(geo.attributes.position.count*3),c=m.material.color.clone().add(m.material.emissive)
 for(let i=0;i<colors.length;i+=3)c.toArray(colors,i)
 geo.setAttribute('color',new T.BufferAttribute(colors,3));let node=m
 while(node.parent!==g)node=node.parent
 if(!pieces.has(node.name))pieces.set(node.name,[])
 pieces.get(node.name).push(geo);remove.push(m)
 })
 remove.forEach(m=>m.removeFromParent())
 for(let [name,list] of pieces){
 const obj=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({flatShading:true,vertexColors:true,side:T.DoubleSide}));obj.name=name;g.add(obj)
 }
 for(let o of [...g.children])if(!o.isMesh)o.removeFromParent()
}
export function sets(){
 root=new T.Group()
 let current='',start=0
 function mark(next){
 for(let i=start;i<root.children.length;i++)root.children[i].name=current
 current=next;start=root.children.length
 }
 mark('Building')
 // Cutaway show building, with a stepped edge along the waterfront.
 const outline=[[-42,-19],[-34,-32],[-25,-35],[-11,-35],[-11,-38],[17,-38],[24,-30],[24,-13],[30,-13],[30,-8],[42,-8],[45,-4],[45,18],[36,18],[36,29],[0,29],[0,33],[-21,33],[-27,27],[-42,-13]]
 const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)))
 let base=mesh(new T.ExtrudeGeometry(shape,{depth:1.25,bevelThickness:.22,bevelSize:.25,bevelSegments:2}),0x192e40,0,-3.68,0);base.rotation.x=-Math.PI/2
 for(let i=0;i<outline.length;i++){
 const [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length],a=-Math.atan2(v-z,u-x),l=Math.hypot(v-z,u-x)
 box((x+u)/2,-1.42,(z+v)/2,l,1.64,.42,0x41546a,a)
 box((x+u)/2,-.55,(z+v)/2,l,.13,.47,0x99754b,a)
 }
 mark('Fort roofs')
 for(let j=0;j<3;j++){
 let x=6+j*6
 box(x,2,26.9,4.8,3.6,1.2,0xba7850)
 for(let k=0;k<3;k++){box(x-1.5+k*1.5,2,27.55,.95,1.5,.16,dark);box(x-1.5+k*1.5,2,27.66,.55,1.1,.09,gold)}
 for(let k of [-1,1])box(x,4.5,26.7+k*.94,5.8,.26,2.26,red).rotation.x=k*.52
 }
 mark('Scenery')
 for(let i=0;i<10;i++){let x=-16+i*2.05,z=3.9+Math.sin(i*.7);lump(x,-.44,z,1.72,1.15+rand(),1.37,0x405365);if(i%3===0)palm(x,z,3+rand()*2)}
 for(let i=0;i<14;i++){
 let x=25+i*.83,z=-7+rand()*2
 lump(x,.12,z,1.5,1+rand()*2,1.55,stone)
 }
 for(let i=0;i<9;i++){let x=-34+i*1.12,z=3+i*2.8;lump(x,-.92,z,2,2,2,stone);if(i%3===0)palm(x,z,3.4)}
 for(let j=0;j<4;j++){
 let x=20+j*1.5,z=10.4
 cyl(x,1.5,z,.62,1.45,wood)
 for(let h of [1,1.9])cyl(x,h,z,.65,.14,dark)
 }
 for(let j=0;j<7;j++){
 let z=-15+j*1.9
 pole(V(-38,0,z),V(-38,5.8,z),.22,oak)
 pole(V(-38,5.8,z),V(-33,5.8,z),.18,oak)
 box(-33.5,4.8,z,.5,.73,.5,gold)
 }
 mark('Screens')
 screen(-20,-15,15,2.66,1.45,11,0xe17746)
 screen(6,-20,15,1.19,2.53,10,0x166fc0)

 mark('01 Fortress')
 isle(14,24,12,4);box(13,1.94,24,19,4,5,0xbb825a)
 for(let j=0;j<9;j++){box(5+j*2,2,21.45,1.3,2.6,.2,dark);box(5+j*2,2.4,21.27,.72,1.35,.1,gold);box(5+j*2,4.38,21.75,1,.85,1,0xe5b278)}
 tower(3,23,5);tower(24,24,6.5);palm(29,22,5);palm(0,22,4)
 for(let j=-1;j<=1;j+=2)for(let i=0;i<39;i++){let x=3+i*.62,z=13+(x-3)*.217+j*2.43;box(x,1.52,z,.6,.36,1.24,i%3?oak:wood,-.2);if(i%5===0){cyl(x,1.94,z,.16,1.6,wood);cyl(x,2.85,z,.17,.35,gold)}}
 mark('02 Restaurant')
 isle(40,7,3,9)
 for(let i=0;i<4;i++){let z=1+i*4;box(40,2,z,4,4,3.9,0xda945d);cyl(40,5,z,3.35,2,red,.1,4).rotation.y=.785;for(let k of [-1,1])box(37.92,2,z+k,.14,1.8,1.16,gold)}
 palm(38,15,6);palm(38,-2,5)
 mark('03 Cave')
 isle(24,-5,5,4,2.5);isle(21,11,6,1.9,1.9);arch(25,2,-.95)
 for(let i=0;i<9;i++)cyl(20+i*.48,2,-.4,.09,4,dark)
 box(22,4,-.4,4.4,.3,.5,wood)
 mark('04 Helm')
 isle(5,2,2,3);ship(3,-2,1,.62,oak,true)
 let wheel=mesh(new T.TorusGeometry(.78,.084,8,24),gold,5.86,1.46,-1);wheel.rotation.y=Math.PI/2
 for(let i=0;i<8;i++){let a=i*.785;pole(V(5.86,1.46,-1),V(5.86,1.46+0.93*Math.sin(a),-1-0.93*Math.cos(a)),.088,oak)}
 mark('05 Dive')
 isle(13,-19,3,1.7);ship(14,-19,.15,.52,oak,true)
 mark('06 Wrecks')
 isle(1,-33,6,1.6);ship(1,-33,-.08,.76,oak,true)
 for(let j=0;j<6;j++){
 let x=16+j*.62,z=-27+j*1.45,h=4+rand()*5
 let curve=new T.CatmullRomCurve3([V(x,0,z),V(x+1,3,z+1),V(x-1,h,z),V(x-3,h-.4,z-1),V(x-3.2,h-1.6,z)])
 for(let i=0;i<32;i++){let p=curve.getPoint(i/32),r=.88-i*.024;pole(p,curve.getPoint((i+1)/32),r,0xaa5872);if(i%2===0)lump(p.x-r*.77,p.y,p.z+r*.48,r*.36,r*.36,r*.36,0xffac84)}
 }
 mark('07 Gold')
 isle(0,-22,2.8,4)
 for(let i=0;i<140;i++)lump(rand()*4-3,.6+rand()*.9,-24+rand()*5,.32,.22,.31,i%4?gold:0xd88627)
 chest(-1,-22);chest(1,-24)
 for(let i=0;i<33;i++){let x=rand()*6-3,z=-27+rand()*7,h=rand()*2+.4;pole(V(x,.5,z),V(x+.4,h,z),.09,i%2?0xf66f53:0x41cbae)}
 mark('08 Organ')
 isle(4,-10,2,4)
 for(let i=0;i<15;i++){let h=3+Math.abs(i-7)*.56;cyl(4,h/2,-13+i*.4,.18,h,0x68a79a);cyl(4,h,-13+i*.4,.21,.15,gold)}
 mark('09 Battle')
 ship(-22.6,-11,-1.04,.92,0xead5ac);ship(-11.8,-20.5,-1.04,.74,0x375564)
 for(let i=0;i<24;i++){let x=-19+rand()*7;lump(x,rand()*2,-27+rand()*2,.75,rand()*2,.75,i%3?0xf35d28:gold)}
 mark('10 Cannons')
 isle(-36,-8,2.6,8,1.4)
 for(let i=0;i<6;i++){let z=-14+i*2.3;box(-35,2.5,z,1,5,2.25,wood);box(-34.4,3,z,.35,1.6,1.5,dark);pole(V(-35,2.6,z),V(-32.7,2.8,z),.36,stone);box(-34.3,5,z,.6,.5,2.3,oak)}
 for(let k of [-1,1]){let m=box(-34,5,-8,.26,6,.32,0xffe3ab);m.rotation.x=k*.77}
 mark('11 Drop')
 for(let j=0;j<17;j++)for(let k of [-1,1]){let x=-27+j*.42+k*2.88,z=-1+j*1.19-k; lump(x,-.5,z,1.22,rand()*2+1,1.22,stone)}
 mark('12 Finale')
 isle(-3,20,2,5);palm(-3,21,5);chest(-4,18);ship(-3,23,-1,.28,oak,true)
 mark('Splash')
 for(let i=0;i<65;i++)lump(-22+rand()*4,rand()*.38-1.84,13+rand()*3,.3,.38,.6,0xc7ffff)
 landmarks({mesh,box,cyl,pole,group,V,chest,mark})
 mark(null);batch(root);return root
}
export function boat(){
 root=new T.Group()
 for(let i=0;i<4;i++){box(0,.15+i*.19,0,1.7+i*.16,.21,3.7+i*.16,i===3?gold:wood);box(0,.15+i*.19,2,.95+i*.18,.21,1,oak,.785)}
 for(let i=0;i<5;i++)box(0,.93,-1.7+i*.74,1.94,.33,.22,0x63382b)
 cyl(0,1.1,2,.06,1,oak);box(.32,1.45,2,.64,.38,.08,red);return root
}
