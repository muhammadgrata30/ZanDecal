import fs from 'node:fs';
const dir=new URL('../public/stickers/',import.meta.url);fs.mkdirSync(dir,{recursive:true});
const svg=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">${body}</svg>`;
const text=(value,fill='#fff',size=110,y=235)=>`<text x="400" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-style="italic" font-weight="900" font-size="${size}" fill="${fill}">${value}</text>`;
const assets={
'zan-racing':svg('<path fill="#87d6ef" d="M45 110h90L80 280H5z"/>'+text('ZAN RACING','#fff',94)),
'number-27':svg('<path fill="#f4f3eb" d="M185 35h430l-35 330H150z"/>'+text('27','#151c24',310,310)),
'roundel-67':svg('<circle cx="400" cy="200" r="190" fill="#f4f3eb"/><circle cx="400" cy="200" r="175" fill="none" stroke="#19232c" stroke-width="6"/>'+text('67','#19232c',250,288)),
'motorsport':svg('<path d="M45 115h55L45 280H0zm70 0h55l-55 165H60zm70 0h55l-55 165h-55z" fill="#eb383c"/>'+text('MOTORSPORT','#fff',75,210)+text('DIVISION / 01','#fff',30,267)),
'indonesia':svg('<path fill="#e52d39" d="M90 55h620v145H90z"/><path fill="#fff" d="M90 200h620v145H90z"/>'),
'military-star':svg('<path fill="#f1eedf" d="m400 15 47 132h143l-115 84 44 135-119-82-119 82 44-135-115-84h143z"/>'),
 'tow':svg('<path fill="#f23736" stroke="#fff" stroke-width="12" d="M40 140h460V40l255 160-255 160V260H40z"/>'),
'speed-club':svg(text('SPEED CLUB','#fff',100,225)+'<path d="M110 265h580" stroke="#f2d937" stroke-width="15"/>'+text('BUILT FOR THE CIRCUIT','#fff',29,325)),
};for(const [name,data]of Object.entries(assets))fs.writeFileSync(new URL(name+'.svg',dir),data);
