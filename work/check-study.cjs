// From repository root run node work/check-study.cjs. No package dependencies.
const fs=require('node:fs'),z=require('node:zlib'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
const html=read('outputs/Riemann-guide.html')
const db=JSON.parse(html.split('<script id="bundle" type="application/json">')[1].split('</script>')[0])
const review=JSON.parse(read('work/review.json'))
const root='work/grh-lean/grh/src/'
const disk=fs.readdirSync(root,{recursive:true}).filter(x=>x.endsWith('.lean')).map(x=>x.replaceAll('\\','/').slice(0,-5)).sort()
assert.deepEqual(Object.keys(db.data).sort(),disk)
assert.deepEqual(Object.keys(db.audit).sort(),review.map(x=>x.file).sort())
for(const cp of ['08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59','60','61','62','63','64','65','66','67','68'])for(const id of ['A','B']){
 const file='work/CP'+cp+'-'+id+'.md'
 const sha=crypto.createHash('sha256').update(read(file)).digest('hex')
 assert(read('outputs/Checkpoint/COMPARISON.md').includes(file+', '+sha))
}
const totals={A:0,B:0},notes={A:0,B:0}
let code=0,physical=0
for(const k of disk){
 const source=read(root+k+'.lean')
 assert.equal(z.gunzipSync(Buffer.from(db.data[k],'base64')).toString(),source,k)
 const lines=source.split('\n')
 if(lines.at(-1)==='')lines.pop()
 const entry=db.entries[k]
 assert.equal(lines.length,entry.lines,k)
 const hash=crypto.createHash('sha256').update(source).digest('hex')
 assert.equal(hash,entry.sha)
 const item=review.find(x=>x.file===k)
 assert.equal(!!item,entry.close)
 if(!item)continue
 assert.equal(hash,item.sha)
 physical+=lines.length
 code+=entry.code
 for(const id of ['A','B']){
   const seen=new Set()
   for(const [lo,hi,note] of db.audit[k][id]){
     assert(note.trim().length>8 && lo<=hi && Number.isInteger(lo) && Number.isInteger(hi))
     notes[id]++
     for(let i=lo;i<=hi;i++){
       assert(i>=1&&i<=lines.length&&!seen.has(i),k+' line '+i)
       seen.add(i)
     }
   }
   assert.equal(seen.size,lines.length,k)
   totals[id]+=seen.size
 }
}
assert.deepEqual([disk.length,review.length,physical,totals.A,totals.B,code,db.stats.code],[803,803,477124,477124,477124,299902,299902])
assert((code-170476)*1000>=22*db.stats.code)
assert((code-211886)*1000>=22*db.stats.code)
assert((code-207661)*100>=db.stats.code)
assert((code-204186)*100>=db.stats.code)
assert((code-200991)*100>=db.stats.code)
assert((code-194379)*1000>=22*db.stats.code)
assert((code-187344)*1000>=22*db.stats.code)
assert((code-180570)*1000>=22*db.stats.code)
assert((code-177297)*100>=db.stats.code)
assert((code-96310)*40>=db.stats.code)
assert((code-91597)*200>=db.stats.code) // Half-point reading requested for checkpoint 28.
assert.equal(code,db.stats.code)
assert.equal(db.pages.length,1034)
assert.deepEqual(Object.keys(db.lean),['3','8','9','13','14','18','20','24','27','29','32','33','38','39','43','47','51','55','57','63','70','71','77','79','82','88','90','97','100','105','112','114','116','121','131','135','139','141','151','155','159','169','173','180','193','195','202','207','210','219','228','230','238','246','252','254','262','265','270','276','278','287','291','298','309','314','324','329','344','353','358','366','383','390','407','417','421','428','438','448','456','464','472','477','499','511','529','531','537','546','550','561','595','597','603','610','630','631','636','639','651','662','667','689','696','700','718','723','731','739','748','754','758','769','779','784','799','804','810','814','823','829','843','846','860','864','874','882','883','888','892','901','911','919','926','927','935','945','951','953','970','977','986','997','1005','1009','1018','1027','1031','1034'])
for(const rec of Object.values(db.lean)){
 assert.equal(rec.source,read(rec.path))
 assert.doesNotMatch(rec.report,/sorryAx|warning:|error:/i)
}
for(let j=0;j<=360;j++){
 const a=j*Math.PI/180, X=200, U=50000, x=Math.cos(a)/X,y=Math.sin(a)/X
 const t=X*X/2*(1+X*x)
 assert(t>=0&&t<=X*X)
 assert(Math.abs(2-U*x-X/4*((1+X*x)**2-(X*y)**2)-(2-(U+t)*x))<1e-10)
}
for(let k=5;k<=120;k++){
 const H=k/4
 assert.equal(k/H,4)
 assert(Math.abs(k/H**2-(4/Math.sqrt(k))**2)<1e-12)
}
for(let d=1;d<=55;d++)assert(4*d*(1000-6*d)-6000*d<=-2000*d)
for(let h=1;h<=15;h++)for(let w=1;w<=30;w++){
 const L=(2*h+2)*w
 const starts=Array.from({length:h+1},(_,i)=>10*L+2*i*w)
 assert(starts.at(-1)+w<=11*L)
 assert(starts.slice(1).every((value,i)=>value>starts[i]+w))
}
console.log('Full embedded sources match disk after LF normalization.',{physical,code,totals,notes})

// Check the local derivative examples independently of the display code.
for(let n=0;n<=12;n++){
 let f=1,v=0
 for(let i=1;i<=n;i++)f*=i
 while(f%3===0){v++;f/=3}
 assert.equal(v,Math.floor(n/3)+Math.floor(n/9))
}
for(let B=1;B<=85;B++)for(let e of [1,3,5])for(let j=0;j<6;j++)
 if(e>Math.floor(Math.log(B)/Math.log(3)+1e-9))assert((3**e+1)*3**j>B)
for(let t=0;t<=2;t++){
 let n=0
 for(let x=0;x<9;x++)for(let y=0;y<9;y++)if((x+2*y)%3===0&&y%3**t===0)n++
 assert.equal(81/n,3**(t+1))
}
for(let q of [1,3,5,9,27])for(let a=0;a<=9;a++)for(let r=0;r<=4;r++)
for(let b=0;b<=9;b++)for(let s=0;s<=4;s++){
 const L=2*r,H=2*s
 const cost=Math.min(a,q*(b+s))+r+Math.min(L,q*H)
 const gain=Math.max(0,a-q*(b+s))+Math.max(0,L-q*H)-r
 assert.equal(gain+cost,a+L)
 assert.equal(gain===-r,a<=q*(b+s)&&L<=q*H)
}
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){
 const free=[0,1,2,3].filter(i=>i>=a&&i<4-b)
 assert.equal(free.length,Math.max(0,4-a-b))
}
for(let k=1;k<=60;k++)assert.equal(k%4===0&&k%6===0&&k%5!==0,[12,24,36,48].includes(k))
for(let m=0;m<=3;m++)assert.equal(4+2*m===6&&4-2*m===2,m===1)
assert.notEqual(2+4,2**2*(1+1))
assert.equal(Object.values(db.entries).filter(e=>e.close).reduce((s,e)=>s+e.lines,0),physical)
const sourceCounts=[0,21,32,43,53,63,74,82,93,102,111,121,129,134,143,153,163,171,177,184,193,203,212,221,232,239,248,262,266,276,286,300,307,322,336,354,374,392,404,413,421,431,449,465,482,490,504,520,537,547,556,566,587,609,621,629,635,643,650,658,664,672,689,699,718,732,757,779,803]
for(let j=1;j<sourceCounts.length;j++){
 const files=review.slice(sourceCounts[j-1],sourceCounts[j])
 const bytes=files.reduce((s,e)=>s+Buffer.byteLength(read(root+e.file+'.lean')),0)
 const ranges=['A','B'].map(id=>files.reduce((s,e)=>s+db.audit[e.file][id].length,0))
 assert(read('outputs/Checkpoint/PROGRESS.md').includes([bytes.toLocaleString('en-US'),...ranges].join(' | ')))
}
console.log('Checkpoint source sizes, paired ranges and derivative examples passed.')
// Chapter 19. Enumerate images modulo 2^j before computing the quotient size.
for(let j=0;j<=10;j++){
 const modulus=2**j
 const count=a=>new Set(Array.from({length:modulus},(_,k)=>a*k%modulus)).size
 const index=[1,2,4,128,0].reduce((v,a)=>v*modulus/count(a),1)
 assert.equal(index,2**[0,1,2,7,Infinity].reduce((s,a)=>s+Math.min(a,j),0))
}
// Compare the cyclic definition of defect to the two zero/pole weights.
for(const N of [2,4,6])for(const P of [5,7,11])for(let i=0;i<N;i++){
 const q=P**N
 for(let s=0;s<N;s++)for(let x=0;x<=6;x++)for(let y=0;y<=6;y++){
  const r=P**((s+N-i)%N)
  const numerator=P**(1+(s+N-1-i)%N)*y-r*x
  assert.equal(numerator,(s===i?q:r)*y-r*x)
  assert.equal(numerator,(s===i?(q-1)*y:0)+r*(y-x))
 }
}
// Recover each packed exponent after removing the padded residue tag.
for(const m of [1,5,25])for(let x=0;x<m;x++)for(let y=0;y<m;y++){
 const tag=x+m*(2-Math.floor((x+y)/m))
 assert(2*m<=tag+y&&tag+y<3*m)
 const a=2*m+tag,b=m+y
 assert.equal(a%m,x);assert.equal(b%m,y)
 assert.equal((a-tag)/m,2);assert.notEqual(Math.floor(a/m),2)
}
// Both threshold implications, including strict endpoints.
for(let t=1;t<=50;t++)for(let d=0;d<=5*t;d++)for(let e=-t;e<=t;e++){
 const R=d+e
 assert(d<=3*t||R>2*t)
 assert(R<=2*t||d>t)
}
assert.equal(3-1,2)
for(let q=2;q<=11;q++){
 // Triangle intercept, finite-plane lines when q is prime, and reciprocal area.
 const y=1/(q+1)
 assert(Math.abs(q*y+y-1)<1e-12)
 if(![2,3,5,7,11].includes(q))continue
 const lines=new Set()
 for(let i=0;i<q;i++)for(let j=0;j<q;j++){
  if(!i&&!j)continue
  lines.add(Array.from({length:q},(_,a)=>[i*a%q,j*a%q].join(',')).sort().join('/'))
 }
 assert.equal(lines.size,q+1)
}
for(let b=2;b<=500;b++)assert(5*b-1>=4*b+1)
assert(5*1-1<4*1+1)
for(let u=0;u<=6;u++)assert.equal(9%3**u===0,u<=2)
for(let D0=1;D0<=50;D0++)for(let s=0;s<=D0;s++)for(let j=0;j<=25;j++){
 const C=3,b=2
 assert(C*D0+2*b*D0+j*s <= 3*C*D0+j*s)
}
console.log('Elementary divisor examples, weight identities, thresholds, flag counts and precision checks passed.')
// Check the local models independently of the rendering code.
for(let a=0;a<=4;a++)for(let j=0;j<=4;j++){
 const cols=new Set()
 for(let u=0;u<16;u++)for(let v=0;v<16;v++)cols.add((2**a*u+2**j*v)%16)
 assert.equal(16/cols.size,2**Math.min(a,j))
}
for(let p of [2,3,5,7,13])for(let m=1;m<=81;m++){
 let power=1
 while(power<m)power*=p
 assert(2*m/(p*power)<=2/p)
 const j=Math.ceil(2*m/p)
 assert((j-1)*p<2*m && 2*m<=j*p)
}
for(let mask=0;mask<16;mask++){
 const selected=i=>(mask>>i)&1
 for(let i=0;i<4;i++)assert([0,1].every(side=>side===selected(i)||1-side===selected(i)))
}
for(let k=0;k<=7;k++)assert.equal(72/2**k%1===0,2**(k-3)<=1)

// Finite counterexamples to tempting simplifications.
for(const principal of [false,true])for(const atOne of [false,true])
 assert.equal(!principal||!atOne,!(principal&&atOne))
for(let Q=2;Q<=200;Q+=2)for(let u=0;u<Q;u++)
 assert.equal((2*u)%Q===0&&u!==0,u===Q/2)
assert.equal(2*0%12,0) // doubling alone would admit zero
for(let p=1;p<=7;p++)for(let e=1;e<=6;e++){
 const leg=n=>n%7===0?0:[1,2,4].includes(n%7)?1:-1
 assert.equal(1-leg(p**e),1-leg(p)**e)
}
assert.equal(2-2,0) // both families could contribute
for(let i=0;i<7;i++)for(let j=0;j<7;j++)assert.equal(i+j===0,i===0&&j===0)
assert(2**2*3>=3&&2**2*3!==3)
assert(Math.max(-10,3)===3&&Math.min(-10,3)<3)
assert(1*(-2)>2*(-2)) // enlarging n on a negative coefficient reverses order
// A sign error here would erase the information in the residue.
for(let s=2;s<20;s++)for(let n=0;n<=5;n++)for(let t=0;t<=5;t++)
 assert((t-n)/(s*(s-1))===(n-t)/(s*(1-s)))

// Verify identities as formal polynomials over the integers. Each key is a
// sorted list of variables. No floating approximation or sample substitution.
const v=k=>({[k]:1n})
const add=(...xs)=>{
 const a={}
 for(const x of xs)for(const [k,c] of Object.entries(x)){
   a[k]=(a[k]||0n)+c
   if(!a[k])delete a[k]
 }
 return a
}
function mul(...xs){
 return xs.reduce((x,y)=>add(...Object.entries(x).flatMap(([k,c])=>
   Object.entries(y).map(([l,d])=>({[[...k,...l].sort().join('')]:c*d})))))
}
const neg=x=>mul({'':-1n},x)
const sub=(x,y)=>add(x,neg(y))
const times=(n,x)=>mul({'':BigInt(n)},x)
const [n,D,M,m,T,L,I,a,A,B,r,u,w]=Array.from('nDMmTLIaABruw',v)
// Comparison slack equals the sum of two nonnegative slacks.
const volume=sub(add(mul(n,add(sub(M,mul(m,T)),L)),times(2,mul(D,I))),mul(D,sub(M,times(3,L))))
const dimension=mul(sub(D,n),add(M,L))
const target=sub(mul(D,add(times(4,L),times(2,I))),mul(n,m,T))
assert.deepEqual(add(volume,dimension),target)
// r=R_Q(x), u=R_Q(x1), w=R_1(x1). Check the rearrangement after clearing aB.
const total=mul(a,add(mul(B,sub(r,u)),mul(A,w)))
assert.deepEqual(add(total,mul(a,B,u),neg(mul(a,A,w))),mul(a,B,r))
// Test that the exact algebra corresponds to the displayed assumptions.
// The range test includes signed T and n strictly smaller than D.
let accepted=0
for(let D=1;D<=16;D++)for(let n=Math.ceil(D/2);n<=D;n++)
for(let M=0;M<=7;M++)for(let L=0;L<=4;L++)for(let I=0;I<=3;I++)
for(let t=-20;t<=60;t++){
 if(D*(M-3*L)>n*(M-t+L)+2*D*I)continue
 assert(n*t<=D*(4*L+2*I))
 assert(t<=2*(4*L+2*I))
 accepted++
}
console.log('Counterexamples, two exact polynomial identities and',accepted,'admissible integer comparisons passed.')
console.log('These tests check transcribed mathematics and source coverage. They do not run Lean or validate the prose.')
// Chapters 30–35. Check the finite coefficient computations independently.
assert.deepEqual(notes,{A:18712,B:19065})
for(const [p,q] of [[3,9],[5,25],[7,7]]){
 const N=200
 const mul=(a,b)=>{
  const c=Array(N+1).fill(0)
  for(let i=0;i<=N;i++)if(a[i])for(let j=0;j<=N-i;j++)if(b[j])c[i+j]=(c[i+j]+a[i]*b[j])%p
  return c
 }
 function pow(a,k){let r=[1,...Array(N).fill(0)];while(k-->0)r=mul(r,a);return r}
 const Y=Array(N+1).fill(0)
 for(let n=1;n<=N;n*=q)Y[n]=1
 const Yq=pow(Y,q)
 const inert=q!==p, first=inert?p+1:2
 const actual=pow(Y,first), expected=Array(N+1).fill(0)
 if(!inert)actual[2]=(actual[2]+p-(p+1)/2)%p
 for(let j=0;p**j<=N;j++)for(let e=0;(p**e+1)*p**j<=N;e++){
  if(inert&&e%2===0)continue
  const degree=(p**e+1)*p**j
  assert.equal(expected[degree],0)
  expected[degree]=inert?1:e?2:j?1:(p+1)/2
 }
 for(let n=0;n<=N;n++){
  assert.equal((Y[n]+p-Yq[n])%p,Number(n===1))
  if(expected[n])assert.equal(n%(q-1),(p+1)%(q-1))
 }
 assert.deepEqual(actual,expected)
 // For x = z² + z³ the highest allowed monomial must still appear below q.
 const x=Array(N+1).fill(0);x[2]=x[3]=1
 for(let i=0;i<=Math.ceil(q/2);i++){
  const v=pow(x,i)
  assert.equal(v.findIndex(n=>n!==0),2*i)
  assert.equal(v[2*i],1)
  assert.equal(v.slice(0,q).some(Boolean),2*i<q)
 }
 for(let k=1,f=1n;k<=100;k++){
  f*=BigInt(k)
  let v=0
  for(let t=f;t%BigInt(p)===0n;t/=BigInt(p))v++
  assert(v*(p-1)<=k-1)
 }
}
for(let m=0;m<=4;m++){
 const row=Array(9).fill(0)
 // Direct binomial expansion of the two eighth powers modulo 7.
 for(const [a,b,k] of [[2,5,1],[-5,2,m]]){
  let choose=1
  for(let j=0;j<=8;j++){
   row[j]+=k*choose*a**(8-j)*b**j
   choose=choose*(8-j)/(j+1)
  }
 }
 const mod=x=>(x%7+7)%7
 assert.deepEqual(row.map(mod),[4+25*m,10-10*m,0,0,0,0,0,10-10*m,25+4*m].map(mod))
 assert.equal(row.map(mod).join(',' )==='1,0,0,0,0,0,0,0,1',m===1)
}
console.log('Series recurrence, degree window, exponent tables, factorial bounds and reconstruction passed.')
// Chapters 36–41. Check degree enumeration, reduced quartics and sample arithmetic.
for(let m=1;m<=90;m++){
 const terms=[]
 for(let a=0;a<=m;a++)for(let b=0;b<=m;b++)for(let c=0;c<=1;c++)
   if(a+2*b+3*c===m)terms.push([a,b,c])
 assert.equal(terms.length,m)
 assert.equal(terms.filter(([a])=>!a).length,Number(m>=2))
 assert.equal(Math.max(...terms.filter(t=>t[2]===0).map(t=>t[1])),Math.floor(m/2))
}
for(const p of [2,3,5,7,11,13,17,19]){
 for(let c=0;c<p;c++){
  let zeros=0
  for(let r=0;r<p;r++)for(let s=0;s<p;s++){
   const B0=(r*r-s*s)**2,B1=r*s*(4*r*r+c*c*r*s+4*s*s)
   if((r||s)&&B0%p===0&&B1%p===0)zeros++
  }
  assert.equal(zeros===0,(c**4-64)%p!==0)
  if(p===7&&c===6)assert.equal(zeros,6)
 }
 for(const D of [p,p*p]){
  for(let x=0;x<=5;x++)for(let y=x+1;y<=7;y++)for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){
   if((x-y)%p!==0&&(a+b*x)%D===0&&(a+b*y)%D===0)assert(a%D===0&&b%D===0)
  }
 }
}
for(let i=-20;i<=20;i++)assert.equal((1+2*i+1)%2===0,true)
for(let n=2;n<=128;n++){
 const s=new Map()
 let j=0,a=1
 while(!s.has(a)){s.set(a,j++);a=(a*2)%n}
 const i=s.get(a)
 assert(i<j&&j<=n)
 assert.equal((2n**BigInt(j)-2n**BigInt(i))%BigInt(n),0n)
 if(n===15)assert(i===0&&j===4)
}
for(let j=2;j<=15;j++)for(let i=1;i<j;i++){
 const order=2**(j+1)
 assert.equal((2**(j-i)*2**j)%order,0)
 assert.equal(2**j,order/2)
}
// Exact (x + y√−7)/2 coordinates for ω^n. The guide plots these in ℂ.
let real2=2,imag2=0
for(let n=1;n<=6;n++){
 ;[real2,imag2]=[(real2-7*imag2)/2,(real2+imag2)/2]
 assert.equal(real2**2+7*imag2**2,4*2**n)
 assert(real2!==4||imag2!==0)
 if(n===2)assert.deepEqual([real2,imag2],[-3,1])
}
console.log('Degree enumeration, finite field doubling, torsion repeats, interpolation and conjugate example passed.')

// Chapters 42–47. Test finite analogues and the actual exponent arithmetic.
{
 const range=n=>Array.from({length:n},(_,j)=>j)
 for(let r=0;r<6;r++){
  const hits=range(12).filter(x=>x%4===1&&x%6===r)
  assert.equal(hits.length,r%2)
  if(r===5)assert.deepEqual(hits,[5])
 }
 for(let h=1;h<=64;h++){
  const a=range(h),b=a.map(j=>2*j%h)
  assert.equal(new Set(b).size===h,h%2===1)
  assert.equal(a.reduce((sum,j)=>sum+b[j]-j,0),h%2?0:-h/2)
 }
 for(let q=2;q<=200;q+=2)for(let j=1;j<=2*q;j++){
  assert.equal((2*j)%q===0&&j%q!==0,j%q===q/2)
 }
 // The label can return before the pair does.
 for(let a=1;a<7;a++){
  const o=range(6).map(j=>j+1).find(j=>a**j%7===1)
  const both=range(6).map(j=>j+1).find(j=>a**j%7===1&&j%2===0)
  assert.equal(both,o%2?2*o:o)
 }
 for(const r of [2,5,9,12])for(const C of [-1,0,2])for(const rd of [2,20,113]){
  const rootSquared=rd/r,correctedArea=2*Math.PI**2*Math.exp(C)/r
  assert(Math.abs(Math.PI*rootSquared/correctedArea-rd/(2*Math.PI*Math.exp(C)))<1e-10)
 }
 for(let m=1;m<=24;m++)for(let order=1;order<=30;order++)
  assert.equal(range(m).every(j=>(j+1)%order!==0),order>m)
 for(const X of [1,3,19])for(const Y of [999*X,1000*X,1000000*X])
  for(const B of [Y+997*X,Y+998*X,Y*1000000]){
   const H=X+B-Y
   assert.equal(999*X<=H&&H<=B-999*X,Y+998*X<=B&&1000*X<=Y)
  }
 for(let X=7;X<=20;X++)for(const C of [6-X,0,X-6])for(const rd of [10*X,12*X]){
  const B=X*1e12,omega=C+Math.log(2*Math.PI)-rd
  assert(omega>=-13*X&&omega<=0)
  for(const M of [20*B,22*B]){
   const level=M+rd-Math.log(2*Math.PI)
   assert(20*B<=M-omega&&M-omega<=23*B&&level>=0&&level<=23*B)
   assert.equal(Math.round(level-(M-omega)),C)
  }
 }
}
console.log('Finite congruences, class permutation, sign, scale, twist and log intervals passed.')

// Chapters 48–55. Finite arithmetic models. The curve hypotheses remain explicit premises.
{
 // A repeated deficit beats a leftover with at most unit norm.
 for(let n=1;n<=12;n++)for(let r=0;r<n;r++){
  const k=n+1,q=n*k+r
  assert(2**(-(n+1)*k)<2**(-q))
 }
 for(const modulus of [2,3,4,5,7,8,9,11,13,16,25,27,49,81]){
  const squares=new Set(Array.from({length:modulus},(_,j)=>j*j%modulus))
  const pairs=new Set()
  for(const a of squares)for(const b of squares)pairs.add((a+b)%modulus)
  assert([...pairs].some(j=>pairs.has(modulus-1-j)))
 }
 const v=(n,p)=>{
  assert(Number.isInteger(n)&&n>0)
  let a=0
  while(n%p===0){n/=p;a++}
  return a
 }
 // Direct products and factorial valuations, including truncated natural subtraction.
 for(const p of [2,3,5,7,13]){
  const fac=n=>Array.from({length:n},(_,i)=>v(i+1,p)).reduce((a,b)=>a+b,0)
  for(let l=0;l<=50;l++)for(let n=0;n<=18;n++){
   const lo=Math.max(0,l-n)
   let sum=0
   for(let i=1;i<=n;i++)sum+=v(lo+i,p)
   assert.equal(sum,fac(lo+n)-fac(lo))
   assert(sum>=fac(n))
   assert.equal(l-Math.max(0,l-n),Math.min(l,n))
  }
  for(let x=1;x<=60;x++)for(let y=1;y<=60;y++)assert(v(x+y,p)>=Math.min(v(x,p),v(y,p)))
 }
 let feasible=0
 for(const p of [3,5,13,17])for(let reserve=0;reserve<=6;reserve++){
  const j=(l,next)=>Math.min(Math.floor(Math.max(0,l-reserve)/p),next)
  for(let prev=0;prev<=60;prev++)for(let l=0;l<=60;l++)if(j(prev,61)<=reserve){
   assert(p*j(l,61)+j(prev,l)<=l)
   feasible++
  }
 }
 assert(14*Math.floor(26/13)>26&&14*Math.floor(24/13)<=26)
 const values=[3,2],primes=[2,3]
 assert(primes.every(p=>values.some(a=>v(a,p)===0)))
 assert(!values.some(a=>primes.every(p=>v(a,p)===0)))
 for(let L=0;L<10;L++)for(let t=0;t<=100;t++){
  const R=t/(2*L+2)
  assert(Math.abs(L*R-t/2+R)<1e-12)
 }
 assert.equal(7*15**2%7,0)
 assert.notEqual(15**2%7,0)
 console.log('Block, squares, factorial, degree, witness, norm, Gaussian and modulus tests passed.',feasible,'feasible reservations')
}

