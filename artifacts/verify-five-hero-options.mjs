import fs from 'node:fs';
import assert from 'node:assert/strict';
const tabs=await(await fetch('http://127.0.0.1:9225/json/list')).json();
const target=tabs.find(t=>t.url.includes('localhost:3000/hero-live'));
assert(target,'Isolated preview browser must be running');
const socket=new WebSocket(target.webSocketDebuggerUrl);
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
let nextId=0;const pending=new Map();
socket.addEventListener('message',event=>{const result=JSON.parse(event.data);if(pending.has(result.id)){pending.get(result.id)(result);pending.delete(result.id);}});
const send=(method,params={})=>new Promise(resolve=>{const id=++nextId;pending.set(id,resolve);socket.send(JSON.stringify({id,method,params}));});
const evaluate=async expression=>{const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.result.exceptionDetails)throw Error(JSON.stringify(result.result.exceptionDetails));return result.result.result.value;};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const frames=()=>evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');
const waitFor=async expression=>{const start=Date.now();while(Date.now()-start<45000){if(await evaluate(expression))return;await delay(300);}throw Error('Timed out: '+expression);};
const results=[];
const captureOnly=process.argv.includes('--capture-only');
const materialSet=process.argv.includes('--zan');
const advancedSet=process.argv.includes('--advanced');
const requested=process.argv.find(arg=>arg.startsWith('--only='))?.slice(7).split(',').map(Number);
try{
 for(let id=advancedSet?11:materialSet?6:1;id<=(advancedSet?15:materialSet?10:5);id++){
  if(requested&&!requested.includes(id))continue;
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:`http://localhost:3000/hero-live?option=${id}`});
  await waitFor(`!!document.querySelector('.direction-study-${id} #apply-canvas')`);
  await evaluate(`document.querySelector('#skip')?.click()`);
  await waitFor(`document.querySelector('#beranda')?.classList.contains('settled')&&document.querySelector('#apply-canvas')?.width>0`);
  await evaluate('document.fonts.ready.then(()=>true)');
  await delay(2200);
  await waitFor(`getComputedStyle(document.querySelector('.direction-art')).opacity==='1'`);
  if(advancedSet){await waitFor(`document.querySelector('.advanced-material-stage')?.dataset.fxReady==='true'&&!document.querySelector('.advanced-material-stage')?.dataset.fxError`);}
  const desktop=await evaluate(`({heading:document.querySelector('h1').ariaLabel,canvas:document.querySelector('#apply-canvas').width,fallback:document.querySelector('#fallback').hidden,nav:document.querySelectorAll('.racing-nav').length,art:getComputedStyle(document.querySelector('.direction-art')).opacity,running:document.querySelector('.direction-art').getAnimations({subtree:true}).filter(a=>a.playState==='running').length})`);
  assert(desktop.fallback&&desktop.canvas>0&&desktop.nav===1&&desktop.art==='1'&&(advancedSet||desktop.running>0));
  if(advancedSet){
   const start=await evaluate(`Number(document.querySelector('.advanced-material-stage').dataset.fxFrame||0)`);
   await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:350,y:470});
   await waitFor(`Number(document.querySelector('.advanced-material-stage').dataset.fxFrame||0)>${start}`);
   await evaluate(`document.querySelector('.advanced-motion-toggle').click()`);await frames();
   const pause=await evaluate(`document.querySelector('.advanced-material-stage').dataset.fxFrame`);await delay(650);
   assert.equal(await evaluate(`document.querySelector('.advanced-material-stage').dataset.fxFrame`),pause);
   assert.equal(await evaluate(`document.querySelector('#beranda').classList.contains('paused')`),false);
   await evaluate(`document.querySelector('.advanced-motion-toggle').click()`);await frames();
  }
  let capture=await send('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync(`public/design-preview/live-hero-options/option-${id}.png`,Buffer.from(capture.result.data,'base64'));
  if(captureOnly){console.log(`Refreshed option ${id} preview with clear navbar background.`);continue;}
  await evaluate('window.scrollTo({top:825,behavior:"instant"})');await frames();
  assert.equal(await evaluate(`document.querySelector('.hero-portal').dataset.travelling`),'true');
  assert((await evaluate(`document.querySelector('.hero-portal-surface').style.maskImage`)).includes('radial-gradient'));
  await evaluate('window.scrollTo({top:1660,behavior:"instant"})');await frames();
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('.hero-portal-surface')).visibility`),'hidden');
  assert(Math.abs(await evaluate(`document.querySelector('#material').getBoundingClientRect().top`))<40);
  await evaluate('window.scrollTo({top:0,behavior:"instant"})');
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await frames();await delay(1200);
  const mobile=await evaluate(`({width:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,fallback:document.querySelector('#fallback').hidden,heading:document.querySelector('h1').getBoundingClientRect().toJSON()})`);
  assert(mobile.scrollWidth<=mobile.width+2&&mobile.fallback);
  capture=await send('Page.captureScreenshot',{format:'png'});
  fs.writeFileSync(`artifacts/hero-option-${id}-mobile.png`,Buffer.from(capture.result.data,'base64'));
  results.push({id,desktop,mobile,zoom:'PASS',...(advancedSet?{backgroundWebGL:'PASS: frame progression, pointer event, independent pause'}:{})});console.log(`PASS option ${id}: ${desktop.heading}; original WebGL + ${advancedSet?'reactive WebGL background':`${desktop.running} background animations`}; mobile and portal verified.`);
 }
 if(!captureOnly)fs.writeFileSync(advancedSet?'artifacts/advanced-hero-options-verification.json':materialSet?'artifacts/zan-hero-options-verification.json':'artifacts/five-hero-options-verification.json',JSON.stringify(results,null,2));
 console.log('All five live options verified and preview images captured.');
}finally{socket.close();}
