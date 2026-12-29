## New/Congruences/Selmer/AuxiliaryPrimes.lean | 1–496

- 1–43. CM auxiliary primes carry characters, arithmetic Frobenius lifts and tame inertia. Imports provide global class field theory and the prime selection theorem.
- 44–65. AuxPrimeData holds a place and three algebraic objects before any local compatibility is checked.
- 66–100. IsAuxPrimeDataAt includes descent via IsFromU1, norm congruence and the chosen generator mapping to additive one. Prime norm and setwise exclusions from S and conjugates belong separately to IsAuxiliary.
- 101–133. Given prime norm 1+qk and a residue generator, multiplying t by the uniformizer raised to the logarithm of its valuation cancels the valuation.
- 134–156. The corrected unit varies multiplicatively. Reduction takes principal units to one. The generator has order qk, so mapping it to additive one defines the required character.
- 157–166. If the kth residue power is trivial then qk divides ek for its integer exponent e. Primality forces k≠0, so q divides e.
- 167–184. A fixed nth root y of a T-unit is a unit off T. Frobenius gives y ≡ y u^k there, hence u^k ≡ 1 in the completion.
- 185–206. Restrict projection to idele classes to ideles that are units off T. Generation gives surjectivity and triviality on T-units kills its kernel.
- 207–218. Pull the descended character back. Agreement on that open subgroup proves continuity at one and hence everywhere.
- 219–244. Seek a Galois character evaluating on Artin symbols by θ(x/x̄). A local tame unit supplies the prescribed residue generator.
- 245–259. The fixed roots force triviality on the finite generating set, then on its integer span. Finite index makes the local kernel open by the power criterion, enabling idele descent.
- 260–282. Conjugation preserves principal ideles, so global existence applies to the ratio character. The conjugate local unit has component one at P since P differs from its conjugate, leaving the required tame value.
- 283–309. All conjugates of inertia above R fix the cyclotomic data and chosen roots since q and the T-units are units there. Passing through the normal core controls the normal closure.
- 310–335. Seek a new prime outside R and conjugates with Frobenius in a neighborhood W of such a normal-closure element z. Enlarge the forbidden places to generate idele classes without adding other R-places.
- 336–359. Off this enlargement ℓ is a unit. Finitely many unit generators give an open intersection of stabilizers with the cyclotomic kernel containing z.
- 360–372. Chebotarev selects prime norm away from excluded and self-conjugate places, with all Frobenius lifts at the selected place inside the neighborhood. Cyclotomic triviality gives norm 1 modulo ℓ^N, enabling the root argument.
- 373–389. Multiply Frobenius by a tame power canceling its own character. It stays in W. Restrict the idele conditions to every allowed smaller T′ via conjugate closure.
- 390–421. Enlarge S by J and its conjugates. pointChar evaluates modular exponents at roots whose qth powers are one. reduceModPow reduces the matrix representation entrywise.
- 422–448. One J serves all indices. Later Frobenii have additive value one only under the first character and zero under all others. P₀ has Frobenius in W and zero slopes.
- 449–469. Separate the first norm from S₀ and later primes. A nonzero slope forces the prescribed test on both Frobenius and inverse conjugate.
- 470–496. The formal difference of two singletons imposes z(γ)=s z(φ) at each orientation. Both versions of γ lie above the enlarged set by conjugating inertia and taking inverses.

## New/Congruences/GaloisRepresentations/BaseLevelOfLabel.lean | 1–663