// Chapters 56–63. Exact finite examples for the translations used in the guide.
{
 const newPages=db.pages.slice(55,63)
 assert.equal(newPages.reduce((n,p)=>n+Object.keys(p.equations).length,0),31)
 for(const p of newPages)assert(!p.paras.some(t=>t.startsWith('$')))
 for(let a=1;a<=6;a++)for(let b=0;b<=6;b++){
  const h=Math.max(0,a-b)
  assert(2**(a-b)<=2**h)
  assert.equal(h-a,0-Math.min(a,b))
 }
 for(const q of [2,3,4,5,7,8,9]){
  for(let x=-6;x<=6;x++)assert(1-(q+1)*x+q*x*x===(1-x)*(1-q*x))
  for(let n=1;n<=6;n++){
   const h=Array.from({length:n},(_,i)=>q**i).reduce((a,b)=>a+b)
   assert.equal((q-1)*h*q**n,q*(q**n-1)*q**(n-1))
  }
 }
 const size3=x=>{if(!x)return 0;let n=1;while(x%3===0){x/=3;n/=3}return n}
 for(let u=-12;u<=12;u++)for(let v=-12;v<=12;v++){
  const a=(u+v)/2,b=(u-v)/2
  assert.equal(Number.isInteger(a)&&Number.isInteger(b),(u-v)%2===0)
  assert.equal(a+b,u);assert.equal(a-b,v)
  assert(Math.max(size3(u+v),size3(u-v))>=size3(u))
 }
 for(let w=0;w<25;w++)for(let c=0;c<15;c++)for(let t=0;t<15;t++){
  assert.equal(Math.max(0,w-t)<=c,w<=c+t)
  assert.equal(Math.max(0,w-t)+t===w,w>=t)
 }
 // Permute the auxiliary characters in cyclic groups. Work with logs of the sizes.
 for(let n=1;n<=30;n++)for(let psi=0;psi<n;psi++){
  const a=Array.from({length:n},(_,i)=>i*i-4),b=a.map(x=>x%7)
  const paired=b.map((y,i)=>y+a[(psi+n-i)%n])
  const sum=arr=>arr.reduce((x,y)=>x+y,0)
  assert.equal(sum(paired),sum(a)+sum(b))
  assert(Math.max(...paired)*n>=sum(paired))
 }
 for(let h=1;h<=16;h++){
  let odd=h,den=1
  while(odd%2===0){odd/=2;den*=2}
  assert.equal(odd*den,h);assert.equal(odd%2,1)
 }
 // Integer vector (x,y), tests (a,0), (0,3). Project with common denominator x²+y².
 for(let x=1;x<=5;x++)for(let y=1;y<=5;y++)for(let a=0;a<=6;a++){
  const norm=x*x+y*y,p=a*x*3*y
  const dot=(a*x*x)*(3*y*x)+(a*x*y)*(3*y*y)
  assert.equal(dot,p*norm)
  if(p)assert.equal(dot/(norm*norm*p),1/norm)
 }
 for(let B=1;B<=30;B++)for(let x=0;x<=B;x++)for(let p=0;p<=40;p++){
  const D=70-p,price=(B-70)+B+2*x+(2*B+p)
  assert.equal(price,4*B+2*x-D);assert(price<=6*B-D)
  for(const [m,k] of [[2,4],[10,18],[10000,12000]])assert.equal(2*((k/2)*(6*B-D)+(7*m/2+m+m/2)*x),10*m*x+k*(6*B-D))
 }
 for(let d=1;d<=5;d++)for(let r=1;r<=5;r++)for(let s=1;s<=7;s++){
  const C=6*s,z1=C/2,z=C*r**d/s
  assert.equal(z1*2,C);assert.equal(z*s,C*r**d)
  assert.equal(z1*2*r**d,z*s)
  assert.equal(z1<=z,s<=2*r**d)
 }
 assert(3/2**2<1 && 3/2>1 && 3*2**2>1)
 console.log('Height witnesses, local factors, characters, projections, costs and volume comparisons passed.')
}

// Chapters 64–72. Small finite calculations for the chain and its assumptions.
{
 const pages=db.pages.slice(63,72),guide=JSON.parse(read('work/CP11-guide.json'))
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),36)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP11-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(63,72))
 assert(html.includes(JSON.stringify(guide.links)))
 for(let i=0;i<=90;i++){
  const t=i*Math.PI/180,x=Math.cos(t),y=Math.sin(t),s=4*x*x+9*y*y
  assert(Math.abs(s-(4+5*y*y))<1e-12)
 }
 for(let g=1;g<=6;g++)assert.equal(g*(6/g)+2*2*2,14)
 assert((2-2)**2+1<4)
 for(let x=1;x<=8;x++){
  const bound=3+Math.max(4,x)
  assert.equal(bound<=8,[2,4,3,x].every(v=>v<=8-3))
 }
 // Enumerate the allowed first block over the prime fields, using det ≠ 0.
 for(const q of [2,3,5,7]){
  let count=0
  for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
   if((a*d-b*c)%q!==0)count++
  }
  assert.equal(count,(q*q-1)*(q*q-q))
  for(let C=0;C<q;C++){
   let re=0,im=0
   for(let s=0;s<q;s++){const a=2*Math.PI*C*s/q;re+=Math.cos(a)/q;im+=Math.sin(a)/q}
   assert(Math.abs(re-(C===0?1:0))+Math.abs(im)<1e-12)
  }
 }
 for(let n=0;n<=5;n++)assert.equal(Array(2**n).fill(6/2**n).reduce((x,y)=>x+y),6)
 for(let m=1;m<=40;m++){
  const gaps=Array(m).fill(0)
  for(let i=1;i<=m;i++)for(let j=i+1;j<=m;j++){
   gaps[j-i]++
   const interval=Array.from({length:j-i},(_,k)=>k+i)
   assert.deepEqual([...interval,j].slice(1),[...interval.slice(1),j])
  }
  assert.equal(gaps.reduce((a,b)=>a+b),m*(m-1)/2)
  for(let h=1;h<m;h++)assert.equal(gaps[h],m-h)
  for(const d of [1,2,5])for(const k of [2,3,7]){
   const L=120*m,D=5,b=6*m*m
   assert(d*6*gaps.reduce((a,b)=>a+b)<=d*b)
   assert.equal(d*b+m*d*(L/m-k*D),d*(b+L-m*k*D))
  }
 }
 for(let wn=1;wn<=20;wn++){
  assert.equal((2*3*wn)*(2*3**2),2*3**3*wn*2)
  assert(Math.abs((18/wn)*(wn/18)-1)<1e-12)
  if(wn!==18)assert.notEqual((18/wn)**2,1)
 }
 // Noncommuting 2 by 2 matrices retain their order through the operator calculation.
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h]
 const det=([a,b,c,d])=>a*d-b*c
 const A=[2,1,0,1],B=[1,0,1,3]
 assert.notDeepEqual(mul(A,B),mul(B,A))
 assert.equal(det(mul(A,B)),det(A)*det(B))
 for(let q=1;q<=8;q++)for(let p=1;p<=5;p++){
  const c=2*5*p,chain=mul(A,B).map(x=>x*c*q*q)
  const singles=det(A.map(x=>x*2*q))*det(B.map(x=>x*5*q))
  assert.equal(det(chain),p**2*singles)
  if(p>1)assert.notEqual(det(chain),p*singles)
 }
 console.log('Chain examples, Gram coordinates, level counts, Fourier averages, row weights, determinant products and budgets passed.')
}

// Chapters 73–80. Verify the published changes from the independent drafts.
{
 const guide=JSON.parse(read('work/CP12-guide.json')),pages=db.pages.slice(72,80)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),24)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP12-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(72,80))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-97]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP12-edits.json')))){
  let draft=read('work/CP12-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[11]+1,sourceCounts[12]+1).join('## ')).trimEnd(),draft)
 }
 // Enumerate all paths and turns for grids through size 6, including diagonal moves.
 for(let m=0;m<=6;m++){
  const last='U'.repeat(m)+'L'.repeat(m),seen=new Set()
  function trace(s){
   let x=m,y=0,meeting=m===0?0:null
   const cells=new Set()
   for(const step of s){
    if(step==='L'){x--;for(let j=0;j<y;j++)cells.add(x+','+j)}
    else y++
    if(x===y){assert.equal(meeting,null);meeting=x}
   }
   assert(x===0&&y===m&&meeting!==null)
   return {meeting,cells}
  }
  function visit(s){
   if(seen.has(s))return
   seen.add(s)
   const a=trace(s)
   assert.equal(a.cells.size===m*m,s===last)
   assert.equal(s.includes('LU'),s!==last)
   for(let j=0;j<s.length-1;j++)if(s.slice(j,j+2)==='LU'){
    const t=s.slice(0,j)+'UL'+s.slice(j+2),b=trace(t)
    assert.equal(b.cells.size,a.cells.size+1)
    for(const cell of a.cells)assert(b.cells.has(cell))
    assert.equal(b.meeting-a.meeting,Number(j+1===m))
    visit(t)
   }
  }
  visit('L'.repeat(m)+'U'.repeat(m))
  let choose=1
  for(let i=1;i<=m;i++)choose=choose*(m+i)/i
  assert.equal(seen.size,choose)
  assert.equal(2**(m+1)*2**m,2**(2*m+1))
 }
 for(let n=2;n<=20;n++)for(let a=0;a<n;a++){
  const images=new Set(Array.from({length:n},(_,i)=>a*i%n))
  assert.equal(images.has(1),images.size===n)
 }
 assert.equal(3%2,1)
 assert(!Array.from({length:6},(_,i)=>3*i%6).includes(1))
 assert.equal(5%2,1)
 assert.notEqual(5%6,1)
 // For a right action on scalar matrices, multiply by source and inverse target units.
 const act=(s,p,q)=>s*p*([0,1,3,2,4][q])%5
 for(let s=0;s<5;s++)for(let a=1;a<5;a++)for(let b=1;b<5;b++)
 for(let c=1;c<5;c++)for(let d=1;d<5;d++)
  assert.equal(act(act(s,a,b),c,d),act(s,a*c%5,b*d%5))
 // Decode rank-three parameters including negative determinant exponents.
 for(let e=-5;e<=5;e++)for(let x=0;x<=8;x++)for(let y=0;y<=8;y++){
  const rows=[x+y,y,0],l=rows.map((b,i)=>2*(e+b)+2-2*i),beta=Math.max(...l.map(Math.abs))
  assert.deepEqual([(l[2]+2)/2,(l[0]-l[1])/2-1,(l[1]-l[2])/2-1],[e,x,y])
  assert(Math.abs(e)<=beta&&rows.reduce((a,b)=>a+b)<=3*beta)
 }
 for(let a=-5;a<=5;a++)for(let b=-5;b<=a;b++)for(let u=-6;u<=6;u++)
  assert.equal(2*b-1<2*u&&2*u<2*a+1,b<=u&&u<=a)
 // An asymmetric example distinguishes the parameter used for branching from its negative.
 const large=[7,3],small=4
 const interlaces=x=>large[1]<x&&x<large[0]
 assert(interlaces(small)&&!interlaces(-small))
 for(let i=1;i<=16;i++){
  let n=i,size=1
  while(n%2===0){size/=2;n/=2}
  assert.equal(i*size,n)
  assert(size<=1)
 }
 console.log('Checkpoint 12 edits, paths, residues, weight reconstruction, interlacing and class counts passed.')
}

// Chapters 81–88. Small models of the matching and scalar deductions.
{
 const guide=JSON.parse(read('work/CP13-guide.json')),pages=db.pages.slice(80,88)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),26)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP13-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(80,88))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-107]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP13-edits.json')))){
  let draft=read('work/CP13-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[12]+1,sourceCounts[13]+1).join('## ')).trimEnd(),draft)
 }
 // All invertible 2 by 2 matrices over F5. Use functions on the first
 // column and last inverse row that match for every completion.
 const mod=x=>(x%5+5)%5,chi=x=>[0,1,-1,-1,1][mod(x)]
 let count=0
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
  const det=mod(a*d-b*c)
  if(!det)continue
  count++
  const inv=[0,1,3,2,4][det],x=mod(-inv*c),y=mod(inv*a)
  assert.equal(mod(a*x+c*y),0)
  assert.equal(mod(b*x+d*y),1)
  assert.equal(chi(y),chi(a)===0?0:chi(det)*chi(a))
  assert.equal(Boolean(a),Boolean(y))
  assert.equal(Boolean(c),Boolean(x))
 }
 assert.equal(count,480)
 // Equal magnitudes alone leave a sign choice. A zero numerator
 // prevents reversal even though every denominator is nonzero.
 for(let r=0;r<=20;r++)for(let L=1;L<=12;L++){
  const u=L*r
  assert.equal(u*r/L,r*r)
  assert.equal(Math.sqrt(u*r/L),r)
 }
 assert.equal((-3)**2,3**2)
 for(let k=0;k<=6;k++)assert.equal(3*(4*k),12*k)
 assert.equal(0*12,0*0)
 // With d² = 1/2 the binary Fourier transform preserves total energy.
 for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++)
  assert.equal((a+b)**2+(a-b)**2,2*(a*a+b*b))
 // Count diagonal turns in a complete sweep, separately from all turns.
 for(let m=1;m<=10;m++){
  let path='L'.repeat(m)+'U'.repeat(m),total=0,diag=0
  while(path.includes('LU')){
   if(path.indexOf('LU')===m-1)diag++
   path=path.replace('LU','UL')
   total++
  }
  assert.equal(diag,m)
  assert.equal(total,m*m)
  assert.equal(2*m+(2*m+1),4*m+1)
  assert.equal(2*2**m*2**m,2**(2*m+1))
 }
 const values=[6,18,24,12]
 for(let i=0;i<4;i++)assert.equal(values.reduce((s,v,j)=>s+v*Number(i===j),0)/6*3*2,values[i])
 // An integral matrix of determinant 2, with integer left multiple C A = 2 I.
 for(let u=-8;u<=8;u++)for(let v=-8;v<=8;v++){
  const a=u+v,b=u-v
  assert.equal(a+b,2*u)
  assert.equal(a-b,2*v)
  assert.equal(a%2===0&&b%2===0,(u-v)%2===0)
 }
 for(let beta=0;beta<=8;beta++){
  const s=beta===0?1:12/beta
  assert(s!==0)
  assert.equal(s*beta,12*Number(beta!==0))
 }
 // Parameter values illustrating the completion inequality in LongForms.
 for(let b=10;b<=60;b++)for(let d=1;d<=500;d++){
  const missing=Math.floor(4*d/(b*b))
  assert(missing*(2*b*b+b)<=d*b)
 }
 console.log('Checkpoint 13 edits, 480 completions, signs, turns, delta tests and scale checks passed.')
}

// Chapters 89–97. Check the edited drafts and independent finite examples.
{
 const guide=JSON.parse(read('work/CP14-guide.json')),pages=db.pages.slice(88,97)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),23)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP14-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(88,97))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-119]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP14-edits.json')))){
  let draft=read('work/CP14-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[13]+1,sourceCounts[14]+1).join('## ')).trimEnd(),draft)
 }
 const mod=x=>(x%5+5)%5,chi=x=>[0,1,-1,-1,1][mod(x)]
 let cases=0
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
  const det=mod(a*d-b*c)
  if(!det)continue
  const inv=[0,1,3,2,4][det],x=mod(-inv*c),y=mod(inv*a)
  for(let z=0;z<5;z++)for(let w=0;w<5;w++){
   const stack=z*y-w*x,product=z*a+w*c
   assert.equal(mod(stack*det),mod(product))
   assert.equal(chi(stack)-chi(det)*chi(product),0)
   cases++
  }
 }
 assert.equal(cases,12000)
 for(let t=0;t<5;t++){
  let x=0,y=0
  for(let r=0;r<5;r++){
   x+=chi(r)*Math.cos(2*Math.PI*r*t/5)
   y+=chi(r)*Math.sin(2*Math.PI*r*t/5)
  }
  assert(Math.abs(x-Math.sqrt(5)*chi(t))<1e-12&&Math.abs(y)<1e-12)
 }
 for(let n=2;n<=24;n++)for(let d=0;d<n;d++){
  const angles=Array.from({length:n},(_,j)=>2*Math.PI*j*d/n)
  for(const f of [Math.cos,Math.sin])assert(Math.abs(angles.reduce((s,a)=>s+f(a),0)/n-(d===0?f(0):0))<1e-12)
 }
 for(let j=1;j<=20;j++)for(let q=0;q<=j;q++)for(let mu=1;mu<=12;mu++)
  assert(2*j-q-(j-mu)>=mu)
 for(let k=0;k<=60;k++)for(let j=0;j<=2*k+1;j++){
  const e=2*j-(2*k+2*j)/2
  assert.equal(e,j-k)
  assert(e+1>-k)
  assert((e<0?-e:e+1)>0)
  if(j===0)assert.equal(e+k,0)
 }
 for(let x=-12;x<=12;x++)assert((1+2**x)/2>0)
 console.log('Checkpoint 14 edits, 12,000 weighted determinant cases, Gauss sums, rotation and descent checks passed.')
}

// Chapters 98–105. Test finite counterparts of the two averages and reflection.
{
 const guide=JSON.parse(read('work/CP15-guide.json')),pages=db.pages.slice(97,105)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),22)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP15-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(97,105))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-131]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP15-edits.json')))){
  let draft=read('work/CP15-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[14]+1,sourceCounts[15]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 // For the split form, sum the phases independently before counting.
 for(const p of [3,5,7,11,13,17,19]){
  let surviving=0,nonzero=0
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const q=2*x*y%p
   let re=0,im=0
   for(let t=0;t<p;t++){
    re+=Math.cos(2*Math.PI*q*t/p);im+=Math.sin(2*Math.PI*q*t/p)
   }
   assert(Math.abs(re/p-Number(!q))<1e-12 && Math.abs(im)<1e-12)
   if(Math.round(re/p)){surviving++;nonzero+=Number(x+y!==0)}
  }
  assert.equal(surviving,2*p-1)
  assert.equal(nonzero,2*(p-1))
 }
 for(let n=1;n<=16;n++){
  // Dual of the 1D integral lattice with pairing nxy, in units of 1/n.
  const points=Array.from({length:2*n+1},(_,i)=>i)
  assert.equal(new Set(points.map(i=>i%n)).size,n)
  assert.equal(points.filter(i=>i%n===0).length,3)
 }
 const accepted=[]
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)
  if(a===0&&b+1===0)accepted.push([a,b])
 assert.deepEqual(accepted,[[0,-1]])
 for(let d=1;d<=9;d++)for(let x=1;x<=7;x++){
  const a=3,b=d*a
  assert.equal(a*d**x,b*d**(x-1))
  assert.notEqual((a+1)*d,b)
  assert.notEqual(a*d,b+1)
  const Q=d*d
  assert.equal(Q**x/d,d**(2*x-1))
 }
 // Compare the distinct reciprocal definitions, including the two steps at zero.
 const L=n=>{let a=1;for(let i=1;i<=Math.abs(n);i++)a*=(i+1)**2;return n<0?1/a:a}
 for(let e=-10;e<=10;e++){
  const x=Math.max(e+1,-e)
  assert.equal(e+1,e>=0?x:1-x)
  assert(Math.abs(L(e+1)/L(e)-(x+1)**2)<1e-10)
 }
 for(let i=-30;i<=30;i++){
  const x=i/4,R=Math.abs(x)+2
  assert(1-R<x&&x<R)
  for(const n of [.1,.5,1,2,10])assert(n**x<=n**(1-R)+n**R)
 }
 for(let k=0;k<=30;k++)for(let j=-k+1;j<=30;j++){
  assert(j>=1||(1-j>=1&&1-j<k+1))
  assert(k+j>0)
 }
 for(let i=-20;i<=120;i++){
  const f=t=>(t-40)*(t-60)
  assert(f(i)===f(100-i))
  if(i>=100||i<=0)assert(f(i)>0)
  assert.equal(f(i)===0,i===40||i===60)
 }
 for(let m=1;m<=9;m++)for(let d=0;d<=360;d++){
  const a=d*Math.PI/180,x=Math.cos(a),y=Math.sin(a)
  let u=1,v=0
  for(let i=0;i<2*m;i++)[u,v]=[x*u+y*v,x*v-y*u]
  assert(Math.abs(u*Math.cos(2*m*a)-v*Math.sin(2*m*a)-1)<1e-12)
 }
 console.log('Checkpoint 15 edits, isotropic averages, scale factors, Mellin bounds, phase cancellation and reflection passed.')
}

// Chapters 106–114. Finite tests of the steps used at one.
{
 const guide=JSON.parse(read('work/CP16-guide.json')),pages=db.pages.slice(105,114)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),23)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP16-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(105,114))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-143]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP16-edits.json')))){
  let draft=read('work/CP16-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[15]+1,sourceCounts[16]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const near=(x,y)=>assert(Math.abs(x-y)<1e-11,[x,y].join(' vs '))
 // Recover the weighted sum both by enumeration and by multiplying geometric sums.
 for(const a of [-1,0,1])for(const b of [-1,0,1])for(const s of [1,1.01,1.5,3]){
  const x=a/2**s,y=b/3**s
  let sum=0
  for(let i=0;i<44;i++)for(let j=0;j<44;j++)sum+=x**i*y**j
  near(sum,(1-x**44)*(1-y**44)/((1-x)*(1-y)))
  const P=mask=>(mask&1?1-x:1)*(mask&2?1-y:1)
  const L=mask=>1/((mask&1?1:1-x)*(mask&2?1:1-y))
  for(let r=0;r<4;r++)for(let t=0;t<4;t++){
   assert(P(t)>0)
   near(L(t)*P(r)/P(t),L(r))
  }
 }
 assert.equal(2*(1-1/2),1);assert.equal(2/(1-1/2),4)
 assert.equal(1-2/2,0)
 // Real grid analogue. The exact tent area is 1. Bound a cell error by
 // mesh width times cell length using the Lipschitz constant 1.
 for(let n=2;n<=80;n++){
  const step=2/n
  const grid=shift=>Array.from({length:n},(_,i)=>step*(1-Math.abs(-1+(i+shift)*step))).reduce((s,x)=>s+x)
  for(let k=0;k<=20;k++){
   const a=grid(k/20),b=grid(.5)
   assert(Math.abs(a-1)<=2*step && Math.abs(a-b)<=4*step)
  }
  const delta=1/n,sigma=1-delta/2
  assert(sigma<1&&sigma+delta>1)
  for(const size of [.001,.2,1,3,100])for(const t of [sigma,1,1.5,2]){
   assert(size**t<=size**sigma+size**2)
   near((size**sigma*size**delta)/(size**(sigma+delta)),1)
  }
 }
 // Sample phases on the circle. Compute complex logarithms directly.
 for(let k=0;k<=360;k++){
  const theta=k*Math.PI/180,x=Math.cos(theta),y=Math.sin(theta)
  const real2=x*x-y*y,imag2=2*x*y
  near(real2,Math.cos(2*theta));near(imag2,Math.sin(2*theta))
  for(let m=1;m<=6;m++){
   const a=Math.PI/(4*m)
   near(Math.cos(4*m*a),-1)
  }
  const lhs=3+4*x+real2
  near(lhs,2*(1+x)**2);assert(lhs>=-1e-14)
  // Equal size translation in a phase character.
  const cos=Math.cos(theta+.3),sin=Math.sin(theta+.3)
  near(x*cos+y*sin,Math.cos(.3));near(x*sin-y*cos,Math.sin(.3))
  for(const p of [2,3,5,7,13,31])for(const f of [1,2,3])for(const s of [1.00001,1.1,2]){
   const t=p**(-f*s),u=1-x*t,v=-y*t
   const lin=f===1?t:0
   assert(Math.hypot(-Math.log(Math.hypot(u,v))-x*lin,-Math.atan2(v,u)-y*lin)<=2/(p*p))
  }
 }
 // Independently break the square relation, then test the integer cutoff.
 assert.equal(3+4*(-1)+(-1),-2)
 assert.equal(3+4*(-1)+1,0)
 const possible=[]
 for(let m=0;m<=20;m++)for(let n=0;n<=20;n++)if(3-4*m-n>=0)possible.push([m,n])
 assert.deepEqual(possible,[[0,0],[0,1],[0,2],[0,3]])
 assert(3-4*.5>=0)
 console.log('Checkpoint 16 edits, finite Euler products, omitted sets, translated tents, strip bounds, complex logs and coupled prime inequalities passed.')
}

