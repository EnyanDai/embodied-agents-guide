import {esc,icon,external} from './ui.mjs'
export const lessonId=n=>'lecture-'+n.replace('.','-')

// A single data source feeds both Markdown on GitHub and the interactive website.
export function studyItems(t,env) {
 const n=t.number,book=env.books[n[0]],slot=book.terms[n],special=book.topics?.[n]||[]
 const list=[]
 if(slot)list.push({type:'讲义',title:'《'+book.title+'》 '+slot.section+'　'+slot.title,url:slot.url,note:slot.note})
 const r=env.readings[n],c=r?env.publicCatalog[r.key]:null
 if(c){
  list.push({type:'课件',title:c.school+' · '+c.zh,url:c.source,count:c.count,a:r.a,b:r.b,note:r.read})
 }else if(env.ranges[n]){
  const [[week,a,b,note]]=env.ranges[n],s=env.slides[week]
  list.push({type:'课件',title:'AIAA5032 第 '+week+' 周 · '+s.zh,url:'../media/aiaa5032/'+s.file,count:s.count,a,b,note})
 }
 const v=env.courseVideo[n]
 if(c||v){
  const label=c?c.school:v.source+(v.lecture?' 第 '+v.lecture+' 讲':'')
  list.push({type:'视频',title:label+' · '+(r?.watch||v.label),url:r?.video||v.url,time:r?.time||v.time})
 }
 list.push(...special)
 if(!list.length)throw Error('No reading location for '+n)
 return list
}
export function resourceLinks(t,env){
 const items=studyItems(t,env)
 return '<div class="reading-pair'+(items.every(x=>!['讲义','课件','视频'].includes(x.type))?' topic-reading':'')+'">'+items.map(x=>{
   const local=x.type==='课件',start=local?`<a data-lesson="${t.number}" data-start="${x.a}" href="#${lessonId(t.number)}-focus">第 ${x.a}–${x.b} 页</a>`:''
   const link=local?`data-lesson="${t.number}" href="#${lessonId(t.number)}" title="翻阅整份课件"`:`class="${x.time?'video-time':x.type==='讲义'?'book-section':'topic-link'}" href="${esc(x.url)}"${external}`
   const end=local?`<em>全 ${x.count} 页 ${icon('down',12)}</em>`:x.time?`<em>${esc(x.time)} 起 ${icon('out',12)}</em>`:icon('out',12)
   return `<div><b>${x.type}</b><div><a ${link}>${esc(x.title)} ${end}</a>${x.note?`<div class="reading-guide">${start}${esc(x.note)}</div>`:''}</div></div>`
 }).join('')+'</div>'
}
