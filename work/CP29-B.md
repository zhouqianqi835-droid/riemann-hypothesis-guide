## New/Congruences/Selmer/AuxiliaryPrimes.lean | 1–496

- 1–43. The CM setting distinguishes arithmetic Frobenius, tame inertia and inverse conjugation. A single new prime with prescribed Frobenius is an ingredient for the later system of ties.
- 44–70. The record stores only a closure place, two Galois elements and a character. Its modulus q differs from the residue cardinality P.q.
- 71–101. Certification adds the idele condition, norm congruence, chosen generator with additive value one and place exclusions. Prime norm and simultaneous disjointness from all conjugates enter the separate auxiliary set condition.
- 102–133. Write P.q = 1 + qk. Multiplying any local nonzero element by the uniformizer raised to the logarithm of its valuation makes a unit.
- 134–156. Log additivity makes this projection multiplicative. Reduction kills principal units and sends u to g of order qk, so g may be sent to additive one modulo q.
- 157–166. For residue g^e with kth power one, qk divides ek. Prime norm forces k nonzero, so q divides e even without relative primality.
- 167–184. A fixed nth root y of a T-unit is a unit outside T. Reduce the Frobenius equation y ≡ y·u^k and cancel y to obtain the local kernel condition.
- 185–205. T-ideles surject onto the class quotient by the generation assumption. The kernel consists of principal T-units, killed by the local character.
- 206–218. Lift through that surjection and precompose with the quotient. Agreement on the open subgroup of T-ideles gives continuity at one and hence everywhere.
- 219–242. The character sought takes the Artin image of x to θ(x/x̄). Hypotheses include distinct conjugate primes and roots fixed for a spanning set of T-units.
- 243–259. Take the local logarithm normalized on the chosen tame unit. Killing the generators kills their integer span. The finite-index kernel is open, allowing descent.
- 260–282. Conjugation preserves principals, so global reciprocity supplies χ. The conjugate local idele has component one at P, leaving precisely the generator value.
- 283–308. At places off T, q and the generating units are units. Inertia fixes their indicated roots. Check every conjugate inertia group to pass via the normal core to the whole normal closure.
- 309–335. For W around the specified inertia product, seek a prime outside both R and its conjugate. Enlarge the exclusions to finite T generating idele classes while avoiding extra members of R.
- 336–359. Use finite generation of T-units and choose roots. The cyclotomic kernel intersected with finitely many root stabilizers is open and contains z by the preceding inertia argument.
- 360–372. Chebotarev gives a prime with all Frobenii at the selected place in that intersection and inside W, avoiding self-conjugate prime norms. The cyclotomic condition yields the norm congruence and the stabilizers supply χ.
- 373–389. Right multiply by the tame generator to the additive representative of χ(σ⁻¹). This preserves Frobenius and W while killing its character value. Restrict the idele condition to each allowed smaller set via conjugate closure.
- 390–421. Enlarge S by both halves of J. Evaluating the exponent characters at qth roots is multiplicative since exponents wrap modulo q. Matrix reduction is entrywise.
- 422–448. In a tied set the first prime lies in the prescribed Frobenius window with every slope zero. Each later Frobenius has additive value one under the first character and zero under all others. This rule does not cover the first Frobenius.
- 449–469. Separate all later and original places from the first norm. Nonzero slope enforces U on both Frobenius choices by the Boolean split.
- 470–496. The two formal relations subtract slope times Frobenius from tame evaluation, also using inverse conjugates. Inverting preserves inertia at the conjugate place when both places are included.

## New/Congruences/GaloisRepresentations/BaseLevelOfLabel.lean | 1–663

