const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const {pathToFileURL}=require('url'),assert=require('assert')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--disable-gpu','--disable-background-networking','--disable-extensions']})
try{
const p=await browser.newPage({viewport:{width:1270,height:900}});p.setDefaultTimeout(12000)
const errors=[];p.on('pageerror',e=>{console.log(e.stack);errors.push(String(e))})
await p.route(/^https?:/,r=>r.abort())
await p.goto(pathToFileURL(require('path').resolve('outputs/Riemann-guide.html')).href)

assert.equal(await p.locator('.story').count(),1034)
async function fits(){
 const widths=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])
 assert(widths[0]<=widths[1]+1,JSON.stringify(widths))
}
const touched=new Set()
let labs=0
for(const w of [1270,360]){
 await p.setViewportSize({width:w,height:850});await fits()
 const thread=await p.evaluate(()=>{
  const nav=[...document.querySelectorAll('.threadIndex a,.threadHead a,.handoff a,.threadEnd a')]
  const broken=nav.filter(a=>a.hash.startsWith('#chapter-')?!document.querySelector('#step-'+a.hash.slice(9)):!document.getElementById(a.hash.slice(1)))
  return [document.querySelectorAll('.archive .handoff').length,broken.map(a=>a.hash)]
 })
 assert.deepEqual(thread,[1034-8,[]])
 // Follow shortcuts from the original diagram and both scalar arguments.
 for(const [from,targets] of [[884,[903,893,910,904,906,939,945]],[945,[903,893,910,904,906,939,884]],[970,[954,955,958,969,945]],[1005,[1004,1000,998,1003,130]],[1033,[6,5,7,4,3,1034]]]){
  for(const [j,to] of targets.entries()){
   await p.evaluate(from=>{history.replaceState(null,'','#chapter-'+from);draw()},from)
   const buttons=p.locator('.route64 button')
   assert.equal(await buttons.count(),targets.length)
   await buttons.nth(j).click()
   await p.waitForURL('**#chapter-'+to)
   await fits()
  }
 }
 await p.evaluate(()=>{history.replaceState(null,'','#step-1');draw()})
 await p.locator('a[href="#arguments"]').first().click()
 await p.waitForURL('**#arguments')
 assert(await p.locator('.archive').evaluate(x=>x.open))
 await p.locator('.threadSummary a[href="#chapter-6"]').last().click()
 await p.waitForURL('**#chapter-6')
 await p.waitForFunction(()=>document.querySelector('#kind').textContent.startsWith('Chapter 06'))
 await p.goBack()
 await p.waitForURL('**#arguments')
 await p.locator('.threadSummary a[href="#thread-317"]').click()
 await p.waitForURL('**#thread-317')
 await p.locator('#thread-317 .trail a[href="#chapter-334"]').click()
 await p.waitForURL('**#chapter-334')
 await p.locator('.onward button').click()
 await p.waitForURL('**#chapter-335')
 await p.locator('.context .handoff a').click()
 await p.waitForURL('**#chapter-327')
 await p.locator('.context button').first().click()
 await p.waitForURL('**#step-327')
 for(let i=0;i<1034;i++){
 if(i>=8)await p.locator('.archive').evaluate(e=>e.open=true)
 const item=p.locator('.story').nth(i)
 await item.locator('summary').evaluate(e=>e.parentElement.open=true)
 await item.locator('details button').click()
 await p.waitForURL('**#chapter-'+(i+1))
 await p.waitForFunction(i=>document.querySelector('#kind').textContent.startsWith('Chapter '+String(i).padStart(2,'0')+' '),i+1)
 await fits()
 assert(await p.locator('#text math').count())
 assert(await p.locator('.context .why, .context .handoff').isVisible())
 assert(await p.locator('#text .onward').isVisible())
 if(i>=114 && i<1034)assert(await p.locator('#text .equation').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)), 'Formula overflow in chapter '+(i+1))
 if([2,7,8,12,13,17,19,23,26,28,31,32,37,38,42,46,50,54,56,62,69,70,76,78,81,87,89,96,99,104,111,113,115,120,130,134,138,140,150,154,158,168,172,179,192,194,201,206,209,218,227,229,237,245,251,253,261,264,269,275,277,286,290,297,308,313,323,328,343,352,357,365,382,389,406,416,420,427,437,447,455,463,471,476,498,510,528,530,536,545,549,560,594,596,602,609,629,630,635,638,650,661,666,688,695,699,717,722,730,738,747,753,757,768,778,783,798,803,809,813,822,828,842,845,859,863,873,881,882,887,891,900,910,918,925,926,934,944,950,952,969,976,985,996,1004,1008,1017,1026,1030,1033].includes(i)){
   const check=p.locator('#text details.verify').last()
   await check.locator('summary').first().click()
   await check.locator('summary').last().click()
   assert((await check.locator('.result').innerText()).includes('4.35.0'))
   assert((await check.locator('pre').first().innerText()).includes('#print axioms'))
   await fits()
 }
 for(const lab of await p.locator('.lab').all()){
   const input=lab.locator('input').first()
   const before=await lab.innerText()
   await input.evaluate(x=>{x.value=x.value===x.max?x.min:x.max;x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.notEqual(before,await lab.innerText());labs++
 }
 if(i===16)assert.match(await p.locator('.lab').innerText(),/Index before 1\s+·\s+after 1/)
 if(i===17)assert.match(await p.locator('.lab').last().innerText(),/6 × \(6 \+ 1\) = 42/)
 if(i===18)assert.match(await p.locator('.lab').innerText(),/Total exponent 20/)
 if(i===19)assert.match(await p.locator('.lab').innerText(),/Layer 7 contains 0/)
 if(i===20)assert.match(await p.locator('.lab').innerText(),/Required 150/)
 if(i===21)assert.match(await p.locator('.lab').innerText(),/Weight 4/)
 if(i===22){
   assert.match(await p.locator('.lab').first().innerText(),/Share 1\/12/)
   assert.match(await p.locator('.lab').last().innerText(),/Packed exponents .+ = \(99, 33\)/)
 }
 if(i===23){
   assert.match(await p.locator('.lab').first().innerText(),/error factor 729/)
   assert.match(await p.locator('.lab').last().innerText(),/Total upper bound 170/)
 }
 if(i===24){
  assert.match(await p.locator('.lab').first().innerText(),/Total valuation 5/)
  assert.match(await p.locator('.lab').last().innerText(),/Degree 85/)
 }
 if(i===25)assert.match(await p.locator('.lab').innerText(),/3 of 81 points remain/)
 if(i===26){
  assert.match(await p.locator('.lab').first().innerText(),/− 1 = -1/)
  assert.match(await p.locator('.lab').last().innerText(),/0 uncovered/)
 }
 if(i===27){
  assert.match(await p.locator('.lab').first().innerText(),/Green sum \(10, -2\)/)
  assert.match(await p.locator('.lab').last().innerText(),/k = 60/)
 }
 if(i===28){
  assert.match(await p.locator('.lab').innerText(),/= 12/)
  for(const [ix,lo,hi] of [[0,335,353],[1,324,341]]){
    await p.locator('.jet-links button').nth(ix).click()
    await p.waitForSelector('#code .sel',{state:'attached'})
    assert.equal(await p.locator('#code .sel').count(),hi-lo+1)
    assert.equal(await p.locator('.sel .ln').first().textContent(),lo)
    await p.locator('#close').evaluate(e=>e.click())
  }
 }
 if(i===29){
  assert.match(await p.locator('.lab').first().innerText(),/Quadratic valuation 3/)
  assert.match(await p.locator('.lab').last().innerText(),/Eligible degrees 1, 7, 13, 19/)
  await p.locator('#sl42-1').press('End')
  assert.match(await p.locator('.lab').last().innerText(),/Eligible degrees 2, 8, 14, 20/)
 }
 if(i===30){
  assert.match(await p.locator('.lab').innerText(),/Remainder starts at 59049/)
  assert.match(await p.locator('.lab').innerText(),/Coefficient at 81 is 1/)
  await fits()
 }
 if(i===31)assert.match(await p.locator('.lab').innerText(),/First change at degree 12/)
 if(i===32){
  assert.match(await p.locator('.lab').innerText(),/Both multipliers reduce to 1/)
  await p.locator('#sl45-0').press('Home')
  assert.match(await p.locator('.lab').innerText(),/Ξ₂ ≡ λ\/2/)
 }
 if(i===33){
  const pair=p.locator('.lab')
  assert.match(await pair.innerText(),/Degree 90/)
  assert.match(await pair.innerText(),/Excluded/)
  await p.locator('#sl46-2').press('End')
  await p.locator('#sl46-0').press('Home')
  await p.locator('#sl46-1').press('Home')
  assert.match(await pair.innerText(),/Combined weight λ\/2/)
 }
 if(i===34){
  assert.match(await p.locator('.lab').first().innerText(),/Mixed coefficient 5/)
  assert.match(await p.locator('.lab').last().innerText(),/v₃\(27!\) = 13/)
  for(const [ix,lo,hi] of [[0,443,473],[1,152,164],[2,180,193]]){
   await p.locator('.series-links button').nth(ix).click()
   await p.waitForSelector('#code .sel',{state:'attached'})
   assert.equal(await p.locator('#code .sel').count(),hi-lo+1)
   assert.equal(await p.locator('.sel .ln').first().textContent(),lo)
   await p.locator('#close').evaluate(e=>e.click())
  }
 }
 if(i===35){
  assert.match(await p.locator('.lab').innerText(),/13 terms/)
  await p.locator('#sl49-1').press('End')
  assert.match(await p.locator('.lab').innerText(),/7 terms/)
 }
 if(i===36)assert.match(await p.locator('.lab').innerText(),/0.125 = 8/)
 if(i===37){
  assert.match(await p.locator('.lab').first().innerText(),/6 nonzero inputs lost/)
  await p.locator('#sl51-0').press('Home')
  assert.match(await p.locator('.lab').first().innerText(),/0 nonzero inputs lost/)
  assert.match(await p.locator('.lab').last().innerText(),/Repeat at steps 0 and 4/)
 }
 if(i===38){
  assert.match(await p.locator('.lab').first().innerText(),/valuation -2/)
  assert.match(await p.locator('.lab').last().innerText(),/Different axes/)
  await p.locator('#sl54-0').press('Home')
  assert.match(await p.locator('.lab').last().innerText(),/determinant zero/)
 }
 if(i===39)assert.match(await p.locator('.lab').innerText(),/Squared magnitude 64/)
 if(i===40)assert.match(await p.locator('.lab').innerText(),/Sum 18/)
 if(i>=41){
  const expected=[
   [/Both tests pass at 5 modulo 12/],
   [/16 × 1 = 16/,/Sum of differences -4/],
   [/pair has order six/],
   [/Both inputs divide by 10/],
   [/outside the new interval/,/All four powers survive/],
   [/215 \+ log 13 = 217\.565/],
   [/maximum ratio 0\.0625/],
   [/Sum ≡ 4 modulo 7/],
   [/Only the chosen term/],
   [/Removed 8/,/14 of 26/],
   [/At p = 3 choose 2/],
   [/3-adic size 1\/3/],
   [/Squared length 64\/16/,/Integrated factor 12² = 144/],
   [/Neither membership test passes/],
   [/local 5\s+=\s+-1 units/],
   [/156 hyperplanes/],
   [/Both coefficients are integers/,/By factors\s+-2 × -8 = 16/],
   [/recovers the original sum/],
   [/Both means survive/],
   [/allowed size of G ≤ 16/,/4\/36 = 1\/5/],
   [/6B − D = 30/],
   [/Direct volume ratio 3\/32 = 0.09375/],
   [/9\.000/,/21 pairs\s+·\s+6 with gap 1/],
   [/inverse gives 52/],
   [/Before 10\s+·\s+after 4/,/Total 11 of 8/],
   [/12000 contributing matrices/],
   [/Pair \(2, 7\)/],
   [/divisor gives 192/,/Mean = 0/],
   [/shorter chain 18\/15/],
   [/18\/24\s+×\s+index 24\/18 = 1/],
   [/Using m² instead gives 768/],
   [/UUUULLLL\s+·\s+meeting \(4, 4\)/],
   [/Left inverse = 3/],
   [/Error factor 10\/d = 0\.100/],
   [/Both regions ≤ 1\s/,/Pairing = 2 − 5 = -3/],
   [/Vertical test gives 8 before and 0 after/],
   [/Chains 72 ÷ translated sum 36 = 2/],
   [/5 columns of height one/],
   [/11 class variables\s+·\s+6144 terms/,/2-adic size 0\.0625 ≤ 1/],
   [/XY = 10 ≡ 0\s+·\s+Φ\(X\) = \+1/],
   [/72 × 6\/12 = 36/],
   [/requires 12\/3/,/recover U by dividing 72 by 6/],
   [/Y₂ and X₁ also split/],
   [/squared length is 45/,/uniform 2\^36 = 68719476736/],
   [/2 × 128 × 128 = 32768/],
   [/Recover 12 by multiplying/,/twice an integral value/],
   [/s = 12\/8/,/Choose 0 more/],
   [/Stack determinant 2 × 3 ≡ 1/],
   [/Unique exponent r = -3/,/Outputs 5 and 33/],
   [/Average = 8\/4/],
   [/sum ≈ 2\.236/],
   [/18 · ℓ = 9/],
   [/Degree 7 · mean 0/],
   [/90° · squared length 2\.25/],
   [/Ordinary cone at 5/],
   [/B = 8\.5 · BI = 34/,/j = 4 · direct product/,/Ranks 4 and 0 · e = -2/],
   [/Dual spacing 1\/8/],
   [/8 of 25 points/],
   [/sums 12 and 6/,/3 × 2\^\(-4\) = 0\.1875/],
   [/Tested valuations 2 and 0/,/9\^4 ÷ 3 = 2187/],
   [/-5 < 4 < 6/],
   [/ordinary at x = 5/],
   [/360° \+ \(-360°\)/,/m\+x = 2/],
   [/direct at 4/,/f\(1\.2\) = f\(-0\.2\) = 0\.48/],
   [/s−1 = 0\.00000001/],
   [/Squared phase angle 360°/],
   [/625\/626/],
   [/25 ideals/],
   [/Grid shift 5\/10/],
   [/= 2\.000/,/0\.975 < 1 < 1\.025/],
   [/divide by P → 4\.000/],
   [/B = 8πi/,/Weighted slope -0\.986/],
   [/Linked 8\.00 · unrelated 6\.00/,/4 × 3 \+ 0 = 12/],
   [/3 × 10 = 30/],
   [/active at 1 and 3/,/Mismatch of 3/],
   [/− 3 = 5/],
   [/right 22/,/I = 4 × 6/],
   [/4 · 3 · 2 · 1/],
   [/Mean 25/],
   [/z\* = 535/,/36 \/ 36 = 1/],
   [/Λ = 2w/],
   [/a = 7 · modulus 9 · hits 1/],
   [/det = 2 × 5 − 3 = 7/,/Degree in z = 5/],
   [/NQ = 15 · p = 3/],
   [/A = 0 · B = -6/],
   [/Mean = 0/],
   [/Value 100/],
   [/Survivors 3/],
   [/Worst error = 2/],
   [/Distance = 2/,/It could hide this signal/],
   [/Matched 4 · all pairs 5/],
   [/Safe exponent 21/],
   [/Row sum 1 · total 7/],
   [/Pairing = -6/,/Kernel dimension = 3/],
   [/inner product with \(1,0,0\) = 3/],
   [/Character 0 · datum 0/],
   [/Both rules pass/],
   [/determinant 6/,/Sum = 4/],
   [/101 − 99/],
   [/Last root margin = 4/],
   [/no longer forces zero/],
   [/Contradiction/,/density = 3.00/],
   [/c × I = 6/],
   [/β = 2 · hits 4/,/mean square 25/],
   [/Weighted sum = 0.500/,/squared norm = 13/],
   [/Last value = 256/],
   [/Lost line through 11/],
   [/Sum = -0.1875/,/1 extension × 16/],
   [/Both pass/],
   [/Correct 270 · unshifted 60/],
   [/No information survives/,/Total = 3/],
   [/Integral = 400/],
   [/Mean = 100/],
   [/Residual power = -2/,/Best common ceiling = 4/],
   [/Source test only/,/at \(3,1\) → 8/],
   [/aligned = 12/],
   [/Output \(11, -2\)/],
   [/Old rule reads 1 · adjusted rule reads 2/],
   [/Mean = 0/,/kernel factor -7/],
   [/New label = 8/],
   [/Determinant = -8/],
   [/Squared scale = 1\/32/],
   [/Both orders give 6/],
   [/Shift residue = 2/],
   [/Counts 3, 1, 1, 1, 0/,/No witness/],
   [/Product = -15 \+ 8i/],
   [/Returned \(5, 0\)/],
   [/Distance = 8/,/distance = 5/],
   [/Use weight 0.5/],
   [/Pairing = 0/],
   [/Degree 8/],
   [/Pair accepted/,/Block size = 6/],
   [/Full minors = 4/],
   [/Laplacian = -4/,/Use c = 1/],
   [/overlap = 8/],
   [/Column minus row = 10.5/],
   [/Multiplier on z = -1/],
   [/squared length = 18/],
   [/raw error = 6/],
   [/Product = -8 \+ 6i/,/Products first = 31/],
   [/Output \(2, -3\)/],
   [/Lowest weight \(2, -1\)/,/Product = 108/],
   [/Second test = 6/],
   [/Target = 24/],
   [/Dot product = 3/,/Mean = 0/],
   [/Readings -4 and 8/],
   [/Multiplier r = 5/],
   [/Remaining = 38/],
   [/two passes = 16/],
   [/gives \(5, 0\)/],
   [/Overlap = -3/],
   [/Required excess = 12/,/Minimum magnitude = 216000/],
   [/Value = 0.3679/,/Upper bound = 0.000045/],
   [/Squared length = 16/,/Inverted weight \(1, -4\)/],
   [/Arc 4\.98/],
   [/Sum of squares 25/,/det D = -3/],
   [/All four covered/],
   [/Orientation 180/],
   [/Radius factor 64/],
   [/Pairing -1/],
   [/16641 centres/,/Ratio 0\.015625/],
   [/Product 32\/5/],
   [/Both signs enter/],
   [/entry 3\.762/],
   [/First entry 17/],
   [/multiplier 1\.000/],
   [/Mean 0/,/Average 3/],
   [/Degree 2\.00/],
   [/Unequal shares 1\.0 and 0\.0/],
   [/Partition \(0, 0\)/],
   [/Trace magnitude 0\.000/],
   [/Scaled count 6/],
   [/Exponent 40/],
   [/Negative character \(3, 2\)/,/Integer cost 10 of 4/],
   [/Inside the region/],
   [/Terms separated/],
   [/Separated by 4/],
   [/Original level 9/],
   [/Discrepancy -1/,/Smallest opposite gap 15934/],
   [/Copies 24/,/Combined sign 1/],
   [/Irreducible · all on the circle/],
   [/Diagonal sum 12/],
   [/Radius 0\.0625/],
   [/Old base 1024/,/After 1 · before 19/],
   [/Multiplicity 2/],
   [/det U = 0\.000/],
   [/Shear t = 1\.5/],
   [/Three-cycle · class size 2/],
   [/Log shift 0\.693/,/Total 9/],
   [/Negative first entry/],
   [/Product -1/],
   [/Copies 64/,/Global sign -1/],
   [/Trace of the second square 40/],
   [/Product trace -2/],
   [/Mean \(7, 7\)/],
   [/Zero multiplicity 1/],
   [/Solutions 0/,/Actual 3 · predicted 6/],
   [/Squared determinant 4096/],
   [/Difference 18/,/Dimension 8/],
   [/Total rank 12/],
   [/Shear parameter 2/],
   [/Coefficients 0\.00, 1\.00/],
   [/Trace of square 32/,/Restricted trace 11/],
   [/Allowed dimension 0/],
   [/Both factors · survivors 1/,/One-sided test on V′ gives 6/],
   [/Pair \(0\.996, 1\.992\)/],
   [/Gram determinant 768/],
   [/Surviving components 2/],
   [/X² − 9X/],
   [/Trace 12/],
   [/Distinct values 1/,/Collision above/],
   [/Negative jumps 1/],
   [/Negative coefficient 69/,/Outputs 8 and 20/],
   [/Cube entry 15/],
   [/One choice works throughout/],
   [/Common choices = 2/],
   [/Once gives \(5, 0\)/],
   [/Shifts = 3/],
   [/Ceiling = 66/],
   [/Subtract 6 generator/],
   [/Squared case costs 12/],
   [/Either product = 0.000/],
   [/True sum = 2/],
   [/Nontrivial powers = 7/],
   [/8 × 9 × 5 × 1 = 360/],
   [/Inertia = 2/],
   [/From 4 to 1/],
   [/Weighted sum = 4/],
   [/Total lifts = 8/],
   [/Equations = 1/],
   [/Difference = 2/],
   [/Doubled = 6/],
   [/Before cancellation = 24/],
   [/Image size = 1/],
   [/Assigned value = 4/],
   [/Fourth power = 256/],
   [/Length = 4/],
   [/Visible = 2 of 6/],
   [/Total length removed = 2/],
   [/True exponent = 1/],
   [/Guaranteed choices = 0/],
   [/Failure = 0/],
   [/Minimum = 3/],
   [/Result = 72/],
   [/2 − 0 = 2/],
   [/After power 9 · infinite/],
   [/Total allowance used = 48/],
   [/First coordinate = −1\/6/],
   [/Final root = 81/],
   [/All equal 7 modulo 8/],
   [/Readings = 10 and 25/],
   [/Value at 3 = 3/],
   [/Exponent = 3/],
   [/Product = 4/],
   [/Guaranteed new directions = 4/],
   [/Modulus = 64/],
   [/Solutions = none/],
   [/First coordinate = −12/],
   [/before restriction = 5/],
   [/Direct reading = 4/],
   [/Quotient length = 4/],
   [/Dual jump = -4/],
   [/Combined cost = 30/],
   [/Possible vectors = 729/],
   [/Maximum total length = 20/],
   [/4z = 4/],
   [/Determinant = 729/],
   [/after Y gives \(0, 15\)/],
   [/Product = XY \+ 6/],
   [/Remaining for d = 0/],
   [/Surviving systems = 1/],
   [/1 = 22/],
   [/weak directions = \(2, 5\)/],
   [/Diagonal = \(-5, 7\)/],
   [/531441/],
   [/Difference = -20/],
   [/Relative shift = 3/],
   [/Depth 5 fails/],
   [/Sum = \(2, 4\)/],
   [/Cost = 5/],
   [/Liftable = 6 of 6/],
   [/Pairing = 16/],
   [/Extra term = 5/],
   [/Required = -1/],
   [/Inclusive distance = 3/],
   [/Coefficient at 3 = 2/],
   [/Root visits = 4/],
   [/Position 7 breaks/],
   [/Shift = 18/],
   [/Nonzero multiples = 2/],
   [/Factorial valuation = 8/],
   [/Bound = 704/],
   [/Branch = any pattern/],
   [/Order = 6/],
   [/Set size ≤ 512/],
   [/First test j = 3/],
   [/Gain in exponent = 6/],
   [/Coefficient exponent = -4/],
   [/Subtract 7/],
   [/Weight 3 · count 1/],
   [/Column multiplier = 3/],
   [/Degree 19 leaves 1/],
   [/Linear difference = 3/],
   [/Rotation 5/],
   [/Difference = 9/],
   [/Difference = 6i/],
   [/Required coefficient = 4\.5/],
   [/Height = 8/],
   [/Input x = 10/],
   [/Solution x₁ = 3\.5/],
   [/Affected level = 4/],
   [/Exponent = 24/],
   [/Start 14 · length 4/],
   [/Leading difference = -3/],
   [/Frame exponent = 3/],
   [/Index = 2/],
   [/New record = 3/],
   [/Local degree = 2/],
   [/Exponent = 2/],
   [/Layers = 6/],
   [/Modulus = 728/],
   [/Kernel size = 8/],
   [/Total carry = 2/],
   [/Norm = 37/],
   [/Ratio = 8/],
   [/Records = 2187/],
   [/Degree 12 gives 0\/6/],
   [/Fixed = 5/],
   [/Survivors = 1/],
   [/Origin = -3\.5/],
   [/Chosen list = -4, -2, -1/],
   [/at m = 6/],
   [/Current j = 3/],
   [/Ranks 12 \+ 4 = 16/],
   [/Direct value = 2\/4/],
   [/Product = 64/],
   [/D divides 8 which divides 32/],
   [/Sum at w = 4\/5/],
   [/Order at 2 = -5/],
   [/Index = 27/],
   [/Classes = 64/],
   [/Artin numerator = 1/],
   [/Check places 1, 2, 8/],
   [/Upper bound = -2/],
   [/Image size = 12/],
   [/Killed = 2/],
   [/Residue 11 fails/],
   [/Requested 6/],
   [/Distinct readings = 1/],
   [/Difference numerator = 4/],
   [/Representative = 3/],
   [/Combined numerator = 4/],
   [/At q = 7 allowed = 3/],
   [/Places over w = 1/],
   [/Product = −i/],
   [/Total correction = -5/],
   [/Index = 1/],
   [/Trace weight = 5/],
   [/Local character via norm/],
   [/Shared scale = 6/],
   [/Each column sums to 0/],
   [/Difference = 464/],
   [/Z scaled by 4/],
   [/Gram entry = 36/],
   [/Twisted trace = 17/],
   [/Both totals = 24/],
   [/Trace = 12/],
   [/Upper entry of γ = 15i/],
   [/Degree = 6561/],
   [/Order = 8/],
   [/Later magnitude = 7/],
   [/Coefficient = 26/],
   [/Selected class = 5/],
   [/Image size = 6/],
   [/Constraint · 6u₀ = 0/],
   [/Power 7 · target −1/],
   [/Weight = -10/],
   [/Power b = 7/],
   [/At 2 · 256/],
   [/Root = 4/],
   [/All matrices = 4096/],
   [/Size = 8/],
   [/Difference = 6/],
   [/Swapped value = -20/],
   [/Power m = 6/],
   [/Denominator = 64/],
   [/Correction = 3/],
   [/Remaining inversions = 0/],
   [/Order = 4A 3B 2B 1A/],
   [/Twisted sum = \(8, 8\)/],
   [/Group size = 42/],
   [/Pairing = 7/],
   [/Total rank = 9/],
   [/\(X\+1\)²/],
   [/\(0, 10\)/],
   [/12 lines/],
   [/removed = 6/],
   [/Total = 3/],
   [/Successful shears = 1/],
   [/Residue of j = 3/],
   [/Image size = 7/],
   [/multiplies by 1/],
   [/Restore by 1\/5/],
   [/Final degree = 7/],
   [/64\^1 − 1 = 63/],
   [/Both checks supplied/],
   [/Conditional false/],
   [/Both promises apply/],
   [/Difference 729/],
   [/Difference = 90/],
   [/Shifted 12/],
   [/Original rank = 13/],
   [/Mixed sum = 20/],
   [/Determinant = 30/],
   [/Exponent gap = 5/],
   [/Minor of I and M = 4/],
   [/Uncovered gap = 4/],
   [/Trace of square = 26/],
   [/Flips 2/],
   [/Readings = 2 and 2/],
   [/Lifted rank = 15/],
   [/Shared roots = 0/],
   [/second lift = -3/],
   [/Difference = 4/],
   [/operator = 8/],
   [/T\(s\) = 1/],
   [/First 57/],
   [/Difference = 4/],
   [/Modulus = 2187/],
   [/First test 7/],
   [/Product = 24/],
   [/large blocks = 6/],
   [/after E₂₁ = 8/],
   [/Covered = 12/],
   [/factors = 18/],
   [/Product trace = 5/],
   [/Modulus 729/],
   [/Root \(1,1\)/],
   [/Modulus = 729/],
   [/Reduced back = 364/],
   [/Projector trace = 0/],
   [/value = 5/],
   [/root is 18/],
   [/\(0, 6\)/],
   [/Preserves every allowed pair/],
   [/reduction = 38/],
   [/Shift 5/],
   [/\(6, 14\)/],
   [/dimension = 0/],
   [/5 now divides/],
   [/candidates = 0/],
   [/scale 7/],
   [/dimension = 1/],
   [/All three available/],
   [/value = 10/],
   [/labels = 27/],
   [/allows ε/],
   [/27 × 1 = 27/],
   [/Lines in all = 8/],
   [/Residual = 15/],
   [/dimension = 1/],
   [/Divide by 12/],
   [/p3 → b3/],
   [/root = 5/],
   [/44 \/ 11 = 4/],
   [/6 of D gives zero/],
   [/Sum = 0/],
   [/Minus signs = 7/],
   [/Degree 5 · coefficient 5/],
   [/Trace = 2/],
   [/Degree = 34/],
   [/labels = 2/],
   [/\(3, 2\)/],
   [/Coordinates 12\/4/],
   [/Classes = 25/],
   [/First only \[12/],
   [/Divisor = 60/],
   [/Last shift = −12/],
   [/Operators = 25/],
   [/Zero tests = 1/],
   [/Line number 2/],
   [/1296 ≤ 162/],
   [/Fourth power = −1/],
   [/Surviving monomials = 1/],
   [/Remaining = 5/],
   [/Determinant mod 5 = 0/],
   [/10ε = 0ε/],
   [/35 − 14 − 19 \+ 10 = 12/],
   [/Output \(15, 5\)/],
   [/Sum modulo 7 = 0/],
   [/0, 0, 0, 0/],
   [/Survivors = 2/],
   [/Reached 9 of 9/],
   [/The two objects agree\./],
   [/Ring value 5ε/],
   [/B = 7/],
   [/Inverse = 5/],
   [/Residual polynomial = 4t/],
   [/Distinct values = 1/],
   [/P\(7\) = 720/],
   [/Reached 17 of 17/],
   [/Summands = 100/],
   [/Invisible vectors = 5/],
   [/Derivative determinant = 4/],
   [/E = 0/],
   [/Shift \(1, 1\)/],
   [/New multiplier = 162/],
   [/Maximum product = 0/],
   [/Allowed despite the gap/],
   [/1\/64/],
   [/Step four = 64/],
   [/Target label = 6/],
   [/Size = 1\/9/],
   [/Coefficient of zw = -6/],
   [/Patch = 6, 0/],
   [/H\(u,u\) = -1\.25/],
   [/Double = 13/],
   [/Characteristic = 11/],
   [/Lift = 32/],
   [/Possible factors = 3/],
   [/Distinct roots = 36/],
   [/Labels over zero = 2/],
   [/Power = 5/],
   [/Solutions = 0/],
   [/y = 3/],
   [/Slope multiplier = 1/],
   [/Ratio = 5/],
   [/Coefficient of \[w\] = 7/],
   [/Degree patterns = 7/],
   [/No term at this weight\./],
   [/Weighted total = -1/],
   [/Count = 8/],
   [/Left = 1/],
   [/Rescaled XZ = 100/],
   [/Z = 25/],
   [/First-order change at \+s = 10/],
   [/Integer image = 20/],
   [/e\(1−e\) = 4/],
   [/Known bits = 7/],
   [/B at position 3/],
   [/Coefficient of ε = 36/],
   [/rx = 4/],
   [/Total degree = 7/],
   [/Determinant = 5/],
   [/Integer output = 6/],
   [/Squared exponent modulo 3 = 2/],
   [/g\(T\) = 3 − 2T/],
   [/Original = \(0, 5\)/],
   [/Remainder = 6η/],
   [/Coefficient of μ = -8/],
   [/Coefficient of μ = -3/],
   [/Difference = 56/],
   [/Slope = 5/],
   [/Absolute multiplier = 49/],
   [/6 terms give zero/],
   [/Coefficient of A = -3/],
   [/By class = 2 \+ 6 = 8/],
   [/m = 5/],
   [/ℓ = 11/],
   [/Integral pair = \[27 : 1\]/],
   [/First chart only/],
   [/Requested difference = \(1, 4\)/],
   [/Stage = 8/],
   [/Independent differences left = 4/],
   [/Subset = both/],
   [/Input = 1 \+ 2ε/],
   [/Value of f = 6/],
   [/Input = 10/],
   [/Element = 18/],
   [/Class = 7 \+ 4η/],
   [/Terms = 16/],
   [/Lift = 20/],
   [/Product = 12/],
   [/Missed = 15/],
   [/Special label = 2/],
   [/Entries used = 3/],
   [/Elements of M ⊗ H = 729/],
   [/Partial sum = 364/],
   [/Guaranteed digits = 5/],
   [/Residue prime = 11/],
   [/On separate inputs = -3/],
   [/Complete degrees = 3/],
   [/Distinct outputs = 8/],
   [/Pull back then compare = 4/],
   [/First order coefficient = 30/],
   [/Upper right entry = 23/],
   [/Middle coefficient = 2/],
   [/Possible assignments = 6561/],
   [/Inverse power = 5/],
   [/Second coordinates = 3 and 2/],
   [/Selected root = −i/],
   [/One lap adds 0/],
   [/Error from 1 = 7776/],
   [/Third vector = \(1, 5\)/],
   [/Source divisor = 81/],
   [/Integer part = 3/],
   [/Target = 1\/6/],
   [/Cells covered = 2/],
   [/Chosen exponent = 7/],
   [/Coefficient at A = 2/],
   [/Lower bound = 255/],
   [/Corrected value = -2/],
   [/Exponent modulo 8 = 4/],
   [/Possible sums = 1/],
   [/Integral inverse = no/],
   [/Corrected value = 36/],
   [/Product = 1/],
   [/Product × 25/],
   [/Modulo 3 gives 2/],
   [/Excess = 3/],
   [/Coefficient of x₁ = -6/],
   [/Output minor = 10/],
   [/under doubling = 3\.5/],
   [/Tensor square norm = 55/],
   [/Hook = 120/],
   [/From squares = 28/],
   [/Boxes left = 0/],
   [/Twist increment = 1/],
   [/New top = 24/],
   [/Ceiling = 180/],
   [/Second test = 5/],
   [/Other side = 2\/128/],
   [/Sum of squares = 481/],
   [/After D = 18/],
   [/Unequal values give 8/],
   [/Either edge = 10/],
   [/Function gives 16/],
   [/Copies per target = 120/],
   [/Weighted sum = 17/],
   [/Second coefficient = 3/],
   [/Places kept = 4/],
   [/Squared modulus = 1369\/1369/],
   [/Invertible = 20160/],
   [/Length ratio = 64/],
   [/Height = 1\.00/],
   [/Partial sum = 2\.984375/],
   [/Still available = 1\/256/],
   [/Integral = 7/],
   [/Finer sum = 96/],
   [/Swap gives \(6, 2\)/],
   [/Integrable = true/],
   [/Second pass = \(5, 5\)/],
   [/Reproduction requires \(6, 6\)/],
   [/QX\*Jv = \(5, 0\)/],
   [/Guaranteed bound = 3/],
   [/Remaining bound = 0\.25/],
   [/After multiplying by 6 = 12/],
   [/Trivial average = \(3, 6\)/],
   [/Constant part 5/],
   [/Scalar = -1/],
   [/Largest change = 9\/10/],
   [/Difference = 80\/100/],
   [/Step = 22\.5°/],
   [/Error ceiling = 4\/8/],
   [/Gap = 5/],
   [/Zero floor = 0\.125/],
   [/5² − 5²/],
   [/Denominator = -3\.0/],
   [/30 ≤ 24/],
   [/1 \+ 10i/],
   [/11 pairings/],
   [/3 − 6i/],
   [/Pivot 6/],
   [/Required = 12/],
   [/Requested = 10/],
   [/Target phase = 7\/8/],
   [/4 quarter turns/],
   [/4 ≤ 15/],
   [/Final = 1\/128/],
   [/Image = \(0,−1\)/],
   [/Upper bound = 4096/],
   [/Squared overlap = 0\.000/],
   [/Raw cost = 9/],
   [/Remaining frequency = 2/],
   [/Energy ≥ 0\.500/],
   [/Energy fraction = 0\.00/],
   [/Surplus = 40/],
   [/Trace = 4/],
   [/Length = 9/],
   [/Difference = 3\.00/],
   [/No division\./],
   [/Both halves match\./],
   [/Comparison = 3\/64/],
   [/Required order = 50/],
   [/Scale multiplier = 256/],
   [/Select B/],
   [/Dimension factor = 12/],
   [/Shared = 13/],
   [/Chosen length = 8\.54/],
   [/Residual after subtraction = -6/],
   [/Required scale = 10/],
   [/Scale then shear = 7/],
   [/Average magnitude = 6/],
   [/Separate norms = 36/],
   [/One fewer = 6\.931/],
   [/Test value = 9\/4/],
   [/Second point = \(6, 5\)/],
   [/Geometric cost = 1\.9980/],
   [/Factor = 0\.000015/],
   [/Weighted sum = −2 \+ 2i/],
   [/Allowed = 25/],
   [/Original cap = 2\.00/],
   [/Early = 13/],
   [/Free slots = 0/],
   [/Norm factor = 1\/32/],
   [/Mean reciprocal = 5\.26/],
   [/Remaining = 0/],
   [/Tail = 0/],
   [/Kept square = 9/],
   [/Both = 8\.00/],
   [/Points covered = 0\/2/],
   [/Disagree at 7/],
   [/Product for modulus = -0\.333/],
   [/Independent = 25/],
   [/Finite majorant → exact descent/],
   [/Remainder = 0/],
   [/Passing entries = 2/],
   [/Restricted mass = 1\/729/],
   [/Inner product = 1/],
   [/Depth = 27/],
   [/Least common multiple = 12/],
   [/Height = 64/],
   [/Different at 11/],
   [/Extra allowance = 1\/256/],
   [/Line orbit = 12/],
   [/Inverse motion = -6/],
   [/First reading = 1/],
   [/Second choice = 4/],
   [/Required x² = 16/],
   [/Mixed rows = -4/],
   [/Upper sum = 2\.00/],
   [/Outside primes to exclude = 2, 3, 7/],
   [/Ratio B = 6\/36/],
   [/Second entry = 9\/6/],
   [/Conjugated product = −1/],
   [/Both sides = 24/],
   [/Sum of squares = 45/],
   [/Distinct pairs = 4/],
   [/All classes = 10/],
   [/Left = 45/],
   [/After a shared symbol = 512/],
   [/Total = 1\/64/],
   [/Sign coefficient = -3/],
   [/Need a separate bound = 20/],
   [/Prefix products = 12, 12/],
   [/After removing scale = 2\.5/],
   [/Infinite factor = 576/],
   [/All entries add to 36/],
   [/Sum of squares = 24/],
   [/Square after adding = 2/],
   [/In the shifted coset/],
   [/Larger scale = 8/],
   [/Keep this square/],
   [/Aligned square = 100/],
   [/Both labels = 6561/],
   [/Total = 30/],
   [/Best score = 180/],
   [/Witness count = 2/],
   [/After division = 1\.5556/],
   [/Energy 45 → 40\.5/],
   [/Weighted sum = -3/],
   [/Lost = 4 of 10/],
   [/Retained = 9 of 10/],
   [/New z = 13 − 8 = 5/],
   [/Corner = 1 \+ 3 × 5 = 16/],
   [/Labels = 8/],
   [/Area of one cell = 6/],
   [/Tail factor = 1.50/],
   [/Weighted answer = 6.0/],
   [/Unique right move = 1/],
   [/Any value passes/],
   [/Moves = 1 and 5/],
   [/Shift = \(1, 1\)/],
   [/Vertical test = 2/],
   [/Ratio has norm one/],
   [/Determinant = 6/],
   [/First singular size = 5/],
   [/Linked dimension = 5/],
   [/Empty in this block/],
   [/Relative allowance = 1\/36/],
   [/New determinant = -10/],
   [/Before = 5 · after = 2.5/],
   [/Upper bound = 17.50/],
   [/Determinant = 4.00/],
   [/Denominator = 17⁸/],
   [/Possible lists = 25/],
   [/Labels at zero = 2/],
   [/Remainder = 2/],
   [/Sample sum = 10/],
   [/Combined denominator = 72/],
   [/Product = 12\/36/],
   [/Open cell/],
   [/Squared length ≤ 0.50/],
   [/Tests passed = 2/],
   [/Cross terms = 30/],
   [/Total = 1\/8/],
   [/Integral quotient = 2/],
   [/Passing tests = 1/],
   [/Grid points = 81/],
   [/Difference = 45/],
   [/Crossed difference = 27/],
   [/Positive loss ℓ = 1/],
   [/Representative = \(6, 4\)/],
   [/Common multiple = 24/],
   [/Gram entries = 4, 10, 34/],
   [/First vector = \(-5, 1, 0\)/],
   [/Lift residue = 0/],
   [/Allowed rows = 1/],
   [/Left = 72/],
   [/Position = 8/],
   [/Residue lists = 1/],
   [/Extra pairs = 40/],
   [/Dual coordinate = 5/],
   [/Determinant = -4/],
   [/Restriction index = 1/],
   [/Independent tests = 2/],
   [/Positive inputs = 0/],
   [/Minimum size = 1296/],
   [/First index divides 12/],
   [/Product = 288/],
   [/Room for log d = -26/],
   [/Shared label = 45/],
   [/Fixed exponent = 11/],
   [/After summing = -9/],
   [/Threshold ratio = 4/],
   [/Squared overlap = 49/],
   [/Last entry = 24/],
   [/Free entries = 11/],
   [/Pairs = 225/],
   [/Power = 16/],
   [/Upper endpoint = 16/],
   [/Dimension = 15/],
   [/Orbit sum per entry = 2/],
   [/Squared bound = 4096/],
   [/Second copy = 0/],
   [/Witness = 11/],
   [/Imaginary part = -7/],
   [/Degree two = 8/],
   [/Product of sums = 27/],
   [/Raw total = 42/],
   [/Column sum = 6/],
   [/Squared gap = 16/],
   [/Squared size = 576/],
   [/Groups with witnesses = 2/],
   [/Places = 500/],
   [/Product = 0/],
   [/Signed difference = -1/],
   [/Flips = 6/],
   [/Difference = -1/],
   [/Row weight = 1/],
   [/Boxes lost = 0/],
   [/Action factor = 16/],
   [/Analytic value = 16/],
   [/First term changes by -8/],
   [/Tuples = 30/],
   [/Denominator = 18/],
   [/Corner residue = 4/],
   [/Places passing = 2/],
   [/Determinant modulo 5 = 4/],
   [/Total factors = 20/],
   [/Scaled columns = 3/],
   [/Coefficient = 10\/5/],
   [/Ratio = 7/],
   [/corner quotient is 3/],
   [/New column total = 15/],
   [/First length = 1/],
   [/Intersection step = 12/],
   [/Lost coordinate = 5/],
   [/Correct imaginary part = -6/],
   [/Trace pairing = 24/],
   [/Weighted total = -3/],
   [/Allowed rows = 1/],
   [/Last power vanishes/],
   [/One rational class/],
   [/Failed twists = 0/],
   [/Prefix sum = 0/],
   [/Column rank = 1/],
   [/Shared entries = 5/],
   [/Terms left = 1/],
   [/Unrolled sum = 85/],
   [/Outside minus/],
   [/First coordinate to cancel = 5/],
   [/Odd remainder = 1/],
   [/Generator = 90/],
   [/Different positions = 1/],
   [/Target multiple = 128/],
   [/Classes reached = 5/],
   [/Intermediate subgroups = 6/],
   [/Multiplicity = 1/],
   [/Uncorrected = 96/],
   [/Restricted total = 15/],
   [/Middle mean = 5/],
   [/Coefficient = 13/],
   [/Complete pairs = 3/],
   [/Nonzero terms = 3/],
   [/Weighted sum = 14/],
   [/Pair after moving = 44/],
   [/Gap = 12/],
   [/Partner = 3/],
   [/Representative = 14/],
   [/Output coordinate = 2/],
   [/Combined exponent = 36/],
   [/Moving only values = 16/],
   [/Rescaling unit u = 2/],
   [/Ratio = −1/],
   [/Recovered value = 2/],
   [/Discrepancy = 3/],
   [/Cocycle value = 1/],
   [/Mean = 1/],
   [/Squared multiplier = 8/],
   [/Class retained = 4/],
   [/Sum = 702/],
   [/First value = −i/],
   [/Theta reading = 5/],
   [/Residues = 2, 2/],
   [/List = \(-1, 1, 4\)/],
   [/Surviving label = 5/],
   [/Self-pairing = 30/],
   [/Average = 6/],
   [/Phase index = 2/],
   [/Partial sum = 4/],
   [/Slice profile = 0.00012/],
   [/Slice here = 0.000/],
   [/Output = 0.7358/],
   [/Product valuation = 4/],
   [/Mixed product = −2/],
   [/Phase exponent = 2/],
   [/Order = 132/],
   [/Detected gap = 10/],
   [/Candidate = 6/],
   [/Derivative = 64/],
   [/Start = 0/],
   [/Raw reading = -4/],
   [/Remainder = 0/],
   [/Combined = 6561/],
   [/Phase sum = 4/],
   [/5-adic size = 625/],
   [/Two solutions = 4 and 19/],
   [/Infinite cell = 8/],
   [/Cell size = 6/],
   [/Squared length = 49/],
   [/Slack = 36/],
   [/Second column = \(5, 1\)/],
   [/at t = 5/],
   [/Last diagonal = 4/],
   [/Correction = -90/],
   [/Dependent = 9/],
   [/Net power of 2 = -12/],
   [/Smaller dimension = 12/],
   [/Value = 1 \/ 13/],
   [/Projection factor = 5/],
   [/Total = 153/],
   [/Weighted count = 12 \/ 6/],
   [/Restored factor = 256/],
   [/Required eighths = 16/],
   [/Uncancelled minimum = 9/],
   [/Retained fraction ≥ 1 \/ 64/],
   [/A Xt mod 5 = 4/],
   [/Self-pairing = 40/],
   [/Output pairing = 15 \/ 6/],
   [/Numerator = 80/],
   [/Measured average = 75/],
   [/Translated reading = 6/],
   [/Recovered u = 8/],
   [/Selected points = 4/],
   [/Average = 1/],
   [/Phase sum = 5/],
   [/Net denominator = 512/],
   [/Surface denominator = 256/],
   [/Minimum j = 52/],
   [/Modes reached = 7/],
   [/Initial value = 8/],
   [/Pairing = 6/],
   [/over nine = 12/],
   [/Powers = 64/],
   [/Squared norm = 20/],
   [/Last partner of 0 = 9/],
   [/Total exponent = 8/],
   [/Sum length = 0.000/],
   [/Exponential = 1.50/],
   [/Quadratic = -0.020000/],
   [/Quarter contribution × 10⁶ = 50/],
   [/Gaussian = 0.0183/],
   [/Log reading = 8i/],
   [/Correction = -90/],
   [/Real part at least -2/],
   [/Ambient dimension = 17/],
   [/Weighted sum = 1/],
   [/Degree = 6/],
   [/Phase = 14i/],
   [/Dimension gap = 11/],
   [/Upper bound on mT = 6.00/],
   [/Partner = 0.01/]
  ][i-41]
  const demos=p.locator('#text .lab')
  assert.equal(await demos.count(),expected.length)
  for(const [j,re] of expected.entries())assert.match(await demos.nth(j).innerText(),re)
  const adjust=async(j,n)=>{await demos.nth(j).locator('input').first().evaluate((x,v)=>{x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))},n);return demos.nth(j).innerText()}
  if(i===793)assert.match(await adjust(0,9),/Equal labels, but neither/)
  if(i===798)assert.match(await adjust(0,0),/Witness count = 4/)
  if(i===803)assert.match(await adjust(0,1),/Retained = 0 of 1/)
  if(i===497)assert.match(await adjust(0,1),/Contradiction/)
  if(i===498)assert.match(await adjust(0,1),/1 × 27 = 27/)
  if(i===501)assert.match(await adjust(0,0),/Both basis vectors survive/)
  if(i===502)assert.match(await adjust(0,2),/Zero cannot be normalized/)
  if(i===508)assert.match(await adjust(0,3),/condition met/)
  if(i===510)assert.match(await adjust(0,1),/Trace = 0/)
  if(i===41)assert.match(await adjust(0,2),/No solution/)
  if(i===42)assert.match(await adjust(1,5),/Sum of differences 0/)
  if(i===42){
   await p.locator('#text details.verify').first().locator('summary').click()
   await p.locator('#text details.verify').first().locator('button').click()
   await p.waitForSelector('#code .sel',{state:'attached'})
   assert.equal(await p.locator('#code .sel').count(),57)
   await p.locator('#close').evaluate(e=>e.click())
  }
  if(i===43)assert.match(await adjust(0,3),/sign still asks for conjugation/)
  if(i===45){
   assert.match(await adjust(0,4),/still fits/)
   assert.match(await demos.first().innerText(),/Fails this sparsity test/)
   await demos.first().locator('input').last().evaluate(x=>{x.value='3';x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await demos.first().innerText(),/Passes this test/)
   assert.match(await demos.first().innerText(),/still fits/)
   assert.match(await adjust(1,3),/First failure at j = 3/)
  }
  if(i===48)assert.match(await adjust(0,2),/Sum ≡ 0 modulo 7/)
  if(i===49)assert.match(await adjust(0,1),/lower degree appears first/)
  if(i===50)assert.match(await adjust(1,0),/28 of 26/)
  if(i===51)assert.match(await adjust(0,2),/At p = 2 choose 3/)
  if(i===52)assert.match(await adjust(0,9),/3-adic size 1\/9/)
  if(i===53)assert.match(await adjust(1,0),/2² = 4/)
  if(i===54)assert.match(await adjust(0,7),/finite membership test passes/)
  if(i===55)assert.match(await adjust(0,1),/local 0/)
  if(i===56)assert.match(await adjust(0,3),/40 hyperplanes × 2 = 80/)
  if(i===57)assert.match(await adjust(0,1),/halves fail/)
  if(i===58)assert.match(await adjust(0,3),/loses the original 3/)
  if(i===59)assert.match(await adjust(0,-1),/signed mean survives/)
  if(i===60){
    assert.match(await adjust(0,7),/unit at 2/)
    assert.match(await adjust(1,0),/Division is unavailable/)
  }
  if(i===61)assert.match(await adjust(0,0),/6B − D = -10/)
  if(i===62){
    assert.match(await adjust(0,2),/Matches at every dimension/)
    for(const m of [1,2]){
      await demos.first().locator('input').last().evaluate((x,m)=>{x.value=m;x.dispatchEvent(new Event('input',{bubbles:true}))},m)
      assert.match(await demos.first().innerText(),/Reverses the comparison/)
    }
  }
  if(i===63){
   assert.match(await adjust(0,0),/4\.000/)
   await demos.last().locator('input').last().press('End')
   assert.match(await demos.last().innerText(),/1 with gap 6/)
   assert.equal(await demos.last().locator('.match').count(),1)
  }
  if(i===64)assert.match(await adjust(0,2),/Gram pairing = 14/)
  if(i===65){
   assert.match(await adjust(0,2),/Before 1\s+·\s+after 4/)
   assert.match(await adjust(1,5),/Both requirements fit/)
  }
  if(i===66)assert.match(await adjust(0,2),/24 contributing matrices/)
  if(i===67)assert.match(await adjust(0,1),/empty interval/)
  if(i===68){
   assert.match(await adjust(0,0),/divisor gives 6/)
   assert.match(await adjust(1,0),/Mean = 1/)
  }
  if(i===69)assert.match(await adjust(0,3),/weight is 6/)
  if(i===70)assert.match(await adjust(0,18),/accidental match/)
  if(i===71)assert.match(await adjust(0,1),/0 pairs/)
  if(i===72){
   for(let j=0;j<=16;j++){
    const label=await adjust(0,j)
    assert(label.includes(j+' crossed')&&label.includes((16-j)+' in T'))
    const word=label.match(/[LU]{8}/)[0]
    assert.equal([...word].reduce((n,v,t)=>n+(v==='L'?word.slice(0,t).split('U').length-1:0),0),j)
    assert.equal(await demos.first().locator('svg rect[fill="#b0ded0"]').count(),j)
    assert.equal(await demos.first().locator('svg rect[fill="#f5c368"]').count(),Number(j<16))
   }
  }
  if(i===73)assert.match(await adjust(0,2),/Inputs 0 and 2 collide/)
  if(i===74){
   assert.match(await adjust(0,9),/estimate is unavailable/)
   assert.match(await adjust(0,10),/10\/d = 1\.000/)
  }
  if(i===75){
   assert.match(await adjust(0,0),/Both regions ≤ 64/)
   assert.match(await adjust(1,2),/test misses y/)
  }
  if(i===76)assert.match(await adjust(0,0),/vectors coincide/)
  if(i===77)assert.match(await adjust(0,1),/sum 3 = 2/)
  if(i===78){
   assert.match(await adjust(0,3),/Wrong parity/)
   assert.match(await adjust(0,4),/0 columns/)
  }
  if(i===79){
   assert.match(await adjust(0,1),/3 class variables\s+·\s+24 terms/)
   assert.match(await adjust(1,15),/2-adic size 1 ≤ 1/)
  }
  if(i===80)assert.match(await adjust(0,2),/Φ\(X\) = −1/)
  if(i===81)assert.match(await adjust(0,1),/R = 6/)
  if(i===82){
   assert.match(await adjust(0,6),/One scalar works/)
   assert.match(await adjust(1,0),/No unique reverse step/)
  }
  if(i===83)assert.match(await adjust(0,3),/Neither Y₂ nor X₁ splits/)
  if(i===84){
   assert.match(await adjust(0,3),/Raw rows \(6, 0\)/)
   assert.match(await adjust(1,1),/uniform 2\^1 = 2/)
  }
  if(i===85)assert.match(await adjust(0,1),/2 × 2 × 2 = 8/)
  if(i===86){
   assert.match(await adjust(0,1),/Recover 6 by multiplying/)
   assert.match(await adjust(1,1),/Fails the hook/)
  }
  if(i===87){
   assert.match(await adjust(0,0),/No division by zero/)
   assert.match(await adjust(1,0),/Choose 10 more/)
  }
  if(i===88)assert.match(await adjust(0,3),/Both determinants vanish/)
  if(i===89){
   assert.match(await adjust(0,0),/Unique exponent r = 0/)
   assert.match(await adjust(1,0),/Outputs 5 and 5/)
  }
  if(i===90)assert.match(await adjust(0,0),/All four values disappeared/)
  if(i===91)assert.match(await adjust(0,0),/path closes/)
  if(i===92)assert.match(await adjust(0,0),/multiplier is zero/)
  if(i===93)assert.match(await adjust(0,0),/mean 1/)
  if(i===94)assert.match(await adjust(0,0),/0° · squared length 2/)
  if(i===95)assert.match(await adjust(0,3),/Dual cone at 1/)
  if(i===96){
   assert.match(await adjust(0,-1),/BI = 3/)
   assert.match(await adjust(1,-4),/excluded/)
   assert.match(await adjust(1,-3),/last permitted/)
   assert.match(await adjust(2,0),/Ranks 14 and 10/)
  }
  if(i===97)assert.match(await adjust(0,1),/Self-dual/)
  if(i===98)assert.match(await adjust(0,1),/9 of 25 points/)
  if(i===99){
   assert.match(await adjust(0,0),/preserves equality/)
   assert.match(await adjust(1,1),/3 × 2\^\(0\) = 3/)
  }
  if(i===100){
   assert.match(await adjust(0,0),/Accepted/)
   await demos.first().locator('input').last().evaluate(x=>{x.value='0';x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await demos.first().innerText(),/Rejected/)
   assert.match(await adjust(1,1),/9\^1 ÷ 3 = 3/)
  }
  if(i===101)assert.match(await adjust(0,.5),/-1\.5 < 0\.5 < 2\.5/)
  if(i===102){
   assert.match(await adjust(0,-1),/dual at x = 1/)
   assert.match(await adjust(0,-3),/1\/36\) ÷ \(1\/576\) = 16/)
  }
  if(i===103){
   assert.match(await adjust(0,45),/90° \+ \(-90°\)/)
   assert.match(await adjust(1,-2),/infinite interval diverges/)
  }
  if(i===104){
   assert.match(await adjust(0,-3),/outside the guarantee/)
   assert.match(await adjust(0,-2),/reflect to 3/)
   assert.match(await adjust(1,.4),/f\(0\.4\) = f\(0\.6\) = 0/)
  }
  if(i===105)assert.match(await adjust(0,1),/s−1 = 0\.1/)
  if(i===106){
   for(const m of [0,1,2,3]){
    await demos.first().locator('input').nth(1).evaluate((x,n)=>{x.value=n;x.dispatchEvent(new Event('input',{bubbles:true}))},m)
    assert.match(await adjust(0,m?45/m:0),m?/squared phase is −1/:/Weight zero hides/)
   }
  }
  if(i===107)assert.match(await adjust(0,2),/16\/17/)
  if(i===108)assert.match(await adjust(0,0),/sum 1\.00000/)
  if(i===109)assert.match(await adjust(0,0),/estimate 0\.9600/)
  if(i===110){
   assert.match(await adjust(0,0),/Both integrals cancel/)
   assert.match(await adjust(1,2),/0\.750 < 1 < 1\.250/)
  }
  if(i===111)assert.match(await adjust(0,0),/already been omitted/)
  if(i===112){
   assert.match(await adjust(0,-2),/B = -4πi/)
   assert.match(await adjust(1,1),/slope -0\.307/)
  }
  if(i===113){
   assert.match(await adjust(0,-1),/Linked 0\.00 · unrelated -2\.00/)
   assert.match(await adjust(1,0),/Allowed by this inequality/)
   assert.match(await adjust(1,1),/Impossible under/)
  }
  const setSecond=async(j,n)=>{await demos.nth(j).locator('input').nth(1).evaluate((x,v)=>{x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))},n);return demos.nth(j).innerText()}
  if(i===114)assert.match(await adjust(0,6),/All three ratios equal 3/)
  if(i===115){
   assert.match(await adjust(0,1),/Overlap cancels/)
   assert.match(await adjust(1,8),/weights agree/)
  }
  if(i===116)assert.match(await adjust(0,1.5),/rows are parallel/)
  if(i===117){
   assert.match(await adjust(0,2),/Identical coefficients/)
   assert.match(await adjust(1,0),/I is zero for every S/)
  }
  if(i===118)assert.match(await adjust(0,1),/1 · 2 · 3 · 4/)
  if(i===119)assert.match(await adjust(0,0),/no contradiction/)
  if(i===120){
   assert.match(await adjust(0,2),/z\* = 107/)
   assert.match(await adjust(1,1),/sum and average coincide/)
  }
  if(i===121)assert.match(await setSecond(0,2),/shear changes Λ/)
  if(i===122){
   assert.match(await adjust(0,4),/Only Y = 7/)
   assert.match(await setSecond(0,1),/hits 3/)
  }
  if(i===123){
   assert.match(await adjust(0,0),/− 3 = -3/)
   assert.match(await adjust(1,1),/Degree in z = 9/)
  }
  if(i===124){
   assert.match(await adjust(0,1),/Conjugate bound applies/)
   assert.match(await adjust(0,2),/Finite bound unavailable/)
   assert.match(await setSecond(0,2),/Finite bound applies/)
  }
  if(i===125)assert.match(await adjust(0,1),/Both miss/)
  if(i===126)assert.match(await adjust(0,2),/Mean = 3/)
  if(i===127)assert.match(await adjust(0,50),/Equality fails/)
  if(i===128)assert.match(await adjust(0,2),/Survivors 13/)
  if(i===129)assert.match(await adjust(0,2),/Worst error = 1/)
  if(i===130){
   assert.match(await adjust(0,4),/Distance = 0/)
   assert.match(await adjust(1,0),/still forces a contradiction/)
   await demos.nth(1).locator('input').last().evaluate(x=>{x.value=1;x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await demos.nth(1).innerText(),/No contradiction at this power/)
  }
  if(i===131)assert.match(await adjust(0,0),/Matched 0 · all pairs 1/)
  if(i===132)assert.match(await adjust(0,1),/Safe exponent 9/)
  if(i===133)assert.match(await adjust(0,2),/total 2/)
  if(i===134){
   assert.match(await adjust(0,0),/First copy isolated/)
   assert.match(await adjust(1,0),/Injective even for zero/)
  }
  if(i===135)assert.match(await adjust(0,0),/All three conditions/)
  if(i===136){
   assert.match(await adjust(0,1),/Character 1 · datum 1/)
   assert.match(await setSecond(0,2),/inclusion fails/)
  }
  if(i===137){
   assert.match(await adjust(0,3),/Only the twist/)
   assert.match(await adjust(0,1),/Neither condition/)
  }
  if(i===138){
   assert.match(await adjust(0,1),/invertible modulo 3/)
   assert.match(await adjust(1,1),/Sum = 0/)
  }
  if(i===139)assert.match(await adjust(0,1),/2 − 0/)
  if(i===140){
   assert.match(await adjust(0,13),/margin = -1/)
   assert.match(await adjust(0,14),/margin = 0/)
  }
  if(i===141){
   assert.match(await adjust(0,4),/Inside the guaranteed/)
   assert.match(await adjust(0,5),/Still contracts/)
  }
  if(i===142){
   assert.match(await adjust(0,2),/Still below/)
   assert.match(await adjust(1,1),/radius is zero/)
  }
  if(i===143)assert.match(await adjust(0,0),/product vanishes/)
  if(i===144){
   assert.match(await adjust(0,0),/singular Gram/)
   assert.match(await adjust(1,0),/Both tests vanish/)
  }
  if(i===145){
   assert.match(await adjust(0,2),/Only the weighted/)
   assert.match(await adjust(1,0),/Orthogonal but nonzero/)
  }
  if(i===146)assert.match(await adjust(0,4),/So far it fits/)
  if(i===147)assert.match(await adjust(0,0),/Lost line through 01/)
  if(i===148)assert.match(await adjust(0,4),/factor has vanished/)
  if(i===149){
   assert.match(await adjust(0,1),/False positive/)
   assert.match(await adjust(0,2),/Division fails/)
  }
  if(i===150)assert.match(await adjust(0,1),/Correct 6 · unshifted 4/)
  if(i===151){
   assert.match(await adjust(0,2),/Cancellation is valid/)
   assert.match(await adjust(1,2),/Strict contraction/)
  }
  if(i===152)assert.match(await adjust(0,2),/Integral = 4/)
  if(i===153)assert.match(await adjust(0,0),/Mean = 0/)
  if(i===154){
   assert.match(await adjust(0,5),/Exactly paid/)
   assert.match(await adjust(1,1),/A works at both points/)
  }
  if(i===155)assert.match(await adjust(0,1),/Target test only/)
  if(i===156)assert.match(await adjust(0,1),/aligned = 2/)
  if(i===157)assert.match(await adjust(0,1),/Output \(5, 0\)/)
  if(i===158)assert.match(await adjust(0,2),/Old rule reads -2/)
  if(i===159){
   assert.match(await adjust(0,1),/Mean = 1/)
   assert.match(await adjust(1,0),/kernel factor 7/)
  }
  if(i===160)assert.match(await adjust(0,0),/No shift/)
  if(i===161)assert.match(await adjust(0,1),/One product suffices/)
  if(i===162)assert.match(await adjust(0,2),/Squared scale = 1\/4/)
  if(i===163)assert.match(await adjust(0,0),/zero map passes/)
  if(i===164)assert.match(await adjust(0,6),/Every multiple fixes/)
  if(i===165){
   assert.match(await adjust(0,1),/Counts 3, 0, 0, 0, 0/)
   assert.match(await adjust(1,2),/Witness exists/)
  }
  if(i===166)assert.match(await adjust(0,1),/Product = 0 \+ 2i/)
  if(i===167){
   assert.match(await adjust(0,0),/Every c recovers/)
   await demos.first().locator('input').last().evaluate(x=>{x.value=-2;x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await adjust(0,3),/Returned \(-4, 0\)/)
  }
  if(i===168){
   assert.match(await adjust(0,0),/Distance = 0/)
   assert.match(await adjust(1,0),/vectors themselves agree/)
  }
  if(i===169)assert.match(await adjust(0,0),/No multiple of zero/)
  if(i===170)assert.match(await adjust(0,3),/Pairing = 6/)
  if(i===171)assert.match(await adjust(0,0),/Degree 0/)
  if(i===172){
   assert.match(await adjust(0,-1),/Sign test fails/)
   assert.match(await adjust(1,0),/no unmatched entries/)
  }
  if(i===173)assert.match(await adjust(0,1),/singletons = 3/)
  if(i===174){
   assert.match(await adjust(0,-1),/Sum vanishes/)
   assert.match(await adjust(1,0),/No scalar works/)
  }
  if(i===175)assert.match(await adjust(0,-1),/whole vector disappears/)
  if(i===176){
   assert.match(await adjust(0,3),/Column minus row = 1.5/)
   await demos.first().locator('input').nth(1).evaluate(x=>{x.value=5;x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await demos.first().innerText(),/Column minus row = -7.5/)
  }
  if(i===177)assert.match(await adjust(0,0),/fixes z/)
  if(i===178)assert.match(await adjust(0,0),/Orthogonal/)
  if(i===179)assert.match(await adjust(0,0),/raw error = 0/)
  if(i===180){
   assert.match(await adjust(0,1),/Magnitude 2/)
   assert.match(await adjust(1,0),/Products first = 6/)
  }
  if(i===181)assert.match(await adjust(0,0),/identity fixes both/)
  if(i===182){
   assert.match(await adjust(0,-1),/Lowest weight \(3, -2\)/)
   assert.match(await adjust(1,-2),/Product = 4\/9/)
  }
  if(i===183)assert.match(await adjust(0,0),/Both tests vanish/)
  if(i===184)assert.match(await adjust(0,-1),/Both vanish here/)
  if(i===185){
   assert.match(await adjust(0,-1),/Inside the cone/)
   assert.match(await adjust(1,-1),/Mean = 2/)
   assert.match(await adjust(1,0),/Mean = 1/)
  }
  if(i===186)assert.match(await adjust(0,0),/Readings 2 and 2/)
  if(i===187)assert.match(await adjust(0,-1),/Division would be invalid/)
  if(i===188)assert.match(await adjust(0,37),/Equality does not/)
  if(i===189)assert.match(await adjust(0,1),/nonzero normalisation/)
  if(i===190)assert.match(await adjust(0,1),/gives \(1, 0\)/)
  if(i===191)assert.match(await adjust(0,6),/cancels the original/)
  if(i===192){
   assert.match(await adjust(0,1),/Required excess = 2/)
   assert.match(await adjust(1,2),/Minimum magnitude = 8000/)
  }
  if(i===193){
   assert.match(await adjust(0,0),/every derivative vanish/)
   assert.match(await adjust(1,0),/Upper bound = 1.000000/)
  }
  if(i===194){
   assert.match(await adjust(0,0),/both reachable and orthogonal/)
   assert.match(await adjust(1,1),/Inverted weight \(1, -2\)/)
  }
  if(i===195)assert.match(await adjust(0,0),/Arc 53\.13/)
  if(i===196)assert.match(await adjust(1,1),/Excluded/)
  if(i===197)assert.match(await adjust(0,90),/One point missed/)
  if(i===200)assert.match(await adjust(0,90),/Frame accepted/)
  if(i===201)assert.match(await adjust(1,5),/stronger hypothesis still fails/)
  if(i===203)assert.match(await adjust(0,3),/Only \+ enters/)
  if(i===206)assert.match(await adjust(0,0),/A\(0\) is I/)
  if(i===207){
   assert.match(await adjust(0,0),/Mean 2/)
   assert.match(await adjust(1,2),/Average 4/)
  }
  if(i===209)assert.match(await adjust(0,0.5),/Scalar 0.5 times I/)
  if(i===211)assert.match(await adjust(0,0),/Trace magnitude 4.000/)
  if(i===213)assert.match(await adjust(0,16),/Equality is too weak/)
  if(i===214)assert.match(await adjust(0,2),/Tied exponents give zero/)
  if(i===215)assert.match(await adjust(0,90),/Boundary excluded/)
  if(i===216)assert.match(await adjust(0,0),/Cancellation on this path/)
  if(i===217)assert.match(await adjust(0,16),/Touch at level 16/)
  if(i===219){
   assert.match(await adjust(0,1),/Discrepancy 0/)
   assert.match(await adjust(1,15931),/cannot yet identify/)
  }
  if(i===220)assert.match(await adjust(1,3),/Combined sign -1/)
  if(i===225)assert.match(await adjust(0,1),/Multiplicity 1/)
  if(i===227)assert.match(await adjust(0,2),/No solution/)
  if(i===229){
   assert.match(await adjust(0,1),/undetermined/)
   assert.match(await adjust(1,0),/Collapse holds/)
  }
  if(i===230)assert.match(await adjust(0,-1),/Positive definite/)
  if(i===231)assert.match(await adjust(0,1),/Two odd counts/)
  if(i===232)assert.match(await adjust(1,2),/Global sign 1/)
  if(i===233)assert.match(await adjust(0,0),/both spectra agree/)
  if(i===234)assert.match(await adjust(0,0),/Product trace 2/)
  if(i===235)assert.match(await adjust(0,4),/already lies/)
  if(i===236)assert.match(await adjust(0,0),/simple zero test fails/)
  if(i===237){
   assert.match(await adjust(0,1),/Solutions 3/)
   assert.match(await adjust(1,1),/Line weights agree/)
   const input=demos.first().locator('input').nth(1)
   await input.evaluate(x=>{x.value=1;x.dispatchEvent(new Event('input',{bubbles:true}))})
   assert.match(await demos.first().innerText(),/Solutions 1/)
  }
  if(i===238)assert.match(await adjust(0,0),/Squared determinant 1/)
  if(i===242)assert.match(await adjust(0,45),/mixture/)
  if(i===243)assert.match(await adjust(0,0),/zero operator/)
  if(i===245){
   assert.match(await adjust(0,2),/Y only · survivors 2/)
   assert.match(await adjust(0,0),/No test · survivors 3/)
  }
  if(i===248)assert.match(await adjust(0,0),/Surviving components 1/)
  if(i===251){
   assert.match(await adjust(0,5),/Distinct values 3/)
   assert.match(await adjust(1,1),/Distinct above/)
  }
  if(i===252)assert.match(await adjust(0,-2),/Negative jumps 0/)
  if(i===253)assert.match(await adjust(1,0),/cancellation would fail/)
  if(i===254)assert.match(await adjust(0,0),/independent eigenvectors/)
  if(i===255)assert.match(await adjust(0,2),/No row works/)
  const steps=[
   [[278,327,'ChowlaSelberg'],[610,620,'IntegralVacuum']],
   [[328,347,'KroneckerLimit'],[632,642,'ChowlaSelberg'],[712,729,'ChowlaSelberg'],[98,112,'TightFrames']],
   [[495,528,'PrimeDecomposition'],[743,757,'PrimeDecomposition']],
   [[304,321,'WeilData'],[517,545,'WeilData'],[136,150,'Vacuum/Scale']],
   [[54,62,'AdmissibleData'],[153,165,'AdmissibleData'],[370,381,'LevelAndTwists']],
   [[219,239,'Data/Sizes'],[235,268,'PrimeSums'],[287,296,'ArchimedeanSize']],
   [[83,106,'OneCurve'],[330,350,'OneCurve']],
   [[259,263,'LeastValuation'],[488,501,'LeastValuation'],[514,529,'LeastValuation']],
   [[52,58,'Couplings'],[371,399,'Couplings'],[581,593,'Couplings']],
   [[170,203,'NearPairs'],[449,470,'NearPairs'],[503,520,'Cases'],[672,686,'Cases']],
   [[381,401,'BoundAttained'],[737,744,'TwistedValueHeights'],[440,446,'JetExponent']],
   [[272,285,'ThetaLiftGauge'],[335,354,'ThetaLiftGauge'],[66,74,'ValuationAtNonSplitPrimes']],
   [[149,181,'JetConjugatesAndBounds'],[305,324,'JetConjugatesAndBounds'],[628,646,'JetConjugatesAndBounds'],[247,258,'ArchimedeanSize']],
   [[121,138,'DefiniteKernelSize'],[329,370,'DefiniteKernelSize'],[488,508,'ThetaLiftGauge'],[678,681,'FirstFactors']],
   [[38,48,"Heights"],[218,231,"FitTwists"],[729,743,"LiftVolumeHeight"]],
   [[243,248,"CharacterLift"],[433,447,"CharacterLift"],[383,419,"CharacterLiftNorm"],[517,535,"CharacterLiftNorm"],[555,581,"CharacterLiftNorm"],[119,126,"TwistedRatio"],[168,190,"TwistedRatio"],[258,275,"TwistedRatio"]],
   [[54,80,"AlgebraicPartIntegrality"],[180,219,"AlgebraicPartIntegrality"],[365,385,"AlgebraicPartIntegrality"],[216,225,"PeriodAtOne"],[264,283,"PeriodAtOne"],[136,148,"ClassSums"]],
   [[118,136,"FitTwists"],[338,345,"AlgebraicPartSize"],[408,436,"AlgebraicPartSize"],[447,462,"AlgebraicPartSize"],[469,500,"AlgebraicPartSize"],[501,525,"AlgebraicPartSize"]],
   [[700,714,"TwistedValueHeights"],[161,172,"TwistedValueHeights"],[737,753,"TwistedValueHeights"],[758,784,"TwistedValueHeights"],[815,846,"TwistedValueHeights"]],
   [[373,395,"TestedForms"],[197,215,"CentralAction"],[272,285,"CentralAction"],[324,342,"CentralAction"],[885,906,"TwistedValueHeights"],[937,959,"TwistedValueHeights"]],
   [[421,438,"TwistedRatio"],[870,884,"TwistedValueHeights"],[907,936,"TwistedValueHeights"],[1025,1055,"TwistedValueHeights"],[1057,1087,"TwistedValueHeights"]],
   [[172,194,"LiftVolumeHeight"],[249,266,"LiftVolumeHeight"],[390,434,"LiftVolumeHeight"],[625,642,"LiftVolumeHeight"],[652,675,"LiftVolumeHeight"],[689,715,"LiftVolumeHeight"],[754,779,"LiftVolumeHeight"],[147,157,"LongForms"]],
   [[73,109,"NormOfChain"],[270,318,"Moduli"],[410,428,"NormOfChain"]],
   [[63,82,"VectorKernel"],[149,173,"VectorKernel"],[74,106,"TestedForms"],[207,214,"TestedForms"],[277,289,"TestedForms"],[294,325,"AdjointThetaLift"],[837,865,"AdjointThetaLift"],[884,892,"AdjointThetaLift"]],
   [[373,395,"TestedForms"],[336,349,"TestedForms"],[407,421,"TestedForms"],[566,583,"TestedForms"],[585,620,"TestedForms"],[164,203,"FitTwists"],[218,231,"FitTwists"],[689,715,"LiftVolumeHeight"]],
   [[439,451,"AdjointThetaLift"],[480,495,"AdjointThetaLift"],[564,606,"AdjointThetaLift"],[613,636,"AdjointThetaLift"],[911,929,"AdjointThetaLift"],[1011,1022,"AdjointThetaLift"]],
   [[10,26,"ChainNorms"],[221,240,"TriangleLifts"],[562,591,"TriangleLifts"],[355,370,"TriangleLifts"],[441,453,"TriangleLifts"],[590,642,"ChainNorms"],[153,167,"TriangleNorms"]],
   [[53,80,"SquareLaw"],[179,203,"SquareLaw"],[388,410,"SquareLaw"],[423,442,"SquareLaw"],[467,497,"SquareLaw"],[325,357,"Moduli"],[194,216,"ChainNorms"],[313,332,"ChainNorms"],[534,555,"ChainNorms"],[130,143,"Moduli"],[219,249,"ChainNorms"],[104,117,"Moduli"],[278,301,"ChainNorms"],[561,578,"ChainNorms"]],
   [[194,208,"TriangleNorms"],[345,362,"TriangleNorms"],[364,388,"TriangleNorms"],[406,430,"TriangleNorms"],[462,476,"TriangleNorms"],[477,492,"TriangleNorms"]],
   [[158,167,"NormOfChain"],[173,197,"NormOfChain"],[715,735,"ChainNorms"],[767,789,"ChainNorms"],[212,246,"NormOfChain"],[303,336,"NormOfChain"],[116,137,"NormOfChain"],[352,390,"NormOfChain"],[396,408,"NormOfChain"]],
   [[52,60,"Moduli"],[271,318,"Moduli"],[222,252,"Moduli"],[430,446,"NormOfChain"],[154,172,"LongForms"],[180,204,"LongForms"],[208,218,"LongForms"],[138,151,"LongForms"],[219,249,"LongForms"]],
   [[219,244,"LongForms"],[155,171,"GridPaths"],[173,192,"GridPaths"],[223,235,"GridPaths"],[318,335,"GridPaths"],[337,357,"GridPaths"]],
   [[63,105,"PathData"],[483,506,"PathData"],[512,528,"PathData"],[529,543,"PathData"],[561,569,"PathData"],[737,765,"PathData"],[781,807,"PathData"]],
   [[206,224,"DeepLevelPoincarePeriod"],[299,338,"DeepLevelPoincarePeriod"],[348,368,"DeepLevelPoincarePeriod"],[599,620,"DeepLevelPoincarePeriod"],[623,654,"DeepLevelPoincarePeriod"]],
   [[128,148,"DeepLevelVanishing"],[305,326,"DeepLevelVanishing"],[410,437,"DeepLevelVanishing"],[510,536,"DeepLevelVanishing"],[558,582,"DeepLevelVanishing"],[613,629,"DeepLevelVanishing"],[694,706,"DeepLevelVanishing"]],
   [[228,257,"FirstPath"],[258,271,"FirstPath"],[298,317,"FirstPath"],[321,345,"FirstPath"],[347,368,"FirstPath"],[378,402,"FirstPath"]],
   [[396,429,"GridFirstColumns"],[518,536,"GridFirstColumns"],[627,642,"GridFirstColumns"],[685,715,"GridFirstColumns"],[723,743,"GridFirstColumns"],[752,785,"GridFirstColumns"],[435,458,"FirstPath"]],
   [[47,73,"RegularParameters"],[78,88,"RegularParameters"],[119,159,"RegularParameters"],[76,112,"LastPath"],[238,265,"LastPath"],[345,368,"LastPath"],[451,476,"LastPath"],[508,534,"LastPath"]],
   [[631,641,"LastPath"],[661,669,"LastPath"],[737,751,"LastPath"],[880,908,"LastPath"],[921,924,"LastPath"],[978,992,"LastPath"],[1090,1119,"LastPath"],[809,814,"PathData"],[219,235,"LongForms"]],
   [[53,80,"SquareLaw"],[142,167,"TheoremForPartners"],[321,352,"TheoremForPartners"],[884,915,"TheoremForPartners"],[1051,1071,"TheoremForPartners"]],
   [[26,38,"TheoremForPartners"],[542,563,"TheoremForPartners"],[686,714,"TheoremForPartners"],[719,735,"TheoremForPartners"],[812,842,"TheoremForPartners"],[1017,1029,"TheoremForPartners"],[1072,1081,"TheoremForPartners"]],
   [[683,716,"OneSquare"],[780,795,"OneSquare"],[152,174,"OneSquare"],[188,217,"OneSquare"],[482,501,"OneSquare"],[511,538,"OneSquare"],[796,845,"OneSquare"],[943,989,"OneSquare"]],
   [[99,140,"Turns"],[169,182,"Turns"],[391,430,"Turns"],[450,495,"Turns"],[497,528,"Turns"],[607,628,"Turns"],[734,749,"Turns"],[965,996,"Turns"]],
   [[49,74,"DiagonalTurns"],[342,366,"DiagonalTurns"],[378,393,"DiagonalTurns"],[406,424,"DiagonalTurns"],[526,550,"DiagonalTurns"],[592,620,"DiagonalTurns"],[803,832,"Turns"],[645,668,"DiagonalTurns"],[59,64,"SpanningForms"]],
   [[880,908,"LastPath"],[68,100,"SpanningForms"],[164,181,"SpanningForms"],[223,270,"SpanningForms"],[276,309,"SpanningForms"],[325,357,"SpanningForms"],[362,384,"SpanningForms"]],
   [[397,424,"SpanningForms"],[511,534,"SpanningForms"],[562,590,"SpanningForms"],[607,628,"SpanningForms"],[635,655,"SpanningForms"],[463,476,"SpanningForms"],[482,501,"SpanningForms"]],
   [[682,699,"SpanningForms"],[700,711,"SpanningForms"],[712,736,"SpanningForms"],[738,764,"SpanningForms"],[773,792,"SpanningForms"],[59,101,"LongForms"],[103,115,"LongForms"],[117,131,"LongForms"],[219,245,"LongForms"]],
   [[436,455,"LargeTriple"],[57,90,"MatchingPartners"],[321,352,"TheoremForPartners"]],
   [[136,150,"MatchingPartners"],[165,186,"MatchingPartners"],[254,285,"MatchingPartners"],[409,427,"MatchingPartners"],[428,449,"MatchingPartners"],[598,638,"MatchingPartners"],[507,545,"MatchingPartners"]],
   [[122,139,"EquivariantDifference"],[161,186,"EquivariantDifference"],[281,305,"EquivariantDifference"],[150,207,"StableSpacesStandardData"],[241,272,"TheoremForPartners"]],
   [[294,343,"StableSpacesStandardData"],[344,360,"StableSpacesStandardData"],[384,416,"StableSpacesStandardData"],[518,540,"StableSpacesStandardData"],[686,712,"StableSpacesStandardData"],[763,810,"StableSpacesStandardData"]],
   [[774,789,"LargeTriple"],[1013,1034,"LargeTriple"],[1062,1088,"LargeTriple"],[1101,1119,"LargeTriple"],[1164,1184,"LargeTriple"]],
   [[191,208,"NegativeIndices"],[231,273,"NegativeIndices"],[297,325,"NegativeIndices"],[360,385,"NegativeIndices"],[451,482,"NegativeIndices"],[1079,1088,"LargeTriple"]],
   [[137,154,"RealVectors"],[241,260,"RealVectors"],[668,687,"RealVectors"],[748,786,"RealVectors"]],
   [[413,426,"RemovingPlanes"],[508,540,"RemovingPlanes"],[562,575,"RemovingPlanes"],[590,602,"RemovingPlanes"],[621,651,"RemovingPlanes"],[284,307,"TheoremForPartners"]],
   [[167,179,"ConeImage"],[386,403,"ConeImage"],[404,418,"ConeImage"],[453,470,"ConeImage"],[46,49,"VanishingDescends"],[83,139,"VanishingDescends"],[424,427,"FunctionalEquation"],[153,181,"VanishingDescends"],[501,535,"TheoremForPartners"],[537,563,"TheoremForPartners"]],
   [[282,299,"UnimodularCoefficients"],[415,435,"UnimodularCoefficients"],[632,663,"UnimodularCoefficients"],[683,707,"UnimodularCoefficients"],[724,743,"UnimodularCoefficients"],[769,797,"UnimodularCoefficients"],[827,858,"UnimodularCoefficients"],[802,838,"StableSpacesStandardData"]],
   [[69,110,"ConstantTerm"],[138,158,"ConstantTerm"],[140,159,"LargeSideConstantTerm"],[73,89,"UnimodularCoefficients"],[328,350,"ConstantTerm"],[664,686,"ConstantTerm"],[244,261,"LargeSideConstantTerm"]],
   [[92,96,"LineTerms"],[260,273,"LineTerms"],[280,297,"LargeSideConstantTerm"],[240,259,"FiniteTateIntegral"],[319,342,"LargeSideConstantTerm"]],
   [[147,173,"LineGaussSums"],[347,384,"LineGaussSums"],[431,456,"LineGaussSums"],[473,496,"LineGaussSums"],[133,159,"FiniteTateIntegral"],[211,226,"FiniteTateIntegral"],[779,789,"LargeSideConstantTerm"]],
   [[47,65,"PrincipalIdeles"],[59,73,"RealConeIntegral"],[172,193,"RealConeIntegral"],[231,252,"RealConeIntegral"],[334,346,"FiniteTateIntegral"],[570,600,"LargeSideConstantTerm"],[656,678,"LargeSideConstantTerm"],[607,630,"LargeSideConstantTerm"],[745,762,"LargeSideConstantTerm"]],
   [[826,851,"LargeSideConstantTerm"],[853,871,"LargeSideConstantTerm"],[873,893,"LargeSideConstantTerm"],[63,76,"FiniteTateIntegral"],[117,123,"HeckeBaseChange"],[113,125,"FiniteTateIntegral"],[562,614,"RemovingPlanes"]],
   [[250,259,"TestVector"],[269,287,"TestVector"],[344,364,"TestVector"],[393,415,"TestVector"],[88,112,"FunctionalEquation"],[120,152,"FunctionalEquation"],[320,342,"FunctionalEquation"]],
   [[290,317,"FunctionalEquation"],[368,391,"FunctionalEquation"],[392,410,"FunctionalEquation"],[411,419,"FunctionalEquation"],[421,440,"FunctionalEquation"],[97,139,"VanishingDescends"]],
   [[63,76,"FiniteTateIntegral"],[424,440,"FunctionalEquation"],[117,123,"HeckeBaseChange"],[923,949,"ContinuationAtOne"]],
   [[91,126,"Basic"],[126,135,"Basic"],[254,279,"Basic"],[41,58,"SplittingCharacters"],[92,114,"SplittingCharacters"],[306,325,"AlgebraicValues"],[211,228,"SplitTameCharacters"],[217,246,"ContinuationAtOne"]],
   [[69,72,"HeckeBaseChange"],[125,138,"HeckeBaseChange"],[392,411,"TameModulus"],[412,429,"TameModulus"],[61,76,"EulerProduct"],[197,216,"ContinuationAtOne"],[224,245,"EulerProduct"],[161,185,"HeckeBaseChange"]],
   [[211,226,"FiniteTateIntegral"],[369,389,"ContinuationAtOne"],[83,101,"ContinuationAtOne"],[281,320,"ContinuationAtOne"],[346,367,"ContinuationAtOne"],[399,421,"EulerProduct"]],
   [[73,90,"IdelicThetaSum"],[488,520,"ContinuationAtOne"],[558,587,"ContinuationAtOne"],[133,144,"IdelicThetaSum"],[305,326,"IdelicThetaSum"],[369,394,"IdelicThetaSum"],[423,441,"IdelicThetaSum"]],
   [[443,478,"ContinuationAtOne"],[617,638,"ContinuationAtOne"],[746,758,"ContinuationAtOne"],[775,787,"ContinuationAtOne"],[788,800,"ContinuationAtOne"]],
   [[340,352,"HolomorphicIntegrals"],[368,400,"HolomorphicIntegrals"],[401,442,"HolomorphicIntegrals"],[796,809,"ContinuationAtOne"],[271,295,"EulerProduct"],[815,834,"ContinuationAtOne"],[841,859,"ContinuationAtOne"]],
   [[869,904,"ContinuationAtOne"],[77,87,"EulerProduct"],[176,204,"EulerProduct"],[90,115,"EulerProduct"],[305,339,"EulerProduct"],[340,361,"EulerProduct"],[541,565,"EulerProduct"]],
   [[117,123,"HeckeBaseChange"],[471,502,"EulerProduct"],[923,949,"ContinuationAtOne"],[66,76,"FiniteTateIntegral"],[429,440,"FunctionalEquation"],[126,139,"VanishingDescends"]],
   [[168,186,"LiftVolumeHeight"],[292,318,"ExchangeData"],[638,645,"ThreeExchanges"],[741,751,"ThreeExchanges"]],
   [[204,212,"ExchangeData"],[658,699,"ExchangeData"],[69,72,"HeckeBaseChange"],[324,353,"ExchangeData"],[267,290,"ExchangeData"],[647,671,"ThreeExchanges"]],
   [[29,60,"DeterminantProducts"],[88,106,"DeterminantProducts"],[130,140,"ExplicitMatching"],[358,375,"ExplicitMatching"],[788,800,"ExplicitMatching"]],
   [[884,915,"TheoremForPartners"],[237,264,"ExplicitMatching"],[265,288,"ExplicitMatching"],[377,412,"ExplicitMatching"],[475,493,"ExplicitMatching"],[697,721,"ExplicitMatching"],[813,828,"ExplicitMatching"]],
   [[189,210,"OneExchange"],[223,248,"OneExchange"],[268,286,"OneExchange"],[596,613,"ThreeExchanges"]],
   [[115,136,"ExchangeData"],[889,934,"ExplicitMatching"],[216,240,"ThreeExchanges"],[258,276,"ThreeExchanges"],[278,315,"ThreeExchanges"],[322,351,"ThreeExchanges"],[374,391,"ThreeExchanges"],[467,495,"ThreeExchanges"]],
   [[214,225,"ExchangeData"],[446,449,"ExchangeData"],[86,102,"ThreeExchanges"],[134,183,"ThreeExchanges"],[525,550,"ThreeExchanges"],[678,703,"ThreeExchanges"],[717,739,"ThreeExchanges"],[748,790,"ThreeExchanges"]],
   [[75,107,"OneExchange"],[495,526,"OneExchange"],[792,803,"ThreeExchanges"],[817,851,"ThreeExchanges"],[874,907,"ThreeExchanges"],[909,922,"ThreeExchanges"],[359,373,"OneExchange"]],
   [[296,312,"GluedLattices"],[417,432,"GluedLattices"],[486,520,"GluedLattices"],[523,541,"GluedLattices"],[579,605,"GluedLattices"],[666,676,"GluedLattices"],[785,822,"GluedLattices"]],
   [[276,301,"LineCoordinates"],[118,153,"DeterminantProducts"],[438,476,"LineCoordinates"],[63,93,"FirstFactors"],[696,723,"LineCoordinates"],[320,342,"LineCoordinates"],[733,757,"LineCoordinates"]],
   [[508,520,"FirstFactors"],[651,686,"FirstFactors"],[722,739,"FirstFactors"],[740,768,"FirstFactors"],[987,1020,"ThreeExchanges"],[204,220,"LiftVolumeHeight"],[452,473,"FirstFactors"],[328,350,"FirstFactors"]],
   [[288,319,"GluingMaps"],[717,725,"ProductsSpan"],[844,863,"ProductsSpan"],[1006,1017,"GluingMaps"]],
   [[145,163,"ModelFunction"],[190,213,"ModelFunction"],[239,264,"ModelFunction"],[598,619,"ModelFunction"],[641,654,"ModelFunction"]],
   [[347,364,"PeaksAwayFromCusp"],[433,456,"PeaksAwayFromCusp"],[556,583,"PeaksAwayFromCusp"],[607,621,"PeaksAwayFromCusp"],[869,884,"ProductsSpan"]],
   [[86,103,"ThetaKernelEstimates"],[197,214,"ThetaKernelEstimates"],[368,381,"ThetaKernelEstimates"],[449,467,"ThetaKernelEstimates"],[500,518,"ThetaKernelEstimates"],[112,134,"ProductsSpan"]],
   [[366,382,"ProductsSpan"],[390,421,"ProductsSpan"],[549,575,"ProductsSpan"],[595,610,"ProductsSpan"],[655,680,"ProductsSpan"],[805,818,"ThetaKernelEstimates"]],
   [[778,802,"ProductsSpan"],[815,842,"ProductsSpan"],[981,1007,"ThetaKernelEstimates"],[1020,1040,"ThetaKernelEstimates"],[939,963,"ThetaKernelEstimates"],[1041,1050,"ThetaKernelEstimates"],[885,907,"ProductsSpan"]],
   [[115,141,"GluedForms"],[166,189,"GluedForms"],[283,315,"GluedForms"],[328,356,"GluedForms"],[393,413,"GluedForms"],[208,231,"GluingMaps"]],
   [[445,470,"GluedForms"],[512,527,"GluedForms"],[573,603,"GluedForms"],[552,571,"GluingMaps"],[751,765,"GluingMaps"],[852,876,"GluingMaps"],[949,964,"GluingMaps"]],
   [[235,262,"GluingMaps"],[345,359,"GluingMaps"],[411,430,"GluingMaps"],[455,474,"GluingMaps"],[499,527,"GluingMaps"],[997,1026,"GluingMaps"],[1030,1051,"GluingMaps"],[1053,1063,"GluingMaps"]],
   [[1067,1080,"GluingMaps"],[855,865,"ProductsSpan"],[1082,1088,"GluingMaps"],[204,221,"LiftVolumeHeight"],[629,642,"LiftVolumeHeight"]],
   [[852,865,"GluingMaps"],[825,842,"GluingMaps"],[381,396,"AuxiliaryPair"],[212,234,"PeriodsOfFalseLifts"],[1053,1063,"GluingMaps"]],
   [[217,221,"AuxiliaryPair"],[704,719,"AuxiliaryPair"],[946,974,"AuxiliaryPair"],[1048,1062,"AuxiliaryPair"],[81,110,"PeriodsOfFalseLifts"],[66,78,"DescentVanishing"]],
   [[262,274,"BottomOfTower"],[495,516,"BottomOfTower"],[534,555,"BottomOfTower"],[923,940,"BottomOfTower"],[1185,1207,"BottomOfTower"],[1226,1262,"BottomOfTower"],[217,221,"AuxiliaryPair"]],
   [[276,305,"BottomOfTower"],[362,379,"BottomOfTower"],[1376,1398,"BottomOfTower"],[1356,1368,"BottomOfTower"],[1437,1455,"BottomOfTower"],[1466,1485,"BottomOfTower"],[139,144,"PeriodsOfFalseLifts"]],
   [[123,152,"HyperbolicPlaneStep"],[88,94,"LagrangianZeroTerms"],[158,169,"HyperbolicPlaneStep"],[194,211,"HyperbolicPlaneStep"],[220,234,"HyperbolicPlaneStep"],[299,317,"HyperbolicPlaneStep"],[339,362,"HyperbolicPlaneStep"]],
   [[408,424,"AuxiliaryPair"],[145,160,"PeriodsOfFalseLifts"],[371,381,"HyperbolicPlaneStep"],[385,417,"HyperbolicPlaneStep"],[437,477,"HyperbolicPlaneStep"]],
   [[60,80,"HyperbolicPlaneStep"],[81,95,"HyperbolicPlaneStep"],[446,462,"HyperbolicPlaneStep"],[161,185,"PeriodsOfFalseLifts"]],
   [[85,94,"LagrangianZeroTerms"],[193,209,"LagrangianZeroTerms"],[742,759,"LagrangianZeroTerms"],[901,913,"LagrangianZeroTerms"],[935,959,"LagrangianZeroTerms"],[178,195,"ComplexPlace"],[285,302,"ComplexPlace"],[403,412,"ComplexPlace"],[349,356,"HyperbolicPlaneStep"]],
   [[194,209,"PeriodsOfFalseLifts"],[72,86,"DescentVanishing"],[235,259,"PeriodsOfFalseLifts"],[276,296,"PeriodsOfFalseLifts"],[297,308,"PeriodsOfFalseLifts"]],
   [[265,280,"DescentVanishing"],[290,321,"DescentVanishing"],[385,401,"DescentVanishing"],[685,710,"DescentVanishing"],[804,820,"DescentVanishing"],[839,862,"DescentVanishing"],[895,914,"DescentVanishing"],[943,977,"DescentVanishing"],[289,297,"PeriodsOfFalseLifts"]],
   [[324,343,"PeriodsOfFalseLifts"],[365,388,"PeriodsOfFalseLifts"],[472,499,"PeriodsOfFalseLifts"],[675,696,"PeriodsOfFalseLifts"],[718,740,"PeriodsOfFalseLifts"],[755,764,"PeriodsOfFalseLifts"],[892,899,"GluingMaps"],[929,947,"GluingMaps"],[949,964,"GluingMaps"],[1053,1063,"GluingMaps"]],
   [[385,403,"HyperbolicPlaneStep"],[437,477,"HyperbolicPlaneStep"],[293,299,"ThetaLiftConvergence"]],
   [[307,324,"HeckeGL"],[362,399,"HeckeGL"],[399,429,"HeckeGL"],[510,529,"HeckeGL"],[128,149,"SplitHecke"],[116,137,"HeckeTransfer"],[371,385,"SplitHecke"],[436,441,"SplitHecke"]],
   [[46,55,"Combinatorics"],[96,129,"Combinatorics"],[130,159,"Combinatorics"],[350,366,"Combinatorics"]],
   [[168,194,"HeckeGL"],[269,305,"HeckeGL"],[204,221,"FiniteAction"],[56,58,"HeckeTransfer"],[227,246,"HeckeTransfer"],[266,285,"HeckeTransfer"],[171,198,"HeckeTransfer"]],
   [[161,170,"HeckeTransfer"],[305,342,"HeckeTransfer"],[413,451,"HeckeTransfer"]],
   [[460,485,"HeckeTransfer"],[495,509,"HeckeTransfer"],[552,606,"HeckeTransfer"],[399,417,"HyperbolicPlaneStep"],[81,95,"HyperbolicPlaneStep"],[716,727,"HeckeTransfer"],[935,959,"LagrangianZeroTerms"]],
   [[75,99,"ThetaLiftConvergence"],[184,214,"ThetaLiftConvergence"],[348,367,"ThetaLiftConvergence"],[411,431,"ThetaLiftConvergence"],[468,479,"ThetaLiftConvergence"],[500,537,"ThetaLiftConvergence"]],
   [[106,124,"ShortIsotropicVectors"],[301,326,"ShortIsotropicVectors"],[378,404,"ShortIsotropicVectors"],[431,453,"ShortIsotropicVectors"],[493,523,"ShortIsotropicVectors"],[544,570,"ShortIsotropicVectors"]],
   [[81,101,"KernelDecay"],[161,174,"KernelDecay"],[200,217,"KernelDecay"],[283,303,"KernelDecay"],[310,354,"KernelDecay"],[267,298,"HyperbolicPlaneStep"],[299,317,"HyperbolicPlaneStep"],[349,362,"HyperbolicPlaneStep"]],
   [[370,395,"KernelDecay"],[418,443,"KernelDecay"],[403,427,"ThetaIntegrals"],[486,498,"ThetaIntegrals"]],
   [[67,77,"ThetaIntegrals"],[123,145,"ThetaIntegrals"],[230,265,"ThetaIntegrals"],[266,308,"ThetaIntegrals"],[314,326,"ThetaIntegrals"],[265,282,"DescentVanishing"],[616,633,"DescentVanishing"]],
   [[175,188,"Defs"],[616,623,"WeilAction"],[290,299,"ThetaLiftConvergence"],[745,751,"Lift"]],
   [[93,127,"Defs"],[26,51,"Kronecker"],[111,144,"WeilAction"],[182,185,"WeilAction"],[215,234,"WeilAction"],[267,291,"WeilAction"]],
   [[207,213,"Defs"],[245,281,"Defs"],[656,679,"Defs"],[135,164,"KernelLaws"],[168,195,"KernelLaws"],[480,485,"KernelLaws"],[285,331,"HolomorphicData"]],
   [[79,108,"MixedModel"],[186,216,"MixedModel"],[294,313,"MixedModel"],[337,349,"MixedModel"],[378,405,"MixedModel"],[193,201,"DescentVanishing"],[67,74,"ThetaIntegrals"],[230,265,"ThetaIntegrals"],[134,152,"HyperbolicPlaneStep"],[299,308,"HyperbolicPlaneStep"],[349,362,"HyperbolicPlaneStep"]],
   [[344,368,"FiniteAction"],[245,269,"KernelLaws"],[290,308,"KernelLaws"],[66,98,"TwoEdges"],[128,143,"TwoEdges"],[195,206,"TwoEdges"],[212,237,"TwoEdges"],[244,264,"TwoEdges"]],
   [[75,86,"Flip"],[121,134,"Flip"],[191,199,"Flip"],[258,267,"Flip"],[204,221,"FiniteAction"],[409,421,"Flip"],[390,402,"KernelLaws"],[470,487,"Flip"],[539,559,"Flip"],[396,414,"ChainNorms"]],
   [[57,86,"GaloisLaw"],[214,222,"GaloisLaw"],[358,373,"GaloisLaw"],[377,385,"GaloisLaw"],[391,405,"GaloisLaw"],[259,273,"JetConjugatesAndBounds"]],
   [[525,548,"WeilAction"],[631,673,"WeilAction"],[679,710,"WeilAction"],[90,110,"HolomorphicData"],[206,221,"HolomorphicData"],[320,331,"HolomorphicData"]],
   [[75,104,"Lift"],[148,169,"Lift"],[871,889,"AuxiliaryPair"],[263,277,"Lift"],[289,302,"Lift"],[306,316,"Lift"],[321,335,"Lift"]],
   [[339,367,"Lift"],[389,393,"Lift"],[546,577,"Lift"],[597,621,"Lift"],[624,658,"Lift"],[659,692,"Lift"],[698,740,"Lift"],[440,453,"TriangleLifts"]],
   [[762,774,"Lift"],[685,701,"WeilAction"],[798,821,"Lift"],[913,928,"Lift"],[930,945,"Lift"],[139,155,"AdjointThetaLift"]],
   [[523,545,"ThetaLiftConvergence"],[778,788,"Lift"],[830,842,"Lift"],[947,969,"Lift"],[314,326,"AdjointThetaLift"],[522,533,"ChainNorms"],[844,867,"Lift"],[868,908,"Lift"]],
   [[289,315,"Lift"],[624,640,"Lift"],[723,740,"LocalCorrespondence"]],
   [[86,100,"Basic"],[755,781,"Basic"],[156,190,"PolynomialVectors"],[63,88,"WeightedNorms"],[341,352,"WeightedNorms"],[201,219,"PolynomialVectors"],[581,596,"WeightedNorms"]],
   [[102,119,"Basic"],[85,101,"FockDualPair"],[120,144,"FockDualPair"],[378,393,"PolynomialVectors"],[352,362,"OscillatorPair"],[476,498,"OscillatorPair"],[592,601,"OscillatorPair"],[123,152,"HolomorphicData"]],
   [[40,76,"BlockRule"],[330,336,"FockDualPair"],[418,429,"FockDualPair"],[199,226,"BlockRule"],[275,311,"BlockRule"],[289,293,"Lift"]],
   [[164,173,"FockDualPair"],[145,174,"FockJointHarmonics"],[131,145,"LocalCorrespondence"],[190,238,"LocalCorrespondence"],[268,291,"LocalCorrespondence"],[319,355,"LocalCorrespondence"],[423,442,"LocalCorrespondence"],[148,162,"Lift"],[219,228,"Lift"]],
   [[334,371,"FockDualPair"],[375,414,"FockJointHarmonics"],[417,436,"FockJointHarmonics"],[460,488,"FockJointHarmonics"],[572,616,"FockJointHarmonics"],[618,638,"FockJointHarmonics"],[326,335,"Lift"]],
   [[260,277,"OscillatorPair"],[431,464,"OscillatorPair"],[659,668,"LocalCorrespondence"],[611,618,"Lift"]],
   [[119,134,"CasimirComparison"],[196,205,"CasimirComparison"],[252,265,"CasimirComparison"],[377,388,"CasimirComparison"],[393,416,"CasimirComparison"],[436,448,"CasimirComparison"]],
   [[636,657,"LocalCorrespondence"],[675,696,"LocalCorrespondence"],[697,704,"LocalCorrespondence"],[644,658,"Lift"],[781,787,"LocalCorrespondence"]],
   [[560,603,"FockDualPair"],[608,625,"FockDualPair"],[658,671,"FockDualPair"],[536,545,"LocalCorrespondence"],[546,569,"LocalCorrespondence"],[570,593,"LocalCorrespondence"],[618,627,"FockJointHarmonics"]],
   [[708,721,"LocalCorrespondence"],[734,743,"LocalCorrespondence"],[744,754,"LocalCorrespondence"],[755,763,"LocalCorrespondence"],[764,780,"LocalCorrespondence"],[781,802,"LocalCorrespondence"]],
   [[855,867,"Basic"],[546,577,"Lift"],[597,618,"Lift"],[640,658,"Lift"],[659,686,"Lift"],[698,740,"Lift"]],
   [[675,704,"LocalCorrespondence"],[67,79,"RepresentationsAndCasimirs"],[517,524,"KernelFixes"],[594,621,"KernelFixes"]],
   [[90,105,"Defs"],[155,175,"Defs"],[177,201,"Defs"],[296,322,"Defs"],[80,104,"PsiKTypes"]],
   [[61,70,"FlagDensities"],[171,192,"FlagDensities"],[365,397,"FlagDensities"],[718,736,"FlagDensities"],[255,287,"CasimirEigenfunction"],[344,368,"CasimirEigenfunction"],[380,420,"CasimirEigenfunction"],[557,568,"CasimirEigenfunction"]],
   [[213,225,"RepresentationsAndCasimirs"],[243,263,"RepresentationsAndCasimirs"],[357,372,"RepresentationsAndCasimirs"],[706,734,"CasimirEigenfunction"],[751,789,"CasimirEigenfunction"],[792,845,"CasimirEigenfunction"]],
   [[115,120,"RepresentationsAndCasimirs"],[246,265,"PsiKTypes"],[348,365,"PsiKTypes"],[370,389,"PsiKTypes"],[439,456,"PsiKTypes"],[476,494,"PsiKTypes"]],
   [[288,317,"KernelFixes"],[318,344,"KernelFixes"],[351,386,"KernelFixes"],[387,404,"KernelFixes"],[406,430,"KernelFixes"],[659,668,"LocalCorrespondence"],[708,721,"LocalCorrespondence"]],
   [[361,383,"RightDerivatives"],[418,446,"RightDerivatives"],[484,504,"RightDerivatives"],[400,424,"SquareIntegrability"],[428,464,"SquareIntegrability"],[465,483,"SquareIntegrability"],[163,177,"KernelFixes"]],
   [[67,79,"RepresentationsAndCasimirs"],[222,234,"SquareIntegrability"],[259,276,"SquareIntegrability"],[297,308,"SquareIntegrability"],[493,505,"SquareIntegrability"],[507,528,"SquareIntegrability"],[530,559,"SquareIntegrability"],[861,875,"SquareIntegrability"],[942,951,"SquareIntegrability"]],
   [[563,579,"SquareIntegrability"],[143,161,"KernelFixes"],[583,602,"SquareIntegrability"],[659,682,"SquareIntegrability"],[704,741,"SquareIntegrability"]],
   [[230,261,"RightDerivatives"],[130,142,"PsiKTypes"],[179,217,"KernelFixes"],[218,243,"KernelFixes"],[246,263,"KernelFixes"],[683,691,"LocalCorrespondence"],[792,802,"LocalCorrespondence"]],
   [[175,185,"RepresentationsAndCasimirs"],[157,203,"HighestVectorsAndFiltration"],[210,252,"HighestVectorsAndFiltration"],[470,499,"KernelFixes"],[438,457,"KernelFixes"],[521,549,"KernelFixes"]],
   [[154,166,"RepresentationsAndCasimirs"],[323,377,"HighestVectorsAndFiltration"],[492,528,"HighestVectorsAndFiltration"],[573,615,"HighestVectorsAndFiltration"],[623,647,"HighestVectorsAndFiltration"],[654,681,"HighestVectorsAndFiltration"],[705,743,"HighestVectorsAndFiltration"],[749,774,"HighestVectorsAndFiltration"],[550,553,"KernelFixes"]],
   [[554,575,"KernelFixes"],[576,592,"KernelFixes"],[393,445,"HighestVectorsAndFiltration"],[801,820,"HighestVectorsAndFiltration"],[821,848,"HighestVectorsAndFiltration"],[849,865,"HighestVectorsAndFiltration"]],
   [[517,524,"KernelFixes"],[594,611,"KernelFixes"],[612,621,"KernelFixes"],[692,704,"LocalCorrespondence"],[781,787,"LocalCorrespondence"],[644,658,"Lift"]],
   [[345,376,"CayleyChart"],[297,310,"TotalMass"],[382,413,"FlagDensities"],[507,526,"SquareIntegrability"]],
   [[305,344,"HermitianMatrices"],[33,41,"HaarNormalisation"],[156,170,"HaarNormalisation"],[256,273,"CayleyChart"],[315,351,"CayleyChart"],[367,376,"CayleyChart"]],
   [[177,184,"CayleyChart"],[418,426,"CayleyChart"],[497,529,"CayleyChart"],[616,643,"CayleyChart"],[708,719,"CayleyChart"],[751,766,"CayleyChart"],[388,413,"FlagDensities"]],
   [[202,219,"GramCoordinates"],[335,341,"GramCoordinates"],[376,381,"GramCoordinates"],[78,104,"GramPolar"],[195,204,"GramPolar"],[234,269,"GramPolar"],[290,316,"GramPolar"],[394,415,"GramPolar"]],
   [[433,445,"GramCoordinates"],[72,103,"TotalMass"],[122,135,"TotalMass"],[189,209,"TotalMass"],[263,273,"TotalMass"],[295,331,"TotalMass"],[676,706,"FlagDensities"],[148,155,"MaximalCompactMinors"]],
   [[49,54,"GramFibre"],[69,86,"GramFibre"],[110,121,"GramFibre"],[239,254,"GramFibre"],[295,301,"GramFibre"],[327,333,"GramFibre"],[352,359,"GramFibre"]],
   [[365,394,"HermitianMatrices"],[373,396,"TotalMass"],[416,448,"TotalMass"],[449,461,"TotalMass"],[507,526,"SquareIntegrability"]],
   [[125,134,"HermitianMatrices"],[200,210,"HermitianMatrices"],[256,277,"HermitianMatrices"],[59,82,"MinorProducts"],[121,137,"MinorProducts"],[235,254,"SquareIntegrability"]],
   [[246,271,"MinorProducts"],[197,214,"SquareIntegrability"],[222,254,"SquareIntegrability"],[259,266,"SquareIntegrability"],[276,293,"SquareIntegrability"],[295,303,"SquareIntegrability"]],
   [[91,107,"MaximalCompactMinors"],[124,157,"PolarDecomposition"],[161,182,"PolarDecomposition"],[187,217,"PolarDecomposition"],[62,92,"HighestVectorExtension"],[807,820,"HighestVectorsAndFiltration"],[385,402,"KernelFixes"]],
   [[261,279,"MaximalCompactMinors"],[296,309,"MaximalCompactMinors"],[255,287,"CasimirEigenfunction"],[112,153,"HighestVectorExtension"],[320,339,"HighestVectorExtension"],[344,374,"HighestVectorExtension"],[425,439,"HighestVectorExtension"],[452,480,"HighestVectorExtension"],[240,245,"HermitianMatrices"]],
   [[519,548,"HighestVectorExtension"],[572,617,"HighestVectorExtension"],[318,335,"PsiKTypes"]],
   [[214,220,"HighestVectorExtension"],[230,248,"HighestVectorExtension"],[283,291,"PsiKTypes"],[628,662,"HighestVectorExtension"],[684,702,"HighestVectorExtension"],[748,774,"HighestVectorExtension"],[262,275,"PsiKTypes"],[99,114,"KernelFixes"],[351,370,"KernelFixes"]],
   [[193,201,"Defs"],[563,575,"SquareIntegrability"],[583,590,"FormalDegree"],[91,107,"SpanningTheorem"]],
   [[101,116,"GramMatrix"],[428,442,"GramMatrix"],[444,455,"GramMatrix"],[581,609,"GramMatrix"],[207,225,"SchurOrthogonality"],[281,318,"SchurOrthogonality"]],
   [[461,480,"WeylCharacterFormula"],[487,511,"WeylCharacterFormula"],[258,276,"SchurOrthogonality"],[452,459,"WeylCharacterFormula"],[562,599,"WeylCharacterFormula"],[600,631,"WeylCharacterFormula"]],
   [[722,763,"WeylCharacterFormula"],[774,797,"WeylCharacterFormula"],[868,906,"WeylCharacterFormula"],[907,924,"WeylCharacterFormula"],[746,761,"Eigenvalues"],[960,977,"WeylCharacterFormula"]],
   [[97,112,"MultiplicityOrbitalIntegral"],[142,177,"MultiplicityOrbitalIntegral"],[218,244,"MultiplicityOrbitalIntegral"],[99,114,"KernelFixes"],[254,288,"MultiplicityOrbitalIntegral"],[289,300,"MultiplicityOrbitalIntegral"],[476,492,"PsiKTypes"]],
   [[338,377,"MultiplicityOrbitalIntegral"],[379,415,"MultiplicityOrbitalIntegral"],[295,303,"SquareIntegrability"],[427,438,"TotalMass"],[487,509,"FormalDegree"]],
   [[418,447,"WeylCharacterFormula"],[686,713,"MultiplicityOrbitalIntegral"],[747,777,"MultiplicityOrbitalIntegral"],[420,428,"MultiplicityOrbitalIntegral"],[600,628,"MultiplicityOrbitalIntegral"],[843,901,"MultiplicityOrbitalIntegral"]],
   [[207,211,"OpenOrbitIntegral"],[228,252,"OpenOrbitIntegral"],[300,319,"OpenOrbitIntegral"],[387,414,"OpenOrbitIntegral"],[415,426,"OpenOrbitIntegral"],[524,537,"FlagDensities"]],
   [[447,485,"OpenOrbitIntegral"],[494,520,"OpenOrbitIntegral"],[97,108,"OpenOrbitIntegral"],[154,169,"OpenOrbitIntegral"],[523,559,"OpenOrbitIntegral"],[574,615,"OpenOrbitIntegral"],[616,628,"OpenOrbitIntegral"]],
   [[299,310,"FormalDegree"],[144,181,"WeylCharacterFormula"],[53,62,"FormalDegree"],[90,119,"FormalDegree"],[342,361,"FormalDegree"]],
   [[329,333,"MultiplicityOrbitalIntegral"],[209,219,"FormalDegree"],[224,243,"FormalDegree"],[127,158,"FormalDegree"],[159,179,"FormalDegree"],[276,287,"FormalDegree"]],
   [[183,202,"FormalDegree"],[397,435,"FormalDegree"],[436,467,"FormalDegree"],[468,479,"FormalDegree"],[91,107,"SpanningTheorem"],[346,355,"FillingData"]],
   [[521,555,"FormalDegree"],[66,81,"FormalDegree"],[556,568,"FormalDegree"],[583,590,"FormalDegree"],[581,602,"TraceComparison"]],
   [[521,525,"FormalDegree"],[657,681,"TraceComparison"],[688,705,"TraceComparison"]],
   [[62,89,"Convergence"],[52,79,"OrbitalUnfolding"],[242,273,"OrbitalUnfolding"],[302,324,"OrbitalUnfolding"],[337,356,"OrbitalUnfolding"]],
   [[109,145,"KernelBound"],[166,178,"KernelBound"],[206,247,"KernelBound"],[249,271,"KernelBound"],[284,302,"KernelBound"],[308,348,"KernelBound"],[427,438,"TotalMass"]],
   [[47,53,"Convergence"],[220,235,"Convergence"],[301,341,"Convergence"],[184,190,"IsotropicStabiliser"],[192,224,"IsotropicStabiliser"],[346,365,"Convergence"],[385,425,"Convergence"],[435,476,"Convergence"]],
   [[109,129,"ReduciblePolynomials"],[159,183,"ReduciblePolynomials"],[211,241,"TestFunction"],[228,244,"ReduciblePolynomials"],[38,53,"ReduciblePolynomials"]],
   [[309,325,"CoprimeFactors"],[329,369,"CoprimeFactors"],[121,131,"Eigenvalues"],[405,419,"CoprimeFactors"],[500,524,"CoprimeFactors"]],
   [[185,202,"ReduciblePolynomials"],[331,343,"FibreIntegral"],[358,366,"FibreIntegral"],[567,582,"FibreIntegral"],[666,676,"CoprimeFactors"],[652,662,"CoprimeFactors"],[720,751,"CoprimeFactors"],[761,808,"CoprimeFactors"],[244,254,"ReduciblePolynomials"]],
   [[111,136,"OrbitalUnfolding"],[142,156,"OrbitalUnfolding"],[181,189,"OrbitalUnfolding"],[363,402,"OrbitalUnfolding"],[403,426,"OrbitalUnfolding"]],
   [[746,761,"Eigenvalues"],[179,211,"TraceComparison"],[212,221,"TraceComparison"],[477,496,"OrbitalUnfolding"],[560,584,"OrbitalUnfolding"],[623,645,"OrbitalUnfolding"],[127,173,"TraceComparison"],[227,241,"TraceComparison"]],
   [[64,87,"ChangingSigns"],[97,128,"ChangingSigns"],[169,190,"ChangingSigns"],[281,307,"TraceComparison"],[538,564,"TraceComparison"]],
   [[254,285,"ChangingSigns"],[334,371,"ChangingSigns"],[377,405,"ChangingSigns"],[426,452,"TraceComparison"],[455,465,"TraceComparison"],[316,336,"TraceComparison"],[355,382,"TraceComparison"],[383,418,"TraceComparison"],[259,275,"TraceComparison"],[472,494,"TraceComparison"]],
   [[764,785,"Eigenvalues"],[532,575,"TraceComparison"],[556,568,"FormalDegree"],[581,602,"TraceComparison"],[610,653,"TraceComparison"]],
   [[657,681,"TraceComparison"],[682,687,"TraceComparison"],[688,700,"TraceComparison"],[701,708,"TraceComparison"],[85,110,"CuspidalComparison"],[249,266,"EqualMultiplicities"]],
   [[657,681,"TraceComparison"],[60,84,"CuspidalComparison"],[369,383,"EqualMultiplicities"]],
   [[396,443,"HeckeEigenforms"],[30,56,"CuspidalComparison"],[83,101,"LevelAlgebra"],[73,111,"LevelCut"],[121,146,"LevelCut"],[236,268,"LevelCut"],[269,290,"LevelCut"],[367,375,"LevelCut"]],
   [[149,161,"LineStabiliser"],[257,289,"LineCount"],[308,324,"LineCount"],[803,847,"LineStabiliser"],[69,78,"OffPlace"],[99,116,"OffPlace"],[124,145,"OffPlace"],[343,362,"LevelCut"],[85,110,"CuspidalComparison"]],
   [[273,306,"LineStabiliser"],[323,331,"LineStabiliser"],[469,495,"LineStabiliser"],[574,633,"LineStabiliser"],[634,665,"LineStabiliser"],[132,156,"LineCount"],[202,246,"LineCount"],[723,745,"LineStabiliser"]],
   [[666,691,"LineStabiliser"],[693,716,"LineStabiliser"],[311,337,"LevelCut"],[206,241,"LineDeterminant"],[251,277,"LineDeterminant"],[185,198,"LineDeterminant"],[280,316,"LineDeterminant"]],
   [[43,65,"LineDeterminant"],[67,90,"LineDeterminant"],[93,101,"LineDeterminant"],[129,140,"LineDeterminant"],[150,184,"LineDeterminant"],[318,339,"LineDeterminant"]],
   [[341,361,"LineDeterminant"],[367,380,"LevelCut"],[60,84,"CuspidalComparison"]],
   [[31,47,"IdempotentRadical"],[66,93,"IdempotentRadical"],[103,121,"IdempotentRadical"],[133,147,"IdempotentRadical"],[172,184,"IdempotentRadical"],[129,140,"TestFunction"],[146,194,"TestFunction"],[195,209,"TestFunction"]],
   [[183,203,"LabelCharacters"],[236,272,"LabelCharacters"],[280,301,"LabelCharacters"],[354,385,"LabelCharacters"],[602,612,"LabelCharacters"]],
   [[488,521,"LabelCharacters"],[52,64,"EqualMultiplicities"],[44,64,"CuspidalType"],[96,111,"CuspidalType"],[120,156,"CuspidalType"],[171,213,"CuspidalType"],[240,269,"CuspidalType"],[389,417,"HeckeEigensystems"],[211,225,"EqualMultiplicities"],[245,275,"EqualMultiplicities"]],
   [[162,203,"HeckeEigensystems"],[231,270,"HeckeEigensystems"],[271,292,"HeckeEigensystems"],[431,442,"HeckeEigensystems"],[459,487,"HeckeEigensystems"],[76,104,"HeckeEigenforms"],[222,253,"HeckeEigenforms"],[302,317,"HeckeEigenforms"]],
   [[306,336,"HeckeEigensystems"],[347,367,"EqualMultiplicities"],[369,394,"EqualMultiplicities"],[396,402,"EqualMultiplicities"],[339,354,"FitTwistsExist"]],
   [[66,109,"EqualMultiplicities"],[121,142,"EqualMultiplicities"],[168,184,"EqualMultiplicities"],[185,204,"EqualMultiplicities"],[300,314,"EqualMultiplicities"],[319,329,"EqualMultiplicities"]],
   [[270,292,"EqualMultiplicities"],[331,344,"EqualMultiplicities"],[404,408,"EqualMultiplicities"],[97,107,"SpanningTheorem"],[122,137,"NormOfChain"]],
   [[396,402,"EqualMultiplicities"],[339,354,"FitTwistsExist"],[480,491,"RowsFromEigensystems"],[492,508,"RowsFromEigensystems"],[509,520,"RowsFromEigensystems"],[523,546,"RowsFromEigensystems"]],
   [[194,204,"Defs"],[58,75,"AttachedRepresentations"],[465,477,"AllRanks"],[512,522,"RowsFromEigensystems"],[547,555,"RowsFromEigensystems"]],
   [[630,638,"SelmerHypotheses"],[103,107,"LabelCompatibility"],[108,112,"LocalConditions"],[290,300,"SelmerHypotheses"],[347,368,"AttachedRepresentations"],[461,484,"AttachedRepresentations"],[641,700,"AttachedRepresentations"]],
   [[576,602,"SelmerHypotheses"],[81,113,"AttachedRepresentations"],[284,323,"RowsAndColumnsFromLabels"],[330,344,"RowsAndColumnsFromLabels"],[362,397,"RowsAndColumnsFromLabels"],[561,598,"LabelCharacters"],[468,502,"RowsAndColumnsFromLabels"],[510,532,"RowsAndColumnsFromLabels"],[548,582,"RowsAndColumnsFromLabels"],[583,610,"RowsAndColumnsFromLabels"]],
   [[562,594,"AttachedRepresentations"],[268,290,"RowsFromEigensystems"],[443,458,"RowsFromEigensystems"],[73,105,"RowsFromEigensystems"],[123,143,"RowsFromEigensystems"],[149,175,"RowsFromEigensystems"],[420,461,"SelmerHypotheses"]],
   [[246,254,"RowsFromEigensystems"],[301,320,"RowsFromEigensystems"],[321,326,"RowsFromEigensystems"],[362,380,"RowsFromEigensystems"]],
   [[117,134,"SelmerHypotheses"],[530,566,"SelmerHypotheses"],[340,360,"RowsFromEigensystems"],[206,234,"Defs"],[300,318,"Defs"],[408,435,"RowsFromEigensystems"],[609,614,"SelmerHypotheses"]],
   [[616,628,"SelmerHypotheses"],[391,409,"RowsFromEigensystems"],[480,490,"RowsFromEigensystems"],[313,338,"SelmerHypotheses"],[360,399,"SelmerHypotheses"],[482,496,"FitTwistsExist"],[415,434,"FitTwistsExist"]],
   [[480,490,"RowsFromEigensystems"],[265,313,"FitTwistsExist"],[377,403,"FitTwistsExist"],[482,511,"FitTwistsExist"]],
   [[165,210,"BaseLevelOfLabel"],[517,561,"BaseLevelOfLabel"],[589,604,"BaseLevelOfLabel"],[614,641,"BaseLevelOfLabel"]],
   [[105,158,"SelmerData"],[188,210,"SelmerData"],[234,250,"SelmerData"],[537,562,"SelmerData"]],
   [[165,179,"SelmerData"],[105,128,"MainSummands"],[155,179,"MainSummands"],[237,255,"MainSummands"],[262,280,"MainSummands"],[294,352,"MainSummands"],[304,326,"TwistingTheorem"]],
   [[71,98,"AuxiliaryPrimes"],[317,332,"AuxiliaryPrimes"],[429,457,"AuxiliaryPrimes"],[474,482,"AuxiliaryPrimes"],[234,246,"SelmerData"],[319,350,"SelmerData"]],
   [[62,78,"ClassSums"],[142,152,"ClassSums"],[311,330,"ClassSums"],[369,378,"ClassSums"],[437,450,"ClassSums"],[274,295,"LValueSystems"]],
   [[173,201,"StickelbergerSystems"],[222,258,"StickelbergerSystems"],[296,315,"StickelbergerSystems"],[185,205,"LValueSystems"],[255,277,"LValueSystems"],[312,337,"LValueSystems"],[369,406,"LValueSystems"]],
   [[46,67,"RootsOfUnity"],[97,116,"RootsOfUnity"],[207,225,"RootsOfUnity"],[300,326,"RootsOfUnity"],[376,400,"RootsOfUnity"],[474,510,"RootsOfUnity"]],
   [[370,383,"TwistingTheorem"],[398,420,"TwistingTheorem"],[392,416,"GeneralTheorem"],[421,450,"TwistingTheorem"],[391,403,"FitTwistsExist"]],
   [[51,61,"FitTwistsExist"],[158,181,"FitTwistsExist"],[232,258,"FitTwistsExist"],[415,434,"FitTwistsExist"],[475,512,"FitTwistsExist"],[517,535,"FitTwistsExist"],[135,151,"LongForms"]],
   [[147,174,"TameSelmerCocycles"],[186,228,"TameSelmerCocycles"],[262,291,"TameSelmerCocycles"],[285,324,"Count"]],
   [[262,289,"SelmerLevels"],[319,332,"SelmerLevels"],[580,598,"SelmerLevels"],[838,862,"SplitPrimeReciprocity"]],
   [[55,76,"SplitPrimeReciprocity"],[538,567,"SplitPrimeReciprocity"],[619,652,"SplitPrimeReciprocity"],[772,800,"SplitPrimeReciprocity"],[912,935,"SplitPrimeReciprocity"]],
   [[98,124,"SplitPrimeReciprocity"],[238,259,"SplitPrimeReciprocity"],[339,373,"CocycleCounts"],[606,642,"CocycleCounts"],[707,732,"CocycleCounts"]],
   [[52,89,"SelmerRelations"],[90,116,"SelmerRelations"],[440,482,"SelmerRelations"],[595,610,"Relations"]],
   [[346,371,"SelmerRelations"],[116,141,"Relations"],[256,278,"Relations"],[469,496,"Relations"],[584,618,"Relations"]],
   [[59,82,"RelationsModL"],[155,179,"RelationsModL"],[444,470,"RelationsModL"],[56,74,"EvenClasses"],[93,114,"EvenClasses"],[227,262,"EvenClasses"]],
   [[160,202,"Count"],[205,234,"Count"],[327,360,"Count"],[362,402,"Count"],[478,510,"Count"],[526,555,"Count"]],
   [[230,254,"Mirror"],[256,272,"Mirror"],[351,393,"Mirror"],[416,460,"Mirror"],[469,496,"Mirror"],[551,577,"Mirror"]],
   [[311,350,"Mirror"],[587,630,"Mirror"],[631,658,"Mirror"],[667,701,"Mirror"],[526,543,"Count"],[454,468,"Descent"]],
   [[127,155,"SelmerModules"],[256,302,"OneSystem"],[306,347,"OneSystem"],[407,434,"OneSystem"]],
   [[75,102,"SharpMinors"],[177,204,"SharpMinors"],[235,273,"SharpMinors"],[439,469,"OneSystem"]],
   [[90,121,"BlockFittingBound"],[129,156,"BlockFittingBound"],[115,142,"DivisibleSelmerModules"],[65,79,"Line"],[81,94,"Line"]],
   [[79,121,"FittingIdealsAndLengths"],[516,547,"FittingIdealsAndLengths"],[678,716,"FittingIdealsAndLengths"],[32,56,"BlockFittingBound"],[71,82,"BlockFittingBound"]],
   [[137,161,"Descent"],[165,209,"Descent"],[454,468,"Descent"],[481,505,"Descent"]],
   [[67,98,"Descent"],[345,370,"Descent"],[419,451,"Descent"],[527,570,"Descent"],[623,650,"Descent"],[672,701,"Descent"]],
   [[10,33,"Untied"],[378,430,"Untied"],[505,534,"Untied"],[535,565,"Untied"],[291,329,"Line"]],
   [[347,384,"GaussValuation"],[46,85,"CoefficientInclusion"],[195,227,"Line"],[387,434,"Line"]],
   [[317,336,"StickelbergerLine"],[372,405,"StickelbergerLine"],[407,449,"StickelbergerLine"],[452,482,"StickelbergerLine"],[483,534,"StickelbergerLine"]],
   [[7,25,"Stickelberger"],[139,169,"Stickelberger"],[202,238,"Stickelberger"],[243,262,"Stickelberger"],[336,373,"Stickelberger"]],
   [[385,413,"GaussValuation"],[475,505,"GaussValuation"],[325,365,"GeneralTheorem"],[425,449,"GeneralTheorem"]],
   [[491,498,"Line"],[503,558,"Line"],[646,684,"Line"],[149,177,"GeneralTheorem"],[197,220,"GeneralTheorem"],[292,316,"GeneralTheorem"],[392,452,"GeneralTheorem"],[417,439,"TwistingTheorem"]],
   [[415,434,"FitTwistsExist"],[7,24,"AuxiliaryPrimeTie"],[1321,1333,"DenominatorBound"]],
   [[284,323,"HeckeStrings"],[326,345,"HeckeStrings"],[346,375,"HeckeStrings"],[456,493,"HeckeStrings"],[265,281,"DenominatorBound"]],
   [[54,78,"OnePrime"],[508,535,"OnePrime"],[606,632,"OnePrime"],[759,769,"OnePrime"],[812,833,"OnePrime"]],
   [[305,330,"TiedTraces"],[333,373,"TiedTraces"],[495,523,"TiedTraces"],[554,574,"TiedTraces"],[748,766,"TiedTraces"]],
   [[250,292,"OnePrime"],[416,430,"TiedTraces"],[130,151,"AuxiliaryPrimeTie"],[248,279,"AuxiliaryPrimeTie"]],
   [[232,252,"FittingBlock"],[294,309,"FittingBlock"],[449,484,"AuxiliaryPrimeTie"],[495,532,"AuxiliaryPrimeTie"],[641,679,"AuxiliaryPrimeTie"],[622,649,"DenominatorBound"]],
   [[680,704,"FittingIdealsAndLengths"],[46,56,"FittingBlock"],[107,136,"FittingBlock"],[137,161,"FittingBlock"]],
   [[444,466,"RelationsModL"],[218,245,"KummerMaps"],[460,486,"KummerMaps"],[785,821,"KummerMaps"],[825,862,"KummerMaps"]],
   [[153,175,"TrianglePrimes"],[201,240,"TrianglePrimes"],[274,316,"TrianglePrimes"],[359,392,"TrianglePrimes"],[417,467,"TrianglePrimes"]],
   [[93,123,"EvenClasses"],[588,621,"KummerMaps"],[692,718,"KummerMaps"],[551,601,"TrianglePrimes"],[643,683,"TrianglePrimes"],[684,705,"TrianglePrimes"],[329,369,"DenominatorBound"]],
   [[415,434,"FitTwistsExist"],[1246,1258,"DenominatorBound"],[124,144,"TraceRelations"]],
   [[85,143,"LocalConditions"],[507,527,"LocalConditions"],[87,156,"LocalLattices"],[203,262,"LocalLattices"]],
   [[359,382,"Basic"],[385,437,"Basic"],[192,231,"TateDualBound"]],
   [[511,545,"Basic"],[112,182,"TateDualBound"],[245,272,"TateDualBound"],[76,92,"CrystallineCocycles"],[135,174,"CrystallineCocycles"]],
   [[85,126,"Basic"],[252,289,"Basic"],[57,98,"CrystallineDefect"],[217,287,"CrystallineDefect"],[571,619,"CrystallineCocycles"],[487,536,"CrystallineDefect"]],
   [[647,667,"CrystallineDefect"],[673,692,"TraceRelations"],[717,759,"TraceRelations"],[770,825,"TraceRelations"]],
   [[281,307,"ReciprocityComponentBounds"],[430,459,"ReciprocityComponentBounds"],[676,711,"ReciprocityComponentBounds"],[1035,1072,"ReciprocityComponentBounds"],[1104,1164,"ReciprocityComponentBounds"]],
   [[12,24,"OddSha"],[317,347,"OddSha"],[414,438,"OddSha"],[571,612,"OddSha"],[645,676,"OddSha"]],
   [[62,120,"TateTwistCocycles"],[122,162,"TateTwistCocycles"],[166,216,"TateTwistCocycles"],[232,296,"TateTwistCocycles"]],
   [[171,186,"RibetMatrices"],[539,560,"RibetMatrices"],[564,604,"RibetMatrices"],[811,846,"RibetMatrices"],[933,991,"RibetMatrices"]],
   [[39,83,"RibetMethod"],[91,118,"RibetMethod"],[155,206,"RibetMethod"],[216,257,"RibetMethod"],[480,548,"RibetMethod"]],
   [[839,846,"RibetMatrices"],[218,269,"RibetLemma"],[551,595,"RibetLemma"],[622,661,"RibetLemma"],[662,679,"RibetLemma"]],
   [[402,458,"TraceRelations"],[99,130,"TraceRelations"],[470,495,"RibetLemma"],[214,263,"RibetElement"],[289,353,"RibetElement"]],
   [[146,172,"DenominatorBound"],[391,445,"DenominatorBound"],[567,583,"DenominatorBound"]],
   [[217,255,"DenominatorBound"],[297,338,"DenominatorBound"],[584,597,"DenominatorBound"],[611,640,"DenominatorBound"]],
   [[648,679,"DenominatorBound"],[692,737,"DenominatorBound"],[857,909,"DenominatorBound"],[911,936,"DenominatorBound"],[1090,1108,"DenominatorBound"]],
   [[742,770,"DenominatorBound"],[1030,1089,"DenominatorBound"],[1114,1143,"DenominatorBound"],[1156,1215,"DenominatorBound"]],
   [[124,144,"TraceRelations"],[1219,1244,"DenominatorBound"],[1246,1305,"DenominatorBound"],[1321,1331,"DenominatorBound"],[415,434,"FitTwistsExist"],[436,464,"FitTwistsExist"],[500,512,"FitTwistsExist"]],
   [[150,178,"TateDualBound"],[179,185,"CupProductBound"],[215,224,"CupOrthogonalityBounds"]],
   [[178,218,"FrameTheorem"],[460,513,"FrameTheorem"],[684,738,"FrameTheorem"],[440,456,"HodgeExpansion"],[942,964,"FrameTheorem"]],
   [[324,339,"ExponentLattices"],[929,948,"ExponentLattices"],[1001,1037,"ExponentLattices"],[329,352,"HodgeExpansion"]],
   [[38,82,"MatrixNormBounds"],[599,646,"HodgeExpansion"],[708,757,"HodgeExpansion"],[273,309,"FewLowJumps"]],
   [[70,78,"ExponentLattices"],[169,198,"ExponentLattices"],[1081,1123,"ExponentLattices"],[1152,1181,"ExponentLattices"],[733,755,"SidePoints"]],
   [[61,104,"CupProductBound"],[610,638,"CupProductBound"],[671,694,"CupProductBound"],[1130,1165,"CupProductBound"],[575,596,"SidePoints"]],
   [[143,177,"CupProductBound"],[187,209,"CupProductBound"],[304,352,"CupProductBound"]],
   [[212,273,"CupProductBound"],[353,403,"CupProductBound"],[412,454,"CupProductBound"],[454,487,"CupProductBound"]],
   [[540,566,"HodgeExpansion"],[261,292,"SidePoints"],[124,174,"SafeMoves"],[349,385,"SafeMoves"]],
   [[320,371,"SidePoints"],[230,249,"SafeMoves"],[413,462,"SafeMoves"],[525,559,"SafeMoves"],[582,639,"SafeMoves"]],
   [[691,699,"FrameTheorem"],[209,248,"LongGap"],[283,314,"LongGap"],[375,425,"LongGap"],[426,467,"LongGap"]],
   [[56,83,"TameCharts"],[228,263,"TameCharts"],[265,300,"TameCharts"],[380,427,"TameCharts"],[573,606,"TameCharts"],[532,598,"CupOrthogonalityBounds"]],
   [[75,114,"CutExponentBounds"],[751,774,"CutExponentBounds"],[774,790,"CutExponentBounds"],[805,845,"CutExponentBounds"],[393,423,"CupOrthogonalityBounds"]],
   [[136,164,"CutExponentBounds"],[603,657,"CutExponentBounds"],[933,959,"CutExponentBounds"],[991,1022,"CutExponentBounds"],[379,391,"CupOrthogonalityBounds"]],
   [[48,74,"SidePoints"],[69,81,"DeepPoints"],[164,189,"DeepPoints"],[320,346,"DeepPoints"],[233,266,"CupOrthogonalityBounds"]],
   [[273,309,"FewLowJumps"],[318,353,"FewLowJumps"],[579,597,"FewLowJumps"],[224,255,"IntegralPowerSeries"],[658,696,"FewLowJumps"],[945,975,"FewLowJumps"]],
   [[81,108,"CupOrthogonalityBounds"],[118,128,"CupOrthogonalityBounds"],[215,224,"CupOrthogonalityBounds"],[287,329,"CupOrthogonalityBounds"],[351,370,"CupOrthogonalityBounds"],[379,423,"CupOrthogonalityBounds"],[532,553,"CupOrthogonalityBounds"]],
   [[371,413,"CrystallineCocycles"],[425,450,"CrystallineCocycles"],[515,545,"CrystallineCocycles"],[612,647,"CrystallineCocycles"],[487,513,"CrystallineDefect"],[318,324,"RibetElement"],[1246,1259,"DenominatorBound"]],
   [[690,734,"FrameTheorem"],[439,461,"TateSen"],[458,495,"RadiusLemma"],[308,347,"LongGap"]],
   [[380,405,"AxTheorem"],[419,451,"AxTheorem"],[477,513,"AxTheorem"],[515,533,"AxTheorem"]],
   [[136,183,"Ainf"],[607,652,"Ainf"],[745,765,"Ainf"],[861,895,"Ainf"]],
   [[54,105,"CrystallineRings"],[128,152,"CrystallineRings"],[891,949,"CrystallineRings"],[1019,1058,"CrystallineRings"],[1059,1089,"CrystallineRings"]],
   [[68,99,"DeRhamPeriods"],[150,209,"DeRhamPeriods"],[312,331,"DeRhamPeriods"],[396,441,"DeRhamPeriods"]],
   [[181,214,"TateSen"],[215,246,"TateSen"],[247,285,"TateSen"],[418,431,"TateSen"],[500,549,"TateSen"]],
   [[74,96,"HodgeTateForms"],[107,151,"HodgeTateForms"],[152,179,"HodgeTateForms"],[247,263,"TateSen"]],
   [[80,95,"HodgeTateJumps"],[211,231,"HodgeTateJumps"],[245,288,"HodgeTateJumps"],[344,390,"TateSen"],[401,448,"HodgeTateJumps"],[583,605,"HodgeTateJumps"],[647,655,"HodgeTateJumps"]],
   [[108,128,"Charts"],[319,340,"Charts"],[569,602,"Charts"],[636,659,"Charts"],[670,701,"Charts"]],
   [[89,102,"Bicommutant"],[186,217,"Bicommutant"],[265,283,"Bicommutant"],[323,340,"Bicommutant"],[369,408,"Bicommutant"]],
   [[263,295,"KummerChartExistence"],[303,319,"KummerChartExistence"],[207,256,"KummerChartExistence"],[338,365,"KummerChartExistence"],[438,452,"KummerChartExistence"],[251,273,"CupProductBound"]],
   [[299,315,"ArtinSchreierSequence"],[337,364,"ArtinSchreierSequence"],[415,466,"ArtinSchreierSequence"],[496,515,"ArtinSchreierSequence"],[345,384,"CupProductBound"]],
   [[47,72,"FixedRatios"],[87,109,"FixedRatios"],[242,258,"FixedRatios"],[331,372,"FixedRatios"],[390,399,"FixedRatios"]],
   [[157,177,"Regularity"],[214,249,"Regularity"],[354,381,"Regularity"],[727,763,"Regularity"]],
   [[200,213,"PeriodMatrixBasis"],[723,751,"PeriodMatrixBasis"],[700,709,"PeriodMatrixBasis"],[792,825,"PeriodMatrixBasis"],[841,864,"PeriodMatrixBasis"],[954,989,"PeriodMatrixBasis"]],
   [[319,334,"PeriodMatrixBasis"],[475,499,"PeriodMatrixBasis"],[500,522,"PeriodMatrixBasis"],[523,543,"PeriodMatrixBasis"],[624,640,"PeriodMatrixBasis"],[641,663,"PeriodMatrixBasis"]],
   [[74,107,"PeriodMatrixFrame"],[171,201,"PeriodMatrixFrame"],[202,248,"PeriodMatrixFrame"],[426,440,"PeriodMatrixFrame"],[452,488,"PeriodMatrixFrame"]],
   [[89,119,"KummerChartDeRham"],[120,150,"KummerChartDeRham"],[157,176,"KummerChartDeRham"],[247,257,"KummerChartDeRham"],[291,319,"KummerChartDeRham"],[374,405,"KummerChartDeRham"],[445,471,"KummerChartDeRham"]],
   [[219,236,"RadiusLemma"],[179,205,"RadiusLemma"],[237,260,"RadiusLemma"],[261,283,"RadiusLemma"],[376,400,"RadiusLemma"],[347,370,"RadiusLemma"],[508,531,"RadiusLemma"],[458,482,"RadiusLemma"],[483,511,"RadiusLemma"]],
   [[130,155,"Modules"],[293,306,"Modules"],[440,456,"Modules"],[472,496,"Modules"],[622,645,"Modules"]],
   [[173,188,"Modules"],[234,266,"Modules"],[268,279,"Modules"],[308,327,"Modules"],[648,681,"Modules"],[689,719,"Modules"],[709,735,"Modules"]],
   [[197,228,"FrameTheorem"],[560,597,"FrameTheorem"],[684,729,"FrameTheorem"],[308,346,"LongGap"],[345,384,"CupProductBound"],[621,647,"CrystallineCocycles"]],
   [[780,802,"CrystallineDuality"],[153,176,"TateDualBound"]],
   [[67,104,"ContinuousCocycles"],[653,721,"ContinuousCocycles"]],
   [[68,99,"GaloisDefs"],[198,228,"ProfiniteGalois"],[251,269,"ProfiniteGalois"],[75,93,"ValuationSubrings"],[609,628,"ValuationSubrings"]],
   [[114,147,"DecompositionCyclotomic"],[210,229,"DecompositionCyclotomic"],[101,110,"LocalFields"],[179,193,"TameInertia"],[316,327,"TameInertia"],[447,470,"TameInertia"]],
   [[134,152,"DecompositionCompletion"],[587,606,"DecompositionCompletion"],[422,445,"LocalFields"],[664,670,"CrystallineDuality"]],
   [[105,116,"ProfiniteCharacters"],[167,179,"ProfiniteCharacters"],[650,687,"LocalFields"]],
   [[152,175,"ShapiroCorestriction"],[206,223,"ShapiroCorestriction"],[257,260,"ShapiroCorestriction"],[306,313,"ShapiroCorestriction"],[250,273,"CupProductBound"]],
   [[177,212,"ContinuousCocycles"],[226,258,"ContinuousCocycles"],[213,260,"KummerCyclicClasses"],[356,380,"KummerCyclicClasses"]],
   [[384,418,"KummerCyclicClasses"],[675,695,"KummerCyclicClasses"],[705,739,"KummerCyclicClasses"],[638,669,"KummerCyclicClasses"]],
   [[47,60,"TateIndexFormula"],[324,374,"TateIndexFormula"],[387,406,"TateIndexFormula"],[426,464,"TateIndexFormula"]],
   [[155,170,"KummerFiniteness"],[288,320,"KummerFiniteness"],[349,364,"KummerFiniteness"]],
   [[155,176,"InvariantMap"],[273,304,"InvariantMap"],[310,351,"InvariantMap"],[109,151,"InvariantMap"]],
   [[164,190,"CartanMap"],[211,224,"CartanMap"],[584,601,"CartanMap"],[228,239,"DualityInequality"]],
   [[144,163,"DualityInequality"],[183,210,"DualityInequality"],[219,250,"DualityInequality"],[254,298,"DualityInequality"],[304,312,"DualityInequality"]],
   [[95,118,"Basic"],[150,172,"Basic"],[90,114,"BlochKato"],[119,143,"CrystallineDuality"]],
   [[67,89,"Defs"],[107,116,"Defs"],[161,171,"Defs"],[205,219,"Defs"],[295,310,"Defs"]],
   [[115,129,"BlochKato"],[311,330,"BlochKato"],[433,472,"BlochKato"],[475,516,"BlochKato"]],
   [[701,722,"BlochKato"],[740,774,"BlochKato"],[775,795,"BlochKato"],[583,600,"BlochKato"]],
   [[278,281,"CrystallineDuality"],[448,483,"CrystallineDuality"],[492,511,"CrystallineDuality"],[644,661,"CrystallineDuality"]],
   [[804,844,"BlochKato"],[573,614,"CrystallineDuality"],[615,643,"CrystallineDuality"],[729,768,"CrystallineDuality"]],
   [[320,350,"DualityInequality"],[351,371,"DualityInequality"],[754,779,"CrystallineDuality"],[92,139,"DualityInequality"]],
   [[177,193,"CrystallineDuality"],[558,565,"CrystallineDuality"],[803,828,"CrystallineDuality"],[829,851,"CrystallineDuality"],[153,176,"TateDualBound"],[244,272,"TateDualBound"]],
   [[747,767,"Lib/ClassField/Grunwald.lean"],[928,934,"Lib/ClassField/Grunwald.lean"],[62,76,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"]],
   [[62,103,"Lib/ClassField/Places/Ideles.lean"],[146,161,"Lib/ClassField/Places/Ideles.lean"],[192,201,"Lib/ClassField/Places/Ideles.lean"],[443,486,"Lib/Adelic/Adeles/StrongApproximation.lean"]],
   [[276,295,"Lib/General/Measure/HaarModulus.lean"],[359,378,"Lib/General/Measure/HaarModulus.lean"],[122,134,"Lib/Adelic/Adeles/IdeleModulus.lean"],[246,268,"Lib/Adelic/Adeles/IdeleModulus.lean"],[582,596,"Lib/Adelic/Adeles/IdeleModulus.lean"]],
   [[309,346,"Lib/ClassField/Places/Ideles.lean"],[376,393,"Lib/ClassField/Places/Ideles.lean"],[133,171,"Lib/General/NumberTheory/SUnitsAndClassNumber.lean"],[188,200,"Lib/ClassField/Grunwald.lean"]],
   [[164,184,"Lib/ClassField/Local/ArtinMap.lean"],[263,276,"Lib/ClassField/Local/ArtinMap.lean"],[594,600,"Lib/ClassField/Local/ArtinMap.lean"],[626,649,"Lib/ClassField/Local/ArtinMap.lean"],[770,799,"Lib/ClassField/Local/ArtinMap.lean"],[163,180,"Lib/ClassField/Global/ArtinMap.lean"],[300,315,"Lib/ClassField/Local/ArtinMap.lean"]],
   [[114,149,"Lib/ClassField/Local/ArtinMap.lean"],[193,215,"Lib/ClassField/Global/ArtinMap.lean"],[218,246,"Lib/ClassField/Global/ArtinMap.lean"],[247,275,"Lib/ClassField/Global/ArtinMap.lean"]],
   [[216,242,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[257,293,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[294,352,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[590,596,"Lib/Adelic/Adeles/IdeleModulus.lean"]],
   [[570,589,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[602,622,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[653,690,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[697,730,"Lib/ClassField/Global/AlbertBrauerHasseNoether.lean"],[387,401,"Lib/ClassField/GaloisCohomology/TateIndexFormula.lean"]],
   [[179,191,"Lib/ClassField/Global/ArtinReciprocity.lean"],[309,332,"Lib/ClassField/Global/ArtinReciprocity.lean"],[367,392,"Lib/ClassField/Global/ArtinReciprocity.lean"],[453,516,"Lib/ClassField/Global/ArtinReciprocity.lean"],[521,536,"Lib/ClassField/Global/ArtinReciprocity.lean"]],
   [[44,84,"Lib/ClassField/Global/NormTheorems.lean"],[134,155,"Lib/ClassField/Global/NormTheorems.lean"],[162,214,"Lib/ClassField/Global/NormTheorems.lean"]],
   [[30,62,"Lib/ClassField/Global/Chebotarev.lean"],[63,106,"Lib/ClassField/Global/Chebotarev.lean"],[295,317,"Lib/GaloisRep/Main/Defs.lean"],[356,368,"New/Congruences/Selmer/AuxiliaryPrimes.lean"]],
   [[335,354,"Lib/ClassField/Global/ExistenceTheorem.lean"],[585,619,"Lib/ClassField/Global/ExistenceTheorem.lean"],[667,695,"Lib/ClassField/Global/ExistenceTheorem.lean"],[731,774,"Lib/ClassField/Global/ExistenceTheorem.lean"],[810,873,"Lib/ClassField/Global/ExistenceTheorem.lean"],[883,902,"Lib/ClassField/Global/ExistenceTheorem.lean"]],
   [[115,154,"Lib/ClassField/Grunwald.lean"],[177,200,"Lib/ClassField/Grunwald.lean"],[245,265,"Lib/ClassField/Grunwald.lean"]],
   [[85,112,"Lib/ClassField/Grunwald.lean"],[201,223,"Lib/ClassField/Grunwald.lean"],[224,265,"Lib/ClassField/Grunwald.lean"],[302,319,"Lib/ClassField/Global/ExistenceTheorem.lean"]],
   [[72,80,"Lib/ClassField/Local/ArtinMap.lean"],[781,797,"Lib/ClassField/Global/CMSplittingCharacters.lean"],[273,302,"Lib/ClassField/Grunwald.lean"],[814,833,"Lib/ClassField/Grunwald.lean"]],
   [[155,179,"Lib/General/NumberTheory/FrobeniusOrbits.lean"],[771,779,"Lib/ClassField/Grunwald.lean"],[834,851,"Lib/ClassField/Grunwald.lean"],[870,884,"Lib/ClassField/Grunwald.lean"],[143,162,"Lib/ClassField/Global/ArtinMap.lean"]],
   [[318,343,"Lib/ClassField/Grunwald.lean"],[38,64,"Lib/General/NumberTheory/CMFields.lean"],[445,465,"Lib/ClassField/Grunwald.lean"],[66,81,"Lib/ClassField/Global/ArtinMap.lean"],[883,915,"Lib/ClassField/Grunwald.lean"],[89,96,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"]],
   [[543,580,"Lib/ClassField/Global/CMSplittingCharacters.lean"],[583,601,"Lib/ClassField/Global/CMSplittingCharacters.lean"],[628,649,"Lib/ClassField/Global/CMSplittingCharacters.lean"],[690,714,"Lib/ClassField/Global/CMSplittingCharacters.lean"],[154,187,"Lib/Adelic/Adeles/LocalFactors.lean"],[418,430,"New/Derivatives/Field/WeilData.lean"]],
   [[115,134,"Lib/Adelic/Adeles/LocalFactors.lean"],[552,579,"Lib/ClassField/Grunwald.lean"],[616,651,"Lib/ClassField/Grunwald.lean"],[659,712,"Lib/ClassField/Grunwald.lean"],[713,739,"Lib/ClassField/Grunwald.lean"]],
   [[62,76,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"],[398,436,"Lib/ClassField/Grunwald.lean"],[473,502,"Lib/ClassField/Grunwald.lean"],[909,934,"Lib/ClassField/Grunwald.lean"],[295,306,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"],[381,405,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"],[381,401,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[576,590,"New/Congruences/FirstOrder/TiedTraces.lean"],[664,680,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[920,934,"Lib/ClassField/Grunwald.lean"]],
   [[60,80,"Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean"],[89,96,"Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean"],[763,779,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"]],
   [[457,476,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"],[701,722,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"],[935,957,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[398,426,"Lib/ClassField/Grunwald.lean"],[294,326,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"],[431,457,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"],[784,811,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"],[840,867,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"]],
   [[431,441,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"],[213,234,"Lib/GaloisRep/BaseChange/StepMatchingPairs.lean"],[470,492,"Lib/GaloisRep/BaseChange/StepMatchingPairs.lean"],[548,577,"Lib/GaloisRep/BaseChange/StepMatchingPairs.lean"],[629,641,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[134,154,"Lib/GaloisRep/BaseChange/GlobalRoot.lean"],[285,299,"Lib/GaloisRep/BaseChange/GlobalRoot.lean"],[516,537,"Lib/GaloisRep/BaseChange/GlobalRoot.lean"],[920,949,"Lib/GaloisRep/BaseChange/GlobalRoot.lean"],[508,529,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[375,397,"Lib/Adelic/Landherr.lean"],[438,458,"Lib/Adelic/Landherr.lean"],[536,568,"Lib/Adelic/Landherr.lean"],[857,883,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[340,358,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"],[127,146,"Lib/Shimura/TraceFormula/DefiniteTrace.lean"],[221,247,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[51,70,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"],[857,885,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"],[935,965,"Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean"]],
   [[209,221,"Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean"],[577,596,"Lib/General/LinearAlgebra/Eigenvalues.lean"],[800,843,"Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean"],[869,892,"Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean"]],
   [[55,73,"Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean"],[129,158,"Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean"],[317,355,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"],[537,553,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"],[673,693,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"]],
   [[201,219,"Lib/LocalGL/Iwahori/HeckeDegrees.lean"],[763,784,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"],[789,834,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"]],
   [[72,99,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[224,245,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[354,386,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[266,285,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[518,543,"Lib/LocalGL/Iwahori/SphericalExponents.lean"],[596,635,"Lib/LocalGL/Iwahori/SphericalExponents.lean"],[146,166,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[491,510,"Lib/LocalGL/Iwahori/HeckeDegrees.lean"],[584,614,"Lib/LocalGL/Iwahori/HeckeDegrees.lean"],[165,196,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[326,350,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[292,305,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[928,934,"Lib/ClassField/Grunwald.lean"],[378,397,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[246,264,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[396,423,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[308,319,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[424,441,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[452,483,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[111,136,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[368,389,"Lib/General/Algebra/LevelModulus.lean"]],
   [[512,526,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[537,564,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[574,606,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[607,654,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[664,694,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[696,730,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[512,528,"New/Congruences/FirstOrder/TiedTraces.lean"],[576,590,"New/Congruences/FirstOrder/TiedTraces.lean"]],
   [[548,572,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"],[515,536,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[574,606,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[320,339,"Lib/General/Algebra/LevelModulus.lean"],[342,353,"Lib/General/Algebra/LevelModulus.lean"],[111,136,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[336,365,"Lib/General/Algebra/LevelModulus.lean"],[368,390,"Lib/General/Algebra/LevelModulus.lean"],[465,482,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[251,273,"Lib/General/Algebra/LevelModulus.lean"],[240,252,"New/Derivatives/Sharpness/BoundAttained.lean"],[243,260,"Lib/General/LinearAlgebra/BlockEmbeddings.lean"],[286,309,"Lib/General/LinearAlgebra/BlockEmbeddings.lean"],[668,681,"New/Determinant/Norms/AdjointThetaLift.lean"]],
   [[126,149,"Lib/General/LinearAlgebra/HermiteForm.lean"],[237,250,"Lib/General/LinearAlgebra/HermiteForm.lean"],[162,175,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[380,402,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[756,790,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[139,151,"Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean"]],
   [[180,200,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[494,523,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[384,401,"Lib/LocalGL/Iwahori/QuadraticRelation.lean"]],
   [[207,232,"Lib/LocalGL/Iwahori/QuadraticRelation.lean"],[301,327,"Lib/LocalGL/Iwahori/QuadraticRelation.lean"],[340,374,"Lib/LocalGL/Iwahori/QuadraticRelation.lean"]],
   [[475,505,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[537,577,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[578,605,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[424,451,"Lib/LocalGL/Iwahori/SortedExponents.lean"]],
   [[205,217,"Lib/LocalGL/Iwahori/ParahoricStructure.lean"],[82,99,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[218,246,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[355,375,"Lib/LocalGL/Iwahori/SortedExponents.lean"]],
   [[278,313,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[376,395,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[396,421,"Lib/LocalGL/Iwahori/SortedExponents.lean"]],
   [[329,347,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[600,622,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[558,581,"Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean"]],
   [[679,704,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[843,863,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[887,916,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[321,339,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[55,83,"Lib/LocalGL/Shintani/CosetRootChoice.lean"],[174,202,"Lib/LocalGL/Shintani/CosetRootChoice.lean"],[80,100,"Lib/LocalGL/Shintani/CosetDescent.lean"],[195,216,"Lib/LocalGL/Shintani/CosetDescent.lean"]],
   [[350,383,"Lib/LocalGL/Shintani/CosetRootChoice.lean"],[399,418,"Lib/LocalGL/Shintani/CosetRootChoice.lean"],[474,503,"Lib/LocalGL/Shintani/CosetRootChoice.lean"]],
   [[380,402,"Lib/LocalGL/Shintani/CosetDescent.lean"],[768,806,"Lib/LocalGL/Shintani/CosetDescent.lean"],[614,637,"Lib/LocalGL/Shintani/LiftingGreenCharacters.lean"],[674,709,"Lib/LocalGL/Shintani/LiftingGreenCharacters.lean"],[262,280,"Lib/LocalGL/Shintani/CosetRootChoice.lean"]],
   [[713,744,"Lib/LocalGL/Shintani/LiftingGreenCharacters.lean"],[907,916,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[324,337,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[440,459,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[657,665,"New/Congruences/GaloisRepresentations/AttachedRepresentations.lean"],[75,101,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[105,112,"Lib/GaloisRep/Main/LocalConditions.lean"],[492,505,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[11,22,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"],[61,88,"Lib/General/Groups/CharacterTheory.lean"],[192,217,"Lib/General/Groups/CharacterTheory.lean"],[616,636,"Lib/General/Groups/CharacterTheory.lean"],[710,729,"Lib/General/Groups/CharacterTheory.lean"]],
   [[235,248,"Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean"],[126,142,"Lib/LocalGL/Green/HallAlgebra.lean"],[221,228,"Lib/LocalGL/Green/HallAlgebra.lean"],[351,362,"Lib/LocalGL/Green/HallAlgebra.lean"],[455,492,"Lib/LocalGL/Green/HallAlgebra.lean"]],
   [[521,542,"Lib/LocalGL/Green/HallAlgebra.lean"],[619,642,"Lib/LocalGL/Green/HallAlgebra.lean"],[802,821,"Lib/LocalGL/Green/HallAlgebra.lean"],[941,1000,"Lib/LocalGL/Green/HallAlgebra.lean"],[258,272,"Lib/LocalGL/Green/LabelCharacters.lean"]],
   [[524,554,"Lib/LocalGL/Green/HallAlgebra.lean"],[97,106,"Lib/LocalGL/Green/CuspidalFunctions.lean"],[144,166,"Lib/LocalGL/Green/CuspidalFunctions.lean"],[240,253,"Lib/LocalGL/Green/CuspidalFunctions.lean"]],
   [[163,193,"Lib/General/LinearAlgebra/MatrixPolynomials.lean"],[296,321,"Lib/LocalGL/Green/CuspidalFunctions.lean"],[322,367,"Lib/LocalGL/Green/CuspidalFunctions.lean"]],
   [[97,114,"Lib/LocalGL/Green/TauFunctions.lean"],[290,326,"Lib/LocalGL/Green/TauFunctions.lean"],[133,153,"Lib/LocalGL/Green/TauFunctions.lean"],[437,456,"Lib/LocalGL/Green/TauFunctions.lean"],[669,688,"Lib/LocalGL/Green/CuspidalFunctions.lean"],[506,535,"Lib/LocalGL/Green/TauFunctions.lean"],[248,272,"Lib/LocalGL/Green/LabelCharacters.lean"]],
   [[190,216,"Lib/LocalGL/Shintani/CosetRootChoice.lean"],[502,526,"Lib/GaloisRep/Hilbert90/TameActions.lean"],[562,579,"Lib/GaloisRep/Hilbert90/TameActions.lean"],[612,630,"Lib/GaloisRep/Hilbert90/TameActions.lean"],[637,698,"Lib/GaloisRep/Hilbert90/TameActions.lean"],[197,212,"Lib/General/LinearAlgebra/MatrixPolynomials.lean"],[196,209,"Lib/LocalGL/Shintani/CosetDescent.lean"]],
   [[49,73,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"],[169,192,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"],[244,266,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"],[294,337,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"]],
   [[650,686,"Lib/General/Groups/CharacterTheory.lean"],[687,730,"Lib/General/Groups/CharacterTheory.lean"],[342,378,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"],[379,398,"Lib/GaloisRep/BaseChange/ShintaniLift.lean"]],
   [[239,248,"Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean"],[111,145,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[289,316,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[843,862,"Lib/LocalGL/Iwahori/SortedExponents.lean"],[317,349,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[148,177,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[358,390,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[233,274,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[392,402,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[423,450,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[451,466,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[467,476,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"]],
   [[80,101,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[423,429,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[189,226,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[492,513,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[657,675,"New/Congruences/GaloisRepresentations/AttachedRepresentations.lean"],[721,733,"New/Congruences/GaloisRepresentations/RowsAndColumnsFromLabels.lean"]],
   [[465,476,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[76,101,"Lib/GaloisRep/Main/AttachedRepresentations.lean"],[453,473,"Lib/GaloisRep/Main/AllRanks.lean"],[686,692,"New/Congruences/GaloisRepresentations/AttachedRepresentations.lean"]],
   [[57,74,"Lib/GaloisRep/Main/AttachedRepresentations.lean"],[27,34,"Lib/GaloisRep/KillingPolynomials.lean"],[230,258,"Lib/GaloisRep/Main/AttachedRepresentations.lean"],[313,320,"New/Congruences/FirstOrder/TiedTraces.lean"]],
   [[68,97,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[109,133,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[169,215,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[822,840,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[166,196,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[713,741,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[767,812,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[324,332,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[349,374,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[375,417,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[438,465,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[483,510,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[332,344,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[246,278,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[517,560,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[282,311,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[417,444,"Lib/GaloisRep/KillingPolynomials.lean"]],
   [[58,68,"Lib/GaloisRep/KillingPolynomials.lean"],[274,288,"Lib/GaloisRep/KillingPolynomials.lean"],[452,463,"Lib/GaloisRep/KillingPolynomials.lean"],[310,335,"Lib/GaloisRep/KillingPolynomials.lean"]],
   [[112,158,"Lib/GaloisRep/KillingPolynomials.lean"],[166,223,"Lib/GaloisRep/KillingPolynomials.lean"],[224,252,"Lib/GaloisRep/KillingPolynomials.lean"],[337,359,"Lib/GaloisRep/KillingPolynomials.lean"],[464,476,"Lib/GaloisRep/KillingPolynomials.lean"]],
   [[477,490,"Lib/GaloisRep/KillingPolynomials.lean"],[289,302,"Lib/GaloisRep/KillingPolynomials.lean"],[332,356,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[841,862,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[278,321,"Lib/GaloisRep/WeightCongruence.lean"],[334,385,"Lib/GaloisRep/WeightCongruence.lean"],[625,654,"Lib/GaloisRep/WeightCongruence.lean"],[682,723,"Lib/GaloisRep/WeightCongruence.lean"],[573,601,"Lib/GaloisRep/Main/SplitCase.lean"],[613,633,"Lib/GaloisRep/Main/SplitCase.lean"]],
   [[635,660,"Lib/GaloisRep/Main/SplitCase.lean"],[165,205,"Lib/GaloisRep/Main/SplitCase.lean"],[304,350,"Lib/GaloisRep/Main/SplitCase.lean"],[657,667,"Lib/GaloisRep/Main/SplitCase.lean"],[487,507,"Lib/GaloisRep/WeightCongruence.lean"]],
   [[241,266,"Lib/GaloisRep/Main/QuadraticStep.lean"],[464,521,"Lib/GaloisRep/Main/QuadraticStep.lean"],[374,405,"Lib/GaloisRep/Main/QuadraticStep.lean"],[547,569,"Lib/GaloisRep/Main/QuadraticStep.lean"],[78,97,"Lib/GaloisRep/Main/OddRank.lean"]],
   [[328,356,"Lib/GaloisRep/Main/OddRank.lean"],[366,407,"Lib/GaloisRep/Main/OddRank.lean"],[418,445,"Lib/GaloisRep/Main/OddRank.lean"],[487,516,"Lib/GaloisRep/Main/OddRank.lean"],[199,233,"Lib/GaloisRep/Main/OddRank.lean"]],
   [[218,242,"Lib/GaloisRep/Main/ThetaLift.lean"],[432,456,"Lib/GaloisRep/Main/ThetaLift.lean"],[458,501,"Lib/GaloisRep/Main/ThetaLift.lean"],[386,414,"Lib/GaloisRep/Main/AllRanks.lean"],[468,482,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[114,139,"Lib/GaloisRep/Main/AllRanks.lean"],[140,166,"Lib/GaloisRep/Main/AllRanks.lean"],[474,500,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[230,264,"Lib/GaloisRep/Main/AllRanks.lean"],[303,333,"Lib/GaloisRep/Main/AllRanks.lean"],[270,298,"Lib/GaloisRep/Main/AllRanks.lean"],[195,216,"Lib/GaloisRep/Main/AttachedRepresentations.lean"]],
   [[170,205,"Lib/GaloisRep/Main/AllRanks.lean"],[416,448,"Lib/GaloisRep/Main/AllRanks.lean"],[506,529,"Lib/GaloisRep/Main/AllRanks.lean"],[206,223,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[467,476,"Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean"],[593,624,"Lib/GaloisRep/Main/AllRanks.lean"],[676,705,"Lib/GaloisRep/Main/AllRanks.lean"],[735,768,"Lib/GaloisRep/Main/AllRanks.lean"],[774,795,"Lib/GaloisRep/Main/AllRanks.lean"],[295,306,"New/Congruences/FirstOrder/HeckeStrings.lean"],[313,320,"New/Congruences/FirstOrder/TiedTraces.lean"]],
   [[632,655,"Lib/GaloisRep/Main/SplitCase.lean"],[656,677,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[581,589,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[183,199,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[105,134,"Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean"],[293,310,"Lib/GLn/SchurModule/SchurNorm.lean"],[110,142,"Lib/Adelic/AutomorphicForms/PAdicGauge.lean"],[207,229,"Lib/GLn/SchurModule/SchurNorm.lean"],[487,505,"Lib/GaloisRep/WeightCongruence.lean"]],
   [[313,346,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[360,401,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[408,429,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[635,649,"Lib/GaloisRep/Main/SplitCase.lean"]],
   [[408,429,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[656,690,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[691,711,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[531,548,"Lib/GaloisRep/Main/SplitCase.lean"]],
   [[512,543,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[544,579,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[581,601,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"]],
   [[445,482,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[483,510,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[598,625,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"]],
   [[169,200,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[626,650,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[488,527,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[318,331,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[333,358,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[359,394,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[396,430,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[688,710,"Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean"],[344,361,"Lib/GaloisRep/Main/OddRank.lean"]],
   [[113,130,"Lib/General/NumberTheory/CoefficientRings.lean"],[570,605,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[606,650,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[549,564,"Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean"],[263,289,"Lib/PadicHodge/Limit/CrystallineLimit.lean"]],
   [[42,62,"Lib/General/NumberTheory/CoefficientRings.lean"],[305,335,"Lib/General/NumberTheory/PadicLimitsValuation.lean"],[181,190,"New/Congruences/Selmer/MainSummands.lean"],[65,89,"Lib/General/Geometry/GaloisCovers.lean"],[50,69,"Lib/General/NumberTheory/PadicLimitsValuation.lean"],[197,205,"New/Reduction/Lattices/Heights.lean"]],
   [[350,371,"Lib/PadicHodge/Limit/TraceLimit.lean"],[373,408,"Lib/PadicHodge/Limit/TraceLimit.lean"],[876,892,"Lib/PadicHodge/Limit/TraceLimit.lean"],[904,916,"Lib/PadicHodge/Limit/TraceLimit.lean"]],
   [[324,366,"Lib/PadicHodge/Limit/CrystallineLimit.lean"],[568,578,"Lib/PadicHodge/Limit/TraceLimit.lean"],[666,685,"Lib/PadicHodge/Limit/CrystallineLimit.lean"]],
   [[36,55,"Lib/General/Algebra/AbsIntegrallyClosed.lean"],[128,151,"Lib/General/Algebra/AbsIntegrallyClosed.lean"],[110,126,"Lib/Cohomology/Etale/Basic.lean"],[357,374,"Lib/Cohomology/Etale/Basic.lean"],[88,104,"Lib/PadicComparison/Descent/TestCategory.lean"],[245,267,"Lib/PadicComparison/Descent/TestCategory.lean"]],
   [[12,45,"Lib/PadicHodge/Limit/TraceLimit.lean"],[498,513,"Lib/PadicHodge/Limit/TraceLimit.lean"],[554,587,"Lib/PadicHodge/Limit/TraceLimit.lean"],[104,130,"Lib/PadicHodge/Limit/CrystallineLimit.lean"],[146,180,"Lib/PadicHodge/Limit/CrystallineLimit.lean"]],
   [[527,548,"Lib/General/Algebra/AdicCompletion.lean"],[650,690,"Lib/General/Algebra/AdicCompletion.lean"],[502,548,"Lib/PadicHodge/Limit/CrystallineLimit.lean"],[682,720,"Lib/PadicHodge/Limit/CrystallineLimit.lean"],[583,610,"Lib/PadicHodge/Limit/TraceLimit.lean"]],
   [[149,172,"Lib/PadicHodge/Limit/TraceLimit.lean"],[269,302,"Lib/PadicHodge/Limit/TraceLimit.lean"],[612,645,"Lib/PadicHodge/Limit/TraceLimit.lean"],[894,907,"Lib/PadicHodge/Limit/TraceLimit.lean"],[472,488,"Lib/GaloisRep/Main/CuspidalTypes.lean"],[183,204,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[779,802,"Lib/PadicHodge/Limit/TraceLimit.lean"],[812,866,"Lib/PadicHodge/Limit/TraceLimit.lean"],[287,310,"Lib/General/LinearAlgebra/TensorChains.lean"],[894,916,"Lib/PadicHodge/Limit/TraceLimit.lean"]],
   [[445,460,"Lib/PadicHodge/Characters.lean"],[1014,1025,"Lib/PadicHodge/Characters.lean"],[416,448,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[122,165,"Lib/ClassField/Avatar/LocalGlobalCompatibility.lean"],[1058,1083,"Lib/PadicHodge/Characters.lean"],[191,226,"Lib/ClassField/Avatar/LocalGlobalCompatibility.lean"],[502,518,"Lib/GaloisRep/Main/AllRanks.lean"]],
   [[100,145,"Lib/GaloisRep/TaylorWiles.lean"],[436,465,"Lib/GaloisRep/TaylorWiles.lean"],[466,483,"Lib/GaloisRep/TaylorWiles.lean"]],
   [[76,88,"Lib/GaloisRep/TaylorWiles.lean"],[502,506,"Lib/GaloisRep/TaylorWiles.lean"],[180,190,"Lib/GaloisRep/TaylorWiles.lean"],[522,593,"Lib/GaloisRep/TaylorWiles.lean"],[660,678,"Lib/GaloisRep/TaylorWiles.lean"],[662,668,"New/Congruences/FirstOrder/TiedTraces.lean"]],
   [[114,119,"Lib/GaloisRep/TaylorWiles.lean"],[725,750,"Lib/GaloisRep/TaylorWiles.lean"],[751,772,"Lib/GaloisRep/TaylorWiles.lean"]],
   [[778,817,"Lib/GaloisRep/TaylorWiles.lean"],[818,847,"Lib/GaloisRep/TaylorWiles.lean"],[185,210,"New/Congruences/FirstOrder/AuxiliaryPrimeTie.lean"],[262,285,"New/Congruences/FirstOrder/AuxiliaryPrimeTie.lean"],[308,325,"New/Congruences/FirstOrder/AuxiliaryPrimeTie.lean"]],
   [[516,544,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[35,54,"Lib/Shimura/Eigenspace.lean"],[689,705,"Lib/Shimura/Eigenspace.lean"]],
   [[344,353,"Lib/Shimura/HeckeTower/HeckeData.lean"],[350,390,"Lib/Shimura/IntegralModel/PELDataExistence.lean"],[447,469,"Lib/Shimura/IntegralModel/PELDataExistence.lean"],[712,745,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[819,841,"Lib/Shimura/HeckeTower/HeckeData.lean"],[859,881,"Lib/Shimura/HeckeTower/HeckeData.lean"],[886,914,"Lib/Shimura/HeckeTower/HeckeData.lean"],[717,731,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[200,242,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"],[305,338,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"],[485,510,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[529,544,"Lib/GaloisRep/Main/SeedRepresentation.lean"]],
   [[107,152,"Lib/Shimura/IntegralModel/BallImmersion.lean"],[152,192,"Lib/Shimura/IntegralModel/BallImmersion.lean"],[464,493,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"],[503,532,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[892,913,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[404,430,"Lib/Shimura/IntegralModel/BallImmersion.lean"],[388,414,"Lib/Shimura/IntegralModel/TowerExistence.lean"],[75,102,"Lib/Shimura/HeckeTower/Model.lean"],[125,141,"Lib/Shimura/HeckeTower/Model.lean"]],
   [[491,507,"Lib/Shimura/HeckeTower/Model.lean"],[539,558,"Lib/Shimura/HeckeTower/Model.lean"],[694,739,"Lib/Shimura/HeckeTower/Model.lean"],[713,739,"Lib/Shimura/Eigenspace.lean"]],
   [[57,71,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[414,437,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[989,1007,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"]],
   [[334,365,"Lib/Shimura/CongruenceRelation/KernelReduction.lean"],[508,534,"Lib/Shimura/CongruenceRelation/KernelReduction.lean"],[694,731,"Lib/Shimura/CongruenceRelation/KernelReduction.lean"],[809,852,"Lib/Shimura/CongruenceRelation/KernelReduction.lean"]],
   [[819,847,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[907,943,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[945,977,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[1004,1050,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"]],
   [[51,83,"Lib/Shimura/IntegralModel/TowerExistence.lean"],[86,143,"Lib/Shimura/IntegralModel/TowerExistence.lean"],[141,153,"Lib/Shimura/HeckeTower/Model.lean"]],
   [[75,106,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"],[121,134,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"],[155,202,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"],[581,606,"Lib/Shimura/Eigenspace.lean"],[657,678,"Lib/Shimura/Eigenspace.lean"]],
   [[132,147,"Lib/Shimura/Eigenspace.lean"],[154,183,"Lib/Shimura/Eigenspace.lean"],[712,744,"Lib/Shimura/Eigenspace.lean"],[752,767,"Lib/Shimura/Eigenspace.lean"]],
   [[282,307,"Lib/Shimura/Eigenspace.lean"],[307,332,"Lib/Shimura/Eigenspace.lean"],[341,369,"Lib/Shimura/Eigenspace.lean"],[510,533,"Lib/Shimura/Eigenspace.lean"]],
   [[48,64,"Lib/Shimura/Transfer/Lefschetz.lean"],[456,461,"Lib/Shimura/HeckeTower/HeckeData.lean"],[450,479,"Lib/Shimura/Eigenspace.lean"],[526,533,"Lib/Shimura/Eigenspace.lean"]],
   [[83,122,"Lib/Shimura/Transfer/MarkedPairs.lean"],[122,175,"Lib/Shimura/Transfer/MarkedPairs.lean"],[210,231,"Lib/Shimura/Transfer/MarkedPairs.lean"],[242,268,"Lib/Shimura/Transfer/Lefschetz.lean"]],
   [[176,214,"Lib/Shimura/Transfer/Lefschetz.lean"],[418,460,"Lib/Shimura/Transfer/Lefschetz.lean"],[146,176,"Lib/Shimura/IntegralModel/TowerExistence.lean"],[465,525,"Lib/Shimura/Transfer/Lefschetz.lean"]],
   [[47,68,"Lib/Shimura/TraceFormula/TestFunction.lean"],[197,248,"Lib/Shimura/TraceFormula/TestFunction.lean"],[250,290,"Lib/Shimura/TraceFormula/TestFunction.lean"],[327,385,"Lib/Shimura/TraceFormula/TestFunction.lean"],[323,340,"Lib/Shimura/Transfer/WeightOccurs.lean"]],
   [[320,325,"Lib/Shimura/HeckeTower/HeckeData.lean"],[195,239,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"],[571,615,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"],[635,669,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"]],
   [[671,693,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"],[718,737,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"],[754,795,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"],[807,847,"Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean"]],
   [[467,492,"Lib/Shimura/HeckeTower/HeckeData.lean"],[135,184,"Lib/Shimura/Transfer/WeightOccurs.lean"],[206,239,"Lib/Shimura/Transfer/WeightOccurs.lean"],[254,279,"Lib/Shimura/Transfer/WeightOccurs.lean"]],
   [[49,61,"Lib/Shimura/Transfer/WeightOccurs.lean"],[303,331,"Lib/Shimura/Transfer/WeightOccurs.lean"],[332,355,"Lib/Shimura/Transfer/WeightOccurs.lean"],[361,385,"Lib/Shimura/TraceFormula/TestFunction.lean"]],
   [[590,612,"Lib/Shimura/Transfer/WeightOccurs.lean"],[674,707,"Lib/Shimura/Transfer/WeightOccurs.lean"],[689,704,"Lib/Shimura/Eigenspace.lean"],[780,809,"Lib/GaloisRep/Main/SeedRepresentation.lean"],[89,104,"Lib/Shimura/Eigenspace.lean"]],
   [[507,525,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[1027,1048,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[584,599,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"]],
   [[69,89,"Lib/Shimura/AbelianScheme/Basic.lean"],[239,266,"Lib/Shimura/AbelianScheme/Basic.lean"],[62,84,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"],[96,116,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"]],
   [[329,361,"Lib/Shimura/Uniformisation/AdelicFrames.lean"],[414,456,"Lib/Shimura/Uniformisation/AdelicFrames.lean"],[247,281,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[421,445,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"]],
   [[266,289,"Lib/Shimura/Uniformisation/LieExponential.lean"],[722,753,"Lib/Shimura/Uniformisation/LieExponential.lean"],[758,778,"Lib/Shimura/Uniformisation/LieExponential.lean"],[745,766,"Lib/Shimura/Uniformisation/HolomorphicFamilies.lean"]],
   [[97,134,"Lib/Shimura/ComplexTheta/AppellHumbertData.lean"],[139,152,"Lib/Shimura/ComplexTheta/AppellHumbertData.lean"],[315,325,"Lib/Shimura/ComplexTheta/AppellHumbertData.lean"],[435,455,"Lib/Shimura/ComplexTheta/AppellHumbertData.lean"]],
   [[54,84,"Lib/Shimura/Uniformisation/AppellHumbert.lean"],[100,151,"Lib/Shimura/Uniformisation/AppellHumbert.lean"],[304,325,"Lib/Shimura/Uniformisation/AppellHumbert.lean"],[396,422,"Lib/Shimura/Uniformisation/AppellHumbert.lean"]],
   [[146,164,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[216,242,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[655,683,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"]],
   [[382,407,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[431,467,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[475,512,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[520,576,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"],[408,430,"Lib/Shimura/ComplexTheta/DimensionFormula.lean"]],
   [[629,647,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[718,746,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[764,793,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"]],
   [[806,821,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[857,879,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[898,942,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[375,391,"Lib/Shimura/ThetaGroup.lean"]],
   [[58,99,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[122,156,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[274,307,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[385,401,"Lib/Shimura/GoodReduction/TorsionSizes.lean"]],
   [[213,245,"Lib/Shimura/GoodReduction/GaussSums.lean"],[264,302,"Lib/Shimura/GoodReduction/GaussSums.lean"],[395,414,"Lib/Shimura/GoodReduction/GaussSums.lean"]],
   [[442,462,"Lib/Shimura/ThetaNormality/NormalGeneration.lean"],[644,661,"Lib/Shimura/ThetaNormality/NormalGeneration.lean"],[1003,1025,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[1050,1104,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[1107,1130,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"]],
   [[73,108,"Lib/Shimura/ThetaModuli/FlatClosure.lean"],[126,139,"Lib/Shimura/ThetaModuli/FlatClosure.lean"],[300,336,"Lib/Shimura/ThetaModuli/FlatClosure.lean"]],
   [[237,277,"Lib/Shimura/ThetaModuli/FlatClosure.lean"],[378,427,"Lib/Shimura/ThetaModuli/FlatClosure.lean"],[537,555,"Lib/Shimura/ThetaModuli/FlatClosure.lean"],[862,884,"Lib/Shimura/ThetaModuli/FlatClosure.lean"]],
   [[299,320,"Lib/Shimura/AbelianScheme/TangentCoordinates.lean"],[481,523,"Lib/Shimura/AbelianScheme/TangentCoordinates.lean"],[535,555,"Lib/Shimura/AbelianScheme/TangentCoordinates.lean"],[153,180,"Lib/Shimura/Uniformisation/HolomorphicFamilies.lean"],[565,591,"Lib/Shimura/Uniformisation/HolomorphicFamilies.lean"]],
   [[195,207,"Lib/Shimura/AbelianScheme/Basic.lean"],[120,145,"Lib/Shimura/AbelianScheme/Pairings.lean"],[209,225,"Lib/Shimura/AbelianScheme/Pairings.lean"],[196,223,"Lib/Shimura/ThetaModuli/PELThetaTori.lean"],[171,220,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"]],
   [[69,98,"Lib/Shimura/ThetaGroup.lean"],[279,305,"Lib/Shimura/ThetaGroup.lean"],[355,369,"Lib/Shimura/ThetaGroup.lean"]],
   [[399,443,"Lib/Shimura/ThetaGroup.lean"],[504,529,"Lib/Shimura/ThetaGroup.lean"],[530,538,"Lib/Shimura/ThetaGroup.lean"]],
   [[52,68,"Lib/Shimura/AbelianScheme/Pairings.lean"],[230,271,"Lib/Shimura/AbelianScheme/IsogenyFlatness.lean"],[660,677,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[89,122,"Lib/Shimura/AbelianScheme/IsogenyFlatness.lean"],[705,724,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"]],
   [[495,510,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"],[543,582,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"],[466,498,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"]],
   [[96,106,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"],[448,471,"Lib/Shimura/ThetaGroup.lean"],[472,498,"Lib/Shimura/ThetaGroup.lean"],[584,620,"Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean"]],
   [[705,724,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[507,525,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[780,804,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[1027,1048,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[368,388,"Lib/Shimura/AbelianScheme/Pairings.lean"]],
   [[56,77,"Lib/General/Geometry/DenseComplexPoints.lean"],[115,143,"Lib/General/Geometry/DenseComplexPoints.lean"],[356,379,"Lib/General/Geometry/GeometricPoints.lean"]],
   [[96,118,"Lib/General/Geometry/LineBundles.lean"],[168,205,"Lib/General/Geometry/LineBundles.lean"],[982,995,"Lib/General/Geometry/LineBundles.lean"]],
   [[166,181,"Lib/General/Geometry/ProjectiveSpace.lean"],[189,205,"Lib/General/Geometry/ProjectiveSpace.lean"],[360,384,"Lib/General/Geometry/ProjectiveSpace.lean"]],
   [[584,605,"Lib/General/Geometry/ProjectiveSpace.lean"],[675,692,"Lib/General/Geometry/ProjectiveSpace.lean"],[150,186,"Lib/General/Geometry/DenseComplexPoints.lean"]],
   [[493,530,"Lib/General/Geometry/PointsOfProperSchemes.lean"],[113,124,"Lib/Shimura/AbelianScheme/IsogenyFlatness.lean"],[724,741,"Lib/General/Geometry/LineBundles.lean"],[330,351,"Lib/Shimura/AbelianScheme/Pairings.lean"]],
   [[291,307,"Lib/General/Geometry/DenseComplexPoints.lean"],[338,358,"Lib/General/Geometry/DenseComplexPoints.lean"],[391,430,"Lib/General/Geometry/DenseComplexPoints.lean"],[285,301,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[145,182,"Lib/General/Geometry/SerreTheorem.lean"],[190,215,"Lib/General/Geometry/SerreTheorem.lean"],[225,263,"Lib/General/Geometry/SerreTheorem.lean"],[281,319,"Lib/General/Geometry/SerreTheorem.lean"]],
   [[209,223,"Lib/Shimura/AbelianScheme/Pairings.lean"],[487,526,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[432,458,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[459,477,"Lib/Shimura/IntegralModel/UniversalFamily.lean"]],
   [[157,196,"Lib/General/Geometry/SmoothnessCriterion.lean"],[65,103,"Lib/General/Geometry/SmoothnessCriterion.lean"],[412,433,"Lib/General/Geometry/SmoothnessCriterion.lean"],[481,493,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[211,244,"Lib/General/Geometry/SmoothnessCriterion.lean"],[324,350,"Lib/General/Geometry/SmoothnessCriterion.lean"],[33,63,"Lib/General/Geometry/SmoothnessCriterion.lean"],[439,462,"Lib/General/Geometry/SmoothnessCriterion.lean"],[512,533,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[152,169,"Lib/General/Geometry/EtaleCharts.lean"],[511,537,"Lib/General/Geometry/EtaleCharts.lean"],[835,882,"Lib/General/Geometry/EtaleCharts.lean"]],
   [[417,450,"Lib/General/Geometry/PointsOfProperSchemes.lean"],[933,967,"Lib/General/Geometry/EtaleCharts.lean"],[974,1016,"Lib/General/Geometry/EtaleCharts.lean"],[1034,1057,"Lib/General/Geometry/EtaleCharts.lean"],[442,461,"Lib/Shimura/Eigenspace.lean"]],
   [[89,127,"Lib/General/Geometry/SerreTheorem.lean"],[577,590,"Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"],[201,235,"Lib/General/Geometry/PointsOfProperSchemes.lean"],[159,183,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"]],
   [[61,106,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[6,29,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[517,535,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"]],
   [[383,403,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[440,466,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[493,517,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[558,570,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"]],
   [[590,616,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[677,710,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[759,803,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[245,273,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[915,943,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[963,999,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"]],
   [[351,383,"Lib/Shimura/GoodReduction/TorsionSizes.lean"],[800,810,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[934,957,"Lib/Shimura/GoodReduction/MultiplicativeNorm.lean"],[140,159,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[230,253,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[360,385,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[444,483,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[343,358,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[517,555,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[577,608,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[614,677,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[175,196,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[86,112,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[231,251,"Lib/Shimura/ThetaNormality/RiemannRelation.lean"],[52,80,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"],[665,705,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"],[735,775,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"]],
   [[462,485,"Lib/General/Geometry/GeometricPoints.lean"],[254,292,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"],[186,219,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"],[1020,1079,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"],[1080,1110,"Lib/Shimura/ThetaModuli/FamilyFromPoints.lean"]],
   [[192,216,"Lib/Shimura/Uniformisation/BallModel.lean"],[312,337,"Lib/Shimura/Uniformisation/BallModel.lean"],[642,657,"Lib/Shimura/Uniformisation/BallModel.lean"],[664,692,"Lib/Shimura/Uniformisation/BallModel.lean"],[202,224,"Lib/Shimura/IntegralModel/BallImmersion.lean"]],
   [[76,101,"Lib/Shimura/Uniformisation/TorusModel.lean"],[390,429,"Lib/Shimura/Uniformisation/ModelExists.lean"],[152,181,"Lib/Shimura/Uniformisation/ModelExists.lean"],[214,268,"Lib/Shimura/Uniformisation/TorusModel.lean"],[565,588,"Lib/Shimura/Uniformisation/TorusModel.lean"]],
   [[67,101,"Lib/Shimura/IntegralModel/UniversalFamily.lean"],[683,710,"Lib/Shimura/Uniformisation/TorusModel.lean"],[282,307,"Lib/Shimura/ArcExtension.lean"],[470,533,"Lib/Shimura/ArcExtension.lean"],[555,611,"Lib/Shimura/ArcExtension.lean"]],
   [[776,806,"Lib/Shimura/Deformation/TangentBound.lean"],[808,831,"Lib/Shimura/Deformation/TangentBound.lean"],[832,858,"Lib/Shimura/Deformation/TangentBound.lean"],[481,493,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[165,193,"Lib/Shimura/Deformation/TangentBound.lean"],[694,721,"Lib/Shimura/Deformation/TangentBound.lean"],[742,764,"Lib/Shimura/Deformation/TangentBound.lean"],[527,581,"Lib/Shimura/Deformation/TangentBound.lean"],[385,406,"Lib/Shimura/Deformation/TangentBound.lean"]],
   [[183,215,"Lib/Shimura/Deformation/TangentCount.lean"],[278,311,"Lib/Shimura/Deformation/TangentCount.lean"],[385,411,"Lib/Shimura/Deformation/TangentCount.lean"],[28,55,"Lib/Shimura/Deformation/TangentCount.lean"]],
   [[417,455,"Lib/Shimura/Deformation/TangentCount.lean"],[458,501,"Lib/Shimura/Deformation/TangentCount.lean"],[770,795,"Lib/Shimura/Deformation/TangentBound.lean"],[466,493,"Lib/Shimura/ThetaModuli/UniversalFamily.lean"]],
   [[98,126,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[368,388,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[256,281,"Lib/Cohomology/WoodsHole.lean"]],
   [[161,173,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"],[194,229,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"],[249,265,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"],[443,459,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"]],
   [[69,82,"Lib/Cohomology/Hodge/DiagonalClass.lean"],[107,127,"Lib/Cohomology/Hodge/DiagonalClass.lean"],[241,282,"Lib/Cohomology/Hodge/DiagonalClass.lean"]],
   [[937,968,"Lib/Shimura/Uniformisation/BallModel.lean"],[828,860,"Lib/Shimura/Uniformisation/BallModel.lean"],[150,178,"Lib/Shimura/IntegralModel/TowerExistence.lean"]],
   [[169,188,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[308,330,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[368,386,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[416,419,"Lib/Cohomology/Hodge/FixedPointFormula.lean"]],
   [[932,945,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"],[1006,1031,"Lib/Cohomology/Hodge/GrothendieckSymbol.lean"],[748,775,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[690,723,"Lib/Cohomology/Hodge/FixedPointFormula.lean"],[280,294,"Lib/Cohomology/WoodsHole.lean"]],
   [[100,123,"Lib/Cohomology/Hodge/Kunneth.lean"],[281,327,"Lib/Cohomology/Hodge/Kunneth.lean"],[162,189,"Lib/Cohomology/WoodsHole.lean"]],
   [[85,101,"Lib/Cohomology/WoodsHole.lean"],[177,201,"Lib/Cohomology/WoodsHole.lean"],[226,248,"Lib/Cohomology/WoodsHole.lean"]],
   [[209,238,"Lib/Cohomology/WoodsHole.lean"],[277,294,"Lib/Cohomology/WoodsHole.lean"],[442,473,"Lib/Shimura/Eigenspace.lean"]],
   [[236,248,"Lib/Cohomology/WoodsHole.lean"],[625,646,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[742,777,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[479,513,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[528,560,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[633,646,"Lib/Cohomology/PointClass/LinearIndependence.lean"]],
   [[66,103,"Lib/Cohomology/PointClass/NoetherNormalization.lean"],[57,87,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[750,787,"Lib/Cohomology/PointClass/NoetherNormalization.lean"],[333,355,"Lib/Cohomology/PointClass/LinearIndependence.lean"]],
   [[146,155,"Lib/Cohomology/PointClass/NoetherNormalization.lean"],[208,244,"Lib/Cohomology/PointClass/NoetherNormalization.lean"],[291,327,"Lib/Cohomology/PointClass/NoetherNormalization.lean"]],
   [[182,206,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[237,279,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[303,324,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[546,570,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[580,598,"Lib/Cohomology/PointClass/LinearIndependence.lean"]],
   [[428,456,"Lib/Cohomology/PointClass/NoetherNormalization.lean"],[225,266,"Lib/Cohomology/Etale/RelativeChains.lean"],[525,547,"Lib/Cohomology/PointClass/ProjectiveSpace.lean"],[563,626,"Lib/Cohomology/PointClass/ProjectiveSpace.lean"]],
   [[761,783,"Lib/Cohomology/Etale/BijectiveComparisons.lean"],[94,105,"Lib/Cohomology/Etale/DenseSubfunctors.lean"],[396,414,"Lib/Cohomology/Etale/DenseSubfunctors.lean"]],
   [[78,113,"Lib/Cohomology/Etale/FilteredLimits.lean"],[400,424,"Lib/Cohomology/Etale/FilteredLimits.lean"],[552,575,"Lib/Cohomology/Etale/FilteredLimits.lean"],[838,865,"Lib/Cohomology/Etale/FilteredLimits.lean"]],
   [[55,78,"Lib/Cohomology/Etale/RelativeChains.lean"],[143,172,"Lib/Cohomology/Etale/RelativeChains.lean"],[225,274,"Lib/Cohomology/Etale/RelativeChains.lean"],[592,626,"Lib/Cohomology/PointClass/ProjectiveSpace.lean"]],
   [[119,158,"Lib/Cohomology/Hodge/Site.lean"],[241,268,"Lib/Cohomology/Hodge/Site.lean"],[329,365,"Lib/Cohomology/Hodge/Site.lean"]],
   [[67,86,"Lib/Cohomology/Hodge/DepthVanishing.lean"],[158,183,"Lib/Cohomology/Hodge/DepthVanishing.lean"],[295,322,"Lib/Cohomology/Hodge/DepthVanishing.lean"],[459,474,"Lib/Cohomology/Etale/RelativeChains.lean"]],
   [[114,147,"Lib/Cohomology/Hodge/CupProduct.lean"],[420,449,"Lib/Cohomology/Hodge/CupProduct.lean"],[533,555,"Lib/Cohomology/Hodge/CupProduct.lean"],[855,864,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[51,68,"Lib/Cohomology/LerayHirsch.lean"],[123,157,"Lib/Cohomology/LerayHirsch.lean"],[299,319,"Lib/Cohomology/LerayHirsch.lean"],[1044,1065,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"]],
   [[113,151,"Lib/Cohomology/TorsionTheories.lean"],[447,464,"Lib/Cohomology/TorsionTheories.lean"],[479,522,"Lib/Cohomology/TorsionTheories.lean"],[541,554,"Lib/Cohomology/TorsionTheories.lean"]],
   [[75,108,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[211,235,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[614,648,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[699,709,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[750,766,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"]],
   [[65,112,"Lib/Cohomology/ProjectiveLine/PerfectLine.lean"],[263,305,"Lib/Cohomology/ProjectiveLine/PerfectLine.lean"],[408,462,"Lib/Cohomology/ProjectiveLine/PerfectLine.lean"]],
   [[156,181,"Lib/Cohomology/ProjectiveLine/PerfectLine.lean"],[441,458,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[504,536,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"]],
   [[117,147,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[362,380,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[692,696,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[674,711,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[770,806,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[1041,1053,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"]],
   [[83,117,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[204,229,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[316,352,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[411,426,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[593,626,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[648,668,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[694,726,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[789,811,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[812,824,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[690,705,"Lib/Cohomology/Hodge/FixedPointFormula.lean"]],
   [[147,202,"Lib/Cohomology/PointClass/ProjectiveSpace.lean"],[252,289,"Lib/Cohomology/PointClass/ProjectiveSpace.lean"],[742,785,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[831,865,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[871,897,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[898,919,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"],[920,952,"Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean"]],
   [[450,490,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[491,513,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[593,624,"Lib/Cohomology/PointClass/LinearIndependence.lean"]],
   [[528,540,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[629,646,"Lib/Cohomology/PointClass/LinearIndependence.lean"]],
   [[625,646,"Lib/Cohomology/PointClass/LinearIndependence.lean"],[239,251,"Lib/Cohomology/WoodsHole.lean"],[280,294,"Lib/Cohomology/WoodsHole.lean"]],
   [[1041,1054,"Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"],[371,389,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"],[454,475,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"]],
   [[46,61,"Lib/Cohomology/ProperBaseChange/PlaceSpace.lean"],[625,651,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[717,738,"Lib/Cohomology/ProperBaseChange/Theorem.lean"]],
   [[80,135,"Lib/Cohomology/ProperBaseChange/PlaceSpace.lean"],[202,223,"Lib/Cohomology/ProperBaseChange/PlaceSpace.lean"],[469,500,"Lib/Cohomology/ProperBaseChange/PlaceSpace.lean"],[767,795,"Lib/Cohomology/Etale/ProperFunctors.lean"]],
   [[178,204,"Lib/Cohomology/ProperBaseChange/SubringSplitting.lean"],[351,385,"Lib/Cohomology/ProperBaseChange/SubringSplitting.lean"],[458,486,"Lib/Cohomology/ProperBaseChange/SubringSplitting.lean"],[319,353,"Lib/Cohomology/ProperBaseChange/Theorem.lean"]],
   [[305,319,"Lib/Cohomology/ProperBaseChange/SubringSplitting.lean"],[535,566,"Lib/Cohomology/ProperBaseChange/LineCharts.lean"],[589,617,"Lib/Cohomology/ProperBaseChange/LineCharts.lean"],[295,308,"Lib/Cohomology/ProperBaseChange/LineCharts.lean"],[387,415,"Lib/General/Algebra/MultivariatePolynomials.lean"],[249,289,"Lib/Cohomology/ProperBaseChange/LineCharts.lean"]],
   [[213,251,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[382,418,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[443,517,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[185,234,"Lib/Cohomology/Etale/ProperFunctors.lean"]],
   [[520,554,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[584,617,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[413,434,"Lib/Cohomology/Etale/ProperFunctors.lean"],[625,679,"Lib/Cohomology/ProperBaseChange/Theorem.lean"]],
   [[761,792,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[294,310,"Lib/General/Algebra/MultivariatePolynomials.lean"],[907,934,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[958,986,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[337,368,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"]],
   [[97,138,"Lib/PadicComparison/Descent/TestCovers.lean"],[139,174,"Lib/PadicComparison/Descent/TestCovers.lean"],[268,298,"Lib/PadicComparison/Descent/TestCovers.lean"],[461,486,"Lib/PadicComparison/Descent/TestCovers.lean"],[454,473,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"]],
   [[66,92,"Lib/PadicComparison/Descent/AlmostDescent.lean"],[180,201,"Lib/General/Algebra/PerfectAlgebras.lean"],[415,439,"Lib/General/Algebra/PerfectAlgebras.lean"],[672,725,"Lib/PadicComparison/Descent/AlmostDescent.lean"]],
   [[509,533,"Lib/PadicComparison/Descent/AlmostDescent.lean"],[584,634,"Lib/PadicComparison/Descent/AlmostDescent.lean"],[786,827,"Lib/PadicComparison/Descent/AlmostDescent.lean"],[906,937,"Lib/PadicComparison/Descent/AlmostDescent.lean"]],
   [[309,336,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"],[337,361,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"],[454,500,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"],[65,99,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"],[397,451,"Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"]],
   [[1044,1065,"Lib/Cohomology/ProjectiveLine/ChernClass.lean"],[451,499,"Lib/PadicComparison/Duality/LineIntegration.lean"],[511,528,"Lib/PadicComparison/Duality/LineIntegration.lean"]],
   [[214,249,"Lib/PadicComparison/Duality/LineIntegration.lean"],[299,345,"Lib/PadicComparison/Duality/LineIntegration.lean"],[784,818,"Lib/PadicComparison/Duality/LineIntegration.lean"],[883,912,"Lib/PadicComparison/Duality/LineIntegration.lean"]],
   [[607,646,"Lib/PadicComparison/Duality/LineIntegration.lean"],[883,914,"Lib/PadicComparison/Duality/LineIntegration.lean"],[493,535,"Lib/PadicComparison/Duality/GoodPairs.lean"],[592,612,"Lib/PadicComparison/Duality/GoodPairs.lean"],[724,771,"Lib/PadicComparison/Duality/LineIntegration.lean"]],
   [[349,388,"Lib/PadicComparison/Duality/GoodPairs.lean"],[655,711,"Lib/PadicComparison/Duality/GoodPairs.lean"],[292,329,"Lib/PadicComparison/Duality/GoodPairs.lean"],[242,258,"Lib/PadicComparison/Duality/GoodPairs.lean"],[615,646,"Lib/PadicComparison/Duality/GoodPairs.lean"]],
   [[113,148,"Lib/Cohomology/SmoothBaseChange.lean"],[155,188,"Lib/Cohomology/SmoothBaseChange.lean"],[281,306,"Lib/Cohomology/SmoothBaseChange.lean"]],
   [[194,229,"Lib/Cohomology/SmoothBaseChange.lean"],[260,286,"Lib/Cohomology/SmoothBaseChange.lean"],[301,322,"Lib/Cohomology/SmoothBaseChange.lean"],[620,634,"Lib/Cohomology/ProperBaseChange/Theorem.lean"],[130,167,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"]],
   [[62,83,"Lib/General/Algebra/CohomologyBaseChange.lean"],[135,156,"Lib/General/Algebra/CohomologyBaseChange.lean"],[590,611,"Lib/PadicComparison/Descent/TestCovers.lean"],[244,288,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"]],
   [[67,100,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"],[108,141,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"],[219,246,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"],[308,342,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"]],
   [[66,96,"Lib/PadicComparison/Completion.lean"],[187,220,"Lib/PadicComparison/Completion.lean"],[166,185,"Lib/Cohomology/Etale/EllAdicCohomology.lean"],[358,370,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"]],
   [[77,106,"Lib/Cohomology/Etale/EllAdicCohomology.lean"],[114,133,"Lib/Cohomology/Etale/EllAdicCohomology.lean"],[376,403,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"],[404,429,"Lib/PadicComparison/Primitive/ComparisonTheorem.lean"]],
   [[152,176,"Lib/Shimura/Eigenspace.lean"],[728,741,"Lib/Shimura/Eigenspace.lean"],[130,167,"Lib/Shimura/CongruenceRelation/EichlerShimura.lean"],[752,761,"Lib/Shimura/Eigenspace.lean"]],
   [[436,463,"Lib/Shimura/Eigenspace.lean"],[265,288,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"],[464,473,"Lib/Shimura/Eigenspace.lean"]],
   [[138,156,"Lib/General/Algebra/LongExactSequences.lean"],[250,272,"Lib/General/Algebra/LongExactSequences.lean"],[291,326,"Lib/General/Algebra/LongExactSequences.lean"]],
   [[123,144,"Lib/PadicComparison/Primitive/PeriodCoefficients.lean"],[227,263,"Lib/PadicComparison/Primitive/PeriodCoefficients.lean"],[315,361,"Lib/PadicComparison/Primitive/PeriodCoefficients.lean"],[395,424,"Lib/PadicComparison/Primitive/PeriodCoefficients.lean"]],
   [[140,161,"Lib/PadicComparison/Primitive/Periods.lean"],[235,268,"Lib/PadicComparison/Primitive/Periods.lean"],[290,321,"Lib/PadicComparison/Primitive/Periods.lean"],[102,137,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"],[171,198,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"]],
   [[135,175,"Lib/PadicComparison/HodgeTate/GenericFibre.lean"],[367,403,"Lib/PadicComparison/HodgeTate/GenericFibre.lean"],[415,464,"Lib/PadicComparison/HodgeTate/GenericFibre.lean"],[136,167,"Lib/PadicComparison/HodgeTate/Map.lean"]],
   [[194,239,"Lib/PadicComparison/HodgeTate/ExtCocycles.lean"],[307,353,"Lib/PadicComparison/HodgeTate/ExtCocycles.lean"],[253,281,"Lib/PadicComparison/HodgeTate/Map.lean"],[383,406,"Lib/PadicComparison/HodgeTate/Map.lean"]],
   [[112,150,"Lib/PadicComparison/HodgeTate/ExtCocycles.lean"],[458,474,"Lib/PadicComparison/HodgeTate/Map.lean"],[592,623,"Lib/PadicComparison/HodgeTate/Map.lean"],[637,657,"Lib/PadicComparison/HodgeTate/Map.lean"]],
   [[676,710,"Lib/PadicComparison/HodgeTate/Map.lean"],[716,740,"Lib/PadicComparison/HodgeTate/Map.lean"],[780,811,"Lib/PadicComparison/HodgeTate/Map.lean"],[812,852,"Lib/PadicComparison/HodgeTate/Map.lean"]],
   [[55,106,"Lib/PadicComparison/HodgeTate/GaloisWeight.lean"],[134,160,"Lib/PadicComparison/HodgeTate/GaloisWeight.lean"],[175,198,"Lib/PadicComparison/HodgeTate/GaloisWeight.lean"],[337,355,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"]],
   [[289,318,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"],[327,364,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"],[365,375,"Lib/PadicComparison/HodgeTate/PeriodMap.lean"],[450,473,"Lib/Shimura/Eigenspace.lean"]],
   [[107,131,"Lib/PadicComparison/ToricTower.lean"],[224,252,"Lib/PadicComparison/ToricTower.lean"],[343,370,"Lib/PadicComparison/ToricTower.lean"],[705,726,"Lib/PadicComparison/ToricTower.lean"],[742,757,"Lib/PadicComparison/ToricTower.lean"]],
   [[414,445,"Lib/PadicComparison/ToricTower.lean"],[448,489,"Lib/PadicComparison/ToricTower.lean"],[745,776,"Lib/PadicComparison/ToricTower.lean"],[802,837,"Lib/PadicComparison/ToricTower.lean"]],
   [[210,241,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"],[294,322,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"],[406,442,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"],[450,472,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"],[492,523,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"],[529,583,"Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean"]],
   [[30,49,"Lib/PadicComparison/CrystallineFrobenius.lean"],[713,736,"Lib/PadicComparison/CrystallineFrobenius.lean"],[743,751,"Lib/Shimura/Eigenspace.lean"]],
   [[247,270,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[289,308,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[407,435,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[445,476,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"]],
   [[495,521,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[631,667,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[677,706,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[810,839,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[843,870,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[778,802,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"]],
   [[1002,1039,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[1109,1134,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[1182,1212,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[1247,1278,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"]],
   [[94,122,"Lib/PadicComparison/CrystallineFrobenius.lean"],[138,163,"Lib/PadicComparison/CrystallineFrobenius.lean"],[205,234,"Lib/PadicComparison/CrystallineFrobenius.lean"],[245,285,"Lib/PadicComparison/CrystallineFrobenius.lean"]],
   [[130,161,"Lib/PadicComparison/Crystalline/ComparisonMap.lean"],[751,780,"Lib/PadicComparison/CrystallineFrobenius.lean"],[784,805,"Lib/PadicComparison/CrystallineFrobenius.lean"],[806,824,"Lib/PadicComparison/CrystallineFrobenius.lean"],[499,516,"Lib/PadicComparison/CrystallineFrobenius.lean"]],
   [[658,703,"Lib/PadicComparison/CrystallineFrobenius.lean"],[713,735,"Lib/PadicComparison/CrystallineFrobenius.lean"],[743,750,"Lib/Shimura/Eigenspace.lean"],[660,679,"Lib/Shimura/Eigenspace.lean"],[756,761,"Lib/Shimura/Eigenspace.lean"]],
   [[44,74,"Lib/General/NumberTheory/LargeResidueField.lean"],[90,114,"Lib/General/NumberTheory/LargeResidueField.lean"],[125,163,"Lib/General/NumberTheory/LargeResidueField.lean"],[318,335,"New/Congruences/Selmer/TwistingTheorem.lean"]],
   [[136,153,"Lib/Cyclotomic/Voronoi.lean"],[250,273,"Lib/Cyclotomic/Voronoi.lean"],[393,427,"Lib/Cyclotomic/Voronoi.lean"],[650,661,"Lib/Cyclotomic/OddSha.lean"]],
   [[228,256,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[392,426,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[601,626,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[974,1003,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"]],
   [[499,527,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[922,953,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[976,989,"Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean"],[1142,1162,"Lib/Cyclotomic/Kolyvagin/ReciprocityComponentBounds.lean"]],
   [[205,221,"Lib/General/Groups/CongruenceSubgroups.lean"],[258,274,"Lib/General/Groups/CongruenceSubgroups.lean"],[302,328,"Lib/Adelic/Unitary/Defs.lean"],[378,398,"Lib/Adelic/Unitary/Defs.lean"]],
   [[346,370,"Lib/GaloisRep/Hilbert90/UnitaryGroups.lean"],[373,402,"Lib/GaloisRep/Hilbert90/UnitaryGroups.lean"],[472,507,"Lib/GaloisRep/Hilbert90/UnitaryGroups.lean"],[119,130,"New/Congruences/Selmer/StickelbergerSystems.lean"],[349,369,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"]],
   [[51,67,"Lib/GaloisRep/BaseChange/Defs.lean"],[83,98,"Lib/GaloisRep/BaseChange/Defs.lean"],[148,186,"Lib/GaloisRep/BaseChange/Defs.lean"],[301,315,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"],[357,373,"Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean"]],
   [[253,269,"New/Determinant/AuxiliaryForms/LastPath.lean"],[63,113,"Lib/GLn/SchurModule/Basic.lean"],[596,628,"Lib/GLn/SchurModule/Basic.lean"]],
   [[104,109,"Lib/GLn/SchurModule/Basic.lean"],[69,89,"Lib/GLn/SchurModule/MinorBasis.lean"],[149,162,"Lib/GLn/SchurModule/MinorBasis.lean"]],
   [[394,410,"Lib/GLn/SchurModule/MinorBasis.lean"],[420,459,"Lib/GLn/SchurModule/MinorBasis.lean"],[490,530,"Lib/GLn/SchurModule/MinorBasis.lean"]],
   [[199,220,"Lib/GLn/SchurModule/MinorBasis.lean"],[531,555,"Lib/GLn/SchurModule/MinorBasis.lean"],[667,718,"Lib/GLn/SchurModule/MinorBasis.lean"],[807,842,"Lib/GLn/SchurModule/MinorBasis.lean"],[97,116,"Lib/GLn/SchurModule/SchurMatrix.lean"]],
   [[232,241,"Lib/GLn/SchurModule/Basic.lean"],[512,530,"Lib/GLn/SchurModule/SchurMatrix.lean"],[555,580,"Lib/GLn/SchurModule/SchurMatrix.lean"],[775,800,"Lib/GLn/SchurModule/SchurMatrix.lean"]],
   [[183,214,"Lib/GLn/SchurModule/TensorModel.lean"],[240,255,"Lib/GLn/SchurModule/TensorModel.lean"],[256,299,"Lib/GLn/SchurModule/TensorModel.lean"],[323,345,"Lib/GLn/SchurModule/TensorModel.lean"]],
   [[330,353,"Lib/GLn/SchurModule/WeylKernel.lean"],[382,417,"Lib/GLn/SchurModule/WeylKernel.lean"],[418,457,"Lib/GLn/SchurModule/WeylKernel.lean"]],
   [[281,300,"Lib/GLn/SchurModule/Basic.lean"],[57,70,"Lib/GLn/SchurModule/WeylKernel.lean"],[89,134,"Lib/GLn/SchurModule/WeylKernel.lean"],[510,525,"Lib/GLn/SchurModule/GramMatrix.lean"]],
   [[585,607,"Lib/GLn/SchurModule/WeylKernel.lean"],[647,668,"Lib/GLn/SchurModule/WeylKernel.lean"],[61,88,"Lib/GLn/SchurModule/Polarisation.lean"],[167,188,"Lib/GLn/SchurModule/Polarisation.lean"],[286,302,"Lib/GLn/SchurModule/Polarisation.lean"],[311,321,"New/Determinant/Exchange/ExplicitMatching.lean"],[396,408,"New/Determinant/Exchange/ExplicitMatching.lean"]],
   [[99,141,"Lib/GLn/SchurModule/LeadingRows.lean"],[211,234,"Lib/GLn/SchurModule/LeadingRows.lean"],[302,324,"Lib/GLn/SchurModule/LeadingRows.lean"],[431,475,"Lib/GLn/SchurModule/LeadingRows.lean"],[476,502,"Lib/GLn/SchurModule/LeadingRows.lean"]],
   [[65,86,"Lib/GLn/Branching/NormBound.lean"],[303,347,"Lib/GLn/Branching/NormBound.lean"],[472,495,"Lib/GLn/Branching/IntegralMap.lean"],[258,268,"New/Determinant/AuxiliaryForms/LastPath.lean"]],
   [[228,251,"Lib/GLn/Branching/IntegralMap.lean"],[271,310,"Lib/GLn/Branching/IntegralMap.lean"],[317,348,"Lib/GLn/Branching/IntegralMap.lean"],[377,400,"Lib/GLn/SchurModule/SchurMatrix.lean"]],
   [[508,534,"Lib/GLn/Branching/NormBound.lean"],[595,624,"Lib/GLn/Branching/NormBound.lean"],[656,713,"Lib/GLn/Branching/NormBound.lean"],[485,502,"Lib/GLn/Branching/IntegralMap.lean"]],
   [[63,85,"Lib/GLn/Branching/IntegralMap.lean"],[394,423,"Lib/GLn/Branching/IntegralMap.lean"],[424,460,"Lib/GLn/Branching/IntegralMap.lean"],[472,501,"Lib/GLn/Branching/IntegralMap.lean"]],
   [[81,110,"Lib/GLn/Dual.lean"],[218,254,"Lib/GLn/Dual.lean"],[391,415,"Lib/GLn/Dual.lean"],[488,522,"Lib/GLn/Dual.lean"],[744,758,"New/OneLift/ComparisonOperator/LineCoordinates.lean"]],
   [[557,581,"Lib/GLn/Dual.lean"],[733,752,"Lib/GLn/Dual.lean"],[797,820,"Lib/GLn/Dual.lean"],[911,937,"Lib/GLn/Dual.lean"],[725,741,"New/OneLift/ComparisonOperator/GluingMaps.lean"]],
   [[1046,1066,"Lib/GLn/Dual.lean"],[1079,1102,"Lib/GLn/Dual.lean"],[251,270,"New/Determinant/AuxiliaryForms/LastPath.lean"],[271,296,"New/Determinant/AuxiliaryForms/LastPath.lean"]],
   [[292,300,"New/Determinant/AuxiliaryForms/LastPath.lean"],[64,97,"Lib/Adelic/QuotientMeasure/Basic.lean"],[220,249,"Lib/Adelic/QuotientMeasure/Basic.lean"],[345,366,"Lib/Adelic/QuotientMeasure/Basic.lean"]],
   [[29,45,"Lib/Adelic/QuotientMeasure/MovingTheQuotient.lean"],[46,81,"Lib/Adelic/QuotientMeasure/MovingTheQuotient.lean"]],
   [[89,111,"Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean"],[316,345,"Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean"],[365,395,"Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean"]],
   [[462,481,"Lib/Adelic/QuotientMeasure/Basic.lean"],[127,148,"Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean"],[271,300,"Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean"]],
   [[505,526,"Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean"],[600,626,"Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean"],[532,552,"Lib/SiegelWeil/Tower/ConstantTerm.lean"]],
   [[40,61,"Lib/Adelic/Unitary/GramMatrix.lean"],[81,111,"Lib/Adelic/Unitary/GramMatrix.lean"],[152,172,"Lib/Adelic/Unitary/RationalPoints.lean"],[203,226,"Lib/Adelic/Unitary/RationalPoints.lean"],[540,568,"Lib/Adelic/Unitary/ComponentsAndBlockSums.lean"]],
   [[122,163,"Lib/Adelic/Unitary/ComponentsAndBlockSums.lean"],[187,215,"Lib/Adelic/Unitary/ComponentsAndBlockSums.lean"],[291,328,"Lib/Adelic/Unitary/ComponentsAndBlockSums.lean"]],
   [[127,151,"Lib/Adelic/Unitary/WeakApproximation.lean"],[195,231,"Lib/Adelic/Unitary/WeakApproximation.lean"],[366,408,"Lib/Adelic/Unitary/WeakApproximation.lean"]],
   [[148,164,"Lib/Adelic/Unitary/CongruenceLevels.lean"],[193,208,"Lib/Adelic/Unitary/CongruenceLevels.lean"],[246,263,"Lib/Adelic/Unitary/CongruenceLevels.lean"],[330,355,"Lib/Adelic/Unitary/CongruenceLevels.lean"],[458,477,"Lib/Adelic/Unitary/CongruenceLevels.lean"]],
   [[102,132,"Lib/Adelic/Reduction/MinkowskiTheorems.lean"],[256,287,"Lib/Adelic/Reduction/MinkowskiTheorems.lean"],[525,562,"Lib/Adelic/Reduction/MinkowskiTheorems.lean"],[582,603,"Lib/Adelic/Reduction/MinkowskiTheorems.lean"]],
   [[284,298,"Lib/Adelic/Reduction/FirstMinimumShortBases.lean"],[563,578,"Lib/Adelic/Reduction/FirstMinimumShortBases.lean"],[598,616,"Lib/Adelic/Reduction/FirstMinimumShortBases.lean"],[857,892,"Lib/Adelic/Reduction/FirstMinimumShortBases.lean"],[195,199,"New/OneLift/ComparisonOperator/ExchangeData.lean"]],
   [[155,181,"Lib/Adelic/Reduction/FiniteVolume.lean"],[579,607,"Lib/Adelic/Reduction/FiniteVolume.lean"],[707,748,"Lib/Adelic/Reduction/FiniteVolume.lean"],[772,777,"Lib/Adelic/Reduction/FiniteVolume.lean"]],
   [[79,101,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[121,154,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[167,202,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[79,88,"Lib/Adelic/Hecke/ClassSums.lean"]],
   [[80,84,"Lib/Adelic/Hecke/Basic.lean"],[132,150,"Lib/Adelic/Hecke/Basic.lean"],[223,232,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[293,331,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[179,187,"New/OneLift/HeckeValues/CharacterLiftNorm.lean"]],
   [[59,87,"Lib/Adelic/Hecke/ClassSums.lean"],[265,291,"Lib/Adelic/Hecke/ClassSums.lean"],[363,369,"Lib/Adelic/Hecke/ClassSums.lean"],[368,389,"Lib/Adelic/Reduction/DefiniteClassSums.lean"],[293,316,"Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean"]],
   [[54,81,"Lib/Adelic/Hecke/Basic.lean"],[241,272,"Lib/Adelic/Hecke/Basic.lean"],[285,306,"Lib/Adelic/Hecke/Basic.lean"],[395,419,"Lib/Adelic/Hecke/Basic.lean"],[726,742,"Lib/Adelic/Hecke/ClassSums.lean"]],
   [[104,132,"Lib/Adelic/AutomorphicForms/Basic.lean"],[165,187,"Lib/Adelic/AutomorphicForms/Basic.lean"],[266,282,"Lib/Adelic/QuotientMeasure/Basic.lean"],[242,275,"Lib/Adelic/AutomorphicForms/Basic.lean"]],
   [[86,97,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"],[140,164,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"],[285,306,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"],[338,353,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"],[372,383,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"],[564,585,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"]],
   [[61,90,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[173,209,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[222,262,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[591,627,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"]],
   [[112,143,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[200,217,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[273,338,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[499,531,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[543,562,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"]],
   [[278,299,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[710,739,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[750,793,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[799,853,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[501,510,"New/Determinant/Exchange/OneSquare.lean"]],
   [[875,913,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[914,946,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[233,243,"New/Determinant/AuxiliaryForms/FirstPath.lean"],[208,219,"New/Determinant/AuxiliaryForms/GridFirstColumns.lean"]],
   [[113,124,"Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean"],[140,175,"Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean"],[261,287,"Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean"],[385,409,"Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean"],[94,105,"New/OneLift/HeckeValues/CharacterLift.lean"]],
   [[80,106,"Lib/Adelic/AutomorphicForms/BlockPeriods.lean"],[107,133,"Lib/Adelic/AutomorphicForms/BlockPeriods.lean"],[145,178,"Lib/Adelic/AutomorphicForms/BlockPeriods.lean"],[179,206,"Lib/Adelic/AutomorphicForms/BlockPeriods.lean"],[292,300,"New/Determinant/AuxiliaryForms/LastPath.lean"]],
   [[222,249,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[255,284,"Lib/DiscreteSeries/CuspKernel.lean"]],
   [[205,224,"Lib/General/Measure/IdempotentKernel.lean"],[143,163,"Lib/DiscreteSeries/Rigidity/KernelFixes.lean"],[106,139,"Lib/DiscreteSeries/CuspKernel.lean"],[118,131,"Lib/Adelic/AutomorphicForms/RealConvolution.lean"]],
   [[313,332,"Lib/DiscreteSeries/CuspKernel.lean"],[333,368,"Lib/DiscreteSeries/CuspKernel.lean"],[369,398,"Lib/DiscreteSeries/CuspKernel.lean"],[198,209,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"]],
   [[77,90,"Lib/DiscreteSeries/CuspKernel.lean"],[140,157,"Lib/DiscreteSeries/CuspKernel.lean"],[158,178,"Lib/DiscreteSeries/CuspKernel.lean"],[276,305,"Lib/DiscreteSeries/CuspKernel.lean"]],
   [[182,199,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[217,236,"Lib/DiscreteSeries/CuspKernel.lean"],[237,245,"Lib/DiscreteSeries/CuspKernel.lean"]],
   [[91,105,"Lib/DiscreteSeries/CuspKernel.lean"],[179,202,"Lib/DiscreteSeries/CuspKernel.lean"],[245,254,"Lib/DiscreteSeries/CuspKernel.lean"],[187,198,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"]],
   [[50,60,"Lib/DiscreteSeries/CuspKernel.lean"],[239,254,"Lib/DiscreteSeries/CuspKernel.lean"]],
   [[267,307,"Lib/DiscreteSeries/CuspKernel.lean"],[222,262,"Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"],[70,93,"Lib/General/Analysis/MeanValueAndTaylor.lean"],[767,791,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"],[885,905,"Lib/Adelic/AutomorphicForms/Cuspidality.lean"]],
   [[277,286,"Lib/Adelic/Witt/WittTheorem.lean"],[510,529,"Lib/Adelic/Witt/WittTheorem.lean"]],
   [[48,72,"Lib/Adelic/Witt/SmoothWitt.lean"],[87,111,"Lib/Adelic/Witt/SmoothWitt.lean"],[232,245,"Lib/General/Analysis/MeanValueAndTaylor.lean"],[239,252,"New/Determinant/Exchange/ConeImage.lean"]],
   [[47,62,"Lib/General/Measure/FibreMeasure.lean"],[63,82,"Lib/General/Measure/FibreMeasure.lean"]],
   [[239,267,"Lib/General/Measure/QuadricDisintegration.lean"],[434,455,"Lib/General/Measure/QuadricDisintegration.lean"],[616,649,"Lib/General/Measure/QuadricDisintegration.lean"]],
   [[69,82,"Lib/DiscreteSeries/Bruhat/FloorGroups.lean"],[176,189,"Lib/DiscreteSeries/Bruhat/FloorGroups.lean"],[862,884,"Lib/DiscreteSeries/Bruhat/FloorGroups.lean"],[219,238,"Lib/DiscreteSeries/Bruhat/FloorFibre.lean"],[410,418,"Lib/DiscreteSeries/Bruhat/FloorFibre.lean"]],
   [[70,102,"Lib/DiscreteSeries/Bruhat/FloorMeasures.lean"],[447,464,"Lib/DiscreteSeries/Bruhat/FloorMeasures.lean"]],
   [[243,260,"Lib/DiscreteSeries/Bruhat/BigCell.lean"],[289,307,"Lib/DiscreteSeries/Bruhat/BigCell.lean"],[340,360,"Lib/DiscreteSeries/Bruhat/BigCell.lean"]],
   [[224,248,"Lib/DiscreteSeries/Bruhat/QuadricBlocks.lean"],[52,79,"Lib/DiscreteSeries/Bruhat/SphereFibres.lean"]],
   [[431,455,"Lib/DiscreteSeries/Bruhat/FourierKernels.lean"],[1103,1121,"Lib/DiscreteSeries/Bruhat/FloorMeasures.lean"],[294,324,"Lib/General/Measure/IntegralOperators.lean"]],
   [[166,186,"Lib/General/Analysis/FourierTransforms.lean"],[596,608,"Lib/Adelic/Adeles/StrongApproximation.lean"],[211,236,"Lib/General/Analysis/GaussianIntegral.lean"],[289,302,"Lib/Weil/Fock/Basic.lean"]],
   [[662,679,"Lib/DiscreteSeries/Bessel/Basic.lean"],[646,672,"Lib/DiscreteSeries/Bessel/SchurBound.lean"]],
   [[592,612,"Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean"],[861,879,"Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean"],[896,923,"Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean"]],
   [[293,309,"Lib/DiscreteSeries/Bessel/FrameFibre.lean"],[310,323,"Lib/DiscreteSeries/Bessel/FrameFibre.lean"],[410,418,"Lib/DiscreteSeries/Bruhat/FloorFibre.lean"]],
   [[552,584,"Lib/DiscreteSeries/Bessel/SchurBound.lean"],[646,670,"Lib/DiscreteSeries/Bessel/SchurBound.lean"],[205,224,"Lib/General/Measure/IdempotentKernel.lean"]],
   [[119,207,"Lib/General/Analysis/PackingAndSobolev.lean"],[41,58,"Lib/General/Analysis/PackingAndSobolev.lean"],[88,101,"Lib/General/Analysis/PackingAndSobolev.lean"],[383,394,"New/OneLift/ComparisonOperator/ThetaKernelEstimates.lean"]],
   [[269,302,"New/Spanning/SecondMoment/SpanningTheorem.lean"],[884,897,"New/Spanning/Bessel/Basic.lean"],[1018,1051,"New/Spanning/Bessel/Basic.lean"]],
   [[65,74,"New/Spanning/Bessel/Basic.lean"],[130,145,"New/Spanning/Bessel/Basic.lean"],[481,498,"New/Spanning/Bessel/Basic.lean"],[550,571,"New/Spanning/Bessel/Basic.lean"]],
   [[42,56,"New/Spanning/Bessel/Average.lean"],[74,103,"New/Spanning/Bessel/Average.lean"],[148,157,"New/Spanning/Bessel/Average.lean"],[554,589,"New/Spanning/Bessel/LargeFunction.lean"]],
   [[388,407,"New/Spanning/Bessel/LargeFunction.lean"],[478,497,"New/Spanning/Bessel/LargeFunction.lean"],[685,714,"New/Spanning/Bessel/LargeFunction.lean"],[736,771,"New/Spanning/Bessel/LargeFunction.lean"],[363,381,"New/Spanning/Bessel/FillingData.lean"]],
   [[411,448,"New/Spanning/Bessel/CutTailBound.lean"],[214,250,"New/Spanning/Bessel/CutTailBound.lean"],[254,275,"New/Spanning/Bessel/CutTailBound.lean"],[987,1007,"New/Spanning/Bessel/Basic.lean"]],
   [[856,870,"New/Spanning/Bessel/Basic.lean"],[966,981,"New/Spanning/Bessel/Basic.lean"],[289,327,"New/Spanning/Bessel/CutTailBound.lean"],[348,379,"New/Spanning/Bessel/CutTailBound.lean"]],
   [[44,87,"New/Spanning/Bessel/Orthonormality.lean"],[119,129,"New/Spanning/Bessel/Orthonormality.lean"],[159,192,"New/Spanning/Bessel/Orthonormality.lean"],[1031,1044,"New/Spanning/Bessel/Basic.lean"]],
   [[237,259,"New/Spanning/Bessel/SchurBound.lean"],[160,186,"New/Spanning/Bessel/SchurBound.lean"],[290,323,"New/Spanning/Bessel/SchurBound.lean"],[894,919,"New/Spanning/Bessel/Basic.lean"],[561,580,"Lib/DiscreteSeries/Bessel/SchurBound.lean"]],
   [[758,797,"New/Spanning/Bessel/Basic.lean"],[54,75,"New/Spanning/Bessel/GramSection.lean"],[121,139,"New/Spanning/Bessel/GramSection.lean"],[289,295,"Lib/DiscreteSeries/Bruhat/BigCell.lean"]],
   [[93,110,"New/Spanning/Bessel/GramSection.lean"],[166,200,"New/Spanning/Bessel/GramSection.lean"],[533,549,"New/Spanning/Bessel/GramSection.lean"],[582,628,"New/Spanning/Bessel/GramSection.lean"]],
   [[784,801,"New/Spanning/Bessel/Basic.lean"],[656,690,"New/Spanning/Bessel/GramSection.lean"],[277,286,"Lib/Adelic/Witt/WittTheorem.lean"]],
   [[482,493,"New/Spanning/Bessel/MeanValue.lean"],[521,542,"New/Spanning/Bessel/MeanValue.lean"],[588,618,"New/Spanning/Bessel/MeanValue.lean"],[293,322,"Lib/DiscreteSeries/Bessel/FrameFibre.lean"],[837,847,"New/Spanning/Bessel/Basic.lean"]],
   [[137,153,"New/Spanning/Bessel/SobolevBound.lean"],[239,264,"New/Spanning/Bessel/SobolevBound.lean"],[395,416,"New/Spanning/Bessel/SobolevBound.lean"],[592,610,"New/Spanning/Bessel/SobolevBound.lean"],[181,202,"Lib/General/Analysis/PackingAndSobolev.lean"]],
   [[383,402,"New/Spanning/Bessel/OpenCellBound.lean"],[547,570,"New/Spanning/Bessel/OpenCellBound.lean"],[631,668,"New/Spanning/Bessel/OpenCellBound.lean"],[695,725,"New/Spanning/Bessel/OpenCellBound.lean"],[876,885,"New/Spanning/Bessel/Basic.lean"]],
   [[95,139,"New/Spanning/Bessel/OpenCellPairing.lean"],[167,201,"New/Spanning/Bessel/OpenCellPairing.lean"],[214,227,"New/Spanning/Bessel/OpenCellPairing.lean"],[240,274,"New/Spanning/Bessel/OpenCellPairing.lean"],[294,318,"Lib/General/Measure/IntegralOperators.lean"]],
   [[339,362,"New/Spanning/Bessel/FillingData.lean"],[382,416,"New/Spanning/Bessel/FillingData.lean"],[461,480,"New/Spanning/Bessel/FillingData.lean"],[525,550,"New/Spanning/Bessel/FillingData.lean"],[94,107,"New/Spanning/SecondMoment/SpanningTheorem.lean"],[284,304,"New/Spanning/SecondMoment/SpanningTheorem.lean"]],
   [[398,415,"New/Spanning/Bessel/FillingData.lean"],[929,949,"New/Spanning/Bessel/Basic.lean"],[696,743,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[112,128,"New/Spanning/Frames/Lengths.lean"],[195,206,"New/Spanning/Frames/Lengths.lean"],[373,397,"New/Spanning/Frames/Lengths.lean"],[1088,1107,"New/Spanning/Frames/RealPlaceGauge.lean"],[1189,1204,"New/Spanning/Frames/RealPlaceGauge.lean"]],
   [[321,367,"New/Spanning/Frames/Lengths.lean"],[401,419,"New/Spanning/Frames/Lengths.lean"],[99,121,"New/Spanning/Frames/TwoGauges.lean"],[162,180,"New/Spanning/Frames/TwoGauges.lean"]],
   [[421,427,"New/Spanning/Frames/Lengths.lean"],[60,83,"New/Spanning/Frames/TwoGauges.lean"],[281,292,"New/Spanning/Frames/TwoGauges.lean"],[194,216,"New/Spanning/Frames/RealShells.lean"],[262,300,"New/Spanning/Frames/RealShells.lean"]],
   [[149,174,"New/Spanning/Frames/Levels.lean"],[502,516,"New/Spanning/Frames/Levels.lean"],[695,726,"New/Spanning/Frames/Levels.lean"],[330,342,"New/Spanning/Frames/RealPlaceGauge.lean"]],
   [[57,86,"New/Spanning/Frames/Correlations.lean"],[89,116,"New/Spanning/Frames/Correlations.lean"],[488,524,"New/Spanning/Frames/Correlations.lean"]],
   [[233,250,"New/Spanning/Frames/RealPlaceGauge.lean"],[501,521,"New/Spanning/Frames/RealPlaceGauge.lean"],[558,570,"New/Spanning/Frames/RealPlaceGauge.lean"],[183,196,"New/Spanning/Bessel/Orthonormality.lean"],[229,254,"New/Spanning/Frames/RealShells.lean"],[122,125,"New/Spanning/Frames/RealShells.lean"]],
   [[181,197,"New/Spanning/Frames/Levels.lean"],[232,257,"New/Spanning/Frames/Levels.lean"],[681,704,"New/Spanning/Frames/RealPlaceGauge.lean"],[891,900,"New/Spanning/Frames/RealPlaceGauge.lean"],[993,1035,"New/Spanning/Frames/RealPlaceGauge.lean"]],
   [[198,229,"New/Spanning/Frames/Levels.lean"],[330,339,"New/Spanning/Frames/RealPlaceGauge.lean"],[1189,1204,"New/Spanning/Frames/RealPlaceGauge.lean"],[1274,1311,"New/Spanning/Frames/RealPlaceGauge.lean"]],
   [[311,347,"New/Spanning/Frames/RealShells.lean"],[348,368,"New/Spanning/Frames/RealShells.lean"],[162,190,"New/Spanning/Frames/TwoGauges.lean"],[81,96,"New/Spanning/Frames/RealShells.lean"]],
   [[44,67,"New/Spanning/Frames/Shells.lean"],[422,463,"New/Spanning/Frames/RealShells.lean"],[174,230,"New/Spanning/Frames/Shells.lean"],[243,283,"New/Spanning/Frames/Shells.lean"],[88,115,"New/Spanning/Frames/RealShells.lean"]],
   [[648,671,"New/Spanning/Frames/RealBandLimits.lean"],[662,689,"New/Spanning/Frames/RealShells.lean"],[597,627,"New/Spanning/Frames/RealShells.lean"],[929,944,"New/Spanning/Bessel/Basic.lean"]],
   [[73,102,"New/Spanning/Frames/RealBandLimits.lean"],[130,157,"New/Spanning/Frames/RealBandLimits.lean"],[179,211,"New/Spanning/Frames/RealBandLimits.lean"],[255,264,"New/Spanning/Frames/RealBandLimits.lean"],[678,695,"New/Spanning/Frames/RealBandLimits.lean"],[726,742,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[311,329,"New/Spanning/Frames/RealBandLimits.lean"],[353,373,"New/Spanning/Frames/RealBandLimits.lean"],[477,509,"New/Spanning/Frames/RealBandLimits.lean"],[539,560,"New/Spanning/Frames/RealShells.lean"],[561,576,"New/Spanning/Frames/RealBandLimits.lean"],[586,640,"New/Spanning/Frames/RealBandLimits.lean"],[289,310,"New/Spanning/Bessel/CutTailBound.lean"]],
   [[696,725,"New/Spanning/Frames/RealBandLimits.lean"],[726,758,"New/Spanning/Frames/RealBandLimits.lean"],[392,415,"New/Spanning/Bessel/FillingData.lean"],[1038,1051,"New/Spanning/Bessel/Basic.lean"],[240,252,"New/Spanning/Bessel/OpenCellPairing.lean"]],
   [[90,149,"New/Spanning/Frames/Densities.lean"],[278,317,"New/Spanning/Frames/Densities.lean"],[311,347,"New/Spanning/Frames/RealShells.lean"]],
   [[82,126,"New/Spanning/Frames/QuadricVolumes.lean"],[169,205,"New/Spanning/Frames/QuadricVolumes.lean"],[524,541,"New/Spanning/Frames/QuadricVolumes.lean"]],
   [[127,169,"New/Spanning/Frames/QuadricPlancherel.lean"],[170,218,"New/Spanning/Frames/QuadricPlancherel.lean"],[340,368,"New/Spanning/Frames/QuadricPlancherel.lean"]],
   [[169,216,"New/Spanning/Frames/Depth.lean"],[315,339,"New/Spanning/Frames/Depth.lean"],[412,430,"New/Spanning/Frames/Depth.lean"],[597,622,"New/Spanning/Frames/Depth.lean"],[698,714,"New/Spanning/Frames/Depth.lean"]],
   [[782,842,"New/Spanning/Frames/Depth.lean"],[851,888,"New/Spanning/Frames/Depth.lean"],[890,913,"New/Spanning/Frames/Depth.lean"],[311,347,"New/Spanning/Frames/RealShells.lean"]],
   [[65,87,"New/Spanning/Frames/OneFrame.lean"],[172,213,"New/Spanning/Frames/OneFrame.lean"],[214,236,"New/Spanning/Frames/OneFrame.lean"]],
   [[375,391,"New/Spanning/Frames/OneFrame.lean"],[529,548,"New/Spanning/Frames/OneFrame.lean"],[559,587,"New/Spanning/Frames/OneFrame.lean"],[665,672,"New/Spanning/Frames/OneFrame.lean"]],
   [[65,90,"New/Spanning/Frames/Gains.lean"],[129,151,"New/Spanning/Frames/Gains.lean"],[677,725,"New/Spanning/Frames/OneFrame.lean"],[125,134,"New/Spanning/Frames/Densities.lean"]],
   [[137,158,"New/Spanning/Frames/Densities.lean"],[174,208,"New/Spanning/Frames/Gains.lean"],[237,259,"New/Spanning/Frames/Gains.lean"],[296,319,"New/Spanning/Frames/Gains.lean"],[370,424,"New/Spanning/Frames/Gains.lean"],[353,369,"New/Spanning/Frames/RealShells.lean"]],
   [[476,505,"New/Spanning/Frames/Gains.lean"],[514,549,"New/Spanning/Frames/Gains.lean"],[550,581,"New/Spanning/Frames/Gains.lean"],[648,657,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[618,649,"New/Spanning/Frames/Gains.lean"],[650,694,"New/Spanning/Frames/Gains.lean"],[381,405,"New/Spanning/Frames/QuadricPlancherel.lean"],[862,876,"New/Spanning/Frames/Gains.lean"],[955,1007,"New/Spanning/Frames/Gains.lean"],[659,671,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[522,553,"New/Spanning/Frames/Densities.lean"],[648,698,"New/Spanning/Frames/Densities.lean"],[700,710,"New/Spanning/Frames/Densities.lean"],[678,686,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[196,211,"New/Spanning/Frames/Densities.lean"],[370,377,"New/Spanning/Frames/Gains.lean"],[476,486,"New/Spanning/Frames/Gains.lean"],[955,962,"New/Spanning/Frames/Gains.lean"],[688,711,"New/Spanning/Frames/RealBandLimits.lean"]],
   [[116,127,"New/Spanning/Frames/StandardLevel.lean"],[145,183,"New/Spanning/Frames/StandardLevel.lean"],[286,299,"New/Spanning/MainTerm/FiniteSieveSystem.lean"]],
   [[769,797,"New/Spanning/Frames/StandardLevel.lean"],[798,828,"New/Spanning/Frames/StandardLevel.lean"],[829,857,"New/Spanning/Frames/StandardLevel.lean"]],
   [[858,888,"New/Spanning/Frames/StandardLevel.lean"],[960,1005,"New/Spanning/Frames/StandardLevel.lean"],[184,198,"New/Spanning/Frames/BesselVector.lean"]],
   [[90,119,"New/Spanning/Frames/BesselVector.lean"],[209,232,"New/Spanning/Frames/BesselVector.lean"],[241,260,"New/Spanning/Frames/BesselVector.lean"],[423,447,"New/Spanning/Frames/BesselVector.lean"],[562,576,"New/Spanning/Frames/BesselVector.lean"],[632,653,"New/Spanning/Frames/BesselVector.lean"]],
   [[83,104,"New/Spanning/Frames/FiniteDepth.lean"],[134,163,"New/Spanning/Frames/FiniteDepth.lean"],[168,188,"New/Spanning/Frames/FiniteDepth.lean"]],
   [[221,248,"New/Spanning/Frames/FiniteDepth.lean"],[336,360,"New/Spanning/Frames/FiniteDepth.lean"],[64,86,"New/Spanning/Frames/FiniteShells.lean"],[483,545,"New/Spanning/Frames/FiniteDepth.lean"],[133,154,"New/Spanning/Frames/FiniteShells.lean"]],
   [[161,186,"New/Spanning/Frames/FiniteShells.lean"],[187,235,"New/Spanning/Frames/FiniteShells.lean"],[271,295,"New/Spanning/Frames/FiniteShells.lean"],[324,342,"New/Spanning/Frames/FiniteShells.lean"],[308,313,"New/Spanning/MainTerm/FiniteSieveSystem.lean"]],
   [[384,428,"New/Spanning/Frames/FiniteShells.lean"],[434,465,"New/Spanning/Frames/FiniteShells.lean"],[477,501,"New/Spanning/Frames/FiniteShells.lean"],[476,485,"New/Spanning/Frames/Gains.lean"],[955,961,"New/Spanning/Frames/Gains.lean"]],
   [[192,197,"New/Spanning/Frames/BesselVector.lean"],[362,385,"New/Spanning/Frames/BesselVector.lean"],[596,621,"New/Spanning/Frames/FiniteShells.lean"],[666,699,"New/Spanning/Frames/FiniteShells.lean"],[700,728,"New/Spanning/Frames/FiniteShells.lean"]],
   [[266,285,"New/Spanning/Frames/FixedLines.lean"],[309,363,"New/Spanning/Frames/FixedLines.lean"],[383,413,"New/Spanning/Frames/FixedLines.lean"],[699,725,"New/Spanning/Frames/FixedLines.lean"],[757,779,"New/Spanning/Frames/FixedLines.lean"],[827,854,"New/Spanning/Frames/FixedLines.lean"]],
   [[259,268,"New/Spanning/Frames/TopCorrelation.lean"],[390,407,"New/Spanning/Frames/TopCorrelation.lean"],[440,465,"New/Spanning/Frames/TopCorrelation.lean"],[537,554,"New/Spanning/Frames/TopCorrelation.lean"],[699,725,"New/Spanning/Frames/TopCorrelation.lean"]],
   [[62,103,"New/Spanning/Frames/TopFloor.lean"],[353,379,"New/Spanning/Frames/TopFloor.lean"],[397,424,"New/Spanning/Frames/TopFloor.lean"],[426,457,"New/Spanning/Frames/TopFloor.lean"]],
   [[120,150,"New/Spanning/Frames/TopFloor.lean"],[189,206,"New/Spanning/Frames/TopFloor.lean"],[220,237,"New/Spanning/Frames/TopFloor.lean"],[238,285,"New/Spanning/Frames/TopFloor.lean"],[678,690,"New/Spanning/MainTerm/SiegelTopBound.lean"]],
   [[82,97,"New/Spanning/Frames/FiberMeasures.lean"],[293,315,"New/Spanning/Frames/FiberMeasures.lean"],[389,415,"New/Spanning/Frames/FiberMeasures.lean"],[476,509,"New/Spanning/Frames/FiberMeasures.lean"]],
   [[525,555,"New/Spanning/Frames/TopFloor.lean"],[556,584,"New/Spanning/Frames/TopFloor.lean"],[595,633,"New/Spanning/Frames/TopFloor.lean"],[697,730,"New/Spanning/Frames/TopFloor.lean"],[930,943,"New/Spanning/MainTerm/SiegelTopBound.lean"]],
   [[349,361,"New/Spanning/Frames/BesselVector.lean"],[324,342,"New/Spanning/Frames/FiniteShells.lean"],[543,552,"New/Spanning/Frames/TopFloor.lean"],[280,303,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[308,330,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[845,875,"New/Spanning/MainTerm/SiegelTopBound.lean"]],
   [[94,103,"New/Spanning/MainTerm/FillingLevel.lean"],[117,146,"New/Spanning/MainTerm/FillingLevel.lean"],[400,422,"New/Spanning/MainTerm/FillingLevel.lean"],[532,557,"New/Spanning/MainTerm/FillingLevel.lean"],[581,596,"New/Spanning/MainTerm/EnergyEstimate.lean"]],
   [[64,89,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[147,170,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[172,208,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[215,236,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[280,330,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[827,844,"New/Spanning/Frames/FixedLines.lean"]],
   [[49,83,"New/Spanning/MainTerm/FillingLevel.lean"],[173,225,"New/Spanning/MainTerm/GlobalToLocal.lean"],[275,294,"New/Spanning/MainTerm/GlobalToLocal.lean"],[317,351,"New/Spanning/MainTerm/GlobalToLocal.lean"],[383,454,"New/Spanning/MainTerm/GlobalToLocal.lean"]],
   [[41,65,"New/Spanning/MainTerm/KloostermanSum.lean"],[80,96,"New/Spanning/MainTerm/KloostermanSum.lean"],[155,184,"New/Spanning/MainTerm/KloostermanSum.lean"],[216,252,"New/Spanning/MainTerm/KloostermanSum.lean"]],
   [[715,748,"New/Spanning/MainTerm/GlobalToLocal.lean"],[785,804,"New/Spanning/MainTerm/GlobalToLocal.lean"],[845,868,"New/Spanning/MainTerm/GlobalToLocal.lean"],[884,914,"New/Spanning/MainTerm/GlobalToLocal.lean"],[922,940,"New/Spanning/MainTerm/GlobalToLocal.lean"]],
   [[551,578,"New/Spanning/MainTerm/SiegelTopBound.lean"],[579,606,"New/Spanning/MainTerm/SiegelTopBound.lean"],[607,615,"New/Spanning/MainTerm/SiegelTopBound.lean"],[120,149,"New/Spanning/Frames/TopFloor.lean"]],
   [[476,514,"New/Spanning/MainTerm/SiegelTopBound.lean"],[637,665,"New/Spanning/MainTerm/SiegelTopBound.lean"],[671,701,"New/Spanning/MainTerm/SiegelTopBound.lean"],[238,258,"New/Spanning/Frames/TopFloor.lean"]],
   [[182,202,"New/Spanning/MainTerm/SiegelTopBound.lean"],[423,454,"New/Spanning/MainTerm/SiegelTopBound.lean"],[516,547,"New/Spanning/MainTerm/SiegelTopBound.lean"],[738,770,"New/Spanning/MainTerm/SiegelTopBound.lean"],[476,494,"New/Spanning/Frames/FiberMeasures.lean"]],
   [[249,271,"New/Spanning/MainTerm/SiegelTopBound.lean"],[846,879,"New/Spanning/MainTerm/SiegelTopBound.lean"],[928,966,"New/Spanning/MainTerm/SiegelTopBound.lean"],[718,744,"New/Spanning/Frames/TopFloor.lean"]],
   [[485,509,"New/Spanning/MainTerm/GlobalSieve.lean"],[521,553,"New/Spanning/MainTerm/GlobalSieve.lean"],[580,616,"New/Spanning/MainTerm/GlobalSieve.lean"],[1168,1190,"New/Spanning/MainTerm/GlobalSieve.lean"],[263,284,"New/Spanning/MainTerm/SieveSystem.lean"]],
   [[126,141,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[68,97,"New/Spanning/MainTerm/Frequencies.lean"],[198,225,"New/Spanning/MainTerm/Frequencies.lean"],[253,279,"New/Spanning/MainTerm/Frequencies.lean"],[140,192,"New/Spanning/MainTerm/GlobalSieve.lean"],[818,847,"New/Spanning/MainTerm/GlobalSieve.lean"]],
   [[242,265,"New/Spanning/MainTerm/GlobalSieve.lean"],[270,295,"New/Spanning/MainTerm/GlobalSieve.lean"],[299,342,"New/Spanning/MainTerm/GlobalSieve.lean"],[369,389,"New/Spanning/MainTerm/GlobalSieve.lean"],[440,468,"New/Spanning/MainTerm/GlobalSieve.lean"]],
   [[416,433,"New/Spanning/MainTerm/GlobalSieve.lean"],[620,648,"New/Spanning/MainTerm/GlobalSieve.lean"],[653,688,"New/Spanning/MainTerm/GlobalSieve.lean"],[693,727,"New/Spanning/MainTerm/GlobalSieve.lean"],[731,741,"New/Spanning/MainTerm/GlobalSieve.lean"]],
   [[862,891,"New/Spanning/MainTerm/GlobalSieve.lean"],[974,1004,"New/Spanning/MainTerm/GlobalSieve.lean"],[1006,1027,"New/Spanning/MainTerm/GlobalSieve.lean"],[1043,1065,"New/Spanning/MainTerm/GlobalSieve.lean"],[1103,1126,"New/Spanning/MainTerm/GlobalSieve.lean"]],
   [[748,772,"New/Spanning/MainTerm/GlobalSieve.lean"],[1145,1181,"New/Spanning/MainTerm/GlobalSieve.lean"],[1190,1204,"New/Spanning/MainTerm/GlobalSieve.lean"],[286,327,"New/Spanning/MainTerm/FiniteSieveSystem.lean"],[581,614,"New/Spanning/MainTerm/EnergyEstimate.lean"]],
   [[368,406,"New/Spanning/MainTerm/EnergyEstimate.lean"],[422,458,"New/Spanning/MainTerm/EnergyEstimate.lean"],[507,545,"New/Spanning/MainTerm/EnergyEstimate.lean"]],
   [[59,86,"New/Spanning/MainTerm/SieveSystem.lean"],[147,192,"New/Spanning/MainTerm/SieveSystem.lean"],[263,273,"New/Spanning/MainTerm/SieveSystem.lean"],[281,311,"New/Spanning/MainTerm/SieveSystem.lean"]],
   [[68,98,"New/Spanning/MainTerm/EnergyEstimate.lean"],[288,344,"New/Spanning/MainTerm/EnergyEstimate.lean"],[581,614,"New/Spanning/MainTerm/EnergyEstimate.lean"],[631,685,"New/Spanning/MainTerm/EnergyEstimate.lean"],[69,83,"New/Spanning/RemainingTerms/Size.lean"]],
   [[84,96,"New/Spanning/Unfolding/Moments.lean"],[137,150,"New/Spanning/Unfolding/Moments.lean"],[153,173,"New/Spanning/Unfolding/Moments.lean"],[404,426,"New/Spanning/Unfolding/Moments.lean"],[160,177,"New/Spanning/SecondMoment/SpanningTheorem.lean"]],
   [[195,227,"New/Spanning/Unfolding/SquareExpansion.lean"],[327,344,"New/Spanning/Unfolding/SquareExpansion.lean"],[519,547,"New/Spanning/Unfolding/SquareExpansion.lean"],[737,750,"New/Spanning/RemainingTerms/Size.lean"],[549,591,"New/Spanning/Unfolding/Climbing.lean"]],
   [[240,261,"New/Spanning/RemainingTerms/Size.lean"],[440,466,"New/Spanning/RemainingTerms/Size.lean"],[483,512,"New/Spanning/RemainingTerms/Size.lean"],[643,687,"New/Spanning/RemainingTerms/Size.lean"],[746,785,"New/Spanning/RemainingTerms/Size.lean"]],
   [[308,312,"New/Spanning/RemainingTerms/Sum.lean"],[491,507,"New/Spanning/RemainingTerms/Sum.lean"],[606,638,"New/Spanning/RemainingTerms/Sum.lean"],[646,674,"New/Spanning/RemainingTerms/Sum.lean"],[708,722,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[248,288,"New/Spanning/RemainingTerms/Sum.lean"],[409,446,"New/Spanning/RemainingTerms/Sum.lean"],[676,696,"New/Spanning/RemainingTerms/Sum.lean"],[180,204,"New/Spanning/RemainingTerms/Size.lean"],[559,596,"New/Spanning/Unfolding/SquareExpansion.lean"]],
   [[448,473,"New/Spanning/RemainingTerms/Sum.lean"],[751,779,"New/Spanning/RemainingTerms/Sum.lean"],[599,622,"New/Spanning/Unfolding/SquareExpansion.lean"],[644,694,"New/Spanning/Unfolding/SquareExpansion.lean"]],
   [[197,229,"New/Spanning/Unfolding/Moments.lean"],[242,271,"New/Spanning/Unfolding/Moments.lean"],[298,320,"New/Spanning/Unfolding/Moments.lean"],[480,508,"New/Spanning/Unfolding/Moments.lean"],[529,549,"New/Spanning/Unfolding/Moments.lean"]],
   [[567,580,"New/Spanning/Unfolding/Moments.lean"],[449,476,"New/Spanning/Unfolding/MomentBounds.lean"],[211,245,"New/Spanning/Unfolding/MomentBounds.lean"],[484,497,"New/Spanning/Unfolding/MomentBounds.lean"]],
   [[98,134,"New/Spanning/SecondMoment/PositiveType.lean"],[147,175,"New/Spanning/SecondMoment/PositiveType.lean"],[176,209,"New/Spanning/SecondMoment/PositiveType.lean"],[345,368,"New/Spanning/Unfolding/MomentBounds.lean"],[369,391,"New/Spanning/Unfolding/MomentBounds.lean"]],
   [[308,319,"New/Spanning/Unfolding/MomentBounds.lean"],[259,305,"New/Spanning/Unfolding/MomentBounds.lean"],[399,429,"New/Spanning/Unfolding/MomentBounds.lean"],[430,448,"New/Spanning/Unfolding/MomentBounds.lean"],[498,513,"New/Spanning/Unfolding/MomentBounds.lean"],[567,580,"New/Spanning/Unfolding/Moments.lean"]],
   [[73,82,"New/Spanning/Unfolding/Moments.lean"],[599,620,"New/Spanning/Unfolding/Moments.lean"],[627,644,"New/Spanning/Unfolding/Moments.lean"],[645,667,"New/Spanning/Unfolding/Moments.lean"]],
   [[696,723,"New/Spanning/Unfolding/Moments.lean"],[746,785,"New/Spanning/Unfolding/Moments.lean"],[791,819,"New/Spanning/Unfolding/Moments.lean"],[840,871,"New/Spanning/Unfolding/Moments.lean"],[917,959,"New/Spanning/Unfolding/Moments.lean"],[991,1023,"New/Spanning/Unfolding/Moments.lean"],[1040,1058,"New/Spanning/Unfolding/Moments.lean"]],
   [[680,689,"New/Spanning/Unfolding/Moments.lean"],[1055,1086,"New/Spanning/Unfolding/Moments.lean"],[1117,1156,"New/Spanning/Unfolding/Moments.lean"],[1187,1210,"New/Spanning/Unfolding/Moments.lean"]],
   [[157,185,"New/Spanning/SecondMoment/FewTranslates.lean"],[236,258,"New/Spanning/SecondMoment/FewTranslates.lean"],[1224,1249,"New/Spanning/Unfolding/Moments.lean"],[256,280,"New/Spanning/SecondMoment/SpanningTheorem.lean"],[339,363,"New/Spanning/SecondMoment/SpanningTheorem.lean"]],
   [[519,547,"New/Spanning/Unfolding/SquareExpansion.lean"],[7,13,"New/Spanning/Unfolding/AmplitudeSums.lean"],[31,45,"New/Spanning/Unfolding/AmplitudeSums.lean"],[60,95,"New/Spanning/Unfolding/CutoffIntegral.lean"]],
   [[134,162,"New/Spanning/Unfolding/ReducedPoints.lean"],[308,337,"New/Spanning/Unfolding/ReducedPoints.lean"],[355,383,"New/Spanning/Unfolding/ReducedPoints.lean"],[470,507,"New/Spanning/Unfolding/ReducedPoints.lean"],[557,587,"New/Spanning/Unfolding/ReducedPoints.lean"],[617,631,"New/Spanning/Unfolding/ReducedPoints.lean"]],
   [[637,663,"New/Spanning/Unfolding/ReducedPoints.lean"],[115,145,"New/Spanning/Unfolding/Packing.lean"],[286,324,"New/Spanning/Unfolding/Packing.lean"],[325,343,"New/Spanning/Unfolding/Packing.lean"],[359,395,"New/Spanning/Unfolding/Packing.lean"],[462,505,"New/Spanning/Unfolding/Packing.lean"]],
   [[282,320,"New/Spanning/Unfolding/CutoffIntegral.lean"],[324,351,"New/Spanning/Unfolding/CutoffIntegral.lean"],[393,423,"New/Spanning/Unfolding/CutoffIntegral.lean"],[646,677,"New/Spanning/Unfolding/CutoffIntegral.lean"],[695,717,"New/Spanning/Unfolding/CutoffIntegral.lean"],[728,745,"New/Spanning/Unfolding/CutoffIntegral.lean"]],
   [[155,173,"New/Spanning/Unfolding/AmplitudeSums.lean"],[178,204,"New/Spanning/Unfolding/AmplitudeSums.lean"],[227,266,"New/Spanning/Unfolding/AmplitudeSums.lean"],[380,412,"New/Spanning/Unfolding/AmplitudeSums.lean"],[578,598,"New/Spanning/Unfolding/AmplitudeSums.lean"],[606,635,"New/Spanning/Unfolding/AmplitudeSums.lean"]],
   [[685,708,"New/Spanning/Unfolding/AmplitudeSums.lean"],[709,732,"New/Spanning/Unfolding/AmplitudeSums.lean"],[733,768,"New/Spanning/Unfolding/AmplitudeSums.lean"],[769,799,"New/Spanning/Unfolding/AmplitudeSums.lean"]],
   [[883,904,"New/Spanning/Unfolding/AmplitudeSums.lean"],[905,917,"New/Spanning/Unfolding/AmplitudeSums.lean"],[918,936,"New/Spanning/Unfolding/AmplitudeSums.lean"],[937,950,"New/Spanning/Unfolding/AmplitudeSums.lean"],[197,206,"New/Spanning/Unfolding/Moments.lean"]],
   [[801,838,"New/Spanning/Unfolding/AmplitudeSums.lean"],[841,863,"New/Spanning/Unfolding/AmplitudeSums.lean"],[865,876,"New/Spanning/Unfolding/AmplitudeSums.lean"]],
   [[522,536,"New/Spanning/Unfolding/Climbing.lean"],[588,604,"New/Spanning/Unfolding/Climbing.lean"],[605,614,"New/Spanning/Unfolding/Climbing.lean"],[615,623,"New/Spanning/Unfolding/Climbing.lean"]],
   [[549,568,"New/Spanning/Unfolding/Climbing.lean"],[569,575,"New/Spanning/Unfolding/Climbing.lean"],[362,395,"Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean"],[621,628,"New/Spanning/Unfolding/Climbing.lean"],[532,547,"New/Spanning/Unfolding/SquareExpansion.lean"]],
   [[647,663,"New/Spanning/Unfolding/Climbing.lean"],[688,703,"New/Spanning/Unfolding/Climbing.lean"],[704,727,"New/Spanning/Unfolding/Climbing.lean"],[737,763,"New/Spanning/Unfolding/Climbing.lean"],[764,778,"New/Spanning/Unfolding/Climbing.lean"]],
   [[775,797,"New/Spanning/Unfolding/Climbing.lean"],[802,820,"New/Spanning/Unfolding/Climbing.lean"],[840,852,"New/Spanning/Unfolding/Climbing.lean"],[1206,1223,"New/Spanning/Unfolding/Climbing.lean"]],
   [[131,152,"New/Spanning/Unfolding/Climbing.lean"],[209,228,"New/Spanning/Unfolding/Climbing.lean"],[950,982,"New/Spanning/Unfolding/Climbing.lean"],[990,1014,"New/Spanning/Unfolding/Climbing.lean"],[1024,1056,"New/Spanning/Unfolding/Climbing.lean"],[1102,1138,"New/Spanning/Unfolding/Climbing.lean"],[1145,1174,"New/Spanning/Unfolding/Climbing.lean"]],
   [[1206,1223,"New/Spanning/Unfolding/Climbing.lean"],[1231,1255,"New/Spanning/Unfolding/Climbing.lean"],[1256,1262,"New/Spanning/Unfolding/Climbing.lean"],[1264,1282,"New/Spanning/Unfolding/Climbing.lean"],[611,630,"New/Spanning/Unfolding/TermStructure.lean"]],
   [[216,261,"New/Spanning/Unfolding/TermStructure.lean"],[311,342,"New/Spanning/Unfolding/TermStructure.lean"],[466,486,"New/Spanning/Unfolding/TermStructure.lean"],[546,593,"New/Spanning/Unfolding/TermStructure.lean"],[639,667,"New/Spanning/Unfolding/TermStructure.lean"],[673,730,"New/Spanning/Unfolding/TermStructure.lean"]],
   [[750,768,"New/Spanning/Unfolding/TermStructure.lean"],[787,816,"New/Spanning/Unfolding/TermStructure.lean"],[830,849,"New/Spanning/Unfolding/TermStructure.lean"],[864,891,"New/Spanning/Unfolding/TermStructure.lean"],[327,344,"New/Spanning/Unfolding/SquareExpansion.lean"],[519,547,"New/Spanning/Unfolding/SquareExpansion.lean"]],
   [[864,879,"New/Spanning/Unfolding/TermStructure.lean"],[450,465,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[52,90,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[47,60,"New/Spanning/RemainingTerms/OrbitSize.lean"],[746,776,"New/Spanning/RemainingTerms/Size.lean"]],
   [[373,389,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[416,433,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[516,549,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[654,666,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[681,708,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[718,738,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"]],
   [[402,408,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[435,448,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[470,485,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[550,580,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[747,778,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[654,693,"New/Spanning/RemainingTerms/Size.lean"]],
   [[112,125,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[37,61,"New/Spanning/RemainingTerms/SchurTest.lean"],[66,83,"New/Spanning/RemainingTerms/SchurTest.lean"],[106,146,"New/Spanning/RemainingTerms/SchurTest.lean"],[876,902,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[73,106,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[382,429,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[453,494,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[607,643,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[644,692,"New/Spanning/RemainingTerms/OneRealPlace.lean"]],
   [[693,712,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[767,799,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[897,916,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[928,955,"New/Spanning/RemainingTerms/OneRealPlace.lean"],[960,1008,"New/Spanning/RemainingTerms/OneRealPlace.lean"]],
   [[91,131,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[220,229,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[354,392,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[55,102,"New/Spanning/RemainingTerms/FrameParts.lean"],[413,474,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[479,510,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[511,532,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[450,496,"New/Spanning/Unfolding/Packing.lean"],[285,314,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[595,631,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[73,101,"New/Spanning/RemainingTerms/ColumnLattice.lean"],[104,146,"New/Spanning/RemainingTerms/ColumnLattice.lean"],[147,179,"New/Spanning/RemainingTerms/ColumnLattice.lean"],[181,213,"New/Spanning/RemainingTerms/ColumnLattice.lean"],[214,237,"New/Spanning/RemainingTerms/ColumnLattice.lean"],[239,273,"New/Spanning/RemainingTerms/ColumnLattice.lean"]],
   [[148,194,"New/Spanning/RemainingTerms/SchurTest.lean"],[251,267,"New/Spanning/RemainingTerms/SchurTest.lean"],[281,322,"New/Spanning/RemainingTerms/SchurTest.lean"],[782,792,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[828,855,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[156,179,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[551,579,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[638,674,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[675,715,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[728,778,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[670,679,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[207,230,"New/Spanning/RemainingTerms/SchurTest.lean"],[806,816,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[876,913,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[921,954,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[963,1001,"New/Spanning/RemainingTerms/SchurOrbit.lean"]],
   [[146,158,"New/Spanning/RemainingTerms/OrbitSize.lean"],[324,361,"New/Spanning/RemainingTerms/OrbitSize.lean"],[363,390,"New/Spanning/RemainingTerms/OrbitSize.lean"],[111,134,"New/Spanning/RemainingTerms/OrbitSize.lean"],[489,513,"New/Spanning/RemainingTerms/Size.lean"],[514,551,"New/Spanning/RemainingTerms/Size.lean"]],
   [[261,292,"New/Spanning/RemainingTerms/FrameParts.lean"],[60,88,"New/Spanning/RemainingTerms/FrameCount.lean"],[90,113,"New/Spanning/RemainingTerms/FrameCount.lean"],[516,548,"New/Spanning/RemainingTerms/FrameParts.lean"],[559,594,"New/Spanning/RemainingTerms/FrameParts.lean"],[604,618,"New/Spanning/RemainingTerms/FrameParts.lean"]],
   [[325,349,"New/Spanning/RemainingTerms/FrameCount.lean"],[370,403,"New/Spanning/RemainingTerms/FrameCount.lean"],[470,492,"New/Spanning/RemainingTerms/FrameCount.lean"],[564,594,"New/Spanning/RemainingTerms/FrameCount.lean"],[672,735,"New/Spanning/RemainingTerms/FrameCount.lean"],[116,145,"New/Spanning/RemainingTerms/FrameCount.lean"]],
   [[757,770,"New/Spanning/RemainingTerms/Size.lean"],[654,692,"New/Spanning/RemainingTerms/Size.lean"],[956,978,"New/Spanning/RemainingTerms/SchurOrbit.lean"],[746,784,"New/Spanning/RemainingTerms/Size.lean"],[1,34,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[65,103,"New/Spanning/RemainingTerms/Data.lean"],[47,60,"New/Spanning/RemainingTerms/OrbitSize.lean"],[153,206,"New/Spanning/RemainingTerms/Sum.lean"],[182,211,"New/Spanning/RemainingTerms/Count.lean"]],
   [[161,169,"New/Spanning/Unfolding/Setup.lean"],[373,391,"New/Spanning/Unfolding/Setup.lean"],[487,538,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[597,629,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[629,649,"New/Spanning/RemainingTerms/Gain.lean"]],
   [[737,747,"New/Spanning/Unfolding/Setup.lean"],[572,596,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[702,733,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[775,802,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[818,830,"New/Spanning/Unfolding/BesselLevelStructure.lean"],[860,875,"New/Spanning/Unfolding/BesselLevelStructure.lean"]],
   [[40,76,"New/Spanning/RemainingTerms/Box.lean"],[77,104,"New/Spanning/RemainingTerms/Box.lean"],[145,181,"New/Spanning/RemainingTerms/Box.lean"],[200,224,"New/Spanning/RemainingTerms/Box.lean"],[272,333,"New/Spanning/RemainingTerms/Box.lean"],[541,582,"New/Spanning/Unfolding/Terms.lean"],[618,626,"New/Spanning/Unfolding/Terms.lean"]],
   [[269,277,"New/Spanning/Unfolding/Setup.lean"],[245,265,"New/Spanning/Unfolding/Terms.lean"],[302,344,"New/Spanning/Unfolding/Terms.lean"],[862,915,"New/Spanning/Unfolding/Link.lean"],[917,937,"New/Spanning/Unfolding/Link.lean"]],
   [[79,119,"New/Spanning/Unfolding/Link.lean"],[393,425,"New/Spanning/Unfolding/Link.lean"],[494,529,"New/Spanning/Unfolding/Link.lean"],[584,632,"New/Spanning/Unfolding/Link.lean"],[638,683,"New/Spanning/Unfolding/Link.lean"],[735,752,"New/Spanning/Unfolding/Link.lean"]],
   [[58,68,"New/Spanning/Unfolding/Terms.lean"],[55,72,"New/Spanning/RemainingTerms/Data.lean"],[492,529,"New/Spanning/RemainingTerms/Cut.lean"],[50,99,"New/Spanning/RemainingTerms/Gain.lean"],[466,486,"New/Spanning/Unfolding/TermStructure.lean"]],
   [[54,87,"New/Spanning/RemainingTerms/Denominators.lean"],[92,147,"New/Spanning/RemainingTerms/Denominators.lean"],[152,191,"New/Spanning/RemainingTerms/Denominators.lean"],[193,244,"New/Spanning/RemainingTerms/Denominators.lean"],[735,738,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"]],
   [[40,66,"New/Spanning/RemainingTerms/Data.lean"],[356,379,"New/Spanning/RemainingTerms/FrameParts.lean"],[318,333,"New/Spanning/RemainingTerms/Cut.lean"],[629,651,"New/Spanning/RemainingTerms/Gain.lean"],[702,711,"New/Spanning/RemainingTerms/Gain.lean"]],
   [[293,309,"New/Spanning/RemainingTerms/Discriminants.lean"],[324,363,"New/Spanning/RemainingTerms/Discriminants.lean"],[367,396,"New/Spanning/RemainingTerms/Discriminants.lean"],[501,538,"New/Spanning/RemainingTerms/Discriminants.lean"],[606,647,"New/Spanning/RemainingTerms/Discriminants.lean"]],
   [[322,372,"New/Spanning/RemainingTerms/SiegelLemma.lean"],[495,529,"New/Spanning/RemainingTerms/SiegelLemma.lean"],[530,581,"New/Spanning/RemainingTerms/SiegelLemma.lean"],[590,622,"New/Spanning/RemainingTerms/SiegelLemma.lean"],[630,681,"New/Spanning/RemainingTerms/SiegelLemma.lean"]],
   [[83,120,"New/Spanning/RemainingTerms/Discriminants.lean"],[124,193,"New/Spanning/RemainingTerms/Discriminants.lean"],[659,702,"New/Spanning/RemainingTerms/Discriminants.lean"],[710,734,"New/Spanning/RemainingTerms/Discriminants.lean"],[570,586,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"]],
   [[165,169,"New/Spanning/Unfolding/Setup.lean"],[88,129,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[147,204,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[319,372,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[373,442,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[521,527,"New/Spanning/Unfolding/Setup.lean"]],
   [[452,467,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[516,565,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[597,657,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[688,769,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"],[774,826,"New/Spanning/RemainingTerms/LatticesOfCorank.lean"]],
   [[458,466,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"],[116,145,"New/Spanning/RemainingTerms/FrameCount.lean"],[108,155,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[356,398,"New/Spanning/RemainingTerms/FrameParts.lean"],[528,567,"New/Spanning/RemainingTerms/FramesOverLattice.lean"]],
   [[435,479,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[360,421,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[337,359,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[275,330,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[178,226,"New/Spanning/RemainingTerms/FramesOverLattice.lean"]],
   [[485,523,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[528,580,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[585,606,"New/Spanning/RemainingTerms/FramesOverLattice.lean"],[52,62,"New/Spanning/RemainingTerms/Count.lean"],[130,174,"New/Spanning/RemainingTerms/Count.lean"],[484,496,"New/Spanning/Unfolding/Terms.lean"]],
   [[446,480,"New/Spanning/Unfolding/Link.lean"],[703,733,"New/Spanning/Unfolding/Link.lean"],[55,74,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"],[78,99,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"],[100,165,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"]],
   [[212,260,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"],[262,319,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"],[211,236,"New/Spanning/RemainingTerms/LinkLattice.lean"],[242,289,"New/Spanning/RemainingTerms/LinkLattice.lean"],[718,735,"New/Spanning/RemainingTerms/BorderedDeterminant.lean"]],
   [[381,446,"New/Spanning/RemainingTerms/OrthogonalLifts.lean"],[341,376,"New/Spanning/RemainingTerms/LinkLattice.lean"],[444,488,"New/Spanning/RemainingTerms/LinkLattice.lean"],[499,513,"New/Spanning/RemainingTerms/LinkLattice.lean"],[751,791,"New/Spanning/RemainingTerms/LinkLattice.lean"],[795,840,"New/Spanning/RemainingTerms/LinkLattice.lean"]],
   [[48,89,"New/Spanning/RemainingTerms/LinkVectors.lean"],[238,272,"New/Spanning/RemainingTerms/LinkVectors.lean"],[303,345,"New/Spanning/RemainingTerms/LinkVectors.lean"],[347,395,"New/Spanning/RemainingTerms/LinkVectors.lean"],[160,200,"New/Spanning/RemainingTerms/Cut.lean"],[208,253,"New/Spanning/RemainingTerms/Cut.lean"]],
   [[110,154,"New/Spanning/RemainingTerms/Cut.lean"],[255,291,"New/Spanning/RemainingTerms/Cut.lean"],[364,396,"New/Spanning/RemainingTerms/Cut.lean"],[452,484,"New/Spanning/RemainingTerms/Cut.lean"],[543,607,"New/Spanning/RemainingTerms/Cut.lean"],[608,642,"New/Spanning/RemainingTerms/Cut.lean"]],
   [[761,803,"New/Spanning/Unfolding/Link.lean"],[645,686,"New/Spanning/RemainingTerms/Cut.lean"],[122,156,"New/Spanning/RemainingTerms/Gain.lean"],[212,265,"New/Spanning/RemainingTerms/Gain.lean"],[274,301,"New/Spanning/RemainingTerms/Gain.lean"],[316,348,"New/Spanning/RemainingTerms/Gain.lean"]],
   [[464,514,"New/Spanning/RemainingTerms/Gain.lean"],[572,627,"New/Spanning/RemainingTerms/Gain.lean"],[629,668,"New/Spanning/RemainingTerms/Gain.lean"],[702,751,"New/Spanning/RemainingTerms/Gain.lean"],[756,804,"New/Spanning/RemainingTerms/Gain.lean"],[806,822,"New/Spanning/RemainingTerms/Gain.lean"]],
   [[373,411,"New/Spanning/RemainingTerms/Gain.lean"],[412,443,"New/Spanning/RemainingTerms/Gain.lean"],[806,822,"New/Spanning/RemainingTerms/Gain.lean"],[826,855,"New/Spanning/RemainingTerms/Gain.lean"]],
   [[541,581,"New/Spanning/Unfolding/Terms.lean"],[793,805,"New/Spanning/RemainingTerms/Gain.lean"],[867,919,"New/Spanning/RemainingTerms/Gain.lean"],[89,134,"New/Spanning/RemainingTerms/Sum.lean"],[141,151,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[63,99,"New/Spanning/RemainingTerms/Count.lean"],[102,124,"New/Spanning/RemainingTerms/Count.lean"],[125,178,"New/Spanning/RemainingTerms/Count.lean"],[187,211,"New/Spanning/RemainingTerms/Count.lean"],[104,109,"New/Spanning/Unfolding/Terms.lean"],[57,65,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[153,206,"New/Spanning/RemainingTerms/Sum.lean"],[208,232,"New/Spanning/RemainingTerms/Sum.lean"],[233,246,"New/Spanning/RemainingTerms/Sum.lean"],[248,283,"New/Spanning/RemainingTerms/Sum.lean"],[284,306,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[310,331,"New/Spanning/RemainingTerms/Sum.lean"],[85,99,"New/Spanning/RemainingTerms/Gain.lean"],[335,378,"New/Spanning/RemainingTerms/Sum.lean"],[384,426,"New/Spanning/RemainingTerms/Sum.lean"],[427,448,"New/Spanning/RemainingTerms/Sum.lean"],[513,521,"New/Spanning/Unfolding/Setup.lean"]],
   [[826,855,"New/Spanning/RemainingTerms/Gain.lean"],[454,485,"New/Spanning/RemainingTerms/Sum.lean"],[504,547,"New/Spanning/RemainingTerms/Sum.lean"],[606,655,"New/Spanning/RemainingTerms/Sum.lean"],[682,715,"New/Spanning/RemainingTerms/Sum.lean"],[759,805,"New/Spanning/RemainingTerms/Sum.lean"]],
   [[723,753,"New/Spanning/Unfolding/PoincareSeries.lean"],[606,655,"New/Spanning/RemainingTerms/Sum.lean"],[695,727,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[64,89,"New/Spanning/Unfolding/PoincareSeries.lean"],[58,102,"New/Spanning/Unfolding/FillingAdmissible.lean"],[210,251,"New/Spanning/Unfolding/PoincareSeries.lean"]],
   [[229,279,"New/Spanning/Unfolding/ReducedGroups.lean"],[318,357,"New/Spanning/Unfolding/ReducedGroups.lean"],[526,535,"New/Spanning/Unfolding/ReducedGroups.lean"],[573,631,"New/Spanning/Unfolding/ReducedGroups.lean"],[591,598,"New/Spanning/Unfolding/FillingAdmissible.lean"]],
   [[12,25,"Lib/General/Groups/IndexOfProduct.lean"],[338,378,"New/Spanning/Unfolding/FillingAdmissible.lean"],[537,570,"New/Spanning/Unfolding/ReducedGroups.lean"],[384,401,"New/Spanning/Unfolding/FillingAdmissible.lean"]],
   [[108,130,"New/Spanning/Unfolding/FrameMass.lean"],[239,278,"New/Spanning/Unfolding/FrameMass.lean"],[329,354,"New/Spanning/Unfolding/FrameMass.lean"],[435,442,"New/Spanning/Unfolding/FillingAdmissible.lean"],[517,558,"New/Spanning/Unfolding/FillingAdmissible.lean"]],
   [[501,535,"New/Spanning/Unfolding/Setup.lean"],[278,311,"New/Spanning/Unfolding/FillingAdmissible.lean"],[604,644,"New/Spanning/Unfolding/FillingAdmissible.lean"],[692,723,"New/Spanning/Unfolding/FillingAdmissible.lean"],[741,783,"New/Spanning/Unfolding/FillingAdmissible.lean"]],
   [[933,967,"New/Spanning/Unfolding/PoincareSeries.lean"],[982,1027,"New/Spanning/Unfolding/PoincareSeries.lean"],[116,139,"New/Spanning/Unfolding/FillingAdmissible.lean"]],
   [[449,491,"New/UpperBound/Size/ShortColumns.lean"],[681,705,"New/UpperBound/Size/ShortColumns.lean"],[723,760,"New/UpperBound/Size/ShortColumns.lean"]],
   [[155,184,"New/UpperBound/Size/ShortColumns.lean"],[339,386,"New/UpperBound/Size/ShortColumns.lean"],[857,899,"New/UpperBound/Size/ShortColumns.lean"],[923,956,"New/UpperBound/Size/ShortColumns.lean"],[965,1017,"New/UpperBound/Size/ShortColumns.lean"]],
   [[255,285,"New/Spanning/Unfolding/PoincareSeries.lean"],[307,342,"New/Spanning/Unfolding/PoincareSeries.lean"],[596,618,"New/Spanning/Unfolding/PoincareSeries.lean"]],
   [[349,387,"New/Spanning/Unfolding/PoincareSeries.lean"],[388,433,"New/Spanning/Unfolding/PoincareSeries.lean"],[471,513,"New/Spanning/Unfolding/PoincareSeries.lean"],[514,571,"New/Spanning/Unfolding/PoincareSeries.lean"]],
   [[619,657,"New/Spanning/Unfolding/PoincareSeries.lean"],[677,709,"New/Spanning/Unfolding/PoincareSeries.lean"],[711,733,"New/Spanning/Unfolding/PoincareSeries.lean"],[734,795,"New/Spanning/Unfolding/PoincareSeries.lean"]],
   [[153,170,"Lib/Weil/Periods/Equivariant.lean"],[220,257,"Lib/Weil/Periods/Equivariant.lean"],[276,310,"Lib/Weil/Periods/Equivariant.lean"],[362,412,"Lib/Weil/Periods/Equivariant.lean"],[123,169,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[49,62,"New/Spanning/Unfolding/BesselFormula.lean"],[218,249,"New/Spanning/Unfolding/BesselFormula.lean"],[330,372,"New/Spanning/Unfolding/BesselFormula.lean"],[375,425,"New/Spanning/Unfolding/BesselFormula.lean"],[281,302,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[92,128,"Lib/Weil/Periods/RealAndFinitePoints.lean"],[130,177,"Lib/Weil/Periods/RealAndFinitePoints.lean"],[428,482,"New/Spanning/Unfolding/SeriesPeriod.lean"],[483,542,"New/Spanning/Unfolding/SeriesPeriod.lean"],[546,601,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[222,233,"New/Spanning/Unfolding/SeriesPeriod.lean"],[309,335,"New/Spanning/Unfolding/SeriesPeriod.lean"],[336,353,"New/Spanning/Unfolding/SeriesPeriod.lean"],[654,681,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[620,650,"New/Spanning/Unfolding/SeriesPeriod.lean"],[665,681,"New/Spanning/Unfolding/SeriesPeriod.lean"],[695,727,"New/Spanning/Unfolding/SeriesPeriod.lean"],[730,755,"New/Spanning/Unfolding/SeriesPeriod.lean"],[125,139,"New/Spanning/Unfolding/FillingAdmissible.lean"],[158,185,"New/Spanning/SecondMoment/SpanningTheorem.lean"]],
   [[730,755,"New/Spanning/Unfolding/SeriesPeriod.lean"],[125,138,"New/Spanning/Unfolding/FillingAdmissible.lean"],[78,107,"New/Spanning/SecondMoment/SpanningTheorem.lean"],[311,331,"New/Spanning/SecondMoment/SpanningTheorem.lean"],[980,996,"New/UpperBound/Objects/Columns.lean"]],
   [[49,72,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[113,157,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[341,386,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[389,408,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[281,301,"New/UpperBound/Objects/Rows.lean"]],
   [[46,90,"New/Spanning/MainTerm/BadTypes.lean"],[101,133,"New/Spanning/MainTerm/BadTypes.lean"],[137,193,"New/Spanning/MainTerm/BadTypes.lean"],[204,225,"New/Spanning/MainTerm/BadTypes.lean"],[228,274,"New/Spanning/MainTerm/BadTypes.lean"]],
   [[122,138,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[361,380,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[409,427,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"]],
   [[247,281,"New/UpperBound/Objects/LabelsAndIndexTypes.lean"],[653,667,"New/UpperBound/Objects/Columns.lean"],[178,205,"New/UpperBound/Objects/Rows.lean"],[1144,1179,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"]],
   [[38,100,"New/UpperBound/Objects/InsertBlock.lean"],[138,182,"New/UpperBound/Objects/InsertBlock.lean"],[250,291,"New/UpperBound/Objects/InsertBlock.lean"],[292,336,"New/UpperBound/Objects/InsertBlock.lean"]],
   [[52,105,"New/UpperBound/Objects/Parameters.lean"],[172,200,"New/UpperBound/Objects/Parameters.lean"],[345,372,"New/UpperBound/Objects/Parameters.lean"],[504,537,"New/UpperBound/Objects/Parameters.lean"],[920,961,"New/UpperBound/Objects/Parameters.lean"],[972,991,"New/UpperBound/Objects/Parameters.lean"]],
   [[53,85,"New/UpperBound/Objects/Weights.lean"],[229,279,"New/UpperBound/Objects/Weights.lean"],[291,314,"New/UpperBound/Objects/Weights.lean"],[343,370,"New/UpperBound/Objects/Weights.lean"],[78,83,"Lib/Weil/CompactLift/ThetaKernelDefs.lean"]],
   [[71,85,"New/UpperBound/Objects/Weights.lean"],[478,508,"New/UpperBound/Objects/Weights.lean"],[523,548,"New/UpperBound/Objects/Weights.lean"],[617,659,"New/UpperBound/Objects/Weights.lean"]],
   [[675,696,"New/UpperBound/Objects/Columns.lean"],[701,749,"New/UpperBound/Objects/Columns.lean"],[771,818,"New/UpperBound/Objects/Columns.lean"],[562,589,"New/UpperBound/Objects/Weights.lean"]],
   [[133,163,"Lib/Weil/CompactLift/ThetaKernelDefs.lean"],[184,224,"Lib/Weil/CompactLift/ThetaKernelDefs.lean"],[324,372,"Lib/Weil/CompactLift/ThetaKernelDefs.lean"],[374,414,"Lib/Weil/CompactLift/ThetaKernelDefs.lean"],[193,229,"Lib/Weil/CompactLift/DefiniteThetaLift.lean"],[284,324,"Lib/Weil/CompactLift/DefiniteThetaLift.lean"]],
   [[136,178,"New/UpperBound/Objects/LiftChains.lean"],[185,224,"New/UpperBound/Objects/LiftChains.lean"],[225,257,"New/UpperBound/Objects/LiftChains.lean"],[258,278,"New/UpperBound/Objects/LiftChains.lean"],[510,547,"New/UpperBound/Objects/LiftChains.lean"]],
   [[284,337,"New/UpperBound/Objects/LiftChains.lean"],[40,85,"New/UpperBound/Size/ClassCount.lean"],[86,121,"New/UpperBound/Size/ClassCount.lean"],[122,155,"New/UpperBound/Size/ClassCount.lean"],[156,190,"New/UpperBound/Size/ClassCount.lean"]],
   [[97,138,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[501,540,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[541,578,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[624,652,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[842,907,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"]],
   [[50,124,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[228,258,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[259,289,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[291,310,"New/UpperBound/Objects/LiftLawsModuloN.lean"]],
   [[772,808,"New/UpperBound/Size/ShortColumns.lean"],[592,654,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[777,802,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[89,128,"New/UpperBound/Objects/CharactersAtLevel.lean"],[152,200,"New/UpperBound/Objects/CharactersAtLevel.lean"]],
   [[154,203,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[296,310,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[693,736,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[737,769,"New/UpperBound/Objects/LiftLawsModuloN.lean"]],
   [[808,837,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[850,873,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[875,905,"New/UpperBound/Objects/LiftLawsModuloN.lean"],[906,936,"New/UpperBound/Objects/LiftLawsModuloN.lean"]],
   [[92,128,"New/UpperBound/Objects/Columns.lean"],[381,425,"New/UpperBound/Objects/Columns.lean"],[456,502,"New/UpperBound/Objects/Columns.lean"],[522,570,"New/UpperBound/Objects/Columns.lean"],[909,921,"New/UpperBound/Objects/Columns.lean"]],
   [[867,896,"New/UpperBound/Objects/Columns.lean"],[922,956,"New/UpperBound/Objects/Columns.lean"],[960,972,"New/UpperBound/Objects/Columns.lean"],[986,1010,"New/UpperBound/Objects/Columns.lean"]],
   [[244,276,"New/UpperBound/Objects/Rows.lean"],[399,432,"New/UpperBound/Objects/Rows.lean"],[810,874,"New/UpperBound/Objects/Rows.lean"],[82,125,"New/UpperBound/Objects/RowChain.lean"],[323,357,"New/UpperBound/Objects/RowChain.lean"],[411,456,"New/UpperBound/Objects/RowChain.lean"]],
   [[78,97,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[244,315,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[46,88,"New/UpperBound/Seesaw/GluedLevel.lean"],[95,165,"New/UpperBound/Seesaw/GluedLevel.lean"],[357,411,"New/UpperBound/Objects/RowChain.lean"]],
   [[128,185,"Lib/Weil/Seesaw.lean"],[376,435,"Lib/Weil/Seesaw.lean"],[512,552,"Lib/Weil/Seesaw.lean"],[581,612,"Lib/Weil/Seesaw.lean"],[620,681,"Lib/Weil/Seesaw.lean"],[682,741,"Lib/Weil/Seesaw.lean"]],
   [[626,694,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[770,820,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[1030,1076,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[1082,1128,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[1144,1180,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"]],
   [[90,128,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[265,301,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[316,368,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[487,550,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[554,602,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"]],
   [[836,873,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[929,982,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[988,1026,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[1167,1199,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"]],
   [[1140,1157,"New/UpperBound/Seesaw/EdgePairEvaluation.lean"],[36,61,"New/UpperBound/Objects/PoincareMap.lean"],[131,153,"New/UpperBound/Objects/PoincareMap.lean"],[155,186,"New/UpperBound/Objects/PoincareMap.lean"],[188,214,"New/UpperBound/Objects/PoincareMap.lean"],[695,727,"New/Spanning/Unfolding/SeriesPeriod.lean"]],
   [[72,101,"New/UpperBound/Objects/PoincareMap.lean"],[102,127,"New/UpperBound/Objects/PoincareMap.lean"],[215,239,"New/UpperBound/Objects/PoincareMap.lean"],[240,259,"New/UpperBound/Objects/PoincareMap.lean"]],
   [[215,259,"New/UpperBound/Objects/PoincareMap.lean"],[91,105,"Lib/Weil/MixedModel/AdaptedSplitting.lean"],[163,209,"Lib/Weil/MixedModel/AdaptedSplitting.lean"],[263,305,"Lib/Weil/MixedModel/AdaptedSplitting.lean"],[273,289,"Lib/Weil/Periods/ConstantTerm.lean"],[518,533,"Lib/Weil/Periods/Unfolding.lean"]],
   [[100,134,"Lib/Weil/Periods/Grading.lean"],[157,184,"Lib/Weil/Periods/Grading.lean"],[209,226,"Lib/Weil/Periods/Grading.lean"],[466,497,"Lib/Weil/Periods/Grading.lean"],[556,598,"Lib/Weil/Periods/Grading.lean"],[609,630,"Lib/Weil/Periods/Grading.lean"]],
   [[337,382,"Lib/Weil/Periods/Grading.lean"],[809,848,"Lib/Weil/Periods/Grading.lean"],[875,931,"Lib/Weil/Periods/Grading.lean"],[47,81,"Lib/Weil/Periods/StringPowers.lean"],[121,151,"Lib/Weil/Periods/StringPowers.lean"],[235,246,"Lib/Weil/Periods/StringPowers.lean"],[276,304,"Lib/Weil/Periods/StringPowers.lean"]],
   [[264,289,"Lib/Weil/Periods/ConstantTerm.lean"],[304,336,"Lib/Weil/Periods/ConstantTerm.lean"],[374,418,"Lib/Weil/Periods/ConstantTerm.lean"],[419,457,"Lib/Weil/Periods/ConstantTerm.lean"],[468,491,"Lib/Weil/Periods/ConstantTerm.lean"],[538,578,"Lib/Weil/Periods/ConstantTerm.lean"]],
   [[533,538,"Lib/Weil/Periods/BesselIntegral.lean"],[747,783,"Lib/Weil/Periods/ConstantTerm.lean"],[800,828,"Lib/Weil/Periods/ConstantTerm.lean"],[228,249,"Lib/Weil/Periods/Unfolding.lean"]],
   [[133,157,"Lib/Weil/Periods/BesselIntegral.lean"],[257,272,"Lib/Weil/Periods/BesselIntegral.lean"],[136,167,"Lib/Weil/Periods/Unfolding.lean"],[206,227,"Lib/Weil/Periods/Unfolding.lean"],[250,290,"Lib/Weil/Periods/Unfolding.lean"],[295,319,"Lib/Weil/Periods/Unfolding.lean"]],
   [[550,584,"Lib/Weil/Periods/BesselIntegral.lean"],[722,773,"Lib/Weil/Periods/BesselIntegral.lean"],[774,825,"Lib/Weil/Periods/BesselIntegral.lean"],[320,336,"Lib/Weil/Periods/Unfolding.lean"],[346,369,"Lib/Weil/Periods/Unfolding.lean"]],
   [[354,369,"Lib/Weil/Periods/Grading.lean"],[581,614,"Lib/Weil/Periods/ConstantTerm.lean"],[615,658,"Lib/Weil/Periods/ConstantTerm.lean"],[680,721,"Lib/Weil/Periods/BesselIntegral.lean"],[370,399,"Lib/Weil/Periods/Unfolding.lean"]],
   [[55,83,"Lib/Weil/Periods/Unfolding.lean"],[327,336,"Lib/Weil/Periods/Unfolding.lean"],[404,431,"Lib/Weil/Periods/Unfolding.lean"],[435,458,"Lib/Weil/Periods/Unfolding.lean"],[829,851,"Lib/Weil/Periods/ConstantTerm.lean"],[876,913,"Lib/Weil/Periods/ConstantTerm.lean"]],
   [[459,482,"Lib/Weil/Periods/Unfolding.lean"],[483,517,"Lib/Weil/Periods/Unfolding.lean"],[518,553,"Lib/Weil/Periods/Unfolding.lean"],[554,582,"Lib/Weil/Periods/Unfolding.lean"],[408,434,"Lib/Weil/Periods/BesselIntegral.lean"]],
   [[79,101,"Lib/Weil/Periods/PointLattice.lean"],[121,165,"Lib/Weil/Periods/PointLattice.lean"],[188,222,"Lib/Weil/Periods/PointLattice.lean"],[262,288,"Lib/Weil/Periods/PointLattice.lean"],[326,363,"Lib/Weil/Periods/PointLattice.lean"],[372,383,"Lib/Weil/Periods/PointLattice.lean"]],
   [[45,80,"Lib/Weil/Periods/GradedLattice.lean"],[132,156,"Lib/Weil/Periods/GradedLattice.lean"],[192,212,"Lib/Weil/Periods/GradedLattice.lean"],[235,266,"Lib/Weil/Periods/GradedLattice.lean"],[282,331,"Lib/Weil/Periods/GradedLattice.lean"]],
   [[74,93,"New/UpperBound/Seesaw/Frequency.lean"],[172,206,"New/UpperBound/Seesaw/Frequency.lean"],[229,266,"New/UpperBound/Seesaw/Frequency.lean"],[267,306,"New/UpperBound/Seesaw/Frequency.lean"],[307,346,"New/UpperBound/Seesaw/Frequency.lean"]],
   [[44,61,"New/UpperBound/Seesaw/LevelIdeles.lean"],[62,85,"New/UpperBound/Seesaw/LevelIdeles.lean"],[86,115,"New/UpperBound/Seesaw/LevelIdeles.lean"],[116,134,"New/UpperBound/Seesaw/LevelIdeles.lean"],[135,154,"New/UpperBound/Seesaw/LevelIdeles.lean"],[224,257,"New/UpperBound/Seesaw/StandardLines.lean"]],
   [[65,99,"New/UpperBound/Seesaw/StandardLines.lean"],[288,323,"New/UpperBound/Seesaw/StandardLines.lean"],[386,430,"New/UpperBound/Seesaw/StandardLines.lean"],[431,477,"New/UpperBound/Seesaw/StandardLines.lean"],[289,304,"Lib/Weil/Periods/StringPowers.lean"]],
   [[372,383,"Lib/Weil/Periods/PointLattice.lean"],[431,477,"New/UpperBound/Seesaw/StandardLines.lean"],[307,346,"New/UpperBound/Seesaw/Frequency.lean"],[144,165,"New/UpperBound/Seesaw/Sandwich.lean"]],
   [[478,513,"New/UpperBound/Seesaw/StandardLines.lean"],[514,569,"New/UpperBound/Seesaw/StandardLines.lean"],[58,86,"New/UpperBound/Seesaw/Sandwich.lean"],[112,143,"New/UpperBound/Seesaw/Sandwich.lean"],[170,207,"New/UpperBound/Seesaw/Sandwich.lean"],[208,234,"New/UpperBound/Seesaw/Sandwich.lean"]],
   [[209,221,"Lib/Weil/Periods/PointLattice.lean"],[115,153,"Lib/Weil/Periods/LatticeBounds.lean"],[429,467,"Lib/Weil/Periods/PointLattice.lean"],[154,194,"Lib/Weil/Periods/LatticeBounds.lean"],[195,225,"Lib/Weil/Periods/LatticeBounds.lean"],[238,267,"New/UpperBound/Seesaw/Sandwich.lean"]],
   [[43,63,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[78,104,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[126,155,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[156,209,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"]],
   [[210,242,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[243,266,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[285,321,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[322,366,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[367,398,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[399,426,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"]],
   [[367,383,"New/UpperBound/Seesaw/IntegralAsCosetSum.lean"],[584,609,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[610,636,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[637,674,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[688,709,"New/UpperBound/Seesaw/UnfoldingStages.lean"]],
   [[245,277,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[307,355,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[410,456,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[457,486,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[525,554,"New/UpperBound/Seesaw/UnfoldingStages.lean"]],
   [[128,159,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[716,754,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[761,805,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[807,837,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[838,855,"New/UpperBound/Seesaw/UnfoldingStages.lean"]],
   [[208,234,"New/UpperBound/Seesaw/Sandwich.lean"],[910,933,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1012,1041,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1069,1103,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1150,1169,"New/UpperBound/Seesaw/UnfoldingStages.lean"]],
   [[943,976,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1044,1068,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1104,1137,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[1138,1170,"New/UpperBound/Seesaw/UnfoldingStages.lean"],[73,91,"New/UpperBound/Seesaw/Cut.lean"],[100,125,"New/UpperBound/Seesaw/Cut.lean"]],
   [[127,155,"New/UpperBound/Seesaw/Cut.lean"],[157,172,"New/UpperBound/Seesaw/Cut.lean"],[246,273,"New/UpperBound/Seesaw/Cut.lean"],[321,349,"New/UpperBound/Seesaw/Cut.lean"],[356,373,"New/UpperBound/Seesaw/Cut.lean"]],
   [[168,210,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[287,326,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[358,386,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[413,445,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[446,484,"New/UpperBound/Seesaw/SeesawIdentity.lean"]],
   [[90,124,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[491,508,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[540,563,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[564,587,"New/UpperBound/Seesaw/SeesawIdentity.lean"]],
   [[94,125,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[128,148,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[149,176,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[430,462,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[464,503,"New/UpperBound/Seesaw/NeighbourLattice.lean"]],
   [[569,599,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[838,873,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[931,962,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[973,995,"New/UpperBound/Seesaw/NeighbourLattice.lean"],[996,1041,"New/UpperBound/Seesaw/NeighbourLattice.lean"]],
   [[204,220,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[329,369,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[565,586,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[596,628,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[657,682,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[730,758,"New/UpperBound/Seesaw/AdmissibleEvaluation.lean"],[167,204,"New/UpperBound/Seesaw/GoodDatum.lean"]],
   [[118,153,"New/UpperBound/Seesaw/NeighbourVacuum.lean"],[279,317,"New/UpperBound/Seesaw/NeighbourVacuum.lean"],[318,373,"New/UpperBound/Seesaw/NeighbourVacuum.lean"],[459,491,"New/UpperBound/Seesaw/GoodDatum.lean"],[494,532,"New/UpperBound/Seesaw/GoodDatum.lean"],[535,575,"New/UpperBound/Seesaw/GoodDatum.lean"],[592,617,"New/UpperBound/Seesaw/SeesawIdentity.lean"]],
   [[182,211,"New/UpperBound/Seesaw/Cut.lean"],[274,317,"New/UpperBound/Seesaw/Cut.lean"],[509,535,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[954,965,"New/UpperBound/Objects/Columns.lean"]],
   [[650,680,"New/UpperBound/Seesaw/AdmissibleCombinations.lean"],[624,640,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[641,660,"New/UpperBound/Seesaw/SeesawIdentity.lean"],[954,965,"New/UpperBound/Objects/Columns.lean"],[168,176,"New/Reduction/ShortAndEnough.lean"],[212,225,"New/Reduction/ShortAndEnough.lean"]],
   [[49,78,"Lib/Weil/Construction/HeisenbergModel.lean"],[144,172,"Lib/Weil/Construction/HeisenbergModel.lean"],[95,117,"Lib/Weil/Construction/VacuumProjections.lean"],[118,152,"New/UpperBound/Seesaw/NeighbourVacuum.lean"]],
   [[82,99,"Lib/Weil/Construction/HeisenbergModel.lean"],[181,212,"Lib/Weil/Construction/HeisenbergModel.lean"],[290,310,"Lib/Weil/Construction/HeisenbergModel.lean"],[347,380,"Lib/Weil/Construction/HeisenbergModel.lean"],[469,504,"Lib/Weil/Construction/HeisenbergModel.lean"]],
   [[569,596,"Lib/Weil/Construction/HeisenbergModel.lean"],[613,638,"Lib/Weil/Construction/HeisenbergModel.lean"],[639,665,"Lib/Weil/Construction/HeisenbergModel.lean"],[727,740,"Lib/Weil/Construction/HeisenbergModel.lean"]],
   [[100,118,"Lib/Weil/Construction/HeisenbergModel.lean"],[81,104,"Lib/Weil/Construction/WeilOperators.lean"],[198,230,"Lib/Weil/Construction/WeilOperators.lean"],[232,266,"Lib/Weil/Construction/WeilOperators.lean"]],
   [[58,98,"Lib/Weil/Construction/WeilData.lean"],[141,154,"Lib/Weil/Construction/WeilData.lean"],[225,271,"Lib/Weil/Construction/FiniteMultiplier.lean"],[348,381,"Lib/Weil/Construction/FiniteMultiplier.lean"],[381,425,"Lib/Weil/Construction/FiniteMultiplier.lean"]],
   [[483,493,"Lib/Weil/Construction/FiniteMultiplier.lean"],[560,589,"Lib/Weil/Construction/FiniteMultiplier.lean"],[627,654,"Lib/Weil/Construction/FiniteMultiplier.lean"],[686,708,"Lib/Weil/Construction/FiniteMultiplier.lean"],[897,937,"Lib/Weil/Construction/FiniteMultiplier.lean"],[979,995,"Lib/Weil/Construction/FiniteMultiplier.lean"]],
   [[141,185,"Lib/Weil/Construction/FiniteCocycle.lean"],[187,222,"Lib/Weil/Construction/FiniteCocycle.lean"],[282,317,"Lib/Weil/Construction/FiniteCocycle.lean"],[405,439,"Lib/Weil/Construction/FiniteCocycle.lean"],[440,454,"Lib/Weil/Construction/FiniteCocycle.lean"]],
   [[340,367,"Lib/Weil/Construction/FiniteCocycle.lean"],[368,396,"Lib/Weil/Construction/FiniteCocycle.lean"],[58,95,"Lib/Weil/Construction/FiniteMultiplier.lean"],[96,139,"Lib/Weil/Construction/FiniteMultiplier.lean"],[454,469,"Lib/Weil/Construction/FiniteCocycle.lean"]],
   [[152,205,"Lib/Weil/Construction/AdelicRepresentation.lean"],[490,510,"Lib/Weil/Construction/AdelicRepresentation.lean"],[603,642,"Lib/Weil/Construction/AdelicRepresentation.lean"],[682,731,"Lib/Weil/Construction/AdelicRepresentation.lean"],[739,775,"Lib/Weil/Construction/AdelicRepresentation.lean"]],
   [[808,837,"Lib/Weil/Construction/AdelicRepresentation.lean"],[922,947,"Lib/Weil/Construction/AdelicRepresentation.lean"],[988,1018,"Lib/Weil/Construction/AdelicRepresentation.lean"],[1023,1055,"Lib/Weil/Construction/AdelicRepresentation.lean"]],
   [[230,249,"Lib/Weil/Construction/VacuumProjections.lean"],[493,525,"Lib/Weil/Construction/VacuumProjections.lean"],[554,588,"Lib/Weil/Construction/VacuumProjections.lean"],[755,784,"Lib/Weil/Construction/VacuumProjections.lean"],[804,831,"Lib/Weil/Construction/VacuumProjections.lean"],[947,981,"Lib/Weil/Construction/VacuumProjections.lean"]],
   [[63,86,"Lib/Weil/MixedModel/SchwartzBruhat.lean"],[136,157,"Lib/Weil/MixedModel/SchwartzBruhat.lean"],[222,252,"Lib/Weil/MixedModel/SchwartzBruhat.lean"],[535,563,"Lib/Weil/MixedModel/SchwartzBruhat.lean"],[70,84,"Lib/Weil/MixedModel/NamedData.lean"],[240,273,"Lib/Weil/MixedModel/NamedData.lean"],[289,316,"Lib/Weil/MixedModel/NamedData.lean"]],
   [[641,661,"Lib/Weil/Construction/WeilOperators.lean"],[126,165,"Lib/Weil/Construction/ProductsAndTransport.lean"],[214,259,"Lib/Weil/Construction/ProductsAndTransport.lean"],[280,305,"Lib/Weil/Construction/ProductsAndTransport.lean"],[385,400,"Lib/Weil/Construction/ProductsAndTransport.lean"],[478,510,"Lib/Weil/MixedModel/NamedData.lean"],[574,606,"Lib/Weil/MixedModel/NamedData.lean"]],
   [[289,311,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[397,446,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[538,575,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[846,864,"Lib/Weil/MixedModel/IsotropicSplitting.lean"]],
   [[68,100,"Lib/Weil/MixedModel/ZeroTerm.lean"],[101,143,"Lib/Weil/MixedModel/ZeroTerm.lean"],[149,160,"Lib/Weil/MixedModel/ZeroTerm.lean"],[214,252,"Lib/Weil/MixedModel/ZeroTerm.lean"]],
   [[161,180,"Lib/Weil/MixedModel/ZeroTerm.lean"],[303,337,"Lib/Weil/MixedModel/RealTheta.lean"],[846,864,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[722,745,"Lib/Weil/MixedModel/ZeroTerm.lean"]],
   [[684,714,"Lib/Weil/MixedModel/ZeroTerm.lean"],[715,744,"Lib/Weil/MixedModel/ZeroTerm.lean"],[751,767,"Lib/Weil/MixedModel/ZeroTerm.lean"]],
   [[130,163,"Lib/Weil/MixedModel/RealTheta.lean"],[191,227,"Lib/Weil/MixedModel/RealTheta.lean"],[368,397,"Lib/Weil/MixedModel/RealTheta.lean"],[441,469,"Lib/Weil/MixedModel/ZeroTerm.lean"],[768,785,"Lib/Weil/MixedModel/ZeroTerm.lean"],[76,93,"Lib/Weil/MixedModel/Slices.lean"]],
   [[58,89,"Lib/Weil/MixedModel/FockSections.lean"],[90,144,"Lib/Weil/MixedModel/FockSections.lean"],[192,216,"Lib/Weil/MixedModel/FockSections.lean"],[337,374,"Lib/Weil/MixedModel/FockSections.lean"],[112,126,"Lib/Weil/MixedModel/TargetZeroTerm.lean"],[182,199,"Lib/Weil/MixedModel/TargetZeroTerm.lean"]],
   [[157,188,"Lib/Weil/MixedModel/Slices.lean"],[592,613,"Lib/Weil/MixedModel/ZeroTerm.lean"],[403,431,"Lib/Weil/MixedModel/Slices.lean"],[574,603,"Lib/Weil/MixedModel/Slices.lean"],[288,317,"Lib/Weil/MixedModel/TargetZeroTerm.lean"]],
   [[60,101,"Lib/Weil/TameGaussSum.lean"],[154,187,"Lib/Weil/TameGaussSum.lean"],[188,210,"Lib/Weil/TameGaussSum.lean"],[302,327,"Lib/Weil/MixedModel/Slices.lean"]],
   [[137,167,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[199,230,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[231,264,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[305,343,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[366,397,"Lib/Weil/MixedModel/ThetaInvariance.lean"]],
   [[675,709,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[724,754,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[774,814,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[413,444,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[451,473,"Lib/Weil/MixedModel/ThetaInvariance.lean"]],
   [[254,287,"Lib/Weil/MixedModel/ZeroTerm.lean"],[505,533,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[1128,1161,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[1162,1193,"Lib/Weil/MixedModel/IsotropicSplitting.lean"],[535,546,"Lib/Weil/MixedModel/ThetaInvariance.lean"]],
   [[550,571,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[574,596,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[597,607,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[612,631,"Lib/Weil/MixedModel/ThetaInvariance.lean"],[633,642,"Lib/Weil/MixedModel/ThetaInvariance.lean"]],
   [[54,68,"Lib/Weil/Construction/CanonicalTheta.lean"],[108,135,"Lib/Weil/Construction/CanonicalTheta.lean"],[137,169,"Lib/Weil/Construction/CanonicalTheta.lean"]],
   [[188,225,"Lib/Weil/Construction/CanonicalTheta.lean"],[90,114,"Lib/Weil/Construction/ThetaJets.lean"],[121,153,"Lib/Weil/Construction/ThetaJets.lean"]],
   [[197,235,"Lib/Weil/Construction/ThetaJets.lean"],[443,454,"Lib/Weil/Construction/ThetaDictionary.lean"],[471,498,"Lib/Weil/Construction/ThetaDictionary.lean"]],
   [[153,170,"Lib/Weil/Construction/ThetaDictionary.lean"],[269,307,"Lib/Weil/Construction/ThetaDictionary.lean"],[354,397,"Lib/Weil/Construction/ThetaDictionary.lean"]],
   [[229,252,"Lib/Weil/Construction/ThetaDictionary.lean"],[519,537,"Lib/Weil/Construction/ThetaDictionary.lean"],[558,580,"Lib/Weil/Construction/ThetaDictionary.lean"],[582,624,"Lib/Weil/Construction/ThetaDictionary.lean"]],
   [[52,86,"Lib/Weil/Construction/FourierInversion.lean"],[190,232,"Lib/Weil/Construction/FourierInversion.lean"],[260,319,"Lib/Weil/Construction/FourierInversion.lean"]],
   [[146,166,"Lib/Weil/Construction/FourierInversion.lean"],[321,340,"Lib/Weil/Construction/FourierInversion.lean"],[346,380,"Lib/Weil/Construction/FourierInversion.lean"]],
   [[382,427,"Lib/Weil/Construction/FourierInversion.lean"],[429,452,"Lib/Weil/Construction/FourierInversion.lean"],[454,490,"Lib/Weil/Construction/FourierInversion.lean"],[85,103,"New/Derivatives/Vacuum/IntegralVacuum.lean"]],
   [[90,107,"Lib/Adelic/Adeles/Basic.lean"],[648,674,"Lib/Adelic/Adeles/Basic.lean"],[725,790,"Lib/Adelic/Adeles/Basic.lean"],[425,444,"Lib/Adelic/Adeles/AdditiveCharacter.lean"]],
   [[128,159,"Lib/Adelic/Adeles/AdditiveCharacter.lean"],[266,277,"Lib/Adelic/Adeles/AdditiveCharacter.lean"],[394,445,"Lib/Adelic/Adeles/AdditiveCharacter.lean"]],
   [[155,196,"Lib/General/NumberTheory/EmbeddingsAndDifferent.lean"],[647,680,"Lib/General/NumberTheory/LatticeCovolumes.lean"],[690,711,"Lib/General/NumberTheory/LatticeCovolumes.lean"]],
   [[197,215,"Lib/General/NumberTheory/LatticeCovolumes.lean"],[255,270,"Lib/General/NumberTheory/LatticeCovolumes.lean"],[320,338,"Lib/General/NumberTheory/LatticeCovolumes.lean"],[295,309,"New/Spanning/RemainingTerms/LinkLattice.lean"]],
   [[60,90,"Lib/General/LinearAlgebra/GramDeterminant.lean"],[100,137,"Lib/General/LinearAlgebra/GramDeterminant.lean"]],
   [[121,147,"Lib/General/Groups/BesselGroups.lean"],[199,232,"Lib/General/Groups/BesselGroups.lean"],[275,284,"Lib/General/Groups/BesselGroups.lean"]],
   [[115,122,"Lib/General/LinearAlgebra/IntegralLattices.lean"],[194,218,"Lib/General/LinearAlgebra/IntegralLattices.lean"],[257,281,"Lib/General/LinearAlgebra/IntegralLattices.lean"],[405,426,"Lib/General/LinearAlgebra/IntegralLattices.lean"]],
   [[86,100,"Lib/General/Analysis/FiniteFourier.lean"],[161,198,"Lib/General/Analysis/FiniteFourier.lean"],[236,258,"Lib/General/Analysis/FiniteFourier.lean"],[163,180,"Lib/Weil/TameGaussSum.lean"]],
   [[174,196,"Lib/Adelic/Witt/IwasawaDecomposition.lean"],[525,545,"Lib/Adelic/Witt/IwasawaDecomposition.lean"],[614,641,"Lib/Adelic/Witt/IwasawaDecomposition.lean"]],
   [[115,141,"Lib/SiegelWeil/Formula/StrongApproximation.lean"],[158,186,"Lib/SiegelWeil/Formula/StrongApproximation.lean"],[198,226,"Lib/SiegelWeil/Formula/StrongApproximation.lean"],[412,429,"New/Determinant/Exchange/LargeTriple.lean"]],
   [[127,142,"Lib/SiegelWeil/Formula/WeilRange.lean"],[290,310,"Lib/SiegelWeil/Formula/WeilRange.lean"],[735,756,"Lib/SiegelWeil/Formula/WeilRange.lean"]],
   [[442,459,"Lib/SiegelWeil/Formula/WeilRange.lean"],[544,560,"Lib/SiegelWeil/Formula/WeilRange.lean"],[663,696,"Lib/SiegelWeil/Formula/WeilRange.lean"],[786,809,"Lib/SiegelWeil/Formula/WeilRange.lean"]],
   [[595,621,"Lib/SiegelWeil/Formula/WeilRange.lean"],[757,786,"Lib/SiegelWeil/Formula/WeilRange.lean"],[810,824,"Lib/SiegelWeil/Formula/WeilRange.lean"],[901,918,"Lib/SiegelWeil/Formula/LagrangianZeroTerms.lean"]],
   [[121,130,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[284,314,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[315,346,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[385,414,"Lib/SiegelWeil/RallisInner/Doubling.lean"]],
   [[397,423,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[462,485,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[498,510,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[527,550,"Lib/SiegelWeil/RallisInner/Doubling.lean"]],
   [[77,106,"Lib/SiegelWeil/Mass.lean"],[181,207,"Lib/SiegelWeil/Mass.lean"],[276,314,"Lib/SiegelWeil/Mass.lean"],[367,384,"Lib/SiegelWeil/Mass.lean"]],
   [[92,124,"Lib/SiegelWeil/NeighbourLattices.lean"],[232,248,"Lib/SiegelWeil/NeighbourLattices.lean"],[560,582,"Lib/SiegelWeil/NeighbourLattices.lean"],[645,671,"Lib/SiegelWeil/NeighbourLattices.lean"]],
   [[75,85,"Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean"],[258,281,"Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean"],[412,432,"Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean"],[624,654,"Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean"]],
   [[401,425,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"],[430,463,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"]],
   [[542,559,"Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean"],[84,113,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"],[365,391,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"],[477,508,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"]],
   [[136,154,"Lib/SiegelWeil/RallisInner/Doubling.lean"],[482,515,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[585,611,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[647,660,"Lib/SiegelWeil/RallisInner/SharpData.lean"]],
   [[260,277,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[306,336,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[337,358,"Lib/SiegelWeil/RallisInner/SharpData.lean"]],
   [[367,392,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[397,423,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[431,461,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[441,454,"New/Determinant/Chain/TriangleLifts.lean"]],
   [[517,529,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"],[623,646,"Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean"],[921,967,"Lib/SiegelWeil/RallisInner/SharpData.lean"],[582,594,"New/OneLift/HeckeValues/CharacterLiftNorm.lean"]],
   [[115,136,"Lib/SiegelWeil/Reproduction.lean"],[295,315,"Lib/SiegelWeil/Reproduction.lean"],[316,331,"Lib/SiegelWeil/Reproduction.lean"]],
   [[201,224,"Lib/SiegelWeil/Reproduction.lean"],[343,365,"Lib/SiegelWeil/Reproduction.lean"],[366,393,"Lib/SiegelWeil/Reproduction.lean"]],
   [[401,423,"Lib/SiegelWeil/Reproduction.lean"],[424,452,"Lib/SiegelWeil/Reproduction.lean"],[462,481,"New/OneLift/ComparisonOperator/ProductsSpan.lean"],[805,815,"New/OneLift/ComparisonOperator/ProductsSpan.lean"]],
   [[169,191,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[381,409,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[665,691,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[760,791,"New/Spanning/MainTerm/SiegelTopBound.lean"]],
   [[68,86,"Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean"],[499,520,"Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean"],[582,600,"Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean"],[635,657,"Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean"]],
   [[53,62,"Lib/SiegelWeil/OneVector/ResidueClasses.lean"],[73,89,"Lib/SiegelWeil/OneVector/ResidueClasses.lean"],[46,73,"Lib/SiegelWeil/OneVector/ClassGaussSums.lean"],[129,161,"Lib/SiegelWeil/OneVector/ClassGaussSums.lean"]],
   [[237,254,"Lib/SiegelWeil/OneVector/ClassGaussSums.lean"],[103,139,"Lib/SiegelWeil/OneVector/SemilocalDensityBounds.lean"],[165,176,"Lib/SiegelWeil/OneVector/SemilocalDensityBounds.lean"],[197,215,"Lib/SiegelWeil/OneVector/SemilocalDensityBounds.lean"]],
   [[98,128,"Lib/SiegelWeil/OneVector/StandardQuadrics.lean"],[143,178,"Lib/SiegelWeil/OneVector/StandardQuadrics.lean"],[547,564,"New/Spanning/Frames/StandardLevel.lean"],[235,266,"Lib/Adelic/Adeles/SemilocalProducts.lean"],[208,220,"New/Spanning/MainTerm/GlobalSieve.lean"]],
   [[764,788,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[797,823,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[852,886,"Lib/SiegelWeil/OneVector/SiegelClassSum.lean"],[68,84,"New/Spanning/Unfolding/FrameMass.lean"]],
   [[368,390,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[524,551,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[570,582,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[823,841,"Lib/SiegelWeil/SingularForms/UnimodularCoefficients.lean"]],
   [[605,622,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[640,660,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[748,760,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[825,839,"Lib/SiegelWeil/SingularForms/CentreCoefficients.lean"],[654,669,"Lib/SiegelWeil/SingularForms/UnimodularCoefficients.lean"]],
   [[76,85,"Lib/General/LinearAlgebra/PartnerAlgebra.lean"],[150,170,"Lib/General/LinearAlgebra/PartnerAlgebra.lean"],[296,317,"Lib/General/LinearAlgebra/PartnerAlgebra.lean"],[949,965,"New/Determinant/Exchange/TheoremForPartners.lean"]],
   [[38,65,"Lib/Adelic/TraceFormula/Stretch.lean"],[68,105,"Lib/Adelic/TraceFormula/Stretch.lean"],[309,326,"Lib/Adelic/TraceFormula/Convergence.lean"]],
   [[58,82,"Lib/General/Topology.lean"],[86,119,"Lib/General/Topology.lean"],[126,140,"Lib/General/Topology.lean"],[166,177,"Lib/General/Topology.lean"],[123,137,"New/Congruences/FirstOrder/DenominatorBound.lean"]],
   [[45,53,"Lib/LocalGL/SphericalChainLemma.lean"],[327,352,"Lib/LocalGL/SphericalChainLemma.lean"],[445,463,"Lib/LocalGL/SphericalChainLemma.lean"],[523,536,"Lib/LocalGL/SphericalChainLemma.lean"]],
   [[537,570,"Lib/LocalGL/SphericalChainLemma.lean"],[582,614,"Lib/LocalGL/SphericalChainLemma.lean"],[295,319,"New/Congruences/FirstOrder/HeckeStrings.lean"]],
   [[34,60,"New/Reduction/Lattices/Colength.lean"],[104,127,"New/Reduction/Lattices/Colength.lean"],[216,238,"New/Reduction/Lattices/Colength.lean"],[257,263,"New/Reduction/Lattices/Colength.lean"],[1235,1249,"New/UpperBound/ElementaryDivisors/ElementaryDivisorTheorem.lean"]],
   [[67,85,"New/Appendix/DiscreteSeries/SteepParameters.lean"],[94,128,"New/Appendix/DiscreteSeries/SteepParameters.lean"],[429,445,"New/Spanning/Bessel/LargeFunction.lean"]],
   [[102,126,"Lib/General/LinearAlgebra/MatricesNearIdentity.lean"],[232,268,"Lib/General/LinearAlgebra/MatricesNearIdentity.lean"],[298,320,"Lib/General/LinearAlgebra/MatricesNearIdentity.lean"]],
   [[216,244,"New/Appendix/DiscreteSeries/MinorSecondOrder.lean"],[332,350,"New/Appendix/DiscreteSeries/MinorSecondOrder.lean"],[493,520,"New/Appendix/DiscreteSeries/MinorSecondOrder.lean"],[523,554,"New/Appendix/DiscreteSeries/MinorSecondOrder.lean"]],
   [[191,222,"New/Appendix/DiscreteSeries/OneMinor.lean"],[497,516,"New/Appendix/DiscreteSeries/OneMinor.lean"],[573,601,"New/Appendix/DiscreteSeries/OneMinor.lean"]],
   [[88,115,"New/Appendix/DiscreteSeries/GaussianShape.lean"],[232,256,"New/Appendix/DiscreteSeries/GaussianShape.lean"],[332,365,"New/Appendix/DiscreteSeries/GaussianShape.lean"]],
   [[268,309,"New/Appendix/DiscreteSeries/Localization.lean"],[317,352,"New/Appendix/DiscreteSeries/Localization.lean"]],
   [[546,578,"New/Appendix/DiscreteSeries/Localization.lean"],[608,636,"New/Appendix/DiscreteSeries/Localization.lean"],[664,707,"New/Appendix/DiscreteSeries/Localization.lean"],[163,181,"New/Appendix/DiscreteSeries/Periods.lean"]],
   [[235,256,"New/Appendix/DiscreteSeries/Periods.lean"],[423,441,"New/Appendix/DiscreteSeries/Periods.lean"],[470,488,"New/Appendix/DiscreteSeries/Periods.lean"],[493,546,"New/Appendix/DiscreteSeries/Periods.lean"]],
   [[42,60,"New/Appendix/DiscreteSeries/Positions.lean"],[62,86,"New/Appendix/DiscreteSeries/Positions.lean"],[289,310,"New/Appendix/DiscreteSeries/Positions.lean"]],
   [[37,57,"Lib/General/Algebra/ResidueSums.lean"],[58,76,"Lib/General/Algebra/ResidueSums.lean"],[83,111,"Lib/General/Algebra/ResidueSums.lean"]],
   [[47,69,"New/Appendix/DiscreteSeries/StationaryPosition.lean"],[152,185,"New/Appendix/DiscreteSeries/StationaryPosition.lean"],[392,408,"New/Appendix/DiscreteSeries/StationaryPosition.lean"],[699,731,"New/Appendix/DiscreteSeries/StationaryPosition.lean"]],
   [[454,481,"New/Appendix/DiscreteSeries/Positions.lean"],[93,126,"New/Appendix/DiscreteSeries/PositionGroup.lean"],[232,263,"New/Appendix/DiscreteSeries/PositionGroup.lean"],[309,341,"New/Appendix/DiscreteSeries/PositionGroup.lean"]],
   [[426,462,"New/Appendix/DiscreteSeries/PositionGroup.lean"],[428,447,"New/Spanning/Bessel/LargeFunction.lean"],[678,714,"New/Appendix/DiscreteSeries/PositionGroup.lean"],[751,766,"New/Determinant/AuxiliaryForms/DeepLevelVanishing.lean"]],
   [[410,434,"New/Reduction/ShortAndEnough.lean"],[87,116,"New/Reduction/MainInequality.lean"],[127,156,"New/Reduction/MainInequality.lean"],[242,267,"New/Reduction/OneSidedBound.lean"]],
   [[1,16,"Statements.lean"],[28,43,"New/Main.lean"],[47,65,"New/Main.lean"],[1,22,"Main.lean"]]
  ][i-41]
  for(const [j,[lo,hi,file]] of steps.entries()){
   await p.locator('.period-links button').nth(j).evaluate(e=>e.click())
   await p.waitForSelector('#code .sel',{state:'attached'})
   assert((await p.locator('#path').innerText()).includes(file),file)
   assert.equal(await p.locator('#code .sel').count(),hi-lo+1)
   assert.equal(await p.locator('.sel .ln').first().textContent(),lo)
   await p.locator('#close').evaluate(e=>e.click())
  }
  await fits()
 }
 if(i===39||i===40){
  const links=i===39?[[702,719,'ConjugateCurve'],[292,299,'ChowlaSelberg']]:[[471,489,'IntegralSections'],[146,166,'FrobeniusCongruence'],[239,283,'InseparableDegree'],[73,105,'IsogenyIntegrality']]
  for(const [ix,[lo,hi,file]] of links.entries()){
   await p.locator('.curve-links button').nth(ix).click()
   await p.waitForSelector('#code .sel',{state:'attached'})
   assert((await p.locator('#path').innerText()).includes(file))
   assert.equal(await p.locator('#code .sel').count(),hi-lo+1)
   assert.equal(await p.locator('.sel .ln').first().textContent(),lo)
   await p.locator('#close').evaluate(e=>e.click())
  }
 }
 for(const box of await p.locator('details.audit').all()){
 const file=await box.locator('small').innerText()
 if(w>400&&touched.has(file))continue
 if(w<=400&&i>0)continue
 await box.locator('summary').click()
 await fits()
 for(const reader of [0,1]){
  const mode=box.locator('button.mode').nth(reader)
  await mode.click()
  assert.equal(await mode.getAttribute('aria-pressed'),'true')
  const btn=reader?box.locator('article .chip').last():box.locator('article .chip').first()
  const [a,b]=(await btn.innerText()).match(/\d+/g).map(Number)
  await btn.click()
  await p.waitForSelector('#code .sel',{state:'attached'})
  assert((await p.locator('#path').innerText()).includes(file))
  assert.equal(await p.locator('#code .sel').count(),b-a+1)
  assert.equal(await p.locator('.sel .ln').first().textContent(),a)
  await p.locator('#close').evaluate(e=>e.click())
 }
 touched.add(file)
 }
 await p.locator('.context button').first().click()
 await p.waitForURL('**#step-'+(i+1))
 await item.waitFor()
 }
}
assert.equal(touched.size,803);assert.equal(labs,2226);assert.deepEqual(errors,[])
console.log('Passed desktop & mobile, all 1034 detail routes, 150 Lean panels, 1113 labs, 803 paired note/source checks.')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
