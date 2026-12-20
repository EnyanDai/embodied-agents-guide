import {esc,external,icon} from './ui.mjs'
import {termId,recap} from './learning.mjs'

import {resourceLinks} from './study.mjs'
export function chapterDeck(items,env,deck){
 items=items.filter(t=>env.readings[t.number])
 const catalog={},ranges={}
 for(const t of items){
  const r=env.readings[t.number],c=env.publicCatalog[r.key]
  catalog[r.key]={...c,file:c.slug+'.pdf'}
  ranges[t.number]=[[r.key,r.a,r.b,r.read]]
 }
 return deck(items,catalog,ranges,env.u,true)
}
export function caseConcept(t,definition,material,env,renderInline,first){
 const id=termId(t)
 env.term=t.number
 env.occurrence={}
 let section=`${first?'<span class="concepts-start" id="concepts"></span>':''}<section class="term-row article-entry" id="${id}" aria-labelledby="${id}-name">
 <div class="term-top"><a class="term-no" href="#${id}">概念 ${t.number}</a><strong id="${id}-name">${esc(t.name)}</strong>${t.en===t.name?'':'<span class="term-en" lang="en">'+esc(t.en)+'</span>'}${recap(t)}</div>
 <p class="definition">${renderInline(definition)}</p>`
 const blocks=material.trim().split(/\n\s*\n/g)
 for(let i=0;i<blocks.length;i++){
   const b=blocks[i].trim()
   if(b.startsWith('::: ')){
    section+=env.widget(b)
   }else if(b.startsWith('![')){
    const images=renderInline(b)
    const match=blocks[++i].trim().match(/^\*\*图 ([\d.]+[ab]?)\*\*　(.+?)。\[(.+?)\]\(([^)]+)\)$/)
    if(!match)throw Error('Figure source or caption missing '+id)
    const [,n,caption,src,url]=match
    const page=url.match(/#page=(\d+)/)?.[1],target=url.startsWith('https://')?url:env.u+url.replace(/^\.\.\//,'')
    const label=(page?'查看原页':'查看录像')+' · '+src
    section+=`<figure class="study-figure" id="fig-${n.replace('.','-')}"><div class="source-plate">${images}</div><figcaption><b>图 ${esc(n)}</b>　${esc(caption)}<a class="figure-link" href="${esc(target)}"${external} aria-label="${esc(label)}" title="${esc(label)}">${esc(src)}${page?' · 第 '+page+' 页':''} ${icon('out',12)}</a></figcaption></figure>`
   }else{
    const example=b.match(/^\*\*案例　(.+?)\*\*　(.+)$/s)
    section+=example?`<div class="case-explanation"><h3><span>案例</span>${esc(example[1])}</h3><p>${renderInline(example[2])}</p></div>`:`<p class="read-figure">${renderInline(b)}</p>`
   }
 }
 section+=resourceLinks(t,env)
 delete env.term
 delete env.occurrence
 return section+'</section>'
}
