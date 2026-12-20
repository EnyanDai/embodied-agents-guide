import {txt as t,rect as r,circle as dot,path as p,seg as l,arrow as a,curve as c,label as box,group,ink,blue,rust,gray,line,light,pale,gold,white,grip,bottle} from './draw.mjs'

const each=(xs,draw)=>xs.map(draw).join('')
const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('')
const rotate=(degrees,body)=>'<g transform="rotate('+degrees+')">'+body+'</g>'
const fade=(alpha,body)=>'<g opacity="'+alpha+'">'+body+'</g>'
const over=(x,X,y,color=blue)=>p('M'+x+' '+(y+7)+'v-7H'+X+'v7',color,2)
const under=(x,X,y,color=blue)=>p('M'+x+' '+(y-7)+'v7H'+X+'v-7',color,2)
const pink='#ab4869',rose='#f7d5de',sky='#b8d9ed'
const divide=(x,y,X,Y)=>l(x,y,X,Y,line,1.5)
function cup(x,y,s=1,color=blue){
 const glaze=color===pink?rose:sky
 return group(x,y,s,
  p('M17 -13C41 -20 36 8 16 8',color,5)+
  p('M-21 -22L-18 12C-17 23 18 23 19 12L21 -22Z',color,2.4,glaze)+
  p('M-21 -22a21 6 0 1 0 42 0a21 6 0 1 0 -42 0',color,2.3,white)+
  p('M-13 -9L-12 6',white,3.5))
}
function plate(x,y,s=1){
 return group(x,y,s,p('M-37 0a37 14 0 1 0 74 0a37 14 0 1 0 -74 0',gray,2.5,white)+
  p('M-27 0a27 9 0 1 0 54 0a27 9 0 1 0 -54 0',line,2,pale))
}
function glass(x,y,s=1){
 return group(x,y,s,p('M-24 -35L-18 27Q0 34 18 27L24 -35Z',blue,2.5,white)+
  p('M-20 -11Q-10 -16 0 -11T20 -11L16 25Q0 31 -16 25Z','none',0,sky)+
  p('M-24 -35Q0 -45 24 -35Q0 -24 -24 -35Z',blue,2,light)+l(-13,-4,-11,16,white,3))
}
function focus(x,y,w,h){
 return group(x,y,1,p('M0 13V0H13 M'+(w-13)+' 0H'+w+'v13 M0 '+(h-13)+'v13h13 M'+(w-13)+' '+h+'h13v-13',rust,3))
}
// A cell's shade represents a feature value schematically, never a measured score.
const band=(x,y,w,h,colors)=>each(colors,(color,i)=>r(x+i*w,y,w-2,h,color,'none',1))
const words=['把','杯子','放进','盒子']
const wordX=i=>56+96*i
const wordRow=(y,colors=[blue,blue,blue,blue])=>each(words,(word,i)=>
 box(wordX(i)-40,y,80,34,word,colors[i]===rust?gold:light,colors[i],21))

// Quantized pseudo-Gaussian texture in a small number of paths.
// A fixed seed makes the illustrations deterministic across builds.
function noise(seed,perturbation=0){
 const palette=['#254362','#537089','#7e95a7','#9aaebd','#b3c6d4','#d8e3ea','#f5f9fc']
 const pixels=palette.map(()=>'')
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/4294967296
 for(let y=0;y<13;y++)for(let x=0;x<13;x++){
  const normal=Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())
  const err=perturbation?Math.sin(x*17+y*13+perturbation)*.88:0
  const bin=Math.min(6,Math.max(0,Math.round(3+1.55*normal+err)))
  pixels[bin]+='M'+x*8+' '+y*8+'h8v8h-8Z'
 }
 return each(pixels,(d,i)=>p(d,'none',0,palette[i]))
}
function photo(x,y,size,amount,seed=0,angle=25,perturbation=0){
 const plane=group(52,52,1,rotate(angle,
  p('M0 -43Q6 -43 6 -27V-12L38 7V15L6 6L5 27L17 34V39L0 36L-17 39V34L-5 27L-6 6L-38 15V7L-6 -12V-27Q-6 -43 0 -43Z',ink,2.5,'#ffd267')+
  p('M-3 -25Q0 -30 3 -25M0 27V37',blue,2.5)+
  p('M-27 8L-11 3M27 8L11 3',rust,2.2)))
 return group(x,y,size/104,
  r(0,0,104,104,'#d4e9f4','none',0)+
  (amount<1?p('M7 24H28M13 18H22M76 86H96',white,4)+plane:'')+
  (amount?fade(amount,noise(seed,perturbation)):'')+r(0,0,104,104,'none',line,0,1.5))
}