- 1–63. The goal is a patching base level containing projected forms, with controlled denominators, normalized jumps and inertia. Taylor–Wiles, label and tower machinery enter by import.
- 64–89. At a chosen split place insert an integral matrix into the adelic group. Its only possibly nonidentity reduction is at that place.
- 90–116. The parabolic condition kills entries outside the selected block in its columns. Twist-place transpose constraints are automatic. The triangular action formula leaves the chosen GL action times the inverse tame determinant character.
- 117–137. Expand a group algebra action as a finite sum of weighted residue lifts. componentOn acts identically on elements supported there.
- 138–158. Keeping only the specified components preserves reductions at every level index, hence the smooth form retains its level character.
- 159–180. Lifts are supported there. Expanding the tuple idempotent on smooth forms gives the projected form as weighted translates.
- 181–201. The chosen GL cardinal divides chosenGroupOrder by the rank estimate. It clears projector coefficients by central character integrality. Finite order controls tame factors.
- 202–216. The translated points remain integral above ℓ. Write the product with chosenGroupOrder termwise as integral factors, then use closure under finite sums.
- 217–251. A place outside the exceptional difference and chosen closure avoids the extra family and twist places in both orientations. Otherwise it lies above ℓ or M, contradicting avoidance of bad places.
- 252–282. Normalisation subtracts the infinity type. The target inertia polynomial adds the trivial block with multiplicity rankDiff to the scaled label.
- 283–295. Imported attachment for product labels first gives rank n. The inverse character changes the duality exponent by card r and shifts jumps, leaving label roots unchanged.
- 296–320. The normalizing exponent equals card r minus the negative count on the CM type, and the negative count on the other half.
- 321–343. Substituting twice the highest weight plus n−1−2p yields the signed half-expression. With even n and fitted parameters the target splits into the interval and shifted small-space entries.
- 344–364. Distinct jumps reduce multiset comparison to inclusion and size. Parameter correspondence sends each adjusted entry into the shifted list or doubled block. Evenness simplifies the shift to l−2 weight.
- 365–374. A block entry yields b or t−1−b according to the CM sign. The total sizes agree since t=n−r.
- 375–398. Supported translation agreement gives local agreement by inclusion of supports. The next step reads a two-block label from a surviving projection.
- 399–423. An individual projector killing u would kill the tensor projector. Use the chosen parahoric action and exclusion of the root one to complete by the trivial block.
- 424–449. At a twist index the complement comes first and range O.incl second after an empty initial block. The local parabolic reduction lies in the level.
- 450–467. Only one residue factor contributes. The level character is inverse tame on the included block determinant, unchanged under reindexing.
- 468–483. Components away from the places and their conjugates act trivially at level places. This gives maximal level for repOff.
- 484–509. Commutation on the maximal level preserves the level subspace and commutes termwise with the chosen action. Define translation restricted to the given places.
- 510–534. IsFormOfType requires an eigenform, prescribed level character, fixed projection and spherical behavior where both orientations avoid S and the pair's places.
- 535–558. Under auxiliary Q and good extra places S, the fixed nonzero eigenform survives projection. Supported translation gives the needed action.
- 559–567. Apply the product label result and place exclusions to get normalized type with level the union of the two conjugate closures.
- 568–610. exists_baseLevel seeks a single B and jump family for every finite good extra level. Besides type, inertia above the twist modulus must satisfy (R−ϑ.invAvatar)(R−1)=0.
- 611–633. Inside forms with the required local action take the fixed subspace of the label projector. The commutation result makes it stable under the required operators.
- 634–647. Package the open level and automorphism divisibility. Projected forms are fixed by idempotence and have maximal level elsewhere. Use the earlier denominator estimate.
- 648–663. Extract a nonzero eigenform from any such eigensystem. Its off-level condition supplies sphericality. Apply the typed-form result and the separate imported quadratic inertia theorem with twist parahoric data.

## New/Congruences/Selmer/SelmerData.lean | 1–721