// Chapters 115–125. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP17-guide.json')),pages=db.pages.slice(114,125)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),34)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP17-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(114,125))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-155]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP17-edits.json')))){
  let draft=read('work/CP17-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[16]+1,sourceCounts[17]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const mod=(x,n)=>((x%n)+n)%n
 const close=(x,y)=>assert(Math.abs(x-y)<1e-10,[x,y].join(' vs '))
 // Local powers and disjoint support. Use the additive notation of cyclic groups.
 for(let m=1;m<=24;m++)for(let j=1;j<=m;j++)for(let ord=8*m+1;ord<=8*m+9;ord++){
  assert(j%ord!==0)
  for(const base of [0,j])for(const twist of [0,1,ord-j]){
   if(!base||!twist)assert.equal((base+twist)%ord!==0,!!(base||twist))
  }
  assert.equal((j+ord-j)%ord,0)
 }
 // Stack identity under simultaneous row and column changes.
 const det=([a,b],[c,d])=>a*d-b*c
 const sub=(v,g)=>g.map(row=>v[0]*row[0]+v[1]*row[1])
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
  const top=[a,b],bottom=[u,v],D=det(top,bottom)
  assert(D===a*v+b*(-u))
  for(const g of [[[2,1],[1,-1]],[[3,-1],[0,2]],[[2,1],[4,2]]])for(const c of [-2,0,3]){
   assert(det(sub(top,g),sub(bottom,g).map(z=>c*z))===c*det(...g)*D)
  }
 }
 // Full GL2 over F_p. Columns of K meet rows of K inverse.
 // The sign is tested with a character of order p−1, so an inverse is visible.
 let frames=0,wrongSign=0
 for(const [p,g] of [[3,2],[5,2],[7,3],[11,2]]){
  const r=seq(p),e=Array(p).fill(-1)
  let v=1
  for(let i=0;i<p-1;i++){e[v]=i;v=v*g%p}
  assert(e.slice(1).every(x=>x>=0))
  const inv=x=>r.find(y=>x*y%p===1)
  // Summing a trace over nonzero scalars is invariant, including when the input vanishes.
  const B=t=>r.slice(1).reduce((s,u)=>s+Math.cos(2*Math.PI*mod(t*u,p)/p),0)
  for(const t of r)for(const h of r.slice(1)){
   close(B(t),B(h*t));close(B(t),t?-1:p-1)
  }
  let count=0
  for(const a of r)for(const b of r)for(const c of r)for(const d of r){
   const D=mod(a*d-b*c,p)
   if(!D)continue
   count++
   const x=mod(-c*inv(D),p),z=mod(a*inv(D),p)
   assert.equal((x*a+z*c)%p,0)
   assert.equal(z===0,a===0)
   if(!z)continue
   const t=x*inv(z)%p
   assert.equal(t,mod(-c*inv(a),p))
   close(B(t),B(c))
   assert.equal(e[z],mod(e[a]-e[D],p-1))
   if(e[z]!==mod(e[a]+e[D],p-1))wrongSign++
  }
  assert.equal(count,(p*p-1)*(p*p-p));frames+=count
 }
 assert(wrongSign>0)
 // Rank differences and the three character exponents, using the required parity.
 for(let m=2;m<=30;m+=2)for(let k=100*m;k<=101*m;k+=2)for(let j=1;j<=m;j++){
  const r=k+m-1,t=5*r,A=r+9*m+1,z=7*m/2+k/2
  assert.equal(A-3*m,2*z)
  assert.equal(r-(k+j-1)+j,m)
  const a=j+Math.floor((t+k-1)/2),n=j+Math.floor((t-11*m-1)/2)
  assert.equal(m+a-(3*m+z),n)
  for(const D of [1,3,10,100])assert.equal(D+(A+3*m)-2*m,D+A+m)
 }
 // Equal squares allow unrelated signs. A count N must be squared for size.
 assert([1,-1].every(x=>x*x===1))
 assert(![1,-1].some(c=>[1,-1].every(x=>c*x===1)))
 for(let N=1;N<=12;N++)for(let a=-5;a<=5;a++)for(let b=-6;b<=6;b++){
  const c=a*b/N
  close(N**2*c**2,a*a*b*b)
  for(let x=1;x<=8;x++)close(c*x,a*b*x/N)
 }
 // Fixing w need not fix a row outside its span.
 for(let b=0;b<5;b++)for(let t=0;t<5;t++)assert.equal((2+t*b)%5===2,b===0||t===0)
 // One selected row in each block, with w = [s;p] modulo p².
 // G sends (u,v) to (D(u-v),pv). D = p for s=0 and 1 for unit s.
 let cases=0
 for(const p of [2,3,5,7]){
  const q=p*p,Y=seq(p).map(k=>1+p*k)
  for(const s of seq(p))for(const u of seq(q))for(const v of seq(q)){
   const D=s===0?p:1
   const original=mod(D*(u-v),q)===0 && v%p===1
   const good=Y.filter(y=>v*y%q===1 && u*y%p===1 && mod(s*(u*y-1),q)===0)
   assert.equal(good.length,Number(original))
   if(original)assert.equal(good[0],mod(2-v,q))
   cases++
  }
 }
 const weak=[1,3].filter(y=>mod(2*(1-3)*y,4)===0&&2*3*y%4===2)
 assert.deepEqual(weak,[1,3]);assert.deepEqual(weak.filter(y=>3*y%4===1),[3])
 // In a nonorthonormal basis a Gram matrix separates vector and raw coefficients.
 // G = [[2,1],[1,2]], det G = 3. Compute 3ζ and reconstruct the form.
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
  const x=2*a-b,y=2*b-a
  assert(2*x+y===3*a&&x+2*y===3*b)
 }
 for(let h=1;h<=5;h++)assert.equal([2,3,h].reduce((s,x)=>s+5-x,0),10-h)
 for(const u of [2,3,4,6])for(const v of [2,3,4,6])assert(Number.isInteger(12**2/(u*v)))
 assert(!Number.isInteger(12/(4*6)))
 console.log('Checkpoint 17 edits, local support, paired determinants, finite matching, exchange constants, unique corrections and Gram coordinates passed.',{frames,wrongSign,cases})
}

// Chapters 126–135. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP18-guide.json')),pages=db.pages.slice(125,135)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),32)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP18-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(125,135))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-170]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP18-edits.json')))){
  let draft=read('work/CP18-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[17]+1,sourceCounts[18]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:12},(_,i)=>170+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-170]<pages[i].paras.length-1)
  for(const [,id] of guide.links[126+i])assert(row[6].includes(id))
 }
 // A finite mean keeps every multiple of N, including nonzero ones.
 for(let n=2;n<=24;n++)for(let d=-72;d<=72;d++){
  let x=0,y=0
  for(let j=0;j<n;j++){const a=2*Math.PI*j*d/n;x+=Math.cos(a)/n;y+=Math.sin(a)/n}
  assert(Math.abs(x-Number(d%n===0))<1e-12 && Math.abs(y)<1e-12)
 }
 assert(Math.exp(2-2*Math.PI)<0.5)
 assert.equal(Math.max(-2,-3),-2)
 assert(-2 < -1 && -1 <= 3)
 assert(3%9!==0 && 3*3%9===0)
 for(let n=2;n<=19;n++){
  const sums=Array(n).fill(0)
  for(let x=0;x<n;x++){
   let hits=0
   for(let y=0;y<n;y++)if((x+y)%n===0){hits++;sums[y]++}
   assert.equal(hits,1)
  }
  assert(sums.every(x=>x===1))
  assert.equal(sums.reduce((s,v)=>s+v),n)
 }
 // One common reference controls both errors. Use exact scaled integers.
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)assert(Math.abs(a-b)<=16)
 assert.equal(Math.abs(-8-8),16)
 for(let b=11n;b<=200n;b++)for(let s=1n;s<=15n;s++){
  const lhs=(4n*b+1n)*2n*s
  assert(b*s<=lhs && lhs<b*b*s && b*b*s<=b**19n*s)
 }
 // Compare every one-copy test with the combined weights.
 const weights=[-3,2,5],pair=(x,z)=>weights.reduce((s,w,i)=>s+w*x[i]*z[i],0)
 let cancelled=0
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
  const x=[a,b,c],values=weights.map((_,i)=>pair(x,weights.map((_,j)=>+(i===j))))
  assert.deepEqual(values,weights.map((w,i)=>w*x[i]||0))
  assert.equal(values.every(v=>v===0),x.every(v=>v===0))
  if(x.some(Boolean)&&!pair(x,[1,1,1]))cancelled++
 }
 assert(cancelled>0)
 console.log('Checkpoint 18 publication edits, finite means, correction counts, contraction and isolation passed.',{cancelled})
}

// Chapters 136–146. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP19-guide.json')),pages=db.pages.slice(135,146)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),33)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP19-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(135,146))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-182]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP19-edits.json')))){
  let draft=read('work/CP19-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[18]+1,sourceCounts[19]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>182+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-182]<pages[i].paras.length-1)
  for(const [,id] of guide.links[136+i])assert(row[6].includes(id))
 }
 // In the one-column case a failed block ratio gives a primitive annihilating row.
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const vp=(x,p)=>x===0?Infinity:x%p?0:1+vp(x/p,p)
 let failed=0
 for(const p of [2,3,5,7])for(let a=0;a<=40;a++)for(let c=0;c<=40;c++)for(const chosen of [true,false]){
  if(a && (chosen ? vp(c,p)>vp(a,p) : vp(c,p)>=vp(a,p)))continue
  const d=gcd(c,a),l=d?c/d:1,r=d?-a/d:0
  assert.equal(l*a+r*c,0)
  assert(l%p!==0 && (chosen || r%p===0))
  for(let v=0;v<p;v++)if((1+v*l)%p!==0)assert.equal((1+v*l)*a+v*r*c,a)
  failed++
 }
 // Rank two over F_p. Each determinant is attained p times.
 for(const p of [3,5,7])for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  if(!a&&!b)continue
  const count=Array(p).fill(0)
  for(let v=0;v<p;v++)for(let w=0;w<p;w++){
   const d=((1+v*a)*(1+w*b)-v*b*w*a)%p
   count[d]++
  }
  assert(count.every(x=>x===p))
  const squares=new Set(Array.from({length:p},(_,j)=>j*j%p))
  assert.equal(count.reduce((s,k,j)=>j===0?s:s+k*(squares.has(j)?1:-1),0),0)
 }
 // Independently count the subspaces of F_2^3 by closure under XOR.
 const sub=[0,0,0,0]
 for(let mask=1;mask<256;mask+=2){
  const v=Array.from({length:8},(_,j)=>j).filter(x=>mask&(1<<x))
  if(v.every(x=>v.every(y=>v.includes(x^y))))sub[Math.log2(v.length)]++
 }
 assert.deepEqual(sub,[1,7,7,1])
 for(let k=0;k<=16;k++){
  const x=k/64,A=sub.reduce((s,b,j)=>s+b*x**j*2**(j*(j-1)/2),0)
  assert.equal(A,(1+x)*(1+2*x)*(1+4*x))
  if(k<=5)assert(A<2)
  if(k===16)assert(A>2)
 }
 let cases=0
 for(let r=1;r<=25;r++)for(let n=r+1;n<=100;n++)for(let j=0;j<=25;j++){
  const m=r+2*j,k=n-m,d=r+2*(n-r-1)
  assert.equal(k>=0 && d>=m+2*k && d>=2*(m+1)+k, j>0 && 2*r+2*j+3<n)
  cases++
 }
 // The block characters need to distinguish visible coordinates only.
 const frames=[0,0,0]
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)frames[a*a+b*b]++
 assert.deepEqual(frames,[1,4,4])
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
  assert.equal((a+b)**2+(a-b)**2,2*(a*a+b*b))
  assert.equal(a+b===0&&a-b===0,a===0&&b===0)
 }
 assert.equal(1-2/2,0)
 assert.notEqual(1-2,0)
 console.log('Checkpoint 19 edits, block ratios, shears, subspaces, transfer margins and frame tests passed.',{failed,cases})
}

// Chapters 147–157. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP20-guide.json')),pages=db.pages.slice(146,157)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),24)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP20-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(146,157))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-197]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP20-edits.json')))){
  let draft=read('work/CP20-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[19]+1,sourceCounts[20]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>197+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-197]<pages[i].paras.length-1)
  for(const [,id] of guide.links[147+i])assert(row[6].includes(id))
 }
 // Enumerate all binary subspaces by closure, without using the product formula.
 const spaces=d=>Array.from({length:1<<(1<<d)},(_,mask)=>mask).filter(m=>m&1).map(m=>
   Array.from({length:1<<d},(_,x)=>x).filter(x=>(m>>x)&1)).filter(s=>s.every(x=>s.every(y=>s.includes(x^y))))
 const all=[spaces(2),spaces(3)]
 const product=(d,x)=>Array.from({length:d},(_,j)=>1-2**j*x).reduce((a,b)=>a*b,1)
 assert.equal(product(2,-1),6)
 assert.equal(product(1,-1)**2,4)
 assert.equal(db.lean[151].report.includes("HeckeFactor.exampleValues"),true)
 function count(kernel,d,x){
  return all[d-2].filter(s=>s.every(v=>kernel.includes(v))).reduce((sum,s)=>{
   const i=Math.log2(s.length)
   return sum+(-x)**i*2**(i*(i-1)/2)
  },0)
 }
 // Independent left and right kernels of all binary 3 by 2 matrices.
 let cases=0
 for(let z=0;z<64;z++){
  const a=(i,j)=>(z>>(2*i+j))&1
  const left=[],right=[]
  for(let v=0;v<8;v++)if([0,1].every(j=>[0,1,2].reduce((s,i)=>s^(((v>>i)&1)*a(i,j)),0)===0))left.push(v)
  for(let v=0;v<4;v++)if([0,1,2].every(i=>[0,1].reduce((s,j)=>s^(((v>>j)&1)*a(i,j)),0)===0))right.push(v)
  assert.equal(left.length,2*right.length)
  for(let i=-16;i<=16;i++){
   const x=i/16,large=count(left,3,x),small=count(right,2,2*x)
   assert(large===product(Math.log2(left.length),x))
   assert(large===(1-x)*small)
   cases++
  }
 }
 // Test y C⁻¹ for y=(a/2,b/2) and every small matrix of determinant ±2.
 let guards=0
 for(let p=-2;p<=2;p++)for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++)for(let s=-2;s<=2;s++){
  if(Math.abs(p*s-q*r)!==2)continue
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
   const integral=a%2===0&&b%2===0
   const res=n=>n%2===0?n/2:0
   const passes=[1,2,3].every(v=>{
    const u=v&1,w=v>>1
    return (p*u+q*w)%2!==0||(r*u+s*w)%2!==0||(res(a)*u+res(b)*w)%2===0
   })
   const actual=(a*s-b*r)%4===0&&(b*p-a*q)%4===0
   assert.equal(actual,integral&&passes)
   if(passes&&!actual)guards++
  }
 }
 assert(guards>0)
 for(let m=0;m<=8;m++)for(let q=2;q<=9;q++){
  const x=q**(-m-1)
  let mass=1
  for(let j=0;j<m;j++)mass*=1+q**j*x
  assert(mass<2)
 }
 for(let h=1n;h<=16n;h++)for(let r=1n;r<=6n;r++)for(let n=0n;n<=5n;n++)for(let a=0n;a<=5n;a++){
  const target=2n**(n+a)*r**(n+2n*a)
  if(h<=2n)assert((r*h)**a*h**n<=target)
  else assert.equal((r*h)**a*(2n*r)**(n+a)*h**n,h**(n+a)*target)
 }
 // Align complex phases, including a zero reading, over every finite subset.
 const readings=[[0,0],[3,4],[-3,-4],[0,1],[0,-1]]
 for(let mask=0;mask<32;mask++){
  let mass=0,re=0,im=0
  readings.forEach(([a,b],j)=>{
   if(!(mask>>j&1))return
   const k=Math.hypot(a,b),u=k?a/k:1,v=k?-b/k:0
   mass+=k;re+=u*a-v*b;im+=u*b+v*a
  })
  assert(Math.abs(re-mass)+Math.abs(im)<1e-10)
 }
 console.log('Checkpoint 20 publication, kernels, products, height bounds and phases passed.',{cases,guards})
}

// Chapters 158–169. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP21-guide.json')),pages=db.pages.slice(157,169)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP21-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(157,169))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-212]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP21-edits.json')))){
  let draft=read('work/CP21-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[20]+1,sourceCounts[21]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>212+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-212]<pages[i].paras.length-1)
  for(const [,id] of guide.links[158+i])assert(row[6].includes(id))
 }
 // Compare the flattened action with explicit row and column multiplication.
 const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>s+v*B[i][j],0)))
 const tr=A=>A[0].map((_,j)=>A.map(row=>row[j]))
 const signed=[]
 for(const a of [-1,1])for(const b of [-1,1])signed.push([[a,0],[0,b]],[[0,a],[b,0]])
 const X=[[1,2],[3,4]]
 let cases=0
 for(const g of signed)for(const h of signed){
  const Y=mul(mul(h,X),tr(g))
  const rows=h.flatMap(r=>g.map(t=>r.flatMap(u=>t.map(v=>u*v))))
  assert.deepEqual(mul(rows,X.flat().map(x=>[x])).flat(),Y.flat())
  assert.deepEqual(mul(mul(tr(h),Y),g),X)
  for(const k of signed){
   assert.deepEqual(mul(k,Y),mul(mul(mul(k,h),X),tr(g)))
   cases++
  }
 }
 const g=[[0,-1],[1,0]],h=[[0,1],[1,0]]
 assert.deepEqual(mul(mul(h,X),tr(g)).flat(),[-4,3,-2,1])
 assert.deepEqual(mul(mul(tr(h),X),g).flat(),[4,-3,2,-1])
 // Compute finite Fourier coefficients directly. No normalization in the transform.
 for(let q=2;q<=11;q++)for(let a=0;a<q;a++){
  let energy=0
  for(let x=0;x<q;x++){
   let re=0,im=0
   for(let j=0;j<q;j++){
    const phase=2*Math.PI*j*(x-a)/q
    re+=Math.cos(phase);im+=Math.sin(phase)
   }
   assert(Math.hypot(re/q-+(x===a),im/q)<1e-12)
   const angle=2*Math.PI*x*a/q
   energy+=(Math.cos(angle)**2+Math.sin(angle)**2)/q
  }
  assert(Math.abs(energy-1)<1e-12)
 }
 // Staircase positions are zero-based. Compare copies to strict tail sums.
 for(let N=1;N<=7;N++)for(let mask=0;mask<3**N;mask++){
  const k=Array.from({length:N},(_,p)=>Math.floor(mask/3**p)%3)
  const counts=Array(N).fill(0)
  for(let p=0;p<N;p++)for(let c=0;c<k[p];c++)for(let j=0;j<p;j++)counts[j]++
  assert.deepEqual(counts,k.map((_,j)=>k.slice(j+1).reduce((x,y)=>x+y,0)))
 }
 // Left inverses on the axis can differ away from the axis.
 for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
  const images=[-2,-1,0,1,2].map(c=>x+c*y)
  assert.equal(new Set(images).size,y===0?1:5)
  assert.equal(images.every(u=>u===x),y===0)
 }
 // Real block implementation of complex matrix multiplication, with first slot conjugated.
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
 const apply=(A,v)=>A.map(row=>dot(row,v))
 const iTimes=([a,b,c,d])=>[-c,-d,a,b]
 const bar=([a,b,c,d])=>[a,b,-c,-d]
 const inner=(x,y)=>[dot(x,y),dot(iTimes(x),y)]
 const K=[[1,2,-1,0],[0,1,1,0],[1,0,1,2],[-1,0,0,1]]
 const swapped=z=>bar(apply(tr(K),bar(z)))
 const source=[1,0,0,2],target=[0,2,1,0]
 assert.deepEqual(inner(apply(K,source),target),[5,-1])
 assert.deepEqual(inner(source,apply(tr(K),target)),[5,-1])
 assert.deepEqual(inner(source,swapped(target)),[3,-5])
 assert.deepEqual(inner(source,swapped(bar(target))),[-3,-7])
 assert.deepEqual(inner(source,bar(swapped(target))),[-5,-3])
 const vecs=Array.from({length:81},(_,i)=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3-1))
 for(const x of vecs)for(const y of vecs)
  assert.deepEqual(inner(apply(K,x),y),inner(x,bar(swapped(bar(y)))))
 console.log('Checkpoint 21 edits, matrix actions, Fourier normalization, layers, left inverses and adjoints passed.',{cases,vectorPairs:vecs.length**2})
}

// Chapters 170–181. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP22-guide.json')),pages=db.pages.slice(169,181)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP22-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(169,181))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-227]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP22-edits.json')))){
  let draft=read('work/CP22-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[21]+1,sourceCounts[22]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>227+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-227]<pages[i].paras.length-1)
  for(const [,id] of guide.links[170+i])assert(row[6].includes(id))
 }
 // Match the signed test to its verbal version for each admissible common entry.
 let matches=0, ranks=0
 for(let m=1;m<=24;m++)for(let n=1;n<=24;n++){
  const delta=m-n,d=Math.abs(delta),block=Array.from({length:d},(_,j)=>d-1-2*j)
  const slots=[],sq=block.reduce((t,v)=>t+v*v,0)
  assert.equal(3*sq,d**3-d)
  // Compare both sides in twelfths to keep the whole calculation integral.
  const values=m*(m*m-1)-n*(n*n-1)-3*Math.sign(delta)*sq
  const operators=3*(m*m*n-m*n*n)
  assert.equal(values,operators);ranks++
  for(let x=-57;x<=57;x++){
   if((x+d-1)%2!==0)continue
   if(Math.abs(x)<d)slots.push(x)
   if(block.includes(x))continue
   assert(Math.abs(x)>d)
   for(const t of [-1,1])for(const s of [-1,1]){
    assert.equal(t*s*x>d,x>0?t===s:t!==s)
    matches++
   }
  }
  assert.deepEqual(slots.reverse(),block)
 }
 for(let b=-10;b<=10;b++)for(let shift=-4;shift<=4;shift++)for(let m=1;m<=8;m++)
  assert.equal((-b-2*(-shift+m)+m)+(b-2*shift+m),0)
 assert.equal((25+1+1)/4-3*8/12,19/4)
 assert.equal(25/4-19/4,3/2)
 for(let a=0;a<=8;a++)for(let b=0;b<=a;b++){
  const sizes=Array.from({length:a},(_,j)=>Number(j<a)+Number(j<b))
  assert.equal(sizes.filter(x=>x===2).length,b)
  assert.equal(sizes.reduce((s,x)=>s+x,0),a+b)
 }
 // Differentiate in one row, then replace it by the other row in a two-row determinant.
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
  assert.equal(a*(-b)+b*a,0)
  const mean=(a+b)/2
  assert.equal(a*mean+b*mean,2*mean*mean)
 }
 const rotate=([a,b,c,d])=>[c,a,b,d],project=([a,b,c])=>[a,b,c,0]
 const seed=project([1,0,0,7])
 function mix(w,invert=true){
  const orbit=[seed,rotate(seed),rotate(rotate(seed))]
  return seed.map((_,i)=>orbit.reduce((s,x,j)=>s+x[i]*w[invert?(3-j)%3:j],0))
 }
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
  const p=[a,b,c,11]
  assert.deepEqual(mix([a,c,b]),project(p))
  assert.notDeepEqual(mix([a,c,b]),p)
 }
 assert.deepEqual(mix([2,5,3],false),[2,5,3,0])
 assert.deepEqual(mix([0,1,0]),[0,0,1,0])
 for(let t=0;t<=5;t++)assert.equal(7*(3+t)-(6+5*t),15+2*t)
 console.log('Checkpoint 22 edits, signed matches, block squares, Casimir corrections, layers and projected averages passed.',{matches,ranks})
}

