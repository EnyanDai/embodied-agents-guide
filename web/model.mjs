// Pure arithmetic shared by the examples and the build checks.
export function scores(id,v){
 const pct=n=>(100*n).toFixed(1)+'%'
 const f=n=>n.toFixed(3)
 switch(id){
  case 'retry':{
   const {p,gamma}=v
   const value=p/(1-(1-p)*gamma**2)
   return {values:[p,value],message:`一次滑落后，要再用两步回到对准状态。折扣后的重试收益为 ${f(value-p)}，因此 V(B) = ${f(value)}。`}
  }
  case 'softmax':{
   // A shared offset cancels analytically, including for large scores.
   const {cup,bottle,offset}=v
   const p=1/(1+Math.exp(bottle-cup))
   return {values:[p,1-p],message:`加上同一个数后，两项分数是 ${(cup+offset).toFixed(1)} 和 ${(bottle+offset).toFixed(1)}。它们的差不变，选“杯”的概率仍为 ${pct(p)}。`}
  }
  case 'saycan':{
   const a=.9*v.can,b=.6*.9
   const text=Math.abs(a-b)<1e-8?'两项并列。':a>b?'先抓取可乐。':'先走到桌边。'
   return {values:[a,b],message:text+'抓取的语言分数固定为 0.9。当可行性为 0.60 时，两项得分都为 0.54。这些分数只用来排序。'}
  }
  case 'blend':{
   const y=165-172*v.weight/100
   const mid=(79+3*y)/4
   const collision=Math.abs(mid-79)<=28
   return {y,mid,collision,message:`上方占 ${v.weight}%，下方占 ${100-v.weight}%。${collision?'混合路径与障碍物相交。':'混合路径绕开了障碍物。'}${v.weight===50?'两条示范关于水平线对称，逐点平均正好穿过圆心。':'试着把比例调到 50%，再比较。'}`}
  }
  default: throw Error('Unknown model '+id)
 }
}
// Civil dates must follow calendar days even across timezone and DST boundaries.
export function validISO(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<'2000-01-01'||s>'2100-12-31')return false
 const n=Date.parse(s+'T00:00:00Z')
 return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s
}
export function dateAt(s,day){
 const d=new Date(s+'T00:00:00Z')
 d.setUTCDate(d.getUTCDate()+day)
 return d.toISOString().slice(0,10)
}
export function weekLabel(start,w,end=w){
 const a=dateAt(start,7*(w-1)),b=dateAt(start,7*end-1)
 const f=t=>(a.slice(0,4)===b.slice(0,4)?'':t.slice(0,5).replace('-',' 年 '))+Number(t.slice(5,7))+' 月 '+Number(t.slice(8))+' 日'
 return f(a)+' – '+f(b)
}
