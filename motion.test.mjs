import assert from 'node:assert/strict'
import {times,pos} from './track.js'
import {heading,rideSeconds,elevation} from './camera.js'
let max=0, step=0
const count=rideSeconds*60
for(let i=1;i<=count;i++){
 const t=i/count, prev=(i-1)/count
 max=Math.max(max,Math.abs(heading(t,times)-heading(prev,times))*180/Math.PI)
 step=Math.max(step,pos(t).distanceTo(pos(prev)))
}
assert.ok(max<.35 && step<.04)
assert.ok(Math.abs(heading(0,times)-heading(1,times)-2*Math.PI)<1e-6)
assert.ok(pos(0).distanceTo(pos(1))<1e-6)
assert.ok(elevation(.73)>elevation(0)&&elevation(.78)<elevation(.1)&&elevation(.1)<elevation(1))
console.log({maxDegreesPerFrame:max, maxStep:step})
