import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const publicRoot=path.resolve(root,'../../public');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.jpg':'image/jpeg','.mp4':'video/mp4'};
http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const relative=decodeURIComponent(url.pathname);
  const asset=relative.startsWith('/images/')||relative.startsWith('/design-preview/')||relative.startsWith('/videos/');
  const base=asset?publicRoot:root;
  const file=path.resolve(base,'.'+(relative==='/'?'/index.html':relative));
  if(!file.startsWith(base+path.sep)){res.writeHead(403);res.end();return;}
  const stat=fs.statSync(file);if(!stat.isFile())throw Error('not found');
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':stat.size});fs.createReadStream(file).pipe(res);
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(4174,'127.0.0.1',()=>console.log('Character gallery mockup: http://localhost:4174'));
