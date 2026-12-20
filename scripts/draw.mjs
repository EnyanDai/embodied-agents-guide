import {esc} from './ui.mjs'
export const ink='#1b354e',blue='#225e8f',rust='#ad542b',gray='#627587',line='#b7c8d4',light='#e6eff6',pale='#f4f7fa',gold='#fbede3',white='#fff'
export const txt=(x,y,v,s=20,c=ink,w=500,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${s}" fill="${c}" font-weight="${w}">${esc(v)}</text>`
export const rect=(x,y,b,h,c=light,stroke='none',r=2,sw=1.6)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`
export const circle=(x,y,r=5,c=blue,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
export const path=(d,c=ink,w=2.5,fill='none',dash='',end='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash?' stroke-dasharray="'+dash+'"':''}${end?' marker-end="url(#'+end+')"':''}/>`
export const seg=(x,y,X,Y,c=line,w=2,dash='')=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,'none',dash)
export const arrow=(x,y,X,Y,c=blue,w=2.6)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,'none','',c===rust?'warm':'arr')
export const curve=(d,c=blue,w=2.6,dash='')=>path(d,c,w,'none',dash,c===rust?'warm':'arr')
export const label=(x,y,w,h,t,fill=light,c=ink,size=20)=>rect(x,y,w,h,fill)+txt(x+w/2,y+h/2+size*.34,t,size,c,650)
export const group=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
export const draw=(name,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 216" width="1000" height="540" role="img" aria-labelledby="caption">
<title id="caption">${esc(name)}</title>
<defs>${[['arr',blue],['warm',rust]].map(([id,c])=>`<marker id="${id}" orient="auto" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5"><path d="M0 0 L10 5 L0 10Z" fill="${c}"/></marker>`).join('')}</defs>
<g font-family="Inter, Arial, 'PingFang SC','Noto Sans CJK SC','Microsoft YaHei',sans-serif">${body}</g></svg>\n`
export function grip(x,y,s=1,gap=22){
 return group(x,y,s,rect(-13,-42,26,24,ink)+rect(-38,-19,76,18,blue)+[-1,1].map(z=>path(`M${z*29} -1L${z*gap} 14V44H${z*(gap-5)}`,ink,6)+circle(z*29,-10,4,white)).join(''))
}
export function bottle(x,y,s=1,c=blue){
 return group(x,y,s,path('M-8 -62V-51Q-17 -45 -17 -39V-4Q-17 0 -12 0H12Q17 0 17 -4V-39Q17 -45 8 -51V-62Z',c,2.4,white)+rect(-16,-34,32,21,light,'none',0)+rect(-10,-68,20,9,c)+path('M-12 -17Q-2 -23 0 -18T12 -20',c,2.5))
}
