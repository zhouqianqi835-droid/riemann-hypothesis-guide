## Lib/ClassField/GaloisCohomology/TameSelmerCocycles.lean | 1–304

- 1–62. The input is a function with matrix coefficients. Membership arguments initially need no representation law for ρ.
- 63–99. Expanding the three sets of relations and the local constancy condition gives the cocycle, inertia and L tests. To switch S to T check only S ∖ T and retain a subset of the relations.
- 100–141. Local cocycles here are restrictions of global ones with unrestricted ramification. Encode a cocycle as the translation part of a permutation action. Evaluating at 1 and g⁻¹g gives the inverse formula.
- 142–169. On inertia near 1 both parts vanish in the sense of trivial action. After m powers only translation remains, killed by ℓ^M. Tame inertia applies to this combined exponent when it is a unit. A generator fixing zero forces every inertia element to fix zero.
- 170–204. Open cocycle kernel plus inertia and Frobenius gives decomposition vanishing. To bound length first cut by evaluation at the tame generator, giving restrictions unramified there.
- 205–225. Expand γφ as φ(φ⁻¹γφ) to see Frobenius values in the fixed space for arbitrary inertial γ. This evaluation injects on the cut. Add the kernel length bound to at most one coefficient space from the initial evaluation.
- 226–256. To propagate vanishing to all lifts use conjugacy and ρ trivial on inertia to cancel c(s⁻¹). With trivial inertial action after precomposition take m = 1 away from ℓ.
- 257–284. For v = P choose the original lift and direct side uniformly in S,L,c. Tame vanishing gives unramifiedness at every lift and additional Frobenius vanishing kills the chosen decomposition restriction.
- 285–304. For star P remove inverses using the inverse formula, precompose by continuous conjugation and transport inertia and Frobenius to the conjugate lift.

## Lib/ClassField/GreenbergWiles/SelmerLevels.lean | 1–658

- 1–68. Fix nonzero m. A normalized inertial element moves a chosen mth root of a uniformizer by the prescribed primitive root. The definition does not prescribe the order of the group element.
- 69–114. Inertia transitivity on equal powers of uniformizer roots gives existence. Combine places above N with infinity and descend the group action on orbits by normality.
- 115–147. An open kernel again gives decomposition vanishing. selmerZ1 imposes inertia outside S ∪ P, restrictions at chosen lifts over S, and zero on complex conjugations, all on actual continuous cocycles.
- 148–183. For finiteness shrink to an open subgroup acting trivially and fixing cube roots. Enlarge the primes over S to a finite idele generating set. Record inverse coset representatives and finitely many local cocycle restrictions.
- 184–215. A difference invisible in these records is a homomorphism on the subgroup. Complex conjugations are excluded modulo 3. Class field vanishing applies using the recorded groups and inertia elsewhere. The cocycle kernel then contains every coset.
- 216–256. Specialize finiteness to absolute Galois groups. Define N-units by unit valuation off N and intersect with U-invariants. Valuation pullback and normality yield a G/U representation.
- 257–295. SplitPlaces packages distinct primes away from N, Frobenii in U fixing μₘ, m dividing N, a precise inertia union I, off-level inertia containment and idele generation throughout the intermediate tower.
- 296–327. Compare base and closure unit tests via places below nontrivial valuations. FrobeniiDetectRoots is an additional hypothesis on mth roots of fixed units. Those roots are themselves N-units.
- 328–355. Conjugated Frobenius and inertia force every selected decomposition group into U. Lift to an open B containing U and Q normal in B containing U by indexing inverse translates by primes and cosets.
- 356–385. The inherited level condition uses restriction of scalars. Equal lifted primes give the same base index and then the same coset by decomposition containment. This also preserves residue cardinality and the Frobenius exponent.
- 386–415. Every prime over a selected prime occurs by translating a lift and comparing representatives in B. Hence the new inertia union is the preimage of I. Conjugation preserves I inside U.
- 416–446. Adjoin a trivial integer coordinate to restore the missing Dirichlet rank. Bound product rank by that of a finitely generated source surjecting onto the first factor plus one.
- 447–478. Test the place functions on units with prescribed single-place valuations, fundamental units and (1,1). The last two types kill the finite columns.
- 479–495. The finite diagonal entries are nonzero and the infinite determinant after multiplicity scaling has absolute value degree times regulator. Block triangularity gives independence.
- 496–538. Identify places over N and infinity of the base with orbits of lifts. Restriction recovers their origin and the two kinds cannot mix.
- 539–570. Transitivity gives surjectivity on orbits. Fixed elements of Ωˣ descend, so the fixed field’s S-units map onto the fixed N-units.
- 571–612. Orders transform by inverse action. Apply orbit identification and Dirichlet in the fixed field to prepare finite generation, independent equivariant forms and a rank bound for nonzero N.
- 613–641. Use rational orders and logarithms shifted by the integer coordinate. Equivariance and fixedness descend them to orbits. Pullback to the fixed field gives precisely the required zero tests and shifted logs.
- 642–658. Transfer independence through the orbit equivalence and precomposition, and finite generation through the surjection. Adding one gives rank at most orbit count.

