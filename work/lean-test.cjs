// Run with node work/lean-test.cjs [path to Lean 4.35.0]
const {execFileSync}=require('node:child_process')
const fs=require('node:fs'),assert=require('node:assert/strict')
const exe=process.argv[2]||'lean'
const run=args=>execFileSync(exe,args,{encoding:'utf8',timeout:120000}).replaceAll('\r','').trim()
const version=run(['--version'])
assert.match(version,/version 4\.35\.0\b/)
console.log(version)
const records={}
for(const [id,name] of [[3,'Analytic'],[8,'Volume'],[9,'Twist'],[13,'Scales'],[14,'Local'],[18,'Level'],[20,'Depth'],[24,'Recovery'],[27,'Count'],[29,'Vacuum'],[32,'Frobenius'],[33,'Exponent'],[38,'Doubling'],[39,'Sections'],[43,'Periods'],[47,'Sizes'],[51,'Sharpness'],[55,'Kernels'],[57,'Hecke'],[63,'Height'],[70,'Triangle'],[71,'Chain'],[77,'FirstPath'],[79,'LastPath'],[82,'Partner'],[88,'Spanning'],[90,'Matching'],[97,'Descent'],[100,'LineTerms'],[105,'AnalyticExtension'],[112,'EulerFactors'],[114,'AtOne'],[116,'MatchParameters'],[121,'TripleExchange'],[131,'PeakDetection'],[135,'PeriodInjection'],[139,'TowerBottom'],[141,'PlaneStep'],[151,'HeckeFactor'],[155,'DecayBound'],[159,'PairAction'],[169,'LiftLaw'],[173,'LocalMatch'],[180,'LocalProjection'],[193,'RigidityWeight'],[195,'KernelReproduction'],[202,'HaarDecay'],[207,'MinorCircle'],[210,'CharacterTest'],[219,'DegreeTest'],[228,'TraceFactors'],[230,'TraceComparison'],[238,'LineTest'],[246,'MultiplicityTest'],[252,'InertiaType'],[254,'RowTrace'],[262,'ClassSumCheck'],[265,'TwistFamily'],[270,'ReciprocityCheck'],[276,'MirrorCheck'],[278,'MinorCheck'],[287,'PowerCheck'],[291,'TieCheck'],[298,'TriangleCheck'],[309,'RibetCheck'],[314,'ProjectionCheck'],[324,'CupCheck'],[329,'CutCheck'],[344,'ChartCheck'],[353,'RadiusCheck'],[358,'TransferCheck'],[366,'DualCountCheck'],[383,'ArtinLiftCheck'],[390,'GlobalCharacterCheck'],[407,'OrbitTrace38'],[417,'Transfer38'],[421,'Backward39'],[428,'Swap39'],[438,'Hall40'],[448,'Label40'],[456,'Seed41'],[464,'Rank41'],[472,'Trace42'],[477,'Limit42'],[499,'Neighbours43'],[511,'Weight43'],[529,'Rigidity44'],[531,'Theta44'],[537,'Geometry45'],[546,'Charts45'],[550,'Norm46'],[561,'Tangent46'],[595,'Line47'],[597,'Points47'],[603,'Fibre48'],[610,'Compare48'],[630,'Weight49'],[631,'Period49'],[636,'Crystal50'],[639,'Frobenius50'],[651,'Minor51'],[662,'Branch51'],[667,'Quotient52'],[689,'Period52'],[696,'Cusp53'],[700,'Fibre53'],[718,'Tail54'],[723,'Gram54'],[731,'Gauge55'],[739,'Band55'],[748,'Depth56'],[754,'Gain56'],[758,'Level57'],[769,'Top57'],[779,'Link58'],[784,'Sieve58'],[799,'Minor59'],[804,'Loss59'],[810,'Weight60'],[814,'Twist60'],[823,'Gauge61'],[829,'Trace61'],[843,'Coranks62'],[846,'Volume62'],[860,'Intersection62'],[864,'Budget62'],[874,'Cycle63'],[882,'Cutoff63'],[883,'Tests63'],[888,'Ranks64'],[892,'Keep64'],[901,'Glue64'],[911,'Trace64'],[919,'Masks65'],[926,'Middle65'],[927,'Sandwich65'],[935,'Stage66'],[945,'Rescale66'],[951,'Overlap66'],[953,'Sign66'],[970,'Product66'],[977,'Filter67'],[986,'Stabilizer67'],[997,'Tail67'],[1005,'Probe67'],[1009,'Density68'],[1018,'Chain68'],[1027,'Cone68'],[1031,'Flag68'],[1034,'Reflect68']]){
 const path='work/lean-checks/'+name+'.lean'
 const source=fs.readFileSync(path,'utf8').replaceAll('\r','')
 const report=run(['-j','2',path])
 assert.match(report,/depends on axioms|does not depend on any axioms/)
 assert.doesNotMatch(report,/sorryAx|warning:|error:/i)
 assert.doesNotMatch(source,/^\s*(?:axiom|sorry|admit)\b/m)
 records[id]={version,path,report,source}
 console.log(path,report)
}
fs.writeFileSync('outputs/Checkpoint/Lean-results.json',JSON.stringify(records,null,2)+'\n')
