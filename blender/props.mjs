import {sets} from '../model.js'
import {writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const pieces=sets().children.filter(m=>m.name.startsWith('Landmark')).map(m=>{
 const {position,color}=m.geometry.attributes
 return [m.name,Array.from(position.array),Array.from(color.array)]
})
writeFileSync(new URL('props.json.gz',import.meta.url),gzipSync(JSON.stringify(pieces)))
import {path,points,times} from '../track.js'
import {elevation} from '../camera.js'
const length=path.getLengths(points.length*24)
const p=path.getPoints(points.length*24).slice(0,-1).map(v=>[v.x,-v.z])
const ids=times.map(t=>length.reduce((j,x,i)=>Math.abs(x/length.at(-1)-t)<Math.abs(length[j]/length.at(-1)-t)?i:j,0))
const heights=p.map((_,i)=>elevation(length[i]/length.at(-1)))
writeFileSync(new URL('path.json',import.meta.url),JSON.stringify({ids,p,heights}))