## Lib/ClassField/GreenbergWiles/SplitPrimeReciprocity.lean | 1–937

- 1–53. Trivialisation remembers a function on a G-set as well as cocycle values. The goal is to control the latter at split inertia by power residue symbols.
- 54–91. Pairs satisfy gf(x) = f(gx)+z(g), continuity of z and zero on I. The positive lower bound in HasFewCocycles excludes infinite Nat.card. Equivariant maps act on both entries.
- 92–125. A short exact sequence induces injectivity and middle exactness by pointwise lifting and discrete continuity. The middle count uses the actual image at the right end.
- 126–143. For nonempty X compare the effect of gk and successive actions at one point. Cancellation gives the cocycle equation.
- 144–179. Transport the initial values mᵢ by a mᵢ − z(a). Stabilizer coboundaries ensure independence of a. Orbit uniqueness gives the trivialisation law and its prescribed values.
- 180–210. For finite index open P the term s(x)⁻¹g s(g⁻¹x) belongs to P by coset equality. Sum translated pairs using these corrections for the cocycle.
- 211–237. Reindex the trivialisation sum by g⁻¹. Elements of I fix every coset because their conjugates belong to I inside P, so all corrected values vanish.
- 238–265. Multiply the end bounds. Attainment in the middle forces the image to exhaust the right count and equality on the left by positivity.
- 266–308. Write Ωˣ additively and use discrete m-torsion coefficients. An infinite-place stabilizer fixes or conjugates the defining embedding. Faithfulness detects identity.
- 309–334. Restrict a locally constant inertia-additive function to a homomorphism. The primitive uniformizer ratio and m invertible locally give generation of its image by the chosen value.
- 335–364. At selected primes inertia acts trivially through U. Move to the chosen lift, apply tame generation using m dividing N, then conjugate vanishing back.
- 365–381. Inertia fixes roots of a unit off m. Injectivity of the root character gives Kummer vanishing.
- 382–416. Under decomposition containment the base uniformizer stays normalized upstairs. Remove its power with exponent the negative valuation logarithm. The quotient contributes zero on conjugated inertia.
- 417–442. A translated root for that uniformizer power yields cyclotomic factor χ(g) times order. Conversely Hilbert 90 writes any continuous mod m character as Kummer when μₘ is fixed.
- 443–477. Lift primes to the field fixed by U with inverse coset representatives. Conjugated generators now contribute χ(g⁻¹) times order.
- 478–499. At the lifted Frobenius use gr as root for gy. Equivariance of roots gives the same χ(g⁻¹) times the symbol of gy.
- 500–535. Stabilizers inside U kill the second component since U acts trivially. This covers complex conjugations and the decomposition groups over N.
- 536–563. Vanishing on chosen generators covers remaining inertia together with I. Class field vanishing for the restriction as a character gives zero on U.
- 564–594. Form the ℚ/ℤ character from a fixed N-unit y. It is killed by m and unramified off N.
- 595–614. Artin reciprocity uses a cyclic class trivial on the stabilizer of a root r of x. Local powers over N and fixedness under I remove other terms, leaving selected orders times Frobenius values.
- 615–644. Target a vector relation with g⁻¹ acting on tame values. These generators belong to U and lifted Frobenius evaluations have the computed twist.
- 645–664. Separate vectors by additive mod m tests. The tested restriction is Kummer for some x. Conjugating tame elements identifies each tested value with χ(g⁻¹) times order.
- 665–681. The root of x is fixed wherever z vanishes. Apply the order sum and compare terms via the common cyclotomic factor, using the injective embedding into ℚ/ℤ.
- 682–723. For the converse assume nonzero N, totally complex fixed field and an x with prescribed orders lifting χ(g)f(i,g), local powers over N and units elsewhere off the family.
- 724–754. Multiply the Kummer character by a vector. Unit inertia vanishing handles I. Above N the decomposition group fixes roots and infinity has trivial stabilizers. Start with zero values on orbit representatives.
- 755–765. Corestrict. Tame generators fix cosets, so the two cyclotomic factors cancel and the output sums g acting on f(i,g) times the vector.
- 766–794. The needed principal element will follow from the idele converse for Kummer characters of N-units, assuming scalar annihilation for every such unit.
- 795–818. Choose local order-one factors with inverse Frobenius Artin images and raise to the prescribed representatives. Symbol annihilation makes the product principal up to local powers and units.
- 819–834. Distinct lifted primes isolate one exponent at a time. The principal part has the required orders and is locally a power over N since the product is supported elsewhere.
- 835–862. Bundle root evaluation, detection on U, vector relations and conditional realization of translated sums. The converse takes scalar solutions on the enlarged index set.
- 863–901. Invoke exists_kummer_chars over the fixed field. Define symbols by Frobenius evaluations and supply the large-level idele hypothesis for the converse.
- 902–937. Repackage the four properties as one conjunction. Total complexity enters the realization implication.

