import {lectureIndex,pageLabel} from './lecture-index.mjs'
import fs from 'node:fs'
import {readRefs} from './widgets.mjs'
import {citeText} from './citations.mjs'
const refs=readRefs(fs.readFileSync('book/references.md','utf8'))
// Preserve stable anchors (r86, etc.) while displaying author and year in both editions.
function labelSources(s){
 return s.replace(/\[[^\]\n]+\]\(((?:\.\.\/)?references\.md#r(\d+))\)/g,
  (_,url,n)=>'['+citeText(refs.get(+n))+']('+url+')')
  .replace(/([。！？])((?:\[\([^\]\n]+\)\]\((?:\.\.\/)?references\.md#r\d+\))+)/g,'$2$1')
}
import {lessonId,studyItems} from './study.mjs'
const load=file=>JSON.parse(fs.readFileSync('book/'+file+'.json','utf8'))
const books=load('study-books'),readings=load('agent-reading'),catalog=load('public-lectures')
const groups=load('contents'),concepts=load('concepts'),slides=load('slides')
const index=lectureIndex(load('lecture-ranges'),slides,catalog,concepts),ranges=index.ranges
const checked=process.argv.includes('--check')
function save(file,data){
 if(fs.readFileSync(file,'utf8')===data)return
 if(checked)throw Error('Out of date: '+file+' (run node scripts/sync-study.mjs)')
 fs.writeFileSync(file,data)
}
function anchors(n){
 return ['','-focus'].map(s=>'<'+'a name="'+lessonId(n)+s+'"></a>\n\n').join('')
}
const env={books,readings,...index,courseVideo:load('course-video')}
function asMarkdown(t){
 const list=studyItems(t,env),n=t.number
 const lines=list.map(x=>{
  const full=x.count?'（全 '+x.count+' 页）':x.time?' · '+x.time+(x.end?'–'+x.end:' 起'):''
  if(x.count){
   const focus=x.a===x.b?'':'　[定位第 '+x.focus+' 页]('+x.url+'#page='+x.focus+')'
   return '***课件***　['+x.title+full+']('+x.url+')　['+x.section+' · '+pageLabel(x.a,x.b)+']('+x.url+'#page='+x.a+')'+focus+'　'+x.note
  }
  return '***'+x.type+'***　['+x.title+full+']('+x.url+')'+(x.note?'　'+x.note:'')
 })
 return (list.some(x=>x.count)?anchors(n):'')+'<!-- study '+n+' -->\n'+lines.join('\n\n')+'\n<!-- /study -->'
}
for(const [key,terms] of Object.entries(concepts)){
 const file='book/'+key+'.md',isFirst=key.startsWith('agents/')
 let s=fs.readFileSync(file,'utf8').replace(/^<a name="lecture-[^"]+"><\/a>\n\n/gm,'').replace(/\n\n<!-- study [\d.]+ -->[\s\S]*?<!-- \/study -->/g,'')
 if(s.includes('<!-- /concept -->'))s=s.replace(/^(\*\*概念 ([123]\.\d+)　[\s\S]*?)(?=\n\n<!-- \/concept -->)/gm,(_,body,n)=>body+'\n\n'+asMarkdown(terms.find(t=>t.number===n)))
 else{
  s=s.split('<a name="slides">')[0].trim().replace(/^(\*\*概念 ([23]\.\d+)　.*)$/gm,(_,body,n)=>body+'\n\n'+asMarkdown(terms.find(t=>t.number===n)))+'\n'
  if(terms.some(t=>ranges[t.number]))s+='\n<a name="slides"></a>\n\n<!-- slides -->\n[完整课件下载](../appendix/slides.md)\n'
 }
 if((s.match(/<!-- study /g)||[]).length!==terms.length)throw Error(file)
 save(file,labelSources(s))
}
for(const p of groups.flatMap(g=>g.pages)){
 if(concepts[p.path]||['references','appendix/glossary','appendix/slides'].includes(p.path))continue
 const file='book/'+p.path+'.md'
 save(file,labelSources(fs.readFileSync(file,'utf8')))
}
const glossary=Object.entries(concepts).flatMap(([key,items])=>items.map(t=>({...t,key})))
 .sort((a,b)=>a.en.localeCompare(b.en,'en',{sensitivity:'base'}))
 .map(t=>'| '+t.en+' | '+t.name+' | [概念 '+t.number+'](../'+t.key+'.md#concept-'+t.number.replace('.','-')+') |')
save('book/appendix/glossary.md',[
 '# 中英文术语索引','','按英文查找，点编号回到相应的概念。','',
 '| 英文 | 中文 | 位置 |','| --- | --- | --- |',...glossary,''
].join('\n'))
const top=`# 资料索引

| 章节 | 在线讲义 | 主网课 |
| --- | --- | --- |
| [智能体](../agents/intro.md) | [Hello-Agents](https://datawhalechina.github.io/hello-agents/) | [斯坦福 CS329Z](https://cs329z.stanford.edu/#schedule) |
| [强化学习](../rl/return.md) | [动手学强化学习](https://hrl.boyuai.com/) | [斯坦福 CS224R](https://cs224r.stanford.edu/spring_2025/) |
| [大模型与生成式模型](../generative/attention.md) | [Happy-LLM](https://datawhalechina.github.io/happy-llm/) | [斯坦福 CME295](https://cme295.stanford.edu/syllabus/) |

## AIAA5032 完整课件

`
const files=Object.entries(slides).map(([k,s])=>'- ['+(k==='T'?'补充':('第 '+k+' 周'))+'　'+s.zh+'](../media/aiaa5032/'+s.file+')　'+s.count+' 页').join('\n')
const extra=`

[案例录像](./media.md)　[术语](./glossary.md)　[符号](./symbols.md)　[数学与编程](./math.md)　[文献](../references.md)
`
save('book/appendix/slides.md',top+'<!-- library -->\n'+files+'\n<!-- /library -->'+extra)
