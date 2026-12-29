const fs=require('fs'),z=require('zlib'),crypto=require('crypto')
const root='work/grh-lean/grh/',dir=root+'src/',out='outputs/Checkpoint/'
fs.mkdirSync(out,{recursive:true})
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
const files=fs.readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.lean')).map(f=>f.replaceAll('\\','/').slice(0,-5)).sort()
const close=JSON.parse(read('work/review.json')).map(x=>x.file)
if(new Set(close).size!==close.length)throw Error('Duplicate review')
const data={},entries={},hits=[],other=new Set()
for(const f of files){
 const raw=read(dir+f+'.lean')
 const lines=raw.trimEnd().split('\n')
 const imports=[],names=[]
 let depth=0,count=0
 lines.forEach((l,i)=>{
   let s='',str=false
   for(let j=0;j<l.length;j++){
     const c=l[j],p=l.slice(j,j+2)
     if(!depth&&str){if(c==='\\')j++;else if(c==='"')str=false;continue}
     if(!depth&&p==='--')break
     if(p==='/-'){depth++;j++;continue}
     if(depth&&p==='-/'){depth--;j++;continue}
     if(!depth){s+=c;if(c==='"')str=true}
   }
   if(s.trim())count++
   let m=s.match(/^\s*import\s+([\S]+)/)
   if(m){let x=m[1].replaceAll('.','/');if(files.includes(x))imports.push(x);else other.add(x)}
   m=s.match(/^(?:@\[[^\]]+\]\s*)?(?:(?:private|noncomputable|protected|local|scoped|unsafe)\s+)*(?:def|abbrev|theorem|lemma|structure|class|inductive|instance)\s+([^\s:({[⦃]+)/u)
   if(m)names.push([m[1],i+1])
   if(/\b(sorry|admit|axiom|native_decide|sorryAx)\b/.test(s))hits.push([f,i+1,s.slice(0,70)])
 })
 if(depth)console.log('depth',f,depth)
 data[f]=z.gzipSync(raw,{level:6}).toString('base64')
 entries[f]={lines:raw.split('\n').length-1,code:count,imports,users:[],names,close:close.includes(f),sha:crypto.createHash('sha256').update(raw).digest('hex')}
}
for(const f in entries)for(const x of entries[f].imports)entries[x].users.push(f)
const seen=new Set(),active=new Set(),order=[]
function visit(k){if(active.has(k))throw Error(k);if(seen.has(k))return;active.add(k);for(const v of entries[k].imports)visit(v);seen.add(k);active.delete(k);order.push(k)}
visit('Main')
let unused=files.filter(f=>!seen.has(f))
for(const f of unused)visit(f)
const sum=(list,k)=>list.reduce((a,f)=>a+(entries[f][k].length??entries[f][k]),0)
const stats={files:files.length,lines:sum(files,'lines'),code:sum(files,'code'),imports:sum(files,'imports'),labels:sum(files,'names'),close:close.length,readLines:sum(close,'lines'),readCode:sum(close,'code'),unused,hits:hits.length}
console.log(stats,hits.slice(0,8),[...other].slice(0,8))
const csv=['"Import order","File","Physical lines","Code estimate","Study status","Under Main by imports","Direct local imports","Direct local users","SHA256 LF"']
for(let i=0;i<order.length;i++){let f=order[i],e=entries[f];csv.push([i+1,f+'.lean',e.lines,e.code,e.close?'Full text read twice, imports conditional':'Indexed only',!unused.includes(f),e.imports.join(' | '),e.users.join(' | '),e.sha].map(x=>'"'+x+'"').join(','))}
fs.writeFileSync(out+'Coverage.csv','\uFEFF'+csv.join('\n'))
fs.writeFileSync('work/map.json',JSON.stringify(entries))
fs.writeFileSync('work/dataset.json',JSON.stringify({stats,entries,data,docs:Object.fromEntries(['LICENSE','NOTICE','ATTRIBUTION.md','GUIDE.md','README.md','REFERENCES.md','INDEX.md','CONTENTS.md'].map(f=>[f,read(root+f)]))}).replaceAll('<','\\u003c'))