## Lib/ClassField/GreenbergWiles/CocycleCounts.lean | 1–798

- 1–64. Count pairs trivialised above N and infinity. Projectivity uses a trace identity. For general prime powers the central element and root detection support an upper bound.
- 65–103. Over the prime field factor an additive map through the symbol image by kernel inclusion and extend linearly. On a torsion pair killed by k the integer coordinate vanishes and χ modulo ℓk gives the action.
- 104–123. Reindex by left multiplication to show Higman averaging preserves a constant translation defect, with no division by group order.
- 124–157. If the symbols vanish, Frobenii fix an ℓth root w of y. The assumed fixedness makes (z−n)w a fixed N-unit, proving divisibility of (z−n)y there.
- 158–184. The symbol map j takes a vector per prime and an invariant c. Pair translated symbols with inverse-translated vectors and add the integer times c. Right translation verifies equivariance.
- 185–219. Every intertwiner x kills the joint symbol kernel on units. Divisibility forces (z−n)x(y,0)=0, hence zero by injectivity.
- 220–244. Factor through the symbols, use x(0,1) as invariant, average basis images with the trace and reindex ((i,δ),g) to (δ⁻¹g,i,g) to obtain surjectivity of j.
- 245–265. If χ(z) equals n modulo ℓ, z-equivariant maps kill torsion by comparing the lifted exponent with n in the target.
- 266–289. To realize ker j by actual pairs use the scalar converse of reciprocity. The integer test already forces c=0.
- 290–313. Apply coordinates to τ of each inverse translate. Realize each scalar solution with its basis vector. Summing reconstructs the trace and therefore the given tame values.
- 314–330. Two kernel-index identities count the source of an evaluation r with an auxiliary surjection p on its kernel, and the powered coefficient size via j and coboundary d.
- 331–365. The projective theorem assumes finite ℓ-killed coefficients, trivial U-action, injective z−n, Higman trace and a root condition. Import Dirichlet data for the orbit comparison.
- 366–391. Choose normalized γ and symbols by reciprocity. Descend the action to G/U and use the necessary relations to land tame evaluation r in ker j with zero extra coordinate.
- 392–410. In ker r the cocycle vanishes on U. Its trivialisation descends to orbits and Higman averaging makes it a coboundary. Thus p records that coboundary. Symbol factorization gives j onto.
- 411–429. Compare ker p, the equivariant functions on orbits, with torsion-killing intertwiners H₀ by the imported lattice count. Constant trivialisations show p onto.
- 430–452. The pair count is |H₀|·|im d|·|im r| against |H|·|im d|·|ker j|. Cyclotomic matching gives H₀=H. Total complexity gives the converse and surjectivity of r.
- 453–484. Extract upper and exact forms separately, the latter retaining both extra hypotheses.
- 485–520. Root detection at a multiple of ℓ gives U-fixedness of x. Commutators in U allow swapping z and g there. Since gx−x is ℓ-torsion when g fixes ℓx, z fixes it and g fixes zx−x.
- 521–554. For U ≤ Q normal in B with z in B and Q fixing μℓ, lift the split data choosing 1 over the identity coset. Original Frobenii remain, so the stronger fixedness condition gives the exact projective count over B.
- 555–589. Conditional on lifting along every eligible short exact sequence, the normalized count is multiplicative. Apply the imported reduction of multiplicative functions to projectives to get ratio one.
- 590–624. The first component determines a pair on a nonempty set. Under common upper bounds a maximal middle count forces lifting and a maximal submodule by short exact counting.
- 625–640. Embed W by constants in a projective permutation module retaining the hypotheses. Squeeze twice, first to make W maximal and then to lift through W.
- 641–660. To transfer lifting from a subgroup of index prime to ℓ restrict a pair and lift it there. Projecting the lifted first component recovers f.
- 661–673. Corestriction gives index times f plus a constant sum of cocycle values. Subtract a constant trivialisation lifting this sum, then invert the index modulo ℓ. First-component injectivity finishes.
- 674–694. The normalizer of P contains z by the commutator condition. Index multiplication gives both coprimalities.
- 695–729. For totally complex K and nonzero r reduce the cyclotomic condition to mod ℓ. Choose P above an ℓ-Sylow and obtain root fixedness from detection.
- 730–748. Reuse the split family at exponent ℓ. Work over the normalizer B with exponent for the count equal to one plus the number of primes times [G:B].
- 749–763. Filter by P-invariants. Since B/P has order prime to ℓ the resulting modules are projective there. P fixes μℓ by raising to an ℓ-power landing in U.
- 764–790. Projectives over B/U attain the same bound. Hence pairs lift over B. Conjugacy stability of I, trivial action on I and prime-to-ℓ index permit corestriction back.
- 791–798. Filtering ℓ^r-torsion leaves exact counts on ℓ-killed factors. Only upper bounds pass through arbitrary extensions.

