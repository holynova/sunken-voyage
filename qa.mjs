import {chromium} from 'playwright'
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:1320,height:860}})
p.on('pageerror',e=>console.log(e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto('http://127.0.0.1:5196');await p.waitForTimeout(900)
let shot=async n=>{await p.waitForTimeout(300);await p.screenshot({path:'/tmp/voy'+n+'.png'})}
const hits=await p.evaluate(()=>window.inspectRoute())
if(hits.length)throw Error(JSON.stringify(hits))
if(process.argv.includes('--export')){
 const dl=p.waitForEvent('download',{timeout:10000})
 await p.evaluate(()=>window.exportScene())
 await (await dl).saveAs('Sunken-Voyage.glb')
}
await shot(1);await p.click('#top',{timeout:2200});await shot(2);await p.click('#ride');await p.locator('nav button').nth(8).click();await shot(3);await p.click('#all');await p.setViewportSize({width:390,height:844});await shot(4)
await p.click('#grade')
await p.click('#profile svg',{position:{x:245,y:25}})
if(await p.locator('#profile').isHidden() || !await p.locator('#set').evaluate(e=>e.classList.contains('off')))throw Error('Missing grade view')
await p.click('#ride')
if(!await p.locator('#profile').isHidden() || await p.locator('#set').evaluate(e=>e.classList.contains('off')))throw Error('Scenery not restored')
await p.click('#play');await p.waitForTimeout(600);await p.click('#play')
await p.click('#refs');await p.click('#close');await p.click('#home')
for(let i=0;i<12;i++){
 await p.locator('nav button').nth(i).click()
 if(!await p.locator('#detail a').isVisible())throw Error('detail missing')
}
console.log('Passed')
}finally{await b.close()}