export function gen(add){
 // Attention
 add('3.1','描述颜色时看杯身，判断位置还要看盘子。',
 each([6,206],(x,i)=>group(x,0,1,
  t(94,31,i?'蓝杯在哪里？':'左杯什么颜色？',22,ink,640)+
  r(0,47,188,155,pale,line,6)+
  p('M1 137L31 99H157L187 137V201H1Z','none',0,light)+
  cup(137,103,.85,pink)+cup(43,117,1.05)+plate(123,167,1.13)+
  (i?focus(9,77,73,67)+focus(75,145,100,44):focus(14,103,57,41))
 )))

 add('3.2','同一个矩阵把不同的输入特征变成不同的查询。',
 t(77,32,'输入特征 X',21,ink,650)+t(212,32,'共享矩阵',21,ink,650)+t(334,32,'查询 Q',21,blue,650)+
 each(['找蓝杯','找盘子'],(name,i)=>{
  const y=60+i*77
  return t(41,y+24,name,20)+band(80,y+2,21,30,i?[sky,blue,line]:[blue,sky,rust])+
   a(148,y+17,175,y+17)+a(249,y+17,279,y+17)+
   band(285,y+2,25,30,i?[line,rust,sky,blue]:[blue,sky,gray,light])
 })+
 r(181,51,62,130,pale,line,4)+t(207,122,'W',26,ink,650)+t(226,131,'Q',17,ink,650))

 add('3.3','沿一行比较两个键，深色表示匹配分数较高。',
 t(69,46,'查询',22,ink,650)+
 each([blue,pink],(color,i)=>{
  const x=194+132*i
  return cup(x-39,39,.79,color)+t(x+21,49,i?'粉杯键':'蓝杯键',19,color,620)
 })+
 each(['找蓝杯','找粉杯'],(name,i)=>{
  const y=72+i*66
  return t(69,y+35,name,21,ink,600)+repeat(2,j=>
   box(133+132*j,y,122,56,i===j?'高':'低',i===j?blue:light,i===j?white:gray,22))
 }))

 add('3.4','两个值向量按各自权重相乘，再逐项相加。',
 each([blue,pink],(color,i)=>{
  const y=42+62*i
  return cup(33,y,.9,color)+t(101,y+5,i?'粉杯值':'蓝杯值',20,color,650)+
   r(144,y-16,200,28,pale)+r(144,y-16,i?40:160,28,color)+
   t(369,y+6,i?'0.2':'0.8',21,color,660)
 })+
 divide(12,147,388,147)+
 t(200,189,'输出 ＝ 0.8 × 蓝杯值 ＋ 0.2 × 粉杯值',20,ink,630))

 add('3.5','“它”可以从同一句话里的“蓝杯”读取信息。',
 c('M190 85C190 30 84 30 84 85')+t(137,28,'查询与键匹配',20,blue,640)+
 each([['拿起',7,48],['蓝杯',59,50],['把',125,37],['它',166,48],['放到',218,56],['盘子',278,56],['上',338,49]],
  ([word,x,w],i)=>box(x,90,w,40,word,i===1?blue:i===3?rust:pale,i===1||i===3?white:ink,21))+t(117,116,'，',21)+
 c('M84 135C84 187 190 187 190 135',rust)+t(137,204,'读取值向量',20,rust,640)+
 cup(309,54,.9)+plate(338,170,1.15))

 add('3.6','点积除以 √64 得到 2，之后才计算权重。',
 t(58,32,'点积',21,ink,620)+t(344,32,'缩放后',21,ink,620)+
 r(19,53,78,120,blue)+t(58,121,'16',25,white,700)+
 r(305,158,78,15,rust)+t(344,145,'2',25,rust,700)+
 a(111,113,288,113)+t(199,93,'÷ √64',25,blue,680)+t(199,148,'键有 64 维',20)+
 l(9,174,391,174,gray,2)+t(199,203,'两根柱子都表示分数',19,gray,550))

 add('3.7','文字给出查询，图像区域提供键和值。',
 t(47,46,'文字',21,ink,650)+
 each([['拿起',100,70],['蓝色的',181,93],['杯子',285,84]],([word,x,w],i)=>box(x,17,w,43,word,i===1?blue:light,i===1?white:blue,21))+
 t(47,107,'查询 Q',19,blue,600)+
 c('M227 63Q198 98 133 120',blue,4)+c('M227 63V120',blue,2)+c('M227 63Q262 94 328 120',blue,2)+
 t(47,163,'图像',21,ink,650)+t(47,192,'键和值',19,rust,620)+
 repeat(3,i=>r(89+i*99,126,90,76,pale,line,4))+
 cup(128,169,1.15)+cup(227,169,1.15,pink)+plate(332,166,1.04))

 // Transformer
 add('3.8','解码器通过交叉注意力读取原文的编码结果。',
 t(89,27,'编码器',22,ink,650)+t(308,27,'解码器',22,ink,650)+
 r(6,38,166,129,pale,line,5)+r(225,38,166,129,pale,line,5)+
 box(13,62,152,33,'前馈网络',light,ink,20)+a(89,117,89,98)+
 box(13,120,152,33,'自注意力',blue,white,20)+
 box(232,44,152,32,'前馈网络',light,ink,20)+
 box(232,86,152,32,'交叉注意力',gold,rust,20)+
 box(232,128,152,32,'因果自注意力',blue,white,20)+
 a(308,86,308,76)+a(308,128,308,118)+c('M165 79H198V102H229',rust)+
 t(89,204,'原文',20,blue,620)+t(308,204,'译文前缀',20,blue,620)+
 a(89,184,89,155)+a(308,184,308,162))

 add('3.9','“杯子”的词向量相同，加上的位置向量不同。',
 repeat(4,i=>t(wordX(i),30,'位置 '+(i+1),20,gray,600)+
  l(wordX(i),45,wordX(i),189,line,2,'4 5'))+
 wordRow(52,[ink,rust,ink,ink])+
 each(['把','盒子','放进','杯子'],(word,i)=>
  box(wordX(i)-40,146,80,34,word,i===3?gold:light,i===3?rust:ink,21))+
 c('M152 90C152 125 344 105 344 141',rust,3))

 add('3.10','两个头可同时关注不同位置，结果拼接后再变换。',
 wordRow(10,[ink,blue,rust,blue])+
 c('M241 47Q231 98 152 48',blue,3)+c('M255 47Q273 98 344 48',rust,3)+
 t(181,97,'头一',19,blue,600)+t(312,97,'头二',19,rust,600)+
 band(136,107,30,24,[sky,blue,line])+band(267,107,30,24,[gold,rust,rose])+
 a(181,135,216,156)+a(312,135,277,156,rust)+
 t(79,178,'拼接',21,ink,620)+
 band(127,158,40,28,[sky,blue,line,gold,rust,rose])+
 t(247,208,'再做线性变换',19,ink,580))

 add('3.11','第三行能读前三个位置，第四个位置的权重为零。',
 t(60,26,'查询',20,gray,610)+
 each(words,(word,i)=>t(151+i*68,26,word,20,ink,610)+
  t(60,60+i*37,word,20,i===2?rust:ink,i===2?700:540)+
  repeat(4,j=>{
   const x=151+j*68,y=53+i*37
   return r(x-31,y-16,62,32,j<=i?light:pale)+
    (j<=i?dot(x,y,7,blue):p('M'+(x-6)+' '+(y-6)+'l12 12m0 -12l-12 12',rust,2.7))
  }))+
 r(114,109,278,36,'none',rust,3,2.3)+
 dot(125,198,6,blue)+t(167,205,'可见',19,ink,550)+
 p('M226 192l12 12m0 -12l-12 12',rust,2.7)+t(275,205,'屏蔽',19,ink,550))

 add('3.12','各位置独立经过同一个前馈网络。',
 t(200,26,'各列共享参数',21,ink,650)+over(27,373,37,gray)+
 repeat(4,i=>{
  const color=i===2?rust:blue
  return group(wordX(i),0,1,
   repeat(2,j=>repeat(3,k=>
    l(j*32-16,133,k*28-28,96,line,1.7)+l(k*28-28,96,j*32-16,59,line,1.7)))+
   repeat(3,k=>dot(k*28-28,96,7,color))+
   repeat(2,j=>dot(j*32-16,59,7,white,color,2.5)+dot(j*32-16,133,7,white,color,2.5))+
   a(0,169,0,146,color))
 })+wordRow(173,[blue,blue,rust,blue]))

 add('3.13','输入绕过子层，在加号处与子层输出逐项相加。',
 t(191,30,'保留输入 x',21,rust,640)+
 c('M64 123V70Q64 54 80 54H288Q304 54 304 70V101',rust,3)+
 t(25,131,'x',26,ink,650)+l(40,123,65,123,blue,3)+dot(64,123,5,blue)+a(65,123,99,123)+
 box(102,100,113,46,'注意力',light,blue,22)+a(216,123,280,123)+
 t(246,111,'F(x)',19,blue,620)+
 dot(304,123,18,white,blue,2.8)+p('M294 123h20M304 113v20',blue,3)+
 a(304,144,304,172)+t(304,201,'x + F(x)',23,ink,660))

 add('3.14','层归一化沿同一个位置的特征维度计算统计量。',
 wordRow(11,[blue,blue,rust,blue])+
 each([[25,45,17,55],[57,23,45,15],[18,54,26,42],[27,47,60,36]],(features,i)=>
  group(wordX(i),0,1,r(-40,57,80,91,i===2?gold:pale,i===2?rust:line,3)+
   each(features,(w,j)=>r(-30,68+j*20,w,10,i===2?rust:blue))))+
 under(208,288,158,rust)+a(248,159,248,179,rust)+
 t(200,204,'只用“放进”这一列求均值和方差',20,ink,620))

 // Autoregressive language modelling
 add('3.15','按这种切法，“玻璃杯”有三个字、两个词元。',
 glass(70,112,1.8)+
 t(254,43,'玻璃杯',29,ink,680)+
 c('M238 54Q188 60 188 93')+c('M273 54Q321 60 321 93',rust)+
 box(133,98,110,51,'玻璃',light,blue,26)+box(266,98,110,51,'杯',gold,rust,26)+
 under(133,243,160)+under(266,376,160,rust)+
 t(188,193,'词元一',21,blue,600)+t(321,193,'词元二',21,rust,600))

 // The six pieces and IDs come from the toy vocabulary in CS336 A1, page 11.
 // Draw the space sign explicitly so the diagram also works without a U+2420 glyph.
 add('3.16','在这张小词表中，六个编号可以还原原句。',
 t(34,34,'原文',20,gray,620)+t(211,34,'the cat ate',25,ink,650)+
 a(211,40,211,61)+
 t(34,91,'词元',20,gray,620)+t(34,160,'编号',20,gray,620)+
 each([['the',9],['c',7],['a',1],['t',5],['at',10],['e',3]],([token,id],i)=>{
  const x=89+48*i,space=i===1||i===4
  return r(x-22,64,44,39,space?gold:light)+
   (space?p('M'+(x-18)+' 85v6h11v-6',rust,2):'')+
   t(x+(space?6:0),91,token,22,space?rust:blue,660)+a(x,107,x,126)+
   box(x-22,131,44,40,id,pale,ink,22)
 })+
 c('M355 151H382V24H287',rust,2.4)+
 p('M69 193v6h12v-6',rust,2.3)+t(146,204,'表示空格',19,rust,620)+
 t(293,204,'沿橙线解码',19,rust,620))

 add('3.17','同一段上文可以接出不同的候选词元。',
 t(95,73,'已有上文',21,gray,600)+
 box(5,86,181,48,'请把水倒进玻璃',light,ink,22)+
 c('M189 110Q222 110 242 54')+c('M189 110Q222 110 242 164',rust)+
 box(248,30,54,48,'杯',blue,white,24)+glass(353,61,1.15)+
 box(248,139,54,48,'瓶',rust,white,24)+bottle(353,201,1.12,rust)+
 t(94,168,'下一词元？',21,blue,640))

 add('3.18','选出的“瓶”成为下一轮预测的已知条件。',
 each(['上文','第 1 步','第 2 步'],(name,i)=>{
  const y=12+74*i
  return t(44,y+27,name,20,gray,590)+
   box(89,y,165,41,'请把水倒进玻璃',light,ink,20)+
   (i>0?box(259,y,55,41,'瓶',i===1?rust:gold,i===1?white:rust,22):'')+
   (i===2?box(319,y,55,41,'里',blue,white,22):'')
 })+a(171,56,171,82)+a(171,130,171,156)+a(286,130,286,156,rust))

 const cupProb=Math.exp(2)/(Math.exp(2)+Math.exp(1))
 add('3.19','两个分数同时加 3，softmax 概率保持不变。',
 t(64,31,'杯 / 瓶分数',20,ink,650)+
 t(218,31,'杯',21,blue,670)+t(349,31,'瓶',21,rust,670)+
 each(['2，1','5，4'],(scores,i)=>{
  const y=49+100*i,split=128+258*cupProb
  return t(64,y+31,scores,23,ink,600)+
   r(128,y,split-128,46,blue,'none',0)+r(split,y,386-split,46,rust,'none',0)+
   t((128+split)/2,y+31,(100*cupProb).toFixed(1)+'%',21,white,680)+
   t((split+386)/2,y+30,(100*(1-cupProb)).toFixed(1)+'%',19,white,680)
 })+a(33,89,33,148,rust)+t(77,127,'各加 3',19,rust,640)+
 t(256,128,'概率不变',20,gray,590))

 add('3.20','沿“杯、里”这条路径把两步的条件概率相乘。',
 box(4,65,75,44,'…玻璃',light,ink,21)+
 a(83,85,163,45)+a(83,90,163,132)+
 t(112,48,'0.7',21,blue,650)+t(111,139,'0.3',19,gray,560)+
 box(168,22,67,40,'杯',blue,white,22)+box(168,116,67,40,'其他',pale,gray,19)+
 a(238,41,317,31)+a(238,48,317,103)+
 t(277,24,'0.6',21,blue,650)+t(269,104,'0.4',19,gray,560)+
 box(323,10,70,40,'里',blue,white,22)+box(323,89,70,40,'其他',pale,gray,19)+
 divide(13,169,387,169)+t(200,200,'0.7 × 0.6 ＝ 0.42',24,ink,670))

 const lossX=q=>53+311*q,lossY=q=>164+42*Math.log(q)
 add('3.21','真实词元的概率从 0.1 升到 0.7，损失随之下降。',
 each([0,1,2,3],value=>l(53,164-42*value,364,164-42*value,line,1.3,'5 5')+
  t(34,170-42*value,value,18,gray,540))+
 p('M53 18V164H380',ink,2)+
 t(90,23,'损失',19,gray,600)+r(174,22,182,37,white)+t(265,46,'损失 ＝ −ln p',23,ink,650)+
 p(repeat(97,i=>{
  const q=(4+i)/100
  return (i?'L':'M')+lossX(q).toFixed(2)+' '+lossY(q).toFixed(2)
 }),blue,3.6)+
 each([.1,.7],q=>{
  const x=lossX(q),y=lossY(q)
  return l(x,y,x,164,rust,2,'4 4')+dot(x,y,5.5,rust)+
   t(x+36,y-9,(-Math.log(q)).toFixed(2),20,rust,630)+t(x,185,q,18,ink,540)
 })+t(364,185,'1',18,ink,540)+t(205,209,'真实词元的概率 p',19,ink,600))

 // Pretraining and post-training
 const sequence=['请','把','水','倒进','玻璃','杯']
 add('3.22','训练目标直接取自原文中下一个位置的词元。',
 t(199,29,'原文　请把水倒进玻璃杯',21,ink,630)+
 t(36,82,'输入',20,gray,620)+t(36,157,'目标',20,gray,620)+
 repeat(5,i=>{
  const x=69+i*65
  return box(x,54,59,39,sequence[i],light,ink,21)+
   a(x+29.5,97,x+29.5,125,i===4?rust:blue)+
   box(x,129,59,39,sequence[i+1],i===4?rust:gold,i===4?white:rust,21)
 })+
 under(69,388,177,rust)+t(229,203,'用预测损失更新参数',20,rust,630))

 const weights=[blue,sky,gray,sky]
 add('3.23','同一段问答，用于后训练时才更新参数。',
 t(200,29,'同一段示范问答',22,ink,670)+
 c('M184 35Q100 35 100 58')+c('M216 35Q300 35 300 58',rust)+
 divide(200,64,200,199)+
 each(['放入提示','用于后训练'],(label,i)=>{
  const x=100+i*200,color=i?rust:blue
  return t(x,86,label,21,color,650)+
   band(x-89,108,17,36,weights)+a(x-15,126,x+16,126,color)+
   band(x+24,108,17,36,i?[rust,sky,blue,gold]:weights)+
   t(x,185,i?'模型参数更新':'模型参数不变',20,color,610)
 }))

 add('3.24','输入给出场景和指令，示范回答提供训练目标。',
 cup(44,56,1.13)+cup(117,56,1.13,pink)+
 box(175,25,211,48,'指令　拿起杯子',light,ink,21)+
 c('M80 83V96H200V115')+p('M282 77V96H200',blue,2.6)+
 t(55,147,'示范',21,ink,620)+
 each(['请问','要','拿','哪','一只','？'],(word,i)=>{
  const x=[105,167,209,251,293,355][i]
  return box(x,119,word.length===2?58:38,39,word,gold,rust,21)
 })+under(105,393,169,rust)+t(249,199,'逐词元计算损失',20,rust,650))

 add('3.25','偏好数据记录评价者更认可哪条回答。',
 t(13,29,'指令',20,gray,610,'start')+t(106,29,'拿起杯子',21,ink,650,'start')+
 cup(310,28,.72)+cup(361,28,.72,pink)+
 divide(12,46,388,46)+
 each(['请问要拿哪一只？','我拿蓝杯'],(text,i)=>{
  const y=59+49*i
  return dot(34,y+19,18,i?gray:blue)+t(34,y+26,i?'乙':'甲',21,white,660)+
   r(69,y,201,39,i?pale:light)+t(86,y+27,text,21,i?ink:blue,600,'start')
 })+
 p('M276 78H289V128H276M289 103H306',ink,2)+
 t(350,88,'偏好',19,gray,620)+t(350,122,'甲 > 乙',21,rust,670)+
 divide(12,164,388,164)+t(200,196,'用比较结果训练奖励模型',20,ink,630))

 add('3.26','四次回答的得分与组内均值 0.5 比较。',
 t(68,29,'回答',20,ink,640)+t(157,29,'得分',20,ink,640)+t(294,29,'得分减均值',20,ink,640)+
 divide(8,39,392,39)+l(293,45,293,199,ink,2)+
 each(['5','答案是 5','4','6'],(answer,i)=>{
  const y=65+39*i,score=i<2?1:0,color=score?blue:rust
  return t(68,y+7,answer,21,ink,560)+t(157,y+7,score,22,color,670)+
   r(score?294:205,y-14,87,28,color,'none',1)+t(score?337:248,y+7,score?'+0.5':'−0.5',20,white,640)
 }))

 // Diffusion. The image panels are schematic, not generated samples.
 add('3.27','从随机噪声出发，一步步生成新的图像。',
 t(200,33,'反复采样',22,blue,640)+a(71,49,330,49)+
 each([1,.54,0],(amount,i)=>photo(8+140*i,67,104,amount,30+i)+
  t(60+140*i,201,['随机噪声','逐渐成形','清晰图像'][i],20,ink,600))+
 a(115,119,144,119)+a(255,119,284,119))

 add('3.28','每一步都减弱图像信号，再混入独立的高斯噪声。',
 photo(8,42,91,0)+t(54,29,'原图',21,ink,620)+
 t(118,98,'＋',25,ink,620)+photo(139,42,91,1,25)+t(184,29,'高斯噪声',21,ink,620)+
 a(234,88,292,88)+photo(298,42,91,.55,25)+t(343,29,'加噪后',21,ink,620)+
 under(8,230,149,gray)+t(119,178,'按比例混合',20,gray,620)+
 t(199,205,'信号系数² ＋ 噪声系数² ＝ 1',20,blue,640))

 add('3.29','网络估计加入的噪声，训练时用已知噪声核对。',
 photo(7,24,79,.59,34)+t(46,130,'带噪图',20,ink,610)+
 box(6,150,83,39,'步数 k',light,blue,20)+
 c('M89 64H107V93H124')+c('M92 169H107V124H124')+
 box(127,78,66,62,'网络',blue,white,20)+
 c('M196 109H211V38H231')+
 photo(236,8,61,1,34,0,7)+t(266,93,'预测值',19,blue,620)+
 photo(236,116,61,1,34)+t(266,201,'真实值',19,rust,630)+
 p('M302 38H341V73 M302 146H341V111',gray,2)+
 t(344,99,'比较',20,ink,650))

 add('3.30','每次采样都更新图像，同一个去噪网络反复使用。',
 t(54,29,'第 k 步',21,ink,650)+t(344,29,'第 k−1 步',20,ink,650)+
 photo(9,47,90,.64,15)+photo(299,47,90,.42,16)+
 a(102,92,133,92)+box(136,59,127,66,'去噪与采样',light,blue,21)+a(266,92,296,92)+
 t(199,156,'网络参数固定',20,gray,600)+
 c('M344 142V169Q344 181 332 181H66Q54 181 54 169V142',rust)+
 t(200,207,'还没到最后一步就继续',19,rust,600))

 const levelCurve=fn=>repeat(61,i=>(i?'L':'M')+(47+5.4*i).toFixed(1)+' '+(166-111*fn(i*Math.PI/120)).toFixed(2))
 add('3.31','沿前向过程，原图信号减弱，噪声逐渐增强。',
 l(30,23,70,23,blue,3.5)+t(117,30,'信号系数',20,blue,640)+
 l(212,23,252,23,rust,3.5,'7 5')+t(302,30,'噪声系数',20,rust,640)+
 l(47,54,371,54,line,1.4,'4 5')+p('M47 45V166H378',ink,2)+
 t(26,61,'1',19,gray,520)+t(26,172,'0',19,gray,520)+
 p(levelCurve(Math.cos),blue,3.6)+p(levelCurve(Math.sin),rust,3.6,'none','7 5')+
 t(65,200,'低噪声',19,gray,600)+t(206,200,'加噪步数',20,ink,610)+t(346,200,'高噪声',19,gray,600))

 add('3.32','文字条件相同，不同起点仍能生成不同的飞机。',
 box(104,7,192,39,'条件　黄色飞机',light,ink,21)+
 c('M163 48Q163 66 91 75')+c('M237 48Q237 66 309 75')+
 photo(41,80,100,0,0,-48)+photo(259,80,100,0,0,35)+
 t(91,205,'结果一',20,blue,640)+t(309,205,'结果二',20,blue,640)+
 photo(173,82,54,1,1)+photo(173,148,54,1,11)+
 a(168,109,144,109,rust)+a(232,175,256,175,rust))

 // Vision-language-action models
 add('3.33','结合图片和问题，模型可以描述蓝杯的位置。',
 r(10,15,140,90,pale,line)+cup(45,66,.89,pink)+cup(109,66,.89)+
 box(10,125,140,57,'蓝杯在哪边？',light,ink,19)+
 a(156,60,186,88)+a(156,151,186,122)+
 r(191,67,78,78,light,blue)+t(230,113,'VLM',23,blue,680)+
 a(275,106,304,106)+t(350,113,'右边',23,ink,650))
 add('3.34','指令选定目标，画面决定夹爪应向哪边移动。',
 r(10,10,380,196,pale,line,6)+
 p('M11 163L54 132H346L389 163V204H11Z','none',0,light)+
 box(232,24,141,42,'拿起蓝杯',white,ink,22)+
 cup(84,159,1.35,pink)+cup(306,159,1.35)+
 grip(160,63,1.02,34)+
 c('M206 77Q273 74 300 110',rust,3.5)+
 t(252,116,'向右',20,rust,650)+
 t(84,60,'夹爪',20,blue,620)+l(106,66,131,78,blue,1.8))

 add('3.35','每个动作分量在两个百分位数之间等分成 256 档。',
 t(200,30,'训练数据中一个分量的取值',21,ink,630)+
 t(20,70,'第 1 百分位',19,blue,600,'start')+t(380,70,'第 99 百分位',19,blue,600,'end')+
 l(8,88,392,88,line,2.5)+l(23,88,377,88,blue,4)+
 l(23,79,23,98,blue,2.5)+l(377,79,377,98,blue,2.5)+
 each([0,1,2,253,254,255],(value,i)=>{
  const x=23+49*i+(i>=3?62:0)
  return box(x,111,47,44,value,i%2?light:sky,ink,20)
 })+t(200,139,'…',24,gray,670)+
 under(23,377,168,blue)+t(200,197,'256 个等宽区间',21,blue,660))

 add('3.36','七个词元合起来，表示一个控制时刻的完整动作。',
 group(89,46,1,a(0,13,43,13)+a(0,13,0,-29)+a(0,13,-32,34)+dot(0,13,4.5,blue))+
 group(248,42,1,c('M-29 6A29 25 0 1 1 15 22',rust,3)+dot(0,0,5,rust))+
 grip(355,44,.69,28)+
 t(90,103,'平移',20,blue,650)+t(248,103,'旋转',20,rust,650)+t(355,103,'夹爪',20,ink,650)+
 each(['Δx','Δy','Δz','转 1','转 2','转 3','开合'],(value,i)=>
  box(13+53*i,116,50,41,value,i<3?light:i<6?gold:pale,i<3?blue:i<6?rust:ink,19))+
 under(13,381,170,gray)+t(197,199,'同一时刻的七个分量',21,ink,640))

 add('3.37','两组视觉特征拼接后，投影到词向量的维度。',
 cup(34,59,1.02)+
 c('M71 54Q83 54 91 28')+c('M71 55Q83 55 91 82',rust)+
 t(143,34,'DINOv2',21,blue,630)+t(143,91,'SigLIP',21,rust,630)+
 band(193,10,15,34,[blue,sky,blue])+band(193,66,15,34,[gold,rust,rose])+
 c('M242 27H265V37H289')+c('M242 83H265V72H289',rust)+
 band(295,33,15,44,[blue,sky,blue,gold,rust,rose])+
 t(340,100,'拼接',19,ink,620)+
 c('M303 82Q274 126 165 128')+
 t(132,136,'投影',20,blue,630)+
 a(133,142,133,163)+
 t(42,194,'图像',19,blue,620)+band(78,167,27,38,[blue,sky,line,ink])+
 t(230,194,'文字',19,rust,620)+band(273,167,27,38,[gold,gray,rust,rose]))

 add('3.38','两次位移落到同一档，解码时都取中点 3 毫米。',
 t(200,30,'示范位移（毫米）',21,ink,630)+
 r(50,80,300,36,light)+l(11,98,389,98,gray,2)+
 each([2,2.5,3,3.5,4],(value,i)=>{
  const x=50+i*75
  return l(x,86,x,110,i%2?rust:blue,2.3)+t(x,68,value,21,i%2?rust:ink,630)+
   (i%2?dot(x,98,7,rust):'')
 })+
 c('M125 112Q125 152 188 157',rust,2.6)+c('M275 112Q275 152 212 157',rust,2.6)+
 l(200,118,200,150,blue,2,'4 4')+dot(200,157,7,blue)+
 t(200,195,'解码位移　3 毫米',22,blue,650))

 // Diffusion Policy. Blue blocks mark execution, not individual denoising iterations.
 const piece=(x,y,s=1,angle=0)=>group(x,y,s,rotate(angle,
  p('M-36 -29H36V-9H11V40H-11V-9H-36Z',ink,2.4,sky)))
 const scattered=[[21,118],[56,67],[27,26],[79,116],[17,62],[82,19],[28,96],[93,69]]
 const planned=[[21,118],[31,113],[41,109],[51,106],[61,104],[70,100],[77,94],[79,85]]
 add('3.39','观测保持不变，去噪把一组随机数逐渐变成动作序列。',
 each([0,.6,1],(progress,i)=>group(7+138*i,0,1,
  r(0,11,110,149,pale,line,5)+piece(68,54,.65)+
  (i===2?p('M21 118L31 113L41 109L51 106L61 104L70 100L77 94L79 85',blue,2.5):'')+
  each(scattered,([x,y],j)=>dot(x+(planned[j][0]-x)*progress,y+(planned[j][1]-y)*progress,4.4,j===7?rust:blue))+
  t(55,194,['随机起点','去噪中','动作序列'][i],20,ink,620)))+
 a(121,87,141,87)+a(259,87,279,87))

 add('3.40','沿时间读，每一格都是一个完整的控制动作。',
 each(['t','t+1','t+2','t+3'],(time,i)=>group(7+98*i,0,1,
  t(46,29,time,22,ink,620)+
  r(0,43,92,111,pale,line,4)+
  piece(47,88-(i===3?13:0),.69)+
  dot([14,32,47,47][i],[136,132,123,110][i],7,rust)+
  a([14,32,47,47][i],[136,132,123,110][i]+10,[32,47,47,47][i]+(i<2?6:0),[132,123,110,97][i]+(i<2?9:0),rust,2.4)+
  box(0,165,92,39,['接近','对准','接触','推动'][i],blue,white,20))))

 // In the paper's eight-cell example the first two time indices are in the past.
 const plan=(x,y,w,h)=>repeat(8,i=>r(x+i*w,y,w-3,h,i<2?pale:i<6?blue:sky,i<2?line:'none',2))
 add('3.41','执行四步，再根据新观测从 t+4 开始下一轮。',
 t(89,29,'t',22,ink,640)+t(217,29,'t+4',22,ink,640)+
 l(89,38,89,103,line,1.5,'4 4')+l(217,38,217,184,line,1.5,'4 4')+
 plan(10,55,32,37)+plan(138,137,32,37)+
 t(320,81,'本轮计划',21,ink,620)+t(69,163,'下一轮',21,ink,620)+
 under(74,199,101,rust)+
 c('M139 102V115H217V133',rust)+t(295,123,'重新观测',19,rust,630)+
 under(202,327,183,rust)+t(264,206,'再执行四步',19,rust,620))

 add('3.42','两条绕行路径都可行，逐点平均却会碰到障碍。',
 dot(200,108,45,gold,rust,2.5)+
 c('M24 108C69 108 107 25 200 25S331 108 376 108',blue,3.5)+
 c('M24 108C69 108 107 191 200 191S331 108 376 108',blue,3.5)+
 l(24,108,376,108,rust,3,'8 6')+
 dot(24,108,7,white,ink,3)+dot(376,108,7,ink)+
 t(51,39,'上方',20,blue,620)+t(51,190,'下方',20,blue,620)+
 t(200,98,'障碍',20,rust,620)+t(200,136,'50%',20,rust,650)+t(296,99,'平均',19,rust,620))

 add('3.43','连续三帧显示 T 形块正在顺时针转动。',
 each(['t−2','t−1','t'],(time,i)=>{
  const x=65+135*i
  return t(x,29,time,22,ink,630)+
   r(x-56,43,112,113,pale,line,4)+piece(x,99,1,[-32,-5,22][i])+
   (i===2?c('M338 54A45 45 0 0 1 380 95',rust,3):'')
 })+
 under(9,391,169,gray)+t(200,199,'观测历史　3 步',21,ink,630))

 add('3.44','一次预测覆盖八个时刻，其中四步在本轮执行。',
 t(200,29,'一次预测　8 步',22,ink,650)+over(14,387,41,gray)+
 each(['t−2','t−1','t','t+1','t+2','t+3','t+4','t+5'],(time,i)=>
  t(36+i*47,78,time,19,ink,590))+
 plan(14,91,47,50)+
 under(14,105,152,gray)+under(108,293,152,blue)+under(296,387,152,gray)+
 t(59,182,'过去',20,gray,610)+t(200,182,'本轮执行',20,blue,650)+t(342,182,'暂不执行',19,gray,610)+
 t(59,206,'2 步',19,gray,560)+t(200,206,'4 步',19,blue,640)+t(342,206,'2 步',19,gray,560))

 add('3.45','同样执行八步，执行时域越短，重规划越频繁。',
 t(199,28,'箭头标出每轮计划的起点',20,ink,620)+
 each([2,4],(length,i)=>{
  const y=69+i*82
  return t(49,y+27,'每 '+length+' 步',20,ink,620)+
   repeat(8,j=>r(101+j*36,y,32,39,Math.floor(j/length)%2?sky:blue))+
   repeat(8/length,j=>a(117+j*36*length,y-25,117+j*36*length,y-3,rust))
 })+l(101,202,385,202,gray,1.7)+repeat(9,i=>l(101+i*35.5,198,101+i*35.5,207,gray,1.6)))
}
