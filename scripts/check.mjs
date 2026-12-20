import {lectureIndex} from './lecture-index.mjs'
import {createHash} from 'node:crypto'
import {studyItems} from './study.mjs'
import {citeText} from './citations.mjs'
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
   if(anchor&&dest.endsWith('.pdf'))assert(/^page=\d+$/.test(anchor),target)
   else if(anchor)assert(read(dest).includes('<a name="'+anchor+'"></a>'),file+' missing repository anchor '+target)
   rawLinks++
 }
}
for(const v of videos){
 const page=pages.find(p=>v.path?p.path===v.path:p.number===v.section)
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
 assert(!/\bundefined\b|\bNaN\b|\[object Object\]|ZZZBOOK|::: lab|::: video|::: calendar|::: comparison|::: conceptlist|::: slides|\*\*|<span class="katex-error"|\]\(\.\.\/|\]\(https:|\\(?:bookfigure|nextleaf|newcommand|phantomsection|resource|Cross)\b/.test(s),'Unrendered markup '+file)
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
   const [raw,hash]=a.replace(/\?v=[a-f0-9]{10}$/,'').split('#')
   let loc=raw?path.normalize(path.join(path.dirname(file),decodeURIComponent(raw))):file
   if(loc.endsWith('/'))loc+='index.html'
   assert(!loc.startsWith('..')&&fs.existsSync('dist/'+loc),file+' missing '+a+' → '+loc)
   links.push([file,loc,hash])
   if(hash?.startsWith('cite-'))backlinks.add(loc+'#'+hash)
 }
 for(const id of idsOnPage)if(/^cite-\d+$/.test(id))citations.add(file+'#'+id)
 for(const [,tag,n] of s.matchAll(/(<a [^>]*data-ref="(\d+)"[^>]*>[^<]*<\/a>)/g)){
   const r=refs.get(+n)
   assert(r&&tag.includes(citeText(r).replaceAll('&','&amp;')),file+' unnamed source '+n)
   if(tag.includes('href="#r'))assert(idsOnPage.has('r'+n),'Missing source card '+n+' '+file)
 }
 for(const [,id] of s.matchAll(/class="lab" id="([^"]+)"/g)){
   assert(['softmax','retry','saycan','blend','clip','entropy','group'].includes(id));examples++
 }
}
for(const [file,to,id] of links)if(id){
 if(to.endsWith('.pdf'))assert(/^page=\d+$/.test(id))
 else assert(ids.get(to)?.has(id),file+' unresolved '+to+'#'+id)
}
assert.deepEqual(backlinks,citations,'Every reference needs a working return path')
// Keep numbered concepts addressable from the lesson, checklist and glossary.
// Reject stale jump indices, unlisted slides and duplicate term identifiers.
const terms=get('concepts'),decks=get('slides'),numbersSeen=new Set(),media=new Set()
const map=read('dist/guide/concepts/index.html'),glossary=read('dist/appendix/glossary/index.html')
const index=read('dist/appendix/slides/index.html'),home=read('dist/index.html')
const env={books:get('study-books'),readings:get('agent-reading'),publicCatalog:get('public-lectures'),slides:decks,...lectureIndex(get('lecture-ranges'),decks,get('public-lectures'),terms),courseVideo:get('course-video')}
let required=0,mapped=0,assignedVideos=0,assignedBooks=0
assert.deepEqual(Object.keys(terms).sort(),pages.filter(p=>p.number).map(p=>p.path).sort())
assert(!home.includes('guide/preface/')&&!home.includes('前言'))
assert(!pages.some(p=>p.path==='guide/preface'))
for(const b of Object.values(env.books))assert(index.includes(b.url),'Missing main book '+b.title)
const loadedFigures=new Set()
for(const [location,items] of Object.entries(terms)){
 const page=pages.find(p=>p.path===location)
 assert(page?.question&&items.length,location)
 const local=ids.get(location+'/index.html')
 const html=read('dist/'+location+'/index.html')
 assert(local.has('concepts'))
 const bookmarks=items.map(t=>env.ranges[t.number]).filter(Boolean)
 assert.equal(local.has('slides'),bookmarks.length>0,location+' lesson availability')
 const parts=new Set(bookmarks.map(b=>b.key+':'+b.a))
 assert.equal((html.match(/class="section-line"/g)||[]).length,parts.size,location+' duplicate or missing sections')
 assert.equal((html.match(/class="deck"/g)||[]).length,Number(parts.size>0),location+' one reader per lesson')
 if(parts.size){
  assert(!html.match(/class="section-map"[^>]+hidden/),location+' show all lecture jumps')
  const slide=html.indexOf('class="deck-img"'),track=html.indexOf('class="page-track"')
  assert(slide>0&&track>slide,location+' show the slide before navigation')
  for(const cls of ['page-marks','page-readout','deck-nav','deck-directory','section-map','book-choice']){
   const spot=html.indexOf('class="'+cls+'"')
   if(cls!=='book-choice'||spot>=0)assert(spot>track,location+' below slide: '+cls)
  }
 }
 const currentDecks=new Set(bookmarks.map(b=>b.key))
 assert.equal(html.includes('class="book-choice"'),currentDecks.size>1,location+' one selector only for multi-lecture lessons')
 assert.equal((html.match(/class="section-map"/g)||[]).length,currentDecks.size,location+' lecture navigation')
 for(const k of currentDecks){
   if(currentDecks.size>1){
    const tag=html.split('data-jump-lecture="'+k+'"')[1]?.split('</button>')[0].split('>').at(-1)
    const file=env.catalog[k]
    assert.equal(tag,file.school?'第 '+file.no+' 讲':k==='T'?'补充讲义':'第 '+k+' 周',location+' lecture label')
   }
   assert.equal(html.split('data-book="'+k+'"').length-1,1,location+' duplicate or missing lecture '+k)
 }
 assert(ids.get('guide/concepts/index.html').has('unit-'+page.number.replace('.','-')))
 assert.equal((html.match(/class="reading-pair/g)||[]).length,items.length,location)
 for(const t of items){
  const n=t.number,key='concept-'+n.replace('.','-')
  assert(n.startsWith(page.number.split('.')[0]+'.')&&/^[1-3]\.[1-9]\d*$/.test(n)&&!numbersSeen.has(n),n)
  numbersSeen.add(n)
  assert(t.meaning&&t.name&&t.en&&t.refs.every(id=>refs.has(id)),key)
  assert.equal(t.refs.length,new Set(t.refs).size,key)
  assert(local.has(key)&&html.includes('data-master="'+key+'"'),key)
  assert(map.includes(location+'/#'+key+'"')&&glossary.includes(location+'/#'+key+'"'),key)
  if(!t.extra)required++
  const body=html.split('id="'+key+'"')[1].split('<section class="term-row')[0].split('<div class="reading-pair')[0]
  if(n[0]!=='1'){
   const pieces=['definition','case-explanation','study-figure','read-figure'].map(cl=>body.indexOf('class="'+cl+'"'))
   assert(pieces.every((j,i)=>j>=0&&(!i||j>pieces[i-1])),n+' definition, case, source figure, explanation')
   assert(body.includes('class="figure-link"')&&body.includes('data-ref='),n+' source')
   assert(!body.includes('media/concepts/'),n+' retired thumbnail')
   const figures=Array.from(body.matchAll(/<figure class="study-figure" id="fig-([^"]+)">([\s\S]*?)<\/figure>/g))
   assert(figures.length>=1,n+' missing case figure')
   for(const [,id,figure] of figures){
    const image=figure.match(/<img [^>]*src="(\.\.\/\.\.\/media\/(?:aiaa5032|studies)\/[^"]+\.webp)"/)?.[1]
    assert(image&&figure.includes('width="')&&figure.includes('height="'),n+' original, dimensioned image')
    assert(figure.match(/class="figure-link" href="[^"]+?#page=[1-9]\d*"/),n+' link directly to source page')
    assert(!/第 (\d+) 页(局部)? · 第 \1 页/.test(figure),n+' duplicate page label')
    if(image.includes('/media/studies/')){
     assert(image.endsWith('/'+id.replace('-','.')+'.webp'),n+' watch for swapped images')
     loadedFigures.add(path.basename(image))
    }
   }
  }else assert(body.includes('class="study-figure"')&&body.includes('class="figure-link"'),key+' case and source')
  const material=studyItems(t,env)
  assert(material.length>=1&&material.every(x=>x.title&&x.url),n)
  assert.equal(material.filter(x=>x.type==='视频').length,env.readings[n]||env.courseVideo[n]?1:0,n)
  if(n==='1.3')assert.deepEqual(material.map(x=>x.type),['论文','教程'])
  const lesson='lecture-'+n.replace('.','-')
  const slide=material.find(x=>x.type==='课件')
  assert.equal(local.has(lesson),!!slide,'Deck anchor '+n)
  assert.equal(local.has(lesson+'-focus'),!!slide,'Range anchor '+n)
  for(const x of material){
   if(x.type==='课件'){
    assert(x.a>0&&x.a<=x.b&&x.b<=x.count&&x.note,n+' page window')
    assert(html.includes('data-lesson="'+n+'" data-start="'+x.focus+'"'),n)
    assert(html.includes('data-for-concept="'+n+'"'),n)
    const source=env.readings[n]
    if(source){
     const d=env.catalog[x.key]
     assert.equal(new URL(source.video).searchParams.get('v'),new URL(d.video).searchParams.get('v'),n+' lecture/recording mismatch')
    }else assert(x.url.startsWith('../media/aiaa5032/'))
    mapped++
   }else{
    const url=new URL(x.url)
    assert.equal(url.protocol,'https:')
    assert(html.includes('href="'+x.url.replaceAll('&','&amp;')+'"'),n+' '+x.title)
    if(x.type==='视频'){
     const time=x.time.split(':').reduce((m,v)=>m*60+Number(v),0)
     assert.equal(url.hostname,'www.youtube.com')
     assert(url.searchParams.has('v')&&url.searchParams.has('t'))
     assert.equal(parseInt(url.searchParams.get('t'),10),time,n+' video time')
     assignedVideos++
    }else{
     assert(x.note,n+' reading cue')
     if(x.type==='讲义'){
      assert(x.url.startsWith(env.books[env.books[n[0]].terms[n].book||n[0]].url)||x.url.startsWith('https://github.com/datawhalechina/happy-llm/'),n)
      assignedBooks++
     }
    }
   }
  }
 }
}
for(const index of [env.readings,env.ranges,env.courseVideo,...Object.values(env.books).flatMap(b=>[b.terms,b.topics])]){
 for(const n in index)assert(numbersSeen.has(n),'Unknown concept '+n)
}
// Each catalog covers the entire PDF once. Concept bookmarks can share a page.
let chapterCount=0
for(const [key,d] of Object.entries(env.catalog)){
 let next=1
 for(const {a,b,related} of d.sections){
  assert.equal(a,next,'Gap or overlap in '+key+' at '+next)
  assert(b>=a&&b<=d.count,d.file)
  if(!d.school){
   assert(index.includes('id="slides-'+key+'-p'+a+'"'),d.file+' missing index link '+a)
   chapterCount++
  }
  for(const t of related){
   assert(t.focus>=a&&t.focus<=b&&env.ranges[t.number].key===key,'Page outside current section '+t.number)
   assert(ids.get(t.path+'/index.html')?.has('concept-'+t.number.replace('.','-')),'Bad return link '+t.number)
  }
  next=b+1
 }
 assert.equal(next,d.count+1,'Incomplete table of contents for '+key)
 if(!d.school)assert(index.includes('data-volume="'+key+'"'),d.file+' missing preview')
}
// One recording can be used by several concepts. Two ranges may meet at an
// endpoint, but should never replay a portion under a different concept name.
const videosById=new Map(),recordingsByLecture=new Map()
function timestamp(value,n){
 assert.match(value,/^\d{2,}:[0-5]\d$/,n+' video timestamp')
 const [min,sec]=value.split(':').map(Number)
 return min*60+sec
}
for(const [n,v] of Object.entries(env.courseVideo)){
 const source=v.source+'/'+v.lecture,id=new URL(v.url).searchParams.get('v')
 const a=timestamp(v.time,n),b=timestamp(v.end,n)
 assert(a<b,n+' video ends before it begins')
 if(!recordingsByLecture.has(source))recordingsByLecture.set(source,id)
 assert.equal(recordingsByLecture.get(source),id,n+' mismatch between lecture number and video ID')
 if(!videosById.has(id))videosById.set(id,[])
 videosById.get(id).push({n,a,b})
}
for(const entries of videosById.values()){
 entries.sort((a,b)=>a.a-b.a)
 for(let i=1;i<entries.length;i++){
  assert(entries[i-1].b<=entries[i].a,'Video overlap '+entries[i-1].n+' / '+entries[i].n)
 }
}
console.log(`Verified ${Object.keys(decks).length} full PDFs · ${chapterCount} sections · ${Object.keys(env.courseVideo).length} non-overlapping clips in ${videosById.size} recordings`)
for(const [type,entries] of [['aiaa5032',decks],['lectures',env.publicCatalog]]){
 const dir='dist/media/'+type
 const expected=new Set()
 for(const d of Object.values(entries)){
  const folder=d.slug??d.file.replace('.pdf','')
  expected.add(folder)
  if(type==='aiaa5032'){
   expected.add(d.file)
   const data=fs.readFileSync(dir+'/'+d.file)
   assert.equal(data.toString('ascii',0,5),'%PDF-')
   assert.equal(data.length,d.size)
   assert.equal(createHash('sha256').update(data).digest('hex'),d.sha256,d.file)
   assert(index.includes('/'+d.file)&&index.includes('download="'+d.file+'"'),d.file)
  }else{
   assert(d.source.endsWith('.pdf')&&d.school==='斯坦福 CS329Z')
   assert(Object.entries(env.readings).some(([n])=>env.catalog[env.ranges[n].key].source===d.source),folder)
  }
  assert.equal(fs.readdirSync(dir+'/'+folder).length,d.count,folder)
  for(let i=1;i<=d.count;i++){
   const target=dir+'/'+folder+'/'+String(i).padStart(3,'0')+'.webp'
   const data=fs.readFileSync(target)
   assert.equal(data.toString('ascii',8,12),'WEBP',target)
   media.add(target)
  }
 }
 assert.deepEqual(new Set(fs.readdirSync(dir)),expected,'Unlisted files in '+dir)
}
assert.equal((map.match(/data-tag="concept-/g)||[]).length,numbersSeen.size)
assert.equal((map.match(/data-core="true"/g)||[]).length,required)
const redirects={'guide/preface':'agents/intro','agents/loop':'agents/tools/#concept-1-14','rl/rewards':'rl/mdp/#concept-2-15'}
for(const [old,to] of Object.entries(redirects))assert(read('dist/'+old+'/index.html').includes('url=../../'+to),old)
// Search results have their own links, which are not present in the static menu.
const search=JSON.parse(read('dist/assets/search-index.js').replace(/^window\.bookSearch=/,'').slice(0,-1))
for(const row of search){
 const [route,anchor]=row[0].split('#')
 const target=ids.get(route+'index.html')
 assert(target&&(!anchor||target.has(anchor)),'Unknown search result '+row[0])
 assert(row.every(value=>typeof value==='string'&&!value.includes('undefined')),row[0]+' search terms')
}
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
 const p=pages.find(p=>f.path?p.path===f.path:p.number===f.section)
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
assert.deepEqual(loadedFigures,new Set(fs.readdirSync('book/media/studies').filter(s=>s.endsWith('.webp'))),'Only include original figures used in the guide')
const jumps=[...refs.values()].flatMap(r=>r.jumps)
const full=read('dist/references/index.html')
for(const jump of jumps)assert(full.includes(jump.href.replaceAll('&','&amp;')),'Missing chapter link '+jump.label)
assert(fs.statSync('dist/embodied-agents-offline.zip').size>0)
console.log(`Checked ${numbersSeen.size} concepts (${required} core) · ${mapped} direct course links · ${media.size} slide previews · ${assignedVideos} video timestamps · ${assignedBooks} book sections`)
console.log(`Verified ${rawLinks} repository links and ${jumps.length} lecture timestamps.`)
console.log(`Checked ${files.length} pages · ${lessonCount} sections · ${equations} math expressions · ${videos.length} videos · ${examples} interactive examples`)
console.log(`All ${links.length} local links and media paths resolve, including ${citations.size} return anchors for ${refs.size} sources. External URLs checked for syntax.`)
