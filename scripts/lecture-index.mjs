// Every page number refers to the physical PDF, including the cover.
// A change of topic starts a new interval. Concepts are bookmarks, never intervals.
export const pageLabel=(a,b=a)=>'第 '+(a===b?a:a+'–'+b)+' 页'
export function lectureIndex(source,slides,publicCatalog,concepts){
 const ranges={},catalog={},owners={}
 for(const [path,terms] of Object.entries(concepts))for(const t of terms)owners[t.number]={path,name:t.name}
 const check=(ok,desc)=>{if(!ok)throw Error('Lecture index: '+desc)}
 for(const [key,rows] of Object.entries(source)){
  const ext=key.startsWith('cs')
  const file=ext?publicCatalog[key.slice(2)]:slides[key]
  check(file&&rows[0]?.start===1,key+' must start with a known file and its cover')
  const label=ext?file.school+' 第 '+file.no+' 讲':key==='T'?'AIAA5032 补充讲义':'AIAA5032 第 '+key+' 周'
  let last=0
  for(const [from,to,stamp] of file.footerRuns||[]){
   check([from,to,stamp].every(Number.isInteger)&&from>last&&from<=to&&to<=file.count&&stamp>0,key+' invalid footer reference')
   last=to
  }
  const sections=rows.map(({start:a,title,concepts:points},i)=>{
   const b=(rows[i+1]?.start??file.count+1)-1
   check(title?.trim()&&Number.isInteger(a)&&1<=a&&a<=b&&b<=file.count,key+' / '+title)
   const related=[]
   for(const [number,[focus,note]] of Object.entries(points||{})){
    check(owners[number]&&!ranges[number],number+' missing or duplicated')
    check(ext===(number[0]==='1'),number+' wrong chapter')
    check(Number.isInteger(focus)&&a<=focus&&focus<=b&&note?.trim(),number+' outside '+title)
    ranges[number]={number,key,a,b,focus,note,title}
    related.push({number,focus,...owners[number]})
   }
   return {a,b,title,related}
  })
  catalog[key]={...file,label,sections,file:ext?file.slug+'.pdf':file.file}
 }
 for(const key in slides)check(catalog[key],'missing table of contents for '+key)
 for(const [path,terms] of Object.entries(concepts)){
  const keys=new Set(terms.map(t=>ranges[t.number]?.key).filter(Boolean))
  if(!path.startsWith('agents/'))check(keys.size<=1,path+' cannot switch between PDFs')
 }
 return {ranges,catalog}
}