- 1–51. Goal is a patching base for projected larger-space forms, with an integrality multiplier, explicit normalized jumps and local Galois constraints. The chosen action already includes tame determinants.
- 52–84. Assume the local action on a level vector agrees with translating f. Divide the indices into the included block and its complement to formulate its parahoric type.
- 85–108. A single embedded integral matrix reduces to identity elsewhere. Parabolic vanishing outside the first block gives the required intertwining on inclusion columns, and all twist transposed conditions are automatic.
- 109–130. Only one inverse tame determinant survives the triangular action. Conversely expanding the group algebra action on the level space weights each lifted translation by all direct tame determinants.
- 131–158. Supported elements are unchanged by component restriction. For a level element the restriction leaves all relevant reductions unchanged, enough for the original level character.
- 159–180. Expand the type projector as a finite coefficient sum. Each chosen lift is supported at the designated places, reconciling the two translation actions.
- 181–201. The lift setting makes the residue group order divide the larger chosen multiplier. Clearing by the former renders each idempotent coefficient integral. The tame determinant products have norm one.
- 202–216. Integral translates stay integral at the test points. The spare natural factor and all terms therefore belong to the valuation ring and so does the sum.
- 217–235. Identify the twist range with Q and decompose O.places. Seek simultaneous avoidance by a place and its conjugate under the exception and nonchosen conditions.
- 236–251. Any remaining overlap forces a place over ℓ or M, hence bad together with its conjugate, contradicting avoidance by Q and U.
- 252–282. Normalized jumps subtract the algebraic character’s infinity type. An attached eigenform with the prescribed spherical behavior and product labels should retain the scaled label completed at one.
- 283–295. Apply the earlier type theorem then twist. The difference between the two duality exponents is the small rank, and the normalizer has trivial tame part so roots are unchanged.
- 296–320. On the CM type the subtracted exponent is the small rank minus the negative count. Off it subtract the negative count itself.
- 321–342. Substitute the doubled Harish-Chandra entry and split signs. For even larger rank the fitted-parameter form of the result separates the initial interval from the shifted smaller entries.
- 343–364. Jumps remain distinct under translation. To prove inclusion use the parameter block rule, which in the shifted case yields lᵥ(c) minus twice the character weight.
- 365–374. The doubled block term t−1−2b gives either b or its reflection t−1−b. Both lie in range, and equal total cardinality upgrades inclusion to multiset equality.
- 375–398. Agreement on supported elements gives agreement at each local group. The desired product label has a scaled first block and a trivial complement.
- 399–423. Nonvanishing of the tuple operator rules out annihilation by any one factor. Use the chosen parahoric type and exclusion of one as a scaled root to obtain the product label.
- 424–449. At a twist place use an empty initial block and order the complement before the included block. This parabolic condition puts the one-place reduction in the residue level.
- 450–467. Evaluate the level character at the sole nonidentity component. Reindexing the included block preserves determinant, identifying the inverse tame factor.
- 468–483. Away from the specified components the maximal level acts trivially since these elements are integral and identity at the original places.
- 484–509. A commuting operator preserves the level eigenspace and slides past every term in the chosen group algebra action. Define the restricted translation used below.
- 510–534. IsFormOfType requires an eigenform with local level character, fixed by the tuple operator, and spherical wherever both orientations avoid S and the pair’s places.
- 535–566. The fixed nonzero form survives the projector. Obtain product labels and use simultaneous avoidance for sphericality, giving a normalized representation of level bounded by the two conjugate closures.
- 567–610. The base theorem quantifies over all finite additional level families avoiding bad places. Beyond inclusion and scaled integrality it asks for the type and the two-factor annihilator on inertia above the twist and its conjugate.
- 611–633. Construct Y by taking fixed vectors of the tuple action on the restricted level space and mapping into all forms. Commutation preserves this fixed-vector space.
- 634–647. Supply openness and the automorphism divisibility from the level data. The projection fixes its image, and the off-place maximal level fixes it too.
- 648–663. Extract an actual nonzero attached eigenform from each eigensystem and verify sphericality via the additional level condition. Apply the type result and the earlier quadratic inertia theorem separately.

## New/Congruences/Selmer/SelmerData.lean | 1–721

