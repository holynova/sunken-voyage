import * as T from 'three'

// Static exhibition pieces. Local +Z faces the passenger.
export function landmarks({mesh,box,cyl,pole,group,V,chest,mark}) {
 const brass=0xe5aa46, ivory=0xffebbf, black=0x211924, wood=0x6c3928, oak=0xaa6437, scarlet=0xb22b29, sea=0x407a73
 const sphere=new T.SphereGeometry(1,18,12)
 function oval(x,y,z,w,h,d,c){const m=mesh(sphere,c,x,y,z);m.scale.set(w,h,d);return m}
 function ring(x,y,z,r,t,c){return mesh(new T.TorusGeometry(r,t,8,32),c,x,y,z)}
 function tube(points,r,c){
   mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),18,r,8,false),c,0,0,0)
 }
 function skull(x,y,z,s){
   group(x,z,0,s,()=>{
     oval(0,0,0,.36,.38,.32,ivory)
     box(0,-.29,.09,.44,.21,.34,ivory)
     for(let k of [-1,1])oval(.145*k,-.02,.282,.098,.119,.046,black)
     oval(0,-.16,.31,.048,.054,.025,black)
     for(let i=-2;i<=2;i++)box(i*.071,-.32,.268,.018,.104,.022,black)
   },y)
 }
 function hat(y,c){
   oval(0,y,0,.69,.17,.52,c)
   oval(0,y+.12,0,.49,.34,.41,c)
   for(let k of [-1,1]){
     oval(k*.36,y+.08,.29,.46,.17,.19,c).rotation.z=k*.42
     pole(V(0,y+.07,.485),V(k*.74,y+.37,.31),.03,brass)
   }
 }
 function coat(c){
   cyl(0,1.32,0,.62,1.43,c,.46)
   oval(0,1.99,0,.76,.27,.42,c)
   cyl(0,1.32,0,.63,.24,black)
   box(0,1.34,.632,.27,.18,.05,brass)
   for(let s of [-1,1]){
     pole(V(.31*s,2.15,.37),V(.14*s,1.53,.54),.072,oak)
     pole(V(.58*s,2,0),V(.79*s,1.45,.24),.174,c)
     pole(V(.79*s,1.45,.24),V(.62*s,1.63,.81),.15,c)
     oval(.62*s,1.63,.84,.145,.16,.18,ivory)
     for(let j=0;j<3;j++)oval(.31*s,1.58+j*.17,.437,.046,.046,.046,brass)
   }
 }
 mark('Landmark 03 | Jail keys')
 group(20.78,.24,0,1,()=>{
   box(0,.27,0,5.8,.48,2.84,wood)
   for(let j=-6;j<=6;j++)box(j*.43,.54,.07,.41,.08,2.72,oak)
   for(let i of [-1.35,.03,1.29]){
     skull(i,2.61,-1.18,1)
     cyl(i,1.61,-1.21,.076,1.47,ivory)
     for(let j=0;j<5;j++)oval(i,2.04-j*.146,-1.18,.44-j*.038,.052,.22,ivory)
     pole(V(i-.24,2.02,-1.1),V(i-.29,1.68,-.16),.067,ivory)
   }
   const fur=0xc9884c
   oval(.67,1.16,.61,.78,.53,.43,fur)
   oval(.07,1.79,.76,.5,.5,.47,fur)
   oval(-.13,1.65,1.09,.37,.235,.29,ivory)
   oval(-.29,1.75,1.31,.15,.109,.109,black)
   for(let k of [-1,1]){
     oval(.07+.44*k,1.76,.73,.176,.48,.19,wood).rotation.z=k*.24
     oval(.02+.17*k,1.98,1.13,.063,.074,.051,black)
     for(let x of [.25,1.12])oval(x,.87,.62+k*.21,.16,.36,.15,fur)
   }
   tube([[1.16,1.2,.6],[1.67,1.43,.57],[1.79,1.87,.53],[1.51,1.91,.54]],.108,fur)
   ring(-.36,1.27,1.36,.255,.043,brass)
   for(let i=-1;i<=1;i++){
     const x=-.36+i*.25
     pole(V(-.36+i*.13,1.08,1.36),V(x,.7,1.36),.042,brass)
     box(x+.058,.74,1.36,.14,.085,.083,brass)
   }
 })
 mark('Landmark 04 | Helm reveal')
 group(4.62,-1,Math.PI/2,1,()=>{
   box(0,.49,0,4.55,.8,2.15,wood)
   for(let k of [-1,1])cyl(1.72*k,1.13,0,.12,1.92,oak)
   skull(-1.57,1.97,.25,.91)
   group(.22,.38,0,1,()=>{
     coat(wood)
     oval(0,2.59,0,.42,.52,.39,0xb8744a)
     for(let k of [-1,1]){
       for(let j=0;j<4;j++){
        const x=k*(.34+j*.063)
        tube([[k*.31,2.94,0],[x,2.61,.14],[x+.05,2.22,.12],[x,1.94+.06*j,.3]],.067,black)
        oval(x,2.1+.05*j,.26,.066,.078,.075,j%2?brass:scarlet)
       }
       oval(.166*k,2.62,.36,.086,.063,.044,black)
       oval(.12*k,2.38,.39,.155,.048,.039,black).rotation.z=-k*.23
       tube([[.06*k,2.29,.3],[.1*k,2.08,.39],[.14*k,1.98,.39]],.049,black)
     }
     cyl(0,2.89,0,.469,.17,scarlet);hat(3.04,0x40241f)
   },.56)
 })
 mark('Landmark 05 | Reef sharks')
 for(let i=0;i<3;i++)group(11+i*2,-21.5-i*.73,.24,.82+i*.12,()=>{
   oval(0,0,0,1.46,.32,.38,0x557c93)
   oval(0,-.135,0,1.23,.22,.34,0xc4dee1)
   oval(.02,.33,0,.22,.46,.05,0x476275).rotation.z=.43
   for(let s of [-1,1])oval(-1.48,s*.2,0,.165,.46,.067,0x476275).rotation.z=s*.61
   oval(1,.04,.259,.061,.06,.055,black)
 },4+i*.76)
 mark('Landmark 07 | Treasury')
 group(.15,-22,-Math.PI/2,1,()=>{
   box(0,2.72,-1.81,8.84,5.61,.24,wood)
   for(let i=-4;i<=4;i++){
     box(i,2.68,-1.62,.93,5.4,.18,0x47232a)
     box(i,4.97,-1.46,.73,.56,.12,brass)
   }
   for(let k of [-1,1]){
     cyl(k*3.67,2.46,.32,.32,5,oak)
     for(let h of [.4,2.66,4.67])cyl(k*3.67,h,.32,.38,.135,brass)
     ring(k*2.77,3.58,-1.34,.49,.096,brass)
     skull(k*2.75,3.61,-1.25,.78)
   }
   box(0,5.37,0,8.48,.34,3.7,wood)
   ring(0,3.68,-1.25,1.06,.14,brass)
   skull(0,3.7,-1.21,1.94)
   for(let i=0;i<180;i++){
     const x=Math.sin(i*32)*2.91,z=1.16+Math.sin(i*3)*.84
     cyl(x,1.11+.62*Math.abs(Math.cos(i*.36)),z,.126,.065,brass)
   }
   group(.15,1.64,0,.88,()=>chest(0,0),1.12)
   for(let i=-1;i<=1;i++)oval(i*.43,2.53,1.74,.15,.18,.14,[0xc10d30,0x29dcbc,0x2777e0][i+1])
   for(let k of [-1,1]){
     const x=k*2.22
     oval(x,1.92,1.91,.34,.21,.22,scarlet)
     for(let s of [-1,1]){
       pole(V(x,1.88,1.92),V(x+.49*s,2.15,1.99),.046,scarlet)
       oval(x+.49*s,2.17,2,.135,.15,.09,scarlet)
       oval(x+.12*s,2.11,2,.044,.064,.036,black)
     }
   }
 })
 // Two prisoners in the stocks and the hammerhead sentry.
 group(-.6,-19.44,-Math.PI/2,.82,()=>{
   box(0,2.45,0,3,.74,.24,wood)
   for(const k of [-1,1]){
     cyl(1.32*k,1.43,0,.13,2.8,oak)
     skull(.6*k,2.53,.26,.84)
     ring(.6*k,2.48,.14,.36,.056,brass)
   }
 })
 group(-1.32,-25.07,-1.13,.74,()=>{
   coat(0x284451)
   oval(0,2.64,0,.5,.59,.46,sea)
   oval(0,2.82,.11,1.09,.27,.32,sea)
   for(const k of [-1,1])oval(.89*k,2.87,.34,.085,.09,.07,black)
   oval(0,2.42,.391,.3,.097,.079,black)
   for(let i=-2;i<=2;i++)cyl(i*.092,2.44,.475,.005,.095,ivory,.045)
   cyl(1,2,.76,.044,4,oak)
   cyl(1,4.2,.76,.17,.56,brass,.01)
 },.88)
 mark('Landmark 08 | Organ console')
 group(2.57,-10,-Math.PI/2,1,()=>{
   box(0,.61,0,4.05,1.18,2.53,wood)
   box(0,1.42,.89,3.34,.53,.56,wood)
   for(let j=0;j<32;j++){
     box(-1.55+j*.1,1.73,.86,.093,.082,.53,ivory)
     if(![2,6].includes(j%7))box(-1.5+j*.1,1.812,.72,.056,.101,.27,black)
   }
   group(0,-.18,0,1,()=>{
     coat(0x264746)
     oval(0,2.66,0,.52,.58,.46,sea)
     for(let k of [-1,1]){
       oval(.21*k,2.72,.426,.083,.062,.046,0xffb135)
       oval(.21*k,2.72,.468,.025,.047,.021,black)
     }
     for(let i=-5;i<=5;i++){
       const x=i*.082
       tube([[x,2.54,.38],[x*1.21,2.31,.56],[x*1.59,1.84+.04*Math.abs(i),.64],[x*1.74+.09,1.66+.08*Math.abs(i),.86],[x*1.76+.14,1.77+.08*Math.abs(i),.89]],.064,i%2?sea:0x679887)
     }
     hat(3.12,0x213638)
   },.34)
 })
 mark('Landmark 12 | Lost plunder')
 group(-4,21,-2,1,()=>{
   for(let j=0;j<6;j++)oval(0,.34+j*.12,0,2.06+j*.09,.16,.67+j*.05,j%2?wood:oak)
   for(let j=-1;j<=1;j++)group(j*1.28,0,0,.54,()=>chest(0,0),.88)
 })
}
