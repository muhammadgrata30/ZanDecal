const {chromium}=require('./.qa/node_modules/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Users/Grata/AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe'});
 const results=[];
 try{
 for(let i=1;i<=5;i++){
  const page=await browser.newPage({viewport:{width:1440,height:1024}});await page.goto(`http://localhost:4174/edition-ii.html?opsi=${i}`);await page.waitForTimeout(150);
  await page.mouse.move(700,400);await page.mouse.wheel(0,650);await page.waitForTimeout(90);const early=await page.evaluate(()=>scrollY);await page.waitForTimeout(650);const later=await page.evaluate(()=>scrollY);
  assert.ok(early>0&&early<450,`wheel should ease, option ${i}: ${early}`);assert.ok(later>early,`wheel should continue, option ${i}`);
  await page.evaluate(()=>galleryScroll.to(0,{immediate:true}));await page.waitForTimeout(350);
  await page.locator('.slide[data-active=true] .album-link').click();await page.waitForTimeout(100);const before=await page.evaluate(()=>scrollY);await page.mouse.move(30,500);await page.mouse.wheel(0,800);await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>scrollY),before,'modal background must stay still');assert.equal(await page.evaluate(()=>galleryScroll.instance.isStopped),true);
  await page.locator('#close-dialog').click();assert.equal(await page.evaluate(()=>galleryScroll.instance.isStopped),false);
  await page.locator('.project-selector [data-jump="2"]').click();await page.waitForTimeout(2400);assert.equal(await page.locator('.slide[data-active=true] .album-link').getAttribute('data-open'),'2','smooth chapter jump');
  results.push({option:i,early,later,modalLock:true,chapterJump:true});await page.close();
 }
 const page=await browser.newPage({reducedMotion:'reduce'});await page.goto('http://localhost:4174/edition-ii.html?opsi=5');assert.equal(await page.evaluate(()=>galleryScroll.instance),null);assert.equal(await page.locator('.index-reveal[inert]').count(),0);await page.close();
 await fs.writeFile('artifacts/gallery-edition-ii/smooth-report.json',JSON.stringify(results,null,2));console.log(JSON.stringify({passed:5,reducedMotion:true,results}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