- 1–40. The datum is integral but classes use a quotient. A distinguished scalar action permits choosing representatives vanishing at γ and detecting them on commutators.
- 41–73. Define equivariant maps to the conjugate character dual by testing against a second vector, transformed by the inverse conjugate action times the cyclotomic scalar.
- 74–98. Take separate suprema over nonzero moduli for the global Hom length and each local excess of unrestricted restriction length over coefficient length. Add off-ℓ place terms and both determinant valuations at the distinguished g₀.
- 99–121. Require positive rank, locally constant reductions and unramified action outside a finite subset of S₀ containing all places over ℓ.
- 122–141. Each local Z is finite as a module, satisfies the cocycle equation and includes coboundaries. Full matrix span, summed rank inequality and finite terms are hypotheses.
- 142–162. The inertial γ away from ℓ and its inverse conjugate act by the same scalar ζ. Require ζ²−1 a unit. This γ is distinct in purpose from g₀.
- 163–184. β adds global, place and first-prime terms and is finite. Factoring ζ²−1 shows ζ−1 is a unit.
- 185–202. Push each family of relations on Z into the full group. Evaluation of the pushed equations amounts to testing the restricted function against every original relation.
- 203–217. Lift a quotient vector coordinatewise. Its coboundary is the reduction of an integral coboundary in Z and hence obeys the local equations.
- 218–231. Bound restricted cocycles by inclusion in the relation space, then apply its rank times quotient length estimate. Equality or lifting all local solutions is unnecessary.
- 232–256. Class relations add the single γ equation. R controls extra permitted ramification on both sides, J controls where ties are imposed. Every tied cocycle thus vanishes at γ.
- 257–276. Linear paired evaluation records values at g and g⁻ᶜ with a Boolean coordinate.
- 277–300. Enlarge the ramification set and discard relations to map into the cohomological Selmer description. The original cocycle witnesses each local restriction and total complexity rules out real-place conditions.
- 301–331. A new prime has prime norm, is fresh together with its conjugate, avoids S₀ on both sides and does not divide the first norm.
- 332–344. Require splitting conditions relative to the old primes except P₀ and the ℓ-places. Prescribe the character table at the new Frobenius, including its own trivial entry, and V for the selected index in both orientations.
- 345–360. The tame generator table is the identity in additive notation. Off the diagonal unramifiedness applies because the two places cannot be conjugate.
- 361–384. Update only the new place. Splitting kills the old later Frobenii under the new character, while old certifications persist by freshness.
- 385–404. Check all four old and new combinations of Frobenius and character. Preserve P₀ and separate its norm. Only the selected datum can acquire a nonzero new slope.
- 405–429. Linear stability on generators extends to their span. If the acting matrices span all matrices, induction gives membership of every matrix translate.
- 430–446. A unit coordinate suffices to reach any target vector by lifting its quotient by that coordinate into one matrix column.
- 447–469. Extract both scalar identities and cyclotomic triviality at γ. H is the abstract subgroup generated by commutators with γ and its conjugate.
- 470–487. Membership of both families of generators suffices for containment. Conjugating a generator gives a product of a generator and the inverse of another, proving normality.
- 488–513. Complex conjugation exchanges the generating families. Abelian characters kill H, and the matrix action kills it by scalar commutation, using inversion for the conjugate.
- 514–530. When R includes the off-ℓ places of the datum and their conjugates, its normal inertia closure contains γ and its conjugate, hence all of H.
- 531–548. Coboundary evaluation at γ is bijective by the scalar unit condition. On trivially acting h the cocycle conjugation formula has no extra term.
- 549–570. Expand [g,γ]·γg = gγ for a normalized cocycle. Its commutator value is (1−ζ)z(g), so vanishing on H forces global vanishing.
- 571–594. Reduce to the residue field of the nontrivial local quotient. If every H-coordinate were a nonunit, the reduced cocycle would vanish, contradicting the assumed unit value elsewhere.
- 595–620. The span of z(H) is stable by conjugation and normality. Its unit coordinate and full matrix span imply it fills the module, with trivial quotient immediate.
- 621–650. Bound scalar torsion length by the valuation of a scalar matrix determinant. The orbit of a single basis vector spans by stability and its unit coordinate.
- 651–671. A character killed by ε factors through the cokernel of multiplication by ε. The finite cokernel’s dual has the kernel’s cardinality, bounding character torsion length.
- 672–688. Equivariance at any pair of scalar actions annihilates the output by Δ = α−cyc(gᶜ)α′. At the distinguished γ itself the equal scalars and trivial cyclotomic value would make Δ zero.
- 689–721. Evaluate at a single basis vector to inject the Hom module into Δ-torsion of the dual, using the spanning orbit. Uniformly bound the length by rank times v(Δ), then take the supremum.

## New/Congruences/Selmer/MainSummands.lean | 1–354