- 1–58. A datum is designed for lattice cocycles reduced modulo a, with normalization by an inertial scalar. The imported tame and Greenberg–Wiles tools supply the ambient modules.
- 59–78. Equivariance pairs action on the input with cyclotomic-scaled inverse conjugate action on the second vector. congruenceTerm takes the supremum of these Hom lengths over nonzero a.
- 79–99. localTerm uses excess length of restrictions of global cocycles. Sum off ℓ and add a separate pair of determinant valuations for g₀ and its inverse conjugate.
- 100–130. A datum requires positive rank, locally constant reductions, allowed ramification within S₀ including places above ℓ and finite local cocycle modules containing coboundaries there.
- 131–154. Require full matrix span, total local rank control, finite terms and scalar ζ on both orientations of γ with ζ²−1 a unit. γ is inertial away from ℓ.
- 155–184. β adds global, place and first-prime costs and is finite. Factor the unit difference of squares to see ζ−1 is invertible.
- 185–202. Push all relations on each Z_w to the full group. Evaluation against a function is evaluation on its restriction to the decomposition group.
- 203–217. Lift a quotient vector coordinatewise. Its integral coboundary belongs to Z_w, so reduction satisfies the required equations.
- 218–231. Local restrictions satisfying these equations sit inside the module obeying all relations on Z_w. Its imported length bound gives rank times coefficient length.
- 232–256. classRelations adds vanishing at γ. tiedSelmer allows ramification also over R and conjugates while imposing ties only on J and conjugates. Evaluate the singleton to recover vanishing.
- 257–276. evalConjPair is the linear map recording values at g and its inverse conjugate in two coordinate blocks.
- 277–300. Enlarge ramification and weaken relations to enter selmerZ1. Local witnesses are the same global cocycle. The complex-conjugation condition is vacuous in the totally complex field.
- 301–344. A new prime must avoid old primes, bad places and the first norm. Its character splits at older nonfirst primes and above ℓ, kills its own Frobenius and has prescribed cross evaluations in the other direction. Both orientations pass the selected datum's test.
- 345–360. The matrix of existing characters on tame generators is the additive identity matrix, by normalization on the diagonal and unramifiedness off it.
- 361–384. Insert the prime with slope t supported at i. Old data stay fixed and the new character kills all required old decomposition groups.
- 385–404. Verify Frobenius evaluations in the four old/new cases. The first prime remains fixed and only i could have a nonzero slope at the new prime.
- 405–429. Stability on generators extends to spans. If the matrices span all matrices, stability puts every matrix applied to the chosen vector inside X.
- 430–440. A unit coordinate permits one column lifting any target divided by that coordinate. Thus the stable submodule is full.
- 441–469. Both scalar actions are recorded and γ has trivial cyclotomic value. The Sah subgroup H is generated algebraically by commutators with γ and its conjugate.
- 470–487. Test subgroup containment on generators. A conjugated commutator is a product of one generator and another's inverse, proving normality.
- 488–513. Complex conjugation exchanges the two generator families. Every abelian character and the representation kill H, the latter because both elements act centrally.
- 514–530. If R contains both orientations of the possible away-from-ℓ places, its inertia normal closure contains both γ and its conjugate, hence H.
- 531–548. Invertibility of ζ−1 makes coboundary evaluation at γ bijective. Conjugating a trivially acting h changes the cocycle value by ρ(g).
- 549–570. Expand [g,γ]γg=gγ for a normalized cocycle. Its commutator value is (1−ζ)z(g), so vanishing on H implies vanishing everywhere.
- 571–594. Reduction to the residue field is again a normalized cocycle. If H had only nonunit coordinates, detection would contradict the original unit coordinate.
- 595–621. The span of z(H) is stable by normality and trivial action of H. The unit-coordinate result and full matrix span give the entire module.
- 622–638. Scalar ε-torsion on reduced vectors lies in the kernel of εI. Its length is bounded by the determinant valuation n v(ε).
- 639–650. The translates of one standard basis vector span by stability under multiplication and the unit entry at identity.
- 651–671. Characters killed by ε factor through X/εX. Finite dual cardinality and the kernel-index identity bound their length by that of X[ε].
- 672–688. With scalar values α and α′ at g and its inverse conjugate, equivariance annihilates the images by Δ=α−cyc(gᶜ)α′.
- 689–705. At each nonzero modulus evaluate an equivariant map on one basis vector. The result lies in the Δ-torsion of the character module.
- 706–721. Evaluation is injective by spanning translates. Apply the two torsion estimates and take the uniform supremum to obtain n v(Δ).

## New/Congruences/Selmer/MainSummands.lean | 1–354