// Chapters 182–195. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP23-guide.json')),pages=db.pages.slice(181,195)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),31)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP23-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(181,195))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-242]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP23-edits.json')))){
  let draft=read('work/CP23-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[22]+1,sourceCounts[23]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:19},(_,i)=>242+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-242]<pages[i].paras.length-1)
  for(const [,id] of guide.links[182+i])assert(row[6].includes(id))
 }
 // Compare integer rank counts to the two signs of the full Casimir formula.
 for(let n=1;n<=16;n++){
  const l=Array.from({length:n},(_,i)=>6*i-(n-1))
  const twoRho=l.map(x=>l.filter(y=>y<x).length-l.filter(y=>y>x).length)
  const mu=l.map((x,i)=>(x+twoRho[i])/2)
  assert(mu.every(Number.isInteger))
  const k=mu.reduce((a,x,i)=>a+x*(x-twoRho[i]),0)
  assert.equal(4*k,l.reduce((a,x,i)=>a+x*x-twoRho[i]**2,0))
  for(let A=0;A<=25;A++)assert(A+1+8*n*n+1<=500*n**3+A)
 }
 for(let N=-1;N<=5;N++){
  let x=0,y=0
  for(let k=0;k<12;k++){
   const a=Math.PI*k/6
   x+=Math.cos(N*a)+2*Math.cos((N+1)*a)
   y+=Math.sin(N*a)+2*Math.sin((N+1)*a)
  }
  assert(Math.abs(x/12-(N<0?2:N===0?1:0))<1e-12 && Math.abs(y)<1e-12)
 }
 // Test the first-step margin and both alternatives in the detector inequality.
 const gain=(a,b,c,d)=>2*(a-b)+2+c-d
 assert.equal(gain(2001,-2001,0,0),8006)
 assert.equal(gain(-2001,2001,0,0),-8002)
 assert.equal(gain(-1,1,0,0),-2)
 for(let n=2;n<=12;n++)for(let w=0;w<=20;w++){
  const gap=1000*n**3
  assert(-gap < -(n**3)-2)
  for(let cross=-5;cross<=25;cross++)
   if((4*n+2)*w<=2*cross+4*n*w)assert(cross>=w)
 }
 for(let s=0;s<=20;s++)for(let t=0;t<=20;t++)for(let w=0;w<=10;w++)
  if(2*t*w<=s*w)assert(w===0||t<=s)
 // Work with all eight square symmetries, counting measure and K = 4e.
 const G=[]
 for(const a of [-1,1])for(const b of [-1,1])G.push([a,0,0,b],[0,a,b,0])
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(x=>x||0)
 const inv=([a,b,c,d])=>[a,c,b,d]
 const dot=(A,B)=>A.reduce((s,x,i)=>s+x*B[i],0)
 const C=G.map(g=>g[0]),I=[1,0,0,1],r=[0,-1,1,0],flip=[0,1,1,0]
 const index=g=>G.findIndex(y=>y.every((v,i)=>v===g[i]))
 const left=f=>G.map(g=>dot(f,G.map(y=>mul(inv(y),g)[0])))
 const right=f=>G.map(g=>dot(f,G.map(y=>mul(g,inv(y))[0])))
 const orbit=f=>[dot(f,C),dot(f,G.map(g=>g[2]))]
 assert.equal(dot(C,C),4)
 assert.deepEqual(left(C),C.map(v=>4*v))
 for(const x of G)for(const b of G){
  assert(index(mul(x,b))>=0)
  assert(dot(C,G.map(y=>mul(mul(x,y),b)[0]))===4*x[0]*b[0])
 }
 let fixed=0,wrong=0
 for(let j=0;j<3**8;j++){
  const f=G.map((_,i)=>Math.floor(j/3**i)%3-1)
  const L=left(f),R=right(f),[x,y]=orbit(f)
  if(L.every((v,i)=>v===C[i])){assert(x===1&&y===0);fixed++}
  if(R.every((v,i)=>v===C[i])&&(x!==1||y!==0))wrong++
 }
 assert(fixed>0&&wrong>0)
 const f=G.map(()=>0)
 f[index(I)]=1;f[index(r)]=1;f[index(flip)]=-1
 const reverse=G.map(y=>f[index(inv(y))])
 assert.deepEqual(left(f),C);assert.deepEqual(right(reverse),C)
 assert.deepEqual(orbit(reverse),[1,-2])
 console.log('Checkpoint 23 edits, circle, weights, detectors, square symmetries and reproduction passed.',{tested:3**8,fixed,wrong})
}
// Chapters 196–208. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP24-guide.json')),pages=db.pages.slice(195,208)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),25)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP24-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(195,208))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-261]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP24-edits.json')))){
  let draft=read('work/CP24-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[23]+1,sourceCounts[24]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>261+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-261]<pages[i].paras.length-1)
  for(const [,id] of guide.links[196+i])assert(row[6].includes(id))
 }
 // Rank one, independently compare chord speed to the chart density.
 const phase=y=>[Math.cos(2*Math.atan(y/2)),Math.sin(2*Math.atan(y/2))]
 for(let i=-100;i<=100;i++){
  const y=i/5,h=1e-5,u=phase(y+h),v=phase(y-h)
  assert(Math.abs(Math.hypot(u[0]-v[0],u[1]-v[1])/(2*h)-1/(1+y*y/4))<1e-9)
 }
 // The signed 2 by 2 chart has poles at t = ±1.
 for(let i=-20;i<=20;i++){
  const t=i/8,d=1-t*t
  if(!d){assert.equal(Math.abs(i),8);continue}
  const a=(1+t*t)/d,b=2*t/d
  assert(Math.abs(a*a-b*b-1)<1e-12)
 }
 let bands=0
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
  const gap=Math.abs(a-b)
  for(let j=0;j<=gap;j++)for(let t=-6;t<=16;t++){
   const entered=w=>w<t&&t<=w+j
   assert(!(entered(a)&&entered(b)))
   assert.equal(-a>=t,!(a>=1-t))
   bands++
  }
  const t=Math.max(a,b)+1
  assert(t<=a+gap+1&&t<=b+gap+1)
 }
 // Check the identity for a general invertible 2 by 2 matrix by
 // evaluating each threshold separately at x and its inverse.
 const weight=(x,a,b)=>{
  const D=x[0]*x[3]-x[1]*x[2]
  let s=D**(-4)
  for(let t=-3;t<=4;t++)s*=a>=t?(b>=t?D:x[0]):b>=t?x[3]:1
  return s
 }
 let tests=0
 for(let a=1;a<=4;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=1;d<=4;d++){
  const D=a*d-b*c
  if(!D)continue
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   const x=weight([a,b,c,d],-i,-j),y=weight([d/D,-b/D,-c/D,a/D],i,j)
   assert(Math.abs(x-y)<1e-10*Math.max(1,Math.abs(x)))
   tests++
  }
 }
 for(let n=0;n<=8;n++){
  const mean=Array.from({length:8},(_,j)=>2*Math.cos(n*j*Math.PI/4)+Math.cos((n+1)*j*Math.PI/4)).reduce((a,b)=>a+b,0)/8
  assert(Math.abs(mean-(n===0||n===8?2:n===7?1:0))<1e-10)
 }
 console.log('Checkpoint 24 chart derivatives, signed bands, inverse products and finite circle means passed.',{bands,tests})
}
// Chapters 209–221. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP25-guide.json')),pages=db.pages.slice(208,221)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP25-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(208,221))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-277]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP25-edits.json')))){
  let draft=read('work/CP25-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[24]+1,sourceCounts[25]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>277+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-277]<pages[i].paras.length-1)
  for(const [,id] of guide.links[209+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[25]).some(e=>e.file===id):row[6].includes(id))
 }
 // Compare outer and inner permutation sums as formal coefficient maps.
 const perms=a=>!a.length?[[]]:a.flatMap(i=>perms(a.filter(j=>j!==i)).map(p=>[i,...p]))
 const sign=w=>w.reduce((z,v,i)=>z*(w.slice(i+1).filter(x=>x<v).length%2?-1:1),1)
 let tested=0,sums=0
 for(let n=1;n<=5;n++){
  const indices=Array.from({length:n},(_,i)=>i),ps=perms(indices)
  for(let mask=0;mask<2**n;mask++){
   const eps=i=>(mask>>i)&1
   const W=ps.filter(w=>w.every((v,i)=>eps(v)===eps(i)))
   const terms=new Map()
   for(const p of ps)for(const w of W){
    const a=[]
    p.forEach((j,i)=>a[j]=w[i])
    const k=a.join()
    terms.set(k,(terms.get(k)||0)+sign(p)*sign(w))
   }
   for(const w of ps)assert.equal(terms.get(w.join()),W.length*sign(w))
   sums++
  }
  for(let t=0;t<32;t++){
   const b=indices.map(i=>(n-i)*37+((t>>i)&1)),o=indices.map(i=>i+(i>=3?2:0))
   const level=w=>w.reduce((s,v,i)=>s+o[i]*b[v],0)
   for(const w of ps)for(const i of indices){
    assert(level(w)-level(indices)>=Math.abs(b[i]-b[w[i]]))
    tested++
   }
  }
  const N=4*n*n,h=500*n**3+10*n**5
  assert(n**3*(N+1)<h && 2*N===8*n*n && 2*(N+1)>8*n*n)
  const fac=k=>k?k*fac(k-1):1
  let diffs=1
  for(const i of indices)for(const j of indices)if(i<j)diffs*=j-i
  assert.equal(diffs,indices.reduce((s,i)=>s*fac(i),1))
 }
 assert.equal(80000*79998*2/2,6399840000)
 // Offset evaluations form a Vandermonde matrix. The unshifted path alone misses a cancellation.
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)if(a!==b){
  const value=e=>2**(-e*a)-2**(-e*b)
  assert.equal(value(0),0);assert.notEqual(value(1),0)
 }
 console.log('Checkpoint 25 edits, rearrangement, signed sums, dimension factors and offsets passed.',{tested,sums})
}
// Chapters 222–234. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP26-guide.json')),pages=db.pages.slice(221,234)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),23)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP26-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(221,234))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-293]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP26-edits.json')))){
  let draft=read('work/CP26-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[25]+1,sourceCounts[26]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>293+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-293]<pages[i].paras.length-1)
  for(const [,id] of guide.links[222+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[26]).some(e=>e.file===id):row[6].includes(id))
 }
 // A simple zero survives only when the polynomial is not a higher power.
 const mul=(a,b,p)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return c}
 let powers=0,projectors=0,assignments=0
 for(const p of [2,3,5,7])for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  const q=[a,b,1]
  let v=q
  for(let j=2;j<=5;j++){
   v=mul(v,q,p)
   assert(v[0]!==0||v[1]===0)
   powers++
  }
 }
 assert.deepEqual(mul([0,1],mul([4,1],[4,1],5),5),[0,1,3,1])
 // Y upper triangular. Check the numerator P* = Y-bI against both
 // projector and intertwining identities before dividing by a-b.
 const tri=([a,x,b],[c,y,d])=>[a*c,a*y+x*d,b*d].map(t=>t||0)
 for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let z=-4;z<=4;z++){
  const Y=[a,a*z||0,b],P=[a-b,a*z||0,0]
  if(a===b){assert.equal(tri(P,P)[1],0);continue}
  assert.deepEqual(tri(P,P),P.map(v=>(a-b)*v||0))
  assert.deepEqual(tri(P,Y),tri(Y,P))
  const d=b-a,s=a*z
  assert.deepEqual(tri([d,s,d],[a,0,b]),tri(Y,[d,s,d]))
  projectors++
 }
 // Assign the sign of coordinate i to root sigma(i). Count all preimages
 // and recover the coordinate sign with the inverse, including 3-cycles.
 const fact=n=>n?n*fact(n-1):1
 function* orders(a){if(!a.length)yield [];for(const i of a)for(const tail of orders(a.filter(j=>i!==j)))yield [i,...tail]}
 for(let n=2;n<=7;n++)for(let p=0;p<=n;p++){
  const m=new Map(),indices=Array.from({length:n},(_,i)=>i)
  for(const sigma of orders(indices)){
   const row=[]
   for(const i of indices)row[sigma[i]]=i<p?1:-1
   for(const j of indices){
    assert.equal(row[j],sigma.indexOf(j)<p?1:-1)
    for(const e of [-1,1])assert.equal((j+1)*row[j]*e>0,row[j]===e)
   }
   m.set(row.join(),1+(m.get(row.join())||0));assignments++
  }
  const count=fact(p)*fact(n-p)
  assert.equal(m.size*count,fact(n))
  for(const c of m.values())assert.equal(c,count)
  for(const f of [2,4,6])assert.equal(((-1)**(p*(n-p)))**f,1)
 }
 for(let n=2;n<=25;n++)for(let f=1;f<=16;f++){
  assert.equal(f*(4*n**3),n*(4*f*n**2))
  assert(10*n**5>=13*n**3)
 }
 console.log('Trace comparison examples passed.',{powers,projectors,assignments})
}
// Chapters 235–248. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP27-guide.json')),pages=db.pages.slice(234,248)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP27-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(234,248))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-309]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP27-edits.json')))){
  let draft=read('work/CP27-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[26]+1,sourceCounts[27]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:18},(_,i)=>309+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-309]<pages[i].paras.length-1)
  for(const [,id] of guide.links[235+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[27]).some(e=>e.file===id):row[6].includes(id))
 }
 // Count the fibres by enumeration rather than using the field dimension formula.
 let fibres=0,products=0,selectors=0
 for(const q of [2,3,5,7])for(const n of [2,3,4]){
  const vectors=Array.from({length:q**n},(_,i)=>Array.from({length:n},(_,j)=>Math.floor(i/q**j)%q))
  const forms=vectors.filter(a=>a[0]===1)
  let total=0
  for(const v of vectors){
   const seen=forms.filter(a=>a.reduce((s,x,j)=>s+x*v[j],0)%q===1).length
   const expected=v.slice(1).some(Boolean)?q**(n-2):v[0]===1?q**(n-1):0
   assert.equal(seen,expected);total+=seen;fibres++
  }
  assert.equal(total,q**(n-2)*(1+(q**n-1)))
  // Model the two residue blocks in rank two. Check the linear coefficient
  // of the characteristic polynomial after a positive product and a J factor.
  if(n===2)for(let u=0;u<q;u++)for(let v=1;v<q;v++)for(let h=1;h<q;h++)for(let k=1;k<q;k++){
   const mul=([a,b,c],[x,y,z])=>[a*x%q,(a*y+b*z)%q,c*z%q]
   const [a,,c]=mul(mul([0,u,v],[0,1,h]),[1,u,k])
   assert.equal(a*c%q,0);assert.notEqual((a+c)%q,0);products++
  }
  for(let b=1;b<=9;b++){
   const d=BigInt(q**(n-2)),l=BigInt(q**n),image=new Set()
   for(let r=0;r<=b;r++){
    const det=Array.from({length:b},(_,i)=>i<r?d*l:d).reduce((x,y)=>x*y,1n)
    assert.equal(det,d**BigInt(b)*l**BigInt(r));image.add(det)
   }
   assert.equal(image.size,b+1)
  }
 }
 // Positive power readings determine both nonzero coefficients but not the third.
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let z=0;z<6;z++){
  const m=k=>a*2**k+b*3**k+z*0**k
  assert.equal((m(2)-2*m(1))/3,b)
  assert.equal((3*m(1)-m(2))/2,a)
  assert.equal(m(0)-a-b,z)
 }
 // All pairs of subsets of the binary square, including absent targets.
 const pts=[[1,1],[1,-1],[-1,1],[-1,-1]],part=m=>pts.filter((_,i)=>m>>i&1)
 const trace=(l,f)=>l.reduce((s,x)=>s+f(x),0)
 for(let i=0;i<16;i++)for(let j=0;j<16;j++)for(const p of pts){
  const V=part(i),W=part(j),F=new Set([...V,...W,p])
  const factors=[...F].filter(d=>d!==p).map(d=>{
   const k=d.findIndex((x,t)=>x!==p[t])
   assert(k>=0)
   return y=>(y[k]-d[k])/(p[k]-d[k])
  })
  const P=y=>factors.reduce((v,f)=>v*f(y),1)
  for(const l of [V,W])assert.equal(trace(l,P),Number(l.includes(p)))
  selectors++
 }
 const x=part(9),y=part(6)
 for(let k=0;k<=8;k++)for(const j of [0,1])assert.equal(trace(x,p=>p[j]**k),trace(y,p=>p[j]**k))
 assert.deepEqual([x,y].map(l=>trace(l,p=>p[0]*p[1])),[2,-2])
 console.log('Mixed traces, rank recovery and joint selectors passed.',{fibres,products,selectors})
}
// Chapters 249–256. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP28-guide.json')),pages=db.pages.slice(248,256)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),15)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP28-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(248,256))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-327]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP28-edits.json')))){
  let draft=read('work/CP28-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[27]+1,sourceCounts[28]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:10},(_,i)=>327+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-327]<pages[i].paras.length-1)
  for(const [,id] of guide.links[249+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[28]).some(e=>e.file===id):row[6].includes(id))
 }
 const roots=[1,19,361]
 assert.deepEqual(roots.map(x=>381*x%6858),[381,381,381])
 for(let u=0;u<100;u++){
  assert.equal(new Set(roots).size,3)
  for(let j=0;j<3;j++)roots[j]=roots[j]*5%6858
 }
 assert.equal(4%8,3*4%8)
 for(let q=2;q<=7;q++)for(let t=1;t<=7;t++)for(let b=-5;b<=5;b++){
  let co=[1,-b*3]
  for(let j=0;j<t;j++)co=[...co,0].map((x,i)=>x-(co[i-1]||0)*q**j)
  assert.equal(0-co[1],3*b+(q**t-1)/(q-1))
 }
 console.log('Checkpoint 28 source links, edits, powers and lift coefficients passed.')
}
// Chapters 257–266. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP29-guide.json')),pages=db.pages.slice(256,266)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP29-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(256,266))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-337]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP29-edits.json')))){
  let draft=read('work/CP29-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[28]+1,sourceCounts[29]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:10},(_,i)=>337+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-337]<pages[i].paras.length-1)
  for(const [,id] of guide.links[257+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[29]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 for(let b=0;b<=12;b++)for(let p=1;p<=6;p++)for(let r=-12;r<=12;r++)for(let e=0;e<=8;e++)
  if(Math.max(0,b+p*r)<=b+e)assert(Math.max(0,r)<=e)
 for(let z=2;z<=8;z++){
  const shifts=Array.from({length:9},(_,j)=>j).filter(j=>(z*j-j-3)%9===0)
  assert.equal(shifts.length,(z-1)%3?1:3)
 }
 const good=j=>[0,1,2].filter(t=>j*t%3===1)
 assert.deepEqual(good(1),[1]);assert.deepEqual(good(2),[2])
 assert.equal([1,2,3,4,5,6,7,8].filter(j=>j%6).length,7)
 console.log('Checkpoint 29 source links, edits and finite checks passed.')
}
// Chapters 267–276. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP30-guide.json')),pages=db.pages.slice(266,276)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),22)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP30-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(266,276))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-347]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP30-edits.json')))){
  let draft=read('work/CP30-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[29]+1,sourceCounts[30]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:10},(_,i)=>347+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-347]<pages[i].paras.length-1)
  for(const [,id] of guide.links[267+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[30]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 for(const q of [2,3,5,7]){
  const V=Array.from({length:q*q},(_,i)=>[i%q,Math.floor(i/q)])
  for(const [u,v] of V){
   const F=V.filter(([a,b])=>(a*u+b*v)%q===0)
   assert.equal(F.length*(u||v?q:1),q*q)
   for(const [a,b] of V)assert.equal((u*b-v*a+a*v-b*u)%q,0)
  }
  assert.equal(new Set(V.map(([a,b])=>a*(q*(q-2))%q)).size,1)
 }
 for(let A=1;A<=10;A++)for(let C=1;C<=10;C++)for(let a=1;a<=A;a++)for(let r=1;r<=C;r++){
  assert(a*r<=A*C);if(a*r===A*C)assert(a===A&&r===C)
 }
 console.log('Checkpoint 30 source links, edits and finite checks passed.')
}
// Chapters 277–288. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP31-guide.json')),pages=db.pages.slice(276,288)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),21)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP31-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(276,288))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-357]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP31-edits.json')))){
  let draft=read('work/CP31-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[30]+1,sourceCounts[31]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:12},(_,i)=>357+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-357]<pages[i].paras.length-1)
  for(const [,id] of guide.links[277+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[31]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 for(let e=1;e<=6;e++)for(let a=0;a<=6;a++)for(let b=0;b<=6;b++){
  const count=t=>Array.from({length:2**e},(_,i)=>i).filter(i=>2**t*i%2**e===0).length
  assert.equal(count(a)*count(b),2**Math.min(a+b,a+e,b+e,2*e))
 }
 for(let d=1;d<=5;d++)for(let e=1;e<=6;e++){
  const bad=Array.from({length:2*d*e},(_,i)=>i+1)
  assert.equal(new Set([0,...bad]).size,2*d*e+1)
 }
 for(let h=1;h<=5;h++)for(let j=1;j<=3**h;j++){
  let a=j,k=h;while(a%3===0){a/=3;k--}
  if(j<3**h)assert(k>0&&3**(h-k)<=j)
 }
 assert(2**3+2**3===16)
 console.log('Checkpoint 31 source links, edits and finite checks passed.')
}
// Chapters 289–298. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP32-guide.json')),pages=db.pages.slice(288,298)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),16)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP32-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(288,298))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-369]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP32-edits.json')))){
  let draft=read('work/CP32-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[31]+1,sourceCounts[32]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:10},(_,i)=>369+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-369]<pages[i].paras.length-1)
  for(const [,id] of guide.links[289+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[32]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 for(let m=2;m<=25;m++)for(let k=1;k<m;k++){
  const f=x=>x*(x+k),center=i=>2*i>m?i-m:i
  for(let j=0;j<m;j++){
   const x=center(j),y=center((j-k+m)%m)
   assert((f(y)-f(x)+2*k*x)%m===0)
   let u=j,total=0
   do{total+=center(u);u=(u+k)%m}while(u!==j)
   assert((2*k*total)%m===0)
  }
 }
 for(let n=0;n<8;n++)for(let d=0;d<8;d++)for(let t=0;t<8;t++)for(let r=0;r<8;r++){
  if(n*t%8===0&&(d*t-n*r)%8===0)for(let u=0;u<8;u++)assert(((d*t-n*r)*3+n*t*u)%8===0)
  if(2*n*t%8===0)assert((2*n*d*t)%8===0)
 }
 assert.equal((2*2*2)%8,0);assert.equal((2*2)%8,4)
 assert.equal((2*2*1+2*2*1)%8,0)
 console.log('Checkpoint 32 source links, edits and finite checks passed.')
}
// Chapters 299–316. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP33-guide.json')),pages=db.pages.slice(298,316)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),34)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP33-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(298,316))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-379]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP33-edits.json')))){
  let draft=read('work/CP33-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[32]+1,sourceCounts[33]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:18},(_,i)=>379+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-379]<pages[i].paras.length-1)
  for(const [,id] of guide.links[299+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[33]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 // A graph on 2Z modulo 4 cannot always extend by zero at depth one.
 for(let j=-25;j<=25;j++){
  assert.equal(-(-j-1)-1,j)
  assert.equal(-j-1<0,j>=0)
  if((2*j)%16===0)assert(j%4===0)
 }
 assert.equal((2*2)%4,0);assert.equal(2%4,2)
 for(let j=0;j<8;j++){
  const inv=(8-j)%8
  for(let i=0;i<8;i++)assert.equal(i===inv,(i+j)%8===0)
 }
 assert(4*2%8===0&&2*2%8!==0)
 const B=([a,b])=>[2*a+b,a+2*b], Y=([a,b])=>[a,a], R=([a,b])=>[3*a,0]
 const P=(f,v)=>v.map((x,i)=>3*x-4*f(v)[i]+f(f(v))[i])
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
  const v=[a,b]
  assert.deepEqual(B(Y(v)),Y(R(v)))
  assert.deepEqual(P(B,v),[0,0])
  assert.deepEqual(Y(P(R,v)),[0,0])
  assert.deepEqual(P(R,Y(v)),[0,3*a])
 }
 // Exponents stored as pairs, first character X, second Y + aX.
 for(let a=-4;a<=4;a++){
  const z=new Map()
  for(const [r,s,v] of [[0,1,1],[1,0,a]])for(const [u,w,c] of [[1,0,1],[2,0,4]]){
   const k=(r+u)+','+(s+w);z.set(k,(z.get(k)||0)+v*c)
  }
  for(const k of ['0,0','1,0','0,1'])assert.equal(z.get(k)||0,0)
  assert.equal(z.get('1,1'),1)
 }
 for(const [a,b,w] of [[3,0,0],[0,5,0],[0,0,15]])assert.equal((3-a)*(5-b),w)
 for(let r=1;r<=8;r++)for(let t=1;t<=9;t++)for(let j=0;j<=t;j++)for(let x=0;x<=5;x++){
  assert(r*t+j<=2*r*t)
  for(let L=0;L<4;L++)for(let n=0;n<=3;n++){
   const err=2*n+5
   assert(x+2*j*x+r*L+err+n<=r*(L+(1+2*t)*x+err+n))
  }
 }
 assert((code-107381)*1000>=22*db.stats.code)
 console.log('Checkpoint 33 source links, edits and finite checks passed.')
}
// Chapters 317–334. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP34-guide.json')),pages=db.pages.slice(316,334)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),37)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP34-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(316,334))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-397]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP34-edits.json')))){
  let draft=read('work/CP34-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[33]+1,sourceCounts[34]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:18},(_,i)=>397+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-397]<pages[i].paras.length-1)
  for(const [,id] of guide.links[317+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[34]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 // Expand both scalar identities independently, including the residual term.
 const F=(a,b,gb,c,d,r)=>c*gb-a*(gb+d-b)+r
 for(let s=0;s<16384;s++){
  const [a,b,w,z,u,v,ga,gb,gw,gz,gv,c,d,r]=Array.from({length:14},(_,i)=>((s>>i)&1)?2:-1)
  const diff=F(u,v,gv,c,d,r+gw*(gv-gz)+ga*(gz-gb)-w*(v-z)-a*(z-b))-F(a,b,gb,c,d,r)
  assert(diff===(gw+c-w)*(gv-gz)-(u-w)*(gv+d-v)-(w-a)*(gz+d-z)+(ga+c-a)*(gz-gb))
  const cob=F(ga,gb,gv,w,z,u)-F(a,b,gv,c+w,d+z,r+u)+F(a,b,gb,c,d,r)
  assert.equal(c*z,(ga+c-a)*(gv+z-gb)+cob)
 }
 assert.equal(2*F(0,0,0,1,1,0)-F(0,0,0,2,2,0),0)
 const upto=(n,fn)=>Array.from({length:n},(_,i)=>i+1).every(fn)
 let orbits=0,sharp=false
 for(let n=1;n<=9;n++)for(let mask=0;mask<2**n;mask++){
  const T=i=>!!(mask&(1<<((i%n+n)%n)))
  for(let j=1;j<=4;j++){
   const cut=i=>upto(j,a=>!T(i+a))
   const sparse=upto(n,i=>!T(i)||upto(j,a=>!T(i+a)||upto(j,b=>!T(i+a+b))))
   if(!sparse)continue
   orbits++
   for(let i=0;i<n;i++){
    let l=1
    while(l<=2*j+1&&!cut(i-l))l++
    assert(l<=2*j+1)
    if(j===1&&n===3&&l===3)sharp=true
    for(let r=1;r<l;r++)if(T(i-r))assert.equal(r+j+1,l)
    const prev=(i+n-1)%n
    let distance=0
    while(distance<n&&!cut(prev-distance))distance++
    assert.equal(l,distance+1)
   }
  }
  // Every thick letter and every predecessor of a thin letter is a cut.
  const anyCut=i=>T(i)||!T(i+1)
  for(let i=0;i<n;i++)assert(anyCut(i-1)||anyCut(i-2))
 }
 assert(sharp&&orbits>0)
 for(const p of [2,3,5,7,11]){
  let cost=0
  for(let n=0;n<90;n++){
   let v=n;while(v>0&&v%p===0){v/=p;cost++}
   let leg=0;for(let t=p;t<=n;t*=p)leg+=Math.floor(n/t)
   assert.equal(cost,leg);assert((p-1)*leg<=n)
  }
 }
 for(let j=1;j<10;j++)for(let a=j+1;a<=12;a++){
  const f=Array.from({length:a+3},(_,k)=>2*Number(k===0||k===j)+5*Number(k===a))
  assert.equal(f[j],2)
 }
 const overlap=[2,0,0,2];overlap[3]+=5;assert.notEqual(overlap[3],2)
 for(let b=440;b<=660;b++){const s=Math.max(0,Math.floor(b/11)-42);assert.equal(s<8,b<550)}
 assert((code-114034)*1000>=22*db.stats.code)
 console.log('Sparse orbit patterns checked',orbits)
 // CupOrthogonalityBounds 118–128. The windows can meet at the endpoint.
 let cases=0,endpoint=false
 for(let b=1;b<=10;b++)for(let eta=0;eta<=b;eta++)for(let w=0;w<=4;w++)for(let sign of [-1,1]){
  const values=s=>[...new Set([...Array.from({length:2*eta+1},(_,j)=>j-eta),...Array.from({length:w+1},(_,j)=>s*(b+j))])]
  for(const v of values(-sign))for(const u of values(sign)){
   assert(Math.max(v,u)>=-eta)
   assert(-(v+u)-1<=b+w+eta)
   if(b===5&&w===2&&eta===5&&v===-5&&u===-5)endpoint=true
   cases++
  }
 }
 assert(endpoint);console.log('Opposite window pairs checked',cases)
 console.log('Checkpoint 34 source links, edits and finite checks passed.')
}
// Chapters 335–356. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP35-guide.json')),pages=db.pages.slice(334,356)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),43)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP35-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(334,356))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-415]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP35-edits.json')))){
  let draft=read('work/CP35-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[34]+1,sourceCounts[35]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:22},(_,i)=>415+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-415]<pages[i].paras.length-1)
  for(const [,id] of guide.links[335+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[35]).some(e=>e.file===id):row[6].includes(id))
 }
 // Finite experiments
 // Check the loss bound symbolically in log base 2 with denominator 2^k.
 for(let k=0;k<=25;k++){
  const r=2*k+4, next=2*(k+1)+4
  assert.equal(2*r-next,2*(k+1))
  assert(r>=0 && r<=4*2**k)
 }
 // Formal evaluation of z^d modulo z^6+3 at z=2, modulo 2^6+3.
 for(let d=0;d<60;d++)assert.equal((2n**BigInt(d)-(-3n)**BigInt(Math.floor(d/6))*2n**BigInt(d%6))%67n,0n)
 const nat=(a,b)=>Math.max(0,a-b)
 let clipped=0,steps=0
 for(let n=0;n<=24;n++)for(let a=0;a<=n;a++)for(let v=0;v<=10;v++){
  const lhs=nat(n,a)+2,rhs=nat(n+1,a+v)+v+1
  if(a+v<=n+1){assert.equal(lhs,rhs);steps++}else if(lhs!==rhs)clipped++
 }
 assert(clipped>0);assert.equal(nat(2,1)+2,3);assert.equal(nat(3,4)+3+1,4)
 for(const p of [2,3,5,7,11,13]){
  let a=0
  for(let j=1;j<=500;j++){
   let v=0
   for(let k=j;k%p===0;k/=p)v++
   const next=a+v
   assert(next<=j)
   assert.equal(j-1-a+2,j-next+v+1)
   a=next
  }
 }
 // Check a column subtraction, then remove the factor exactly at a=1.
 for(let t=1;t<=8;t++)for(let a=-6;a<=6;a++){
  const W=[1,1-a,0,t]
  assert.equal(W[0]*W[3]-W[1]*W[2],t)
  assert.equal((1-a)===0,a===1)
 }
 // Test the two matrices in the radius calculation. Use exact integer equality
 // for reassembly, and congruence for the definition of good columns.
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h]
 const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(j,a)=>a.map(x=>j*x)
 const id=[1,0,0,1]
 let pairs=0
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let q of [1,4,9,16,25])for(let m=2;m<=10;m++){
  const V=[1+a*b,a,b,1],inv=[1,-a,-b,1+a*b]
  assert.deepEqual(mul(V,inv),id)
  const M=add(scale(q,inv),scale(m,[a,b,1,0])),D=add(scale(q,V),scale(m,[0,1,b,a]))
  const H=add(scale(q*q,id),scale(-1,mul(M,D)))
  assert(add(mul(V,M),scale(-q,id)).every(x=>x%m===0))
  assert(mul(V,H).every(x=>x%m===0))
  assert.deepEqual(add(H,mul(M,D)),scale(q*q,id))
  pairs++
 }
 // F_5 has four nonzero labels. Averaging powers singles out one eigenspace.
 for(let z=1;z<=4;z++){
  let all=0
  for(let w=1;w<=4;w++){
   const ratio=z*w**3%5
   const proj=4*(1+ratio+ratio**2+ratio**3)%5
   assert.equal(proj,Number(w===z))
   all+=proj
  }
  assert.equal(all,1)
 }
 for(let i=0;i<15;i++)assert.equal(16*i%15,i)
 for(let A=1;A<=50;A++){
  const d=Math.ceil(2*A/9)
  assert(2*A<=9*d && 2*A>9*(d-1))
 }
 // Distinguish the definition of the bicommutant from a cancellation shortcut.
 const swap=x=>(x&4)|((x&1)<<1)|((x&2)>>1)
 for(let s of [0,3,4,7])for(let x=0;x<8;x++)assert.equal(swap(s&x),s&swap(x))
 assert.equal(3*(4-1)*3,(4-1)**3)
 assert.equal(4**0-1,0);assert.equal(3**0*(4-1),3)
 assert.equal(4&6,4);assert.notEqual(swap(6&7),6&swap(7))
 assert((code-120743)*1000>=22*db.stats.code)
 console.log('Frame examples',{steps,clipped,pairs})
 console.log('Checkpoint 35 source links, edits and finite checks passed.')
}

// Chapters 357–378. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP36-guide.json')),pages=db.pages.slice(356,378)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),36)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP36-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(356,378))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-437]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP36-edits.json')))){
  let draft=read('work/CP36-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[35]+1,sourceCounts[36]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:22},(_,i)=>437+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-437]<pages[i].paras.length-1)
  for(const [,id] of guide.links[357+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[36]).some(e=>e.file===id):row[6].includes(id))
 }
 // Check the crossed law on the sign module, and enumerate its coboundaries.
 const seq=n=>Array.from({length:n},(_,j)=>j)
 const z=seq(6).filter(a=>seq(2).every(g=>seq(2).every(h=>
  ((g+h)%2*a-g*a-(-1)**g*h*a)%6===0)))
 assert.equal(z.length,6)
 assert.deepEqual([...new Set(seq(6).map(m=>(12-2*m)%6))].sort(),[0,2,4])
 // All parenthesizations of three residues have the same total carry.
 for(let n=1;n<24;n++)for(const a of seq(n))for(const b of seq(n))for(const c of seq(n)){
  const carry=(x,y)=>Math.floor((x+y)/n)
  assert.equal(carry(a,b)+carry((a+b)%n,c),carry(b,c)+carry(a,(b+c)%n))
 }
 for(let j=-50;j<=50;j++)assert.equal(Number(j<0)+Number(-1-j<0),1)
 // x/4 = E(2x), including x=2 where direct reduction of 2x loses the class.
 for(let x=0;x<16;x++)assert.equal((2*x%8)/8,(x%4)/4)
 assert.equal(2*2%4,0)
 // Pair two copies of (Z/n)^2 by x_1 y_1/n. Intersections with the kernel
 // account for all variation in products for rectangular subgroups.
 let groups=0,chains=0
 for(let n=1;n<=16;n++){
  const div=seq(n+1).filter(h=>h&&n%h===0)
  const plane=seq(n*n).map(i=>[i%n,Math.floor(i/n)])
  for(const a of div)for(const b of div){
   const Y=plane.filter(([u,v])=>u%a===0&&v%b===0)
   const ann=plane.filter(([u])=>Y.every(([s])=>u*s%n===0))
   const kernelPart=Y.filter(([s])=>s===0)
   assert.equal(ann.length*Y.length,plane.length*kernelPart.length)
   assert.equal(n**3%(ann.length*Y.length),0)
   groups++
  }
  // Nondegenerate cyclic example. H = hZ can have index larger than
  // its reduced image index. A and S must both annihilate that image.
  for(let h=1;h<=2*n;h++){
   const Y=[...new Set(seq(n).map(i=>i*h%n))]
   const passes=x=>Y.every(y=>x*y%n===0)
   const sub=div.map(a=>seq(n).filter(i=>i%a===0)).filter(S=>S.every(passes))
   for(const A of sub)for(const S of sub){
    const D=S.length/S.filter(x=>A.includes(x)).length
    assert.equal(n%(A.length*Y.length*D),0)
    assert.equal(A.length*Y.length*h%n,0)
    assert.equal(h%D,0)
    chains++
   }
  }
 }
 assert((code-127791)*50>=db.stats.code)
 console.log('Checkpoint 36 source links, edits, crossed identities, carries and dual counts passed.',{groups,chains})
}

// Chapters 379–398. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP37-guide.json')),pages=db.pages.slice(378,398)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP37-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(378,398))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-459]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP37-edits.json')))){
  let draft=read('work/CP37-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[36]+1,sourceCounts[37]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:20},(_,i)=>459+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-459]<pages[i].paras.length-1)
  for(const [,id] of guide.links[379+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[37]).some(e=>e.file===id):row[6].includes(id))
 }
 // Every local prescription on a subgroup of a cyclic toy model.
 // B is generated by b, P by a. An extension killing P is possible exactly on agreement.
 const seq=n=>Array.from({length:n},(_,j)=>j)
 const gcd=(a,b)=>b?gcd(b,a%b):a
 let overlaps=0, powers=0, corrections=0, bad=0
 for(let n=2;n<=24;n++){
  const G=seq(n),div=G.filter(x=>x&&n%x===0).concat(n)
  for(const a of div)for(const b of div)for(const y of G.filter(y=>y%b===0)){
   const ok=G.every(x=>x%a!==0||x%b!==0||(x/b)*y%n===0)
   const extensions=G.filter(k=>k*a%n===0&&k*b%n===y)
   assert.equal(ok,extensions.length>0)
   overlaps++
   for(const p of [2,3,5,7])for(const u of div){
    if(gcd(u,a)!==1||p*u%b!==0||p*y%n!==0)continue
    // A p-torsion reading on B alone need not come from a p-torsion reading on U.
    // The original psi on the full group is essential (Grunwald 140–147).
    if(!G.some(k=>p*k%n===0&&k*b%n===y)){
     if(extensions.some(k=>p*k%n!==0))bad++
     continue
    }
    assert(extensions.every(k=>p*k%n===0))
    powers+=extensions.length
   }
  }
  // Inertia corrections and inversion of a lift, in all cyclic quotients of this order.
  for(const a of div)for(const phi of G)for(const target of G){
   const t=(2*n-phi-target)%n
   const possible=G.some(v=>v%a===0&&(phi+v+target)%n===0)
   assert.equal(possible,t%a===0)
   corrections++
  }
 }
 assert(powers>0 && bad>0)
 // The bad class of 3 modulo 7 survives multiplication by a nonzero square.
 const squares=new Set(seq(6).map(i=>(i+1)**2%7))
 for(const s of squares)assert(!squares.has(3*s%7))
 // Prescribing a character on the conjugate coordinate, with nontrivial symmetrization.
 for(const p of [2,3,5,7])for(const k of seq(p).slice(1)){
  const nu=(a,b)=>b*k%p
  const sigma=(a,b)=>(nu(a,b)+nu(b,a))%p
  const image=new Set()
  for(const t of seq(p)){
   assert.equal(nu(t,0),0)
   assert.equal(sigma(t,0),k*t%p)
   image.add(sigma(t,0))
  }
  assert.equal(image.size,p)
  assert.equal(p/image.size,1)
 }
 // Integer division in Lean rounds down. At a fixed place only even orders work.
 for(let t=-64;t<=64;t++){
  const a=Math.floor(-t/2),b=Math.floor((1-t)/2)
  assert.equal(a+b+t,0)
  assert.equal(a===b,t%2===0)
 }
 assert((code-134038)*50>=db.stats.code)
 console.log('Checkpoint 37 source links, notes, corrections, extensions and signs passed.',{overlaps,powers,corrections,bad})
}

// Chapters 399–418. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP38-guide.json')),pages=db.pages.slice(398,418)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),32)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP38-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(398,418))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-479]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP38-edits.json')))){
  let draft=read('work/CP38-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[37]+1,sourceCounts[38]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:20},(_,i)=>479+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-479]<pages[i].paras.length-1)
  for(const [,id] of guide.links[399+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[38]).some(e=>e.file===id):row[6].includes(id))
 }
 // Trace of the swapped tensor product, including non-diagonal matrices.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const pair=seq(2)
 const mat=n=>pair.map(i=>pair.map(j=>Math.floor(n/3**(2*i+j))%3-1))
 const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,i)=>s+v*B[i][j],0)))
 const tr=A=>A.reduce((s,r,i)=>s+r[i],0)
 const S=seq(4).map(i=>seq(4).map(j=>+(2*(i%2)+(i>>1)===j)))
 let swaps=0,drops=0,tests=0
 for(const A of seq(81).map(mat))for(const B of seq(81).map(mat)){
  const K=seq(4).map(i=>seq(4).map(j=>A[i>>1][j>>1]*B[i%2][j%2]))
  assert.equal(tr(mul(S,K)),tr(mul(A,B)))
  swaps++
 }
 // H = Z/n, D = multiples of d, N(i) = ki. A character mod p kills D and the image.
 for(let n=2;n<=36;n++)for(let d=2;d<=n;d++)if(n%d===0)
 for(const p of [2,3,5,7,11,13,17,19,23,29,31])if(d%p===0)
 for(const k of seq(n).filter(k=>k%p===0)){
  const image=new Set(seq(n).map(i=>k*i%d))
  const pre=seq(n).filter(i=>k*i%d===0)
  assert.equal(n/pre.length,image.size)
  assert(image.size<d && !image.has(1))
  drops++
 }
 // Over F_11 check every nonzero scalar and three nonzero roots, including repeated roots.
 const field=seq(11).slice(1)
 for(const z of field)for(const f of field)for(const a of field)for(const c of field)for(const d of field){
  const pass=b=>((f-a)*z**b*(f*z**b-c)*(f*z**b-d))%11===0
  if(z**6%11!==1 && [0,1,2].every(pass))assert.equal(f,a)
  tests++
 }
 for(let b=0;b<24;b++){
  const t=(-1)**b
  assert((t-2*t)*(t-1)*(t+1)===0)
  assert.notEqual(1*(-1-1),2*(-1-1))
 }
 // Chapter 409. Represent an upper triangular complex matrix by (a,b,c) for rows (a,bi),(0,c).
 const upper=([a,b,c],[d,e,f])=>[a*d,a*e+b*f,c*f]
 for(let h=-12;h<=12;h++){
  const gamma=[1,3*h,4], z=[(gamma[0]+2)/3,gamma[1]/3,(gamma[2]+2)/3]
  assert.deepEqual(upper(z,z),gamma)
  const norm=upper(z,[1,-h,2])
  assert.equal(norm[1],h)
  assert.equal(norm[1]===gamma[1],h===0)
 }
 // Chapter 413. A left eigenvector without the corresponding right eigenvector.
 const H=[[1,0],[1,1]],e1=[[1,0]]
 assert.deepEqual(mul(e1,H),e1)
 assert.notDeepEqual(mul(H,[[1],[0]]),[[1],[0]])
 // Check a weighted example with arbitrary off-diagonal entries and zero weights.
 const delta=[[-2,0],[0,0]], F=[[3,6],[0,7]]
 for(const M of seq(81).map(mat)){
  const D=mul(delta,M)
  const FF=mul(F,F)
  assert.equal(tr(mul(FF,D))+tr(D),10*tr(D))
 }
 assert.deepEqual(nextFiles(),review.slice(392,404).map(x=>x.file))
 function nextFiles(){return read('work/CP38-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))}
 assert.equal(review.slice(392,404).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),575555)
 console.log('Checkpoint 38 notes, links, weighted traces, norm images and scalar tests passed.',{swaps,drops,tests})
}

// Chapters 419–434. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP39-guide.json')),pages=db.pages.slice(418,434)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),26)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP39-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(418,434))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-499]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP39-edits.json')))){
  let draft=read('work/CP39-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[38]+1,sourceCounts[39]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>499+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-499]<pages[i].paras.length-1)
  for(const [,id] of guide.links[419+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[39]).some(e=>e.file===id):row[6].includes(id))
 }
 // Check the ordered tensor calculation over a field, including noncommuting S,T.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const p=5, mod=x=>(x%p+p)%p
 const sub=(a,b)=>a.map((v,i)=>mod(v-b[i]))
 const times=([a,b,c,d],[x,y,z,w])=>[a*x+b*z,a*y+b*w,c*x+d*z,c*y+d*w].map(mod)
 const scalar=t=>[mod(t),0,0,mod(t)]
 let noncommuting=0,passes=0,cases=0
 for(const n of seq(625)){
  const S=seq(4).map(i=>Math.floor(n/5**i)%p)
  for(const T of [[1,0,0,2],[1,1,0,1]]){
   if(String(times(S,T))!==String(times(T,S)))noncommuting++
   for(const a of seq(p))for(const b of seq(p)){
    let power=scalar(1), A=1, B=1
    const F=seq(5).map(()=>{
     const x=times(S,power)
     const image=times(sub(x,scalar(a*A)),sub(x,scalar(b*B)))
     power=times(power,T); A=mod(A*T[0]); B=mod(B*T[3])
     return image
    })
    // Eigenvalues of the tensor square, with multiplicities, give an annihilator.
    const roots=[1,T[3],T[3],T[3]**2]
    let coeff=[1]
    for(const r of roots)coeff=seq(coeff.length+1).map(i=>mod((coeff[i-1]||0)-r*(coeff[i]||0)))
    assert.notEqual(coeff[0],0)
    for(const j of seq(4))assert.equal(mod(coeff.reduce((sum,c,i)=>sum+c*F[i][j],0)),0)
    if(F.slice(1).flat().every(x=>x===0)){assert.deepEqual(F[0],scalar(0));passes++}
    cases++
   }
  }
 }
 assert(passes>0&&noncommuting>0)
 // Dropping the nonzero root hypothesis loses the constant term.
 assert.equal(0**0,1)
 for(let i=1;i<12;i++)assert.equal(0**i,0)
 // Reindex both slots and verify the twisted product before and after every swap.
 for(let j=0;j<256;j++){
  const pairs=seq(4).map(i=>[1+Math.floor(j/4**i)%4,(-1)**i])
  const prod=(x,b)=>pairs.reduce((v,[a,d])=>v*(x-a*d**b),1)
  const vals=seq(5).map(x=>prod(x,1))
  let steps=0
  for(;;){
   const i=pairs.findIndex(([a],i)=>i<3&&a<pairs[i+1][0])
   if(i<0)break
   ;[pairs[i],pairs[i+1]]=[pairs[i+1],pairs[i]]
   assert.deepEqual(seq(5).map(x=>prod(x,1)),vals)
   assert(++steps<=6)
  }
 }
 assert.notEqual(2*(-1)+5,5*(-1)+2)
 for(let q=2;q<=13;q++)for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){
  assert.equal(q*a===q*b+(q-1)*a,a===q*b)
  if(Math.abs(a)<Math.abs(b))assert.notEqual(a,q*b)
 }
 assert.equal(2*1,2*2+(2-1)*(-2))
 // Count independent pairs over F2 directly by enumerating their four linear combinations.
 for(let n=2;n<=6;n++){
  let count=0
  for(const a of seq(2**n))for(const b of seq(2**n))if(new Set([0,a,b,a^b]).size===4)count++
  assert.equal(count,(2**n-1)*(2**n-2))
 }
 // Semidirect product of H=(Z/m)^2 by a swap. Odd m allows division by two.
 for(const m of [3,5,7,9,11]){
  const representatives=new Set(), sum=[0]
  for(const j of seq(m))for(const g of seq(m)){
   const half=(m+1)/2*g%m
   const u=(half+j)%m,v=(half-j+m)%m
   assert.equal((u+v)%m,g)
   representatives.add(u+','+v)
   sum[0]+=g*g
  }
  assert.equal(representatives.size,m*m)
  assert.equal(sum[0],m*seq(m).reduce((s,i)=>s+i*i,0))
 }
 const scope=read('work/CP39-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(404,413).map(x=>x.file))
 assert.equal(review.slice(404,413).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),326671)
 console.log('Checkpoint 39 notes, links, tensor recurrence, swaps, frames and root counts passed.',{cases,passes,noncommuting})
}

