import {scores,validISO,weekLabel,dateAt} from './model.mjs'
const $=(s,root=document)=>root.querySelector(s)
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s))
const {root,page,title}=document.documentElement.dataset
const offline=location.protocol==='file:'
const shareURL=offline?$('link[rel="canonical"]').href:location.origin+location.pathname
const q=encodeURIComponent
const key='embodied-agents-guide:'
const cache=new Map()
function load(k,fallback){
  let s
  try{s=localStorage.getItem(key+k)}catch{ s=cache.get(k) }
  try{return s?JSON.parse(s):fallback}catch{return fallback}
}
function keep(k,value){
  cache.set(k,JSON.stringify(value))
  try{localStorage.setItem(key+k,JSON.stringify(value))}catch{/* Private reading remains possible. */}
}
function node(type,text,className){
  const x=document.createElement(type)
  if(text)x.textContent=text
  if(className)x.className=className
  return x
}
let toastTimer
function notify(text){
  clearTimeout(toastTimer)
  $('.toast').textContent=text
  toastTimer=setTimeout(()=>$('.toast').textContent='',2500)
}
async function copy(text,success){
 try{await navigator.clipboard.writeText(text);notify(success)}
 catch{
  const tmp=node('textarea');tmp.value=text;tmp.style.cssText='position:fixed;left:0;top:0;opacity:.001'
  document.body.append(tmp);tmp.select()
  let ok=false
  try{ok=document.execCommand('copy')}catch{}
  tmp.remove()
  if(ok)notify(success)
  else window.prompt('复制这个链接',text)
 }
}
const openers=$$('.navitem')
const keys=new Set(openers.map(a=>a.dataset.key))
const folds=$$('.sidebar details')
const current=$('.navitem.here')
const menuButton=$('#openmenu')
const sidebar=$('.sidebar')
const navmask=$('.navmask')
const compact=matchMedia('(max-width:970px)')
function showInNav(){
 if(!current||!sidebar.clientHeight)return
 const r=current.getBoundingClientRect(),s=sidebar.getBoundingClientRect()
 if(r.bottom>s.bottom-18||r.top<s.top)sidebar.scrollTop+=r.top-s.top-120
}
function menu(open){
 document.body.classList.toggle('menuing',open)
 navmask.hidden=!open
 menuButton.setAttribute('aria-expanded',String(open))
 $('main').inert=open;$('.bar').inert=open
 if(open){$('.menu-close').focus({preventScroll:true});showInNav()}
 else if(compact.matches)menuButton.focus({preventScroll:true})
}
menuButton.onclick=()=>menu(true)
$('.menu-close').onclick=navmask.onclick=()=>menu(false)
compact.addEventListener('change',()=>menu(false))
sidebar.addEventListener('click',e=>{if(e.target.closest('a')&&compact.matches)menu(false)})
const foldAll=$('.foldall')
const foldKey=page==='index'?'cover-folds':'folds'
function updateFolds(){
 const opened=folds.some(s=>s.open)
 foldAll.textContent=opened?'收起':'展开'
 foldAll.setAttribute('aria-expanded',String(opened))
 keep(foldKey,folds.filter(x=>!x.open).map(x=>x.dataset.group))
}
const hiddenGroups=load(foldKey,page==='index'?folds.map(el=>el.dataset.group):[])
folds.forEach(el=>{
 el.open=el.contains(current)||!hiddenGroups.includes(el.dataset.group)
 el.addEventListener('toggle',updateFolds)
})
foldAll.onclick=()=>{const open=!folds.some(s=>s.open);folds.forEach(x=>x.open=open);updateFolds()}
updateFolds();showInNav()
const done=$('.done')
const lessons=openers.filter(a=>$('.navno',a))
const read=new Set(load('read',[]).filter(k=>lessons.some(a=>a.dataset.key===k)))
function paintProgress(){
 lessons.forEach(a=>a.classList.toggle('read',read.has(a.dataset.key)))
 $('[data-progress]').textContent=read.size+' / '+lessons.length
 $('.nav-progress progress').value=read.size
 if(done){
  done.setAttribute('aria-pressed',String(read.has(page)))
  $('span',done).textContent=read.has(page)?'本节已读':'标记为已读'
 }
}
paintProgress()
if(done){
 keep('last',page)
 done.onclick=()=>{if(read.has(page))read.delete(page);else read.add(page);keep('read',[...read]);paintProgress();notify('本机进度已更新')}
}else if(page==='index'){
 const last=load('last','')
 const a=lessons.find(x=>x.dataset.key===last)
 if(a){
   const entry=$('[data-resume]')
   entry.href=a.href
   $('span',entry).textContent='继续阅读 '+$('.navno',a).textContent
 }
}
$('.printbtn')?.addEventListener('click',()=>window.print())
const toc=$$('.outline nav a').map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(x=>x[1])
const points=$$('article :is(h2,h3)[id],article figure[id],.term-row[id],.lab[id],.entry[id]')
$$('.handheld .local-link').forEach(a=>a.addEventListener('click',()=>{$('.handheld').open=false}))
const line=$('.reading-line')
let queued=false,currentAnchor=''
function updateScroll(){
 queued=false
 if(page==='index')return
 const max=document.documentElement.scrollHeight-innerHeight
 const top=scrollY
 line.style.width=Math.max(0,Math.min(100,max?100*top/max:0))+'%'
 const last=els=>els.filter(el=>el.getClientRects().length&&el.getBoundingClientRect().top<135).at(-1)
 const active=last(toc.map(x=>x[1]))
 toc.forEach(([a,h])=>a.classList.toggle('active',h===active))
 const id=last(points)?.id||''
 if(currentAnchor===id)return
 currentAnchor=id
 $$('[data-ask]').forEach(a=>{
  const u=new URL(a.href)
  u.searchParams.set('body','阅读位置　'+shareURL+(id?'#'+id:'')+'\n\n我想问的是……')
  a.href=u.href
 })
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll)}},{passive:true})
addEventListener('resize',updateScroll)
addEventListener('pageshow',updateScroll)
updateScroll()
$$('.permalink').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 copy(shareURL+a.hash,'已复制小节链接')
}))
/* Date sharing and week-level progress are separate from individual reading history. */
const qs=new URLSearchParams(location.search)
const incoming=qs.get('start')
const saved=load('start','')
let start=validISO(incoming)?incoming:(validISO(saved)?saved:'')
if(validISO(incoming))keep('start',incoming)
const clock=new Date()
const today=[clock.getFullYear(),String(clock.getMonth()+1).padStart(2,'0'),String(clock.getDate()).padStart(2,'0')].join('-')
const input=$('#start')
const checkboxes=$$('.complete-week input')
const weeks=new Set(load('weeks',[]).filter(w=>Number.isInteger(w)&&w>=1&&w<=12))
function plan(){
 $$('[data-lessondates]').forEach(span=>{
   const [first,end]=span.dataset.lessondates.split('–').map(Number)
   span.textContent=start?' · '+weekLabel(start,first,end):''
 })
 if(!input)return
 input.value=start
 $('#calclear').hidden=!start
 $('#calhint').textContent=start?
   '共十二周，从 '+start+' 至 '+dateAt(start,83)+'。分享链接只携带起始日期。':
   '可任选起始日，生成每周日期。分享链接只携带日期，不含个人进度。'
 let currentWeek=0
 for(let w=1;w<=12;w++){
  const isCurrent=start&&today>=dateAt(start,(w-1)*7)&&today<=dateAt(start,w*7-1)
  if(isCurrent)currentWeek=w
  const el=$('[data-goto="'+w+'"]')
  el.classList.toggle('complete',weeks.has(w))
  el.classList.toggle('current',Boolean(isCurrent))
  el.title='第 '+w+' 周'+(start?'　'+weekLabel(start,w):'')+(weeks.has(w)?'　已完成':'')
  if(isCurrent)el.setAttribute('aria-current','date');else el.removeAttribute('aria-current')
  const week=$('#week-'+w).parentElement
  week.classList.toggle('current',Boolean(isCurrent))
  $('[data-date]',week).textContent=start?weekLabel(start,w):''
  checkboxes[w-1].checked=weeks.has(w)
 }
 $('#calstatus').textContent='已完成 '+weeks.size+' / 12 周'
 const jump=$('#weekjump')
 const next=currentWeek||checkboxes.findIndex(c=>!c.checked)+1||12
 jump.href='#week-'+next
 jump.textContent=(currentWeek?'本周 · ':'查看')+'第 '+next+' 周 →'
}
if(input){
 function changeStart(s){
  start=validISO(s)?s:''
  keep('start',start)
  const now=new URL(location.href)
  if(start)now.searchParams.set('start',start);else now.searchParams.delete('start')
  if(!offline)history.replaceState(null,'',now)
  plan()
 }
 input.addEventListener('change',()=>{
  if(input.value&&!validISO(input.value)){input.reportValidity();return}
  changeStart(input.value)
 })
 $('#calclear').onclick=()=>changeStart('')
 $('#calcopy').onclick=()=>{
  if(!input.reportValidity())return
  if(input.value!==start)changeStart(input.value)
  const u=new URL(shareURL)
  if(start)u.searchParams.set('start',start)
  copy(u.href,start?'已复制含起始日的计划链接':'已复制十二周计划链接')
 }
 checkboxes.forEach(box=>box.addEventListener('change',()=>{
  if(box.checked)weeks.add(+box.value);else weeks.delete(+box.value)
  keep('weeks',[...weeks]);plan()
 }))
}
plan()
/* In-place demonstrations. */
$$('.lab').forEach(el=>{
 const sliders=$$('input',el)
 function recalc(){
   const values=Object.fromEntries(sliders.map(t=>[t.name,Number(t.value)]))
   const result=scores(el.id,values)
   sliders.forEach(t=>{t.nextElementSibling.textContent=t.name==='weight'?t.value+'%':Number(t.value).toFixed(t.step==='1'?0:t.step==='0.1'?1:2)})
   $$('.pair>div',el).forEach((x,i)=>{
      const val=result.values[i]
      $('i',x).style.width=(100*val)+'%'
      $('b',x).textContent=['softmax','entropy'].includes(el.id)?(100*val).toFixed(1)+'%':val.toFixed(3)
   })
   if(el.id==='clip'){
    $$('.clip-point',el).forEach((pt,i)=>{
     pt.setAttribute('cx',20+250*(values.ratio-.6))
     pt.setAttribute('cy',60-110*(result.values[i]-(i?-1:1)))
     $$('.clip-value',el)[i].textContent=result.values[i].toFixed(2)
    })
   }
   if(el.id==='group'){
    $$('.samples>div',el).forEach((item,i)=>{
     const good=i<values.correct,adv=result.values[i]
     $('b',item).textContent=good?'正确 · 1 分':'错误 · 0 分'
     $('span',item).textContent='优势 '+(adv>0?'+':'')+adv.toFixed(2)
     item.classList.toggle('correct',good)
    })
   }
   if(el.id==='blend'){
    $('.mix-path',el).setAttribute('d',`M20 79 C100 ${result.y} 380 ${result.y} 460 79`)
    $('.spot',el).setAttribute('cy',result.mid)
    el.classList.toggle('clash',result.collision)
   }
   $('.lab-answer',el).textContent=result.message
 }
 sliders.forEach(s=>s.addEventListener('input',recalc))
 $('.labreset',el).onclick=()=>{sliders.forEach(s=>s.value=s.defaultValue);recalc()}
 recalc()
})
$$('.movie').forEach(el=>{
 const clip=$('video',el)
 const cues=$$('.cue',el)
 function activate(){
   const a=cues.filter(c=>Number(c.dataset.time)<=clip.currentTime+.02).at(-1)
   cues.forEach(c=>c.classList.toggle('active',a===c))
 }
 clip.addEventListener('timeupdate',activate)
 clip.addEventListener('play',()=>$$('video').forEach(v=>{if(v!==clip)v.pause()}))
 clip.addEventListener('error',()=>notify('请尝试下方的 MP4 链接'))
 cues.forEach(c=>c.onclick=()=>{
   clip.pause()
   const seek=()=>{clip.currentTime=Number(c.dataset.time);activate()}
   if(clip.readyState>0)seek()
   else {clip.addEventListener('loadedmetadata',seek,{once:true});clip.load()}
   if(clip.getBoundingClientRect().top<50)clip.scrollIntoView({block:'start'})
 })
})
// A brief network failure should not leave a blank case study or lecture page.
// Never replace a newer slide if the student has moved on during the delay.
if(!offline){
 const pictures='.study-figure img,.deck-img img,#viewer img.enlargeable'
 const retried=new WeakMap()
 function retryPicture(img){
  if(!(img instanceof HTMLImageElement)||!img.matches(pictures)||!img.complete||img.naturalWidth)return
  const src=img.getAttribute('src')
  if(!src||retried.get(img)===src)return
  retried.set(img,src)
  setTimeout(()=>{
   if(img.isConnected&&img.getAttribute('src')===src&&img.complete&&!img.naturalWidth)img.src=src
  },650)
 }
 document.addEventListener('error',e=>retryPicture(e.target),true)
 document.addEventListener('load',e=>retried.delete(e.target),true)
 $$(pictures).forEach(retryPicture)
}
/* Dialog close and accessible copy of a textbook figure. */
$$('dialog').forEach(d=>{
 $('.dismiss',d).onclick=()=>d.close()
 d.addEventListener('click',e=>{
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 })
})
$$('.image-open').forEach(btn=>btn.onclick=()=>{
 const img=$('img',btn).cloneNode()
 img.loading='eager'
 const origin=$('figcaption',btn.closest('figure'))
 const cap=node('p',origin?.textContent||img.alt)
 if(origin?.querySelector('.figure-link')){
  const copy=origin.cloneNode(true)
  const src=copy.querySelector('.figure-link')
  src.prepend('查看来源　')
  cap.replaceChildren(...copy.childNodes)
 }
 img.title='点击切换原尺寸与适应窗口'
 img.classList.add('enlargeable')
 img.onclick=()=>img.classList.toggle('full-resolution')
 $('.view-content').replaceChildren(img,cap)
 $('#viewer').showModal()
})
// A shared source has many mentions. Let the reader return to the exact one.
$$('a.cite').forEach(a=>a.addEventListener('click',()=>{
 const back=$('#r'+a.dataset.ref+' .goto-ref')
 if(back)back.href='#'+a.id
}))
const resource=$('input[name=resource]')
if(resource){
 const types=$$('[data-filter]')
 const rows=$$('.allrefs .entry')
 let type='全部'
 function filter(){
   const term=resource.value.trim().toLocaleLowerCase()
   let count=0
   rows.forEach(el=>{
     const number=/^\[?\d+\]?$/.test(term)
     const ok=(type==='全部'||el.dataset.type===type)&&
        (number?Number(term.replace(/\D/g,''))===Number(el.id.slice(1)):el.textContent.toLocaleLowerCase().includes(term))
     el.hidden=!ok
     if(ok)count++
   })
   $('.results').textContent=count?'共 '+count+' 项资料':'没有找到匹配资料。可试试作者、课程号或标题。'
   types.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===type)))
 }
 types.forEach(btn=>btn.onclick=()=>{type=btn.dataset.filter;filter()})
 resource.addEventListener('input',filter)
 const resetHash=()=>{
   if(!/^#r\d{2,}$/.test(location.hash))return
   type='全部';resource.value='';filter()
   document.getElementById(location.hash.slice(1))?.scrollIntoView()
 }
 addEventListener('hashchange',resetHash)
 if(location.hash)resetHash()
}
/* Shortcuts and local full-text search. No analytics, tracking, or outbound search requests. */
const search=$('#searchbox'),term=$('input',search),results=$('.search-body',search)
let indexPromise
function requestIndex(){
 if(window.bookSearch)return Promise.resolve(window.bookSearch)
 if(indexPromise)return indexPromise
 indexPromise=new Promise((resolve,reject)=>{
  const s=node('script');s.src=root+'assets/search-index.js'
  s.onload=()=>resolve(window.bookSearch);s.onerror=()=>{indexPromise=undefined;reject(Error('Index unavailable'))}
  document.head.append(s)
 })
 return indexPromise
}
function highlight(el,s,word){
 const i=s.toLowerCase().indexOf(word.toLowerCase())
 if(i<0||!word){el.textContent=s;return}
 el.append(document.createTextNode(s.slice(0,i)),node('mark',s.slice(i,i+word.length)),document.createTextNode(s.slice(i+word.length)))
}
let selected=0,rows=[]
function markMatch(i){
 if(!rows.length)return
 selected=(i+rows.length)%rows.length
 rows.forEach((a,j)=>a.classList.toggle('hot',selected===j))
 rows[selected].scrollIntoView({block:'nearest'})
}
function drawSearch(){
 if(!window.bookSearch)return
 const query=term.value.trim().toLowerCase(),words=query.split(/\s+/).filter(Boolean)
 let found
 if(words.length){
  found=window.bookSearch.map(a=>{
    let sc=0
    for(const w of words){
     const j=a.slice(1).findIndex(s=>s.toLowerCase().includes(w))
     if(j===-1)return {a,sc:0}
     sc+=[9,7,2][j]+(j===0&&!a[0].includes('#')?5:0)
     if(a[1].toLowerCase()===w||a[2].toLowerCase()===w)sc+=8
    }
    return {a,sc}
  }).filter(x=>x.sc).sort((a,b)=>b.sc-a.sc).map(x=>x.a)
 }else{
  found=['guide/concepts/','guide/schedule/','agents/intro/','rl/ppo/','generative/vla/','appendix/slides/'].map(u=>window.bookSearch.find(a=>a[0]===u)).filter(Boolean)
 }
 results.replaceChildren()
 if(!found.length){
  rows=[]
  results.append(node('div','没有找到相关内容。试试“重试”“扩散”或“工具调用”。','empty'))
  return
 }
 results.append(node('div',query?`找到 ${found.length} 处${found.length>32?'，显示前 32 处':''}`:'常用页面','prompt'))
 rows=found.slice(0,32).map(([url,label,sub,s])=>{
   const a=node('a','','match');a.href=root+(offline?url.replace(/\/(?=#|$)/,'/index.html'):url)
   const main=node('span')
   highlight(main,label+(sub?'　·　'+sub:''),words[0]||'')
   a.append(main)
   if(query&&s){
     const w=words.find(w=>s.toLowerCase().includes(w))||''
     const i=Math.max(0,s.toLowerCase().indexOf(w)-20)
     const context=node('small')
     highlight(context,(i?'…':'')+s.slice(i,i+67)+(s.length>i+67?'…':''),w)
     a.append(context)
   }
   a.onclick=()=>search.close()
   results.append(a);return a
 })
 markMatch(0)
 results.scrollTop=0
}
async function openSearch(){
 if(document.body.classList.contains('menuing'))menu(false)
 results.replaceChildren(node('div','正在打开本书索引…','empty'))
 search.showModal();term.focus();term.select()
 try{await requestIndex();drawSearch()}
 catch{results.replaceChildren(node('div','加载失败，请刷新页面重试。','empty'))}
}
$('.search-open').onclick=openSearch
term.addEventListener('input',drawSearch)
term.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();markMatch(selected+(e.key==='ArrowDown'?1:-1))}
 if(e.key==='Enter'&&rows[selected]){e.preventDefault();rows[selected].click()}
})
document.addEventListener('keydown',e=>{
 if(e.isComposing||$('dialog[open]'))return
 if(e.key==='Escape'&&document.body.classList.contains('menuing')){menu(false);return}
 if(e.target.closest('input,textarea,[contenteditable=true],select'))return
 if(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
  e.preventDefault();openSearch()
 }
})
for(const t of $$('.table-wrap table')){
 const heads=$$('thead th',t).map(th=>th.textContent.trim())
 $$('tbody tr',t).forEach(tr=>$$('td',tr).forEach((td,i)=>td.dataset.caption=heads[i]||''))
 t.classList.add('labelled')
}
// Each reader keeps one position in the full PDF. Section and concept links
// differ only in where they land. Turning a page never changes the document.
const deckRoot=$('.deck'),viewer=$('#viewer')
function fallbackBookmark(){
 const m=location.hash.match(/^#lecture-(\d+)-(\d+)(?:-focus)?$/)
 if(!m||document.getElementById(location.hash.slice(1)))return
 const block=$('#concept-'+m[1]+'-'+m[2]+' .reading-pair')
 if(block)requestAnimationFrame(()=>block.scrollIntoView({block:'center'}))
}
fallbackBookmark()
addEventListener('hashchange',fallbackBookmark)
if(deckRoot){
 const catalog=JSON.parse(deckRoot.dataset.catalog),places=JSON.parse(deckRoot.dataset.ranges)
 const shelf=deckRoot.closest('#course-preview')
 const volumes=$$('[data-volume]')
 let key=deckRoot.dataset.initial,pos=places[0]?.a||1
 function toggleShelf(open){
  if(!shelf)return
  shelf.hidden=!open
  for(const a of volumes)a.setAttribute('aria-expanded',open&&a.dataset.volume===key?'true':'false')
 }
 const pages=s=>'第 '+s.a+(s.a===s.b?'':'–'+s.b)+' 页'
 function preview(d,text){
  const out=$('.page-float',d)
  out.hidden=!text
  out.textContent=text||''
  $('.lecture-note',d).style.visibility=text?'hidden':''
 }
 // Stagger close starts without changing the true width of a chapter.
 const markSizer=new ResizeObserver(entries=>{
  for(const {target:marks,contentRect:{width}} of entries){
   if(!width)continue
   const occupied=[],stops=Array.from(marks.children)
   const total=stops.reduce((sum,bt)=>sum+Number(bt.style.flexGrow),0)
   let at=0
   for(const bt of stops){
    const length=bt.dataset.begin.length*7.6
    const x=Math.max(-4,Math.min(width-length+4,width*at/total-length/2))
    let line=occupied.findIndex(right=>right+4<=x)
    if(line<0)line=occupied.length
    occupied[line]=x+length
    bt.style.setProperty('--offset',x-width*at/total+'px')
    bt.style.setProperty('--tier',line)
    at+=Number(bt.style.flexGrow)
   }
   marks.style.setProperty('--rows',occupied.length)
  }
 })
 function sectionRail(d,info,current){
  const rail=$('.rail-sections',d),marks=$('.page-marks',d)
  if(rail.dataset.key!==key){
   rail.dataset.key=key
   rail.replaceChildren()
   marks.replaceChildren()
   for(const s of info.sections){
    const part=node('i'),bt=node('button')
    const label=pages(s)+'　'+s.title
    bt.type='button'
    bt.dataset.begin=s.a
    bt.setAttribute('aria-label',label)
    bt.append(node('span',String(s.a)))
    const width=s.b-s.a+1-(s.a===1 ? .5 : 0)-(s.b===info.count ? .5 : 0)
    for(const el of [part,bt]){
     el.style.flexGrow=Math.max(width,.5)
     if(s.related.length)el.classList.add('relevant')
    }
    rail.append(part)
    marks.append(bt)
   }
   markSizer.unobserve(marks)
   markSizer.observe(marks)
  }
  for(let i=0;i<info.sections.length;i++){
   const active=info.sections[i]===current
   rail.children[i].classList.toggle('here',active)
   marks.children[i].setAttribute('aria-current',active?'location':'false')
  }
 }
 function show(d){
  const info=catalog[key],url=info.source||d.dataset.dir+info.file
  const img=$('img',d),current=info.sections.find(s=>s.a<=pos&&pos<=s.b)
  const title=info.label+' · '+info.zh
  const book=$('.book-choice',d)
  if(book)book.value=key
  const chooser=$('.part-choice',d)
  if(chooser.dataset.key!==key){
   chooser.replaceChildren(...info.sections.map(s=>new Option(pages(s)+'　'+s.title,s.a)))
   chooser.dataset.key=key
  }
  chooser.value=String(current.a)
  for(const map of $$('.section-map',d)){
   const selected=map.dataset.book===key
   map.dataset.current=String(selected)
   $('.jump-lecture',map)?.setAttribute('aria-current',selected?'true':'false')
   for(const row of $$('.section-line',map)){
    const here=selected&&Number(row.dataset.at)===current.a
    row.classList.toggle('is-here',here)
   }
   for(const bt of $$('[data-for-concept]',map)){
    const point=places.find(p=>p.number===bt.dataset.forConcept)
    bt.setAttribute('aria-current',selected&&pos===point.focus?'page':'false')
   }
  }
  const file=d.dataset.dir+info.file.replace('.pdf','/')+String(pos).padStart(3,'0')+'.webp'
  if(img.getAttribute('src')!==file)img.src=file
  img.style.aspectRatio=info.ratio||16/9
  img.alt=title+' · 第 '+pos+' 页'
  $('.deck-bar strong',d).textContent=title
  const r=$('.current-range',d)
  r.textContent=(info.author||'戴恩炎')+'　·　PDF 共 '+info.count+' 页，封面计为第 1 页'
  sectionRail(d,info,current)
  const slider=$('.page-slider',d)
  slider.max=info.count
  slider.value=pos
  slider.setAttribute('aria-valuetext','第 '+pos+' 页，共 '+info.count+' 页，'+current.title)
  preview(d,'')
  const input=$('.page-counter input',d)
  input.max=info.count;input.value=pos
  $('.page-counter span',d).textContent=info.count
  $('[data-turn="-1"]',d).disabled=pos===1
  $('[data-turn="1"]',d).disabled=pos===info.count
  $('.get-pdf',d).href=url
  $('.get-pdf span',d).textContent='（'+info.count+' 页）'
  $$('.open-pdf,.deck-img',d).forEach(a=>a.href=url+'#page='+pos)
  const note=$('.lecture-note',d)
  const footer=info.footerRuns?.find(([a,b])=>a<=pos&&pos<=b)
  const printed=footer?'（原页脚 '+(footer[2]+pos-footer[0])+'）':''
  note.replaceChildren(node('span','PDF 第 '+pos+' 页'+printed))
  const hits=current.related.filter(c=>c.focus===pos)
  note.append(node('span',current.title))
  for(const t of hits){
   const a=node('a',t.number+' '+t.name)
   a.href=(t.path===page?'':root+t.path+'/'+(offline?'index.html':''))+'#concept-'+t.number.replace('.','-')
   a.title='阅读概念 '+t.number+' '+t.name
   if(d!==deckRoot)a.onclick=()=>viewer.close()
   note.append(a)
  }
 }
 function go(n,bookmark=true){
  pos=Math.min(Math.max(Math.round(n)||1,1),catalog[key].count)
  if(bookmark)rememberPage()
  show(deckRoot)
  const modal=$('.deck',viewer)
  if(modal)show(modal)
 }
 function rememberPage(){
  const hash='#slides-'+key+'-p'+pos
  if(!offline&&location.hash!==hash)history.replaceState(history.state,'',hash)
 }
 function bind(d){
  let finger
  $$('[data-turn]',d).forEach(b=>b.onclick=()=>go(pos+Number(b.dataset.turn)))
  const slider=$('.page-slider',d)
  const marks=$('.page-marks',d)
  markSizer.observe(marks)
  const restore=()=>preview(d,'')
  function hint(evt){
   const trigger=evt.target.closest('button[data-begin]')
   if(trigger)preview(d,trigger.getAttribute('aria-label'))
  }
  marks.onmouseover=marks.onfocusin=hint
  marks.onmouseleave=marks.onfocusout=restore
  marks.onclick=e=>{
   const bt=e.target.closest('[data-begin]')
   if(bt)go(Number(bt.dataset.begin))
  }
  slider.onpointermove=e=>{
   if(e.pointerType!=='mouse'||e.buttons||slider.classList.contains('dragging'))return
   const rect=marks.getBoundingClientRect()
   const info=catalog[key]
   const page=1+Math.round(Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))*(info.count-1))
   const part=info.sections.find(s=>s.a<=page&&page<=s.b)
   preview(d,'第 '+page+' 页　'+part.title+'（'+pages(part)+'）')
  }
  slider.onpointerleave=restore
  // Scrubbing can fire more history updates than mobile browsers permit.
  slider.oninput=()=>go(Number(slider.value),false)
  slider.onchange=rememberPage
  slider.onpointerdown=()=>{restore();slider.classList.add('dragging')}
  const released=()=>slider.classList.remove('dragging')
  slider.addEventListener('pointerup',released)
  slider.addEventListener('pointercancel',released)
  slider.addEventListener('lostpointercapture',released)
  slider.addEventListener('blur',released)
  const input=$('.page-counter input',d)
  input.onchange=()=>go(input.value||pos)
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur()}}
  function revealPage(){
   const pic=$('.deck-img',d)
   if(d===deckRoot&&pic.getBoundingClientRect().top<40)d.closest(".lecture-reader").scrollIntoView({block:'start'})
  }
  $('[data-cover]',d).onclick=()=>{go(1);revealPage()}
  $$('[data-for-concept]',d).forEach(btn=>btn.onclick=()=>{
   const n=btn.dataset.forConcept
   selectLesson(n,true);revealPage()
   if(!offline)history.replaceState(history.state,'','#lecture-'+n.replace('.','-')+'-focus')
  })
  function switchLecture(next){
   key=next
   go(places.find(p=>p.key===key).a)
   revealPage()
  }
  for(const btn of $$('[data-jump-lecture]',d))btn.onclick=()=>switchLecture(btn.dataset.jumpLecture)
  const book=$('.book-choice',d)
  if(book)book.onchange=e=>switchLecture(e.target.value)
  $('.part-choice',d).onchange=e=>{go(Number(e.target.value));revealPage()}
  const pic=$('.deck-img',d)
  pic.addEventListener('touchstart',e=>{finger=e.touches.length===1?e.touches[0]:null},{passive:true})
  pic.addEventListener('touchend',e=>{
   if(!finger)return
   const dx=finger.clientX-e.changedTouches[0].clientX
   if(Math.abs(dx)>44&&Math.abs(dx)>1.6*Math.abs(finger.clientY-e.changedTouches[0].clientY))go(pos+(dx>0?1:-1))
   finger=null
  },{passive:true})
  d.onkeydown=e=>{
    if(e.target.closest('select,input')||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault();e.stopPropagation();go(pos+(e.key==='ArrowLeft'?-1:1))
  }
 }
 function enlarge(e){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const modal=deckRoot.cloneNode(true)
  $('img',modal).loading='eager'
  $('.deck-img',modal).onclick=e=>{e.preventDefault();modal.classList.toggle('zoomed')}
  bind(modal)
  $('.view-content',viewer).replaceChildren(modal)
  show(modal)
  viewer.showModal()
  $('.deck-img',modal).focus({preventScroll:true})
 }
 function selectLesson(number,focus=false){
  const hit=places.find(loc=>loc.number===number)
  if(!hit)return false
  key=hit.key;go(focus?hit.focus:hit.a,false)
  return true
 }
 function followLesson(){
  const hash=location.hash.match(/^#lecture-(\d+)-(\d+)(-focus)?$/)
  if(hash)selectLesson(hash[1]+'.'+hash[2],!!hash[3])
  const page=location.hash.match(/^#slides-((?:cs)?\d+|T)-p(\d+)$/)
  if(page&&catalog[page[1]]){
   key=page[1];toggleShelf(true);go(Number(page[2]),false)
   const top=shelf||deckRoot.closest(".lecture-reader")
   requestAnimationFrame(()=>top.scrollIntoView({block:'start'}))
  }else if(shelf)toggleShelf(false)
 }
 if(shelf){
  for(const button of volumes)button.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   if(button.hash===location.hash)followLesson()
  })
  $('[data-hide-volume]',shelf).onclick=()=>{
   toggleShelf(false)
   if(!offline)history.replaceState(history.state,'',location.pathname+location.search)
   const chosen=volumes.find(a=>a.dataset.volume===key)
   chosen.focus({preventScroll:true})
   chosen.scrollIntoView({block:'center'})
  }
 }
 bind(deckRoot)
 show(deckRoot)
 followLesson()
 addEventListener('hashchange',followLesson)
 $$('a[data-lesson]').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  selectLesson(a.dataset.lesson,!!a.dataset.start)
  const button=$('[data-for-concept="'+a.dataset.lesson+'"]',deckRoot)
  button.focus({preventScroll:true})
 }))
 $('.deck-img',deckRoot).onclick=enlarge
 viewer.addEventListener('close',()=>{
  const marks=$('.page-marks',viewer)
  if(marks)markSizer.unobserve(marks)
  $('.view-content',viewer).replaceChildren()
 })
 viewer.addEventListener('keydown',e=>{
   if(!$('.deck',viewer)||e.target.closest('select,input')||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();go(pos+(e.key==='ArrowLeft'?-1:1))
 })
}
const trial=$('.boundary')
if(trial)$$('[data-compare]',trial).forEach(b=>b.onclick=()=>{
 const inclusive=b.dataset.compare==='inclusive'
 $$('[data-compare]',trial).forEach(other=>other.setAttribute('aria-pressed',String(b===other)))
 const line=$$('g',trial)[1]
 $('circle',line).setAttribute('fill',inclusive?'#255d85':'white')
 $('circle',line).setAttribute('stroke',inclusive?'#255d85':'#ac562d')
 const response=$$('text',line)[1]
 response.textContent=inclusive?'停止 ✓':'前进 ×'
 response.setAttribute('fill',inclusive?'#255d85':'#ac562d')
 $('figcaption b',trial).textContent=(inclusive?'3':'2')+' / 3 通过'
 $('figcaption span',trial).textContent=inclusive?'这三个输入都符合要求。还应检查哪些距离？':'恰好 1 厘米时仍前进，检查是否漏掉了等号。'
})
/* Course links and search may point into collapsed supplementary details. */
function revealAnchor(){
 const el=document.getElementById(location.hash.slice(1))
 if(!el)return
 const hidden=el.closest('details:not([open])')
 if(hidden){hidden.open=true;el.scrollIntoView({block:'start'})}
}
addEventListener('hashchange',revealAnchor)
revealAnchor()

