// Numbers are stable URL keys. Readers see the cited edition's author and year.
const named={
 1:'张伟楠，马尔可夫决策过程',2:'北大，人工智能原理',3:'赵世钰，强化学习的数学原理',4:'张伟楠等，动手学强化学习',
 7:'浙大，人工智能',8:'张伟楠，无模型控制',15:'清华，大数据与机器智能',16:'清华，分词',17:'清华，语言建模',
 21:'清华，注意力机制',23:'北航，具身智能',25:'上海交大，扩散模型',30:'清华，提示模板',32:'伯克利，LLM Agents',35:'上海交大，AI Agent',
 38:'伯克利，Agentic AI',41:'Goodfellow et al., 2016',45:'Python 文档',46:'Zhang et al., 2023',47:'Gymnasium Robotics',48:'robomimic',
 50:'Zhao, 2025',54:'张伟楠，强化学习简介',68:'动手学强化学习，PPO',71:'SuperMimic 项目',72:'张伟楠，基于模型的强化学习',73:'张伟楠，值函数与策略',
 74:'张伟楠，深度强化学习',91:'Ichter，斯坦福讲座',92:'Pertsch, 2025',94:'Physical Intelligence, 2025',98:'动手学强化学习，SAC',
 24:'M. J. Kim et al., 2024',127:'S. Kim et al., 2024',
 101:'Agent Skills 规范',107:'DeepSeek-AI, 2025',109:'动手学深度学习，softmax',119:'AIAA5032，工具与技能',
 120:'Anthropic，Claude Code',121:'Anthropic，Skills',124:'OpenAI，Codex Cloud',125:'OpenAI，Codex 执行循环',
 133:'Yang et al., 2023',134:'AMAP CV Lab, 2026',
 139:'Rudin et al., 2022',150:'Kudo & Richardson, 2018',151:'Llama Team, 2024',
 163:'Nichol & Dhariwal, 2021',164:'Brohan et al., 2023a',165:'Brohan et al., 2023b',
 97:'Haarnoja et al., 2018b',145:'Haarnoja et al., 2018a'
}
export function citeLabel(r){
 if(named[r.n])return named[r.n]
 if(r.kind==='论文'){
   const first=r.author.split(/,| 等| · /)[0],year=r.author.match(/\b(?:19|20)\d\d\b/)
   if(!first||!year)throw Error('Missing author or year: '+r.title)
   return first+' et al., '+year[0]
 }
 if(r.n>=110&&r.n<=118)return '戴恩炎，AIAA5032 第 '+(r.n-106)+' 周'
 const course=r.title.match(/^(?:CS|CME|Data )[\w/-]+/)?.[0]
 if(course){
   const school=/Berkeley/.test(r.author)?'伯克利':'斯坦福'
   const lec=r.place.match(/(?:Lecture |第 )(\d+)(?: 讲)?/)?.[1]
   return school+' '+course+(lec?'，第 '+lec+' 讲':'')
 }
 return r.title.split(' · ')[0]
}
export const citeText=r=>'('+citeLabel(r)+')'