## Lib/ClassField/GreenbergWiles/SelmerRelations.lean | 1–488

- 1–45. Relations are additive character families annihilating all allowed tame evaluations. The file connects their number to the Selmer count.
- 46–78. For a Selmer cocycle locally the prescribed coboundaries over N extend the chosen vectors by orbit transport. Inertia in I lies off the allowed places and complex conjugations act trivially with zero value.
- 79–109. Count enlarged Selmer cocycles y with vectors a at all level primes T and infinite places. Local targets at S are the given spaces intersected with cocycles.
- 110–126. Send y minus the corresponding coboundary to restrictions at S and Frobenius values at T ∖ S. Containment of coboundaries makes this well-defined.
- 127–144. Kernel membership forces the prescribed coboundary on each decomposition group. Outside S, primes in T are unselected and both the action and y are unramified, so the Frobenius test suffices.
- 145–163. Recover the vectors from the extended trivialisation and the cocycle from the pair. Bound the kernel by the pair count and index by the finite product target.
- 164–180. Cancel the positive common factor |M| raised to |T ∖ S|. The infinite-place power remains on the left. Bézout excludes a shared prime of coprime integers.
- 181–207. Construct a large level q by multiplying positive integers prime to p up to a cutoff. Every needed prime off p is eventually covered via its rational prime.
- 208–234. Finitely many intermediate fields need finite class generators away from p. Include their primes, the ramified set and S while ensuring m divides q.
- 235–264. The mth roots of fixed q-units form a finitely generated group by finite generation of image and torsion kernel. An open normal subgroup fixes the generators, making action depend only on cosets.
- 265–290. Choose q before O. Index by every coset modulo O, selecting representatives in U that represent their index only where the coset meets U.
- 291–317. Chebotarev meets the specified open set off p,q and any finite exclusions. Choose a sequence avoiding all earlier families and take different stages for different indices.
- 318–336. Define I and assemble SplitPlaces. The promised congruence of Frobenii holds on indices from U.
- 337–365. A product condition for Frobenii acting on roots will give three prescribed tame terms. Absence of complex conjugations in U makes the fixed field totally complex.
- 366–393. Root differences imply bᵢ(y)=bⱼ(y)+χ(g)bₖ(g⁻¹y). Apply the scalar converse with three signed point masses. Values add for repeated indices and the third term is −χ(g)ρ(g⁻¹)a.
- 394–428. Trivialised pairs yield Selmer cocycles. Stabilizer coboundaries meet L over S and vanish on inertia over q outside S and at conjugations. I covers remaining forbidden inertia.
- 429–456. The desired lower bound multiplies the relation count by one |M| and the local product. It assumes inclusion of old cocycles and vanishing of their chosen evaluations.
- 457–475. Pair enlarged cocycles Z with characters by summed evaluations. The finite left kernel contains old cocycles. Annihilator count times |Z| equals |M| to the index count times the kernel size.
- 476–488. Multiply by the Selmer comparison, cancel the positive index power and retain one |M| from the successor exponent.

