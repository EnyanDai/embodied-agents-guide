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
 assert(!/ZZZBOOK|::: lab|::: video|::: calendar|::: comparison|::: conceptlist|::: slides|\*\*|<span class="katex-error"|\]\(\.\.\/|\]\(https:|\\(?:bookfigure|nextleaf|newcommand|phantomsection|resource|Cross)\b/.test(s),'Unrendered markup '+file)
 assert(!/\/Users\/|\/private\/tmp\/|127\.0\.0\.1|localhost:|file:\/\/|\/OneDrive-/.test(s),'Local path '+file)
 equations+=(s.match(/class="katex"/g)||[]).length
 if(s.includes('class="tool-demo"'))examples++
 const idsOnPage=new Set()
 for(const [,id] of s.matchAll(/\sid="([^"]+)"/g)){
   assert(!idsOnPage.has(id),'Duplicate id '+id+' on '+file)
   idsOnPage.add(id)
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
   assert(['softmax','retry','saycan','blend','clip','entropy','group'].includes(id));examples++
 }
}
for(const [file,to,id] of links)if(id)assert(ids.get(to)?.has(id),file+' unresolved '+to+'#'+id)
assert.deepEqual(backlinks,citations,'Every reference needs a working return path')
// Keep numbered concepts addressable from the lesson, checklist and glossary.
// Reject stale jump indices, unlisted slides and duplicate term identifiers.
const terms=get('concepts'),decks=get('slides'),numbersSeen=new Set(),media=new Set()
const map=read('dist/guide/concepts/index.html'),glossary=read('dist/appendix/glossary/index.html')
const index=read('dist/appendix/slides/index.html')
let required=0,mapped=0
assert.deepEqual(Object.keys(terms).sort(),Object.keys(decks).sort())
for(const [location,items] of Object.entries(terms)){
 const page=pages.find(p=>p.path===location)
 assert(page?.question&&items.length&&decks[location].length,location)
 const local=ids.get(location+'/index.html')
 const html=read('dist/'+location+'/index.html')
 assert(local.has('concepts')&&local.has('slides')&&html.includes('class="self-check"'))
 assert(ids.get('guide/concepts/index.html').has('unit-'+page.number.replace('.','-')))
 for(const slide of decks[location]){
  assert(slide.name&&slide.week>0&&slide.page>0)
  assert.equal(slide.file,`w${String(slide.week).padStart(2,'0')}-${String(slide.page).padStart(3,'0')}.jpg`)
  assert(index.includes('/'+slide.file)&&html.includes('&quot;file&quot;:&quot;'+slide.file+'&quot;'),slide.file)
  if(!media.has(slide.file))assert.equal(fs.readFileSync('dist/media/aiaa5032/'+slide.file).readUInt16BE(0),0xffd8)
  media.add(slide.file)
 }
 for(const t of items){
  assert(t.number.startsWith(page.number.split('.')[0]+'.')&&/^[1-3]\.[1-9]\d*$/.test(t.number)&&!numbersSeen.has(t.number),t.number)
  numbersSeen.add(t.number)
  const key='concept-'+t.number.replace('.','-')
  assert(t.meaning&&t.name&&t.en&&t.refs.length&&t.refs.every(n=>refs.has(n)),key)
  assert.equal(t.refs.length,new Set(t.refs).size,key)
  assert(local.has(key)&&html.includes('data-master="'+key+'"'),key)
  assert(map.includes(location+'/#'+key+'"')&&glossary.includes(location+'/#'+key+'"'),key)
  if(!t.extra)required++
  if(t.slide){
   assert(decks[location].some(x=>x.file===t.slide),'Unlisted slide for '+key)
   assert(html.includes('data-slide="'+t.slide+'"'),key)
   mapped++
  }
  for(const [n,i] of Object.entries(t.jumps||{})){
   assert(t.refs.includes(+n)&&Number.isInteger(i)&&refs.get(+n).jumps[i],key+' lecture '+n)
  }
  for(const [n,i] of Object.entries(t.pages||{})){
   assert(t.refs.includes(+n)&&Number.isInteger(i)&&i>0&&html.includes('#page='+i+'"'),key+' PDF '+n)
  }
  for(const [n,f] of Object.entries(t.sections||{})){
   assert(t.refs.includes(+n)&&html.includes('#'+encodeURIComponent(f)+'"'),key+' heading '+n)
  }
 }
}
assert.deepEqual(new Set(fs.readdirSync('dist/media/aiaa5032')),media,'Only published, indexed slides belong in the media folder')
assert.equal((map.match(/data-tag="concept-/g)||[]).length,numbersSeen.size)
assert.equal((map.match(/data-core="true"/g)||[]).length,required)
assert(ids.get('rl/projects/index.html').has('a2')&&read('dist/rl/rewards/index.html').includes('url=../projects/index.html#a2'))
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
close(scores('clip',{ratio:1.4}).values[0],1.2)
close(scores('clip',{ratio:.6}).values[1],-.8)
close(scores('clip',{ratio:1.4}).values[1],-1.4)
close(scores('clip',{ratio:.6}).values[0],.6)
assert.deepEqual(scores('group',{correct:2}).values,[1,1,-1,-1])
for(const correct of [0,4])assert.deepEqual(scores('group',{correct}).values,[0,0,0,0])
close(scores('group',{correct:1}).values[0],Math.sqrt(3))
close(scores('entropy',{alpha:0}).values[0],1)
close(scores('entropy',{alpha:.1}).values[0],.7310585786)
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
console.log(`Checked ${numbersSeen.size} concepts (${required} core) · ${mapped} direct course links · ${media.size} distinct AIAA5032 slides`)
console.log(`Verified ${rawLinks} repository links and ${jumps.length} lecture timestamps.`)
console.log(`Checked ${files.length} pages · ${lessonCount} sections · ${equations} math expressions · ${videos.length} videos · ${examples} interactive examples`)
console.log(`All ${links.length} local links and media paths resolve, including ${citations.size} return anchors for ${refs.size} sources. External URLs checked for syntax.`)