- 1–32. A row already satisfies the main summand hypotheses. The task is to choose an integral lattice and crystalline local conditions over sufficiently large rings, keeping lengths normalized at ℓ.
- 33–55. The norm of ℓ is below one, so each nonzero modulus divides a power of ℓ. A finite normalized bound rules out infinite length. Rank positivity supplies an index.
- 56–76. Pull the trace duality through the lattice embedding. The exponent t−1 uses natural subtraction, including at zero. A scalar action at g should force another at g⁻ᶜ.
- 77–94. Compare traces after multiplying by u(x), using duality at xᶜg⁻¹ and xᶜ. Extend by the full span hypothesis and use the nondegenerate matrix trace pairing.
- 95–115. Positive rank and invertible determinant force the scalar to be a unit. Pair embeddings with conjugates to bound the total negative jumps by f times rank.
- 116–145. Use potential crystallinity and the imported local rank formula giving rank plus negative jumps. Each embedding contributes at most once, yielding the summed rank condition.
- 146–167. The global term requires a scalar at g with cyclotomic value a level prime to the rank power. Set d = rank·((t−1)+1), positive and bounded by D.r·D.t even at t = 0.
- 168–177. The scalar discrepancy is (1−pₗ^d)α with pₗ denoting the selected level prime. Drop unit α from the valuation and apply the bound by the chosen group order to the global Hom estimate.
- 178–195. The lattice embedding preserves determinant, identifying the normalized determinant valuation with its ambient value. The local target is rank times the group order valuation.
- 196–213. Use the row’s inertia power, local constancy near one and a power of ℓ killing the quotient. Their combined exponent is a unit at v. Apply the local cocycle and determinant kernel estimates before taking the supremum bound.
- 214–229. At a chosen place the row witness is the prescribed tame generator. Apply both determinant estimates to its two orientations to pay twice the basic bound.
- 230–257. Filtering out the ℓ-places leaves at most 4f places over the two level primes. Sum the local estimates and add the first-prime pair for 4f+2 copies.
- 258–277. Use the separate scalar inertia hypothesis at exponent two. Conjugation preserves a scalar matrix, so one diagonal entry realizes its scalar in the lattice ring and the norm test gives ζ²−1 a unit.
- 278–301. The asserted eventual datum uses the chosen tame generator for the first-prime term, exactly the places above ℓ and M, and crystalline relations.
- 302–323. Intersect eventual lattice existence with the span and scalar condition. Obtain the global bound using g, the local bound using w, and equal scalar actions at γ and γ⁻ᶜ by inertial cyclotomic triviality.
- 324–347. Fill in the record by continuity of reductions, unramifiedness and crystalline finite generation, cocycle and coboundary facts. Invoke the rank and finite-length estimates.
- 348–354. The defining relations agree directly. Adding the single global allowance to 4f+2 local copies gives 4f+3 copies of rank times the chosen-order valuation.

## New/Congruences/Selmer/ClassSums.lean | 1–477

- 1–49. Interpolate absolute L-ratios with Euler factors omitted at the specified places and conjugates. The construction differs at one and at larger critical integers. The closing argument converts Galois characters back to tame characters.
- 50–78. A twist measure is nonzero at one and integral at each fixed modulus. Insertion holds for unchanged character and tame part. Only actual twists require F(ϑ) = F(1)·normQ^m·ratio^(m+1).
- 79–99. The product tame part vanishes multiplicatively off the combined modulus. For z at least two use the same nonzero multiple of the incomplete L-value at every modulus.
- 100–116. Insertion avoids the chosen places and the conjugate of the inserted place. Trivial tame parts on both sides give reciprocal uniformizer values.
- 117–134. Extending the omitted set zeros exactly the new pair of coefficients. The Euler product erasure lemma gives the two inverse factors at exponent z.
- 135–149. Combine imported nonvanishing, measure integrality and the absolute ratio identity with insertion. This gives exponent set {z}, m = 0.
- 150–169. At rank two multiply by the splitting character to shift weight to −(c−1), valid since c ≥ 1. The period comparison requires ramification at precisely the chosen places.
- 170–194. The imported inverse-period formula supplies a common C and individual γ with γΛ = 1 and ‖γ‖² = C/L-product. This forces nonvanishing and C‖Λ‖² equal to that product.
- 195–223. For insertion at fixed character and tame part check support and the new modulus. The rank-two period is multiplied by the Pochhammer product (1−X)(1−qX) for inverse Frobenius value X.
- 224–252. The determinant kernel polynomial is homogeneous of degree twice the sum of the reduced weights. Choose one nonzero kernel scale N before fixing the modulus.
- 253–278. Index evaluation points by standard classes and residue matrices. The chosen order absorbs each stabilizer denominator. Move each point rationally into the integral locus to invoke the kernel bound away from the modulus.
- 279–301. Twisting the kernel extracts the character of the determinant. At equal modulus the period expands with fixed points and coefficients. Apply closure under squared norm to the scaled measure.
- 302–330. For z = 1 use the squared norm of the scaled rank-two period. Its value at one is nonzero by the period comparison and the nonzero scaling factors.
- 331–337. Multiplying the insertion product by its complex conjugate gives reciprocal pairs at both exponents zero and one.
- 338–357. Compare the two period identities by canceling the same nonzero C. The lower-point product at z = 1 contains just the squared ratio, and the modulus norm contributes one power.
- 358–382. Split positive z at one. For z > 1 the witness is the integral algebraic part for every lift-rank proof. At one that extra identification is vacuous and m = 1.
- 383–401. A prime norm dividing ℓMN would place its ideal among the bad places. Multiplying the coprimalities handles the full auxiliary modulus.
- 402–429. Package a tame character on an auxiliary set using separation and coprimality. Weight zero removes all infinity corrections, leaving the inverse base-change value at an Artin symbol.
- 430–452. From IsFromU1 obtain an idele character η with the indicated kernel and Artin formula. Restrict its finite argument to norm-one adeles.
- 453–466. Rational points map to principals. Integral points reducing to one at I satisfy the local kernel condition. Descend and transport through the inverse coefficient isomorphism to obtain μ.
- 467–477. Choose the inverse of μ so the inverse avatar cancels that inversion. Surjectivity of the Artin map and evaluation at x/x̄ prove equality on every group element.

