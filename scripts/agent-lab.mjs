import {icon} from './ui.mjs'
export function dialogue(){
 const rows=[[true,'在 1 厘米处运行一次测试。'],[false,'预期停止，实际仍在前进。'],[true,'查看停止条件，检查等号。'],[false,'当前的判断是 distance < 1。']]
 return `<figure id="dialogue" class="sequence">
 <div class="roles"><b>助手</b><span>消息</span><b>用户代理</b></div>
 <ol>${rows.map(([right,text])=>`<li class="${right?'outbound':'inbound'}"><span>${text}</span>${icon(right?'arrow':'back',18)}</li>`).join('')}</ol>
 <figcaption>AutoGen 对话示意　助手选择操作，用户代理运行程序并返回结果。</figcaption></figure>`
}
export function boundary(){
 return `<figure id="boundary" class="boundary">
 <div class="trial"><b>停止条件</b>
 <div role="group" aria-label="切换停止条件"><button type="button" data-compare="strict" aria-pressed="true">距离 &lt; 1</button><button type="button" data-compare="inclusive" aria-pressed="false">距离 ≤ 1</button></div><span>单位　厘米</span></div>
 <div class="measure"><svg viewBox="0 0 580 95" role="img" aria-label="在 0.9、1.0、1.1 厘米处分别检查夹爪动作"><path d="M20 49H560" stroke="#abbaca" stroke-width="2"/><path d="M20 49H290" stroke="#255d85" stroke-width="5"/>
 ${[.9,1,1.1].map((d,i)=>`<g transform="translate(${108+i*182} 0)"><text y="25" text-anchor="middle">${d.toFixed(1)}</text><circle cy="49" r="7" stroke-width="3" stroke="${i===1?'#ac562d':'#255d85'}" fill="${i?'white':'#255d85'}"/><text y="83" text-anchor="middle" fill="${i===1?'#ac562d':'#183555'}">${i===0?'停止':i===1?'前进 ×':'前进'}</text></g>`).join('')}</svg></div>
 <figcaption aria-live="polite"><b>2 / 3 通过</b><span>恰好 1 厘米时仍前进，检查是否漏掉了等号。</span></figcaption></figure>`
}
