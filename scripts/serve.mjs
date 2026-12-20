import {createServer} from 'node:http'
import {createReadStream,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve,extname,sep} from 'node:path'
const base=fileURLToPath(new URL('../dist/',import.meta.url))
const port=Number(process.env.PORT||4173)
const types={'.webp':'image/webp','.pdf':'application/pdf','.mp4':'video/mp4','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8'}
createServer((req,res)=>{
  try{
    const src=new URL(req.url,'http://127.0.0.1')
    const p=decodeURIComponent(src.pathname)
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return}
    const f=resolve(base,'.'+p+(p.endsWith('/')?'index.html':''))
    if(!f.startsWith(base)){res.writeHead(403).end();return}
    const st=statSync(f)
    if(st.isDirectory()){res.writeHead(302,{Location:encodeURI(p+'/')+src.search}).end();return}
    const hdr={'content-type':types[extname(f)]||'application/octet-stream','cache-control':'no-cache','accept-ranges':'bytes'}
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
    const start=range?Number(range[1]):0,end=range?.[2]?Math.min(st.size-1,Number(range[2])):st.size-1
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+st.size}).end();return}
    if(range)hdr['Content-Range']=`bytes ${start}-${end}/${st.size}`
    res.writeHead(range?206:200,{...hdr,'content-length':end-start+1})
    if(req.method==='HEAD'){res.end();return}
    const stream=createReadStream(f,{start,end})
    stream.once('error',()=>res.destroy());res.once('close',()=>stream.destroy());stream.pipe(res)
  } catch {res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('Serving http://127.0.0.1:'+port+'/'))