// Chapters 435–448. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP40-guide.json')),pages=db.pages.slice(434,448)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),22)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP40-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(434,448))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-515]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP40-edits.json')))){
  let draft=read('work/CP40-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[39]+1,sourceCounts[40]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:14},(_,i)=>515+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-515]<pages[i].paras.length-1)
  for(const [,id] of guide.links[435+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[40]).some(e=>e.file===id):row[6].includes(id))
 }
 // Enumerate every two-dimensional matrix over small prime fields, including singular maps.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 let tested=0
 for(const q of [2,3,5,7,11]){
  const lines=seq(q).map(i=>[1,i]).concat([[0,1]])
  for(const j of seq(q**4)){
   const [a,b,c,d]=seq(4).map(i=>Math.floor(j/q**i)%q)
   const count=lines.filter(([x,y])=>(x*(c*x+d*y)-y*(a*x+b*y))%q===0).length
   const roots=seq(q).filter(r=>((a-r)*(d-r)-b*c)%q===0)
   assert.equal(count,a===d&&!b&&!c?q+1:roots.length)
   // The stable plane has weight minus the sum of proper subspace weights.
   const mu=count-1
   if(roots.length===1&&count===1)assert.equal(mu,0)
   if(!b&&!c&&a===d)assert.equal(mu,q)
   tested++
  }
  // Changing the upper-right block by shear runs over the field for unequal diagonal entries.
  for(const b of seq(q)){
   const changes=seq(q).map(t=>(q*q+1+(1-b)*t)%q)
   assert.equal(new Set(changes).size,b===1?1:q)
   assert.equal(changes.includes(0),b!==1)
  }
 }
 // Count norms and coboundaries under swapping the factors of a finite abelian group.
 for(let m=2;m<=30;m++){
  const fibres=seq(m).map(()=>new Set()),ratios=new Set()
  for(const a of seq(m))for(const b of seq(m)){
   fibres[(a+b)%m].add(a+','+b)
   ratios.add((a-b+m)%m+','+(b-a+m)%m)
  }
  assert.deepEqual(ratios,fibres[0])
  assert(fibres.every(f=>f.size===m))
 }
 // Compare the two rotation exponents modulo N and the change of level.
 for(const q of [2,3,4,5,7])for(let g=1;g<=5;g++){
  const N=q**g-1,k=N/(q-1)
  for(const a of seq(N))for(const e of seq(q-1))
   assert.equal((a*k*e)%N,((e*a)%(q-1))*k)
  for(const p of [2,3])assert.equal(BigInt(q)**BigInt(p*g)-1n,(BigInt(q)**BigInt(p))**BigInt(g)-1n)
 }
 // Enumerate fixed facts F,J and all two-pair predicates E and K.
 let counter=0
 for(const F of [false,true])for(const J of [false,true])for(const E of seq(4))for(const K of seq(4)){
  const conditional=[1,2].every(i=>!(i&E)||!!(F&&J&&(i&K)))
  const extracted=F&&J&&(E&K)===E
  if(E)assert.equal(conditional,extracted)
  else if(conditional&&!extracted)counter++
 }
 assert.equal(counter,12)
 const scope=read('work/CP40-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(413,421).map(x=>x.file))
 assert.equal(review.slice(413,421).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),320213)
 console.log('Checkpoint 40 notes, links, subspaces, norms, rotation and witness checks passed.',{tested,counter})
}

// Chapters 449–466. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP41-guide.json')),pages=db.pages.slice(448,466)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),21)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP41-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(448,466))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-529]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP41-edits.json')))){
  let draft=read('work/CP41-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[40]+1,sourceCounts[41]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:18},(_,i)=>529+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-529]<pages[i].paras.length-1)
  for(const [,id] of guide.links[449+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[41]).some(e=>e.file===id):row[6].includes(id))
 }
 // Run a direct matrix test separately from the display examples.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 let tested=0,independent=0,rivals=0
 for(const p of [2,3,5,7]){
  const mod=n=>(n%p+p)%p
  for(const j of seq(p**4)){
   const M=seq(4).map(i=>Math.floor(j/p**i)%p),[a,b,c,d]=M
   const sq=[a*a+b*c,a*b+b*d,c*a+d*c,c*b+d*d]
   assert.equal(mod((a+d)**2-sq[0]-sq[3]),mod(2*(a*d-b*c)))
   const I=[1,0,0,1]
   const minor=seq(4).some(i=>seq(4).some(k=>mod(I[i]*M[k]-I[k]*M[i])!==0))
   let count=0
   for(const u of seq(p))for(const v of seq(p)){
    if(sq.every((x,i)=>mod(x+u*M[i]+v*I[i])===0))count++
   }
   assert.equal(count,minor?1:p)
   if(minor)independent++
   else rivals++
   tested++
  }
 }
 // Exponent substitution on homogeneous monomials. Three distinct weights can collide.
 const unique=(h,d)=>{
  const seen=new Set()
  for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)seen.add(i+h*j)
  return seen.size===(d+1)*(d+2)/2
 }
 for(let d=0;d<=16;d++)for(let h=2;h<=25;h++)assert.equal(unique(h,d),h>d)
 // All invertible changes of basis over F5. Check each conjugated diagonal unit separately.
 let bases=0
 for(const j of seq(625)){
  const [a,b,c,d]=seq(4).map(i=>Math.floor(j/5**i)%5),det=a*d-b*c
  if(det%5===0)continue
  const units=[[a*d,-a*b,-c*b],[-b*c,b*a,d*a]]
  assert(units.some(([aa,ab,bb])=>ab%5!==0||(aa-bb)%5!==0))
  assert.equal(units[0][0]+units[1][0],det)
  bases++
 }
 assert.equal(bases,480)
 // Check corrections modulo 12, independence of representatives and addition.
 const readBack=g=>(g+(g%2?3:0))%12%3
 for(const g of seq(12))for(const h of seq(12)){
  assert.equal(readBack(g),readBack((g+6)%12))
  assert.equal(readBack((g+h)%12),(readBack(g)+readBack(h))%3)
 }
 // Two differences at a constituent and two annihilation tests.
 let negatives=0
 for(const a of seq(7))for(const b of seq(7))for(const x of seq(7))for(const y of seq(7)){
  if(a-x===b-y&&a<x){assert(x*y>0);negatives++}
  if((a-b)*(a-x)===0&&(a-b)*(a-y)===0&&x!==y)assert.equal(a,b)
 }
 assert(negatives>0)
 const scope=read('work/CP41-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(421,431).map(x=>x.file))
 assert.equal(review.slice(421,431).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),410298)
 console.log('Checkpoint 41 notes, links, power minors, weights, corrections and cancellation passed.',{tested,independent,rivals,bases,negatives})
}

