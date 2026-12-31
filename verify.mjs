import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
 const p=await browser.newPage()
 p.setDefaultTimeout(8500)
 p.on('pageerror',e=>console.error(e.message))
 await p.goto(process.argv[2]||'http://localhost:5194/sunken-voyage/',{waitUntil:'domcontentloaded'})
 for(const width of [1280,375]){
  await p.setViewportSize({width,height:810})
  if(width===375)await p.click('#lang')
  await p.click('#studio')
  for(let i=0;i<14;i++){
   await p.selectOption('#shot',String(i))
   await p.locator('#still').evaluate(img=>img.decode())
  }
  console.log(width,await p.innerText('#repo'),await p.innerText('#download'),await p.evaluate(()=>document.documentElement.scrollWidth))
  if(width===1280){
   const d=p.waitForEvent('download');await p.click('#download')
   if(!readFileSync(await (await d).path()).equals(readFileSync('blender/Voyage.blend'))) throw Error('File differs')
  }
  await p.keyboard.press('Escape')
 }
}finally{await browser.close()}