- 1–32. Convert a row satisfying IsMainSummandLike to integral Selmer data. Length is normalized to give O/ℓ length one.
- 33–55. Norm decay gives a power of ℓ divisible by any nonzero a. A finite normalized bound excludes infinite length and positive rank supplies an index.
- 56–77. Trace duality descends to the lattice. To recover inverse conjugate action from a scalar, test against the spanning matrices.
- 78–94. Duality at xᶜg⁻¹ and xᶜ gives equal traces after multiplying the scalar by cyc(g)^(t−1). Extend linearly and use the trace pairing.
- 95–115. Nonzero rank and the determinant make the scalar a unit. Pair complex embeddings with conjugates to bound total negative jumps by f times rank.
- 116–145. Imported local lattice and crystalline results give rank n plus negative jumps at each ℓ-place. Each embedding is counted at most once, yielding the sum condition.
- 146–167. For scalar α at a g with cyc(g)=p_l^n the global estimate uses d=n·max(t,1). Truncated subtraction matters for t=0 and d lies between 1 and D.r·D.t.
- 168–177. Δ=(1−p_l^d)α has the same valuation as p_l^d−1. Apply the Hom bound and imported level-prime valuation estimate to get n vℓ(chosenGroupOrder).
- 178–195. Determinants transfer along the lattice conjugacy. Target the same cost for each place above M away from ℓ.
- 196–213. The row supplies the bounded determinant, inertial exponent and triviality near identity. A power of ℓ kills the quotient. Apply the local cocycle estimate and kernel determinant bound.
- 214–229. At a chosen place the specified element is the tame generator. Both determinant estimates together cost at most twice the single bound.
- 230–258. Filtering out ℓ leaves at most 4f places. Add the two first-prime costs for a total factor 4f+2.
- 259–277. A separate inertial scalar with square separated from one descends to a diagonal entry of the lattice. Its squared difference from one is a unit.
- 278–301. For any prescribed chosen w above M away from ℓ, seek data over all sufficiently large coefficient rings with crystalline relations, exact allowed places and factor 4f+3.
- 302–323. Intersect eventual lattice existence with the row's span and scalar hypotheses. Compute global and local bounds. Cyclotomic triviality on inertia makes the normalizing scalar equal at both orientations.
- 324–347. Assemble the datum using locally constant reductions, unramifiedness and finite crystalline cocycles with coboundaries. The estimates supply the two finiteness obligations.
- 348–354. Relations agree definitionally. Adding normalized lengths combines 1 and 4f+2 into the promised 4f+3.

## New/Congruences/Selmer/ClassSums.lean | 1–477

- 1–56. The critical pair's ratio compares absolute L-values with specified places omitted. The interpolation argument separates the endpoint one from higher points, using imported period and integrality results.
- 57–78. IsTwistMeasure requires nonzero base value, finite integral measures at every modulus, an insertion formula with both signs and twist value F(1)·normQ^m·ratio^(m+1).
- 79–99. Tame parts are trivial outside the combined support. For z≥2 replace the algebraic part by a fixed multiple of the incomplete L-value.
- 100–117. The inserted place and its conjugate avoid the old support. Triviality of tame parts at both makes their uniformizer values reciprocal.
- 118–134. Zeroing the two coefficients erases the Euler factors. Their inverse product is the product indexed by signs with denominator q^z.
- 135–149. Combine insertion with imported nonvanishing, integrality and ratio comparison. The higher-point case has exponent set {z} and m=0.
- 150–179. Multiplying by the splitting character raises the weight by one since c≥1. Seek a twist-independent constant relating the squared rank-two period to lValueProd.
- 180–194. The inverse-period identity gives γΛ=1 and a formula for the squared norm of γ. Cancel to obtain C‖Λ‖² and nonvanishing.
- 195–223. Enlarging the modulus with unchanged characters preserves the tame conditions. The rank-two insertion theorem multiplies the period by (1−X)(1−qX).
- 224–251. For integral measures on periods, the product of determinant powers has homogeneous degree twice the total exponent. Choose a common nonzero kernel scale N.
- 252–270. Index by standard classes and residue matrices. Coefficients include N times the base kernel and chosenGroupOrder divided by the class automorphism order, an integer by divisibility.
- 271–283. Translate to an integral point to apply the kernel estimate away from the modulus. Twisting the kernel multiplies by a character value at the determinant.
- 284–301. For each fixed modulus the period becomes a class sum with the same points. Expand the weights and take the squared norm of the resulting integral measure.
- 302–330. At z=1 use the squared norm after scaling by chosenGroupOrder and N. Nonzero period for the trivial twist gives nonzero base value.
- 331–357. The squared insertion factor supplies both exponents 0 and 1. Compare lValueProd at ξ and one, cancel C, and retain normQ times the squared ratio.
- 358–382. Split at z=1. Above one the lift has rank 2z. At one the conditional identification with the algebraic part has impossible lift-rank premise.
- 383–416. Prime norms outside the bad set are coprime to ℓMN. Assemble a tame character of auxiliary modulus from its weight-zero and residue data.
- 417–429. The inverse avatar evaluated on an Artin symbol equals the mapped inverse base-change value since the infinity type vanishes.
- 430–452. Recover a tame character for a Galois character satisfying IsFromU1 by restricting its finite idele character to norm-one adeles.
- 453–465. Principal and congruence conditions kill rational and integral subgroups. Descend to the quotient and transport coefficients to ℂ.
- 466–477. Choose the inverse tame character to compensate the inverse avatar. Artin surjectivity and evaluation on x/x̄ give equality at every Galois element.