// Chapters 467–489. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP42-guide.json')),pages=db.pages.slice(466,489)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),25)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP42-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(466,489))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-547]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP42-edits.json')))){
  let draft=read('work/CP42-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[41]+1,sourceCounts[42]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:23},(_,i)=>547+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-547]<pages[i].paras.length-1)
  for(const [,id] of guide.links[467+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[42]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP42-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(431,449).map(x=>x.file))
 assert.equal(review.slice(431,449).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),691104)
 const seq=n=>Array.from({length:n},(_,i)=>i)
 // Direct traces of products against all matrix units over F5 and the upper triangular obstruction.
 let invisible=0,matrices=0
 for(const j of seq(625)){
  const x=seq(4).map(i=>Math.floor(j/5**i)%5)
  const pair=([a,b,c,d])=>(a*x[0]+c*x[1]+b*x[2]+d*x[3])%5
  const tests=seq(4).map(i=>pair(seq(4).map(k=>+(i===k))))
  assert.deepEqual(tests,[x[0],x[2],x[1],x[3]])
  if(!x[2]&&x.some(Boolean)&&seq(5).every(n=>pair([1,n,0,1])===0))invisible++
  matrices++
 }
 assert.equal(invisible,24)
 // Enumerate idempotents and square-zero matrices independently of the displayed product.
 let projections=0,nil=0
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++){
  const sq=[a*a+b*c,b*(a+d),c*(a+d),d*d+b*c]
  if(sq.every((v,i)=>v===[a,b,c,d][i])){assert([0,1,2].includes(a+d));projections++}
  if(sq.every(v=>v===0)){assert.equal(a+d,0);nil++}
 }
 // Integral diagonal actions on congruent pairs.
 for(let m=2;m<=10;m++)for(let a of seq(m))for(let b of seq(m)){
  assert.equal(seq(m).every(t=>(a*t-b*t)%m===0),a===b)
 }
 // Cosets of every subgroup of a cyclic group of order up to 24.
 // Verify the conjugated diagonal weights on every basis vector, then the norm on a fixed vector.
 let orbits=0
 for(let n=1;n<=24;n++)for(let h=1;h<=n;h++)if(n%h===0)for(let c of [h,2*h,5*h]){
  const r=n/h,weight=x=>x%r===0?c/h:0
  for(const j of seq(r)){
   const sum=seq(n).reduce((s,g)=>s+weight((j+g)%r),0)
   assert.equal(sum,c)
   assert.equal(seq(n).map(g=>weight((j+n-g)%r)*7).reduce((a,b)=>a+b,0),7*c)
  }
  orbits++
 }
 assert.notEqual(4%6,0)
 assert.equal(4%2,0)
 console.log('Checkpoint 42 trace tests, integer projections, congruences and orbit sums passed.',{matrices,invisible,projections,nil,orbits})
}

// Chapters 490–512. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP43-guide.json')),pages=db.pages.slice(489,512)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),24)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP43-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(489,512))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-570]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP43-edits.json')))){
  let draft=read('work/CP43-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[42]+1,sourceCounts[43]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:23},(_,i)=>570+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-570]<pages[i].paras.length-1)
  for(const [,id] of guide.links[490+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[43]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP43-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(449,465).map(x=>x.file))
 assert.equal(review.slice(449,465).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),687222)
 // Enumerate subspaces by adjoining one vector at a time, without the q-binomial identity.
 // A set is stored as sorted base-q vector numbers. Test every possible nonzero W.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 let joins=0, weighted=0, spaces=0, failures=0
 for(const [q,n] of [[2,2],[2,3],[2,4],[3,2],[3,3],[5,2],[7,2]]){
  const N=q**n,digits=seq(N).map(a=>seq(n).map(i=>Math.floor(a/q**i)%q))
  const combine=(a,b,t)=>digits[a].reduce((s,x,i)=>s+((x+t*digits[b][i])%q)*q**i,0)
  const span=(A,b)=>A.includes(b)?A:A.flatMap(a=>seq(q).map(t=>combine(a,b,t))).sort((a,b)=>a-b)
  const all=new Map([['0',[0]]])
  for(const A of all.values())for(const b of seq(N))if(!A.includes(b)){
   const B=span(A,b)
   all.set(B.join(),B)
  }
  spaces+=all.size
  const rank=A=>seq(n+1).find(i=>q**i===A.length)
  for(const W of all.values()){
   const buckets=new Map()
   for(const A of all.values()){
    const B=W.reduce(span,A).join(),r=rank(A)
    buckets.set(B,(buckets.get(B)||0)+(-1)**r*q**(r*(r-1)/2))
    joins++
   }
   if(W.length===1)assert.equal(buckets.get('0'),1)
   else assert([...buckets.values()].every(x=>x===0))
  }
  // Project off the first coordinate. Its kernel is generated by vector 1.
  for(const A of all.values()){
   const B=span(A,1)
   for(const b of seq(N/q)){
    const fibre=U=>U.filter(x=>Math.floor(x/q)===b).length
    assert.equal(q**(n-rank(A))*fibre(A),q**(n-rank(B))*fibre(B))
    if(fibre(A)!==fibre(B))failures++
    weighted++
   }
  }
 }
 assert(failures>0)
 // Trace alone misses shears. Check the norm-size boundary and the quotient relations.
 for(let t=-20;t<=20;t++){
  // Columns of I + t E12 and (T - 2I) on e2 for T = 2I + t E12.
  assert.equal(1+t*t===1,t===0)
  const E=([x,y])=>[t*y,0]
  assert(E([1,0]).every(x=>x===0))
  assert.equal(E([0,1])[0]!==0,t!==0)
  for(let d=1;d<=20;d++)if(Math.abs(t)<d&&t%d===0)assert.equal(t,0)
 }
 // Enumerate small integral matrices and compute powers by multiplication.
 let zeroTraces=0, nilpotents=0
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++){
  const M=[a,b,c,d],sq=[a*a+b*c,a*b+b*d,c*a+d*c,c*b+d*d]
  if(a+d===0){
   zeroTraces++
   if(sq[0]+sq[3]===0){assert(sq.every(x=>x===0));nilpotents++}
  }
  // A scalar Hecke eigenvalue in dimension two has the displayed coefficient signs.
  const det=a*d-b*c
  assert(sq.every((x,i)=>x-(a+d)*M[i]+(i%3===0?det:0)===0))
 }
 assert(zeroTraces>nilpotents)
 // Check the exponent shift and the nonzero multiplicity used to take coefficients.
 for(const n of [1,3,5,7])for(let d=2;d<=6;d++)for(let m=0;m<=8;m++){
  assert.equal((-1)**(n-1),1)
  const jumps=seq(n).map(i=>i%3-m),L=jumps.map(z=>z+m),D=m*(n-1+n*(d-1))
  for(const j of seq(n)){
   const h=jumps[j]+m*n*d
   assert.equal(h,D+L[j])
   assert(h>=0 && L.filter(l=>D+l===h).length>0)
  }
 }
 console.log('Checkpoint 43 subspaces, cancellation, fibre scaling, powers and shifts passed.',{spaces,joins,weighted,failures,zeroTraces,nilpotents})
}

// Chapters 513–535. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP44-guide.json')),pages=db.pages.slice(512,535)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),24)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP44-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(512,535))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-593]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP44-edits.json')))){
  let draft=read('work/CP44-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[43]+1,sourceCounts[44]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:23},(_,i)=>593+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-593]<pages[i].paras.length-1)
  for(const [,id] of guide.links[513+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[44]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP44-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(465,482).map(x=>x.file))
 assert.equal(review.slice(465,482).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),672700)
 // In H = (Z/3)^2 use the alternating character 2^det over F7.
 // Verify on every basis label, including redundant labels in each row.
 const mod=(x,n)=>(x%n+n)%n
 const H=Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)])
 const add=([a,b],[c,d])=>[mod(a+c,3),mod(b+d,3)]
 const neg=([a,b])=>[mod(-a,3),mod(-b,3)]
 const phase=([a,b],[c,d])=>2**mod(a*d-b*c,3)
 const shift=(s,[v,t])=>[v*phase(s,t)%7,add(s,t)]
 const J=([v,t])=>[v,neg(t)]
 const evalLabel=([v,[a,b]])=>[v*2**mod(b*a,3)%7,b]
 for(const t of H){
  const x=[1,t]
  for(const s of H){
   assert.deepEqual(shift(add(s,s),J(shift(s,x))),shift(s,J(x)))
   const [v,b]=evalLabel(x)
   assert.deepEqual(evalLabel(shift(s,x)),evalLabel(shift(s,[v,[0,b]])))
  }
  const sum=H.filter(l=>l[1]===0).reduce((a,l)=>a+evalLabel(shift(neg(l),x))[0],0)
  assert.equal(sum%7,t[1]===0?3:0)
 }
 // At even order two, squaring the sign character over F3 makes it trivial.
 assert.equal((1+(-1)**2)%3,2)
 for(let n=1;n<=40;n++){
  const indices=Array.from({length:n},(_,i)=>i)
  assert.equal(new Set(indices.map(i=>2*i%n)).size===n,n%2===1)
  for(const p of [2,3,5,7])for(let m=1;m<=4;m++){
   const killed=indices.filter(i=>i*p**m%n===0)
   assert.equal(killed.length===1,n%p!==0)
  }
 }
 // Distinct pivots over F5 imply independence, even if two lifts of one residue differ.
 for(let a=0;a<10;a++)for(let b=0;b<10;b++){
  let vanish=0
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)if((i+j*a)%5===0&&(i+j*b)%5===0)vanish++
  assert.equal(vanish,a%5===b%5?5:1)
 }
 console.log('Checkpoint 44 phase identities, subgroup sum, oddness, annihilators and evaluation minors passed.')
}

// Chapters 536–548. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP45-guide.json')),pages=db.pages.slice(535,548)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),13)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP45-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(535,548))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-616]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP45-edits.json')))){
  let draft=read('work/CP45-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[44]+1,sourceCounts[45]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:13},(_,i)=>616+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-616]<pages[i].paras.length-1)
  for(const [,id] of guide.links[536+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[45]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP45-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(482,490).map(x=>x.file))
 assert.equal(review.slice(482,490).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),317830)
 // Include composite moduli. Cancellation and coordinate normalization need a unit.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const units=(a,n)=>seq(n).filter(b=>a*b%n===1)
 for(let n=2;n<=20;n++)for(const a of seq(n)){
  const inv=units(a,n)
  assert.equal(new Set(seq(n).map(b=>a*b%n)).size===n,inv.length===1)
  if(inv.length)for(const b of seq(n))for(const x of seq(n))
   assert.equal((a*b%n)*(inv[0]*x%n)%n,b*x%n)
 }
 assert(!units(2,6).length&&!units(3,6).length && 3-2===1)
 // Monomials of a quartic system with its middle term missing.
 let powers=new Set([0])
 for(let m=1;m<=12;m++){
  powers=new Set([...powers].flatMap(i=>[0,1,3,4].map(j=>i+j)))
  assert.deepEqual([...powers].sort((a,b)=>a-b),seq(4*m+1).filter(i=>m>1||i!==2))
 }
 // Test the two-shift chart cover on every triple and cancellation of the trace factor.
 for(const p of [2,3,5,7,11]){
  for(const j of seq(p**3)){
   const t=[j%p,Math.floor(j/p)%p,Math.floor(j/p**2)]
   assert(seq(8).some(mask=>t.every((x,i)=>(x+((mask>>i)&1))%p!==0)))
  }
  for(let m=1;m<=60;m++){
   const c=(m+1)%p ? m+1 : m+2
   assert(c>m && c*c>=m)
   const count=BigInt(c)**6n
   assert.equal(new Set(seq(p).map(x=>Number(count*BigInt(x)%BigInt(p)))).size,p)
   assert.equal(BigInt(p)**6n%BigInt(p),0n)
  }
 }
 console.log('Checkpoint 45 chart cancellation, missing monomial, unit covers and trace tests passed.')
}

// Chapters 549–572. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP46-guide.json')),pages=db.pages.slice(548,572)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP46-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(548,572))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-629]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP46-edits.json')))){
  let draft=read('work/CP46-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[45]+1,sourceCounts[46]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:24},(_,i)=>629+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-629]<pages[i].paras.length-1)
  for(const [,id] of guide.links[549+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[46]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP46-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(490,504).map(x=>x.file))
 assert.equal(review.slice(490,504).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),656539)
 // Every nonnegative periodic log-convex cycle in this range is constant.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 for(let n=2;n<=7;n++)for(let j=0;j<4**n;j++){
  const r=seq(n).map(i=>Math.floor(j/4**i)%4)
  if(r.every((x,i)=>x*x<=r[(i+1)%n]*r[(i+n-1)%n]))assert.equal(new Set(r).size,1)
 }
 // Powers below the first vanishing power. Count the field values separately.
 for(const q of [2,3,4,5,7,9])for(let n=1;n<=10;n++)for(const e of seq(n)){
  let count=e
  for(let a=q;a<q**(n-e);a*=q)count++
  assert.equal(count,n-1)
 }
 // The transformation congruence need not determine its multiplier.
 const solutions=(m,v)=>seq(6).filter(a=>(a*m)%6===v)
 assert.deepEqual(solutions(2,2),[1,4])
 assert.deepEqual(solutions(3,2),[])
 assert.deepEqual(solutions(0,0),seq(6))
 // Compare the normalized degree-two determinant with the scaled difference.
 // F_5, including singular and nondiagonal operators.
 const mod=x=>(x%5+5)%5
 const det=([a,b,c,d])=>mod(a*d-b*c)
 const sub=(x,y)=>x.map((a,i)=>mod(a-y[i]))
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(mod)
 let simple=0
 for(let k=0;k<625;k++){
  const B=seq(4).map(i=>Math.floor(k/5**i)%5),C=[1,2,3,4],U=mul(C,B)
  const P=t=>mod(1-(B[0]+B[3])*t+det(B)*t*t)
  const J=t=>det(sub(U.map(a=>t*a),C))
  assert.equal(P(1)===0,seq(25).slice(1).some(i=>{
   const v=[i%5,0,Math.floor(i/5),0]
   return mul(B,v).every((a,j)=>a===v[j])
  }))
  if(!P(1))continue
  simple++
  for(const t of seq(5))assert.equal(mod(J(t)*P(1)),mod(J(1)*P(t)))
 }
 assert.equal(simple,480)
 // A coefficient can vanish while the weighted polynomial remains nonzero.
 const poly=(a,t)=>a.reduce((s,c,i)=>s+c*t**i,0)
 const diff=t=>poly([1,4,2],t)-poly([3,4,5],t)
 assert.equal(diff(1)-diff(-1),0)
 assert.notEqual(diff(1),0)
 console.log('Checkpoint 46 cycle, tangent count, congruence, 625 matrices and coefficient checks passed.')
}

// Chapters 573–598. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP47-guide.json')),pages=db.pages.slice(572,598)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),28)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP47-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(572,598))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-653]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP47-edits.json')))){
  let draft=read('work/CP47-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[46]+1,sourceCounts[47]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:26},(_,i)=>653+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-653]<pages[i].paras.length-1)
  for(const [,id] of guide.links[573+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[47]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP47-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(504,520).map(x=>x.file))
 assert.equal(review.slice(504,520).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),691756)
 // Explicit finite illustrations independent of the HTML controls.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 // Laurent polynomials with exponents -2 through 2. Recover both discs and the constant.
 let splits=0
 for(let j=0;j<5**6;j++){
  const [a,l,m,c,p,q]=seq(6).map(i=>Math.floor(j/5**i)%5-2)
  const f=[a,m,l],g=[a-c,-p,-q]
  assert.deepEqual([f[0],f[2],f[1],f[0]-g[0],0-g[1],0-g[2]],[a,l,m,c,p,q])
  splits++
 }
 // Check every projective input over F_5 for 0 <= d < 5.
 // Distinct integer slopes in this range give the same local calculation as in characteristic zero.
 const mod=n=>(n%5+5)%5
 const points=n=>{
  const out=[]
  for(let i=0;i<n;i++)for(let j=0;j<5**(n-1-i);j++)
   out.push([...Array(i).fill(0),1,...seq(n-1-i).map(k=>Math.floor(j/5**k)%5)])
  return out
 }
 let inputs=0
 for(let d=0;d<5;d++){
  const fibre=[]
  for(const v of points(d+1))for(const [a,b] of points(2)){
   const head=mod(a*v.reduce((s,t)=>s+t,0)),rest=v.map((t,i)=>mod((b-i*a)*t))
   assert(head||rest.some(Boolean))
   if(!rest.some(Boolean))fibre.push([v,a,b])
   inputs++
  }
  assert.deepEqual(fibre,seq(d+1).map(j=>[seq(d+1).map(i=>Number(i===j)),1,j]))
  // In the normalized j-th chart, tangent coordinates change the later
  // outputs by (j-i) dv_i for i != j, and by db at i=j.
  for(let j=0;j<=d;j++)for(let w=0;w<5**(d+1);w++){
   const tangent=seq(d+1).map(i=>Math.floor(w/5**i)%5)
   assert.equal(tangent.every((x,i)=>mod(x*(i===j?1:j-i))===0),w===0)
  }
 }
 // Beyond the permitted range, labels 0 and 5 coincide modulo 5.
 assert.equal(mod(0-5),0)
 // Repeated point labels can be combined before evaluating the functional.
 for(let m=0;m<3**6;m++){
  const coeff=seq(6).map(i=>Math.floor(m/3**i)%3-1),groups=[0,0,0]
  coeff.forEach((v,i)=>groups[i%3]+=v)
  assert.equal(groups.reduce((a,b)=>a+b),coeff.reduce((a,b)=>a+b))
  for(let j=0;j<3;j++)assert.equal(groups[j],coeff[j]+coeff[j+3])
 }
 for(const s of seq(9))for(const t of seq(9)){
  const mul=([a,b],[c,d])=>[a*c,0+a*d+b*c]
  assert.deepEqual(mul([1,-s],[1,-t]),[1,0-s-t])
  assert.deepEqual(mul([1,-t],[1,t]),[1,0])
 }
 console.log('Checkpoint 47 disc, projective fibre, tangent, repeated class and unit checks passed.',{splits,inputs})
}

// Chapters 599–621. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP48-guide.json')),pages=db.pages.slice(598,621)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),26)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP48-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(598,621))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-679]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP48-edits.json')))){
  let draft=read('work/CP48-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[47]+1,sourceCounts[48]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:23},(_,i)=>679+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-679]<pages[i].paras.length-1)
  for(const [,id] of guide.links[599+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[48]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP48-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(520,537).map(x=>x.file))
 assert.equal(review.slice(520,537).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),664160)
 // Isolate finite models of the implications. No appeal to a browser calculation.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 for(const p of [2,3,5,7]){
  // The class of p in pZ/p²Z survives, although it vanishes in Z/pZ.
  assert.equal(p%p,0)
  const im=new Set(seq(p*p).map(x=>p*x%(p*p)))
  assert.equal(im.size,p)
  assert(im.has(p))
  // Relative excision requires the second factor to be a unit.
  for(const x of seq(p))for(const y of seq(p)){
   const u=(x+y)%p,t=(x-y+p)%p,f=(x*x-y*y+p*p)%p
   assert.equal(f,t*u%p)
   if(u)assert.equal(f===0,t===0)
   if(p>2&&y===1&&x===p-1)assert(f===0&&t!==0)
  }
  // Every empty-family comparison reaches exactly zero.
  for(let d=0;d<4;d++)assert.equal(seq(p**d).every(x=>x===0),d===0)
  // Lift along Z/p² -> Z/p. All choices have the same image and differ by kernel elements.
  for(const x of seq(p*p))for(const y of seq(p*p))assert.equal(x%p===y%p,im.has((x-y+p*p)%(p*p)))
 }
 // Cyclic sequences of length three modulo 9. The shift difference really is bijective here.
 const images=new Set()
 for(const i of seq(729)){
  const a=seq(3).map(j=>Math.floor(i/9**j)%9)
  const u=a.map((x,j)=>(x-3*a[(j+1)%3]+27)%9)
  images.add(u.join(','))
  assert.deepEqual(a,u.map((v,j)=>(v+3*u[(j+1)%3])%9))
 }
 assert.equal(images.size,729)
 // Losing completeness at the same modulus with an invertible shift coefficient loses uniqueness.
 assert.equal([1,1,1].every((v,j,a)=>v===a[(j+1)%3]),true)
 console.log('Checkpoint 48 quotient, root, empty family, lift and shift checks passed.',{images:images.size})
}

// Chapters 622–634. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP49-guide.json')),pages=db.pages.slice(621,634)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),21)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP49-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(621,634))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-702]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP49-edits.json')))){
  let draft=read('work/CP49-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[48]+1,sourceCounts[49]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:13},(_,i)=>702+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-702]<pages[i].paras.length-1)
  for(const [,id] of guide.links[622+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[49]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP49-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(537,547).map(x=>x.file))
 assert.equal(review.slice(537,547).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),322502)
 // Check the finite analogues independently of the interactive examples.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 for(const n of seq(9))for(const r of seq(18)){
  const tests=seq(r).map(i=>[Math.floor(i/2),i%2])
  for(const t of [0,1])assert.equal(tests.some(([k,j])=>k===n&&j===t),2*n+t<r)
 }
 // First-order terms in a dual number square, and composition of triangular maps.
 const act=([a,d,b],[x,y])=>[0+a*x+d*y,0+b*y]
 for(let i=0;i<3**6;i++){
  const [a,d,b,e,f,c]=seq(6).map(j=>Math.floor(i/3**j)%3-1)
  for(const w of [[1,0],[0,1]])assert.deepEqual(act([a,d,b],act([e,f,c],w)),act([a*e,a*f+d*c,b*c],w))
  assert.deepEqual(act([a,d,a],[d,a]),[0+2*a*d,a*a])
 }
 // Compute the signed binomial coefficients by the recurrence from the explicit sign.
 for(const a of seq(5)){
  let row=[1]
  for(const l of seq(8)){
   for(let h=0;h<=l;h++){
    const choices=seq(2**l).filter(mask=>seq(l).filter(j=>mask&(1<<j)).length===h).length
    assert.equal(row[h],choices*(-1)**((a+h)*(l-h)))
   }
   row=seq(l+2).map(h=>(row[h]||0)*(-1)**(a+h)+(row[h-1]||0)*(-1)**(l+1-h))
  }
 }
 let cycles=0
 for(const p of [2,3,5])for(let m=1;m<=4;m++)for(let i=0;i<p**m;i++){
  const f=seq(m).map(j=>Math.floor(i/p**j)%p),s=[0]
  for(const j of seq(m*p))s.push((s[j]+f[j%m])%p)
  assert.equal(s.at(-1),0)
  for(let j=0;j<m*p;j++)assert.equal((s[j+1]-s[j]+p)%p,f[j%m])
  cycles++
 }
 for(let h=0;h<=6;h++)assert.equal((2**h%11)*(6**h%11)%11,1)
 assert.notEqual(2**2%11,6**2%11)
 // Finite geometric inverse before scalar extension.
 for(const p of [2,3,5])for(let w=0;w<6;w++)for(let k=1;k<=6;k++){
  const t=p*w,s=seq(k).reduce((v,j)=>v+t**j,0)
  assert.equal(1-(1-t)*s,t**k)
  assert.equal((1-(1-t)*s)%p**k,0)
 }
 console.log('Checkpoint 49 comparison stages, cocycles, graded signs, cycles, inverse twists and geometric corrections passed.',{cycles})
}

// Chapters 635–648. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP50-guide.json')),pages=db.pages.slice(634,648)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),16)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP50-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(634,648))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-715]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP50-edits.json')))){
  let draft=read('work/CP50-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[49]+1,sourceCounts[50]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:14},(_,i)=>715+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-715]<pages[i].paras.length-1)
  for(const [,id] of guide.links[635+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[50]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP50-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(547,556).map(x=>x.file))
 assert.equal(review.slice(547,556).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),344103)
 // Independent finite models of the comparisons. These do not establish the geometric premises.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 let cases=0
 for(const p of [2,3,5])for(let n=1;n<=4;n++){
  for(const t of seq(180)){
   assert.equal((7*t)%(p**n)===0,t%(p**n)===0)
   cases++
  }
  if(n>1)assert(p%(p**n)!==0 && p%p===0)
 }
 // Select a factor in a single ordered valuation group and check the two-cell obstruction.
 for(const d of [1,2,3])for(let m=1;m<=4;m++)for(let j=0;j<8**m;j++){
  const v=seq(m).map(i=>Math.floor(j/8**i)%8)
  if(v.reduce((a,b)=>a+b,0)>=(m+1)*d)assert(v.some(x=>x>=d))
 }
 const product=[[3,0],[0,3]]
 assert(product.every(v=>!v.every(x=>x>=1)))
 assert(seq(2).every(j=>product[0][j]+product[1][j]>=3))
 // A cofinal bound, and the two possibilities for the Bernoulli parity term.
 for(let c=1;c<=10;c++)for(let d=1;d<=10;d++)assert(seq(18).some(k=>2**k-1>c*d*k+1))
 for(const s of [-1,1])for(const t of [-1,1])assert.equal(Math.abs(s+t),s===t?2:0)
 // Twisted conjugacy in S3, with the twist given by conjugation by a transposition.
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
 const mul=(x,y)=>y.map(i=>x[i]), inv=x=>seq(3).map(i=>x.indexOf(i))
 const tau=x=>mul(perms[1],mul(x,perms[1])),norm=x=>mul(x,tau(x))
 for(const y of perms)for(const delta of perms){
  const twisted=mul(inv(y),mul(delta,tau(y)))
  assert.deepEqual(norm(twisted),mul(inv(y),mul(norm(delta),y)))
 }
 console.log('Checkpoint 50 divisibility, local choice, size, parity and twisted conjugacy passed.',{cases,pairs:36})
}

