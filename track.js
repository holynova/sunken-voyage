import * as T from 'three'
import {stops} from './route.js'
import {elevation} from './camera.js'
export const points = [], idx = []
for (const [, p, extras] of stops) {
  idx.push(points.length)
  for (const [x, z] of [p, ...extras]) points.push(new T.Vector3(x, 0, z))
}
export const path = new T.CatmullRomCurve3(points, true)
const N = points.length
path.arcLengthDivisions = 3000
const lengths = path.getLengths(N * 100)
export const times = idx.map(i => lengths[i * 100] / lengths.at(-1))


export function pos(t){
 const u = ((t%1)+1)%1
 const p = path.getPointAt(u)
 p.y = elevation(u)
 return p
}