## New/Congruences/Selmer/StickelbergerSystems.lean | 1–324

- 1–50. A Stickelberger system controls evaluations at IsFromU1 characters. No ℓ-power order restriction enters its definition.
- 51–68. Enlarging the modulus keeps the same idele witness by weakening the implication. Postcomposing both characters also preserves the conditions.
- 69–86. The trivial character works for every modulus and multiplying the idele witnesses realizes products of characters.
- 87–103. Auxiliary sets are closed under subsets since disjointness from conjugates persists.
- 104–130. The norm-one finite idele quotient kills principals and congruence units. Finite idele Hilbert 90 for the order-two conjugation writes any representative as y/ȳ.
- 131–154. galoisLift chooses an idele preimage and a representative of its abelianized Artin symbol. For compatible characters factor the idele evaluation through the quotient.
- 155–167. Both types of generators are in the kernel. The chosen preimage has the same class, giving the same evaluation as the original symbol.
- 168–191. groupRingEval is linear combination of function values at chosen lifts. It commutes with linear maps and expands on sums of singletons.
- 192–213. Each listed exponent e contributes the paired factors 1−a^±1 q^(−e). Inverting a merely exchanges them.
- 214–236. A system specifies a continuous character unramified off S₀, nontrivial at g₀, integer exponents, integral group-ring elements and nonvanishing augmentation at the empty set.
- 237–247. Insertion is required on evaluations by old compatible characters only when the enlarged modulus is auxiliary. Evaluate paired factors on the product of the two characters at Frobenius.
- 248–264. β charges the empty augmentation valuation plus twice the valuation of the character gap per list entry. Continuity on a compact group gives unit norm.
- 265–285. Augmentations are integral by mapping the integral evaluation into the field. Nonvanishing at the empty set and the nonzero gap make β finite.
- 286–302. For a disjoint auxiliary enlargement the proposed formula multiplies the evaluations by the product over new primes with chosen Frobenii.
- 303–324. Induct on the added set. Enlarge the character modulus for insertion, restrict auxiliary status for the induction hypothesis and commute scalar factors.

## New/Congruences/Selmer/LValueSystems.lean | 1–408