## New/Congruences/Selmer/StickelbergerSystems.lean | 1–324

- 1–37. The system tests integral group-ring elements using characters satisfying the norm-one idele condition. The general definition imposes no ℓ-power order restriction. ellVal is cut off below zero.
- 38–68. Enlarging the modulus strengthens the test on ideles, so the same witness works. Postcomposition by a monoid homomorphism also preserves the condition.
- 69–96. Trivial and product characters have the corresponding idele witnesses. Auxiliary sets pass to subsets, in the reverse direction from allowed character moduli.
- 97–113. Quotient norm-one finite ideles by the subgroup generated by principals and units congruent to one at Q. Map y to the class of y/ȳ.
- 114–130. The order-two norm equation is precisely the unitary condition. Finite idele Hilbert 90 solves u·ȳ = y, proving surjectivity on classes.
- 131–153. Choose a preimage of a class and a Galois lift of its Artin symbol. To compare choices for an eligible character recover its underlying idele witness.
- 154–167. Principals and congruence units are in the kernel, so the witness factors on norm-one classes. Evaluating at either representative yields the same Galois character value.
- 168–191. Evaluation for arbitrary functions uses the chosen lifts linearly. It commutes with linear maps and distributes over sums of group-ring monomials.
- 192–213. Pair both signs of the character value at each listed exponent. Inverting the value merely exchanges factors, and an empty list contributes one.
- 214–237. The fixed twist character is continuous, unramified off S₀ and nontrivial at g₀. Integral elements exist for every finite modulus with nonzero augmentation at the empty one.
- 238–250. The insertion rule only applies when the enlarged modulus is auxiliary and the testing character qualifies already at Q. It evaluates the paired factors at the product of character values on Frobenius.
- 251–274. β counts empty augmentation valuation once and twice the valuation of the character gap per listed exponent. Compactness gives norm one for the character, and integral coefficients bound every augmentation norm.
- 275–285. Nonzero augmentation and nontriviality at g₀ exclude the two sources of infinite valuation in β.
- 286–324. Induct over a disjoint set of added primes, using auxiliary downward closure and enlarging the character modulus at each step. The result is a product of all new paired factors.

## New/Congruences/Selmer/LValueSystems.lean | 1–408

