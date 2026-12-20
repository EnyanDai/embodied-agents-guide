import {lessonId,resourceLinks} from './study.mjs'
import {esc,icon,external,repo} from './ui.mjs'
import {recap,termId} from './learning.mjs'

import {pageLabel} from './lecture-index.mjs'

export function concept(t,body,caption,env,inline,first){
 const id=termId(t), title='概念 '+t.number+'　'+t.name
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
// Keep the download links available without JavaScript. Only one viewer is
// mounted on the index, regardless of how many lectures it contains.
export function library(env){
 const files=Object.entries(env.catalog).filter(([,d])=>!d.school)
 const list=files.map(([key,d])=>{
  const week=key==='T'?'补充':'第 '+key+' 周'
  const text=week+' '+d.zh
  return `<li><a class="browse-volume" data-volume="${key}" href="#slides-${key}-p1" aria-controls="course-preview" aria-expanded="false"><span class="volume-week">${week}</span><span class="volume-name">${esc(d.zh)}</span><small>${d.sections.length} 节 ${icon('down',12)}</small></a><a class="grab-volume" href="${env.u}media/aiaa5032/${d.file}" download="${d.file}" aria-label="下载${esc(text)}整讲 PDF，共 ${d.count} 页">PDF · ${d.count} 页</a></li>`
 }).join('')
 return `<ul class="volume-list">${list}</ul>${deck(null,env)}`
}
// Group direct concept jumps by interval without duplicating the directory.
export function deck(items,env){
 const {ranges,u}=env
 const collection=items===null
 const places=(items||[]).filter(t=>ranges[t.number]).map(t=>({...ranges[t.number],name:t.name}))
 if(!collection&&!places.length)return ''
 const keys=collection?Object.keys(env.catalog).filter(k=>!env.catalog[k].school):[...new Set(places.map(q=>q.key))]
 const catalog=Object.fromEntries(keys.map(key=>[key,env.catalog[key]]))
 const start=places[0]||{key:keys[0],a:1},initial=catalog[start.key]
 const folder=u+(initial.school?'media/lectures/':'media/aiaa5032/')
 const first=initial.source||folder+initial.file,thumb=folder+initial.file.replace('.pdf','/')+String(start.a).padStart(3,'0')+'.webp'
 const ptitle=initial.label+' · '+initial.zh
 const targets=collection?keys.map(key=>catalog[key].sections.map(s=>`<span id="slides-${key}-p${s.a}" class="lesson-target"></span>`).join('')).join(''):places.map(t=>`<span id="${lessonId(t.number)}" class="lesson-target"></span><span id="${lessonId(t.number)}-focus" class="lesson-target"></span>`).join('')
 const books=collection||keys.length===1?'':`<label class="deck-book">选择讲次<select class="book-choice">${keys.map(key=>`<option value="${key}">${esc(catalog[key].label+' · '+catalog[key].zh)}</option>`).join('')}</select></label>`
 const sections=collection?'':[...keys].sort((a,b)=>catalog[a].no-catalog[b].no).map(key=>{
  const file=catalog[key],local=places.filter(p=>p.key===key)
  const rows=file.sections.map(({a})=>{
   const bookmarks=local.filter(p=>p.a===a).sort((x,y)=>x.focus-y.focus)
   if(!bookmarks.length)return ''
   const links=bookmarks.map(q=>`<button type="button" data-for-concept="${q.number}" aria-label="${esc(file.label)} · ${esc(q.name)} 第 ${q.focus} 页" title="${esc(q.note)}"><span>${q.number}</span> ${esc(q.name)} <small>${q.focus} 页</small></button>`).join('')
   return `<div class="section-line" data-at="${a}">${links}</div>`
  }).join('')
  const label=keys.length===1?'':`<button type="button" class="jump-lecture" data-jump-lecture="${key}" aria-label="${esc(file.label+' · '+file.zh)}">第 ${file.no} 讲</button>`
  return `<div class="section-map" role="group" aria-label="${esc(file.label)}，按概念跳到对应页" data-book="${key}" data-current="${key===start.key}">${label}<div class="concept-jumps">${rows}</div></div>`
 }).join('')
 const options=initial.sections.map(({a,b,title})=>`<option value="${a}"${start.a===a?' selected':''}>${pageLabel(a,b)}　${esc(title)}</option>`).join('')
 const heading=collection?'<button type="button" data-hide-volume>收起课件</button>':`<a href="${u}appendix/slides/">资料索引 ${icon('arrow',15)}</a>`
 return `<section ${collection?'id="course-preview" hidden':'id="slides"'} class="lecture-reader" aria-label="${collection?'分节预览':'本节课件'}">
 ${targets}
 <div class="reading-title"><h2>${collection?'分节预览':'本节课件'}</h2>${heading}</div>
 <div class="deck" data-initial="${start.key}" data-dir="${folder}" data-catalog="${esc(JSON.stringify(catalog))}" data-ranges="${esc(JSON.stringify(places))}">
 <div class="deck-bar"><strong>${esc(ptitle)}</strong><span class="current-range">PDF 共 ${initial.count} 页，封面计为第 1 页</span></div>
 <a class="deck-img" aria-label="放大翻阅课件、切换页码与打开 PDF" aria-haspopup="dialog" href="${first}#page=${start.a}"${external}><img loading="lazy" width="1600" height="900" src="${thumb}" style="aspect-ratio:${initial.ratio||16/9}" alt="${esc(ptitle)} · 第 ${start.a} 页"></a>
 <div class="section-scrubber">
 <div class="page-track"><div class="rail-sections" aria-hidden="true"></div><input class="page-slider" type="range" min="1" max="${initial.count}" step="1" value="${start.a}" aria-label="拖动选择课件页码"></div>
 <div class="page-marks" role="group" aria-label="按起始页跳到各节"></div>
 <div class="page-readout"><div class="lecture-note" aria-live="polite">拖动滑块或按 ← → 翻阅整份课件。</div><output class="page-float" hidden aria-hidden="true"></output></div>
 </div>
 <div class="deck-nav">
 <div class="deck-actions"><button type="button" data-turn="-1" aria-label="上一页课件"${start.a===1?' disabled':''}>${icon('back',18)}</button><label class="page-counter"><input aria-label="跳到 PDF 页码" type="number" min="1" max="${initial.count}" value="${start.a}"> / <span>${initial.count}</span></label><button type="button" data-turn="1" aria-label="下一页课件">${icon('arrow',18)}</button></div>
 <a class="open-pdf" href="${first}#page=${start.a}"${external}>打开当前页 ${icon('out',13)}</a>
 <a class="get-pdf" href="${first}"${initial.source?external:' download'}>${initial.source?'整讲 PDF':'下载完整 PDF'} <span>（${initial.count} 页）</span></a></div>
 <div class="deck-directory"><label>整讲目录<select class="part-choice" data-key="${start.key}">${options}</select></label><button type="button" data-cover>从头看</button></div>
 ${books}
 ${sections}
 </div></section>`
}