## Lib/ClassField/GreenbergWiles/Relations.lean | 1–619

- 1–45. A relation encodes selected properties of a dual cocycle restricted to U. The construction moves from one family of split primes to all disjoint test families.
- 46–69. A SplitPrime records a lift, arithmetic Frobenius in U and normalized inertial generator. Avoidance is a separate requirement.
- 70–102. RelationSetting requires m-torsion, U fixing M and μₘ without conjugations, trivial action by conjugations, unramifiedness off S and local conditions containing coboundaries at S.
- 103–138. Define Z(P), local allowed cocycles and IsRelation. A locally constant zero extension from U must be additive there, transform by the cyclotomic twist of the dual, vanish on inertia off T and satisfy every distinct split test off T.
- 139–178. Relations form a submodule by addition and scaling. For scaling pass the scalar into the tested Selmer cocycle.
- 179–203. Restriction to U injects because of zero extension. Finiteness follows from bounded ramification for trivial-action cocycles over the fixed field above T.
- 204–231. Enlarging P preserves membership. The representative of one acts identically on m-torsion. A split place off P and the level has zero tame evaluation.
- 232–251. Apply the three-term realization with the induced mod m module structure. Projection gives an allowed cocycle and translates the scalar to a natural representative.
- 252–272. Test an annihilating family ν against this cocycle. Equality of root actions yields νᵢ(a)=νⱼ(a)+χ(g)νₖ(g⁻¹a).
- 273–295. Use identity indices throughout. Frobenius there lies in O, so twice the coefficient equals itself, forcing zero.
- 296–332. Inertia away from q lies in U and fixes the relevant roots by the unit theorem for inertia. Compare with two identity terms to kill its coefficient.
- 333–358. For a disjoint split test family p away from q, seek reciprocity with coefficients read at the cosets of the new Frobenii.
- 359–390. Join the families. For each new index match its tame value with a cocycle having opposite corrections at its Frobenius coset and at identity. Only the former contributes to the old sum.
- 391–409. Subtract all corrections. Tame vanishing makes the difference unramified at the new primes. Since x had zero evaluations at old primes, exchanging the sums gives the desired identity.
- 410–439. On U take ν of the coset and elsewhere zero. Normality and the Frobenius property let the three-term identity handle products with conjugates in U.
- 440–468. Dependence on two finite quotients gives local constancy. Specialize the identity to addition and twisted conjugation. Taking T to contain level and original primes gives inertia vanishing and disjoint test reciprocity.
- 469–495. Every νᵢ is recovered at its Frobenius even where the index coset misses U. Compare with the actual Frobenius coset and the identity correction.
- 496–512. Avoids p asks that p be coprime to m, avoid S and have inertia contained in U at its divisors. One always works.
- 513–538. Require a common finite T away from p, detectors of roots and normalized inertia generators such that every annihilator on the selected primes extends to a relation.
- 539–558. Choose q, then O fixing roots and then the family for O. Pick tame generators separately.
- 559–576. Take the union of level and selected primes for T. Cosets meeting U give root detection. The zero extension and recovery lemmas provide the required relation.
- 577–601. For totally complex K and finite ℓ^r-torsion, r nonzero, assume σ cyclotomically trivial and central modulo U with no nonzero fixed vectors. Apply the central count using injectivity of ρ(σ)−1.
- 602–619. Old cocycles vanish on selected tame elements. Apply the annihilator inequality and inject forms into relations by choosing extensions and reading back at Frobenii. This gives the bound for some T.

## Lib/ClassField/GreenbergWiles/RelationsModL.lean | 1–471