- 1–42. Construct a group-ring system for each ramified pair and sign. Keep the system character separate from the testing inverse avatar and the twist used in the absolute ratio.
- 43–74. Off the bad set neither orientation is chosen and the place avoids ℓ. Triviality of both tame parts gives unramifiedness for the algebraic character associated to ν^(−δ).
- 75–92. Represent inverse inertia locally by the Artin symbol of a unit. The avatar formula and unramified character give trivial action.
- 93–114. At a chosen place away from ℓ take the local unit giving the tame generator. The opposite tame part is trivial, so the avatar value is the transported residue character raised to −δ.
- 115–121. Ramification makes that generator value nontrivial. Its order divides q−1 and either sign preserves both properties.
- 122–151. Replace arithmetic Frobenius by the inverse of a geometric one and use both unramified avatar formulas. Multiplication gives the uniformizer value for ντ^δ raised to δ, since δ² = 1.
- 152–173. One finite idele serves all tame characters at a norm-one point because their weight is zero. Package a sign power with any auxiliary modulus containing its support.
- 174–200. Extract a common finite sum of evaluation points and coefficients for each auxiliary modulus by applying the measure hypothesis to its trivial character.
- 201–218. Coprimality ensures coefficient integrality at ℓ. Put the associated idele raised to −δ into each class and choose zero elements for nonauxiliary sets. At the empty modulus recover F(1).
- 219–230. Eligibility of the inverse avatar permits using the chosen Galois lift. Its inverse cancels the negative sign on the idele exponent, evaluating the transported measure at τ^δ.
- 231–245. Separate the nontrivial tame root from one using their common exponent q−1. The norm lower bound becomes an upper bound for the valuation.
- 246–273. Apply measure insertion to the same sign power at two moduli. The Frobenius formula introduces an outer sign, removed by symmetry of the paired factors.
- 274–295. Either sign retains full twist support. Applying the twist identity then taking the ℓ-adic norm removes the auxiliary modulus power by coprimality, leaving exponent m+1 on the ratio norm.
- 296–321. The system theorem bounds β by the empty valuation plus four gap allowances and compares twist norms exactly, squaring the ratio norm at one.
- 322–345. Combine the character and group elements. For insertion, realize every eligible test as a tame inverse avatar at the smaller modulus and use eligibility at the larger one by monotonicity.
- 346–365. The exponent list has length at most two and each term uses the gap valuation twice. Substitute the exponent choice to finish the norm identity.
- 366–383. For integral r, multiplicative norms give additive valuations with the integral base. Cancel its finite valuation and use positive exponent. If ‖r‖ ≥ 1 the clipped valuation is already zero.
- 384–408. A system evaluation bounded by β+c thus yields ratio valuation at most 4v(q−1)+c. The base is the nonzero integral empty augmentation. The statement still requires both auxiliary support and the idele condition.

## New/Congruences/Selmer/RootsOfUnity.lean | 1–513

- 1–40. Bound the orders before seeing any polynomials. Individual starting points may differ, while the target tuple is shared. Only the number of variables, valuation thresholds and total initial evaluation bound enter.
- 41–62. Define ρₕ as reciprocal totient, positive and finite. For h ≥ 1 the valuation of a primitive ℓ^h root minus one is exactly ρₕ.
- 63–84. Prime-power totients strictly increase starting at h = 1. The corresponding radii are distinct and eventually below any positive rational threshold.
- 85–111. Restrict exponents to the finite interval with admissible radii. This still contains an arbitrarily long harmonic tail, so a positive multiple of its sum can exceed B.
- 112–139. Filter integral polynomial roots by exact valuation, preserving multiplicities. Induction rewrites cardinality times a weight as a sum of indicator contributions.
- 140–163. Split roots by whether their valuation matches y. Unequal valuations give the minimum in the difference formula, so the discrepancy between evaluation and Gauss valuation is carried entirely by matching roots.
- 164–182. A root contributes at most once to the filtered radius sum by injectivity on positive h. Its contribution is bounded by the smaller of its valuation and ρ.
- 183–200. Exchange radius and root summations. The resulting sum of minima is bounded by the Gauss valuation at ρ via its imported root expansion.
- 201–218. If every radius had weighted root count above δ/(h+1), their sum would exceed B, contradicting that Gauss bound.
- 219–235. For 1+α a unit form the shifted ℓ^h-power polynomial minus one. Its linear coefficient has valuation h, in particular the polynomial is nonzero.
- 236–249. Distinct shifted primitive roots occur among its roots. Their valuations capped at one sum to at most the Gauss valuation at one, at most h+1 by the linear term.
- 250–274. Primitive roots exist in the valuation ring by finite order. Their number times ρₕ is one, providing the averaging denominator.
- 275–293. Interchange sums over primitive roots and the multiset R. Some primitive root has capped sum at most #R·ρₕ·(h+1). Positive valuation of α ensures 1+α is a unit.
- 294–313. Choose the sparse radius from the harmonic bound, then the primitive root by averaging over that radius. Its total capped distance valuation is at most δ.
- 314–330. Since δ < 1, every summand is below the cap. Use the exact evaluation identity and drop the nonnegative count correction to obtain the one-variable bound.
- 331–349. To bound each component from a total bound, replace every other term by its lower bound and cancel their finite sum. This needs componentwise lower bounds.
- 350–369. Free a single coordinate, specializing all others. Evaluating that univariate polynomial agrees with updating the one coordinate in the original multivariate evaluation.
- 370–399. Take the product of these specializations across all starting points. Its Gauss valuation is bounded by the sum of old evaluations, so one primitive root works for the product.
- 400–419. At the chosen radius the Gauss values lie below both old and new evaluations. Convert the product estimate into a sum and then individual bounds relative to these finite Gauss values. The order divides ℓ^h₀.
- 420–443. Induct on coordinates already replaced. Track both the individual increase and the total increase by the number moved times δ, starting with unchanged points.
- 444–459. The running total remains within β+1. The fresh coordinate still satisfies the initial threshold. Updating it preserves earlier choices and increases the allowance by δ.
- 460–468. Propagate the power and valuation properties and compose both kinds of evaluation inequalities after rewriting the piecewise points.
- 469–495. Choose δ = min(ε,1)/(s₀+2) and use a harmonic threshold of β+1. The resulting h₀ is uniform in degrees, family size and coefficients.
- 496–513. At most s₀ replacements spend at most min(ε,1). Apply the induction to the full coordinate set and retain the shared roots and individual ε bounds.