- 1–42. Transfer a complex twist measure to integral ℓ-adic group-ring elements, with one system per signed ramified pair.
- 43–74. Outside the bad set neither orientation is chosen and ℓ is a unit. The system character is the avatar of ν^(−δ), unramified there by both tame conditions.
- 75–92. Represent inverse inertia by a local Artin unit. The unramified character evaluates trivially, as does its avatar.
- 93–114. At a chosen place away from ℓ the tame unit maps to a residue generator. The avatar value is the image of its tame character raised to −δ.
- 115–121. Ramification makes that generator value nontrivial. Its order divides q−1 and both claims survive either sign.
- 122–151. To evaluate at arithmetic Frobenius invert the geometric avatar formulas. The product with τ.invAvatar is the δ power of the mapped uniformizer value for ντ^δ.
- 152–173. Choose a finite idele representing each norm-one point for every weight-zero character. Form τ^δ with any auxiliary modulus containing its tame support.
- 174–200. For each auxiliary I choose finitely many points and coefficients interpolating F simultaneously for all characters given modulus I.
- 201–218. Coprimality makes the coefficients integral at ℓ. Put each coefficient at the class associated to y^(−δ), and use zero for nonauxiliary I. Empty augmentation gives ιℓ(F(1)).
- 219–230. Compatibility removes the choice of Galois lift. The inverse avatar changes −δ back to δ, yielding ιℓ(F(τ^δ)).
- 231–245. Distinct roots with (q−1)st powers one have distance at least ‖q−1‖. Thus the character gap valuation is at most v(q−1).
- 246–273. Apply insertion with both moduli to the same signed tame character. The Frobenius formula and inversion symmetry give exactly the paired ℓ-adic Euler product.
- 274–295. Either sign preserves nontriviality at all twist places. normQ is an ℓ-adic unit, so the norm formula retains just the base norm and ratio power.
- 296–321. The proposed system controls the norm for auxiliary twists whose inverse avatars satisfy IsFromU1. Its bound keeps the empty augmentation explicitly.
- 322–345. Choose the exponent set and measure, then package its group-ring elements. For insertion realize an arbitrary compatible character as an inverse avatar and enlarge its modulus.
- 346–365. At most two exponents cost twice the gap each, hence at most 4v(q−1). The ratio exponent is two at z=1 and one otherwise.
- 366–383. For integral r add valuations of integral factors and cancel the finite base valuation. Positive exponent suffices. For norm at least one the truncated valuation vanishes.
- 384–408. Thus an evaluation cost at most β+c yields v(ιℓ(ratio))≤4v(q−1)+c with no residual empty augmentation term.

## New/Congruences/Selmer/RootsOfUnity.lean | 1–513

- 1–40. The aim is a degree-independent bound on root orders, fixed before the polynomials and points. Integral coefficients and a finite bound on total initial valuation are essential inputs.
- 41–62. Define ρ_h=1/φ(ℓ^h). Positivity allows inversion in extended nonnegative reals. For h≥1 this equals the valuation of a primitive root minus one.
- 63–84. The prime-power totient grows strictly from exponent one, giving distinct radii and eventually ρ_h≤ρ for every positive ρ.
- 85–112. Filter exponents from 1 through h₀ by this inequality. They contain a long enough harmonic tail to make δ times its sum exceed B.
- 113–139. Group integral roots by exact valuation with multiplicity. Multiset induction rewrites count times c as an indicator sum.
- 140–163. Separate roots matching the radius from others. Distinct valuations give the minimum for the latter. Imported evaluation and Gauss identities then compare the two sides without subtraction of infinities.
- 164–182. Each root matches at most one allowed radius by injectivity. Its contribution is bounded by min(v(α),ρ).
- 183–200. Sum over the roots and exchange sums. The weighted counts of matching roots across all allowed exponents are bounded by the Gauss valuation at ρ.
- 201–218. If all counts times radius exceeded δ/(h+1), their sum would exceed the Gauss bound B. Choose a good exponent.
- 219–235. For 1+α a unit, (X+1+α)^(ℓ^h)−1 has linear coefficient of valuation h. This proves nonvanishing and bounds its Gauss valuation at one.
- 236–249. Shifted primitive roots form a submultiset of its roots by injectivity. The sum of their valuations capped at one is at most h+1.
- 250–274. Primitive roots exist in the valuation ring by unit norm. Their count times ρ_h equals one.
- 275–293. Exchange the sums over primitive roots and the multiset R. Averaging supplies a ζ with capped sum ≤#R·ρ_h·(h+1). Positive v(α) guarantees that 1+α is a unit.
- 294–314. Choose the sparse radius and then ζ by averaging. The sum of capped distances in valuation is at most δ.
- 315–330. Since δ<1 no term reaches the cap. The evaluation identity bounds the polynomial valuation at ζ−1 by its Gauss valuation there plus δ.
- 331–349. If each new value dominates a baseline, then a bound for total excess gives a bound for each excess by canceling the finite sum of other baselines.
- 350–369. Replace one coordinate by X, leaving the others constant. Evaluating at y is function update in that coordinate.
- 370–395. Form one univariate polynomial per original point and take their product. Its Gauss valuation at ρ is bounded by the sum of the old evaluation valuations.
- 396–418. Choose a common ζ. Each Gauss valuation at ρ_h is below both old and new evaluations. Product additivity bounds total excess and the finite cancellation argument bounds each separately. The order divides ℓ^h₀.
- 419–452. Induct on moved coordinates. The total loss stays below one, allowing β+1 throughout. A fresh coordinate still satisfies its original valuation lower bound.
- 453–468. Updating the new root leaves the old ones fixed. The inserted cardinal adds one δ to each bound and to the bound on the sum.
- 469–495. Choose δ=min(ε,1)/(s₀+2) and fix h₀ from the harmonic bound for β+1 before the family is supplied.
- 496–513. At most s₀ moves cost at most min(ε,1). Move all coordinates to get one tuple for every polynomial. GeneralTheorem 337–365 separately incorporates powers by substituting (1+X)^j−1.