const checks=$$('[data-master]')
if(checks.length){
 const ticked=new Set(load('mastered',[]))
 const remaining=$('#remaining')
 function paintChecks(){
  checks.forEach(el=>{
   el.checked=ticked.has(el.dataset.master)
   const row=el.closest('.term-row,.map-term')
   row.classList.toggle('mastered',el.checked)
   if(remaining)row.hidden=remaining.checked&&el.checked
  })
  if(!remaining)return
  const core=$$('.map-term[data-core="true"] input')
  $('[data-concept-progress]').textContent=`已掌握 ${core.filter(el=>el.checked).length} / ${core.length} 个必懂概念`
  $$('.map-unit').forEach(section=>{
   const all=$$('input',section)
   const label=$('.map-count',section)
   const required=$$('.map-term[data-core="true"] input',section)
   const shown=required.length?required:all
   label.textContent=`${required.length?'必懂':'选读'} ${shown.filter(el=>el.checked).length} / ${shown.length}`
   const supp=$('details',section)
   if(supp)supp.hidden=remaining.checked&&!$('.map-term:not([hidden])',supp)
   section.hidden=remaining.checked&&all.every(el=>el.checked)
  })
 }
 checks.forEach(el=>el.addEventListener('change',()=>{
  if(el.checked)ticked.add(el.dataset.master);else ticked.delete(el.dataset.master)
  keep('mastered',[...ticked]);paintChecks()
 }))
 remaining?.addEventListener('change',paintChecks)
 addEventListener('pageshow',()=>{
  const state=load('mastered',[]);ticked.clear();state.forEach(k=>ticked.add(k));paintChecks()
 })
 paintChecks()
}
/* Local four-cell task. A tool observes only when explicitly invoked. */
const bench=$('#tools.tool-demo')
if(bench){
 const feed=$('.returns',bench),status=$('.lab-answer',bench)
 let grip,water,known,success,calls
 function draw(){
  $$('.bench>div',bench).forEach((cell,i)=>{
   $('.hand',cell).hidden=grip!==i+1
   $('.bottle',cell).hidden=water!==i+1
  })
  $$('[data-op]',bench).forEach(b=>b.disabled=b.dataset.op!=='reset'&&(success||(b.dataset.op==='move'&&known===null)))
 }
 function reset(){
  grip=1;water=2;known=null;success=false;calls=0
  status.textContent='先定位，再移动夹爪。试试在移动和抓取之间挪走水瓶。'
  feed.replaceChildren();draw()
 }
 function invoke(op){
  if(op==='reset'){reset();return}
  if(success)return
  let code='',result=''
  if(op==='locate'){
   known=water;code='locate("水瓶")';result=`水瓶在第 ${known} 格。`
  }else if(op==='move'&&known!==null){
   grip=known;code=`move(${known})`;result=`夹爪已到第 ${grip} 格。`
  }else if(op==='grasp'){
   code='grasp()';success=water===grip
   result=success?'水瓶随夹爪抬起，抓取成功。':'抓空了。夹爪没有拿到水瓶。'
  }else if(op==='shift'){
   water=water===2?4:2;code='外部干扰';result='有人挪动了水瓶。之前的定位记录没有更新。'
  }else return
  if(op!=='shift')calls++
  const li=node('li');li.append(node('code',code),document.createTextNode('　'+result));feed.append(li)
  feed.scrollTop=feed.scrollHeight
  status.textContent=success?`任务完成，共调用工具 ${calls} 次。试试换一种顺序。`:`调用 ${calls} 次　·　最近定位　${known===null?'未知':'第 '+known+' 格'}　·　夹爪　第 ${grip} 格`
  draw()
 }
 $$('[data-op]',bench).forEach(b=>b.onclick=()=>invoke(b.dataset.op))
 reset()
}
