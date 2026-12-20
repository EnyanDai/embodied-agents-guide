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
function updateFolds(){
 const opened=folds.some(s=>s.open)
 foldAll.textContent=opened?'收起':'展开'
 foldAll.setAttribute('aria-expanded',String(opened))
 keep('folds',folds.filter(x=>!x.open).map(x=>x.dataset.group))
}
const hiddenGroups=load('folds',[])
folds.forEach(el=>{
 if(!el.contains(current)&&hiddenGroups.includes(el.dataset.group))el.open=false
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
 const cap=node('p',$('figcaption',btn.closest('figure'))?.textContent||img.alt)
 $('.view-content').replaceChildren(img,cap)
 $('#viewer').showModal()
})
/* Click on an in-text number to see its precise lecture, section or figure. */
const refbox=$('#referencebox')
$$('a.cite').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 const id=a.dataset.ref
 const orig=document.getElementById('r'+id)
 if(!orig)return
 e.preventDefault()
 const content=$('.ref-text',orig).cloneNode(true)
 const dest=$('.ref-title',content)
 const type=$('.type',content)
 const kind=type.textContent.trim()
 type.prepend(document.createTextNode(a.textContent+'　'))
 const direct=node('a',kind.endsWith('录像')?'播放录像':kind.endsWith('慕课')?'前往慕课':kind==='讲义'?'打开讲义':kind==='论文'?'阅读论文':'打开原文','primary')
 direct.href=dest.href;direct.target='_blank';direct.rel='noopener noreferrer'
 direct.append($('svg',dest).cloneNode(true))
 const bar=node('div',null,'refbuttons')
 bar.append(direct,$('.goto-ref',content))
 content.append(bar)
 $('.ref-body').replaceChildren(content)
 refbox.showModal()
})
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
   $('.results').textContent=count?'共 '+count+' 项资料':'没有找到匹配资料。可试试名称、课程号或编号。'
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
  found=['guide/concepts/','guide/schedule/','agents/intro/','rl/reading/','generative/vla/','appendix/slides/'].map(u=>window.bookSearch.find(a=>a[0]===u)).filter(Boolean)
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
/* A course page can open from the chapter, a concept or the deck controls. */
const deckRoot=$('.deck'),viewer=$('#viewer')
if(deckRoot){
 const pages=JSON.parse(deckRoot.dataset.pages)
 let index=0,touch=null
 const modalDeck=()=>$('.deck',viewer)
 function drawDeck(d){
  const entry=pages[index],url=deckRoot.dataset.dir+entry.file
  const img=$('.deck-img img',d)
  img.alt=entry.name
  img.src=url
  $$('.deck-img,.deck-full',d).forEach(a=>a.href=url)
  $('.deck-page',d).textContent=`第 ${entry.week} 周 · 第 ${entry.page} 页`
  $('.deck-topic',d).textContent=entry.name
  if(pages.length>1){
   $('.deck-count',d).textContent=`${index+1} / ${pages.length}`
   $$('[data-turn]',d).forEach(b=>b.disabled=index+Number(b.dataset.turn)<0||index+Number(b.dataset.turn)>=pages.length)
  }
 }
 function turn(n){
  if(n<0||n>=pages.length)return
  index=n
  drawDeck(deckRoot)
  const d=modalDeck()
  if(d)drawDeck(d)
 }
 function bindDeck(d){
  $$('[data-turn]',d).forEach(b=>b.onclick=()=>turn(index+Number(b.dataset.turn)))
  d.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key)||viewer.open)return
   e.preventDefault()
   turn(index+(e.key==='ArrowRight'?1:-1))
  }
  const cover=$('.deck-img',d)
  cover.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
  cover.addEventListener('touchend',e=>{
   if(!touch)return
   const p=e.changedTouches[0],dx=p.clientX-touch.clientX,dy=p.clientY-touch.clientY
   if(Math.abs(dx)>50&&Math.abs(dx)>1.8*Math.abs(dy))turn(index+(dx<0?1:-1))
   touch=null
  },{passive:true})
 }
 function enlarge(e,n){
  if(e.metaKey||e.ctrlKey||e.shiftKey||n<0)return
  e.preventDefault()
  turn(n)
  const copy=deckRoot.cloneNode(true)
  copy.removeAttribute('id')
  const link=$('.deck-img',copy)
  link.removeAttribute('aria-haspopup')
  link.setAttribute('aria-label','新窗口打开课件原图')
  $('img',link).loading='eager'
  $('.view-content',viewer).replaceChildren(copy)
  viewer.setAttribute('aria-label','AIAA5032 课件放大查看')
  bindDeck(copy)
  viewer.showModal()
 }
 viewer.addEventListener('keydown',e=>{
  if(!modalDeck()||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  turn(index+(e.key==='ArrowRight'?1:-1))
 })
 viewer.addEventListener('close',()=>{
  viewer.setAttribute('aria-label','图版放大查看')
  $('.view-content',viewer).replaceChildren()
 })
 bindDeck(deckRoot)
 $('.deck-img',deckRoot).onclick=e=>enlarge(e,index)
 $$('.term-slide').forEach(a=>a.onclick=e=>enlarge(e,pages.findIndex(p=>p.file===a.dataset.slide)))
}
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