## New/Congruences/Selmer/TwistingTheorem.lean | 1–451

- 1–52. The proof transfers the imported general theorem for two families of objects into auxiliary ramification, short crystalline Selmer modules and bounds for signed ratios.
- 53–63. A finite valuation bound gives norm at least ℓ^(−c). Inversion yields the upper bound exp(c log ℓ).
- 64–88. For an extension O⊆O′ and a twist trivial on the chosen decomposition groups above ℓ, show mapped crystalline relations are among those of the twist. The extension is finite and torsion free.
- 89–113. Test each coordinate by all O-linear forms on O′. They commute with the original matrix action and, locally, the twisted one. The resulting crystalline cocycle obeys the starting relation.
- 114–144. An auxiliary set avoids ℓ because S₀ contains all places above it. Restrict the nonnegative tame valuation sum from Q and conjugates to Q to get IsAuxTwist.
- 145–165. For the same representation and ramification set, adding equations shrinks the divisible cocycle module. The target length is at most the datum's twisted length.
- 166–184. The place underlying γ lies in S₀ so both orientations avoid Q. The compatible character is trivial on γ.
- 185–214. Start with the eventual twisted length bound. In each sufficiently large ring the lifted character is one at γ and on decomposition groups above ℓ. Identify the two ramification sets.
- 215–238. Mapped class relations lie in crystalline relations plus vanishing at γ. Scalar action and invertibility of its difference from one persist, so the length comparison yields HasDivisibleSelmerLengthLe.
- 239–257. Compare v(p_i−1) to the chosen group valuation at exponent one. Four times the former plus 2^(−ℓ) fits twistError.
- 258–289. Inverse avatars respect powers by Artin surjectivity. Trivial tame part at a modulus prime would give unramified base change there, excluding any nontrivial inertia value.
- 290–316. Seek a common coefficient ring and data with β normalized at most c=(4f+3)D.r vℓ(chosenGroupOrder), at torsion level c+2.
- 317–333. Choose each row's parameters. Finite intersection gives eventual data simultaneously. Intersect with frequent large residue fields, then use the common rank bound.
- 334–345. The level exceeds each normalized β plus one strictly. Valuation of ℓ^(c+2) scales by c+2, giving the required strict residue size condition.
- 346–383. The target quantifiers place one m-fold twist before every lift index. For each power require auxiliary control, Selmer witnesses for every representation and ratio control for every ramified pair and sign.
- 384–408. Pick a chosen place away from ℓ of norm a level prime. Its tame generator supplies g₀. Split the error as c+ε with ε=2^(−ℓ) and take the common data.
- 409–419. Choose a system for every signed ramified pair. Imported exists_anticyclotomic_twist gives one auxiliary Q and one ψ working simultaneously for both families and all powers.
- 420–433. Since 1 is allowed, recover one tame τ with inverse avatar ψ. Compatibility with powers and inertia nontriviality at each prime give an m-fold twist on the same Q.
- 434–442. For each power enlarge ε to the common error in the auxiliary estimate. Bound each normalized β by c and transfer its twisted bound to the crystalline module.
- 443–451. Apply the corresponding signed system to the same power. Its ratio valuation costs 4v(q₀−1)+ε, absorbed using the chosen norm identity.

