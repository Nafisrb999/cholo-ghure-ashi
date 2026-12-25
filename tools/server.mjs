// Local server for the game. GET serves game/, POST /save/<name> writes a picture into shots/ (localhost only).
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),GAME=path.join(ROOT,'game'),SHOTS=path.join(ROOT,'shots');
const T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json',png:'image/png',jpg:'image/jpeg',webp:'image/webp',css:'text/css'};
http.createServer((q,r)=>{const u=new URL(q.url,'http://localhost');
  if(q.method==='POST'&&/^\/save\/[\w-]+\.(jpg|png|webp|txt)$/.test(u.pathname)){const b=[];q.on('data',d=>b.push(d));q.on('end',()=>{fs.mkdirSync(SHOTS,{recursive:true});fs.writeFileSync(path.join(SHOTS,path.basename(u.pathname)),Buffer.concat(b));r.end('ok')});return}
  const p=path.normalize(path.join(GAME,decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname)));
  if(!p.startsWith(GAME+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end('not found')}
  const big=/\.(png|jpg|webp)$/.test(p);r.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream','cache-control':big?'max-age=600':'no-store'});fs.createReadStream(p).pipe(r)}).listen(5178,'127.0.0.1',()=>console.log('http://localhost:5178'));
