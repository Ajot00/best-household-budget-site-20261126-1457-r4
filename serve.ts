// Local-only static preview for the files in app/; no build step or external services.
// The root directory is pinned to this project’s app folder.
import {createReadStream,statSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname,join,normalize,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('./app',import.meta.url)));
const arg=process.argv.indexOf('--port'),requested=arg<0?8080:Number(process.argv[arg+1]),port=Number.isInteger(requested)&&requested>0&&requested<65536?requested:8080;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
createServer((req,res)=>{let path;try{path=decodeURIComponent(new URL(req.url??'/','http://localhost').pathname)}catch{res.writeHead(400).end('bad request');return}if(path.endsWith('/'))path+='index.html';const file=resolve(join(root,normalize(path)));if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end('forbidden');return}let size;try{const s=statSync(file);if(!s.isFile())throw Error();size=s.size}catch{res.writeHead(404).end('not found');return}res.writeHead(200,{'content-type':mime[extname(file)]??'application/octet-stream','content-length':size,'cache-control':'no-store'});createReadStream(file).pipe(res)}).listen(port,'127.0.0.1',()=>console.log(`Hearth & Ledger preview: http://localhost:${port}`));
