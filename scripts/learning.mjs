import {esc,external,icon,num} from './ui.mjs'

// A term is cited separately from the surrounding example so that a student
// can jump from one unfamiliar word to the relevant page or lecture segment.
const termId=t=>'concept-'+t.number.replace('.','-')
const label=t=>'概念 '+t.number+'　'+t.name
const recap=t=>`<label class="master"><input type="checkbox" data-master="${termId(t)}" aria-label="已掌握　${esc(label(t))}"><span aria-hidden="true">已掌握</span></label>`
function sourceTag(r){
 const course=r.title.match(/^(?:CS|CME)\d+[a-zA-Z0-9/-]*/)?.[0]
 if(course)return course+' '
 if(r.kind.startsWith('中文')){
  const school=['清华大学','上海交通大学','北京大学','西湖大学','浙江大学','北京航空航天大学'].find(v=>r.author.startsWith(v))
  return school?school.replace('上海交通大学','上海交大').replace('北京航空航天大学','北航')+' ':''
 }
 return ({32:'伯克利 ',91:'斯坦福 ',92:'Pertsch '})[r.n]||''
}
function courseLink(t,r,env){
 const jumpIndex=t.jumps?.[r.n]??0, jump=r.jumps[jumpIndex]
 const page=t.pages?.[r.n] || Number(r.url.match(/#page=(\d+)$/)?.[1]) || 0
 const fragment=t.sections?.[r.n]
 if((jumpIndex&&!jump)||(page&&!/(?:\.pdf|\/pdf\/)/.test(r.url)))throw Error('Invalid locator '+label(t)+' '+r.n)
 const anchor=page?'page='+page:fragment&&encodeURIComponent(fragment)
 const url=jump?.href||(anchor?r.url.split('#')[0]+'#'+anchor:r.url)
 const isVideo=r.kind.endsWith('录像')
 const type=sourceTag(r)+(isVideo?'视频':r.kind.endsWith('慕课')?'慕课':r.kind==='实践文档'?'文档':r.kind)
 const hint=[r.author,r.title,jump?jump.time+' '+jump.label:page?'第 '+page+' 页':fragment||r.place].join(' · ')
 const cue=jump?(' '+jump.time):page?' p.'+page:''
 const first=!env.used.has(r.n)
 if(first){env.used.add(r.n);r.used.push(env.p)}
 return `<span class="route"${first?' id="cite-'+num(r.n)+'"':''}><a href="${esc(url)}"${external} title="${esc(hint)}" aria-label="${esc(type+' '+hint)}">${isVideo?icon('play',12):''}${esc(type+cue)}</a><a class="cite" aria-haspopup="dialog" data-ref="${num(r.n)}" aria-label="参考资料 ${r.n}　${esc(r.title)}" title="查看资料与定位" href="${env.u}references/#r${num(r.n)}">[${r.n}]</a></span>`
}
export function conceptsBlock(terms,deck,refs,env){
 const {u}=env
 const render=t=>{
  const slide=deck.find(i=>i.file===t.slide)
  const local=slide?`<a href="${u}media/aiaa5032/${slide.file}" class="term-slide" data-slide="${slide.file}" aria-haspopup="dialog" title="${esc(slide.name)}">${icon('page',13)}AIAA5032 · W${slide.week} p.${slide.page}</a>`:''
  const en=t.en!==t.name?`<span lang="en" class="term-en">${esc(t.en)}</span>`:''
  return `<div class="term-row" id="${termId(t)}"><div class="term-top"><a class="term-no" href="#${termId(t)}">概念 ${t.number}</a><strong>${esc(t.name)}</strong>${en}${recap(t)}</div><div class="term-meaning">${esc(t.meaning)}</div>
  <div class="term-routes">${local}${t.refs.map(n=>courseLink(t,refs.get(n),env)).join('')}</div></div>`
 }
 const core=terms.filter(t=>!t.extra),optional=terms.filter(t=>t.extra)
 return `<section class="term-list" id="concepts" aria-label="本节概念"><div class="term-heading"><b>${core.length?'必懂概念':'选读概念'}</b><a href="${u}guide/concepts/#unit-${env.p.number.replace('.','-')}">三章清单 ${icon('arrow',14)}</a></div>
 ${core.map(render).join('')}${optional.length&&core.length?`<details class="more-terms"><summary>补充概念 · ${optional.length} 项<span>${optional.map(t=>esc(t.name.split('（')[0])).join('　')}</span></summary>${optional.map(render).join('')}</details>`:optional.map(render).join('')}</section>`
}
export function conceptMap(group,pages,index,u){
 const sections=pages.filter(p=>p.group?.name===group&&index[p.path])
 return `<div class="concept-map">${sections.map(p=>{
   const terms=index[p.path]
   const one=t=>`<div class="map-term" data-tag="${termId(t)}" data-core="${!t.extra}">${recap(t)}<a href="${u}${p.path}/#${termId(t)}" title="${esc(t.meaning)}"><span>概念 ${t.number}</span> ${esc(t.name)}${t.name===t.en?'':' <small lang="en">'+esc(t.en)+'</small>'}</a></div>`
   const core=terms.filter(t=>!t.extra),more=terms.filter(t=>t.extra)
   const list=core.length?core:more
   return `<section class="map-unit" id="unit-${p.number.replace('.','-')}"><div class="map-unit-heading"><a href="${u}${p.path}/">${p.number}　${esc(p.title)} ${icon('arrow',15)}</a><span class="map-count"></span></div>
   <div class="map-question">${esc(p.question)}</div>
   <div class="map-terms">${list.map(one).join('')}</div>
   ${core.length&&more.length?`<details><summary>补充概念 · ${more.length} 项</summary><div class="map-terms">${more.map(one).join('')}</div></details>`:''}</section>`
 }).join('')}</div>`
}
export function deck(items,u){
 if(!items?.length)throw Error('Missing slide selection')
 const item=items[0],first=u+'media/aiaa5032/'+item.file
 return `<figure class="deck" id="slides" data-pages="${esc(JSON.stringify(items))}" data-dir="${u}media/aiaa5032/" aria-label="AIAA5032 课堂讲义">
 <div class="deck-bar"><strong>AIAA5032</strong><span class="deck-page">第 ${item.week} 周 · 第 ${item.page} 页</span><a href="${u}appendix/slides/">课件索引 ${icon('arrow',14)}</a></div>
 <a class="deck-img" aria-label="放大查看课件" aria-haspopup="dialog" href="${first}"${external}><img loading="lazy" width="2000" height="1125" src="${first}" alt="${esc(item.name)}"></a>
 <div class="deck-nav"><span class="deck-topic" aria-live="polite">${esc(item.name)}</span>
 <div class="deck-actions">${items.length>1?`<button type="button" data-turn="-1" disabled aria-label="上一张课件">${icon('back',17)}</button><span class="deck-count">1 / ${items.length}</span><button type="button" data-turn="1" aria-label="下一张课件">${icon('arrow',17)}</button>`:''}<a class="deck-full" href="${first}"${external}>打开原图 ${icon('out',13)}</a></div></div></figure>`
}
export function comparison(u){
 const line=(a,b,c)=>`<div class="steps"><span>${a}</span>${icon('arrow',17)}<span>${b}</span>${icon('arrow',17)}<span>${c}</span></div>`
 return `<figure id="comparison" class="compare-agents" aria-label="大模型选择要执行的技能，强化学习可以训练技能的控制策略">
 <div class="agent-line"><div class="kind"><b>大模型智能体</b><span>现在该做什么？</span></div>${line('定位水瓶','调用抓取技能','检查抓取结果')}</div>
 <div class="skill-link"><span>↓　给出目标</span><span>报告结果　↑</span></div>
 <div class="agent-line"><div class="kind"><b><a href="${u}rl/return/">强化学习智能体</a></b><span>怎样把它抓稳？</span></div>${line('观察手与瓶子','调整手指动作','抬起后检查')}</div>
 <figcaption>训练时，抓稳或滑落带来的奖励用于改进抓取策略。执行时，抓取结果帮助大模型决定下一步。</figcaption></figure>`
}
export function toolExperiment(){
 return `<section id="tools" class="tool-demo" aria-label="桌面取瓶模拟">
 <div class="lab-title"><span>桌面模拟</span><button type="button" data-op="reset">重置</button></div>
 <div class="bench" aria-label="四个格子的桌面">${[1,2,3,4].map(i=>`<div><b class="cell-id">${i}</b><span class="hand"${i===1?'':' hidden'}>夹爪</span><span class="bottle"${i===2?'':' hidden'}>水瓶</span></div>`).join('')}</div>
 <div class="exp-controls"><button data-op="locate">定位水瓶</button><button data-op="move">移到记录位置</button><button data-op="grasp">抓取</button><button data-op="shift">挪动水瓶</button></div>
 <ol class="returns" aria-live="polite"></ol><div class="lab-answer" role="status">先定位，再移动夹爪。试试在这两步之间把水瓶挪到别处。</div></section>`
}