- 1–52. A finite quotient cannot increase the size of ℓ-torsion. Compare the indices of multiplication images via divisibility, without assuming torsion maps onto torsion.
- 53–79. Reductions form the image under pointwise reduction of the character module. Equal classes have difference ℓη, hence coincide on M[ℓ].
- 80–102. For finite P take B the evaluation image and map X=M[ℓ]^ι to M^ι/B. Its kernel consists of the points of B killed by ℓ.
- 103–119. Extend a ℚ/ℤ character of the resulting quotient of X across the ambient quotient. Splitting into coordinates gives a form killing all evaluations, hence values of a relation by hypothesis.
- 120–145. Reduction of each chosen lift determines the initial character. Count quotient characters and bound the kernel by B[ℓ], then by torsion in the cocycle source. This yields a product lower bound.
- 146–169. To pass from m to a divisor ℓ and a larger subgroup O fixing μℓ, choose new Frobenii in two inverse cosets of U using Chebotarev.
- 170–195. Avoid old primes, level divisors and the first new prime in the second choice. Join via a Boolean index. The intermediate field and inertia hypotheses descend.
- 196–215. Detection at m implies U fixes the relevant ℓth roots by multiplying by m/ℓ. Package the stable ℓ-kernel as a discrete module.
- 216–243. Combine actions on torsion and μℓ. The joint kernel fixes both and contains U since ℓ divides m.
- 244–264. Prime order of M[ℓ] makes it cyclic with automorphism count ℓ−1. Joint index divides (ℓ−1)² and is coprime to ℓ. Pull back allowed local functions.
- 265–286. Regard an ℓ-killed cocycle as torsion-valued pointwise and enlarge the allowed ramification. Inclusion reflects the conditions, giving an injection into a finite Selmer module.
- 287–313. For continuous κ congruent to one modulo four use a topological generator modulo its kernel on any closed subgroup. The local condition forces vanishing on that kernel above ℓ and everywhere away.
- 314–327. Evaluation at the generator is injective above ℓ since the zero subgroup is open. Away from ℓ only zero is allowed.
- 328–354. Take O the joint kernel. Adjoin two primes for a generator modulo ker κ and for c if it belongs to O, otherwise identity.
- 355–370. Root stabilizers contain U by earlier detection and the chosen elements by Frobenius placement. If g in O satisfies gc in U then c belongs to O. The kernel inclusion now gives fixedness by O.
- 371–381. Prime-to-ℓ index gives projectivity. Use z=1 and n=0 for the upper bound. The two extra indices and the successor exponent account for +3.
- 382–411. For at least four infinite places count torsion cocycles via the enlarged split family and the induced local conditions.
- 412–433. Inherit unramified and coboundary hypotheses. The local product costs at most ℓ per S-prime above ℓ. Cancel those factors and three of the infinite-place factors, leaving k+1 powers for k primes away from ℓ.
- 434–454. The reduction theorem needs the specified local equalities, the two-coset kernel condition, prime torsion cardinality and at least four infinite places. It promises some T containing S.
- 455–471. Use the original detecting family avoiding 1 for the form extensions and compare the two bounds with common torsion factor t. Its positivity follows from the product lower bound, permitting cancellation.

## New/Congruences/FirstOrder/EvenClasses.lean | 1–264

- 1–49. Work with inverse cyclotomic twists in integral coefficient quotients. The reciprocity theorem itself belongs to KummerMaps.
- 50–81. Even classes satisfy conjugation invariance and local vanishing on the cyclotomic kernel above ℓ. A tame family only requires φ to fix μ of the indicated order. Double by inverse conjugation.
- 82–112. The triangle packages monotone positive types below t, a test budget and detection with a for all exponents. For each test point and positive type one φ uniformly doubles its value on even classes unramified off ℓ.
- 113–136. Product separation and four times squared differences divide ℓ^h. Earlier tame and same-type φ vanishing imply ℓ^h annihilation at the current generator. Auxiliary twists instead bound a sum of valuations on chosen tame generators.
- 137–161. The primitive 5040th root forces the mod four cyclotomic condition at 2. For odd ℓ four is invertible. The Tate action is trivial on the cyclotomic kernel.
- 162–185. Both doubled sides have inverse cyclotomic value one on tame elements. The φ powers agree with one modulo ℓ^ν by translating the finite character condition.
- 186–209. To shrink the ramification set while retaining L, test only removed primes. Each is a listed prime or its conjugate.
- 210–225. These primes are off ℓ, so the action is trivial on inertia by hypothesis. The side detector applies with coefficients killed by ℓ^e and both tame zeros, independently of ν.
- 226–251. Detect b by all ℚ/ℤ characters. Quotient torsion factors them through the corresponding finite cyclic group. Only cocycle and local constancy of c are extracted here.
- 252–264. Every additive test composed with c is continuous and respects the scalar twist since the ℓ-adic scalar at (g^e)⁻¹ acts through its residue. Thus the conditional testing hypothesis suffices.