## New/Congruences/Selmer/TwistingTheorem.lean | 1–451

- 1–42. Apply the imported general twist theorem to finitely many row data and the signed L-value systems. The target includes small ramification, divisible Selmer lengths and ratios for each permitted power.
- 43–68. A finite valuation bound gives a positive lower norm bound. Invert it to obtain the exponential norm bound for the reciprocal.
- 69–93. Show mapped crystalline equations are included in the new equations. The larger coefficient ring is finite torsion-free over the smaller, so testing against linear forms detects zero.
- 94–113. A linear form commutes with the original matrices after extension. Since the twist is trivial on the whole decomposition group above ℓ, the projected cocycle is crystalline and the old relation vanishes.
- 114–144. Choose the standard tame generators. Auxiliary avoidance gives primeness to ℓ, and the nonnegative sum restricted to Q is bounded by the given sum including conjugates.
- 145–165. With the same allowed ramification and a larger set of relations, the cocycle module embeds in the datum’s divisible module. Length therefore decreases.
- 166–184. The inertial scalar element lies above a place of S₀. Both orientations avoid Q, so the eligible character is trivial on this element.
- 185–211. For each sufficiently large coefficient ring take the integral character witness and transfer triviality at the scalar element and at the ℓ-adic decomposition groups.
- 212–226. Identify the two ramification sets. Map the crystalline relations and the single normalization relation separately. The twisted matrix at γ keeps the extended scalar.
- 227–238. Assemble the twisted lattice, including invertibility of the scalar minus one. Relation inclusion followed by normalized length monotonicity gives the required crystalline bound.
- 239–257. Apply the level-prime valuation estimate at exponent one. The factor (4f+3)D.r absorbs four copies, leaving the same additive 2^(−ℓ).
- 258–267. Compute on Artin symbols to identify the inverse avatar of a power with the corresponding power of the inverse avatar.
- 268–289. Inertial nontriviality forces nontrivial tame part. Otherwise the opposite part is also trivial and the local unit giving the Artin symbol would have value one.
- 290–316. Seek one coefficient ring for all rows, with normalized β ≤ c and torsion level c+2. The latter includes a residue field size condition measured against unnormalized quotient length.
- 317–342. Intersect eventual data for finitely many rows with the frequent large-residue-field condition. Rank ≤ D.r bounds each β and gives room for twice the rank times the valuation of ℓ^(c+2), plus one.
- 343–383. The theorem first chooses one m-fold twist, then quantifies over its powers. Every such power gets every indexed representation bound and all ramified critical pairs with both signs.
- 384–408. Select one chosen w₀ away from ℓ whose norm is a level prime. Its tame generator is the common g₀. Write the error as c+ε with ε = 2^(−ℓ), and obtain simultaneous Selmer data.
- 409–419. Choose a system for each ramified pair and sign at that same g₀. The imported exists_anticyclotomic_twist produces Q and ψ with all required powers small at once.
- 420–433. Use power one to realize ψ as a tame inverse avatar. Transport the other powers by the avatar identity and use their separate ramification clauses to certify the full m-fold property.
- 434–451. Enlarge ε for the auxiliary conclusion. For each row absorb β and use the crystalline comparison with that datum’s γ and ζ. For each signed pair combine the system estimate and the level-prime allowance.