// Chapters 649–665. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP51-guide.json')),pages=db.pages.slice(648,665)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),27)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP51-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(648,665))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-729]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP51-edits.json')))){
  let draft=read('work/CP51-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m)
  assert.equal(('## '+published.slice(sourceCounts[50]+1,sourceCounts[51]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:17},(_,i)=>729+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-729]<pages[i].paras.length-1)
  for(const [,id] of guide.links[649+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[51]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP51-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(556,566).map(x=>x.file))
 assert.equal(review.slice(556,566).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),438395)
 // Cauchy–Binet on two rows in three coordinates and the signed complementary minor.
 const seq=Array.from({length:125},(_,i)=>[i%5-2,Math.floor(i/5)%5-2,Math.floor(i/25)-2])
 const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0)
 const minors=(u,v)=>[[0,1],[0,2],[1,2]].map(([i,j])=>u[i]*v[j]-u[j]*v[i])
 let count=0
 for(const u of seq)for(const v of seq){
  const [a,b,c]=u,[d,e,f]=v,x=[b,c,a],y=[e,f,d]
  assert(dot(minors(u,v),minors(x,y))===dot(u,x)*dot(v,y)-dot(u,y)*dot(v,x))
  const F=[[1,0,0],[0,1,0],[0,1,0],[0,0,1]],t=F.map(r=>dot(r,u))
  assert.deepEqual([t[0],t[1],t[3]],u)
  assert.equal(dot(t,t),a*a+2*b*b+c*c)
  // G=diag(1,2,1), Fock=diag(2,1,2) for (X²,XY,Y²).
  assert.deepEqual([2*a,2*b,2*c],[a,b,c].map((z,i)=>[1,2,1][i]*[2,1,2][i]*z))
  assert.equal(dot([a*d,a*e,b*d,b*e],[a*d,a*e,b*d,b*e]),(a*a+b*b)*(d*d+e*e))
  assert(a*e-b*d===dot([a,b],[e,-d]))
  count++
 }
 console.log('Checkpoint 51 minors, integral recovery, Gram and tensor identities passed.',{count})
}

// Chapters 1006–1034. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP68-guide.json')),pages=db.pages.slice(1005)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').endsWith(read('work/CP68-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(1005))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-1086]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP68-edits.json')))){
  let draft=read('work/CP68-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  assert(read('outputs/Checkpoint/Reader-'+id+'.md').trimEnd().endsWith(draft))
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:29},(_,i)=>1086+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-1086]<pages[i].paras.length-1)
  for(const [,id] of guide.links[1006+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[68]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP68-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(779).map(x=>x.file))
 assert.equal(review.slice(779).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),679508)
 // Check exact interpolation at -1, 0, 1 and the reflected index range.
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
  const f=x=>a*x*x+b*x+c
  assert.equal(f(-1)-2*f(0)+f(1),2*a)
 }
 for(let k=1;k<=100;k++){
  const reached=new Set([0])
  for(let i=0;2*i+2<k;i++)if(reached.has(i))reached.add(i+1)
  for(let i of [...reached])reached.add(k-1-i)
  assert.equal(reached.size,k)
 }
 for(let n=1;n<=100;n++)for(let m=0;m<=100;m++)
   assert.equal(n>=2*m+1,(n-1)/2>=m)
 console.log('Checkpoint 68 interpolation, reflection and rank comparisons passed.')
}
// Chapters 971–1005. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP67-guide.json')),pages=db.pages.slice(970,1005)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),35)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP67-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(970,1005))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-1051]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP67-edits.json')))){
  let draft=read('work/CP67-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[66]+1,sourceCounts[67]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:35},(_,i)=>1051+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-1051]<pages[i].paras.length-1)
  for(const [,id] of guide.links[971+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[67]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP67-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(757,779).map(x=>x.file))
 assert.equal(review.slice(757,779).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),757974)
 // Direct Fourier computation over all 2 by 2 matrices modulo 3.
 // Quadratic character of the determinant, including zero on nonunits.
 let singular=0,units=0,gram=0,filters=0,operators=0,tables=0
 const mat=Array.from({length:81},(_,j)=>[0,1,2,3].map(i=>Math.floor(j/3**i)%3))
 const chi=([a,b,c,d])=>[0,1,-1][(a*d-b*c+6)%3]
 let scalar
 for(const [a,b,c,d] of [[1,0,0,1],...mat]){
   const count=[0,0,0]
   for(const x of mat){
     const [e,f,g,h]=x
     count[(a*e+b*g+c*f+d*h)%3]+=chi(x)
   }
   assert.equal(count[1],count[2])
   const value=count[0]-count[1]
   if(scalar===undefined){scalar=value;assert.equal(value*value,81);continue}
   const twist=chi([a,b,c,d])
   assert.equal(value,twist?twist*scalar:0)
   if(twist)units++;else singular++
 }
 assert.equal(singular,33)
 for(let n=1;n<=23;n++)for(let a=-2*n;a<=2*n;a++){
   let re=0,im=0
   for(let j=0;j<n;j++){const u=2*Math.PI*a*j/n;re+=Math.cos(u);im+=Math.sin(u)}
   assert(Math.hypot(re-(a%n?0:n),im)<1e-10);filters++
 }
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++){
   assert.equal((a*a+b*b)*(c*c+d*d)-(a*c+b*d)**2,(a*d-b*c)**2);gram++
 }
 // Exhaust all two-input signed swaps with tail at most one half.
 for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(let t=-3;t<=3;t++){
   const out=Math.max(Math.abs(6*a+t*b),Math.abs(6*b+t*a))
   assert(out>=3*Math.max(Math.abs(a),Math.abs(b)));operators++
 }
 assert.equal(6*1-6*1,0) // full-weight cancellation at the boundary
 // Exhaust pairs of readings and targets in dimension two over F3.
 const pairs=mat.slice(0,9).map(v=>v.slice(0,2))
 const apply=([a,b],[u,v])=>(a*u+b*v)%3
 for(const L of pairs)for(const M of pairs)for(const F of pairs){
   const ker=pairs.every(x=>apply(L,x)||apply(M,x)||!apply(F,x))
   const span=pairs.some(([a,b])=>F.every((f,i)=>f===(a*L[i]+b*M[i])%3))
   assert.equal(ker,span);tables++
 }
 console.log('Checkpoint 67',{singular,units,filters,gram,operators,tables})
}
// Chapters 932–970. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP66-guide.json')),pages=db.pages.slice(931,970)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),41)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP66-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(931,970))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-1012]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP66-edits.json')))){
  let draft=read('work/CP66-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[65]+1,sourceCounts[66]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:39},(_,i)=>1012+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-1012]<pages[i].paras.length-1)
  for(const [,id] of guide.links[932+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[66]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP66-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(732,757).map(x=>x.file))
 assert.equal(review.slice(732,757).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),1039597)
 // Even-stage cancellation, reciprocal weights, Heisenberg phases, finite
 // Fourier inversion, inert rotation and nonzero product witnesses.
 let stages=0,tuples=0,phases=0,signals=0,rotations=0,products=0
 for(let r=0;r<=100;r++){
  const m=2*r+2
  assert.equal(4*(r+1)+m,3*m)
  for(let k=0;k+1<=2*r+1;k++){
   const s=2*r+1-(k+1)
   if(s%2){const j=Math.floor(k/2);assert.equal(k,2*j+1);assert(j<r)}
   stages++
  }
 }
 // Clear a common denominator for two successive cuts. Evaluate the
 // finite tensor by a linear functional before and after summation.
 for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let t=-4;t<=4;t++){
  let X=0,Y=0,sum=0
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const w=(i?1:a)*(j?1:b),x=t+i+j,y=t*i-j
   X+=w*x;Y+=w*y;sum+=w*(3*x-5*y)
  }
  assert.equal(sum,3*X-5*Y)
  tuples++
 }
 // Test the twisted translation law on delta functions over two
 // coordinates mod n. Compare phase exponents without rounding.
 for(let n=2;n<=6;n++){
  const v=Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)])
  const beta=([a,b],[c,d])=>a*d-b*c
  const add=([a,b],[c,d])=>[(a+c)%n,(b+d)%n]
  const sub=([a,b],[c,d])=>[(a-c+n)%n,(b-d+n)%n]
  const mod=t=>(t%n+n)%n
  for(const x of v)for(const y of v)for(const z of v){
   const left=beta(x,z)+beta(y,sub(z,x))
   assert.equal(mod(left),mod(beta(x,y)+beta(add(x,y),z)))
   assert.equal(mod(left-beta(y,z)-beta(x,sub(z,y))),mod(2*beta(x,y)))
   assert.deepEqual(sub(sub(z,x),y),sub(z,add(x,y)))
   phases++
  }
 }
 // Four-point Fourier sums using exact pairs of integers.
 const Re=[1,0,-1,0],Im=[0,1,0,-1]
 for(let code=0;code<625;code++){
  const f=Array.from({length:4},(_,i)=>Math.floor(code/5**i)%5-2)
  const F=Re.map((_,k)=>f.reduce(([a,b],x,j)=>[a+x*Re[k*j%4],b+x*Im[k*j%4]],[0,0]))
  for(let j=0;j<4;j++){
   let a=0,b=0
   for(let k=0;k<4;k++){
    const [x,y]=F[k],c=Re[k*j%4],s=Im[k*j%4]
    a+=x*c+y*s;b+=y*c-x*s
   }
   assert.equal(a,4*f[j]);assert.equal(b,0)
  }
  signals++
 }
 // Rotation in the plane has square minus identity. Exclude a
 // negative sign after reduction to an integer divisibility condition.
 for(let r=3;r<40;r+=4){
  const seen=new Set()
  for(let x=0;x<r;x++)for(let y=0;y<r;y++)if((x||y)&&!seen.has(x*r+y)){
   let a=x,b=y
   for(let j=0;j<4;j++){
    assert(!seen.has(a*r+b));seen.add(a*r+b)
    ;[a,b]=[(r-b)%r,a]
   }
   assert.deepEqual([a,b],[x,y]);rotations++
  }
  assert.equal(seen.size,r*r-1)
  for(let i=0n;i<=8n;i++)for(let j=0n;j<=8n;j++)
   assert.notEqual((BigInt(-r)**i+BigInt(-r)**j)%4n,0n)
 }
 for(let c=-5;c<=5;c++)for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++){
  assert.equal(c*x===c*y,c===0||x===y);products++
 }
 console.log('Checkpoint 66',{stages,tuples,phases,signals,rotations,products})
}
// Chapters 912–931. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP65-guide.json')),pages=db.pages.slice(911,931)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),22)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP65-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(911,931))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-992]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP65-edits.json')))){
  let draft=read('work/CP65-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[64]+1,sourceCounts[65]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:20},(_,i)=>992+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-992]<pages[i].paras.length-1)
  for(const [,id] of guide.links[912+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[65]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP65-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(718,732).map(x=>x.file))
 assert.equal(review.slice(718,732).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),413471)
 // Common Fourier coefficient, line scales, dual bounds and covers.
 let masks=0,fourier=0,lines=0,bounds=0,covers=0
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let d=-8;d<=Math.max(0,b);d++){
  assert.equal(0<a&&b<a,Math.max(0,b)<a)
  if(0<a&&b<a)assert(d<a)
  if(b<a&&!(0<a))assert(-b>0)
  masks++
 }
 // Two partial Fourier expansions on a cube of bits. One remembers
 // coordinates 0,1 and the other 0,2. Sum over the free frequency.
 const bit=(x,j)=>(x>>j)&1,sign=i=>i%2?-1:1
 for(let f=0;f<256;f++)for(let t=0;t<2;t++){
  let target=0
  for(let x=0;x<2;x++)target+=bit(f,x)*sign(t*x)
  for(let j=1;j<=2;j++){
   let total=0
   for(let u=0;u<2;u++)for(let x=0;x<8;x++)if(!bit(x,3-j))
    total+=bit(f,x)*sign(t*bit(x,0)+u*bit(x,j))
   assert.equal(total,2*target)
   fourier++
  }
 }
 // Additive valuation of the scale, allowing different conjugate valuations.
 for(let s=1;s<=24;s++)for(let i=0;i<s;i++)for(let v=-2;v<=2;v++)for(let w=-2;w<=2;w++){
  let scale=n=>(n-i)*v-(1+i)*w
  let min=scale(s)-Number(2*i>=s),plus=scale(s)-Number(2*i+1>=s)
  assert.equal(min-plus,Number(2*i+1===s))
  if(i<s-1)assert.equal(plus,v+scale(s-1)-Number(2*i>=s-1))
  lines++
 }
 // Exponents for minus at the conjugate place dualize by negation.
 for(let k=0;k<=5;k++)for(let q=0;q<=3;q++)for(let a=-2;a<=2;a++)
 for(let l=-4;l<=4;l++)for(let m=-4;m<=4;m++)if(q*k+m>=l){
  const ref=-l-a,shift=q-a-m
  assert((k+1)*q+ref>=shift)
  bounds++
 }
 // Cyclic S of order n acts by rotation on d points. A is generated by h.
 // The cut is the A-orbit of zero. Count hits modulo A, then average.
 for(let n=1;n<=32;n++)for(let d=1;d<=n;d++)if(n%d===0)
 for(let h=1;h<=n;h++)if(n%h===0){
  const C=new Set(),hits=new Set()
  for(let a=0;a<n;a+=h)C.add(a%d)
  for(let a=0;a<n;a+=d)hits.add(a%h)
  for(let t=0;t<d;t++){
   let count=0,all=0
   for(let r=0;r<n;r++)if(C.has((t+n-r)%d)){all++;if(r<h)count++}
   assert.equal(count,hits.size)
   assert.equal(all,(n/h)*count)
   covers++
  }
 }
 console.log('Checkpoint 65',{masks,fourier,lines,bounds,covers})
}
// Chapters 884–911. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP64-guide.json')),pages=db.pages.slice(883,911)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),29)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP64-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(883,911))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-964]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP64-edits.json')))){
  let draft=read('work/CP64-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[63]+1,sourceCounts[64]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:28},(_,i)=>964+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-964]<pages[i].paras.length-1)
  for(const [,id] of guide.links[884+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[64]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP64-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(699,718).map(x=>x.file))
 assert.equal(review.slice(699,718).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),667145)
 // Label exclusions, integer ranks, columns, residues and finite traces.
 let polynomials=0,ranks=0,boxes=0,corners=0,orbits=0,scales=0,indices=0
 // For monic quadratics: zero root, forbidden root, or a square (discriminant zero).
 for(const q of [3,5,7,11,13,17,19,23,29,31,37,41])for(let a=1;a<=5;a++){
  let bad=0
  for(let b=0;b<q;b++)for(let c=0;c<q;c++){
   let excluded=false
   for(let x=0;x<q;x++)if((x*x+b*x+c)%q===0&&(x===0||x**a%q===1||(2*x+b)%q===0))excluded=true
   let forbidden=c===0||(b*b-4*c)%q===0
   for(let x=1;x<q;x++)if(x**a%q===1&&(x*x+b*x+c)%q===0)forbidden=true
   assert.equal(excluded,forbidden);bad+=Number(excluded);polynomials++
  }
  assert(bad<=(1+a+2)*q)
 }
 for(let m=2;m<=20;m+=2)for(let k=1;k<=10;k++)for(let t=1;t<=8;t++)for(let j=0;j<=m;j++){
  const X=k+j*(t+1),Y=k+m-1+j*t
  assert.equal(Y-X,m-1-j)
  assert.equal(k+m+j*(t+1)+j*(t-1),k+m-1+2*j*t+1);ranks++
 }
 for(let code=0;code<4**4;code++){
  const h=Array.from({length:4},(_,i)=>1+Math.floor(code/4**i)%4)
  for(let mask=0;mask<16;mask++){
   const y=h.map((x,j)=>x-1+((mask>>j)&1))
   for(let j=1;j<=4;j++){
    const kept=i=>h.filter((x,k)=>x===i&&y[k]===i).length
    assert.equal(y.filter(x=>x===j).length,kept(j)+h.filter(x=>x===j+1).length-kept(j+1))
    assert.equal(y.filter(x=>x>=j).length,h.filter(x=>x>j).length+kept(j))
   }
   assert.equal(h.reduce((s,x,i)=>s+x-y[i],0),4-mask.toString(2).split('1').length+1);boxes++
  }
 }
 for(let q of [2,3,5,7]){
  const seen=new Set()
  for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
   if((a*d-b*c)%q)seen.add(b*q+d)
   const dot=(a*c+b*d)%q
   let filtered=0
   for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(x===c&&y===d)filtered+=(a*x+b*y)%q
   assert.equal(filtered,dot);corners++
  }
  assert.equal(seen.size,q*q-1);assert(!seen.has(0));orbits+=seen.size
 }
 for(let p=0;p<25;p++){
  let prefix=1n,all=1n
  for(let i=0;i<p;i++)for(let l=0;l<2*i+2;l++)prefix*=BigInt(l%3+1)
  for(let l=0;l<2*p;l++)all*=BigInt(l%3+1)**BigInt(p-Math.floor(l/2))
  assert.equal(all,prefix);scales++
 }
 // Translations of a cyclic table by the subgroup of multiples of d.
 for(let d=1;d<=8;d++)for(let q=1;q<=10;q++){
  const n=d*q,z=i=>((i%n)**2+3)%11,v=i=>i%d-2
  const sum=(m,f)=>Array.from({length:m},(_,j)=>f(j)).reduce((a,b)=>a+b,0)
  const trace=i=>sum(q,k=>z(i+k*d))
  for(let i=0;i<n;i++)assert.equal(trace(i+d),trace(i))
  assert.equal(sum(n,i=>trace(i)*v(i)),q*sum(n,i=>z(i)*v(i)));indices++
 }
 console.log('Checkpoint 64',{polynomials,ranks,boxes,corners,orbits,scales,indices})
}
// Chapters 867–883. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP63-guide.json')),pages=db.pages.slice(866,883)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP63-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(866,883))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-947]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP63-edits.json')))){
  let draft=read('work/CP63-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[62]+1,sourceCounts[63]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:17},(_,i)=>947+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-947]<pages[i].paras.length-1)
  for(const [,id] of guide.links[867+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[63]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP63-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(689,699).map(x=>x.file))
 assert.equal(review.slice(689,699).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),351009)
 // Product indices, log bounds, cyclic differences and quotient transfer.
 let rowOrbits=0,levels=0,cyclic=0,transfers=0,volumes=0
 for(let p of [2,3,5,7]) {
  const rows=new Set()
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
   if((a*d-b*c)%p===0)continue
   rows.add(a*p+b);rowOrbits++
  }
  assert.equal(rows.size,p*p-1);assert(!rows.has(0))
 }
 for(let rho=0;rho<=10;rho++)for(let k=1;k<=12;k++){
  const block=[...Array(rho).fill(1),k+1,...Array(rho).fill(1)]
  const free=block.reduce((s,x,i)=>s+x*block.slice(i+1).reduce((a,b)=>a+b,0),0)
  assert.equal(free,rho*(2*k+2*rho+1))
 }
 // In quarter units the factorial correction lies in [0,5] and the error in [-1,1].
 for(let L=76;L<=100;L++)for(let h=0;h<=5;h++)for(let e=-1;e<=1;e++){
  const exponent=L-30+h+e
  assert(44<=exponent && exponent<=L-24);levels++
 }
 assert(72-30-1<44)
 for(let m=2;m<=7;m++)for(let id=0;id<3**m;id++){
  const v=Array.from({length:m},(_,i)=>Math.floor(id/3**i)%3-1)
  let s=0, w=v.map(x=>{const y=s;s-=x;return y})
  assert.equal(v.every((x,i)=>x===w[i]-w[(i+1)%m]),s===0)
  cyclic++
 }
 // Simultaneous cyclic translations preserve F(s,x)=g(x-s).
 for(let m=2;m<=14;m++)for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const g=n=>(n+m)%m, kernel=(s,x)=>g(x-s)**2-3
  let a=0,b=0
  for(let s=0;s<m;s++)for(let x=0;x<m;x++){
   assert.equal(kernel(s,x),kernel(g(s+1),g(x+1)))
   if(x===i)a+=kernel(s,x)
   if(s===j)b+=kernel(s,x)
  }
  assert.equal(a,b);transfers++
 }
 assert.notEqual(1+2,1+5)
 for(let J=1;J<=21;J++)for(let Jp=1;Jp<=21;Jp++)for(let S=-10;S<=10;S++){
  const pairing=J*S,period=Jp*S
  assert.equal(pairing*Jp,J*period);volumes++
 }
 console.log('Checkpoint 63',{rowOrbits,levels,cyclic,transfers,volumes})
}
// Chapters 837–866. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP62-guide.json')),pages=db.pages.slice(836,866)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),34)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP62-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(836,866))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-917]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP62-edits.json')))){
  let draft=read('work/CP62-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[61]+1,sourceCounts[62]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:30},(_,i)=>917+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-917]<pages[i].paras.length-1)
  for(const [,id] of guide.links[837+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[62]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP62-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(672,689).map(x=>x.file))
 assert.equal(review.slice(672,689).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),665790)
 // Pair count, congruences, discriminants and the corank budget.
 let reductions=0,rows=0,determinants=0,intersections=0,balances=0,exponents=0
 for(const [p,q] of [[2,3],[3,5],[5,7],[7,11]])for(let a=0;a<p*q;a++)for(let b=0;b<p*q;b++){
  assert.equal(a%p===b%p && a%q===b%q,a===b);reductions++
 }
 for(let k=1;k<=9;k++)for(let r=0;r<=k;r++){
  let count=0
  for(let row=0;row<2**k;row++)if(!(row&((1<<r)-1)))count++
  assert.equal(count,2**(k-r));rows+=2**k
 }
 // Paired real two-by-two blocks after restoring the zero internal pairings.
 const det=m=>m.length===1?m[0][0]:m[0].reduce((s,x,j)=>s+(-1)**j*x*det(m.slice(1).map(row=>row.filter((_,i)=>i!==j))),0)
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){
  const cross=[[0,0,a,b],[0,0,c,d],[a,c,0,0],[b,d,0,0]]
  assert.equal(det(cross),(a*d-b*c)**2)
  assert.equal((a*a+c*c)*(b*b+d*d)-(a*b+c*d)**2,(a*d-b*c)**2)
  determinants++
 }
 for(let a=1;a<=35;a++)for(let b=1;b<=35;b++){
  let step=a
  while(step%b)step+=a
  const cost=new Set(Array.from({length:b},(_,j)=>(j*a)%b)).size
  assert.equal(cost,step/a);assert.equal(b%cost,0);assert.equal(a%(step/b),0)
  intersections++
 }
 // Clear the denominators in the two weighted sums at H=at, the smallest permitted cap.
 for(let k=1n;k<=9n;k++)for(let r=0n;r<=k;r++)for(let a=1n;a<=6n;a++)for(let t=1n;t<=6n;t++)for(let mu=0n;mu<=6n;mu++){
  const H=a*t
  assert(t*a**(k+1n)*t**(r+mu)<=H**(mu+2n)*(a*t)**k)
  balances++
 }
 // For D_main ≤ (M/b^6)^(kf) D_id, use 2≤b and M≥b^19.
 // In units of kf/4 powers of b the bound after the level saving is
 // l+6 + 4*(m-6) - 4*(m-1)*h, where M=b^m.
 for(let m=19;m<=23;m++)for(let h=1;h<=100;h++)for(let l=0;l<=h+1;l++){
  assert(l+6+4*(m-6)-4*(m-1)*h<=-10)
  exponents++
 }
 assert.equal(0+6-16,-10);assert.equal(1+6+1,8)
 console.log('Checkpoint 62',{reductions,rows,determinants,intersections,balances,exponents})
}

// Chapters 821–836. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP61-guide.json')),pages=db.pages.slice(820,836)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP61-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(820,836))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-901]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP61-edits.json')))){
  let draft=read('work/CP61-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[60]+1,sourceCounts[61]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>901+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-901]<pages[i].paras.length-1)
  for(const [,id] of guide.links[821+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[61]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP61-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(664,672).map(x=>x.file))
 assert.equal(review.slice(664,672).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),332573)
 // Check the two cell cases after clearing the row index product.
 let gauges=0,borders=0,parity=0,schur=0,averages=0
 for(let D=0;D<=15;D++)for(let H=1;H<=20;H++)for(let d=1;d<=9;d++){
  if(D&&d!==1)continue
  assert.equal(Math.max(D*d,H),Math.max(D,H));gauges++
 }
 assert.notEqual(Math.max(3*2,4),Math.max(3,4))
 // In the two-row model, check the adjugate identity for replacing the last row.
 for(let a=1;a<=6;a++)for(let b=-5;b<=5;b++)for(let u=-4;u<=4;u++)for(let N=1;N<=4;N++){
  let r=a*u,s=b*u-N
  assert.equal(a*s-b*r,-a*N);borders++
 }
 // Include negative traces, and the case where two odd squares give a merely even sum.
 for(let p=-25;p<=25;p++)for(let q=-25;q<=25;q++){
  assert.equal((p*p+q*q)%4===0,p%2===0&&q%2===0);parity++
 }
 // Weighted Cauchy on two samples. Clear the denominator before comparing.
 for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let c=0;c<=5;c++)for(let d=0;d<=5;d++)
 for(let r=1;r<=7;r++){
  let gap=(a*a+r*b*b)*(r*c*c+d*d)-r*(a*c+b*d)**2
  assert.equal(gap,(a*d-r*b*c)**2);schur++
 }
 // On cyclic grids, translating through a full cell recovers every sample exactly once.
 for(let width=1;width<=12;width++)for(let cells=1;cells<=9;cells++){
  const phi=Array.from({length:width*cells},(_,j)=>(j*j+3*j+7)%23)
  let total=0
  for(let x=0;x<width;x++)for(let w=0;w<cells;w++)total+=phi[x+width*w]
  assert.equal(total,phi.reduce((s,t)=>s+t,0));averages++
 }
 assert.deepEqual([gauges,borders,parity,schur,averages],[480,2376,2601,9072,108])
 console.log('Checkpoint 61',{gauges,borders,parity,schur,averages})
}