## New/Congruences/Selmer/Count.lean | 1–559

- 1–49. Count tied Selmer classes via a relation module with local costs. The first prime P₀ has zero slope and must remain available for dual testing.
- 50–73. Since a divides ℓ^M, reduction modulo ℓ^M acts on T/a. Orbit maps are locally constant and the quotient gives a discrete module.
- 74–104. U intersects the representation kernel at M with the cyclotomic kernel at N. It acts trivially on T/a and contains the Sah commutators and inertia off T.places.
- 105–141. Expand ties as tame value equals slope times Frobenius value on both sides. Coboundaries satisfy them because inertia acts trivially and a nonzero slope requires trivial reduced Frobenius.
- 142–166. Combine the ties with local relations for coboundaries, omitting normalization at γ. The first slope forces zero tame values on both sides for tied classes.
- 167–190. Erasing P₀ from the ramification set retains all ties. Any newly forbidden prime is P₀ or its conjugate. Trivial inertial action and side detection remove it.
- 191–226. At M<N take exponent ℓ^N and local set S′ formed from S and later ties with conjugates. Allowed functions are restrictions of global cocycles satisfying local relations and ties. Global coboundaries supply the local ones.
- 227–246. The imported conversion places cocycles with sufficiently strong relations and allowed ramification inside Z(P) of the tied setting.
- 247–269. Avoid the entire norm of P₀. Norm congruence gives coprimality, the tied hypotheses exclude its divisors at S and later ties, and remaining inertia enters U.
- 270–296. The dual consists of relations off R with P₀ and its conjugate deleted from R. At an additional tied prime choose a side with unramified action.
- 297–321. Frobenius zero forces tame zero by the tie and then decomposition vanishing. The relative length of the restriction image is bounded by the single evaluation target.
- 322–351. Coboundaries make evaluation at γ onto via invertibility of ρ(γ)−1. Tied classes embed in its kernel after erasing P₀. Hence Z(∅) contributes at least their length plus one coefficient length.
- 352–381. To use the central bound, commutators with γ lie in U via the Sah group and bijectivity excludes nonzero fixed vectors.
- 382–396. Apply the cardinality bound avoiding the first norm. Neither first prime nor conjugate lies in R, so deletion preserves the relation module.
- 397–414. Rewrite products as orders of modules and compare lengths. Enlarge the local intersections to allowed restrictions for an upper bound.
- 415–433. Above ℓ use the datum’s local rank bounds and sum inequality, yielding the number of such primes plus infinite places in units of quotient length.
- 434–470. Split S by divisibility over ℓ. Elsewhere drop local relations and bound excess by the supremum defining each place term for a nonzero modulus.
- 471–498. Choose standard lifts on S and lifts supporting the tied estimate on S′ ∖ S. Selection depends on the fixed data and modulus.
- 499–518. Ties can only shrink the original restrictions. Add one coefficient length per extra prime, giving the total bound with the same placesTerm.
- 519–543. For some lifts A and set R compare the tied group with its dual. Choose A by the local bound before selecting R through the global count.
- 544–559. Insert the γ kernel estimate and local sum. Cancel only the finite common (1+|S′|+f) coefficient lengths in extended naturals. The residual error is placesTerm.

## New/Congruences/Selmer/Mirror.lean | 1–707

