import {lessonId,resourceLinks} from './study.mjs'
import {esc,icon,external,repo} from './ui.mjs'
import {recap,termId} from './learning.mjs'

// Page numbers always refer to physical pages in the distributed PDF, cover = 1.
// Lecture identifiers are weeks. T is the supplementary Tool Use lecture.
// Public courses provide a separate catalog and their own file URLs.
export const lectureLabel=key=>key==='T'?'工具与技能':'第 '+key+' 周'
const dir='media/aiaa5032/'
const fmt=(a,b)=>a+'–'+b+' 页'
export function concept(t,body,caption,ctx,inline,first){
 const {env}=ctx, id=termId(t), title='概念 '+t.number+'　'+t.name
 const en=(t.en===t.name||t.name.includes('（'+t.en+'）'))?'':`<span lang="en" class="term-en">${esc(t.en)}</span>`
 env.term=t.number;env.occurrence={}
 const diagram=env.u+'media/concepts/'+t.number+'.svg'
 const html=`${first?'<span class="concepts-start" id="concepts"></span>':''}<section class="term-row" id="${id}" aria-labelledby="${id}-name">
 <div class="term-top"><a class="term-no" href="#${id}">概念 ${t.number}</a><strong id="${id}-name">${esc(t.name)}</strong>${en}${t.extra?'<small class="optional-term">选读</small>':''}${recap(t)}</div>
 <div class="term-main"><p>${inline(body)}</p>
 ${caption?`<figure class="concept-art"><button type="button" class="image-open" aria-label="放大图解　${esc(title)}"><img width="400" height="216" alt="${esc(caption)}" loading="lazy" src="${diagram}"></button><figcaption>${esc(caption)} <a class="art-src" href="${repo}/blob/main/scripts/fig-${t.number[0]==='2'?'rl':'gen'}.mjs"${external} aria-label="查看图解源文件">图源 ${icon('out',11)}</a></figcaption></figure>`:''} </div>
 ${resourceLinks(t,env)}
 </section>`
 delete env.term;delete env.occurrence
 return html
}
function lectureList(items,catalog,ranges){
 const places=[]
 const grouped={}
 for(const t of items||[]){
  for(const [key,a,b,title,tag] of ranges[t.number]){
   if(!catalog[key])continue
   const r={key,a,b,title,tag:tag||'',name:t.name,number:t.number}
   places.push(r)
   ;(grouped[t.number]??=[]).push(r)
  }
 }
 const options=Object.entries(grouped).map(([term,list])=>`<optgroup label="${esc('概念 '+term+'　'+list[0].name)}">${list.map(q=>`<option value="${places.indexOf(q)}">${esc(term+'　'+lectureLabel(q.key)+' '+fmt(q.a,q.b)+'　'+(q.tag?q.tag+' · ':'')+q.title)}</option>`).join('')}</optgroup>`).join('')
 return {places,options}
}
export function deck(items,catalog,ranges,u,byConcept=false){
 const {places,options}=lectureList(items,catalog,ranges)
 const start=byConcept?{...places[0],a:1}:places[0]||{key:'4',a:1}
 const initial=catalog[start.key],folder=u+(initial.school?'media/lectures/':dir)
 const first=initial.source||folder+initial.file,thumb=folder+initial.file.replace('.pdf','/')+String(start.a).padStart(3,'0')+'.webp'
 const ptitle=(initial.school||'AIAA5032 '+lectureLabel(start.key))+' · '+initial.zh
 const heading='推荐课件'
 const targets=byConcept?items.map(t=>`<span id="${lessonId(t.number)}" class="lesson-target"></span><span id="${lessonId(t.number)}-focus" class="lesson-target"></span>`).join(''):''
 const controls=byConcept?`<div class="concept-tabs" role="group" aria-label="按概念选择课件">${items.map((t,i)=>`<button type="button" aria-pressed="${!i}" data-for-concept="${t.number}"><span>${t.number}</span> ${esc(t.name)}</button>`).join('')}</div>`:` <div class="lecture-control">
 <label>课件<select class="book-choice">${Object.entries(catalog).map(([key,item])=>`<option value="${key}"${key===start.key?' selected':''}>${esc(lectureLabel(key)+'　'+item.zh+'（'+item.count+' 页）')}</option>`).join('')}</select></label>
 ${places.length?`<label>本节页段<select class="range-choice"><option value="-1">自由翻阅整份课件</option>${options}</select></label>`:''}
 </div>
`
 return `<section id="slides" class="lecture-reader" aria-label="${heading}">
 ${targets}
 <div class="reading-title"><h2>${heading}</h2>${items?'<a href="'+u+'appendix/slides/">资料索引 '+icon('arrow',15)+'</a>':'<span>10 份 PDF · '+Object.values(catalog).reduce((s,c)=>s+c.count,0).toLocaleString('zh-CN')+' 页</span>'}</div>
 <div class="deck" data-dir="${folder}" data-catalog="${esc(JSON.stringify(catalog))}" data-ranges="${esc(JSON.stringify(places))}">
 ${controls}
 <div class="deck-bar"><strong>${esc(ptitle)}</strong><span class="current-range">${byConcept?esc(initial.author||'戴恩炎')+'　·　全 '+initial.count+' 页':items?fmt(start.a,start.b)+'　'+esc(start.title):'整份课件'}</span></div>
 ${byConcept?`<div class="lesson-jump"><button type="button" data-cover>从头看</button><button type="button" data-focus>第 ${places[0].a}–${places[0].b} 页</button><span>${esc(places[0].title)}</span></div>`:''}
 <a class="deck-img"  aria-label="放大翻阅课件" aria-haspopup="dialog" href="${first}#page=${start.a}"${external}><img loading="lazy" width="1600" height="900" src="${thumb}" style="aspect-ratio:${initial.ratio||16/9}" alt="${esc(ptitle)} · 第 ${start.a} 页"></a>
 <div class="page-track"><span aria-hidden="true"></span><input class="page-slider" type="range" min="1" max="${initial.count}" step="1" value="${start.a}" aria-label="拖动选择课件页码"><output class="page-float" aria-hidden="true"></output></div>
 <div class="deck-nav">
 <div class="deck-actions"><button type="button" data-turn="-1" aria-label="上一页课件"${start.a===1?' disabled':''}>${icon('back',18)}</button><label class="page-counter"><input aria-label="跳到 PDF 页码" type="number" min="1" max="${initial.count}" value="${start.a}"> / <span>${initial.count}</span></label><button type="button" data-turn="1" aria-label="下一页课件">${icon('arrow',18)}</button></div>
 <a class="open-pdf" href="${first}#page=${start.a}"${external}>打开当前页 ${icon('out',13)}</a>
 <a class="get-pdf" href="${first}"${initial.source?external:' download'}>${initial.source?'整讲 PDF':'下载完整 PDF'} <span>（${initial.count} 页）</span></a></div>
 <div class="lecture-note" aria-live="polite">拖动滑块或按 ← → 翻阅整份课件。</div>
 </div></section>`
}
