import assert from 'node:assert/strict'
import {posix as path} from 'node:path'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {scores,validISO,dateAt,weekLabel} from '../web/model.mjs'
import {readRefs} from './widgets.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8')
const get=p=>JSON.parse(read('book/'+p+'.json'))
const pages=get('contents').flatMap(g=>g.pages)
const ids=new Map(),links=[],external=new Set(),citations=new Set(),backlinks=new Set()
const videos=get('videos')
const refs=readRefs(read('book/references.md'))
// The same source must remain navigable in GitHub's Markdown file view.
let rawLinks=0
for(const file of ['book/index.md',...pages.map(p=>'book/'+p.path+'.md')]){
 const source=read(file)
 for(const [,target] of source.matchAll(/\]\(([^)\n]+)\)/g)){
   if(target.startsWith('https://'))continue
   const [raw,anchor]=target.split('#')
   const dest=raw?path.join(path.dirname(file),raw):file
   assert(dest.startsWith('book/')&&fs.existsSync(dest),file+' invalid repository link '+target)
   if(anchor)assert(read(dest).includes('<a name="'+anchor+'"></a>'),file+' missing repository anchor '+target)
   rawLinks++
 }
}
for(const v of videos){
 const page=pages.find(p=>p.number===v.section)
 const s=read('book/'+page.path+'.md')
 assert(s.includes('<!-- video '+v.id+' -->\n[')&&s.includes('](../media/'+v.id+'.mp4)'),v.id+' needs a repository fallback')
}
const lessonCount=pages.filter(p=>p.number).length
const numbers=new Set(pages.map(p=>p.number).filter(Boolean))
assert.equal(lessonCount,numbers.size,'Use unique chapter section numbers')
const files=['index.html',...pages.map(p=>p.path+'/index.html')]
assert.equal(files.length,new Set(files).size)
let examples=0,equations=0
for(const file of files){
 const s=read('dist/'+file)
 assert.equal((s.match(/<h1>/g)||[]).length,1,file)
 assert(!/ZZZBOOK|::: lab|::: video|::: calendar|\*\*|<span class="katex-error"|\]\(\.\.\/|\]\(https:|\\(?:bookfigure|nextleaf|newcommand|phantomsection|resource|Cross)\b/.test(s),'Unrendered markup '+file)
 assert(!/\/Users\/|\/private\/tmp\/|127\.0\.0\.1|localhost:|file:\/\/|\/OneDrive-/.test(s),'Local path '+file)
 const idsOnPage=new Set()
 for(const [,id] of s.matchAll(/\sid="([^"]+)"/g)){
   assert(!idsOnPage.has(id),'Duplicate id '+id+' on '+file)
   idsOnPage.add(id)
   if(id.startsWith('eq-'))equations++
 }
 ids.set(file,idsOnPage)
 for(const [,a] of s.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
   if(a.startsWith('https:')){external.add(new URL(a.replaceAll('&amp;','&')).href);continue}
   assert(!/^[a-z]+:|^(?:\/|\\)/i.test(a),'Unexpected absolute link '+a)
   const [raw,hash]=a.split('#')
   let loc=raw?path.normalize(path.join(path.dirname(file),decodeURIComponent(raw))):file
   if(loc.endsWith('/'))loc+='index.html'
   assert(!loc.startsWith('..')&&fs.existsSync('dist/'+loc),file+' missing '+a+' → '+loc)
   links.push([file,loc,hash])
   if(hash?.startsWith('cite-'))backlinks.add(loc+'#'+hash)
 }
 for(const id of idsOnPage)if(/^cite-\d+$/.test(id))citations.add(file+'#'+id)
 for(const [,n] of s.matchAll(/data-ref="(\d+)"/g))assert(idsOnPage.has('r'+n),'Missing source card '+n+' '+file)
 for(const [,id] of s.matchAll(/class="lab" id="([^"]+)"/g)){
   assert(['softmax','retry','saycan','blend'].includes(id));examples++
 }
}
for(const [file,to,id] of links)if(id)assert(ids.get(to)?.has(id),file+' unresolved '+to+'#'+id)
assert.deepEqual(backlinks,citations,'Every reference needs a working return path')
const schedule=ids.get('guide/schedule/index.html')
for(let i=1;i<=12;i++)assert(schedule.has('week-'+i))
for(const r of refs.values()) {
 const host=new URL(r.url).hostname
 if(r.kind.endsWith('录像')){
   assert(['www.youtube.com','www.bilibili.com','youtu.be'].includes(host),'Check that the resource is a recording, not a lecture PDF')
   assert(!r.url.includes('.pdf'))
 }
 assert(ids.get('references/index.html').has('r'+String(r.n).padStart(2,'0')))
}
for(const f of videos){
 const p=pages.find(p=>p.number===f.section)
 assert(p&&ids.get(p.path+'/index.html').has('video-'+f.id),'Video placement '+f.id)
 const source=fs.readFileSync('dist/media/'+f.id+'.mp4')
 assert.equal(source.toString('ascii',4,8),'ftyp','Invalid MP4: '+f.id)
 const off=source.indexOf('mvhd')
 assert(off>0)
 const delta=source[off+4]?8:0
 const len=Number(delta?source.readBigUInt64BE(off+20+delta):source.readUInt32BE(off+20))/source.readUInt32BE(off+16+delta)
 assert(Number.isFinite(len)&&len>0&&source.indexOf('moov')>0&&source.indexOf('mdat')>0)
 assert(Math.abs(len-f.duration.split(':').reduce((acc,x)=>acc*60+Number(x),0))<.6,'Duration '+f.id)
 assert(f.cues.length>0)
 f.cues.forEach((c,i)=>{
  assert(c.time>=0&&c.time<len&&(!i||c.time>f.cues[i-1].time)&&c.note&&c.label,'Cue outside video '+f.id)
 })
}
const close=(a,b)=>assert(Math.abs(a-b)<1e-7)
close(scores('retry',{p:.8,gamma:.9}).values[1],.8/.838)
close(scores('retry',{p:.7,gamma:0}).values[1],.7)
close(scores('softmax',{cup:2,bottle:1,offset:10}).values[0],.7310585786)
close(scores('saycan',{can:.6}).values[0],.54)
for(const [weight,collision] of [[0,false],[50,true],[100,false],[40,true],[68,true],[75,false]])assert.equal(scores('blend',{weight}).collision,collision)
assert(validISO('2028-02-29'));assert(!validISO('2026-02-29'))
assert(!validISO('2026-13-32'));assert(!validISO(null));assert(!validISO(''))
assert.equal(dateAt('2026-12-20',83),'2027-03-13')
assert.equal(weekLabel('2026-12-20',1),'12 月 20 日 – 12 月 26 日')
assert.equal(weekLabel('2026-12-20',2),'2026 年 12 月 27 日 – 2027 年 1 月 2 日')
assert.equal(dateAt('2028-02-24',6),'2028-03-01')
const jumps=[...refs.values()].flatMap(r=>r.jumps)
const full=read('dist/references/index.html')
for(const jump of jumps)assert(full.includes(jump.href.replaceAll('&','&amp;')),'Missing chapter link '+jump.label)
assert(fs.statSync('dist/embodied-agents-offline.zip').size>0)
console.log(`Verified ${rawLinks} repository links and ${jumps.length} lecture timestamps.`)
console.log(`Checked ${files.length} pages · ${lessonCount} sections · ${equations} equations · ${videos.length} videos · ${examples} interactive examples`)
console.log(`All ${links.length} local links and media paths resolve, including ${citations.size} return anchors for ${refs.size} sources. External URLs checked for syntax.`)
