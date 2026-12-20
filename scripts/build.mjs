import {lectureIndex,pageLabel} from './lecture-index.mjs'
import {citeText,citeLabel} from './citations.mjs'
import {caseConcept} from './agent-reader.mjs'
import {deck,library} from './lectures.mjs'
import {dialogue,boundary} from './agent-lab.mjs'
import {conceptMap,comparison,toolExperiment} from './learning.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {posix as path} from 'node:path'
import MarkdownIt from 'markdown-it'
import katex from 'katex'
import {base,name,subtitle,esc,icon,num,cnChap,labelFor,header,sidebar,foot,dialogs,outline,home,nextprev,external,repo,actions} from './ui.mjs'
import {readRefs,references,leadLinks,video,calendar,lab} from './widgets.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8')
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)}
const dest='dist'
const stamp=file=>createHash('sha256').update(read('web/'+file)).digest('hex').slice(0,10)
const groups=JSON.parse(read('book/contents.json'))
const books=JSON.parse(read("book/study-books.json"))
const readings=JSON.parse(read('book/agent-reading.json'))
const publicCatalog=JSON.parse(read('book/public-lectures.json'))
const films=JSON.parse(read('book/videos.json'))
const sections=JSON.parse(read('book/lecture-ranges.json'))
const courseVideo=JSON.parse(read("book/course-video.json"))
const slides=JSON.parse(read('book/slides.json'))
const concepts=JSON.parse(read('book/concepts.json'))
const {ranges,catalog}=lectureIndex(sections,slides,publicCatalog,concepts)
// Named anchors and plain Markdown fallback links also work in GitHub's file view.
const cleanSource=s=>s.replace(/<!-- library -->[\s\S]*?<!-- \/library -->/g,'::: library').replace(/\n\n<!-- study [\d.]+ -->[\s\S]*?<!-- \/study -->/g,'').replace(/^<a name="[a-z0-9-]+"><\/a>\n\n/gm,'')
  .replace(/^<!-- (video [\w-]+|lab [\w-]+|calendar|comparison|conceptlist [a-z]+|slides|dialogue|boundary|locator|library) -->\n\[.+$/gm,(_,spec)=>'::: '+spec)
const refsText=read('book/references.md')
const refs=readRefs(refsText)
const pages=[{path:'index',title:'学习首页'},...groups.flatMap(g=>g.pages.map(p=>({...p,group:g})))]
const search=[]
const markers={'PPO、SAC 与 GRPO 怎样利用经验？':'methods','推理和思维链':'reasoning','六个选题':'topics','大模型与强化学习怎样协作？':'collaboration','第 8 周　写出能被推翻的猜想':'proposal','第 9 周　建立基准':'baseline','第 10–11 周　对照与独立测试':'compare','第 12 周　展示与复现':'report','本节自检':'review','章末练习':'practice','案例录像':'videos','图版与数据':'plates'}
const formatId=(s,n)=>markers[s]||(/^[ABC][12]　/.test(s)?s.slice(0,2).toLowerCase():/^第 \d+ 周　/.test(s)?'week-'+s.match(/\d+/)[0]:'part-'+n)
const textOnly=s=>s.replace(/!\[[^\]]*\]\([^)]+\)/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,(_,t)=>/^\d+$/.test(t)?'':t).replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*?\$/g,' ').replace(/(^|\n)::: .*/g,' ').replace(/[`*|>#]+/g,' ').replace(/\s+/g,' ').trim()
const fast=process.env.BOOK_PREVIEW==='1' && fs.existsSync(dest+'/media')
if(!fast)fs.rmSync(dest,{force:true,recursive:true})
fs.mkdirSync(dest,{recursive:true})
fs.cpSync('web',dest+'/assets',{recursive:true})
// The retired concept sketches are preserved in Git, not shipped to students.
if(!fast)fs.cpSync('book/media',dest+'/media',{recursive:true,filter:src=>path.basename(src)!=='concepts'})
else if(fs.existsSync('book/media/studies'))fs.cpSync('book/media/studies',dest+'/media/studies',{recursive:true})
fs.copyFileSync('node_modules/katex/dist/katex.min.css',dest+'/assets/katex.min.css')
fs.cpSync('node_modules/katex/dist/fonts',dest+'/assets/fonts',{recursive:true})
fs.copyFileSync('node_modules/katex/LICENSE',dest+'/assets/KATEX-LICENSE.txt')
write('dist/.nojekyll','')
const md=MarkdownIt({html:false,linkify:false,breaks:false,typographer:false})
md.renderer.rules.table_open=()=>'<div class="table-wrap" tabindex="0" role="region" aria-label="数据表格"><table>\n'
md.renderer.rules.table_close=()=>'</table></div>\n'
// Reserve the original aspect ratio before lazy loads so deep links stay in place.
function figureSize(src){
 if(!src.endsWith('.webp'))return ''
 const b=fs.readFileSync('book/'+src.slice(3))
 const format=b.toString('ascii',12,16)
 let w,h
 if(format==='VP8 '){w=b.readUInt16LE(26)&0x3fff;h=b.readUInt16LE(28)&0x3fff}
 else if(format==='VP8X'){w=b.readUIntLE(24,3)+1;h=b.readUIntLE(27,3)+1}
 else if(format==='VP8L'){w=(b.readUInt16LE(21)&0x3fff)+1;h=(b.readUInt32LE(21)>>>14&0x3fff)+1}
 else throw Error('Unknown study image format '+src)
 // A two-column paper's small tables should not grow to the width of a spread.
 const cap=src.startsWith('../media/studies/')?` style="--plate-width:${Math.round(Math.min(Math.max(390,w/2),550*w/h))}px"`:''
 return ` width="${w}" height="${h}"${cap}`
}
md.renderer.rules.image=(ts,i,opts,env,self)=>{
 const t=ts[i],src=t.attrGet('src')
 if(!src.startsWith('../media/'))throw Error("Figures must be in book/media: "+src)
 const alt=self.renderInlineAsText(t.children,opts,env)
 return `<button class="image-open" type="button" aria-label="放大查看　${esc(alt)}"><img${figureSize(src)} loading="lazy" src="${env.u+src.slice(3)}" alt="${esc(alt)}"></button>`
}
md.renderer.rules.link_open=(ts,i,opts,env,self)=>{
 const t=ts[i]
 const a=t.attrGet('href')
 const ref=a.match(/^(?:\.\.\/)?references\.md#r(\d+)$/)
 if(ref){
   const r=refs.get(+ref[1])
   if(!r||![String(r.n),citeText(r)].includes(ts[i+1].content))throw Error(env.p.path+': invalid citation '+a)
   if(!env.used.has(r.n)){
     r.used.push(env.p);t.attrSet('id','cite-'+num(r.n));env.used.add(r.n)
   }
   if(concepts[env.p.path]||r.kind==='论文'){
     const term=concepts[env.p.path]?.find(t=>t.number===env.term)
     const span=term?.citations?.[r.n]
     const occ=env.occurrence?(env.occurrence[r.n]=(env.occurrence[r.n]||0)+1):1
     const page=Array.isArray(span)?span[Math.min(occ-1,span.length-1)]:span
     const source=r.url.startsWith(base+'media/')?env.u+r.url.slice(base.length):r.url
     const url=page?source.split('#')[0]+'#page='+page:source
     t.attrSet('href',url);t.attrSet('target','_blank');t.attrSet('rel','noopener noreferrer')
   }else t.attrSet('href','#r'+num(r.n))
   t.attrSet('data-ref',num(r.n))
   t.attrSet('title',r.kind+' · '+r.title+' · '+r.place)
   t.attrSet('aria-label',citeLabel(r)+'　'+r.title)
   t.attrSet('class','cite')
   ts[i+1].content=citeText(r)
 }else if(/^https:\/\//.test(a)){
   t.attrSet('rel','noopener noreferrer');t.attrSet('target','_blank')
 }else if(!a.startsWith('#')){
   const [pathname,hash]=a.split('#')
   const target=path.normalize(path.join(path.dirname(env.p.path),decodeURIComponent(pathname)))
   if(target.startsWith('..'))throw Error('Outside book: '+a)
   if(!target.startsWith('media/')&&!target.endsWith('.md'))throw Error('Link must end with .md '+a)
   if(env.p.path==='appendix/glossary'&&concepts[target.slice(0,-3)]){
    const term=concepts[target.slice(0,-3)].find(x=>'概念 '+x.number===ts[i+1].content)
    if(term){
      t.attrSet('href',env.u+target.replace(/\.md$/,'/')+'#concept-'+term.number.replace('.','-'))
      return self.renderToken(ts,i,opts)
    }
   }
   if(target.endsWith('.pdf')){
    t.attrSet('target','_blank');t.attrSet('rel','noopener')
    if(env.p.path==='appendix/slides')t.attrSet('download',path.basename(target))
   }
   t.attrSet('href',env.u+target.replace(/\.md$/,'/')+(hash?'#'+hash:''))
 }
 return self.renderToken(ts,i,opts)
}
function heading(s,env,depth=2){
 const label=s.trim(),id=env.p.path==='agents/context'&&label.includes('推理')&&!env.heads.some(h=>h.id==='reasoning')?'reasoning':env.p.path==='guide/schedule'&&/^第 \d+ 周/.test(label)?'week-'+label.match(/\d+/)[0]:formatId(label,env.heads.length+1)
 if(env.heads.some(q=>q.id===id))throw Error('Duplicate heading '+env.p.path+'#'+id)
 env.heads.push({label,id,depth})
 const m=label.match(/^第 (\d+) 周　(.*)$/)
 const h=m&&env.p.path==='guide/schedule'?`<span class="week-num">第 ${m[1]} 周</span>${esc(m[2])}<span class="week-date" data-date="${m[1]}"></span>`:esc(label)
 return `<h${depth} id="${id}">${h}<a class="permalink" href="#${id}" aria-label="复制小节链接　${esc(label)}" title="复制小节链接">${icon('link',16)}</a></h${depth}>`
}
function render(s,env){
 const {u,p}=env
 env.widget=marker=>{
   if(marker==='::: lab tools')return toolExperiment()
   const film=films.find(f=>marker==='::: video '+f.id&&((f.path&&f.path===p.path)||f.section===p.number))
   if(!film)throw Error('Invalid case media '+marker)
   return video(film,u)
 }
 const store=[]
 const keep=v=>`ZZZBOOK${store.push(v.replace(/ZZZBOOK(\d+)ZZZ/g,(_,n)=>store[+n]))-1}ZZZ`
 const math=(expr,displayMode)=>{
   const tag=expr.match(/\\tag\{(\d+)\.(\d+)\}/)
   const html=katex.renderToString(expr.trim(),{displayMode,throwOnError:true,strict:'ignore',trust:false})
   return displayMode?`<div class="eq"${tag?` id="eq-${tag[1]}-${tag[2]}"`:''}>${html}</div>`:html
 }
 s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,x)=>keep(math(x,true))).replace(/\$([^\n$]+?)\$/g,(_,x)=>keep(math(x,false)))
 const sections=s.split(/^(?=## )/m)
 const assembled=sections.map((chunk,index)=>{
    const title=chunk.match(/^## (.+)$/m)?.[1]
    const week=title?.match(/^第 (\d+) 周　/)?.[1]
    const plan=week&&p.path==='guide/schedule'
    const label=plan?+week<4?'agents':+week<8?'foundation':'project':''
    if(concepts[p.path]){
     chunk=chunk.replace(/^\*\*概念 (\d+\.\d+)　(.+?)\*\*　(.+?)\n\n([\s\S]*?)\n\n<!-- \/concept -->/gm,(_,no,name,definition,examples)=>{
       const t=concepts[p.path].find(v=>v.number===no)
       if(!t||t.name!==name)throw Error('Check '+no+' '+name)
       return keep(caseConcept(t,definition,examples,env,x=>md.renderInline(x,env),t===concepts[p.path][0]))
     })
    }
    if(index===0&&p.focus){
      chunk=chunk.replace(/^[^\n]+/,intro=>intro+'\n\n'+keep(leadLinks(p.focus.map(n=>refs.get(n)))))
    }
    chunk=chunk.replace(/^::: ([a-z]+)(?: ([\w-]+))?$/gm,(_,type,k)=>{
      if(type==='video'){
        const f=films.find(v=>v.id===k)
        if(!f||(f.path?f.path!==p.path:f.section!==p.number))throw Error('Unknown video '+k+' in '+p.path)
        return keep(video(f,u))
      }
      if(type==='library')return keep(library(env))
      if(type==='slides')return keep(deck(concepts[p.path],env))
      if(type==='dialogue')return keep(dialogue())
      if(type==='boundary')return keep(boundary())
      if(type==='comparison')return keep(comparison(u))
      if(type==='conceptlist')return keep(conceptMap(k,pages,concepts,u))
      if(type==='lab')return keep(k==='tools'?toolExperiment():lab(k))
      if(type==='calendar')return keep(calendar())
      throw Error('Unknown directive '+type)
    })
    chunk=chunk.replace(/^(#{2,3}) (.+)$/gm,(_,depth,line)=>keep(heading(line,env,depth.length)))
    chunk=chunk.replace(/^\*\*(图|表) (\d+)\.(\d+)\*\*　(.+)$/gm,(_,type,a,b,caption)=>{
      const id=(type==='图'?'fig':'table')+'-'+a+'-'+b
      const tag=type==='图'?'figcaption':'div'
      return keep(`<${tag} id="${id}" class="caption"><b>${type} ${a}.${b}</b>${md.renderInline(caption,env)}</${tag}>`)
    })
    let html=md.render(chunk,env)
     .replace(/<p>(ZZZBOOK\d+ZZZ)<\/p>/g,'$1')
     .replace(/ZZZBOOK(\d+)ZZZ/g,(_,n)=>store[+n])
     .replace(/<p>((?:<button class="image-open"[^>]*><img[^>]*><\/button>\s*)+)<\/p>\s*(<figcaption.+?<\/figcaption>)/g,'<figure class="plate"><div class="plates">$1</div>$2</figure>')
    if(plan)html=`<section class="week wk-${label}">${html}<label class="complete-week"><input type="checkbox" value="${week}" aria-label="第 ${week} 周已完成">本周已完成</label></section>`
    return html
 })
 return assembled.join('\n')
}
for(const p of pages){
 p.raw=cleanSource(read('book/'+p.path+'.md')).trim()
 let body=p.raw.replace(/^# .+\n+/,'')
 if(p.path!=='index'&&p.raw.split('\n')[0]!=='# '+p.title)throw Error('Incorrect title: '+p.path)
 if(p.path==='references')body=body.split('\n## ')[0]
 p.u=p.path==='index'?'./':'../'.repeat(p.path.split('/').length)
 const env={p,u:p.u,heads:[],used:new Set(),books,readings,courseVideo,ranges,catalog}
 p.heads=env.heads
 p.html=p.path==='index'?home(p.u,groups):render(body,env)
 if(p.focus)for (const n of p.focus)if(!env.used.has(n)){
   env.used.add(n);refs.get(n).used.push(p)
 }
 // Assign IDs in reading order so each citation can return to its own sentence.
 const seen=new Map()
 p.html=p.html.replace(/ id="cite-\d+"/g,'').replace(/data-ref="(\d+)"/g,(_,n)=>{
  const count=(seen.get(n)||0)+1;seen.set(n,count)
  return `id="cite-${n}${count===1?'':'-'+count}" data-ref="${n}"`
 })
 p.refs=[...env.used].map(n=>refs.get(n))
 if(p.path==='guide/concepts'){
   const n=Object.values(concepts).flat().filter(t=>!t.extra).length
   p.html=p.html.replace('</p>',`</p><div class="concept-progress"><span data-concept-progress>已掌握 0 / ${n} 个必懂概念</span><label><input type="checkbox" id="remaining">只看未掌握</label></div>`)
 }

 p.description=p.question||textOnly(body).slice(0,110)
 if(p.path!=='index'){
   const subs=body.split(/^(?=#{2,3} )/m)
   for(const [j,sec] of subs.entries()){
     let tag=p.heads[j-1]
     const hits=textOnly(sec.replace(/^#{2,3} .*?\n/,''))
     if(hits||tag)search.push([p.path+'/'+(tag?'#'+tag.id:''),labelFor(p),tag?.label||'',(j===0&&p.question?p.question+' ':'')+hits])
   }
   if(concepts[p.path]){
    p.heads=[]
    p.heads.unshift(...concepts[p.path].map(t=>({id:'concept-'+t.number.replace('.','-'),label:t.number+'　'+t.name,depth:2})))

    for(const t of concepts[p.path]){
     search.push([p.path+'/#concept-'+t.number.replace('.','-'),'概念 '+t.number+'　'+t.name,t.en,t.meaning+' '+p.title])
    }
   }
   if(p.path==='appendix/slides'){
    for(const [key,info] of Object.entries(catalog)){
     if(info.school)continue
     for(const {a,b,title} of info.sections)
      search.push([p.path+'/#slides-'+key+'-p'+a,info.label+' · '+info.zh,title,pageLabel(a,b)])
    }
   }
   if(p.html.includes('id="slides"')){
    const label='本节课件'
    p.heads.push({id:'slides',label,depth:2})
    for(const t of concepts[p.path]||[]){
     const q=ranges[t.number]
     if(!q)continue
     const file=catalog[q.key]
     search.push([p.path+'/#lecture-'+t.number.replace('.','-')+'-focus',label+' · '+t.name,file.label+' · '+q.title+' · '+pageLabel(q.focus),file.zh+' '+q.note])
    }
   }
   if(!concepts[p.path]&&p.refs.length)p.heads.push({id:'sources',label:'本节参考文献',depth:2})
 }
}
for(const r of refs.values()){
 if(!r.used.length)continue
 search.push(['references/#r'+num(r.n),`${citeLabel(r)}　${r.title}`,r.kind,[r.author,r.place,r.focus,...r.jumps.map(j=>j.time+' '+j.label)].join(' ')])
}
for(const f of films){
 const p=pages.find(p=>f.path?p.path===f.path:p.number===f.section)
 search.push([p.path+'/#video-'+f.id,f.title,'案例录像',(f.question||'')+' '+f.cues.map(c=>c.note).join(' ')])
}
const searchJS='window.bookSearch='+JSON.stringify(search).replaceAll('<','\\u003c')+';'
write('dist/assets/search-index.js',searchJS)
for(const p of pages){
 const {u,group}=p,isHome=p.path==='index',isRefs=p.path==='references'
 let sub=!group?'':(cnChap(group.number)+'　'+group.title).trim()
 const canonical=base+(isHome?'':p.path+'/')
 const title=(isHome?'':labelFor(p)+' · ')+name+' · '+subtitle
 const head=isHome?'':`<div class="crumbs"><a href="${u}">具身智能体</a> <span>/</span> ${sub}${p.week?`<a class="lessonweek" href="${u}guide/schedule/#week-${p.week.split('–')[0]}">${icon('calendar',15)}第 ${p.week} 周 <span data-lessondates="${p.week}"></span></a>`:''}</div>
 <div class="title-row"><h1>${p.number?`<span class="number">${p.number}</span>`:''}${esc(p.title)}</h1></div>
 <details class="handheld"><summary>${icon('list',15)}本页目录与提问${icon('down',14)}</summary>
  ${p.heads.filter(h=>h.depth===2).map(h=>`<a class="local-link" href="#${h.id}">${esc(h.label)}</a>`).join('')}
  ${actions(u,p)}</details>`
 const html=`<!doctype html>
<html lang="zh-CN" data-page="${p.path}" data-root="${u}" data-title="${esc(labelFor(p))}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="author" content="戴恩炎">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article"><meta property="og:locale" content="zh_CN">
<meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${base}media/frontispiece.png"><meta property="og:description" content="${esc(p.description)}">
<link rel="icon" href="${u}assets/mark.svg" type="image/svg+xml">
${p.html.includes('katex')?`<link rel="stylesheet" href="${u}assets/katex.min.css">`:''}
<link rel="stylesheet" href="${u}assets/style.css?v=${stamp('style.css')}"><link rel="stylesheet" href="${u}assets/reader.css?v=${stamp('reader.css')}"><script type="module" src="${u}assets/app.js?v=${stamp('app.js')}"></script>
</head>
<body class="${isHome?'home':'lesson'}">${header(u)}
<div class="frame">${sidebar(u,p,groups)}
<main id="main" tabindex="-1" class="${isHome?'home-content':'spread'}">
${isHome?p.html+foot(u):`<article><div class="prose">${head}${p.html}</div>
${isRefs?references([...refs.values()],u,true):concepts[p.path]?'':references(p.refs,u)}${nextprev(u,p,pages)}${foot(u)}</article>
${outline(u,p,p.heads)}`}
</main></div>${dialogs(u)}</body></html>`
 write(`dist/${isHome?'':p.path+'/'}index.html`,html)
}
// Resolve earlier bookmarks after the course outline changed.
for(const [from,to] of Object.entries({
 'guide/preface':'agents/intro','rl/rewards':'rl/mdp/#concept-2-15',
 'agents/loop':'agents/tools/#concept-1-14','agents/harness':'agents/tools/#concept-1-17',
 'agents/reading':'agents/intro','rl/reading':'rl/ppo','generative/reading':'generative/language',
 'agents/projects':'guide/project','rl/projects':'guide/project','generative/projects':'guide/project'
})){
 const target='../../'+(to.includes('#')?to:to+'/')
 write('dist/'+from+'/index.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>具身智能体</title><meta http-equiv="refresh" content="0;url=${target}"><body><a href="${target}">继续阅读</a></body></html>`)
}
write('dist/404.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>未找到页面 · 具身智能体</title><body style="margin:10vh auto;max-width:36rem;padding:2rem;font:18px/1.9 sans-serif"><h1>未找到这一页</h1><p>章节链接可能已经调整。请从目录查找小节，或在全书搜索中输入关键词。</p><a href="${base}">返回全书目录</a>　<a href="${repo}/issues/new/choose">报告失效链接</a></body></html>`)
write('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>'<url><loc>'+base+(p.path==='index'?'':p.path+'/')+'</loc></url>').join('')}</urlset>`)
console.log(`Built ${pages.length} pages, ${films.length} videos, ${refs.size} references, ${search.length} searchable sections.`)
