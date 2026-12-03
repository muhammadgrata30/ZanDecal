const {chromium}=require('./.qa/node_modules/playwright');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
(async()=>{
 await fs.mkdir('artifacts/gallery-edition-ii',{recursive:true});
 const browser=await chromium.launch({headless:true,executablePath:'C:/Users/Grata/AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe'});const report=[];
 try{
 for(const mobile of [false,true]){
  const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1024},isMobile:mobile,hasTouch:mobile});
  for(let option=1;option<=5;option++){
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   const response=await page.goto(`http://localhost:4174/edition-ii.html?opsi=${option}`);assert.equal(response.status(),200);
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
   assert.equal(await page.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)),true,'missing image');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'horizontal overflow');
   await page.waitForFunction(()=>gsap.getTweensOf(document.querySelector('.gallery-top h1')).length===0);
   assert.equal(await page.locator('html.lenis').count(),1,'Lenis active');
   await page.screenshot({path:`artifacts/gallery-edition-ii/${option}-${mobile?'mobile':'desktop'}-start.png`});
   await page.evaluate(()=>{const t=ScrollTrigger.getAll().find(x=>x.vars.scrub);galleryScroll.to(t.start+(t.end-t.start)*.57,{immediate:true});});
   await page.waitForTimeout(1100);
   assert.equal(await page.locator('.slide[data-active="true"]').count(),1);
   const selected=await page.locator('.slide[data-active="true"] button[data-open]').first().getAttribute('data-open');assert.equal(selected,'2');
   await page.screenshot({path:`artifacts/gallery-edition-ii/${option}-${mobile?'mobile':'desktop'}-scroll.png`});
   await page.locator('.slide[data-active="true"] .album-link').click();await page.locator('dialog').waitFor({state:'visible'});
   await page.locator('#next-media').click();assert.match(await page.locator('#album-caption').innerText(),/Proses/);
   await page.locator('#next-media').click();assert.equal(await page.locator('.album-view video').count(),1);
   await page.locator('#close-dialog').click();
   await page.locator('[data-archive]').click();await page.locator('.archive-page').waitFor();assert.equal(await page.locator('.archive-projects article').count(),4);
   await page.locator('.archive-return').click();await page.locator('.gallery-scroll').waitFor();await page.waitForTimeout(850);
   assert.equal(await page.locator('.slide[data-active="true"] .album-link').getAttribute('data-open'),'3','return to final gallery chapter');
   const stage=await page.locator('.gallery-stage').boundingBox();assert.ok(stage.y>=47&&stage.y<50,'return to gallery stage');
   await page.evaluate(()=>galleryScroll.to(0,{immediate:true}));await page.waitForTimeout(850);assert.equal(await page.locator('.slide[data-active="true"] .album-link').getAttribute('data-open'),'0','reverse scroll');
   assert.equal(errors.length,0,errors.join('; '));report.push({option,mobile,errors,album:true,archiveReturn:true});await page.close();
  }await context.close();
 }
 const page=await browser.newPage({reducedMotion:'reduce'});await page.goto('http://localhost:4174/edition-ii.html?opsi=4');assert.equal(await page.locator('body.static-view').count(),1);assert.equal(await page.locator('.slide[inert]').count(),0);await page.close();
 await fs.writeFile('artifacts/gallery-edition-ii/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({passed:report.length,reducedMotion:true,report:'artifacts/gallery-edition-ii/report.json'}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