- 1–41. With a tied cocycle of full order and the Frobenius image condition, the target is to embed dual relations in conjugate-dual intertwiners through values on H.
- 42–66. A normalized δ has normalized inverse conjugate. Take the conjugate of δr as root of the conjugate uniformizer. Reversing the motion and inversion of roots of unity cancel signs.
- 67–85. Character evaluations are additive. To deduce zero on a module from an O-spanning set, require vanishing on all scalar multiples and induct on the span.
- 86–114. Intersect U with its conjugate preimage. The intersection is open and contains H by conjugation stability.
- 115–138. Inertia at primes whose two sides avoid S₀ lies in that intersection. This includes the first tame generator γ₀.
- 139–167. For R containing P₀ and both sides of S₀, retain P₀ and off-ℓ datum primes with conjugates after excluding later ties and ℓ. Thus γ₀h lies in the corresponding inertia normal closure.
- 168–192. Target any neighborhood of γ₀h. Enlarge the avoidance set by J, both sides of S₀ and divisors of the first norm. Apply the normal closure statement.
- 193–206. Intersect the neighborhood with the open double kernel and neighborhoods preserving the finitely many old characters. Invoke auxiliary prime existence away from the enlarged exclusions.
- 207–221. Characters kill H, giving precisely the first indicator pattern. The double kernel gives V on both Frobenius sides. Assemble the new data.
- 222–241. For an inertial τ compare both cocycle values simultaneously to those at a normalized generator. The quotient is killed by ℓ^N and the prime avoids ℓ.
- 242–255. The map to pairs is additive on inertia by trivial action on both sides and commutativity despite reversed products. Tame generation gives one common multiplier k.
- 256–274. The mirror difference evaluates at every scalar t. frobInTameImage requires one witness matching both Frobenius values by tame values with ramification enlarged but ties unchanged.
- 275–295. Convert the mod ℓ^N conjugation rule for relations to the integral cyclotomic twist inside evaluation, using annihilation of the quotient.
- 296–308. Dual relations vanish at γ₀ and its conjugate because the defining exceptional set deletes both primes.
- 309–340. If a dual relation vanishes on H, the commutator identity on U leaves it unchanged by conjugating with T.γ. Its cyclotomic value is one and ρ(γ)−1 is onto. This kills each character. Off U use zero extension.
- 341–369. For a new prime outside R on both sides with both Frobenii in U, choose a normalized tame generator and the common multiplier for a class allowed extra ramification.
- 370–394. Use conjugate Frobenius and inverse conjugate tame generator at the second prime. Remove P₀ from ramification and test t·k·z at the two distinct primes. Substitution yields the sum with a plus sign.
- 395–415. To kill the mirror diagonal assume the paired Frobenius image condition at every new auxiliary prime for this tied z.
- 416–431. Both z and y vanish at γ₀ and its conjugate. These group elements lie in U and act trivially on the quotient. Multiplying h by γ₀ preserves the diagonal.
- 432–445. Local constancy lets a nearby new Frobenius match the diagonal while staying in the double kernel and avoiding both sides of R.
- 446–461. Match the pair by z′. The inverse conjugate Frobenius value is the negative of the conjugate value by trivial action. The two-prime sum then equals the diagonal.
- 462–492. Expand at hh′ using additivity on H and its conjugates. Diagonal zero yields skew symmetry. This alone need not force the form to vanish.
- 493–512. Conjugating the first argument by γ multiplies the parameter by ζ. Both cocycle and dual terms have this effect because γ and the inverse conjugate act by the same scalar.
- 513–545. Conjugating the second argument removes one ζ from the parameter. Apply dual equivariance and the inverse scalar action to the two terms separately.
- 546–578. Subtract the swap identity at s from the conjugated identity at ζs. This kills the form at (ζ²−1)s. The factor is a unit, so all parameters occur.
- 579–605. Assuming z(H) spans, form linear combinations π of z(h) and θ of y(hᶜ) indexed by H. The span condition makes π surjective.
- 606–626. Extend the mirror identity over finite sums. For α in ker π the character θα kills every scalar multiple of conjugated spanning values. Factor θ through π to obtain η.
- 627–658. Check conjugate-dual equivariance on generators via normality of H, the cocycle conjugation identity and equivariance of y. Span induction handles all inputs.
- 659–684. A unit coordinate somewhere and normalization at γ give spanning by the imported Sah lemma. The same z must pass every new prime test. Choose an intertwiner for each y.
- 685–707. Agreement on spanning values makes the choices linear in y. Zero intertwiner gives vanishing on H and hence everywhere. The injection bounds length by the conjugate-dual Hom length and its supremum for nonzero moduli.
