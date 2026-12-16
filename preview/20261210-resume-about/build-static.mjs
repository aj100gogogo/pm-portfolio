// Run node build-static.mjs after editing index.html. Commit generated HTML and sitemap together.
import {readFileSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const file=name=>new URL(name,import.meta.url)
const source=readFileSync(file('index.html'),'utf8')
function generate(s){
 const base=s.match(/rel="canonical" href="([^"]+)"/)[1],pages={},person=JSON.parse(s.match(/application\/ld\+json">(.+?)<\/script>/)[1]).mainEntity
 const sections=s.split('<section class="page ').slice(1),get=id=>sections.find(x=>x.split('>')[0].includes(`id="${id}"`)).replace(/^[^>]*>/,'').trim().replace(/<\/section>$/,'')

 const nav=s.match(/<nav class="reading-list"[^>]*>(.*?)<\/nav>/)[1]
 const style=`*{box-sizing:border-box}body{max-width:900px;margin:auto;padding:clamp(18px,5vw,56px);color:#26282d;background:#faf9f6;font:16px/1.72 system-ui,sans-serif;overflow-wrap:anywhere}nav,.tags,.method-shared-tags{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:.88rem}a{color:#235591;text-underline-offset:4px}h1,h2,h3,p{margin:0 0 .5em}h1{font-size:clamp(26px,5vw,38px);margin-top:24px}h2{font-size:1.35em;margin-top:1.5em;border-bottom:1px solid #9aabbb;padding-bottom:8px}h3{font-size:1.05em;margin-top:12px}article{border-bottom:1px solid #d1d8df;padding:18px 0}time,.company,.cv-number,.cv-status,.learn-type,small{color:#506478;font-size:.9em}dt,b{font-weight:650}dd{margin:0 0 12px}.company{margin-bottom:8px}.role h3{margin:0}.cv-flow-diagram,.cv-result-feature,.resume-stats,.method-shared,.model-panel,.tool-groups,.tags{background:#eaf0f5;padding:14px;border-radius:10px;margin:12px 0}.cv-result-feature h2{margin:0;font-size:1.15em}.cv-flow-diagram{font-size:.9em}.cv-flow-arrow{margin:0 6px}.cv-flow-num{display:none}ol{padding-left:1.5em}li{margin-bottom:10px}figure{margin:14px 0}svg{max-width:100%;height:auto}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:.87em}td,th{border:1px solid #bdc8d3;padding:6px;text-align:left}figcaption span,.role time,.method-explain a{display:block}.tool-groups b,.resume-stats b{margin-right:12px}.tags span{font-weight:600}.model-panel h4{margin:0}.diagram-node{fill:#fff;stroke:#576f87}svg text{fill:#263846;font-size:11px}svg path:not([fill]){stroke:#526578;fill:none}.diagram-arrow{stroke:#526578}svg{display:block;width:100%;max-width:520px;margin:auto}.model-panel{break-inside:avoid}.role-links a{margin-right:10px;font-size:.9em}article:target{border-top:3px solid #325780}footer{margin-top:30px}@page{size:A4;margin:14mm}@media print{nav,footer,.back,.inline-link,.toc,.role-links,.role-extra{display:none}body{padding:0;font-size:10pt;line-height:1.4}h2,h3{break-after:avoid}article{padding:6px 0}.role,figure,.cv-flow-step,.brief{break-inside:avoid}.full+article,#cases{break-before:page}a{color:inherit;text-decoration:none}}`
 function write(key,title,html,extra={}){
 const url=base+key+'.html',meta={'@context':'https://schema.org','@type':key==='resume'?'ProfilePage':'CollectionPage',name:title,url,inLanguage:'zh-Hant',author:person,...extra}
 let doc=`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>薛仲堯｜${title}</title><link rel="canonical" href="${url}"><meta property="og:title" content="薛仲堯｜${title}"><meta property="og:url" content="${url}"><meta property="og:image" content="${s.match(/property="og:image" content="([^"]+)"/)[1]}"><script type="application/ld+json">${JSON.stringify(meta)}</script><style>${style}</style></head><body><nav><a href="./">互動首頁</a>${nav}</nav><main>${html}</main><footer><a href="./">回互動首頁 ↗</a></footer></body></html>`
 pages[key+'.html']=doc
 }
 function clean(x){
 const labels={}
 for(const m of x.matchAll(/data-target="([^"]+)">([^<]*)<\/button>/g))labels[m[1]]=m[2]
 return x.replace(/<a data-outline="[^"]*"[^>]*>.*?<\/a>/g,'').replace(/<a href="#cases" data-term="[^"]+">(.*?) ↗<\/a>/g,'<span>$1</span>').replace(/<div class="(?:cv-tabs|model-tabs)"[^>]*>[\s\S]*?<\/div>/g,'').replace(/<button\b[^>]*>[\s\S]*?<\/button>/g,'').replace(/<div class="cv-next">[\s\S]*?<\/div>/g,'').replace(/<a class="(?:back|method-art)"[\s\S]*?<\/a>/g,'').replace(/<details[^>]*><summary>(.*?)<\/summary>/g,'<div><h3>$1</h3>').replaceAll('</details>','</div>').replace(/ (?:hidden|role="tabpanel"|tabindex="0"|aria-labelledby="[^"]*-tab")(?=[ >])/g,'').replace(/<div [^>]*id="(model-[^"]+)"[^>]*>/g,(a,k)=>a+'<h4>'+labels[k]+'</h4>').replace(/href="#(case-\d+)"/g,'href="cases.html#$1"').replace(/href="#agent"/g,'href="#agent"').replace(/href="#(skill-[^"]+|learning|lab|about|cases)"/g,'href="./#$1"')
 }
 const cv=get('resume'),jobs=clean(cv.match(/<article class="role">[\s\S]*?<\/article>/g).join('')+cv.match(/<div class="role-extra">.*?<\/div><\/div>/)[0]),aside=cv.match(/<aside class="resume-aside">[\s\S]*?<\/aside>/)[0].replace(/<p class="hidden-tool-end".*?<\/p>/,'')
 const intro='<h1>薛仲堯｜軟體產品與專案管理</h1>'+cv.match(/<p class="resume-summary">.*?<\/p>/)[0],skills=[...cv.matchAll(/class="museum-skill"[^>]*>.*?<\/span><strong>(.*?)<\/strong><small>(.*?)<\/small>/g)].map(m=>`<dt>${m[1]}</dt><dd>${m[2]}</dd>`).join('')
 const docs=Array.from({length:9},(_,i)=>{let id='case-'+(i+1),c=get(id);return {id,title:c.match(/<h1>(.*?)<\/h1>/)[1],result:c.match(/cv-result-feature">.*?<h2>(.*?)<\/h2>.*?<p>(.*?)<\/p>/s).slice(1),body:clean(c).replace('<h1>','<h2>').replace('</h1>','</h2>')}})
 const list={'@type':'ItemList',itemListElement:docs.map(({id,title},i)=>({'@type':'ListItem',position:i+1,name:title,url:base+'cases.html#'+id}))}
 write('cases','九則工作案例','<h1>工作案例</h1><ol class="toc">'+docs.map(d=>`<li><a href="#${d.id}">${d.title}</a></li>`).join('')+'</ol>'+docs.map(d=>`<article class="full" id="${d.id}">${d.body}<a href="./#${d.id}">查看互動案例 ↗</a></article>`).join(''),{mainEntity:list})
 write('methods','工作方法與跨域學習',clean(get('learning'))+'<article id="agent">'+clean(get('agent')).replace('<h1>','<h2>').replace('</h1>','</h2>')+'</article>')
 write('resume','個人簡歷',intro+cv.match(/<div class="resume-stats">[\s\S]*?<\/div><\/div>/)[0]+'<h2>工作經歷</h2>'+jobs+cv.match(/<section class="bio">[\s\S]*?<\/section>/)[0]+'<h2>專業能力</h2><dl>'+skills+'</dl>'+aside,{mainEntity:person})
 write('summary','個人簡歷與九則案例摘要',intro+'<h2>工作經歷</h2>'+jobs+aside+'<h2 id="cases">工作案例</h2>'+docs.map((d,i)=>`<article class="brief"><h3><a href="cases.html#${d.id}">0${i+1}　${d.title}</a></h3><p>${d.result[1]}</p><strong>${d.result[0]}</strong></article>`).join(''),{mainEntity:list})
 pages['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...Object.keys(pages)].map(k=>`<url><loc>${base+k}</loc></url>`).join('\n')+'\n</urlset>'
 for(const [file,doc] of Object.entries(pages))if(/undefined|<button|<div[^>]+ hidden|<script>/.test(doc))throw Error(file+' '+doc.match(/.{0,50}(?:undefined|<button|<div[^>]+ hidden|<script>).{0,50}/)?.[0])
 return pages
}
const files=generate(source)
const cases=files['cases.html']
for(const [name,html] of Object.entries(files)){
 if(name.endsWith('.xml'))continue
 assert(!/<script(?! type="application\/ld\+json")| hidden[ >]|<details/.test(html),name)
 for(const [,dest,hash] of html.matchAll(/href="([^"#]*)(?:#([^"]+))?"/g)){
  if(dest.startsWith('https:')) continue
  const target=dest==='./'?source:files[dest||name]
  assert(target,dest)
  if(hash)assert(target.includes('id="'+hash+'"'),dest+'#'+hash)
 }
}
for(const [,step] of source.matchAll(/class="cv-flow-content"><h3>(.*?)<\/h3>/g))assert(cases.includes(step)||files['methods.html'].includes(step),step)
assert.equal((files['resume.html'].match(/class="role"/g)||[]).length,6)
assert.equal((files['resume.html'].match(/<dt>/g)||[]).length,5)
assert.equal((cases.match(/class="full"/g)||[]).length,9)
for(const [name,html] of Object.entries(files))writeFileSync(file(name),html)
