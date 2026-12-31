// Unwrapped world headings, measured from +Z. The final heading closes the loop.
// Use route position instead of frame history so seeking and replay agree.
const yaw = [80,99,172,270,161,79,81,90,-60,-79,-161,-306,-280]
export const rideSeconds = 210
export function heading(t, times) {
  const i = Math.max(0, times.findLastIndex(v => v <= t))
  const u = Math.min(1, Math.max(0, (t-times[i])/((times[i+1] ?? 1)-times[i])))
  const eased = u*u*u*(10 + u*(6*u-15))
  return (yaw[i] + (yaw[i+1]-yaw[i])*eased)*Math.PI/180
}

// Relative model units only. Smooth joins avoid instant vertical velocity changes.
export const grades = [[0,1.2],[.015,1.2],[.042,0],[.689,0],[.729,3.6],[.731,3.6],[.766,-1.45],[.873,-1.45],[.921,1.2],[1,1.2]]
export function elevation(t){
  const i = Math.max(1,grades.findIndex(([at])=>at>=t))
  const [a,x] = grades[i-1], [b,y] = grades[i]
  const u = Math.min(1,Math.max(0,(t-a)/(b-a)))
  return x+(y-x)*u*u*(3-2*u)
}
