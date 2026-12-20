import fs from 'node:fs'
import {draw} from './draw.mjs'
import {gen} from './fig-gen.mjs'
import {rl} from './fig-rl.mjs'
const out='book/media/concepts/'
fs.mkdirSync(out,{recursive:true})
const captions={}
function add(id,title,body){
 if(captions[id]||!body||!title||/undefined|NaN|Infinity/.test(body))throw Error('Check figure '+id)
 captions[id]=title
 fs.writeFileSync(out+id+'.svg',draw(title,body))
}
rl(add)
gen(add)
fs.writeFileSync('book/figure-captions.json',JSON.stringify(captions,null,2)+'\n')