## New/Congruences/FitTwistsExist.lean | 1–535

- 1–46. A regular family chooses one twist per prime and coefficient isomorphism. It must control both the heights of inverse partial L-ratios and the cost of clearing projections.
- 47–62. Keep the same clearing operator while raising the allowance. The determinant lower threshold decreases once the row cardinality is identified with D.r.
- 63–77. Replace prime valuations by factorization exponents and extend the sum to include the support. The result is log a, bounded by log b via positive logarithms on natural inputs.
- 78–85. Bound log l by l and extend the nonnegative weighted geometric sum to its full series, giving two.
- 86–101. Truncating the interval’s lower endpoint at zero leaves at most 60h³ factors. Bound the product by that power of the upper endpoint.
- 102–131. Isolate the two valuations contributing to the defect. Apply the logarithm sum bound to M and to the factorial times the interval product raised to h³.
- 132–152. The data’s logarithmic bounds dominate the bracket by exp(180)·b·logB. Multiplying by 4f gives the summed local defect estimate.
- 153–172. Use the odd-class integer bound and split the logarithm. The class number contributes at most x^30, giving total negligibility exponent 2000.
- 173–186. Sum the chosen-order valuation and geometric tail separately. The resulting error is at most x^999 over every finite set of primes.
- 187–209. Expand the denominator error as multiples of odd-class and chosen-order valuations. Prior sums and scale bounds give exponent 4000.
- 210–224. Compare the rank-one chosen level with principal level to bound its class count by exp(x^30). Logarithmic valuation summation then costs x^30.
- 225–247. Decompose the full weighted allowance into local defect, (1+2t) times twist error, denominator error, chosen order and the extra rank-one class count.
- 248–256. Insert all five estimates. The scale assumptions absorb their combined expression into denominatorBudget.
- 257–287. The trivial rank-one representation has finite inertia, zero jump, trace duality with parameter one and polynomial annihilator X−1. Its sole label root supplies the type condition.
- 288–314. For each main pair with its index, apply the main summand construction using that trivial source. Rank 2z and c ≥ z reduce the shifted jump to z−1−s·c.
- 315–338. The lift range is to be spanned by projected, labelled vectors carrying lifts of Hecke polynomials from good eigensystems on the single space Wₘ.
- 339–355. Start with lifts of good eigenforms and discard zero. Vanishing of the same eigenspace on Wₘ would force vanishing at j. The label projector and Hecke lift identities therefore give spanning generators.
- 356–390. Ask for one twist covering both finite collections, each with its own row witnesses. At every power also require auxiliary ramification and the inverse norm bound for all signed ramified pairs.
- 391–404. Form a dependent family on the disjoint union, taking row coordinates on one side and Unit on the other. Apply the twisting theorem once and invert the ratio valuation bound.
- 405–435. The descent character is the untwisted character times the twist. Supply each spanning vector’s main summand and Selmer estimate to the imported denominator bound for the lift range.
- 436–465. Apply the same bound to a single trivial lift using X−1 labels and eigenvalues one. Reconcile the equality instances to establish membership in the projected range.
- 466–481. For one prime and isomorphism seek coprimality, inverse bounds and the two denominator provisions. The allowance includes the rank-one class valuation in addition to the clearing bound.
- 482–496. First choose rows indexed by (j,q) for all good systems on Wₘ and lines indexed by (p,j) satisfying the main-pair condition. Only then choose τ and unpack all power conclusions.
- 497–508. Power one proves modulus coprimality. At power j retrieve the matching (j,q) row, obtain lift clearing and enlarge the budget. Establish triviality of the rank-one stabilizers.
- 509–513. At that same power take the matching (p,j) line and use the free stabilizer condition for the projected inner-product estimate.
- 514–535. Choose independently over prime–isomorphism pairs. Finite prime sums bound inverse heights and denominators uniformly in the isomorphism. LongForms 139–151 takes this family, retains its small ratios and rewrites the budget for the single-lift determinant quotient.
