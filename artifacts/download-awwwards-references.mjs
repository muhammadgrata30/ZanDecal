import fs from 'node:fs';
fs.mkdirSync('public/design-preview/awwwards-research',{recursive:true});
const refs=[['reown','https://assets.awwwards.com/awards/submissions/2024/09/66ed673635245654651349.jpg'],['metalab','https://assets.awwwards.com/awards/sites_of_the_day/2024/04/g1-16.jpg'],['fluid-glass','https://assets.awwwards.com/awards/images/2026/05/hero.jpg'],['obys','https://assets.awwwards.com/awards/submissions/2026/04/69dcd7b9f3068233007878.jpg']];
const results=await Promise.allSettled(refs.map(async([name,url])=>{const result=await fetch(url);if(!result.ok)throw Error(`${name}: HTTP ${result.status}`);const data=Buffer.from(await result.arrayBuffer());fs.writeFileSync(`public/design-preview/awwwards-research/${name}.jpg`,data);return{name,bytes:data.length};}));
console.log(results);if(results.some(result=>result.status==='rejected'))process.exitCode=1;
