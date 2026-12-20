import {esc,icon,num,external} from './ui.mjs'
const kindIcon=kind=>icon(kind.endsWith('录像')?'play':kind.endsWith('慕课')?'video':kind==='论文'?'page':'book',15)
export const primaryVerb=kind=>kind.endsWith('录像')?'播放录像':kind.endsWith('慕课')?'前往慕课':kind==='论文'?'阅读论文':kind==='讲义'?'查看讲义':'打开原文'
export function readRefs(s){
 const refs=new Map()
 s=s.replace(/^<a name="r\d+"><\/a>\n\n/gm,'').replace(/\\\n/g,'\n')
 for (const block of s.split(/^## /m).slice(1)){
   const match=block.trim().match(/^(\d+) · ([^·]+) · \[(.+?)\]\((https:\/\/[^\n]+)\)\n\n(.+?)\s*\n(.+?)\n\n(.+)$/s)
   if(!match)throw Error('Invalid reference header '+block.slice(0,120))
   const [,no,kind,title,url,author,place,body]=match,n=Number(no)
   const parts=body.split('\n\n')
   if(parts.length>2)throw Error('Check the text and timestamps for reference '+no)
   const [focus,times='']=parts
   const jumps=[]
   if(times)for(const piece of times.split(' · ')){
     const cap=piece.match(/^\[([0-9:]+) (.+)\]\((https:\/\/www\.youtube\.com\/watch\?v=[\w-]+&t=\d+s)\)$/)
     if(!cap||!cap[3].startsWith(url+'&t=')||cap[1].split(':').reduce((acc,x)=>60*acc+Number(x),0)!==parseInt(new URL(cap[3]).searchParams.get('t')))throw Error('Invalid timestamp in '+no+' '+piece)
     jumps.push({time:cap[1],label:cap[2],href:cap[3]})
   }
   if(refs.has(n)||num(n)!==no||!(new URL(url)))throw Error('Invalid reference number or URL '+no)
   refs.set(n,{n,kind,title,url,author,place,focus,jumps,used:[]})
 }
 return refs
}
function refRow(r,u,full){
 const inner=`<div class="refline"><span class="type">${kindIcon(r.kind)}${r.kind}</span> <span class="source">${esc(r.author)}</span></div>
 <a class="ref-title" href="${esc(r.url)}"${external}>${esc(r.title)}${icon('out',15)}</a>
 <div class="ref-place">${esc(r.place)}</div><p>${esc(r.focus).replace(/\[(\d+)\]\(#r(\d+)\)/g,(_,label,id)=>`<a href="${u}references/#r${id}">[${label}]</a>`)}</p>
 ${r.jumps.length?`<div class="timestamps">${r.jumps.map(j=>`<a href="${esc(j.href)}"${external}>${icon('play',12)}<time>${j.time}</time> ${esc(j.label)}</a>`).join('')}</div>`:''}`
 return `<div class="entry" id="r${num(r.n)}" data-type="${r.kind}">
 <span class="rno">[${r.n}]</span>
 <div class="ref-text">${inner}${full?`<div class="backlinks">阅读位置　${r.used.map(p=>`<a href="${u}${p.path}/#cite-${num(r.n)}">${esc(p.number?'§'+p.number:p.title)}</a>`).join(' ')}</div>`:`<a class="goto-ref" href="${u}references/#r${num(r.n)}">查看全书引用 ${icon('arrow',13)}</a>`}</div></div>`
}
export function references(rs,u,whole=false){
 if(!rs.length)return ''
 if(whole){
 const types=[...new Set(rs.map(r=>r.kind))]
 return `<div class="ref-filter"><label class="filterinput">${icon('search',17)}<input type="search" name="resource" placeholder="按编号、作者、课程或主题筛选" aria-label="查找参考资料"></label>
 <div class="types" aria-label="资料类型">${['全部',...types].map((t,i)=>`<button data-filter="${t}" type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
 <div class="results" role="status">共 ${rs.length} 项资料</div><div class="references allrefs">${rs.map(r=>refRow(r,u,true)).join('')}</div>`
 }
 return `<section class="bibsection"><h2 id="sources" class="sources-heading">本节参考资料 <small>${rs.length}</small>
 <a href="${u}references/">全部资料 ${icon('arrow',14)}</a></h2>
 <div class="references compact-refs">${rs.map(r=>refRow(r,u,false)).join('')}</div></section>`
}
export function leadLinks(rs){
 const top=rs.find(r=>r.kind.endsWith('录像'))||rs.find(r=>r.kind==='论文')||rs[0]
 if(!top)return ''
 const label=top.kind==='中文录像'?top.title.replace('大模型交叉研讨课 · ','').replace('Diffusion Models · ',''):top.title.split(':')[0]
 const school=top.author.split(' · ')[0].replace('上海交通大学','上海交大').replace('清华大学 NLP 与 OpenBMB','清华 NLP').replace('Stanford University','Stanford')
 return `<div class="leadlinks"><a href="${esc(top.url)}"${external} aria-label="${primaryVerb(top.kind)}　${esc(top.title)}">${kindIcon(top.kind)}<span>${top.kind.endsWith('录像')?'看录像　'+esc(school)+' · ':top.kind+'　'}${esc(label)}</span>${icon('out',14)}</a><a href="#sources">本节资料${icon('down',14)}</a></div>`
}
export function video(f,u){
 const stamp=n=>num(Math.floor(n/60))+':'+num(Math.floor(n%60))+(n%1?'.'+Math.round(10*(n%1)):'')
 const src=u+'media/'+f.id
 const v=`<video controls playsinline preload="none" poster="${src}.jpg" aria-label="${esc(f.title)}，无声短片" aria-describedby="vcap-${f.id}" src="${src}.mp4">请在下方打开 MP4。</video>`
 return `<figure class="movie v-${f.id}" id="video-${f.id}">
 <div class="cinema"><div class="screen">${v}</div>
 <div class="cues"><div class="movie-heading"><span>${icon('video',16)}案例观察</span>${f.duration}</div><h3>${esc(f.question)}</h3>
 ${f.cues.map(c=>`<button type="button" class="cue" data-time="${c.time}" aria-label="定位到 ${stamp(c.time)}　${esc(c.label)}"><time>${stamp(c.time)}</time><span><b>${esc(c.label)}</b>${esc(c.note)}</span></button>`).join('')}</div>
 </div>
 <figcaption id="vcap-${f.id}">${f.source?`<a href="${esc(f.source)}"${external}>${esc(f.title)}${icon('out',13)}</a>`:esc(f.title)}　·　${esc(f.credit)}　·　<a href="${src}.mp4">打开 MP4</a></figcaption></figure>`
}
export function calendar(){
 return `<div class="calendar" id="calendar"><div class="calhead"><label for="start">第一周起始日</label><input id="start" type="date" aria-label="第一周起始日" min="2000-01-01" max="2100-12-31"><button type="button" class="small-button" id="calcopy">${icon('link',15)}复制计划链接</button><button type="button" id="calclear" hidden>清除日期</button></div>
 <p id="calhint">可任选起始日，生成每周日期。分享链接只携带日期，不含个人进度。</p>
 <div class="calbar"><span>前七周 · 分章学习</span><span>后五周 · 个人项目</span></div>
 <div class="weeknav">${Array.from({length:12},(_,i)=>`<a href="#week-${i+1}" aria-label="转到第 ${i+1} 周" data-goto="${i+1}">${num(i+1)}</a>`).join('')}</div>
 <div class="calfoot"><span id="calstatus">已完成 0 / 12 周</span><a id="weekjump" href="#week-1">查看第 1 周 →</a></div>
 </div>`
}
export function lab(id){
 const title={retry:'重试能增加多少价值？',blend:'把两条路径逐点混合',softmax:'从词元分数到概率',saycan:'走近桌子，技能排序会改变吗？'}[id]
 if(!title)throw Error('Unknown interactive example '+id)
 const range=(name,label,min,max,step,val)=>`<label class="range"><span>${label}</span><input type="range" name="${name}" min="${min}" max="${max}" step="${step}" value="${val}"><output>${val}</output></label>`
 const pair=(a,b)=>`<div class="pair"><div><span>${a}</span><div class="track"><i></i></div><b></b></div><div><span>${b}</span><div class="track"><i></i></div><b></b></div></div>`
 const field={
 retry:range('p','抓稳概率 p',.05,1,.05,.8)+range('gamma','折扣因子 γ',0,.99,.01,.9)+pair('只抓一次','允许重试'),
 softmax:range('cup','“杯”的分数',-5,5,.1,2)+range('bottle','“瓶”的分数',-5,5,.1,1)+range('offset','同时增加',0,10,1,0)+pair('预测“杯”','预测“瓶”'),
 saycan:range('can','抓取可行性',0,1,.05,.1)+pair('抓取可乐','走到桌边'),
 blend:`<svg class="pathplot" viewBox="0 0 480 158" role="img" aria-label="蓝色与赭色两条示范路径，中间圆形为障碍，实线为两者的加权平均路径">
 <circle cx="240" cy="79" r="28" class="obstacle"/><path class="top-path" d="M20 79 C100 -7 380 -7 460 79"/><path class="bot-path" d="M20 79 C100 165 380 165 460 79"/><path class="mix-path" d="M20 79H460"/><circle cx="20" cy="79" r="4.5"/><circle cx="460" cy="79" r="4.5"/><circle cx="240" cy="79" r="4" class="spot"/></svg>`+range('weight','上方轨迹占比',0,100,1,50)
 }[id]
 return `<section class="lab" id="${id}"><div class="lab-title"><span>互动算例</span><button type="button" class="labreset">重置</button></div><h3>${title}</h3>${field}<div class="lab-answer" aria-live="polite"></div>
 <noscript>打开浏览器的 JavaScript 即可尝试互动算例。</noscript></section>`
}