// Chapters 805–820. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP60-guide.json')),pages=db.pages.slice(804,820)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),21)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP60-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(804,820))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-885]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP60-edits.json')))){
  let draft=read('work/CP60-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[59]+1,sourceCounts[60]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>885+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-885]<pages[i].paras.length-1)
  for(const [,id] of guide.links[805+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[60]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP60-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(658,664).map(x=>x.file))
 assert.equal(review.slice(658,664).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),326816)
 // Unitriangular multiplication and unique right correction modulo m.
 let corrections=0,weights=0,twists=0,meetings=0
 for(let m=2;m<=8;m++)for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++){
  let hits=0
  for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){
   if((a+x)%m||(b+y)%m||(c+z+a*y)%m)continue
   hits++
   assert.equal((z+c+x*b)%m,0)
  }
  assert.equal(hits,1);corrections++
 }
 // Two invariant orbits, each with ten units split between two labels.
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let u=0;u<=10;u++)for(let v=0;v<=10;v++){
  assert.equal(u*a+(10-u)*a+v*b+(10-v)*b,10*(a+b));weights++
 }
 assert.notEqual(20*3+0*(-1),10*3+10*(-1))
 // Every nontrivial sign has a reversing translation, none reverses the family.
 const G=[0,1,2,3],characters=G.slice(1)
 const sign=(k,x)=>(k&x)===1||(k&x)===2?-1:1
 const flips=(k,t)=>G.every(x=>sign(k,x^t)===-sign(k,x))
 for(const k of characters){
  assert.equal(G.reduce((s,x)=>s+sign(k,x),0),0)
  assert.equal(G.filter(t=>flips(k,t)).length,2);twists++
 }
 assert(!G.some(t=>characters.every(k=>flips(k,t))))
 // Meeting after projection to two entries forces zero determinant even if one coefficient is zero.
 for(const p of [2,3,5,7])for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
  let found=false
  for(let u=0;u<p;u++)for(let v=0;v<p;v++)if((u||v)&&!((u*a-v*c)%p)&&!((u*b-v*d)%p))found=true
  assert.equal(found,(a*d-b*c)%p===0);meetings++
 }
 assert.deepEqual([corrections,weights,twists,meetings],[1295,5929,3,3123])
 console.log('Checkpoint 60',{corrections,weights,twists,meetings})
}

// Chapters 788–804. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP59-guide.json')),pages=db.pages.slice(787,804)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),24)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP59-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(787,804))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-868]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP59-edits.json')))){
  let draft=read('work/CP59-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[58]+1,sourceCounts[59]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:17},(_,i)=>868+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-868]<pages[i].paras.length-1)
  for(const [,id] of guide.links[788+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[59]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP59-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(650,658).map(x=>x.file))
 assert.equal(review.slice(650,658).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),354101)
 // Binary character filter, including strict inequality for the zero matrix.
 let matrices=0,singular=0,labels=0,choices=0,losses=0
 for(let j=0;j<16;j++){
  const [a,b,c,d]=[3,2,1,0].map(k=>j>>k&1)
  let rows=0
  for(let y=0;y<4;y++){
   const r=((y>>1)*a+(y&1)*c)%2,s=((y>>1)*b+(y&1)*d)%2
   let sum=0
   for(let v=0;v<4;v++)sum+=(-1)**(r*(v>>1)+s*(v&1))
   assert.equal(sum,r||s?0:4);rows+=sum/4
  }
  assert.equal(a*d===b*c,rows>=2);if(rows>=2)singular++
  if(j===0)assert.equal(rows,4)
  matrices++
 }
 assert.equal(singular,10)
 // Keep squares of named links, charge every other ordered pair by absolute values.
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let z=-4;z<=4;z++){
  const x=[a,b,z]
  let main=0,apart=0
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   if(i===j&&i!==2)main+=x[i]*x[j]
   else apart+=Math.abs(x[i]*x[j])
  }
  assert.equal(main,a*a+b*b)
  assert.equal(apart,z*z+2*(Math.abs(a*b)+Math.abs(a*z)+Math.abs(b*z)))
  assert((a+b+z)**2<=main+apart);labels++
 }
 // Both maximizer cases, ties included. The masks represent fixing either of two vectors.
 for(let p=0;p<625;p++)for(let F=2;F<=5;F++){
  const mass=[0,1,2,3].map(m=>[0,1,2,3].reduce((s,x)=>s+((m&x)===m?Math.floor(p/5**x)%5:0),0))
  const scores=mass.map((v,m)=>v*F**((m&1)+(m>>1)))
  for(let m=0;m<4;m++)if(scores[m]===Math.max(...scores)){
   for(const w of [1,2])if(!(w&m))assert(mass[m|w]*F<=mass[m])
   assert(mass[0]<=scores[m])
  }
  choices++
 }
 for(let j=0;j<=100;j++)assert((1000-j)*(1000+9*j)>=1000*(1000+4*j))
 // Diagonal projections on five axes. Test every coordinate subspace.
 const card=m=>m.toString(2).split('1').length-1
 for(let a=0;a<32;a++)for(let b=0;b<32;b++)for(let u=0;u<32;u++){
  assert.equal(card(u&~(a&b)),card(u&~a)+card(u&a&~b))
  assert(card(u)<=card(u&a&b)+card(31^a)+card(31^b))
  losses++
 }
 console.log('Checkpoint 59',{matrices,singular,labels,choices,losses})
}
// Chapters 773–787. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP58-guide.json')),pages=db.pages.slice(772,787)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP58-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(772,787))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-853]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP58-edits.json')))){
  let draft=read('work/CP58-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[57]+1,sourceCounts[58]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>853+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-853]<pages[i].paras.length-1)
  for(const [,id] of guide.links[773+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[58]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP58-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(643,650).map(x=>x.file))
 assert.equal(review.slice(643,650).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),298132)
 // In an even cyclic quotient compare the character sum and its translated version.
 let phases=0
 for(let m=2;m<=12;m+=2)for(let x=0;x<m;x++)for(let s=0;s<m;s++){
  let direct=0,translated=0
  const sign=y=>y%2?-1:1
  for(let u=0;u<m;u++)for(let v=0;v<m;v++){
   if((x-u+v-s)%m===0)direct+=sign(u)*sign(v)
  }
  for(let y=0;y<m;y++)translated+=sign(y-s)*sign(y-x)
  assert.equal(direct,translated)
  phases++
 }
 // Repeat the same residues across positions while retaining coordinate separation.
 let entries=0
 for(let m=1;m<=10;m++){
  const seen=new Set()
  for(let pos=0;pos<3;pos++)for(let i=0;i<m;i++)for(let b=0;b<m;b++){
   const tag=[pos,b,(b-i+m)%m].join('/')
   assert(!seen.has(tag));seen.add(tag);entries++
  }
  assert.equal(seen.size,3*m*m)
 }
 // Matched Gram contraction, h=(2,3), rho=(3,2), level mass 5.
 let gram=0
 for(let k=-3;k<=3;k++)for(let l=-3;l<=3;l++)
 for(let v=-3;v<=3;v++)for(let w=-3;w<=3;w++){
  const a=10*k,b=15*l
  assert.equal(a*a*9*v*v+2*a*b*6*v*w+b*b*4*w*w,900*(k*v+l*w)**2)
  gram++
 }
 // Check rational labels after clearing denominators, including negative numerators.
 let cosets=0
 for(let d=1;d<=20;d++)for(let a=-30;a<=30;a++)for(let b=-30;b<=30;b++){
  assert.equal(((a%d)+d)%d===((b%d)+d)%d,(a-b)%d===0)
  cosets++
 }
 // Iterate at worst-case weights on all length-six lists of scales in {1,2,3}.
 let paths=0
 for(let code=0;code<729;code++){
  let lower=7,prod=1,c=code
  for(let i=0;i<6;i++){
   const factor=1+c%3;c=Math.floor(c/3)
   lower=factor*(lower+2*5*prod);prod*=factor
   assert.equal(lower,prod*(7+2*(i+1)*5))
  }
  paths++
 }
 assert.equal(400+2002+1,2403)
 console.log('Checkpoint 58',{phases,entries,gram,cosets,paths})
}
// Chapters 757–772. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP57-guide.json')),pages=db.pages.slice(756,772)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP57-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(756,772))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-837]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP57-edits.json')))){
  let draft=read('work/CP57-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[56]+1,sourceCounts[57]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>837+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-837]<pages[i].paras.length-1)
  for(const [,id] of guide.links[757+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[57]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP57-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(635,643).map(x=>x.file))
 assert.equal(review.slice(635,643).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),382755)
 // Visible column and triangular correction. Neither divisibility test alone suffices.
 let columns=0
 for(let g=1;g<=12;g++)for(let v=-10;v<=10;v++)for(let b=-10;b<=10;b++)for(let t=-3;t<=3;t++){
  assert.equal(v%g===0&&(b-t*v*v)%g===0,v%g===0&&b%g===0)
  columns++
 }
 // Distinct ideals of equal index in a product. Doubling the index bound
 // need not pick out the same ideal. Check all pairs of clearing conditions.
 let boxes=0
 for(const a of [1,2,4,8])for(const b of [1,2,4,8]){
  let count=0
  for(let x=0;x<8;x++)for(let y=0;y<8;y++)if(x%a===0&&y%b===0)count++
  assert.equal(count*a*b,64)
  boxes++
 }
 assert(396<400)
 for(let n=1;n<=100;n++)assert(4*n*99*n+1<=400*n*n)
 // On F_p^2 enumerate all invertible matrices and compare the stabilizers
 // of the first basis vector and of its span. The two indices usually differ.
 let matrices=0
 for(const p of [2,3,5,7]){
  let all=0,vector=0,span=0
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
   if((a*d-b*c)%p===0)continue
   all++
   if(c===0){span++;if(a===1)vector++}
  }
  assert.equal(all,vector*(p*p-1))
  assert.equal(all,span*(p+1))
  matrices+=all
 }
 // Weighted Gram contraction on a common sphere, versus mixing two rows.
 const contract=(a,b,c,d)=>a*a-a*b-d*c+d*d
 let mixedNegative=0
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
  assert.equal(contract(a,b,a,b),(a-b)**2)
  for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++)if(contract(a,b,c,d)<0)mixedNegative++
 }
 for(let s=0;s<=4;s++)assert.equal(contract(1,2,s,1),-s||0)
 assert(mixedNegative>0)
 // The scalar form identity after clearing N. No assertion of local representability.
 for(let n=1;n<=10;n++)for(let t=-20;t<=20;t++){
  const nx=t*t-n*n
  assert.equal(nx-t*t,-n*n)
 }
 console.log('Checkpoint 57',{columns,boxes,matrices,mixedNegative})
}
// Chapters 744–756. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP56-guide.json')),pages=db.pages.slice(743,756)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),19)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP56-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(743,756))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-824]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP56-edits.json')))){
  let draft=read('work/CP56-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[55]+1,sourceCounts[56]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:13},(_,i)=>824+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-824]<pages[i].paras.length-1)
  for(const [,id] of guide.links[744+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[56]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP56-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(629,635).map(x=>x.file))
 assert.equal(review.slice(629,635).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),291099)
 // Every nonempty subset of three floors can be a witness set for a point.
 // Count all ordered triples where pointwise coverage holds but uniformity fails.
 let moving=0
 for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++){
  const points=[a,b,c],count=[1,2,4].map(bit=>points.filter(x=>x&bit).length)
  assert(count.reduce((s,n)=>s+n,0)>=points.length)
  assert.equal(count.includes(3),!!(a&b&c))
  if(!count.includes(3))moving++
 }
 assert.equal(moving,174)
 // Density powers for p,q, including the Jacobian (p/q)^(r+1).
 for(let r=0;r<=100;r++){
  assert.equal(r-(2*r+1)+(r+1),0)
  assert.equal(r-(r+1),-1)
 }
 // Substitution tau = -v+n+sigma, g' = n+sigma+g on a finite group.
 // A diagonal character must ignore residual translations n. Take n even
 // and compare the pushed joint counts, keeping g' and the parity test.
 for(let m=2;m<=12;m+=2){
  const left=new Map(),right=new Map()
  const hit=(map,...tuple)=>{const k=tuple.join(',');map.set(k,1+(map.get(k)||0))}
  for(let v=0;v<m;v++)for(let n=0;n<m;n+=2)
   for(let s=0;s<m;s++)for(let g=0;g<m;g++){
    const t=(m-v+n+s)%m
    hit(left,s,t,(n+s+g)%m,v%2)
    hit(right,s,v,g,(m+s-v)%2)
   }
  assert.deepEqual(left,right)
 }
 // On every unit pair test the conjugation difference and rescaling.
 let pairs=0,nonunits=0
 for(let m=2;m<=32;m++){
  const mod=a=>((a%m)+m)%m,inv=new Map()
  for(let a=1;a<m;a++)for(let b=1;b<m;b++)if(mod(a*b)===1)inv.set(a,b)
  for(const [p,pi] of inv)for(const [q,qi] of inv){
   const xi=mod(pi-qi),twist=mod(p*qi-1)
   assert.equal(twist,mod(-xi*p))
   assert.equal(mod(twist*pi),mod(-xi))
   if(p!==q&&!inv.has(xi))nonunits++
   pairs++
  }
 }
 assert(nonunits>0)
 console.log('Checkpoint 56', {moving,pairs,nonunits})
}
// Chapters 729–743. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP55-guide.json')),pages=db.pages.slice(728,743)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),18)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP55-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(728,743))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-809]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP55-edits.json')))){
  let draft=read('work/CP55-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[54]+1,sourceCounts[55]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:15},(_,i)=>809+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-809]<pages[i].paras.length-1)
  for(const [,id] of guide.links[729+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[55]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP55-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(621,629).map(x=>x.file))
 assert.equal(review.slice(621,629).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),348038)
 // Recover a missing coordinate in two split hyperbolic pairs. Vectors are (x,y,u,v).
 const pair=([x,y,u,v],[a,b,c,d])=>x*c+y*d+u*a+v*b
 let lifts=0,excluded=0
 for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){
  const base=[x,y,0,0],other=[a,b,0,0]
  const diff=pair([c,z,0,1],other)-pair([x,z,0,1],base)
  assert.equal(diff,b-y)
  assert.equal(b-diff,y)
  lifts++
 }
 // Every position has a least cover. A loose cover cannot be used to infer distance.
 for(let m=0;m<=512;m++){
  let H=1
  while(H<m)H*=2
  for(let R=1;R<=256;R++)if(2*R<=H){assert(m>R);excluded++}
 }
 assert(1<=8 && 2*2<=8 && !(1>2))
 // Clear b^24 before comparing the two error allowances.
 const fits=b=>(b**12n+1n)**2n+b**12n<=b**24n+b**14n
 assert(!fits(1n))
 for(let b=2n;b<=200n;b++)assert(fits(b))
 // Check the geometric tail exactly, including shell zero.
 let numerator=0n
 for(let i=0n;i<=80n;i++){
  numerator=2n*numerator+1n
  assert.equal(numerator,2n**(i+1n)-1n)
 }
 console.log('Checkpoint 55 dual correction, least shells and bottom bound passed.',{lifts,excluded})
}
// Chapters 713–728. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP54-guide.json')),pages=db.pages.slice(712,728)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),23)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP54-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(712,728))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-793]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP54-edits.json')))){
  let draft=read('work/CP54-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[53]+1,sourceCounts[54]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:16},(_,i)=>793+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-793]<pages[i].paras.length-1)
  for(const [,id] of guide.links[713+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[54]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP54-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(609,621).map(x=>x.file))
 assert.equal(review.slice(609,621).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),427871)
 // Cramer's rule for all two by two matrices with Gaussian integer entries in a small box.
 const z=Array.from({length:9},(_,j)=>[j%3-1,Math.floor(j/3)-1])
 const prod=([a,b],[c,d])=>[a*c-b*d,a*d+b*c]
 const sq=([a,b])=>a*a+b*b
 let inside=0,boundary=0,singular=0
 for(const a of z)for(const b of z)for(const c of z)for(const d of z){
  const [x,y]=prod(a,d),[s,t]=prod(b,c),det=[x-s,y-t]
  const D=sq(det),G=D-sq(a)
  if(!D){singular++;assert(G<=0);continue}
  const corner=prod(a,[det[0],-det[1]])
  assert.equal(sq(corner),D*sq(a))
  assert.equal(G>0,sq(corner)<D*D)
  if(G>0)inside++
  if(G===0)boundary++
 }
 assert(inside && boundary && singular)
 // Every pair of three-point permutations with a transporter of the two frames.
 const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
 let matched=0
 for(const g of permutations)for(const y of permutations)for(const s of permutations){
  if(g[0]!==0 || g[y[0]]!==s[0])continue
  const h=y.map(x=>s.indexOf(g[x]))
  assert.equal(h[0],0)
  assert.deepEqual(h.map(x=>g.indexOf(s[x])),y)
  matched++
 }
 assert.equal(matched,24)
 for(let r=1;r<=200;r++)for(let f=0;f<=10;f++){
  const m=r**3*f
  assert.equal(400*r*r+2*m<=6*m,100<=r*f)
 }
 console.log('Checkpoint 54 discriminants, frame fixers and tail budgets passed.',{inside,boundary,singular,matched})
}
// Chapters 690–712. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP53-guide.json')),pages=db.pages.slice(689,712)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),27)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP53-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(689,712))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-770]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP53-edits.json')))){
  let draft=read('work/CP53-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[52]+1,sourceCounts[53]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:23},(_,i)=>770+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-770]<pages[i].paras.length-1)
  for(const [,id] of guide.links[690+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[53]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP53-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(587,609).map(x=>x.file))
 assert.equal(review.slice(587,609).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),648808)
 // A constant iterate of an injection forces one point.
 for(let n=1;n<=4;n++)for(let k=0;k<n**n;k++){
  const f=Array.from({length:n},(_,i)=>Math.floor(k/n**i)%n)
  let image=f
  for(let j=1;j<=n;j++){
   if(new Set(f).size===n && new Set(image).size===1)assert.equal(n,1)
   image=image.map(i=>f[i])
  }
 }
 // Independent discrete Fourier inversion and Parseval on short cyclic groups.
 for(let n=2;n<=9;n++){
  const t=2*Math.PI/n,F=Array.from({length:n},(_,j)=>j*j-2*j+1)
  const a=F.map((_,i)=>F.reduce(([r,s],v,j)=>[r+v*Math.cos(t*i*j)/n,s+v*Math.sin(t*i*j)/n],[0,0]))
  for(const [j,v] of F.entries()){
   const r=a.reduce((z,[x,y],i)=>z+x*Math.cos(t*i*j)+y*Math.sin(t*i*j),0)
   const im=a.reduce((z,[x,y],i)=>z+y*Math.cos(t*i*j)-x*Math.sin(t*i*j),0)
   assert(Math.hypot(r-v,im)<1e-9)
  }
  assert(Math.abs(a.reduce((z,[x,y])=>z+x*x+y*y,0)-F.reduce((z,x)=>z+x*x,0)/n)<1e-9)
 }
}
// Chapters 666–689. Check the finite algebra separately from the guide.
{
 const guide=JSON.parse(read('work/CP52-guide.json')),pages=db.pages.slice(665,689)
 assert.equal(pages.reduce((n,p)=>n+Object.keys(p.equations).length,0),28)
 assert(read('outputs/Checkpoint/UNDERSTANDING.md').includes(read('work/CP52-chapters.md')))
 assert.deepEqual(guide.overview,JSON.parse(read('work/overview.json')).slice(665,689))
 assert(html.includes(JSON.stringify(guide.links)))
 assert(html.includes(JSON.stringify(guide.labParagraphs)+'[ix-746]'))
 for(const [id,pairs] of Object.entries(JSON.parse(read('work/CP52-edits.json')))){
  let draft=read('work/CP52-'+id+'.md').trimEnd()
  for(const [a,b] of pairs){
   assert.equal(draft.split(a).length,2,a)
   draft=draft.replace(a,()=>b)
  }
  const published=read('outputs/Checkpoint/Reader-'+id+'.md').split(/^## /m);assert.equal(('## '+published.slice(sourceCounts[51]+1,sourceCounts[52]+1).join('## ')).trimEnd(),draft)
 }
 for(const links of Object.values(guide.links))for(const [,id,lo,hi] of links){
  const file=typeof id==='string'?id:review[id-1].file
  assert(lo>=1 && lo<=hi && hi<=db.entries[file].lines)
 }
 const ls=guide.overview.flatMap(x=>x[7])
 assert.deepEqual(ls,Array.from({length:24},(_,i)=>746+i))
 for(const [i,row] of guide.overview.entries()){
  assert.equal(row[0],pages[i].title)
  for(const lab of row[7])assert(guide.labParagraphs[lab-746]<pages[i].paras.length-1)
  for(const [,id] of guide.links[666+i])assert(typeof id==='string'?db.entries[id]&&!review.slice(0,sourceCounts[52]).some(e=>e.file===id):row[6].includes(id))
 }
 const scope=read('work/CP52-scope.md').split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2))
 assert.deepEqual(scope,review.slice(566,587).map(x=>x.file))
 assert.equal(review.slice(566,587).reduce((n,x)=>n+Buffer.byteLength(read(root+x.file+'.lean')),0),681748)
 // Cyclic groups with a simultaneous action on a pair. Work with unnormalized
 // integer weights and clear the common denominator in the expected answer.
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const sum=a=>a.reduce((s,t)=>s+t,0)
 let swaps=0
 for(let n=2;n<=7;n++)for(let i=0;i<3**n;i++){
  const r=seq(n),w=r.map(k=>Math.floor(i/3**k)%3),mass=sum(w)
  if(!mass)continue
  const values=r.map(d=>((i+13*d*d+5*d)%17)-8)
  const F=(s,x)=>values[(x-s+n)%n]
  const left=sum(r.map(s=>w[s]*sum(r.map(x=>F(s,x)))))
  const right=sum(r.map(x=>w[x]*sum(r.map(s=>F(s,x)))))
  assert(left===mass*sum(values) && right===left)
  swaps++
 }
 // A non-invariant row gives different totals under point cutoffs.
 const row=[[1,1],[0,0]]
 assert.equal(sum(row[0]),2);assert.equal(row[0][0]+row[1][0],1)
 // For Z/n, Gamma generated by a, K by b, finer S by s.
 // Count double classes and stabilizers explicitly and compare with group orders.
 let refinements=0
 for(let n=1;n<=32;n++){
  const r=seq(n),divs=r.map(i=>i+1).filter(k=>n%k===0)
  for(const a of divs)for(const b of divs){
   const gamma=r.filter(g=>g%a===0),K=r.filter(g=>g%b===0)
   const orbit=(g,H)=>new Set(gamma.flatMap(t=>H.map(k=>(g+t+k)%n)))
   const value=g=>1+Math.min(...orbit(g,K))
   const parts=H=>{
    const seen=new Set(),aut=gamma.filter(g=>H.includes(g)).length
    let weight=0
    for(const g of r)if(!seen.has(g)){
     const block=orbit(g,H)
     assert.equal(block.size*aut,gamma.length*H.length)
     block.forEach(x=>seen.add(x));weight+=value(g)
    }
    assert.equal(weight*gamma.length*H.length,aut*sum(r.map(value)))
    return {weight,aut}
   }
   const coarse=parts(K)
   for(const s of divs.filter(s=>s%b===0)){
    const fine=parts(r.filter(g=>g%s===0))
    assert.equal(fine.weight*coarse.aut*b,coarse.weight*fine.aut*s)
    refinements++
   }
  }
 }
 // Haar projection for the two-element sign action and the block average.
 let pairs=0
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)
 for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
  assert((a*x+b*y)+(a*x-b*y)===2*a*x)
  assert((x+y)**2+(x-y)**2===2*(x*x+y*y))
  pairs++
 }
 // End to end model of chapter 689. The finite factor is Z/12 modulo
 // the order-three translation subgroup. Representative subgroup K may
 // fail to fix the integrand. Use the true stabilizer inside K in that case.
 let periods=0
 for(const a of [-3,0,4])for(const b of [-2,1,3])for(const p of [1,2,4]){
  const g=seq(12),values=g.map(i=>[i%p+1,2*(i%p)-1]),L=g.map(i=>1+(i%p)**2)
  const plain=sum(g.map(i=>L[i]*((a*values[i][0]+b*values[i][1])+(a*values[i][0]-b*values[i][1]))))
  const local=g.map(i=>L[i]*values[i][0])
  for(const k of [1,2,3,4,6,12]){
   const K=g.filter(i=>i%k===0),gamma=[0,4,8]
   const S=K.filter(j=>g.every(i=>local[i]===local[(i+j)%12]))
   const stab=S.filter(j=>gamma.includes(j)).length
   const reps=g.filter(i=>i===Math.min(...gamma.flatMap(j=>S.map(t=>(i+j+t)%12))))
   // Direct average / (2*12*3) equals a * classSum_S / ([K:S]*[G:K]).
   assert.equal(plain*stab*(K.length/S.length)*k,2*12*3*a*sum(reps.map(i=>local[i])))
   periods++
  }
 }
 // A strict threshold is needed in the opposite-end product argument.
 for(let n=1;n<=5;n++)for(let k=0;k<5**n;k++){
  const m=seq(n).map(i=>Math.floor(k/5**i)%5+1).sort((x,y)=>x-y)
  for(let c=1;c<=9;c++)if(m.reduce((a,b)=>a*b,1)**2<c**n)
   assert(m.some((x,i)=>x<=m[n-1-i]&&x*m[n-1-i]<c))
 }
 assert(2**2===4 && !(2*2<4))
 console.log('Checkpoint 52 cutoff, stabilizer, refinement, opposite-end and period checks passed.',{swaps,refinements,pairs,periods})
}
