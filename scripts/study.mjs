import {esc,icon,external} from './ui.mjs'
import {pageLabel} from './lecture-index.mjs'
export const lessonId=n=>'lecture-'+n.replace('.','-')

// Mirror the video player's elapsed-time display, including the hour when present.
function clockLabel(value){
 if(!value)return value
 const parts=value.split(':')
 if(parts.length!==2||Number(parts[0])<60)return value
 const minutes=Number(parts[0])
 return Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+':'+parts[1]
}

// A single data source feeds both Markdown on GitHub and the interactive website.
export function studyItems(t,env) {
 const n=t.number,book=env.books[n[0]],slot=book.terms[n],special=book.topics?.[n]||[]
 const list=[]
 if(slot)list.push({type:'讲义',title:'《'+(env.books[slot.book]||book).title+'》 '+slot.section+'　'+slot.title,url:slot.url,note:slot.note})
 const q=env.ranges[n],r=env.readings[n]
 if(q){
  const s=env.catalog[q.key]
  list.push({...q,type:'课件',section:q.title,title:s.label+' · '+s.zh,url:s.source||'../media/aiaa5032/'+s.file,count:s.count})
 }
 const v=env.courseVideo[n]
 if(r||v){
  const label=r?env.catalog[q.key].label:v.source+(v.lecture?' 第 '+v.lecture+' 讲':'')
  list.push({type:'视频',title:label+' · '+(r?.watch||v.label),url:r?.video||v.url,time:clockLabel(r?.time||v.time),end:clockLabel(r?.end||v?.end)})
 }
 list.push(...special)
 if(!list.length)throw Error('No reading location for '+n)
 return list
}
export function resourceLinks(t,env){
 const items=studyItems(t,env)
 return '<div class="reading-pair'+(items.every(x=>!['讲义','课件','视频'].includes(x.type))?' topic-reading':'')+'">'+items.map(x=>{
   const local=x.type==='课件',id=lessonId(t.number)
   const link=local?`data-lesson="${t.number}" href="#${id}" title="从本段开头阅读 · ${esc(x.title)}"`:`class="${x.time?'video-time':x.type==='讲义'?'book-section':'topic-link'}" href="${esc(x.url)}"${external}`
   const start=local?`<a data-lesson="${t.number}" data-start="${x.focus}" href="#${id}-focus">${pageLabel(x.focus)}</a>`:''
   const end=local?icon('down',12):x.time?`<em>${esc(x.time)}${x.end?'–'+esc(x.end):' 起'} ${icon('out',12)}</em>`:icon('out',12)
   const title=local?env.catalog[x.key].label+' · '+x.section+(x.a===x.b?'':'　'+pageLabel(x.a,x.b)):x.title
   return `<div><b>${x.type}</b><div><a ${link}>${esc(title)} ${end}</a>${x.note?`<div class="reading-guide">${start}${esc(x.note)}</div>`:''}</div></div>`
 }).join('')+'</div>'
}
