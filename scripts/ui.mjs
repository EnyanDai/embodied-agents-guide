export const repo='https://github.com/EnyanDai/embodied-agents-guide'
export const base='https://enyandai.github.io/embodied-agents-guide/'
export const name='具身智能体'
export const subtitle='本科生项目学习指南'
export const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
export const num=n=>String(n).padStart(2,'0')
export const urlFor=(u,p)=>u+(!p||p==='index'?'':p+'/')
export const labelFor=p=>(p?.number?p.number+'　':'')+(p?.title||'')
const icons={
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6 6-6-6 6-6"/>',
  out:'<path d="M6 18 18 6M7 6h11v11"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m3 0h.1M7 17h2m3 0h2"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .65a11.55 11.55 0 0 0-3.65 22.5c.58.11.79-.25.79-.55v-2.17c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.07-.71.07-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.57-.29-5.26-1.28-5.26-5.7 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.12-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.22-1.49 3.19-1.18 3.19-1.18.64 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.11 0 4.43-2.71 5.4-5.28 5.69.41.36.79 1.06.79 2.15v3.19c0 .31.21.67.79.55A11.55 11.55 0 0 0 12 .65Z"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 1 0 7.07 7.07l1.71-1.71"/>',
  edit:'<path d="M20 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6"/><path d="M17 3a2.83 2.83 0 1 1 4 4L11 17l-5 1 1-5Z"/>',
  issue:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
  chat:'<path d="M21 14a3 3 0 0 1-3 3h-8l-6 4v-4a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3Z"/><path d="M7 8h9m-9 4h5"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3v18l14-9Z"/>',
  video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3"/>',
  check:'<path d="M4 13l5 5L20 6"/>',
  list:'<path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  page:'<path d="M5 3h9l5 5v13H5ZM14 3v5h5m-10 4h6m-6 4h5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V3h13v1"/>',
  print:'<path d="M6 8V2h12v6M6 17H2V8h20v9h-4M6 14h12v8H6zM17 11h1"/>'
}
export function icon(which,s=18){if(!icons[which])throw Error('No icon '+which);return `<svg class="icon i-${which}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[which]}</svg>`}
export const external=' target="_blank" rel="noopener noreferrer"'
export const cnChap=n=>n?'第'+'一二三'[n-1]+'章':''
export function header(u){
 return `<a class="skip" href="#main">跳至正文</a>
<header class="top"><div class="bar">
<button type="button" class="btn menu-button" id="openmenu" aria-controls="sidebar" aria-expanded="false" aria-label="打开目录">${icon('menu',22)}</button>
<a class="brand" href="${u}"><img src="${u}assets/mark.svg" alt="" width="38" height="35"><span>${name}</span></a>
<span class="brand-sub">${subtitle}</span>
<button class="search-open" type="button" aria-label="搜索指南" aria-haspopup="dialog">${icon('search',17)}<span>搜索指南</span><kbd>/</kbd></button>
<nav class="navtop" aria-label="常用链接">
<a href="${u}guide/schedule/" class="top-planner">${icon('calendar',17)}学习计划</a>
<a href="${repo}/discussions"${external} aria-label="GitHub 讨论区">${icon('chat',18)}<span>讨论区</span></a>
<a href="${repo}"${external} aria-label="GitHub 仓库">${icon('github',20)}<span>GitHub</span></a>
</nav></div><div class="reading-line" aria-hidden="true"></div></header>`
}
export function sidebar(u,p,groups){
 const li=(q,ic='')=>`<a class="navitem${q.path===p.path?' here':''}" ${q.path===p.path?'aria-current="page" ':''}href="${urlFor(u,q.path)}" data-key="${q.path}">${q.number?`<span class="navno">${q.number}</span>`:ic?icon(ic,16):''}<span>${q.short||q.title}</span>${q.number?icon('check',13):''}</a>`
 const count=groups.flatMap(g=>g.pages).filter(p=>p.number).length
 const lists=groups.map((g,i)=>{
   if(!i)return `<div class="firstlinks">${li({path:'index',title:'学习首页'},'book')}${g.pages.map(q=>li(q,q.path==='guide/schedule'?'calendar':q.path==='guide/concepts'?'list':'page')).join('')}</div>`
   return `<details data-group="${g.name}" open><summary>${g.number?`<span>${cnChap(g.number)}</span>`:''}${g.title}${icon('down',15)}</summary>${g.pages.map(q=>li(q)).join('')}</details>`
 }).join('')
 return `<div class="navmask" hidden></div><aside id="sidebar" class="sidebar"><div class="side-title"><span>学习目录</span><button type="button" class="btn menu-close" aria-label="关闭目录">${icon('close')}</button><button type="button" class="foldall" title="展开或收起章目录" aria-expanded="true">收起</button></div><nav aria-label="学习目录">${lists}</nav><div class="nav-progress"><div><span>本机阅读进度</span><span data-progress>0 / ${count}</span></div><progress value="0" max="${count}" aria-label="本机阅读进度"></progress></div></aside>`
}
export function foot(u){
 return `<footer class="foot"><span>具身智能体　·　本科生项目学习指南</span><a href="${u}guide/contribute/">参与修订</a><a href="${u}appendix/media/">素材出处</a><a class="offline-book" href="${u}embodied-agents-offline.zip" download>下载离线版</a></footer>`
}
export function dialogs(u){
  const close=`<button type="button" class="btn dismiss" aria-label="关闭">${icon('close',20)}</button>`
  return `<dialog id="searchbox" aria-label="搜索指南"><div class="search-head">${icon('search',21)}<input type="search" name="q" aria-label="章节、概念和参考资料" placeholder="搜索章节、概念或参考资料…" autocomplete="off">${close}</div><div class="search-body"></div><div class="search-help">↑ ↓ 选择　↵ 打开　Esc 关闭</div></dialog>
<dialog id="referencebox" aria-label="资料详情">${close}<div class="ref-body"></div></dialog>
<dialog id="viewer" aria-label="图版放大查看">${close}<div class="view-content"></div></dialog>
<div class="toast" role="status" aria-live="polite"></div>`
}
export function actions(u,p){
 const here=base+(!p||p.path==='index'?'':p.path+'/')
 const q=encodeURIComponent
 return `<div class="actions">
 <a data-ask href="${repo}/discussions/new?category=q-a&amp;title=${q('['+labelFor(p)+'] ')}&amp;body=${q('阅读位置　'+here+'\n\n我想问的是……')}"${external}>${icon('chat',16)}提问</a>
 <a href="${repo}/issues/new?title=${q('[勘误] '+labelFor(p))}&amp;body=${q('阅读位置　'+here+'\n\n问题\n\n建议改法或依据\n')}"${external}>${icon('issue',16)}勘误</a>
 <a href="${repo}/edit/main/book/${p.path}.md"${external}>${icon('edit',16)}编辑本页</a>
 </div>`
}
export function outline(u,p,heads){
 const tree=heads.filter(h=>h.depth===2)
 return `<aside class="outline" aria-label="本页导航">${tree.length?`<b>${icon('list',15)}本页目录</b><nav>${tree.map(h=>`<a href="#${h.id}">${esc(h.label)}</a>`).join('')}</nav>`:''}
 ${actions(u,p)}<button type="button" class="printbtn">${icon('print',15)}打印本节</button></aside>`
}
export function nextprev(u,p,pages){
 const i=pages.findIndex(q=>q.path===p.path)
 const entry=(item,next)=>item?`<a href="${urlFor(u,item.path)}" class="${next?'next':'prev'}"><span>${next?'下一页 '+icon('arrow',15):icon('back',15)+' 上一页'}</span><strong>${esc(labelFor(item))}</strong></a>`:''
 return `<div class="bottom-actions">${p.number?`<button class="done" type="button" aria-pressed="false">${icon('check',16)}<span>标记为已读</span></button>`:''}${actions(u,p)}</div>
 <nav class="prevnext" aria-label="章节翻页">${entry(pages[i-1],false)}${entry(pages[i+1]||pages[0],true)}</nav>`
}
export function home(u,groups,raw){
 const chapters=groups.filter(x=>x.number)
 const desc=raw.trim().split('\n\n')[4]
 const teasers=[
 ['01-openarmx.jpg','瓶子被挪走，机器人下一步做什么？','1–2','提示、工具调用、执行循环、技能与运行框架'],
 ['02-supermimic.jpg','机器人怎样从一次次尝试中改进动作？','3–7','从 MDP、奖励与价值到 PPO、SAC 和 GRPO'],
 ['pink.png','一句“拿蓝杯”怎样变成机械臂动作？','3–7','注意力、自回归、扩散与视觉语言动作模型']]
 return `<section class="cover"><div class="intro">
 <div class="kicker">中国科学技术大学极客中心</div>
 <h1>具身智能体</h1><div lang="en" class="en-title">Embodied Agents</div>
 <div class="byline"><b>戴恩炎</b> 编<span>香港科技大学（广州）人工智能学域</span></div>
 <div class="cta"><a class="primary" data-resume href="${u}guide/preface/"><span>开始阅读</span>${icon('arrow',18)}</a><a class="secondary" href="${u}guide/schedule/">${icon('calendar',17)}十二周学习计划</a></div>
 </div>
 <figure class="cover-art"><a href="${u}generative/policy/#blend" aria-label="进入第 3.6 节，试着改变两条轨迹的混合比例"><div class="plot"><img src="${u}media/frontispiece.png" width="1750" height="770" alt="从同一起点到终点，蓝色与赭色两组轨迹从上下两侧绕开圆形障碍"><svg viewBox="0 0 382 168" aria-hidden="true"><path class="mean-line" d="M7 84H375" stroke-dasharray="4 3"/><circle class="runner" r="3" cx="7" cy="84"/></svg></div>
 <figcaption><span>§ 3.6</span> 为什么平均轨迹会撞上障碍物？${icon('out',14)}</figcaption></a></figure>
 </section>
 <section class="sections"><div class="heading"><h2>三章导读</h2><a href="${u}appendix/media/">${icon('video',17)}六段案例录像 ${icon('arrow',16)}</a></div>
 <p class="home-deck">${esc(desc)}</p><div class="home-tools"><a href="${u}guide/concepts/">${icon('list',17)}必懂概念清单 ${icon('arrow',15)}</a><a href="${u}appendix/slides/">${icon('page',17)}AIAA5032 原课件 ${icon('arrow',15)}</a></div>
 <div class="chapters">${chapters.map((g,i)=>{
   const [img,q,w,description]=teasers[i],start=urlFor(u,g.pages[0].path)
   return `<section><a class="teaser" href="${start}"><div class="teaser-media"><img src="${u}media/${img}" alt="${['OpenArmX 抓瓶','SuperMimic 人形机器人动作跟踪','OpenVLA 拿起粉色杯子'][i]}"></div><div class="meta">第 ${w} 周</div><h3><span>${cnChap(i+1)}</span>${g.title}${icon('arrow')}</h3><p>${q}</p></a><div class="minor">${description}</div>
   <div class="sublinks"><a href="${urlFor(u,g.pages.find(p=>p.path.endsWith('/reading')).path)}">课程与文献</a><a href="${urlFor(u,g.pages.find(p=>p.path.endsWith('/projects')).path)}">研究选题</a></div></section>`
 }).join('')}</div></section>
 <section class="project-home"><div class="heading"><h2>个人研究项目</h2><span>第 8–12 周</span></div>
 <p>选一个问题，在相同条件下比较两种方法。用一段演示、一张对照表和一个失败案例，说明你发现了什么。</p>
 <div class="plinks"><a href="${u}guide/project/#topics">比较六个选题 ${icon('arrow',15)}</a><a href="${u}guide/contribute/">提问与共同修订 ${icon('arrow',15)}</a></div></section>`
}