## New/Congruences/FitTwistsExist.lean | 1–535

- 1–46. Goal is a regular family indexed by prime and embedding, with bounded inverse-ratio heights and a common denominator budget for the powers.
- 47–62. A larger β weakens the determinant requirement. Use the row cardinal identity and keep the integrality clause of DenominatorLe to clear the projection.
- 63–85. Extend finite prime sums of weighted valuations to factorization support and use log monotonicity on naturals. Separately bound the weighted geometric tail by ∑l·2^(−l)=2.
- 86–101. The truncated interval has at most 60 halfGap³ terms, each at most natB+30 halfGap³. This bounds its product by a power.
- 102–131. Split defectBound into valuations of M and of the factorial times the powered interval product. Factor out 10⁶m/k and apply the logarithm estimates.
- 132–152. Multiply by 4f and apply the data's log bound to the bracket to obtain the local loss estimate with exp(180).
- 153–172. Use the imported odd-class integer bound and log class number estimate. Its valuation sum costs at most x^2000.
- 173–186. Split twistError into the chosen group valuation and geometric terms. Their weighted sum is bounded by x^999.
- 187–209. Expand denominatorError using its natural-number expression. The odd-class and chosen group sums, with explicit multipliers, fit x^4000.
- 210–224. The principal-level comparison bounds the number of rank-one classes by exp(x^30). Hence their weighted valuation sum fits x^30.
- 225–256. Combine local defect, (1+2t) times twistError, denominatorError, chosen group and rank-one class costs. The data's scale inequalities absorb all five into denominatorBudget.
- 257–287. The trivial rank-one representation has jump zero and inertia killed by X−1. Imported character conditions give local type, with trace and label requirements checked directly.
- 288–314. Apply the main-summand construction to the trivial representation for each main pair. Rank 2z and the shift 1−z convert the jump to z−1−s c.
- 315–338. Seek generators for good lifts with a surviving admissible label projection inside e₀ and Hecke polynomial from a system occurring on W_m.
- 339–355. Discard the zero generator. Absence of the system on W_m would force absence on W_j. The single lift supplies the polynomial and the tuple projection supplies label containment.
- 356–390. Combine the rank-r and rank-one families to seek one τ with simultaneous auxiliary, Selmer and inverse-ratio bounds for each of its powers.
- 391–404. Use dependent coordinates over A⊕B. Apply the twisting theorem once, specialize on left and right, and convert the valuation bound to an inverse norm estimate.
- 405–435. The twisted descent character is the untwisted one times the twist. Attach a matching main summand and short Selmer witness to each lift generator. The imported clearing theorem gives the projection bound.
- 436–465. For a main pair apply the same theorem to the singleton trivial lift with labels X−1 and constant eigensystem. Match the projection across equality instances.
- 466–487. At one prime and isomorphism seek coprime modulus, inverse-ratio bounds and denominators including the class term. Systems occurring on W_m form a finite set independent of the twist.
- 488–499. Choose R for each (lift index, system) and R₁ for each indexed main pair before applying the combined theorem. Auxiliary status for power one gives coprimality.
- 500–513. For power j take the row indexed by (j,q) and the line indexed by (p,j). The former clears the projection after weakening the bound. Freeness and the line estimate give the inner-product clause.
- 514–535. Choose τ separately for each prime and isomorphism. Finite prime sums yield the height and denominator conditions. LongForms 144–151 reuses this regular family for all single-lift determinant ratios.
