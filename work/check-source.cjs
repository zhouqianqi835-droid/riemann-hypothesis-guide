// Check the pinned source boundary with no dependency downloads.
// Static checks only. This does not elaborate Lean or infer axiom dependencies.
const fs=require('node:fs'), assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim()
const base='work/grh-lean/grh', read=p=>fs.readFileSync(base+'/'+p,'utf8').replaceAll('\r','')
const tree='2e133df63d7f4da6b3059c4195324f8e9187ba73'
assert.equal(git('rev-parse','HEAD:'+base),tree)
assert.equal(git('status','--porcelain','--untracked-files=all','--',base),'')
const manifest=JSON.parse(read('lake-manifest.json'))
assert.equal(manifest.packages.find(p=>p.name==='mathlib').rev,'56a005855ea17e0b0958f73ec801ae140b0a1679')
assert.equal(read('lean-toolchain').trim(),'leanprover/lean4:v4.35.0')
const compare=JSON.parse(read('comparator.json'))
assert.equal(compare.solution_module,'Main')
assert.equal(compare.challenge_module,'Challenge')
const paths=fs.readdirSync(base+'/src',{recursive:true}).map(p=>p.replaceAll('\\','/')).filter(p=>p.endsWith('.lean'))
const files=new Map(paths.map(p=>[p.slice(0,-5).replaceAll('/','.'),p]))
assert.equal(files.size,803)
assert(!files.has('Challenge'))
const seen=new Set(),external=new Set(),hits=[]
// Strip nested comments, line comments and string literals before token checks.
function strip(s){
 let depth=0,out='',str=false
 for(let i=0;i<s.length;i++){
  const a=s[i],b=s.slice(i,i+2)
  if(a==='\n'){out+=a;continue}
  if(str){if(a==='\\')i++;else if(a==='"')str=false;continue}
  if(b==='/-'){depth++;i++;out+=' ';continue}
  if(depth){if(b==='-/'){depth--;i++}continue}
  if(b==='--'){while(i+1<s.length&&s[i+1]!=='\n')i++;continue}
  if(a==='"'){str=true;out+=' ';continue}
  out+=a
 }
 assert.equal(depth,0)
 assert(!str)
 return out
}
function visit(k){
 if(seen.has(k))return
 if(!files.has(k)){assert(/^Mathlib(?:\.|$)/.test(k),k);external.add(k);return}
 seen.add(k)
 const s=strip(read('src/'+files.get(k)))
 for(const l of s.split('\n')){
  const m=l.match(/^\s*(?:(?:public|meta|all)\s+)*import\s+(.+)$/)
  if(m)for(const name of m[1].trim().split(/\s+/))visit(name)
  if(/\b(?:axiom|sorry|admit|sorryAx|native_decide)\b/.test(l))hits.push([k,l])
 }
}
visit('Main')
assert.deepEqual(hits,[])
assert.deepEqual(seen,new Set(files.keys()))
const signatures=p=>Array.from(strip(read(p)).matchAll(/^theorem\s+(\w+)\s*:\s*(\w+)\s*:=/gm),m=>[m[1],m[2]])
const exported=signatures('src/Main.lean')
assert.deepEqual(exported,signatures('Challenge.lean'))
assert.equal(exported.length,5)
assert.deepEqual(exported.map(([n])=>n),compare.theorem_names)
assert.equal((strip(read('Challenge.lean')).match(/\bsorry\b/g)||[]).length,5)
assert.deepEqual(strip(read('src/Statements.lean')).match(/^import .+$/gm),['import Mathlib'])
assert.deepEqual(Array.from(read('scripts/PrintAxioms.lean').matchAll(/^#print axioms (\w+)/gm),m=>m[1]),compare.theorem_names)
console.log({tree,reachable:seen.size,external:[...external],hits,exported})
console.log('Static checks only. No kernel replay or inferred axiom list.')
