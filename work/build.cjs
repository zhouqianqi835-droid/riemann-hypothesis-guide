const fs=require('node:fs'), assert=require('node:assert/strict'), crypto=require('node:crypto'), z=require('node:zlib')
const katex=require('./math-renderer/node_modules/katex')
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
const json=f=>JSON.parse(read('work/'+f+'.json'))
const db=json('dataset'), review=json('review'), dir='outputs/Checkpoint/'
const typeset=tex=>katex.renderToString(tex,{displayMode:true,output:'mathml',throwOnError:true,trust:false})
db.audit={}
db.lean=JSON.parse(read(dir+'Lean-results.json'))
for(const id of [3,8,9,13,14,18,20,24,27,29,32,33,38,39,43,47,51,55,57,63,70,71,77,79,82,88,90,97,100,105,112,114,116,121,131,135,139,141,151,155,159,169,173,180,193,195,202,207,210,219,228,230,238,246,252,254,262,265,270,276,278,287,291,298,309,314,324,329,344,353,358,366,383,390,407,417,421,428,438,448,456,464,472,477,499,511,529,531,537,546,550,561,595,597,603,610,630,631,636,639,651,662,667,689,696,700,718,723,731,739,748,754,758,769,779,784,799,804,810,814,823,829,843,846,860,864,874,882,883,888,892,901,911,919,926,927,935,945,951,953,970,977,986,997,1005,1009,1018,1027,1031,1034]){
 const rec=db.lean[id]
 assert.equal(rec.source,read(rec.path),'Rerun work/lean-test.cjs after changing any standalone proof')
 assert(!/sorryAx|warning:|error:/.test(rec.report))
}
for(const {file,check,sha} of review){
 const e=db.entries[file]
 assert(e.close && e.sha===sha && check.length>30,file)
 db.audit[file]={check}
}
for(const reader of ['A','B']){
 const sections=read(dir+'Reader-'+reader+'.md').split(/^## /m).slice(1)
 assert.equal(sections.length,review.length)
 for(const section of sections){
  const [head,...rows]=section.trim().split('\n').filter(Boolean)
  const [,file,end]=head.match(/^(.+)\.lean \| 1[–-](\d+)$/)
  const e=db.entries[file],a=db.audit[file]
  assert(e&&a&&!a[reader]&&Number(end)===e.lines,head)
  let next=1
  a[reader]=rows.map(row=>{
   const match=row.match(/^- (\d+)(?:[–-](\d+))?[.:]? (.+)$/)
   assert(match,row)
   const [,l,r,s]=match,hi=Number(r||l)
   assert(+l===next&&hi>=next&&s.length>8,file+' gap or overlap near '+next)
   next=hi+1
   return [+l,hi,s]
  })
  assert.equal(next,e.lines+1,file)
 }
}
db.pages=read(dir+'UNDERSTANDING.md').split(/^## \d+ · /m).slice(1).map(page=>{
 const [title,...lines]=page.trim().split('\n').filter(Boolean)
 const paras=[],equations={}
 let math=false
 for(const line of lines){
  if(line==='$$'){math=!math;continue}
  if(math){assert(!equations[paras.length-1]);equations[paras.length-1]=typeset(line)}
  else paras.push(line)
 }
 assert(!math && Object.keys(equations).length && paras.at(-1).startsWith('Still assumed'),title)
 return {title,paras,equations}
})
db.thread=json('thread')
const {sections,steps}=db.thread
let nextChapter=9
const seenReasons=new Set()
for(const {start,end,goal,title,body,stops} of sections){
 assert.equal(start,nextChapter)
 assert(end>=start && goal>0 && goal<start && title && body)
 assert(stops.length && stops.every(n=>db.pages[n-1]))
 for(let n=start;n<=end;n++){
  const {from,reason}=steps[n]
  assert(Number.isInteger(from) && from>0 && from<n, 'Invalid reference at '+n)
  assert(reason && !seenReasons.has(reason),'Missing or duplicate transition at '+n)
  seenReasons.add(reason)
 }
 nextChapter=end+1
}
assert.equal(nextChapter,db.pages.length+1)
assert.equal(Object.keys(steps).length,db.pages.length-8)

db.route=json('overview').map(([name,short,tex,caption,question,answer,indices,labs])=>({
 name,short,math:typeset(tex),caption,question,answer,files:indices.map(i=>review[i-1].file),labs
}))
assert.equal(db.pages.length,db.route.length)
assert.deepEqual(new Set(db.route.flatMap(x=>x.files)),new Set(Object.keys(db.audit)))
for(const [k,x] of Object.entries(db.data)){
 const data=z.gunzipSync(Buffer.from(x,'base64'))
 assert.equal(crypto.createHash('sha256').update(data).digest('hex'),db.entries[k].sha,k)
}
const html=read('work/guide.html').replace('__DATA__',()=>JSON.stringify(db).replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('outputs/Riemann-guide.html',html)
console.log(db.pages.length,'chapters',db.stats.close,'reviewed files',db.stats.readLines,'lines per reader',Object.values(db.audit).reduce((n,a)=>n+a.A.length+a.B.length,0),'linked notes')
