# What the readers challenged

Both readers finished separate accounts of the same pinned files before reading each other’s notes. The notes in Reader-A.md and Reader-B.md retain separate interpretations with the wording fixes recorded below. Line numbers refer to work/grh-lean/grh/src.

## Does a finite band suffice?

A asked B why the selected prime need only clear a band of imaginary heights.

B distinguished the global analytic continuation in PrimeError 414–441 from the zero-free band in Criterion 47–84. Landau 217–259 needs the sign at every real boundary beyond β. The band contains all of those points and ρ. Only there do we need to reduce the difference of orders to the original orders. At greater heights zero residue alone could mean two equal positive totals. Repeat the choice of d when testing a different point.

## Why does a Taylor series control an integral here?

A asked B what licenses exchanging the infinite expansion with an integral. Landau 53–80 uses nonnegative exponential terms on the leftward shift. Integrated norms equal the corresponding nonnegative real Taylor terms. Summability of their real parts gives a finite value for the infinite sum. In Reader B, “finite sum” was corrected to “infinite sum with finite value.”

## May a twist vary with the embedding?

B asked A why the same twist can be used in the two local pairing estimates. TwistedLattice 51–52, 146–164, 460–463 and 483–501 keep the underlying prime fixed under conjugation. The local certificates hold for every eligible twist at that prime. Apply each with θ(ι). No equality between θ(ι) and θ(conj ι) follows or is required.

## Are the two Db charges duplicates?

B asked A to separate the costs in LongForms 120–131, 187–204 and 230–248. The quotient-ratio scalar raised to dimension D costs Db in the volume comparison. The inverse squared auxiliary multiplier is part of the other charge n′(2x₁²b² + b) ≤ Db for completing the basis. Reader A now names the first scalar explicitly.

## Other wording correction

FewTranslates 354–356 supplies a weak inequality. Reader B now says “at most” for the selected squared norm. If all translates achieve the average, no strict improvement follows.

## Limits

The readers reported no unresolved conflict on these steps. Their agreement does not validate the 782 unreviewed modules or every line of commentary. See the checked standalone Lean files, recorded compiler output and algebra tests for separate evidence.

## Checkpoint 02 · Reader exchange

The independent readings each cover 4,600 additional lines in the same 11 files. The drafts are preserved in work/CP02-A.md and work/CP02-B.md. The published reader notes include the following four clarifications agreed after comparison.

| Challenge | Resolution and location |
| --- | --- |
| B asked whether any bounded coefficient sequence works with one constant. | A tightened the claim to the unit bound on each coefficient in QuadraticTwist 528–572. Scaling a single nonzero coefficient by a factor c multiplies the squared norm by the square of its absolute value. |
| Must the folding point be strictly above the integration cutoff? | A corrected the inequality in QuadraticTwist 177–197. The condition q ≤ T² allows equality at 1/√q = 1/T. |
| A asked whether the shorter sums must be at primitive level. | B clarified PolyaVinogradov 154–179. The decomposition applies to any inducing character, possibly at the same level. Primitivity is used in the following estimate at 186–197. |
| A asked whether 24mL bounds the chosen logarithm. | B clarified Existence 508–530. It bounds the start U. A valid log N can reach U+W, even when U = 24mL. The final tolerance uses W ≤ √L. See also Primes 389–391 and Existence 858–867. |

The readers also compared changes of level. In Primes 116–131, M² and Mᵏ have the same prime factors. The corrected value at the principal pole is handled separately. QuadraticTwist 774–781 may introduce new factors when moving from Md to Qd. They are nonzero at the point being tested. Treating these as the same argument would conceal a hypothesis.

### Independent tests

Reader A formalized a finite model of simultaneous selection. Detection, bounds per character, and a strict aggregate gap are inputs. Two Boolean choices disprove the reversal of the quantifiers. Reader B formalized a discrete model of the window argument where the last start depends on earlier choices. A shared endpoint disproves distinctness for touching closed intervals. Both files passed Lean 4.35.0. They do not supply the complex analytic estimates, the progression divergence theorem, or the class-group argument.

The side-by-side notes link to all 355 new ranges. No source defect was identified in this exchange. It is still possible for two readers to share a misunderstanding. The small Lean models do not check the prose-to-source translation.

## Checkpoint 03 · Local divisibility

Both readers reported independent, unabridged readings of the same 6,038 physical lines. Their original notes are in work/CP03-A.md and work/CP03-B.md. The published notes incorporate the following clarifications from the exchange. All line numbers here are in New/UpperBound/Divisibility.

- B asked whether testing evaluations at class representatives characterizes arbitrary ambient forms. A pointed to ColengthAtLevel 182–214. The input is already a source form. Its equivariance at 198–206 is needed to extend the calculation to every point. The implication suffices for the comparison.
- B asked where the cycle length is bounded. A confirmed MarkOperator 55–60 requires length at most f. This enters the large-degree argument at 83–84 and 103. Line 401 obtains the bound from the order of the element in the finite group.
- A challenged the phrase “same gauge” in B’s note. ChainValuation 303–311 and 320–345 identify the norm after branching, then bound it above by the original gauge. B confirmed the same upper bound survives. Equality of the two gauges would be a stronger claim.
- A asked B which side of the operator identity acts first. In ValuationAtNonSplitPrimes 899–901 the modified lift acts on the original prefix Cⱼ(y). The other side is Cⱼ₊₁(Y_L y), where the source operator acts first. Substituting y = Yʲv at 1011–1018 yields the power of Y. There is no need to commute Y past the chain.
- B also made the direction of divisibility explicit at 603–622 of that file. The smaller power divides the common power. Multiplication by the quotient clears the coefficient.

### What the two Lean files test

Local.lean takes closure of allowed matrix combinations and a common input bound as premises. It derives the restriction to integral ramified inputs and separately checks the maximum of the two gauge exponents. The two coordinate tests on a binary plane show why independent choices of nonzero input do not suffice. Level.lean checks cancellation of positive k in the final cost bound. The example with 3ℤ shows why the first comparison can cost something even before iterating Up.

Both readers agreed after the exchange. These checks leave open the actual matrix bounds, operator identities, valuations and the imported elementary-divisor theorem. No conclusion about the full proof follows from this agreement.

## Checkpoint 04 · Elementary divisors

Both readers independently read the same ten files in New/UpperBound/ElementaryDivisors. Both reported a display truncation in Depth and reread the omitted material with overlap, lines 307–512 for A and 295–520 for B. They confirmed complete coverage before comparison. Their independent drafts remain in work/CP04-A.md and work/CP04-B.md. The reader copies and guide incorporate the following clarifications.

### What changes when moving to the edges?

B challenged the direction of the change of basis. A checked ElementaryDivisorTheorem 355–363 and 1145–1156. The edge label at the origin uses the inverse of the transposed change of basis. This puts the parahoric factor on the left in the decomposition needed in Edges 557–565. Depth can be zero, so B’s description of the diagonal at 295–318 now allows the zeroth power.

A asked why the dimension count could be used across origins. B pointed to Edges 88–110 and 632–668. The dual rows show independence of whole columns after reduction. Restricting those columns to one origin could destroy independence. The upper bound allows one copy of the residue space per origin.

### Which terms actually cancel?

At DefectCount 491–525 A had compressed the calculation to a row gap. The two readings agree that the cyclic differences telescope, leaving the marked step minus the gap. Requiring this difference to be nonpositive gives the interlacing inequality. A zero upper bound allows strictly negative defects too.

In InvariantAverage 514–530 and 919–937, only the matching degree can contribute. A monomial containing an off-diagonal matrix entry evaluates to zero at the identity even in that degree. In 617–650 invertibility requires that the determinant be a unit. Its value can differ from 1.

The readers also checked why the high-weight trace is defined in 859–895. Over the valuation domain the submodule is torsion-free, hence flat. Finite generation together with flatness over the local ring gives freeness. For a bad monomial the map factors through this submodule. Cycling the two trace factors proves equality without assuming the inclusion splits.

### What makes recovery possible?

At ElementaryDivisorTheorem 1031–1057 let b = Nc₀. The precision 5b−1 retains a residue test and is still at least 4b+1 because b ≥ 2. Thus the residual error lies in the maximal ideal times the scaled target, as required at 142–154. Discreteness of the valuation is unnecessary.

At 1113–1141 and 1200–1214, the extra cost counts generators for the middle of the factorization. It does not identify particular final Smith factors. Both ends together cost one copy of the depth bound because w² = p. The weighted image after regrouping maps into YL. Division by the weights could fail. Having an intertwining map ensures this inclusion, whereas stability alone is insufficient.

### Independent Lean checks

Depth.lean proves the finite layer sum under explicit per-layer inequalities. Counting the zero layer gives 9 for a budget of 5 in the example. Recovery.lean transports an additive cover under an intertwining map. A zero operator on the integers preserves the image but cannot replace the identity when a single representative must cover both parities modulo 2. The check models image transport only. It does not formalize the valuation-domain colength certificate.

The readers reported no unresolved disagreement on these points. Shared errors remain possible. The guide, general imported lemmas and the full project have not been independently proved by the standalone checks.

## Checkpoint 05 · The derivative count and the lift

Both readers separately covered all 5,400 physical lines before reading each other's notes. Reader A recovered the end of Vacuum/Divisibility 270–275 and Vacuum/JetIntegrality 1–190 after a display cut. Reader B reopened lines 93–132 of A's notes during the comparison. The initial accounts are in work/CP05-A.md and work/CP05-B.md. The published notes incorporate the following clarifications.

### Can the same change of variables handle infinitely many powers?

B asked A to check which indices are actually simultaneous. NullFrames 361–391 and 396–404, Count 606–622 and NormalForm 228–256 use one family of matrices for the relevant e up to the degree cutoff. This includes e = 0 when present at a ramified prime. Each congruence for Γₑ persists under every positive power pʲ. Larger e contribute no coefficient through the requested degree because the substitutions have zero constant term. A convergent sum of nonnegative deductions bounds the finite charge from above.

A separated two arguments in NormalForm. Lines 352–374 require 0 ∉ S for the later derivative test. There is no additional condition on λ outside S. This test excludes the full ramified set at p = d. The integrality argument at 225–285 works even with e = 0. A also checked Count 618–644. The base p is positive, so the chain factor p^(−ρB−m−v(π)D) has a positive lower bound even when B = 0 or the exponent is negative.

### Who pays for missing heights?

Count 662–688 initially tests pairs of occupied heights. Extending the data to absent heights costs zero in the weighted sum. Vacuum/Divisibility 246–271 takes the stronger condition over every height. Checking only the visible columns at that later interface would leave an implication unjustified.

### Which quantities are units?

B pressed A on the expansion in StandardDataProducts 520–537. Only the added shifts yⱼ are guaranteed a denominator b prime to p by this step. The sums x + yⱼ still satisfy the δ-level condition. After approximation a single m prime to p clears the finite image of δγ globally at 193–209. Then mbδ sends the shifts to periods at 235–249 and 509–519.

At ShortVectors 566–580 the test is on the norm of the embedded conjugate of β. For norm at least one take y = 1. Otherwise take the rotated last dual vector. The norm of the different cancels even when it equals one. A also caught a sign ambiguity in ShortVectors 93–126 and 484–499. The length changes by a signed t. The resulting M + t must be nonnegative, but it can be smaller than M.

### Independent checks

Count.lean clears q from the signed formula, recovers the starting box count after adding the deduction, and characterizes equality at the lower endpoint by saturation of both thresholds. With a height-two source and q = 3, two separate partner boxes give +1/3 and a vertical pair gives −1/3. The sign belongs to one summand. It cannot establish a denominator of the actual derivative.

Vacuum.lean checks extraction of a common scale from an integer weighted sum of terms of degree ℓ. At scale pᵐ this gives the factor p^(mℓ). Mixing degrees one and two at scale two gives 2 + 4 = 6, which 4 does not divide.

The readers reported no unresolved disagreement. The standalone checks assume the necessary inputs and do not prove the power series normal form, the analytic comparison or the full project.

## Checkpoint 06 · Formal groups and theta products

A and B each read the unabridged 5,212 physical lines including comments and proof bodies. Both reported no truncated source chunks. A recorded 232 ranges and B recorded 250. Each froze a draft in work/CP06-A.md or work/CP06-B.md before opening the other. Both then read the other draft and exchanged four challenges each.

### Which coefficients does the imported result control?

A challenged the wording of B's InseparableDegree 234–259. The same ambiguity occurred in A's draft. Lines 241–245 and 258–259 express σ(αz)² as θ^(2ν)R(x) after Taylor expansion. Each embedded polynomial coefficient of R is integral. This statement gives no such guarantee for the entire Taylor series in z. The published notes make the distinction explicit.

A also asked why checking a finite number of low coefficients could suffice. At FrobeniusCongruence 235–251, powers of x start at degrees 2i with leading coefficient one. Every i in the polynomial satisfies 2i < q. B tested the boundary with x = z² and R(X) = 1 + X^((q+1)/2) for odd q. This hides a unit coefficient until degree q+1. Frobenius.lean checks the triangular recovery over the integers under explicit hypotheses and the failure when the degree condition is dropped at q = 7.

### Does any scale with the right valuation work?

B asked A to separate ordinary integrality from the power indicator in FormalParameter 232–269 and 271–296. Replacing the chosen root ϖ by uϖ for a unit u takes Y(z) to Y(uz)/u. Its coefficient at degree q changes by u^(q−1). In the algebraically closed residue field one can choose u whose reduction is outside the finitely many roots of this power equation. The valuation remains correct and integrality survives, but the coefficient can cease to be 1 modulo π. The root choice is doing real work.

### What does reduction discard?

Both raised the distinction between the residue field used for the order in InseparableDegree and the quotient by (π) in Exponent 494–517. The element √π has positive valuation strictly below vₚ(π). It dies in the residue field but remains nonzero with square zero modulo π. The latter quotient has characteristic p and admits the Frobenius rule. A local reduction map reflects units at Exponent 590–595 and 646–654. No field assumption on that quotient is needed. A full factor π in the error is needed to reach the exponential estimate at ThetaProducts 110–131 and 468–473.

### When is dividing justified?

B asked whose inverse appears in SeriesBounds 335–353. The inverse of m belongs to the p-adic integers because m is prime to p. The later uniqueness argument needs only m ≠ 0 in the coefficient field. Taking m = p would require linear coefficient 1/p in a normalized root of 1+X. The published notes also specify g(0) = 0 for 383–426 and the size and membership conditions for the logarithm.

At Exponent 387–487 the degree-two multiplier vanishes for an inert prime. The projection already forces that coefficient to be zero. When p = d the multiplier is 2 and the quadratic coefficient of Y² is one. The correction of −λ/2 affects only the pair e = j = 0, as in SeriesCongruences 208–243. Exponent.lean verifies this cancellation for integer residues modulo any odd integer. With λ = 1 modulo 7 the required answer is 4. Leaving the coefficient at 1 fails.

### Why choose the table before the frame?

A asked whether each factor could choose its own table. ThetaProducts 331–341 uses common weights, with agreement modulo π sufficient for this congruence step. B tested the algebra with two identical forms X of multiplicity 2 modulo 3. At e = 1 and j = 0 the unweighted sum 4X⁴ reduces to X⁴, while different weights 1 and 2 give 6X⁴, which vanishes. This is an example for the sum alone. It does not claim to realize the geometric hypotheses. The quantifiers in 443–473 supply a common scale and table. Vacuum/Divisibility 180–193 discards the unit clause and applies an extra integral scaling.

The readers reported no remaining disagreement. The standalone Lean models do not import the curve geometry or verify the guide. Independent finite calculations compare coefficients through degree 200 at (p,q) = (3,9), (5,25) and (7,7). These examples supplement the source reading. They cannot prove the infinite series identities.

## Checkpoint 07 · From torsion samples to polynomial coefficients

The two readers each covered all 4,999 physical lines across the same eight files. They recorded 237 and 217 ranges in work/CP07-A.md and work/CP07-B.md before comparing notes. Each read the other draft and asked four questions. They agreed on six wording corrections in the published copies.

### Which product proves that the discriminant is a unit?

B challenged the argument at p = 2. GoodReduction 580–585 gives a product of −2¹² over three half-periods on one curve. That product cannot establish that all three factors are units at 2. Instead, the cycle in 521–541 and 704–756 first bounds each norm by one. The product in 761–802 takes only the distinguished value from each ideal class. Its value is ±1. Every factor in that second product must have norm one.

### Why do the interpolation nodes stay apart?

B asked whether one must invert doubling after reduction. If two pairs are proportional after reduction, the homogeneous quartic formulas keep them proportional under every subsequent doubling. Two different halving depths eventually reach different coordinate axes on the same step, with a nonzero coordinate on each axis. That contradicts proportionality. Only the forward implication is used. See Doubling 330–364 and IntegralSections 268–281 and 346–363.

A asked about the starting index and the derivative at 2. At t the corrected theta value is zero. Beginning with t/2 gives a unit theta value, and the corrected sigma value at the doubled point is also a unit. The identity σ[2u] = θ[u]⁴ x′(u) makes x′(u) a unit without dividing by two. This justifies the division after subtracting opposite samples at IntegralSections 365–375 and 395–426.

### Does the expansion alone supply the unit coefficient?

Both readers checked the two callers separately. IntegralSections 471–489 assumes the function is even. Its degree m can be odd. At FrobeniusCongruence 146–166, m = q is odd and 2 deg R ≤ q becomes strict. InseparableDegree 239–283 uses m = 2ν. At t/α the corrected sum is a unit, and every monomial value is integral. If all polynomial coefficients had norm below one, the finite sum would too. This extra evaluation proves that some coefficient is a unit. It does not identify a leading coefficient.

A also asked where the inverse in IsogenyIntegrality 73–105 lives. The theta factor R₁ is integral in the source coordinate y and starts at one. Its inverse is in the same ring. Consequently R₃/R₁³ lies in 𝒪[[y]]. Chapter 31 still needs the additional scaling to obtain coefficient bounds in z.

### Is the conjugation argument circular?

A asked how the proof constructs a new curve before having proved that its lattice has the required symmetry. ConjugateCurve 354–387 first builds an auxiliary datum indexed by zero. The extra arithmetic requirements of Sigma/Basic 694–713 apply only at nonzero index. Transport of the original endomorphisms supplies these conditions for the new lattice. The proof then constructs the datum at d.

B asked what this transport establishes. ConjugateCurve 309–320 proves lattice containment. The comparison at 430–433 separately requires matching degrees. For the specific generator ω, lines 483–488 check the degree using the self-map and the fact that the automorphism fixes ω. ChowlaSelberg 292–299 is a linked application of the finite-family result, outside this batch's coverage.

### Corrections to the individual readings

In A's notes, Basic 406–421 locates the coordinate condition on the period before halving it. IntegralSections 471–489 attaches evenness to the function. In B's notes, Doubling 32–63 specifies the degree of the map, GoodReduction 401–425 describes absolute convergence of complex sums, ThetaSections 688–711 requires every denominator zero to be simple and shared, and ConjugateCurve 180–209 states existence of a matching choice without implying uniqueness.

### Independent checks

Doubling.lean models the logarithmic recurrence by integers. Multiplying by four at each step and repeating a value forces the initial value to be zero. The sequence 4ⁿ shows why repetition matters. Modulo 7, coefficient 1 and input (1, −1) give a nonzero pair whose two outputs vanish when the discriminant condition fails.

Sections.lean checks interpolation of (a + bX)/D with a Bézout witness for a unit difference. The line (1 + X)/2 takes integer values on every odd integer despite both coefficients having a denominator of 2. The executable examples also test quartic reduction over eight prime fields and repeated doubling for torsion orders 2 through 128.

The readers reported no unresolved disagreement. Neither standalone model establishes the curve hypotheses, and neither checks the entire development or the explanatory prose.

## Checkpoint 08 · From the conjugate period to the cost of a derivative

Both readers completed 5,354 physical lines in the same eleven files. The local pause came after six files for A and seven for B. Each resumed from their own notes, finished the remaining complete files and preserved the earlier draft prefix. The independent drafts contain 243 and 253 ranges. The following SHA-256 hashes use LF line endings so the frozen notes can be checked after a Git checkout.

- A, work/CP08-A.md, b49f61adf314be22d81c1e456219339eec3124269195fc8c09d1eb901f366203
- B, work/CP08-B.md, 6c8c17f053c0e75660ddaf7af44c441ee9f7dffcbd500bb735e39b0d1c273314

After freezing, each read the other draft and exchanged questions directly. Five notes were clarified in each published copy. The two readers reported no unresolved disagreement.

### What is genuinely coupled?

B challenged A on the interval for N. AdmissibleData 64–76 and 137–138 use the mean log weight. For fixed field and scales, a permutation of the two kinds of weights leaves this mean unchanged. The assignment still matters for sparsity in 54–62 and the prime sums. The guide separates these two effects in chapter 46.

At LevelAndTwists 255–302, B questioned what empty support proves. The construction explicitly takes the trivial character with empty Q. This proves existence and leaves uniqueness open. For arbitrary Q, the later condition tests every power through m. At ChosenPlaces 268–293 both drafts needed to distinguish the natural function c from the character weight −c.

### Where can a sign or exponent change the argument?

B flagged FieldsAndPlaces 474–495. It is the power y^q₁ that becomes a primitive d-th root when nontrivial. The original y could have larger order. A also changed “inertia” to “inertness” in PrimeDecomposition 723–742.

A asked B to exhibit the power in ChosenPlaces 171–196. A chosen character ω is the q₂-th power of a root character. Evaluating it on x with x^q₁ = 1 gives one because x^q₂ = 1. B also clarified FieldsAndPlaces 43–81, where q₀ divides a strictly positive number, and 82–115, where the logarithm is the integer floor of a base-three logarithm.

### Which product formula applies?

A questioned WeilData 495–512. The ordinary product formula applies to diagonal R. The idele αᾱR has unit components at finite places and contributes the product of the squared infinite absolute values of R. Multiplicativity also gives its norm as |α|². Equating these and taking nonnegative square roots explains the absence of a square in the final product. Applying the diagonal product formula directly to an arbitrary idele would be unjustified.

### Independent checks

Periods.lean checks the cancellation in ChowlaSelberg 632–642 by taking one additive valuation at a time. The permutation is an explicit hypothesis. Doubling the two classes modulo two makes the sum of the representative differences odd, even though each difference has the right class.

Sizes.lean checks the exact two linear inequalities behind Sizes 180–195 in an integer model of logarithms. Keeping just one of the two scale separations gives counterexamples in both directions. These triples test the isolated comparison and need not arise from an admissible field.

The numerical checks also vary congruences, group orders, signs, normalization factors, twist orders and logarithmic endpoints. These checks do not recompile the source project or verify the prose.

## Checkpoint 09 · Which estimates reach the lift?

The independent drafts cover the same nine files and all 5,031 physical lines. A recorded 300 ranges and B recorded 207. Both drafts were frozen before the exchange. The hashes below use LF line endings.

- A, work/CP09-A.md, 904db1d4a10b4f798d38f0e2db0ecf10426c8dc91c91a20bcba7823757c2627e
- B, work/CP09-B.md, ceacb0d546f0a8466abee8783ffde20526735be2d99f4ac2cca7f5084332e5d2

Each reader examined the other draft in full. The exchange yielded four changes in A and five in B. Neither reader reported an unresolved disagreement.

### Is the uniqueness test stronger than needed?

A challenged B’s description of Couplings 195–223. Before using uniqueness a competing exponent could even come from the same selected start. The condition tests every selected source and every odd exponent up to the chosen one. B questioned where this uniqueness is actually needed in Cases. At 456–475, disjointness suffices to make degrees fit. At 638–641 the proof needs the precise exponent to identify the floor count. Both readings now distinguish those steps.

### Which inequalities need extra assumptions?

B flagged Couplings 478–490. Membership in the series ring gives integral rescaled coefficients when the forms are integral and the scaling valuation is at least ρ. Both notes on NearPairs 421–436 now include c ≥ 0, needed even in the absence of a near term. B’s NearPairs 89–108 explicitly keeps p ≤ k for the sparsity argument.

A challenged the shorthand for removing a terminal block in Cases 341–360. Subtraction stops at zero and B(l) always has the prescribed number of factors. For l smaller than the block length, the proof uses divisibility and an inequality. Treating the block as literally the last factors of l! would give a false equality.

### Can we cancel the translated series or call one bound stronger?

A pointed out the nonzero input needed in JetConjugatesAndBounds 117–137. Injectivity and preservation of the norm cannot give a nonzero translated jet from a zero input. B challenged “sharper” in ThetaLiftGauge 327–345. At zero extra scale and positive box count the earlier bound at 306 vanishes, while the predicted factor at 344–345 is positive. The two theorems provide bounds with different uses.

### Is the existential witness part of the universal upper estimate?

The witness in BoundAttained 381–419 chooses t before the modulus, prime and embedding. It can choose the indicator and coefficient afterwards. TwistedValueHeights 737–744 uses it. The unmarked upper estimate at ValuationAtNonSplitPrimes 66–74 instead invokes ThetaLiftGauge 335–354 and the universal minor estimate. JetExponent 446 shares the summability result of NearPairs. ArchimedeanSize 247–258 uses the conjugate norm theorem. FirstFactors 678–681 takes three common scales. The links into TwistedValueHeights and FirstFactors are call sites only.

### Independent checks

Sharpness.lean assumes the bound on the incoming quotient and proves that the two expenditures fit even with truncated subtraction. At p = 13 and two local degrees of 26, removing the reservation gives 28. Kernels.lean distinguishes membership for every multiplier from membership for a particular one. In the integer model 7 divides 7 × 15² and fails to divide 15², while p = 2 is coprime to 7.

The executable checks also cover the factorial loss, permutations of choices across primes, the maximum norm inequality and the Gaussian exponent. They do not verify the full project, the imported analytic theorems or the prose.

## Checkpoint 10 · From character lengths to a single lift

The two readers completed the same nine files independently before the pause. Each then read both frozen drafts, checked the disputed passages against the source and exchanged challenges directly. These are SHA-256 digests of the drafts with LF line endings.

- A, work/CP10-A.md, 8dec419f18ccbcbbd2c3672ca7f4015fcec09cb45c9fc5e7239f014fb2bee9b9
- B, work/CP10-B.md, cad06a72a3a173576359784d6eca90daf0f3b91619a3c19fb437f10451d97ad2

### What exactly stays fixed?

A questioned B’s statement that taking the zeroth power preserved all other data. AlgebraicPartIntegrality 280–292 keeps the modulus, points and point datum. The inverse determinant character enters as a scalar in each point kernel. This narrower claim suffices for one list of coefficients at fixed Q. Both readers also clarified why the box count equals the row sum. Only height-one columns can occur.

A asked which flat block carried the twist. In TwistedValueHeights 359–366 and 709–714 the twelve derivative coordinates come first. The twisted q₂ is second overall and first among the flat blocks. The two remaining flat blocks split the auxiliary character. The published B wording now counts from the beginning.

### Does the product root have finite order?

B challenged A’s use of “order” for L. In TwistedValueHeights 670–682 the character group has size n. The assertion is Lⁿ equal to the product of paired values. The product need not equal one. Both reader copies now state this as an nth root. Lines 161–172 control the product of auxiliary sizes, with no separate lower bound for each factor. The constant in 737–753 is chosen before the prime. Lines 885–902 use two tests with one fixed twist.

### Which conjugations and which scalings are legal?

The published A note for CharacterLift 599–634 and 712–762 now specifies even rank, the common twist-free places, the match under σ on norm-one ideles with infinite component one and the base field restriction of the final formula. The B notes distinguish the infinite U(1) action on the source weight and trivial tame characters. CharacterLiftNorm 517–535 supplies a nonzero Euler product with signs. Interpreting it as a zeta value uses a further unramifiedness condition.

B asked whether the reciprocal in A meant the inverse of a real norm. LiftVolumeHeight 120–141 uses the inverse of the chosen complex coordinate itself, after selecting a largest local norm. B clarified how rational equivariance, integral translation at the level and a finite-order character preserve the gauge.

### What holds term by term?

The first chapter draft extended the frame argument too far. LiftVolumeHeight 390–434 establishes integrality term by term. Lines 249–266 use the entire output on the lift and a period vanishing theorem for orthogonality. At the ordinary places lines 579–607 and 689–715 use projection contraction on eligible vectors as well as the norm estimate for U. At finite places lines 652–675 use a separate clearing map. The final compression ratio has the twisted determinant on top. The Hecke ratio is inverted and raised to the dimension.

### Checks and remaining assumptions

Hecke.lean proves the cleared geometric-sum identity by induction. In rank four over the field of size three, using 80 nonzero vectors in place of 40 hyperplanes doubles the factor. Height.lean checks a cross-multiplied consequence of both determinant identities over natural numbers. Its example shows that dropping the exponent can reverse a comparison. Both models were rerun in Lean 4.35.0. The first draft of the induction used an unavailable lemma and was repaired with the successor multiplication identity.

The tests below the guide check finite examples. They do not validate the full project, the interpretation of a theorem, the existence of a regular family or the chain of comparison operators. The call in LongForms 151 identifies the use of this single-lift bound.

## Checkpoint 11 · From the single lifts to the entire chain

Both readers independently finished all ten files and froze their notes. They then read each other’s notes in full, exchanged questions and checked the answers against the source. The following are SHA-256 hashes after normalizing line endings to LF.

- A, work/CP11-A.md, 70bff6e6ba176ffa292b645a6dc7c53a8633fd1bcedc7ba8193bab5e7f257443
- B, work/CP11-B.md, 0093f7cc574fe3247b41cd0d5c3753634354d9ab037e8803391fc30fc178206d

### Can the proof invert the first comparison to get the reverse one?

B asked A to account for the central translation and for nonvanishing. ChainNorms 403–498 permits division by the nonzero turn factor. That argument supplies no general license to divide by the polynomial comparison constant. The opposite direction uses its own comparison and a preimage under a signed flip. Lines 504–521 and 561–578 move an inverse central translation through the lift, contributing a phase η in the linear slot. Both published notes identify that phase in c₀ γ η c₁. The forward square supplies a rank gap t. The reversed square has equal middle ranks, so the L-value product in lines 298–301 is empty. The finite Fourier factor is still present.

### Is injectivity being assumed in order to cancel β?

A challenged the order of implications. B checked TriangleNorms 194–200 and 344–363. If the longer chain kills x, the shorter one kills the returned vector even when the coefficient on the zero output is zero. Induction and the first-edge condition give injectivity. Only then do lines 364–396 rule out β = 0 on a nontrivial base. Lines 414–430 handle a zero space separately. The abstract equality of weighted maps alone would not justify cancellation.

A also asked about c(1) = 0. NormOfChain 310–342 uses injectivity of the untwisted chain to force the target space to be zero in that case. The proof can choose the pair product as a new scalar with C = 1 and e = 0. Otherwise it divides by the nonzero c(1). These are different arguments.

### Do the series operators have to commute?

B asked A to check the ordering and the exponent. NormOfChain 63–69, 127–137 and 352–408 keep the product order through the operator identity. Multiplicativity of the determinant then gives a product of numbers. Comparing the different spaces uses the imported equality of determinants and dimensions. Each stage already supplies a factor c_Q^d. Together they supply (c_Q^m)^d. In the ratio only the additional scalar gets the dimension exponent again. Both published notes spell this out.

### Are all denominator tests equivalent?

A asked B to compare TestedForms 373–421 with FitTwists 155–203. The global projection clearing condition uses an input integral at ι and orthogonal to false lifts. DenominatorLe also bounds pairings of the cleared result against every form integral at all places over ℓ. This second form needs no false-lift condition. The rank-one estimate in FitTwists requires two test forms, each with integrality at all places over ℓ and the specified orthogonality. The published copies clarify the second argument. B also corrected a rank comparison to a non-strict inequality and clarified the forgetful map on the trivial twist.

### Independent checks and limits

Triangle.lean assumes the three cleared scalar identities for a row. It derives the next weight exponent and shows why a single power of w₁ fails already for a two-arrow row. Chain.lean checks the scalar cancellation for two lifts in arbitrary natural dimension. With dimension two and correction 3, the correct multiplier is 9. Both files and their counterexamples passed Lean 4.35.0.

The interactive guide separates the chain arrows from the individual good lifts and shows the effect of a changed inner product on a fixed projection. The independent arithmetic checks cover these examples, finite field counts, the Fourier average, gap multiplicities and height bookkeeping. They cannot certify the interpretation of the source, the imported exchange and Rallis results, or the full proof.

## Checkpoint 12 · Two endpoints of the auxiliary construction

The readers independently covered the same eight complete files, then read each other’s full drafts and exchanged three challenges each way. They checked the answers against the source. The original LF-normalized SHA-256 hashes are

- A, work/CP12-A.md, 8c232bc68faea696f8719c91e6f73891fb1370c64639855c0b50b09666c51df0
- B, work/CP12-B.md, e75c24b96060c664a1ce58a603551b347fa38eeed6de14e137db39d014b79d5d

The frozen versions remain on disk. The exact edits for each published copy are in work/CP12-edits.json. They include clarifications of integrability, the finite adelic group, the subgroup of fixed forms and the primes involved.

### Does the proof pick x when it chooses a witness?

A asked B about DeepLevelPoincarePeriod 672–675. For each representative meeting the support there exists a witness k. The function choosing these witnesses need not pick x for the identity. Separately x shows that the identity belongs to the support. Lines 742–749 calculate the main term with x directly. Both published notes distinguish the two uses of existence.

### Does a fixed column give a fixed bound?

B challenged A on DeepLevelPoincarePeriod 411–432. Right multiplication by the embedded k fixes the last column. The product of local operator norms bounding its length can vary with k. Since the inequality holds for every k, the same column length gives a uniform lower bound for that product up to the stated factor. See lines 707–712.

### What does a surjective reduction preserve?

A asked B to separate two facts in GridFirstColumns 98–116. A surjective homomorphism of finite additive groups has equal fibers. Averaging a pulled-back function therefore preserves its mean. To apply this to invertibility one also needs the local ring map to reflect units, applied to the determinant. Reduction from integers modulo 6 to integers modulo 2 is onto, yet the nonunit 3 maps to 1. The original hypotheses supply the extra condition.

### What exactly do the levels fix?

B asked A about GridFirstColumns 585–608. Each column’s matrices are fixed after reduction to its own triangle ring. This statement alone leaves room for change in the common ring. Multiplication by 5 fixes 1 modulo 2 but moves it modulo 6. Chapter 78 now displays the right action and explains why the unused choice on the diagonal still contributes to the count.

### Can a column end between two increasing ranks?

B asked A about ranks 2 and 4. Strict growth alone does not prohibit a column of height 3. LastPath 376–392 prescribes zero multiplicity above the initial rank away from the path ranks. The argument uses both that prescription and the ordering. At the final meeting, lines 238–265 and 451–472 first branch to ℓ and then use duality to pair with the smaller form at −ℓ. Chapter 79 now displays this distinction.

### Why is the final pairing invariant?

A asked B whether automorphy and open stabilizers would work for an arbitrary pairing in LastPath 786–832. Rational invariance needs equivariance for the block with the extra coordinate fixed, so the line factor is one. Continuity makes the pulled-back stabilizer open. A separate argument in 921–924 uses the rank bound and levels to show that the class stabilizers are trivial. This accounts for the unweighted count in 978–992.

### What the checks establish

Chapter 77 tests the logical step from transposition, the admissible test, definiteness, injectivity at zero and the orthogonal complement criterion to surjectivity. Restricting tests to zero shows why admissibility matters. Chapter 79 tests the integer arithmetic for an interior strip after the ordered comparisons have been supplied. The strictly interlacing parameters −1, 0, 1 can arise from identical zero weights. Both standalone Lean files include their own assumptions and axiom reports. Neither checks the analytic inputs, the full source build or the transport between the endpoints.

## Checkpoint 13 · From the exchange identity to a spanning family

Both readers independently finished all five files and froze their drafts. Each then read the other draft and checked three challenges in each direction against the source. A also checked chapters 81–84 and B checked chapters 85–88. There were seven edits to the published notes, including changes to both readers’ accounts of complementary blocks. The frozen copies are unchanged. Their SHA-256 hashes with LF line endings are

- A, work/CP13-A.md, 8836338e5de300d30da354a653e324911fe94c4485ae65f3382aa1fdbf041efa
- B, work/CP13-B.md, aaed12ed93189e637c8abcaf4ef3fdcf9719be32a795a18883641acbed07e88c

The exact changes are in work/CP13-edits.json. The checker applies them in memory and compares the results with the appended reader notes.

### Must the second route have strictly lower rank?

A challenged the word “smaller” in B’s account of OneSquare. Lines 686–692 impose a difference of 2t with t natural. Equality is allowed when t is zero. The abstract theorem does not impose the particular rank difference used in the later grid application.

### Which space has rank 2d?

A asked B to locate both ranks behind TheoremForPartners 737–784. The old space has rank 2d. Adding a hyperbolic plane raises it to 2(d+1). Lines 753–759 give a fixed positive multiplier C² for the ratio, and lines 781–784 use positivity of the successor L factor in the cancellation. The distinction matters because the ratio is indexed by half the rank.

### Can we reuse an inverse from the old edge?

A and B rechecked Turns 467–495. Complementary blocks imply that if the first old block has a left inverse then the second new one has a left inverse, and similarly for the other pair. The vertical condition selects the implication required. The two inverses need not be the same matrix. For a block with an extra row one can extend its new left inverse by a zero column, then account for the reindexing.

### Does the equal-rank argument require k positive?

B asked A about TheoremForPartners 590–617. The nonnegative index k can be zero. Both the factor raised to the zeroth power and the empty product then equal one. The reciprocal identity in 708–709 still holds. The ratio on the auxiliary space with a plane uses the index k+1. Lines 719–735 require nonnegativity to recover the ratio from its square.

### Does the scaled kernel strictly shrink every input?

B challenged the wording in SpanningForms 80–103. The bound used at 258–259 is nonincrease. Equality is possible, including at zero. Induction needs only that the next scaled gauge stays at most one. The ordinary estimate in 325–357 is separate and allows growth.

### Where does the index go?

B asked A to trace the factor in SpanningForms 397–425. The level index multiplies the integral on the left and clears the equal group order in the right denominator. The index is still present on the left in 405–408. Lines 562–567 compute this indexed integral as a dual measurement divided by the representation dimension. Lines 635–655 scale the measured vector by c(ϑ)/c(1) and absorb the dimension divided by c(1) into one common β. The proof only divides by β in the explicitly nonzero case at 690. For β equal to zero it takes s equal to one.

### What the checks establish

The Partner file models the scalar equations for a nonempty family over the rationals. Opposite signs with the same square show why the last inference needs a sign condition. The Spanning file separates the two cases for the common scalar and proves the span argument from its structural assumptions. With target 2, coefficients 1 and 2 each admit an individual integer scale, but no single nonzero integer scale serves both. This checks why independent witnesses do not justify the shared choice.

The finite tests include all 480 invertible two by two matrices over the field of five elements, the two-point Fourier normalization and the number of diagonal moves in specific sweeps. These and the Lean models check individual deductions under stated assumptions. They do not verify the underlying analytic theorems, the prose as a whole or the final claim about zeros.

## Checkpoint 14 · What carries the exchange through the tower?

Both readers separately read all nine files, then read each other’s frozen notes and exchanged three challenges in each direction. A reviewed chapters 89–92 and B reviewed chapters 93–97. Their original drafts have the following LF-normalized SHA-256 hashes.

- A, work/CP14-A.md, 6f4a0062b8bb9ddc71f91332dbb55237eabfd49255c6ac488d2c9436a754690b
- B, work/CP14-B.md, 6aed3f2d82de59d75669d46b5fc4fadb48a2bdccbbd343f76d273fcc87e4c82a

The eight precise changes to the published copies are in work/CP14-edits.json. The checker replays them and compares the result with the two appended sections.

### Which rank is even and which determinants have absolute value one?

A challenged B on EquivariantDifference 270–293 and 341–345. The total rank is even. The two partners could each have rank one. Integral invertible changes of basis have unit determinants. An integral determinant divisible by a prime would still carry a scale. The published B notes correct both conditions.

### Why do the inverse representatives and the same finite set work?

A asked B to trace MatchingPartners 160–195, 409–422 and 458–488. Inverting arbitrary representatives reverses the coset side. Inverse transpose preserves the integral subgroup and symmetric representatives make the inverse normalization work. For primitive transposed rows, a surviving moved piece makes its own index the unique one that normalizes the moved rows back. The finite cover of the original support therefore contains that index. This is the step that licenses finite summation.

### Where did the sign of the frequency go?

A challenged B on StableSpacesStandardData 467–478 and 802–818. The periods force the conjugate transpose of the index to be its negative. Dividing by the skew scalar invDifferentIdele cancels this sign. The two B edits identify the adjoint and the scalar. Chapters 91–92 now also specify local constancy and distinguish the original coefficient from the normalized frequency.

### Does invariance already mean zero?

B challenged A on RemovingPlanes 374–405 and 446–457. The functional takes the same value after a shift. The zero conclusion requires a nonzero transported isotropic line, full rank on the finite support and the imported invariant functional lemma. A corrected the description of the shifts. Chapter 96 separates these steps.

### When can we remove the rounding?

B asked A about LargeTriple 792–816. At 807–815 the quotient uses the floor, giving 1−μ when n is three. Evenness is used later in the comparison. A also clarified the strictly positive direction in the nonsingular Hermitian case of NegativeIndices 1–45. Chapter 94 shows how the shifted weight makes the exponent strictly positive.

### Why keep one test for all exponents?

B challenged A on ConeImage 396–471 and VanishingDescends 89–139. A test normalized at one exponent could vary with the exponent. The earlier result at 404–442 supplies one vector for all positive exponents. It therefore gives one Tate integral whose product formula can be continued from near 2. A corrected this distinction. At e equal to −k the point e+1 is still strictly inside the interval. The nonvanishing input used for cancellation concerns integers. The analytic theorems themselves remain imported.

### Independent checks and limits

Matching.lean proves the finite weighted inference assuming the two decompositions and invariance of the measurement on each move. The signed measurement x−y agrees after the move. The ordinary sum distinguishes (1,1) from (0,0) despite their identical signed value. Descent.lean proves the integer window and cancellation through the tower under explicit hypotheses including the consequence of continuation. The family x/u can hit 1 at each positive integer with u chosen separately, but a common u fails already at 1 and 2. Integer samples alone do not establish analytic continuation.

The finite checks include all 12,000 choices of a two by two invertible completion and an extra row over the field of five elements, a scalar Gauss sum, rotations, sign bounds and tower endpoints. These checks leave the original analytic proofs, imported inputs and overall claim about zeros unverified.

## Checkpoint 15 · What is the reflection doing?

A and B separately read the ten complete files and froze their notes. Each then read the other draft and checked three challenges in each direction against the Lean source. A also reviewed chapters 98–101 and B reviewed chapters 102–105. The SHA-256 hashes of the frozen drafts with LF line endings are

- A, work/CP15-A.md, e23cd273c19445507ed9b952c88d94412b0eb7508e9aa2b6886a3af6f61eaad5
- B, work/CP15-B.md, 6700899371289799adc44bb28f0ad36ffad53ddeda1c63c87daccb017b96e693

The 15 publication edits are preserved in work/CP15-edits.json. The checker applies them in memory to the original drafts and compares the results with the published notes. The two readings agreed after the following clarifications.

### Which places can move?

A challenged B on UnimodularCoefficients 325–330, 547–574 and 822–825. The bracket has to be primitive on the selected set and its conjugate. Outside that set, other coordinates can move while the point must still fix the frame. In StableSpacesStandardData 802–838 the selected places are the complement of the ramified places and their conjugates. The shears use the conjugate ramification set. The normalized Hermitian index supplies the missing part of the integral matrix and inverse.

### Can the zero slice settle both origins?

A asked B about ConstantTerm 149–167. The substitution by ξ needs a nonzero scalar. In LargeSideConstantTerm 137–159 and 714–717 the source slice removes the zero vector from the orbit decomposition. The origin in each line model instead vanishes through the finite factor in 520–524 and FiniteTateIntegral 139–140. Confusing those arguments would leave an unsupported deletion in the Poisson sum.

### Which cone variables and bounds need integrality?

A challenged B on LargeSideConstantTerm 91–117, 173–209 and 408–415. The compact group is adelic. Its real part acts on the real vector. For integral y the projected test parameter is integral and the character cancels the finite action. The earlier bound on the joint kernel works for arbitrary y with the row support, a Schwartz vector and positive exponent. Both readers clarified the domain in their published notes.

### Which inverse is an input?

B challenged A on UnimodularCoefficients 300–306, 520–524 and 538–543. The original frame matrix γ and its bracket have unit determinants. The new bracket is assumed integral. The relation γ = γ′a₂₂ factors the old determinant and supplies the required new invertibility. Assuming it prematurely would obscure why the denominator index must decrease. Both readers corrected the hypothesis list.

### Is a nonzero column enough?

B challenged A on LineGaussSums 131–178 and 328–346. With integral s, a nonzero standard test of y implies that sy is invertible over the integers. Hence y has an integral left inverse and can be completed. An arbitrary nonzero column could be divisible by the prime. The block determinant is det(sY). For the other direction of the frame calculation, an integral left inverse G′ and mutually inverse integral P and R recover T as G′(GTR)P. The changes distinguish the value of the test from the entries of its input.

### Are the branch constants phases?

B challenged A on LargeSideConstantTerm 763–789 and FunctionalEquation 381–419. The normalized Gauss factor and the shifted character have magnitude one. The full factors also include an unfolding constant, a line constant and a volume. Their magnitudes a and a′ are positive and fixed before the character is chosen. In the quotient the common nonzero κ cancels. The numerator uses the dual magnitude at z and the denominator uses the ordinary magnitude at 1−z. Both readers now give the ratio explicitly.

### Scope of the independent checks

LineTerms.lean models the weighted full-sum identity with finite lists and a nonzero common factor. Either one of the origin contributions can spoil the deletion. The proof also checks the reflected power after clearing denominators at positive integer exponents. AnalyticExtension.lean uses rational coefficients and doubled arguments. It checks the quotient, volume cancellation and the split into positive and nonpositive integers. The symmetric polynomial (2x−1)² shows that these algebraic hypotheses allow a central zero. The interactive guide gives a second example with two distinct zeros.

The arithmetic checks additionally enumerate split planes over small finite fields, test the scale and finite factors, check the product recursion on both sides of zero, and exercise the strict convergence and reflection windows. These checks do not establish the original analytic inputs. In particular the positive-side nonvanishing theorem at one remains an import from HeckeBaseChange.

## Checkpoint 16 · What prevents a zero at one?

Each reader read all ten files and froze a separate draft before opening the other one. They then read each other’s drafts and exchanged three challenges in each direction. A reviewed chapters 106–110 and B reviewed chapters 111–114. The SHA-256 hashes use LF line endings.

- A, work/CP16-A.md, 1008e28b9100cea3543ea34126bf8c9a344f1a9f2520eed71ca6f588f7c39aa0
- B, work/CP16-B.md, 37009ec893ab1bdfc0a4d40fecdbfe99a58d454c55cc7f57c75154b468f8cd7e

Both readers agreed on the following resolutions. The eight changes in work/CP16-edits.json include two typography fixes for the conjugate transpose in A. The checker replays the edits on the frozen drafts and compares them to the published notes.

### What if the bound is zero?

A asked B whether an open ball works in HolomorphicIntegrals 340–352. If B=0, even the centre lies outside the open ball of radius 2B. The source maps an open source ball into a closed target ball. Schwarz gives ‖f(z)−f(c)‖ ≤ (2B/r)‖z−c‖, which still works for B=0. This is what bounds the difference quotients in chapter 112.

### Does a large level component force a unit?

A asked B to try x=0 in ContinuationAtOne 530–549. A multiplicative valuation v(a)>1 alone puts no restriction on x. The tent also imposes v(a)v(x−1)≤1. Together they force v(x−1)<1 and hence v(x)=1. The missing condition is exactly what excludes the counterexample.

### Which part is finite?

A challenged B on ContinuationAtOne 551–563, 723–745 and 779–809. The finite ideles are the inputs at the nonarchimedean places. The set T of omitted places is finite. The surviving Euler product is infinite. Its evaluation by the integral is first proved for s>1. Identifying the endpoint in 841–859 requires the analytic quotient with a nonzero denominator and a limit from the right.

### Does a coefficient bound already give a prime mean?

B asked A about EulerProduct 1–25 and 305–361. The bound controls the error when the logarithmic series is replaced by the degree-one prime sum. It does not give the leading coefficient. The scaled exponential must have a nonzero right limit c. Dividing by c brings it near one, where a single continuous logarithm works. Subtraction from the continuous scaled logarithmic sum leaves a constant on a connected interval. This removes a possible ambiguity by multiples of 2πi.

### Which phase survives subtraction?

B challenged A on ContinuationAtOne 646–664 and 775–787. Here X(t,x)=X(t,1)ψ(x) separates infinite and finite inputs. The rank-dependent splitting character of SplittingCharacters 88–93 plays no role in this step. The translated term already contains X(c) because X(c)X(a)=X(ca). Only the untranslated term retains the extra multiplier after integration. The scalar left over is X(c)−1.

### Is the polynomial parameter the residue size?

B asked A about HeckeBaseChange 332–375 and 396–445. For geometric Frobenius away from the chosen prime the cyclotomic value contributes the inverse residue size, with a separate calculation for the Weil pair above that prime. This cancels the corresponding twist involving w.q. The parameter q in the polynomial is still free. Substituting ι(c)X independently gives ι(c)^(a−j)=ι(c)^a ι(c)^(−j) in term j.

### Scope of the independent checks

EulerFactors.lean assumes the two erasure identities and F=G L_T at a comparison point. For rational data it proves positivity and the direction of the correction ratio. Reversing the correction at q=2 and a=1 gives 4 in place of 1. Setting a=2 shows why a vanishing correction can destroy the inference.

AtOne.lean checks the local square identity after clearing denominators for rational unit coordinates. Given the comparison of prime means, integer orders and the identification of the endpoint with the nonzero factor at order zero, it proves nonvanishing. A constant −1 sample gives a square of +1 and permits a first order zero in this inequality alone. It makes no claim that a particular L-function has that zero.

The additional arithmetic tests sample local logarithms, finite products, translated grids and the strip bounds. They do not prove analytic continuation, the density comparison or the full project.

## Checkpoint 17 · Which multiplier is allowed to vanish?

Both readers read the same eight files in full before opening one another’s notes. Each read the other draft and they exchanged three challenges each way. A then checked chapters 115–120 and B checked 121–125 against the source. The SHA-256 hashes below use LF line endings.

- A, work/CP17-A.md, 742821247cc3f1a3cb538ef8756b24d1125bf581173c5871599c2314a10025f5
- B, work/CP17-B.md, 140acdc1626ccff10e397ac5219ea92cf85b2db9be63e8682ba8ad2c47d272ed

The thirteen published corrections in work/CP17-edits.json can be replayed against the two frozen drafts. The six exchanges below resolved the issues raised. The remaining mathematical premises are listed in DEPENDENCIES.md.

### Which coefficient is constant?

A asked B about ThreeExchanges 432–437, 467–495. The polynomial has positive degree, so its ordinary constant term is zero. The compact-group integral uses the Fock matrix coefficient ⟨v,Ω(u,1)v⟩. Its value is the positive self-pairing ⟨v,v⟩ for every u, since the two determinant phases cancel. The distinction matters to the proof that the carrier survives.

### Where exactly is a determinant a unit?

A challenged B on OneExchange 179–186 and 244–253. Even a nontrivial character vanishes on nonunits in this convention. The actual pointwise implication starts with Ψ(y) ≠ 0. Its factor χ(det y′) is therefore nonzero at y. This forces the square top block to be invertible and gives a left inverse of the whole column matrix on the support. The decay estimate uses this left inverse.

### Why is there a group order in the denominator?

A asked B about ThreeExchanges 596–613, 717–739 and 771–784. Right multiplication permutes the trace summands. That gives a matched test, but it does not make the individual trace summands equal. OneExchange 316–350 uses rapid decay, full level invariance of the carrier and the trivial tame part of the residual character to equate the translated integrals. The count N is over matrices modulo ϖ², independent of the extra places. There are N equal integrals. The normalization divides by N and the squared magnitude by N².

### Does the word negative mean a reciprocal?

B challenged A on ExchangeData 257–262 and ExplicitMatching 131–140. The exponent belongs to the minor on the negative directions. Its value is a natural number. In ThreeExchanges 686–703 the substitution n = 3m + A, ℓ = m gives D+n−2ℓ = D+A+m. No inverse of the minor is needed.

### Why can only one correction contribute?

B asked A to test dropping the marked row condition from GluedLattices 621–635, 668–702 and 825–837. Work modulo 4 with ϖ = 2, x = (1,3)ᵀ and G with rows (2,−2) and (0,2). Both Y = 1 and Y = 3 solve GxY = (0,2)ᵀ. Only Y = 3 makes the marked second row of xY equal to 1 modulo 4. Dropping the latter condition gives two hits. The indicator identity at 527–541 requires exactly one. Chapter 123 lets the reader try a similar example modulo 9.

### Does a nonzero integral multiplier make all later multipliers nonzero?

B asked A about ExplicitMatching 278–317, 702–708 and 821–828. The circle projection lies in a closed set of scalar multiples that contains zero. The division uses the original nonzero integral multiplier. It does not cancel the scalar from projection. ThreeExchanges 216–226 forces γ₁ ≠ 0 because its product is one. Lines 284–295 and 467–495 force γ₁₂ ≠ 0 because the carrier is a nonzero function. A nonzero function may pair to zero against further tests. Lines 748–790 allow the third multiplier to vanish. The later injectivity argument is still required.

### Further corrections and scope

B also flagged the direction of divisibility in FirstFactors 452–473. A verified that every relevant stabilizer order divides chosenGroupOrder. Two nested sums require two copies of the common multiple. LineCoordinates 733–757 and FirstFactors 62–97 distinguish the Weyl coordinates ζ from the raw coefficients Gζ in the products of minors, where G is the Gram matrix. Chapter 124 now explains both coordinate systems.

MatchParameters.lean proves exact product support from exact disjoint supports, the modulus formula and two identity laws. Boolean sign examples show that overlap and an inactive listed prime each break the conclusion. TripleExchange.lean checks the scalar equations for signed integers with denominators cleared. The comparison assumes an exact quotient, the combined identity and the two size identities. Its examples show why separate factors of the same magnitude cannot replace a common multiplier and why the normalization costs N².

The arithmetic tests independently enumerate complementary rows and columns of invertible matrices over four prime fields. They check the character inversion, rank differences, scaled block equations and unique corrections, including the failure modulo 4. These tests do not check the full analytic proof or the correctness of the exposition.

## Checkpoint 18 · Detection, gluing and safe division

Both readers independently read all 5,010 physical lines in the same six files, froze their drafts, then read the other draft in full. They checked three challenges each way against the pinned source. The published notes incorporate ten changes recorded in work/CP18-edits.json. The hashes below use LF endings.

- A, work/CP18-A.md, 6141e7c980584a90ba4605962ab92dfd4cd87eb70515626ba70cece4e7d5e723
- B, work/CP18-B.md, fc49d0230869e62abf42c72be68fe7a74f193d2e65ad2d8a720c75e7bb053c94

### Which sign picks the threshold?

A challenged B on PeaksAwayFromCusp 62–68. For signs (+1, −1) and weights (−2, 3), the signed weights are −2 and −3. The maximum is negative, but the maximizing index has positive sign. Branch on that index sign to take −2 + 1 = −1. B corrected the instruction for constructing the separator.

### Which finite vectors survive?

A asked B to distinguish the input to reduction from the argument of the residual phase in ThetaKernelEstimates 416–420 and 434–439. The vector z = α⁻¹x_f must be integral and reduce to zero. The phase uses x_f. Lines 553–558 turn the condition on c into integrality of cαz. Both agreed this puts the support inside the set used for the tail bound. It does not prove equality with that set.

### Does a vanishing product allow cancellation?

A queried the power of the generator in GluedForms 503–504 and 525–539. B confirmed the changed columns of the already scaled inverse are killed by an additional generator outside the selected set. In arithmetic modulo 9 the residue 3 is nonzero even though 3·3 = 0. Requiring the changed columns themselves to vanish would strengthen the hypothesis.

### Does passing the congruence mean a nonzero term?

B challenged A’s description of GluedForms 66–86. Lines 174–189 and 239–253 check the congruence at the chosen places. The remaining value is a product of characters on determinants at different twist places. A zero determinant can still give zero. Both readers separated the necessary test from the value on its support.

### Does the proof use injectivity to prove itself?

B asked A to check ProductsSpan 740–764. The earlier injective single lift L acts on principal forms at the trivial twist. The proof makes L*L surjective in finite dimension, writes the form as a descent and proves holomorphy after conjugation. The period map P on good forms comes later. Its injectivity at GluingMaps 1068–1080 uses the full family of measurements. The two maps and their roles are distinct.

### How can the correction be unique and also contribute a group size?

B asked A whether each kernel had to be invariant in GluingMaps 401–408, 420 and 519–544. Both confirmed that invariance of the good form allows the entire product to be translated. The quotient integral then stays unchanged. At a fixed input just one correction can pass the two tests. Integrated over all inputs, the unnormalized sum contributes the order of the correction group. Chapter 134 illustrates these two counts on a cyclic group.

### Independent checks and remaining premises

PeakDetection.lean checks the strict inequality and the implication from uniform availability at peaks, assuming the analytic estimates. Counterexamples show the roles of a positive signal, coverage of every peak in that estimate and a sufficiently strong power saving. PeriodInjection.lean assumes separation and the pairing and seesaw formulas. The integer model isolates one coordinate and proves injectivity and nonvanishing, with counterexamples for a missing weight or a singleton source.

The arithmetic tests check finite phase means, correction counts, the two-error bound, the contraction and separation by coordinate tests. They cannot establish convergence or verify the original theorem. The separate false-lift argument uses the general period theorem at GluingMaps 896 and the specialized product-form theorem at 935. It remains an input to orthogonality.

## Checkpoint 19 · Periods of false lifts

Each reader independently covered all 6,264 physical lines of the seven files. Both froze their notes before reviewing each other’s complete drafts and exchanging three challenges each way. The published notes incorporate 15 wording corrections tracked in work/CP19-edits.json. These hashes use UTF-8 and LF line endings.

- A, work/CP19-A.md, f7f5b0e662262f7de76f8948f8840db8b3104bacdd66b5a086614b42ab754fdf
- B, work/CP19-B.md, 6a8061fcdd818c0b76e27b4675a7f35eee1fc0e0cd3b8f60b3c062b834f3c80b

### Which side of the level carries the shifts?

A challenged B on DescentVanishing 97–120. The imported criterion for continuous linear functionals reduces the test to polynomial inputs and finite shifts supported on the level and its conjugates. The complement is where the input retains its vacuum component. Both agreed that the density criterion does not assert a finite algebraic expansion of every test. See VacuumProjections 626–640.

### What happens at a complex parameter of modulus less than one?

A asked B to check the branch at ComplexPlace 161–200. At the top floor every nonzero c uses a boost, with c divided by min(1, |c|). The Weyl branch handles zero or another floor. At the top the density on the closed unit disk vanishes for k > 1. For k = 1 the zeroth power leaves a positive density. The final orbit-measure result at 403 assumes k > 1. Both readers found the import in HyperbolicPlaneStep but no explicit call there to that result.

### Is a zero term the zero functional?

A challenged B on LagrangianZeroTerms 169–209 and 301–312. This zero refers to evaluation at the zero frame. In a complete splitting the slice goes to the rank-zero space where applying theta gives a number. Lines 511–530 prove positivity of its norm on source translates of the vacuum. The two readers confirmed the direct use of homSlice_zero at HyperbolicPlaneStep 352. The maximum principle for dominated functionals at 901–959 is a separate argument.

### Do small classes generate every element of the kernel?

B challenged A on BottomOfTower 531–557 and 1472–1485. For every center, sufficiently small box indicators lie in the kernel. The size threshold can depend on the center. The lemma puts each admissible locally constant compactly supported test in the kernel. A corrected the claim about generating the entire kernel, which could include functions outside that class.

### What is real about the polynomials?

B asked A to compare PeriodsOfFalseLifts 64–87 and 99–104. The variables are on the archimedean side and the coefficient field is complex. The passage from one harmonic vector to all these polynomial inputs uses the convolution theorem with the finite block datum fixed. It does not yet vary the finite input.

### Which choices can vary by coordinate?

B asked A about PeriodsOfFalseLifts 324–343 and 365–375. One conjugate-linear map C intertwines the real group actions. Each coordinate has its own scalar, point, character and projected test, chosen before varying the real and finite arguments. A agreed to make that order explicit. Allowing the map C to vary with the coordinate would break the stated expansion.

### Independent checks and scope

TowerBottom.lean proves the cancellation for an additive integer pairing and a nonempty family of forms with zero sum and identical readings. The rank-one example over the field with three elements shows separately why a nontrivial character and a fixed test matter. PlaneStep.lean proves the exact equivalence between the two exponent tests and the rank conditions for positive plane count with r < n. It models bounded contraction with natural-number magnitudes and the induction assuming the previous floor supplies boundedness and transfer supplies the estimate. Removing the bound admits exponential growth. At equality in the total weight inequality, constants can survive.

The arithmetic checks construct primitive rows in the one-column case, count determinant fibers in rank two, enumerate subspaces of the binary three-dimensional vector space and compare the two rank margins. They check finite examples of Fourier separation and stabilizer weighting. The original analytic theorems and the full development have not been compiled in this study.

## Checkpoint 20 · A local equation and a global bound

Each reader covered all nine files and both checked the calls in HyperbolicPlaneStep and LagrangianZeroTerms. The drafts were frozen before either reader saw the other’s work. After reading the other draft each reader raised three questions directly with the other. The eight changes in work/CP20-edits.json reproduce the published notes from the drafts. SHA-256 on UTF-8 after LF normalization gives

- A, work/CP20-A.md, f9398031b88ca0356e9f02f49e237934d6bc0b73f254fc620b8a685b8d8e4021
- B, work/CP20-B.md, dfeae28918230b57bbd7ef82304f9dde3a38e46c82d819dd700935d41a337643

### Is the valuation boundary included?

A challenged B’s description of the congruence ball in HeckeGL 89–106. The weak inequality includes points at the specified radius. B checked that the closed ball is also open because the radius is nonzero in this nonarchimedean setting. Replacing the inequality by a strict one at the same radius would change the level.

### Where do the inverse representatives live?

A asked whether B’s wording at HeckeTransfer 126–136 moved the embedding to the partner place. Lines 119, 122 and 132 keep the embedding at w and use transpose for the ordinary sum and inverse for the partner. For the swapped lift, lines 580, 586 and 591–606 apply transfer at the partner, with both character values there. The input and output equations are at w. B clarified both passages.

### Is every clearing factor a unit?

A asked B what allows cancellation in ThetaIntegrals 205–220. The nonzero integer d is a unit in the finite adeles. It may be a nonunit in the completed integers. The inverse hypothesis is on the mapped unscaled restriction. B made the ring and the nonzero condition explicit.

### Does any subgroup acting trivially suffice?

B asked A about SplitHecke 89–98. A corrected the scope to the entire intersection of the standard level and the subgroup trivial on S. It contains the needed compact subgroup off S and its conjugate. The identity subgroup alone fixes every vector and would give no such implication.

### Does the left inverse descend to the image?

B challenged A at ShortIsotropicVectors 58–88. The left inverse can be anywhere in the nontrivial codomain R. For instance, in the full product of local fields the tuple of uniformizers is invertible, but its inverse is nonintegral at infinitely many places and hence outside the finite adeles. A removed the unintended image restriction.

### Which determinant does the product character see?

B asked A to track h in FiniteAction 344–368. In the source sum the numerator is (bb′)(det h) for h on the target, over a(det g₁)a(det g₂). In the target sum h is on the source and the ratio reverses. A clarified both block cases.

### Independent checks and limits

HeckeFactor.lean checks the shifted product with a rank bound and a common integrality guard over integers. Omitting the shift gives 4 instead of 6. It also tests impossible rank and unmatched guards. DecayBound.lean combines the growth and short-pair inequalities in a discrete model and tests two tempting reductions in the exponents. Both assume their analytic and representation-theoretic inputs.

Chapters 147–152 were checked against the local argument by A and 153–157 against the analytic estimates by B. The signed comparison at LagrangianZeroTerms 935–959 gives a nonpositive excess. HyperbolicPlaneStep 81–95 applies the principle to a nonnegative norm and concludes it is zero. The latter needs a uniform ceiling. The tests of finite matrices, products, heights and phases supplement the two readings. None certifies the entire formal project or its interpretation.

## Checkpoint 21 · From a datum to an adjoint

Readers A and B separately read all ten files and revisited the calls listed in checkpoint 20. They froze their notes before reading each other’s drafts. Each asked the other three questions and checked the answers against the Lean source. The nine clarifications in work/CP21-edits.json reconstruct the published versions. SHA-256 of each UTF-8 draft with LF endings gives

- A, work/CP21-A.md, 42975dbd72ab39e73b6a5ec5941fb4405114b51683d9c06395a70b059805c27f
- B, work/CP21-B.md, 34096d1b8cffb14966b4dfc01366c76dd32e52c20bcdde70cf2da2aa58862623

### What excludes a prime and its conjugate?

A challenged B on Defs 324–350. Global representatives prove that reduction is onto. Disjointness already comes from the defining condition on the modulus at 207–213. B separated the two claims.

### Is every trace character primitive?

A asked B about HolomorphicData 73–75. A primitive character on the residue ring is evaluated at tr(yu). At u = 0 the resulting character of y is identically one. B moved the adjective to the underlying residue character.

### Which determinant sees the first twist after a flip?

A asked B to check Flip 191–200. In the new order (h, neg g) the first character acts on det g and the second acts inversely on det h. B also distinguished a nonzero complex scalar from one of magnitude one in the line case at 597–611. Its squared magnitude includes the inverse power of the residue size.

### Is a product of test functions itself the pairing?

B challenged A on Defs 522–560. First lift the product of the conjugate of Ψ and Ψ′. The pairing uses its integral with the restricted lattice measure. The normalized finite sum follows from translating and averaging. A made the intervening integral explicit.

### Does the shear fix the entire middle space?

B questioned A’s summary of MixedModel 388–411. It fixes the frame and induces the identity on the middle coordinate. The general slice still has a phase and a translation depending on x at 394–395 and 427–429. Both disappear at zero. A narrowed the claim and also clarified the vanishing or sign change of a Hermitian self-pairing in Defs 671–685 and TwoEdges 161–192. A norm cannot change sign that way.

### What exactly is integrated against k?

B asked A about Lift 546–566. The continuous weight k must be integrable after multiplication by the matrix norm raised to the number of Fock coordinates. The integrated target operator acts on the source projection of the harmonic vector and returns the source projection of v. A distinguished the projection requirement from the moment condition.

### Direct checks and limits

Reader A checked chapters 158–163 against the data and kernel laws. HyperbolicPlaneStep 149–150 uses the shear and block formulas from MixedModel. The calculation at 349–353 then invokes the lower vanishing result. This differs from the zero-mean branch at 307–308. KernelLaws 269 and 308 apply the target and source block actions of FiniteAction. Flip 418 invokes its finite test formula.

Reader B checked chapters 164–169 against the coefficient and lift laws. JetConjugatesAndBounds 268–273 supplies injectivity to exclude zero. Lift 913–928 recovers the actual integral by membership, and 947–969 uses ThetaLiftConvergence 523–545. ChainNorms 404 and 531 use different results, the explicit Fourier reversal and the abstract adjoint respectively.

PairAction.lean checks two-by-two integer matrices and their action in row-first coordinates. For the signed rotation and swap the correct top left entry is −4. Omitting the transpose gives 4, as does the inverse substitution when reading the original coordinate. LiftLaw.lean checks finite pairings using exact pairs of integers. The two correct inner products give 5 − i. The plain transpose gives 3 − 5i. Omitting just the outer or inner conjugation gives −3 − 7i or −5 − 3i. These models assume finite operations. They do not establish the analytic or representation-theoretic claims of the full project.

## Checkpoint 22 · How one input supplies the real part of the lift

Both readers independently read all 5,714 physical lines in the nine files and checked how Lift and HolomorphicData use the results. Frozen LF SHA-256 hashes follow.

- A, work/CP22-A.md, 625cbbc719a02ad4a18d811cf958112232d1cf71d45baa88c18d1328bf3a212e
- B, work/CP22-B.md, fb1f232f752358c15ac4df587cfcb2774d8215c8bdd5de2114af3628532d62e0

Both then read each other’s complete draft. The six direct challenges below led to precision edits, including a shared wording error about closure. The twelve substitutions in work/CP22-edits.json affect only the published notes.

### Does approximation give a polynomial?

A challenged B on PolynomialVectors 200–223. Both drafts called it the closed polynomial range. Approximation in moment zero puts the translated vacua in the closure of the range. The quotient map vanishes on the translates and hom_ext makes it zero everywhere. Density follows. Exact recovery after projection needs a different argument in LocalCorrespondence 734–802.

### Which entries are positive?

A asked B about OscillatorPair 69–83. A block with two positive indices keeps every entry there, even a negative or nonreal entry. Positivity of the coefficient at 431–464 uses positive definite matrices, the block condition, nonzero input and harmonicity. Applying this and the imported integral theorem at LocalCorrespondence 662–668 gives a positive real part. Lift 611–618 uses only nonvanishing of the product.

### Does polarisation prove termwise vanishing?

A challenged B on LocalCorrespondence 180–225. Two counts supply the compact raising and diagonal equations. The sign condition for layers sharing a row excludes a variable, and commuting derivatives gives the separate termwise conclusion. A zero sum could conceal cancellation. The weaker class needed at 591–593 only has the Laplacian equations and no prescribed column weight.

### Does swapping always give a negative sign?

B challenged A on FockDualPair 374–403. Swapping takes the negative of the previous sign, turning a negative cell positive. On the diagonal, −BA = −AB − 1 in both sign cases. One correction for each row cancels the extra row count in the stored shift, as used at OscillatorPair 570–575. Dropping the correction changes which centred numbers are opposite.

### Is every matched cell a determinant factor?

B asked A about LocalCorrespondence 314–320 and 414–447. One family of layers indexed by height and sign pair is read in two orientations. With one row, one column, positive signs, zero parameters and shifts, the centred numbers are 1 and −1, but both relative weights are zero. This match supplies no layer. Empty products equal one. Nonempty minors survive the injective renaming at 237–244. Lift 220 applies the layer lemma in the separate staircase construction.

### What is evaluated at the identity?

B challenged A on LocalCorrespondence 755–759. Evaluate the smoothed orbit there, which leaves the weight α(g⁻¹) inside the integral. Using α(g) changes the result for the same bump unless symmetry or a change of weight compensates. The weights can depend on the target. One fixed bump cannot supply both the zero polynomial and the surviving Φ by 659–668.

### Direct checks and limits

A reviewed chapters 170–175, including the order-zero approximation, the standard shift, the negative sign on the Laplacian and the lowest Taylor term used for uniqueness. B reviewed 176–181, including the two distinct centres, the cone test against the negative parameter at LocalCorrespondence 582 and the numerical Casimir values 19/4 and 25/4. Lift 291–315 chooses at each place, 659–686 combines the weights by monomial and 710–729 uses the swapped pair for the forward half and conjugation for the reverse half. HolomorphicData 123–169 instead takes a joint highest vector under additional order and sign hypotheses.

LocalMatch.lean assumes exclusion from the extra block and the shifted parity. It checks the sign equivalence and gives counterexamples for wrong shifts, signs and a missing parity condition. LocalProjection.lean assumes the Howe implication and the projected closure identities. In its separate integer rotation model the weight (2,5,3) with inversion gives (2,3,5,0). Without inversion it gives (2,5,3,0). The unfiltered (2,3,5,11) cannot occur. These standalone checks leave the discrete series analysis, the full build and the correctness of the prose open.

## Checkpoint 23 · From one reproduced function to a fixed vector

Both readers independently read all 6,055 lines across nine files and revisited the two callers. The frozen LF SHA-256 hashes are recorded here.

- A, work/CP23-A.md, 719e1a05f74aacac1d4eb1e8e69333e433f48d86e6f124b3fcab7afbfbc0a4ce
- B, work/CP23-B.md, a77b486f32d730647f6a1eae2c756e0ff41d59120603afb01181828096f29502

Each read the other’s full draft after both were frozen. Six direct challenges were resolved. The seven publication substitutions are recorded in work/CP23-edits.json.

### Which derivatives vanish?

A questioned B on RightDerivatives 237–267. Both derivatives along real Lie directions vanish as vectors in the target space. Taking only real parts would be insufficient. LocalCorrespondence 773–777 uses hasDerivAt_smear for a continuous orbit along a curve. SquareIntegrability 483 and 650 instead use rightDeriv_smear on a smooth representative.

### Can the weight drop alone put a word in the compact space?

A challenged B on HighestVectorsAndFiltration 205–248. At 218–219 the constrained word values are intersected with M₀. A noncompact move could decrease the pairing with ℓ too. Membership in M₀ is essential to use the compact Casimir scalar at 240. Both readers also flagged that the chapter 192 bound concerns compact lowering words. Repeated diagonal operators can keep multiplying by a nonzero scalar.

### Is a complex integral positive?

A challenged B on KernelFixes 84–115 and 351–430. The constant function 1+i on a probability space has positive real part but its integral is nonreal. The hypothesis at 353 is stronger, a strictly positive real coefficient at each positive definite matrix. The proof obtains positive real part for the integrated overlap. Lift 615–618 needs only nonvanishing of each local overlap and of the denominator.

### Is λ plus ρ necessarily positive?

B questioned A on CasimirEigenfunction 208–245. Rank one and ℓ = −2 give λ+ρ = −1. Changing to an inverse matrix changes the sign convention in the denominator. It does not impose an inequality on the weight. A removed the ambiguous adjective.

### Where does the conjugate test come from?

B asked A about SquareIntegrability 453–470. The argument uses Λ, the highest weight of the lowest compact type. In the inverse bump the cutoff is invariant under the relevant left compact motion. The test against conjugate m_Λ comes from PsiKTypes 476–480. The inverse argument alone would not give that test. This step allows the weighted average to be a scalar multiple exactly.

### Do two equal compact eigenvalues imply orthogonality?

B challenged A on KernelFixes 545–553. A nonzero eigenvector paired with itself disproves that implication. The proof first builds orthogonality by normalising the reference to length one and taking compact adjoints. HighestVectorsAndFiltration 508–528 and 582–621 use the large gap in constructing the detecting families. At 755–774 there are two branches. When all readings are zero use the detector converse and earlier orthogonality. Otherwise the positive sum can be cancelled and 2t ≤ s gives the conclusion by inclusion. Chapter 193 distinguishes a zero test result from a zero input vector.

### Direct checks and limits

Reader A reviewed chapters 182–188 against the flag Jacobian, block polarisation, compact projection and smearing formulas. Reader B reviewed 189–195 against decay, the generated submodule in the image, the compact growth bound and the final convolution order. Lift 610 and 653 use kernel conjugation and idempotence directly. Lines 652 and 665 invoke the local results. LocalCorrespondence 686–704 passes the first integrated Casimir equation through the two centre corrections before invoking KernelFixes 599–621.

RigidityWeight.lean checks integer consequences of the first-step bounds. The separated rank-two example gains 8006 and reversing the letter gives −8002. Keeping the lower bound without the gap can give −2. Removing the extra two in the margin loses the cross term estimate. KernelReproduction.lean uses the eight square symmetries with counting measure. The squared coefficient sum is four. The integer kernel in the example is four times the normalised kernel. Unit mass at the identity and a quarter turn minus unit mass at the diagonal reflection reproduces on the left and fixes (1,0). Inverting the weight reproduces on the right and sends the vector to (1,−2). The separate JavaScript test enumerated all 6,561 weights taking values in {−1,0,1} on the eight symmetries. All 304 left reproducers fixed the vector. Of the right reproducers, 160 moved it. Neither standalone model proves the analytic inputs. No full development build or formal verification of the guide was performed.

## Checkpoint 24 · From the chart to the compact mean

Both readers independently covered 11 files in full before reading each other’s drafts. Each challenged the other on four points and checked the replies against the indicated source. The nine wording changes are reproducible from work/CP24-edits.json. Frozen LF hashes follow.

- A, work/CP24-A.md, 14bff717d56a4ace5a66936820cf2a343c3e17684e41c772f7e2a96f213fbe28
- B, work/CP24-B.md, 8500ce501a000b07cb92cced914644be16bc73e4f5518619ae9b9bbfe1d8900e

### B questioned A

1. HermitianMatrices 240–245. Must each omitted product vanish? No. For the first entry of a product, two contributions 1 and −1 can cancel. The lemma uses the sufficient termwise condition. A added an explicit pair of matrices.
2. CayleyChart 250–274. Does the Gaussian comparison require quadratic functions? The theorem needs matching functions under the linear equivalence and the Gaussian integral hypotheses. A removed the additional assumption.
3. HighestVectorExtension 135–159 and 173–174. Does matching first derivatives alone suffice? Taking the block inverse also uses membership of E(LZ) in the block algebra for every Z. A added the condition.
4. TotalMass 92–109. If the radial measure gives zero mass to r ≤ 0, is zero outside its support? Every neighbourhood of zero has positive mass. A distinguished a density on the positive half-line from topological support.

### A questioned B

1. GramPolar 216–226 and 253–265. Which derivative enters the skew block? The logarithmic derivative goes through the congruence by σ. The two powers of |det σ| cancel because σ is invertible and the absolute determinants of the motion and J are one. B specified the derivative.
2. PolarDecomposition 135–143. Which involution fixes P? B wrote the full map X ↦ (J⁻¹X*J)⁻¹. Omitting J would wrongly require P = P⁻¹ for a positive stretch.
3. MinorProducts 180–183. Does the initial level count? Exactly −S < t ≤ wᵢ contribute. At wᵢ = −S there are zero new copies. B separated the baseline factor from these levels.
4. CayleyChart 640–656 and 719–734. Can the good angle depend on the test? For a fixed parametrisation almost every angle works for all tests. The proof pairs t on the transported source with −t on the target. B clarified both quantifiers and the two charts.

### Checks and limits

HaarDecay checks the exponent and constant arithmetic given the covering and layer estimates. At n = 1 and c = 5 the geometric series comparison works but the margin c ≤ 3(c−4) fails. MinorCircle checks a two by two polynomial identity, its centre and the dominant minor calculation. A zero gap would leave a retained entry at the centre, which the actual strict mask prevents. A swap matrix invalidates a global split with nonzero first pivot.

The readers also revisited the callers. SquareIntegrability 511 uses integrability from TotalMass. GramFibre instead supplies comparisons to Bessel/FrameFibre 94, 138, 150 and 308. PsiKTypes 267–291 uses different orders for the continued numerator mean and the local denominator. The standalone models assume the analytic inputs. They do not verify the full proof or its interpretation.

## Checkpoint 25 · Two calculations of the orbital integral

The readers separately read all seven files and froze their notes before inspecting one another’s work. Each posed four challenges. Both accepted the resolutions below after comparing them with the source. The fourteen publication edits, including smaller terminology changes, are in work/CP25-edits.json. The LF hashes are

- A, work/CP25-A.md, 2ade52cd72e365b3bf2643de56c193f210990825a056a9a45c2176756708a7c4
- B, work/CP25-B.md, 028d696cacea07667b464e64da3ae1e0071e6d32788d35bf15c069457fe687f5

### A questioned B

1. GramMatrix 483–494. The quantity bounded by h² is the squared Gram norm. The ordinary norm is bounded by |h|.
2. WeylCharacterFormula 100–124. Product support is contained in the sum of the two supports. The middle term can disappear, as in (x+1)(x−1). Uniqueness of the pair giving the greatest level is what prevents cancellation at that level.
3. Eigenvalues 150–180. The operators need commute only on the stable subspace. A generalised weight space escapes the given proper subspace. For a two by two Jordan block the ordinary eigenline itself could be that proper subspace.
4. MultiplicityOrbitalIntegral 160–170. The same-sign matrix units preserve each step. Moving the raising operator across the pairing gives the lowering operator. There is no need to presume stability under a global group action here. The compact average at 235 uses KernelFixes 99–114.

### B questioned A

1. Eigenvalues 471–500. The commuting families can have arbitrary size. Finite dimensionality belongs to the spaces and hence to the auxiliary subspace of a product of two endomorphism spaces.
2. MultiplicityOrbitalIntegral 516–531. The zero weight gives an alternant with coefficient one at the compact count vector. Factoring this alternant proves the denominator is a nonzero polynomial. Pointwise division still requires a separate nonvanishing check.
3. OpenOrbitIntegral 220–272. The fixed phase multiplies the coefficient. The averaging weight is the squared minor for the signed lowest type divided by its own squared norm. The all-positive norm appears later in the compact comparison.
4. FormalDegree 245–266 and 338–362. Opposite signs are separated by at least the gap. The cutoff comparison is strict. With signs (+,−), κ = (h,0), o = (0,1), h positive and multiplier one, the swapped term at level h has coefficient −1 in the full alternant and zero in the restricted one.

### Checks and limits

CharacterTest averages conjugations by signed permutations. Counting measure rescales the answer and the diagonal subgroup can leave distinct entries. DegreeTest proves the signed comparison for integer coefficients under both support hypotheses. A second untested pair defeats the conclusion if only the first support is covered. Neither model constructs the analytic representations or checks the full source project.

SpanningTheorem 99–107 uses the degree in the dimension bound of chapter 6. FillingData 351–354 invokes the degree half of the theorem. TraceComparison 581–602 uses the sum half and an even number of places. Only those last two call sites were inspected in their respective files, without coverage credit.

## Checkpoint 26 · What survives the trace comparison?

Each reader finished all nine files and froze a separate set of notes before reading the other account. Both checked the downstream calls and discussed the eight questions below. Nine wording edits, including a shared clarification of the identity form, are recorded in work/CP26-edits.json. The two SHA-256 digests use LF line endings.

- A, work/CP26-A.md, 181a7df14a1405360d4991c61ed77f467a11f867880b0988491becb4067d71ba
- B, work/CP26-B.md, 81dce8ae3df740b838b4fb21823aa7daa7c85343c8d242ceb5e1c21f5f9c29c1

### A questioned B

1. KernelBound 106–153, 337–341. Does finite mean finitely many elements? J is an open subgroup of the group at the finite places. Containing the identity gives positive volume. The final division uses a nonzero denominator and a finite numerator.
2. OrbitalUnfolding 96–130, 161–187. Does the numeral in U 1 imply rank one? It denotes the identity form in rank n. The finite frames are taken modulo the right action of its unitary group. For a realised label on V, the fibre recovers one rational isometry conjugacy class.
3. OrbitalUnfolding 552–585. Which signed weights can we integrate? The real weight has to be measurable with absolute value bounded by N(y)N(u). An arbitrarily negative value satisfies a one-sided upper bound. The absolute bound is essential.
4. Convergence 245–255, 338–342. Which places enter f? They are the infinite places. The exponent j = 4n³ gives fj = nd for d = 4fn², so the extra decay combines with Hᵈ to form (δⁿH)ᵈ.

### B questioned A

1. KernelBound 106–153. When do the closed bounds define neighbourhoods? The radius must be positive. The finite component uses the open subgroup described above.
2. IsotropicStabiliser 81–111, 164–172, 212–214. Which vectors must be orthogonal? Both Y and γY are perpendicular to X. No mutual orthogonality of Y and γY is needed.
3. TraceComparison 106–145, 212–213. Is the right increment bounded independently of the multiplier? The bound N(b) depends on b. The first two changes in the logarithm are directly controlled and the last is integrable by subtraction from the constant shift.
4. OrbitalUnfolding 358–395 and ReduciblePolynomials 153–184. The quotient has finite measure. The irreducible case bounds a sum of absolute values. Arbitrary selections use two dominated limits, one for the pointwise sum and one for the integrated selection after summing.

### Checks and limits

TraceFactors proves the rational two-by-two shear equation and shows why conjugating the identity cannot produce a nontrivial shear. TraceComparison checks a finite model of rotation and collapse. Three cyclic triples with unit shift and total weight three satisfy rotation alone. The code does not prove the required analytic bounds in those models.

The readers found no unresolved discrepancy in these exchanges. The class field theorem, local-to-global isometry and kernel estimates retain their original hypotheses. CuspidalComparison 97 and EqualMultiplicities 265 are previews with no coverage credit.

## Checkpoint 27 · How can equal traces count copies?

Each reader completed the same fourteen files independently and froze a separate draft. Both then reviewed the other draft against the source and exchanged four challenges each. Eleven wording changes in work/CP27-edits.json preserve the distinctions below. The SHA-256 digests use LF endings.

- A, work/CP27-A.md, 8343565dcc513afa16c74e7069bc6df66545c5803dee8fb91bf9a703eeddbc9f
- B, work/CP27-B.md, ef241decf4940ba2b29ef2a0e7d51bcbd764ac75b01ed27d6f50f3a6ba77675a

### A questioned B

1. LineDeterminant 184–198. Which image carries the scalar 1+c? It is the image of e. For e = diag(1,0) and c = 1 the matrix I+ce has full image and acts there by two different eigenvalues.
2. TestFunction 135–140, 174–189. Are repeated shears necessarily lifted alike? The input permits arbitrary choices for each matrix parameter. The proof chooses the shears once and multiplies them all by any integral invertible k, taking t to be its reduction. No regrouping of inconsistent lifts is required.
3. LineCount 265–288. Only the distinguished diagonal entry has a scalar product law. The complementary blocks multiply as matrices. Take both blocks equal to the two-coordinate swap. Each block has zero diagonal and their product is the identity.
4. EqualMultiplicities 267–293, 369–395. Matching every power of each separate coordinate misses the pairing. The two binary lists in MultiplicityTest have different product traces. A common algebra of tests allows one selector on the union of the principal spectra.

### B questioned A

1. LineCount 96–110, 271–307. A matrix with just one nonzero entry per column can have zero diagonal, as a swap does. Invertibility forces the distinguished entry to be nonzero when the rest of that entire row or column vanishes.
2. LineDeterminant 90–101. The maps ℓ ↦ μˡ are monoid homomorphisms into the complex numbers under multiplication. Zero is allowed. Its sequence (1,0,0,…) matters as soon as the identity test is present.
3. CuspidalComparison 102–110, OffPlace 124–148 and LineStabiliser 827–846. For each support point g there is some x with gᵥ in xJ. All right translates xk have the required simple zero. A single x for the entire support is unnecessary.
4. HeckeEigensystems 64–82. For the standard level K₀ and H trivial on the chosen set of places, the level J must satisfy K₀∩H ≤ J ≤ K₀. Merely containing J∩H is automatic and would give no invariance under the required factors.

### Checks and limits

LineTest proves the incidence identity for integer weights on the plane modulo three under the exact constancy needed on the chosen line. MultiplicityTest constructs a common selector on two lists of binary readings. Both give explicit counterexamples. Neither proves the local double coset description or the spectral and analytic inputs.

The two readers also checked the chapter text. Chapter 242 now states the full quantifiers on lifts. NormOfChain 130 uses the determinant and dimension transfers. SpanningTheorem 104 uses the dimension transfer. FitTwistsExist 339–354 uses occurrence of a joint eigensystem by contradiction. Inspected caller excerpts earn no new coverage. No unresolved disagreement remained in this exchange.

## Checkpoint 28 · Which representation serves all twists?

Each reader finished the same four complete files before comparing accounts. Eight clarifications are in work/CP28-edits.json. Frozen draft digests use LF endings.

- A, work/CP28-A.md, d8d8d62dacfa68a260cf599251a9e02c9950508abf21b1a48c32d0d6a355217c
- B, work/CP28-B.md, 894a3d043eb6372709956728d6d9d62363492c2f2b3a85b1e73212246cc04e99

### A questioned B

1. SelmerHypotheses 365–376. The length measures the crystalline Selmer module with divisible coefficients for some integral model in each sufficiently large ring.
2. RowsAndColumnsFromLabels 523–533. Arithmetic Frobenius acts by the q-power in the representation. The imported lemma takes its inverse and returns the positive rank power.
3. Lines 589–609 exclude pure ℓ-power torsion by checking all further powers. Nonidentity alone would be insufficient.
4. RowsFromEigensystems 547–555. The coefficient equality uses the definition even outside split places. Convergence uses attachment along the filter at g.

### B questioned A

1. SelmerHypotheses 533–575. The larger representation uses inverse charW. The smaller twist uses inverse u1Char.
2. AttachedRepresentations 691–704. The completing blocks have size |m|−|r| regardless of the ambient rank |n|.
3. RowsAndColumnsFromLabels 534–608. The global exponent j differs in role from the tame exponent one of the orbit witness. The determinant witness may differ too.
4. RowsFromEigensystems 509–522. Existence of attachment needs the standard eigenform. The second local conclusion requires sphericality at the place.

### Checks and limits

InertiaType verifies the cyclic orbit example and a collision. RowTrace verifies the first two coefficients and a failed normalisation. Both passed standalone Lean. Imported attachment, density and local compatibility remain inputs. FitTwistsExist 339–354 and 482–496 are previews. No unresolved disagreement remained.

## Checkpoint 29 · 32.11%

- A, work/CP29-A.md, fd64adc480fc0c04ca55151b6c1871128cb38640f681e8227ec715751bf095ae
- B, work/CP29-B.md, 6dc9e03c070b34cb4f6a890d7a9c2eb5c68e2342df02fabb5782fef60f6b7e20

A asked B to distinguish restrictions of global cocycles from the full local space in SelmerData 79–86. The excess subtracts the length of (O/a)ⁿ. AuxiliaryPrimes 270–282 and 364–377 excludes self-conjugate places of prime norm, allowing a correction on distinct conjugates while keeping all the required Frobenius readings. ClassSums 466–477 needs Artin surjectivity only onto the abelianization. RootsOfUnity 436–439 uses the possibly loose initial upper bound β for the sum, together with separate inequalities for each polynomial.

B asked A about Module.Finite in SelmerData 122–124 and MainSummands 334–336. It means finitely generated, which allows an infinite set. MainSummands 269–276 needs ζ²−1 to be a unit. For ζ = −1 over the 3-adic integers, (ζ−1)² is a unit while ζ²−1 is zero. RootsOfUnity 403–413 and 430–449 bounds the increase by at most one over all steps. Merely comparing totals permits (0,2) to become (2,0). The proof controls the sum above individual coefficient minima. ClassSums 331–337 multiplies by the complex conjugate. At z = 1 the modulus factor only drops from the valuation after applying coprimality in LValueSystems 286–294.

The published copies apply the exact changes in work/CP29-edits.json, including explicit wording about the identity character and absence of real places. ClassSumCheck models finite clipped valuations with a nonnegative base and positive power. TwistFamily tests diagonal selection under a common premise. Neither constructs a twist.

## Checkpoint 30 · 33.40%

- A, work/CP30-A.md, e7c0e6ec983a381b4ec1da99502f3b10759bb8e59452fa04698f8fb7f3dc2c09
- B, work/CP30-B.md, 0ad6c9cb0c18b7e644973c4309b2b4469cb80828c787d6b89617ce6a41e0169d

A challenged B on the residual kernel in SelmerRelations 134–144. Zero Frobenius values come from the kernel test on T outside S, with inertia handled separately. SplitPrimeReciprocity 653–657 tests vanishing on U. Mirror 322 needs the commutator on the left in [g,γ]·(γgγ⁻¹)=g. EvenClasses 104–111 distinguishes detection at all natural exponents from doubling on even classes at 0 < e < t.

B challenged A on SelmerLevels 346–348. The larger subgroup Q must still fix the mth roots of unity. In SplitPrimeReciprocity 371–378 inertia fixes the underlying unit before the argument applies to a root. At 575–613 the local contributions vanish by different arguments above the level and away from it. A unit value in Mirror 678–679 gives spanning only with the matrix span hypothesis of SelmerData 131–133 and 598–616. Both readers agreed on all eight corrections. Test every scalar multiple of each spanning vector because the character is only additive.

The frozen drafts and the exact edits in work/CP30-edits.json preserve the exchange. ReciprocityCheck proves the finite image argument with an explicit strict example. MirrorCheck proves cancellation under the two transformation laws and gives an alternating counterexample without surjectivity.

## Checkpoint 31 · 34.65%

- A, work/CP31-A.md, e506e7d727c2d61a276ce47288b3f20484879fdb4d0dc58afa8bfa1c2890f068
- B, work/CP31-B.md, 98598043df2fde536448b7774f8341e4c5a12797b3a2a328119cf6d96f4ffa3f

A challenged B on five points. SelmerModules 123–148 takes no quotient, but imposed relations can exclude coboundaries. Stickelberger 1–44 uses all nonzero algebraic numbers. In StickelbergerLine 477–503 the condition s₀ ≥ 1 matters. Without it s₀ = 0, β = 0, ρ = 2, M = N = 2 meet the other bounds with ρ above one. Untied 422–428 requires an extra Frobenius condition at nonzero slope. OneSystem 218–240 and 329–351 separates abelian groups and uses z(gh) = z(g) for h in a normal subgroup.

B challenged A on the abelian hypothesis without a size restriction in OneSystem 235–239, and on CoefficientInclusion 32–36 and 69–80, where rings of integers of finite extensions are infinite. Only a finite family of coordinates needs a common ring. Line 320–323 bounds the valuation of the constant coefficient, leaving the polynomial free to vary. SelmerModules 171–186 keeps the inertia condition at exponent zero while dropping parity. Both readers agreed. The exact changes, including refinements on primitive orders and normalization, are in work/CP31-edits.json.

MinorCheck tests a diagonal matrix where neither set of rows alone is sharp. PowerCheck assumes the preimages and joint estimate, then tests substitution and combines the two losses. The Jacobi family in the cyclotomic file is used separately in DerivativeCocycles. The group ring systems are inputs to GeneralTheorem.

## Checkpoint 32 · 35.81%

- A, work/CP32-A.md, 4d86c4fed98b4660c37f383eefadb7d736023a6d8c0dfc70d70492e51b0de36e
- B, work/CP32-B.md, 50db7f6e922301fe634902883e365487cddec514fe10727c5f8ec9be17af0185

A challenged B on TiedTraces 202–212. The intersection of the two kernels suffices because the pro-Iwahori subgroup reduces into it. AuxiliaryPrimeTie 177–186 invokes TiedTraces 684–718 at the reduced precision before transferring the plain logarithm. FittingBlock 301–307 imposes separate vanishing on each selected system even if f already vanishes, used at AuxiliaryPrimeTie 695–704. OnePrime 841–856 gives equality after reduction for the norm comparison, while 857–861 uses regularity for exact vanishing.

B challenged A on FittingBlock 75–76 and 94–98. Adding both X and 1 + X would add one, so every entry must have zero constant coefficient. KummerMaps 345–365 uses the modular cyclotomic kernel and 391–399 uses the exact ℓ-adic kernel in decomposition groups. TrianglePrimes 297–322 and 381–383 doubles readings for even classes unramified off ℓ. The later reciprocity argument allows extra ramification. KummerMaps 704–718 compares the two tame generator readings by a multiple in one direction only.

The readers resolved all eight questions. Exact edits are in work/CP32-edits.json. TieCheck models the quadratic weight shift with two orbit counterexamples. TriangleCheck tests the tail of the reciprocity sum, including failures if the factor of two or the vanishing of later terms is removed. These are separate from the class field inputs.

## Checkpoint 33 · 38.02%

- A, work/CP33-A.md, 202263f11763345fcbab041f0e0ae6af29be0fe2d21dae75707c017dfde9aa25
- B, work/CP33-B.md, ec0c1bd47a9cc0b0466cba48aa10ac6c6d45fcb23771fa2765595e1fa720edf6

A challenged B on seven points. LocalConditions 177–189 needs the open integer locus and a closed unit ball defined by the strict inequality in the ultrametric field. CrystallineDefect 51–55 adds the shift after choosing either weight. ReciprocityComponentBounds 299–346 specifies the subgroup and scaled character on which the local terms vanish. Lines 1153–1164 force divisibility of X in O after a congruence of floor sums. RibetMatrices 579–594 needs a tied row matching the retained coordinates. TraceRelations 536–557 charges failure of the linear relations, with actual reductions giving only one inclusion. DenominatorBound 83–91 uses the order of a residue.

B challenged A on six points. TateDualBound 57–62 needs an equivariant linear map into the quotient without requiring surjectivity. TraceRelations 536–557 splits the full length at the crystalline relations. Lines 605–612 give annihilation at g₀ by a character difference. Line 816 uses a filter above M. RibetElement 314–319 requires the trace conditions on the polynomial families. DenominatorBound 164–172 requires trace splitting and lattices throughout the selected set, with the Selmer estimate reserved for the distinguished system.

The readers resolved all thirteen questions. The published clarifications are in work/CP33-edits.json. Both readers checked the chapter draft. In particular chapter 307 now records the actual divisibility by 4d² in TateTwistCocycles 211–215 and chapter 310 shows both occurrences of the separation cost in RibetLemma 622–679.

RibetCheck proves an intertwining calculation and exhibits a reversal that gives (0,3) instead of zero. ProjectionCheck proves agreement in a coordinate model and gives a two-dimensional failure without orthogonality. Neither test certifies the general algebra, the Hecke input or the prose.

## Checkpoint 34 · 40.26%

- A, work/CP34-A.md, dd5a5df30e94469336def14813ad52d1c7c9e02a53d1b4fcf94444ac3fd0f37a
- B, work/CP34-B.md, 7ac0ec8498d70c32018f9d18b7129edde7e4a33154f2f7b0761af6c16d16be06

An interruption split each independent reading at a file boundary. A finished six files and a replacement finished eight. B finished eleven and a replacement finished three. Each stream covers all 10,594 physical lines. The two finishing readers froze the separate notes before reading both complete drafts and the chapter text. They resolved eleven questions, five from A and six from B, including follow-ups. The draft hashes above use LF. See work/CP34-edits.json for the changes in the published notes.

A asked which factorial bound was used. IntegralPowerSeries 249–256 is imported but the chart at CupOrthogonalityBounds 491–495 uses divisibility by a factorial. A checked the correction gy−y after restricting to the subgroup in CupProductBound 315–329, the cancellation of divisors in kisinLocAinf as distinct from the power argument in kisinLoc in ExponentLattices 350–389, and the intersection over letters at modulus p^κ before passing to κ+1 in CupProductBound 1064–1104. A also checked that LongGap 142–176 promises at least the stated gain with no converse.

B asked why zero is counted in TameCharts 265–283 and 396–415. It is a root at the multiplier 1, but only positive indices require descent. B checked both directions of the scaled comparison in FrameTheorem 700–730, and the additional hypothesis on every jump for the inclusion over A in HodgeExpansion 440–457. B independently challenged the factorial dependency, checked order one at level zero in ExponentLattices 250–260 and identified the Auerbach lemma used by HodgeExpansion 609 in MatrixNormBounds 38–80.

Both flagged the explanation in CupOrthogonalityBounds 118–120. At η = b both jumps can equal −b. Lines 121–128 still prove the inequality by splitting cases, as chapter 333 shows. CupCheck tests simplified scalar cochain identities. CutCheck tests the combinatorics of sparse cuts. Neither verifies the period rings, imported cohomology or this explanation.

## Checkpoint 35 · 42.61%

- A, work/CP35-A.md, 9c467df843e14effacd2bb2e813b8532b3dcce9e4dd2a8631de5a3c9f331574c
- B, work/CP35-B.md, a29ab45510a3325cdc906cfbee0ab09e29500a3ecf120cf90c577cc0d1695c61

Two independent readers each read all 11,600 physical lines of the same 18 files. They froze 376 and 382 contiguous ranges, read both drafts and all 22 chapters and resolved ten challenges, five each way. Hashes above use LF. The published changes are recorded in work/CP35-edits.json.

A challenged B on five deductions. Ainf 743–749 reduces τ modulo p before using its nonzero θ-image. Nonvanishing alone is insufficient, as p itself shows. The corrected series in KummerChartExistence 422–426 lifts v and becomes 1 when v = 1. KummerChartDeRham 190–197 first uses δ ∣ φᵃδ before evaluating, and lines 113–148 exclude the reverse derivative divisibility before using total divisibility when e > 1. Ainf 917–922 solves φc − ξⁿc = x in A_inf for every x and n.

B challenged A on five qualifications. PeriodMatrixBasis 80–91 requires n ≠ 0. With f the identity, p = 3, x = 4, v = 3 and n = 0, the omitted hypothesis would permit a conclusion that zero divides three. Both readings checked the normalization of the series at v = 1. The ranges in Charts 745–750 are finitely generated over the p-adic integers and can be infinite. Ainf 708–741 restricts the congruence to the closed unit ball. ArtinSchreierSequence 313–319 shows φ projects to the identity in Γ while it still acts by Frobenius on the Witt factor.

Chapter 355 now explains why lifting leading coefficients preserves equivariance. Their coordinates are fixed by the subgroup. Chapter 353 identifies where evaluation of mutually inverse series is used. ChartCheck verifies cancellation and exhibits a failure with zero divisors. RadiusCheck tests the factorial exponent recurrence and the next row identity under explicit arithmetic premises. Its counterexample uses artificial increments outside the valuation bound. These checks do not establish the period ring theorems or certify the explanation.

## Checkpoint 36 · 44.69%

- A, work/CP36-A.md, 5314ef8e380e3de5a86c54bf8583c342a4a33cb8051ea3e450a2af7f18545a4c
- B, work/CP36-B.md, 7aa2df98ff6505c3365cebf943274a6bf55dcd5a2136a22d24acfe22691a072f

Both readers covered the same 20 complete files before comparing their drafts and the chapter text. The hashes above use UTF-8 with LF endings. The two originals remain unchanged. The published versions apply the substitutions in work/CP36-edits.json. Both readers checked the following eleven challenges against the source.

### B asked A

1. Does a jump need a nonzero weight? CrystallineDuality 119–122 tests nonzero multiplicity. Weight zero can occur and must then be allowed.
2. Does finite mean finite cardinality? CrystallineDuality 261–264 passes finite generation over the p-adic integers through the coefficient ring to the lattice. Such a lattice can have infinitely many elements.
3. Must a cyclotomic action move the root? TameInertia 395–408 allows exponent ℓ⁰ and hence fixed points. The closed condition prescribes a power, including that case.
4. Can the subgroup index be cancelled on fractions? DualityInequality 100–117 makes the product of the index with s zero. That product is exactly the invariant after restriction. We never need s itself to vanish.
5. What is divisible in the unit calculation? KummerFiniteness 216–223 computes d(st) − d(s) − d(t) as ℓπ times the product d(s)d(t). This explains additivity after reduction.

### A asked B

1. Which powers reach Q? CartanMap 160–167 needs an ℓ-power for each element of P. An arbitrary positive power would allow an action of order prime to ℓ.
2. Will any split class generate? InvariantMap 109–145 needs a split class whose every annihilating integer is divisible by the subgroup index. The chosen fraction 1/h meets this requirement.
3. Is the root invariant? KummerCyclicClasses 356–360 requires na invariant with n nonzero and a continuous character modulo n. The displacement of a is the very quantity being paired.
4. Is the extension column zero near the identity? BlochKato 321–333 gives zero at the identity and arbitrarily small entries on sufficiently small neighborhoods. Only its reduction at a fixed precision then vanishes nearby. Both readers tightened their wording.
5. Does a scalar action force a jump to occur? CrystallineDuality 261–274 confines the support to a singleton. A zero module may have empty support.
6. Do the labels require more than taking a sum? GaloisRep/Main/Defs 99–104 includes invariance under the reduction kernel and nonvanishing of the weighted sum.

### Checking the argument across files

The guide follows the actual tuple of translated carries in KummerCyclicClasses 638–669. Its correction has sum zero, giving an invariant tuple with the desired norm. In chapter 370 the coordinate comparison gives an injection, sufficient for the upper bound. Chapter 377 now separates restriction of the pairing from inversion of the index on finite coefficients. Chapter 378 uses the auxiliary pair only through the numerical bound. The final comparison uses the original lattices.

TransferCheck.lean checks reflection of the crossed identity and the failure of cocycle lifting through reduction modulo two. DualCountCheck.lean checks the cleared arithmetic in the Tate formula and a two-element counterexample when the norm kernel is too large. These are standalone checks. Neither checks the period constructions or certifies this interpretation of the full proof.

## Checkpoint 37 · 46.73%

- A, work/CP37-A.md, 56ea9aaba90a13f639d63fa12019c42c5760f82d746a8c04f5b656411873a6bf
- B, work/CP37-B.md, 2f511068bf41593db19b446a341c5221c6f2fb702149becd8c400ee42636012e

Both readers finished the same 18 files independently. After freezing the drafts they read each other’s notes and the chapter draft. Each challenged five points and both checked the resolutions against the source. These hashes use LF endings, including the last blank line of B. The published changes in work/CP37-edits.json can be replayed against the drafts.

### A asked B

1. Does an algebraic Hecke character need a finite kernel? Local/ArtinMap 79–87 requires an open kernel on finite ideles. Finiteness of that kernel is a different constraint.
2. Why does the order image have full rank? SUnitsAndClassNumber 184–192 gives one nonzero multiple of every vector in the ambient integer lattice inside the image. Multiplying elements already in the image would prove nothing.
3. Why assume the base is nonzero? FrobeniusOrbits 42–48 distributes an integer power over a sum of exponents. With base zero the exponents 1 and −1 would give one on the left and zero on the right under totalized inversion.
4. Is the idele character itself symmetrized? Grunwald 273–293 and 316–318 define the idele character by exponentiating the original reading. The field comes from the kernel of the sum with the conjugate. Evaluating on a tuple times its conjugate connects them.
5. Where does the extra factor n come from? ExistenceTheorem 134–144 counts powers in the whole local multiplicative group. The valuation contributes a factor n in addition to the residue quotient and root count.

### B asked A

1. Can a bijection of infinite places alone force degree two? CMFields 38–60 compares multiplicities as well. The extension is totally complex, so the upper multiplicity is two and the lower real multiplicity one.
2. Is a split place automatically matched? CommutingHeckeFamilies 89–96 requires trivial local μ, unchanged residue size and free action on the places above it. The unique place in Grunwald 894–912 cannot move under an automorphism fixing the field below. Splitting there concerns complex conjugation.
3. Does the different have to be principal? Grunwald 589–599 selects a finite idele with the prescribed orders. This avoids needing one global generator.
4. Do the power conditions exclude powers elsewhere? ExistenceTheorem 58–64 imposes them on S only. The identity tuple satisfies them even though it is a power everywhere.
5. Which condition controls the finite character? Local/ArtinMap 79–91 includes openness independently of the formula on principal inputs. A added the explicit condition and clarified the power-index bound and the ambient unit in LocalFactors 337–368.

### Cross-checks of the explanation

The guide separates the conditional choice of the Artin map in Local/ArtinMap 129–149 from its existence proof in Global/ArtinMap 218–246. The overlap example in chapter 391 records a failed weakening encountered in the finite tests. A reading killed by two on the even subgroup modulo four may require order four to extend. Grunwald 140–147 uses the power rule on the original character before restriction. The finite test in chapter 392 uses three as a nonsquare modulo seven. Two, the first draft’s choice, is the square of three there.

ArtinLiftCheck.lean verifies the algebraic adjustment of a Frobenius representative and gives a missing-inertia counterexample. GlobalCharacterCheck.lean verifies that powers of one lift times central elements commute, and tests a noncyclic quotient on eight elements. Both are standalone checks. They leave the character separation, topology, analytic prime means and full project outside their scope. The IwahoriCompatibility link in chapter 398 is an uncredited preview.

## Checkpoint 38 · 48.75%

- A, work/CP38-A.md, e7aad4ba8645544e74d7e22aedbf0f68bbc2f62e593cc07b4f027277f1272e7a
- B, work/CP38-B.md, 6bfb2dabf290612ac923128e0e82f0d30374b01ab2b5e0126c6b0d241b5e10d3

Both readers read all 8,901 lines independently and recorded 308 and 301 intervals before comparison. The hashes use LF endings and preserve the last blank line in A. The published edits replay from work/CP38-edits.json.

### A asked B

1. Does the discrepancy itself have to be divisible by P? In GlobalRoot 577–591 and 735–750 use the identity matrix in dimension two with the two scalar inputs equal to one. X−1 vanishes on the matrix but P = (X−1)² only divides its square. After passing to a factor the target is reduced, so a nilpotent value vanishes.
2. Does eligibility put every source in the support of the finite sample? TwistedTraceIdentity 266–276 and 302–311 require nonzero function values. The weights are placed only at chosen representatives. Both notes now distinguish these conditions.
3. Does a lift of the residue group have to preserve multiplication? LocalFormTypes 314–333 and 354–377 use the fact that the error reduces to the identity and fixes the vector. Separability uses the injective character and disjoint roots. Unit values suffice for the determinant cancellation, and injectivity of the linear map reflects zero.
4. Which symmetry fixes the cyclic sum? At IwahoriEigenforms 113–124 it satisfies sσ(M) = M. Since M is invertible, ordinary σ-invariance would imply s = 1. B now gives the equation.
5. Could the order restriction be dropped? At IwahoriCompatibility 607–654 take rank three, F = I, T = −I, first label −1 and roots (2,1,−1). The last two slots alternate for every power, yet −2I differs from −4I. Transfer38 checks the scalar case and chapter 417 shows the alternation.

### B asked A

1. Does the supported multiplier e become zero? CongruenceLevelMatching 707–715 and 725–738 specialize a universal condition at zero independently of its use at e. A now separates them.
2. Must the chosen quotient have the prescribed norm for the containment test? TwistedTraceIdentity 632–639 and 882–889 require that norm for comparing test values. Containment only needs a contributing δ′ with norm γ. See A and chapter 403.
3. Does the final level pull back to the stabilizer everywhere? PrimeDegreeTransfer 490–492 and 581–586 intersect with the subgroup trivial on Z. The earlier auxiliary congruence condition is stronger. Chapter 402 now separates the stages.
4. Can the polynomial norm be evaluated before twisting? IwahoriEigenforms 317–329 and 393–409 distinguish twisting coefficients from twisting the matrix. With conjugation, diagonal entries 1 and 4, upper entry 3i and z = (X+2)/3, the two upper entries are 3i and i. A and chapter 409 give the precise hypotheses.
5. Does a functional eigenvalue imply a vector eigenvalue? With the standard pairing, g the first coordinate vector and H with rows (1,0) and (1,1), pairing g against Hy returns the first coordinate of y but Hg differs from g. IwahoriCompatibility 181–201 uses commutation with the adjoint and positivity. Chapter 413 explains this step.

The comparison also clarified the primitive root hypotheses, the determinant test in arbitrary matrix sizes, and the local symmetry acting through the first entry. OrbitTrace38 checks a finite version of the move count and a failure without agreement. The examples and the two independent readings do not verify the imported mathematics or certify the full proof.

## Checkpoint 39 · 49.87%

- A, work/CP39-A.md, d5b124240b9354bf526943ffa270ad54eee78742c8b8e8120de892c0c09dd804
- B, work/CP39-B.md, e42e1d5582eafb116cfdf61092a7f1034e11c653feab1ead32418a6f5df2f408

Both readers independently read all nine files and froze their notes before comparison. The 193 and 214 intervals each cover all 5,372 lines. These hashes use LF line endings. The published changes can be replayed from work/CP39-edits.json.

### A asked B

1. Does a dominant diagonal shrink every allowed entry strictly? ParahoricStructure 436–447 and 477–484 only need the valuation not to increase. Equal diagonal sizes allow equality.
2. Which direction of conjugation gives a small shear? SortedExponents 103–106 and 203–213 move the lower shear past the step to the right. Conjugation by the inverse step multiplies its parameter by π.
3. Do the block indices impose a strict order everywhere? SortedExponents 749 uses b(j) < b(i) to infer e(j) < e(i). Two indices in the same block need no such test.
4. Is unitarity needed to exchange two characters? SortedExponents 329–337 starts with a detecting exponent. Constructing one from a vector in 475–478 and 529–530 needs additional hypotheses. Sorting one already supplied does not use the pairing.
5. Which root is raised to an extension-field power? LiftingGreenCharacters 267–273 takes a base Frobenius image and applies an extension Frobenius power to reach the chosen representative. The order in B has been corrected.

### B asked A

1. What changes when the switch is enabled? LevelModulus 67–70 multiplies the ideal Mᶜ by Q. Addition would give a different modulus.
2. Which zeros survive the row operation? HermiteForm 119–122 needs the protected column to vanish at the pivot and all target rows, including the newly added row.
3. Why can the proof go back from a functional to a vector? SortedExponents 475–513 uses the invariant pairing in the forward direction. At 605–622 the sorted functional is nonzero on the finite-dimensional fixed space, where the commuting operators give a common eigenvector.
4. Which cycle acts on the vector? QuadraticRelation 343–347 defines the test using an inverse. Plugging in the inverse cycle therefore averages the forward cycle acting on y.
5. What field hypotheses are essential in the torus step? CosetDescent 707–719 retains the degree condition and the specified algebra map. An algebraically closed target is unnecessary in this formulation.

Both readers also checked the new chapters. The published edition clarifies the shifted exceptional residue, the original positions exchanged after a permutation, the conjugated Hall weights and the two conjugation conditions on roots. The edit record includes wording fixes from the readers’ own checks, including the distinction between finite cardinality and finite dimension.

Backward39 checks the final implication assuming the recurrence and gives a zero-root counterexample. Swap39 checks the extension from the kernel, the tied correction equation and the failure when freed. The finite matrix tests include noncommuting S and T. Neither reader identified a source defect in this batch. These checks do not verify the imported results or the overall proof.

## Checkpoint 40 · 50.98%

- A, work/CP40-A.md, 1857ea0fa155ef2237dcd8cfe1ad8bac97540240f2c07f208a0873c6e2e12ac7
- B, work/CP40-B.md, 06c173bfc2216771cebd593dbd533353fe64ae0e229246dbf76e3bf1bcdc20c4

The two independent drafts cover the same eight files and 5,374 physical lines in 204 and 215 intervals. After both drafts were frozen, both readers read the two ledgers and chapters 435–448, exchanged eleven challenges directly and checked the disputed passages against the source. The published notes include the corrections in work/CP40-edits.json. No source disagreement remained.

### B challenged A

1. HallAlgebra 720–732 and 986–997 require a space of dimension zero. A zero operator on a positive dimensional space would still have that dimension.
2. TameActions 469–477 builds a witness Z(i) to the identity I + mZ(i) by recursion. Describing the witness as a quotient assumed unjustified division by m.
3. TauFunctions 160–164 allows u = 0 in I + u lᵀ. The perturbation can have rank zero.
4. TauFunctions 411–428 needs z^Q = z with Q = q^(deg P). Replacing this by fixation under the ground field Frobenius would be too restrictive.
5. ShintaniLift 145–151 and 254–268 also use full residue degree and local triviality of the character. A unique place alone would allow ramification.

### A challenged B

1. MatrixPolynomials 84–91 spans the row space by evaluation vectors as the point varies. Multilinearity then extends vanishing to the identity.
2. CuspidalFunctions 178–194 needs both the first coordinate and the second coordinate of a projection to build the conjugating map.
3. CuspidalFunctions 277–286 obtains charpoly(g) dividing P raised to dim V by composing the characteristic polynomial of the nilpotent P(g).
4. LabelCompatibility 460–462 preserves the exponent bound exactly. The residue size changes while the level falls.
5. CharacterTheory 539–546 expands the conjugate-linear first slot, conjugating its coefficients.
6. HallAlgebra 519–533 kills the block average. Individual summands can survive.

Reader B also clarified the dimension of the quotient, the affine correction and the base polynomial of the induction. Both readers flagged the root assumption at level one in LabelCompatibility 289–314. The guide makes it explicit, distinguishes the two local characters and explains why a witness at factorial level is necessary.

Hall40.lean checks endpoint arithmetic after the vanishing assumption. Label40.lean checks extraction of fixed conclusions and the empty-premise counterexample. These models do not establish the subspace formula, local compatibility, the prose interpretation or the Riemann hypothesis.

## Checkpoint 41 · 52.32%

- A, work/CP41-A.md, 8b872b72410207bc5d2c75f12cc8081c2b7d9b0d6bbb03ee6d456746e9fc6b5e
- B, work/CP41-B.md, 58daf89a82236d9e12a7288527498275806712b19d8bcd4668ba9464dccf79e4

Each reader covered 6,154 lines of the same ten files before exchange, in 233 and 249 intervals. Both readers then read both complete drafts and chapters 449–466. Each issued six challenges directly to the other. They checked all twelve against the source. No source dispute remained. The frozen drafts are unchanged and work/CP41-edits.json records the exact publication changes.

### A challenged B

1. KillingPolynomials 95–104 uses monicity as well as injectivity to descend divisibility. Entrywise injectivity suffices for the evaluation.
2. KillingPolynomials 231–248 discards only a particular coefficient of the quadratic term. A repeated variable cannot contribute to the squarefree product.
3. CuspidalTypes 205–208 chooses a detecting transvection for each proper nonzero idempotent. The witness may change with the idempotent.
4. WeightCongruence 187–196 uses norm at most one to preserve the error ball. An arbitrary bound would not ensure this.
5. SeedRepresentation 519–521 specifies the OccursInWeight parameter. The statement does not identify it with a cohomology degree.
6. QuadraticStep 27–28 puts one difference in the prime and requires coprimality with its conjugate. Both differences could not lie in that proper prime.

### B challenged A

1. CuspidalTypes 184–189 and 209–211 show the additive character kills the trace at the deeper level. The trace itself may be nonzero.
2. CuspidalTypes 259–269 raises the ideal to a power. This gives at least the requested depths.
3. CuspidalTypes 425–429 picks one embedding per witness. It can carry a whole multiset of jumps.
4. SeedRepresentation 584–588 needs the precise splitting and discriminant condition below the place, in addition to avoiding the exceptional sets.
5. SeedRepresentation 856–858 uses prime norm to get splitting before using the Hecke polynomial.
6. WeightCongruence 337–338 and 389–391 require the continuous target to factor through the specified matrix input.

The readers also refined the sharp vector support, the split Hecke hypothesis, the local uniformiser statement and the character weights. The guide distinguishes the central twist at index j, monic cancellation by the Gauss norm, cancellation of disjoint character families and the separate Bézout argument on local actions.

Seed41.lean checks the diagonal-unit contradiction assuming the block equations. Rank41.lean checks the multiplicity argument assuming constituentwise equality, with a counterexample when the lists overlap. These standalone deductions do not verify geometric realisation, the theta formula, trace-limit theorems, the prose or the complete project.

## Checkpoint 42 · 54.55%

- A, work/CP42-A.md, 04618fc119415571af7b21f3a1388dc226d0d5a9f5bf1546e547d6b93c53f658
- B, work/CP42-B.md, 341144bce5f86a5b07f934afed8b9cba973a206782ebc07d9eab9e61436123fe

Both readers read the same 18 files in full before exchanging their drafts. They checked both drafts and the chapter text against the relevant proof bodies. The records above retain the original readings. The published notes apply the exact replacements in work/CP42-edits.json. Neither reader claimed a flaw in the upstream theorem from these corrections.

### Six questions A put to B

1. Which object stays complete? AdicCompletion 166–171 keeps the algebra R as an S-module by matching the image of the principal ideal. This does not infer completeness of the base.
2. Which determinant is a unit? TensorChains 63–83 replaces column j of the identity with v where v(j) is a unit. The field count uses a finite field.
3. What does “root” mean here? Characters 692–705 needs a near one with a^f = ν(φ) for residue degree f. This does not prescribe the multiplicative order of a.
4. Why can a scalar coordinate be discarded? SemisimpleRepresentations 473–487 assumes xρ(g)x = 0 for all g. Substitute the identity to obtain a square-zero scalar. The matrix projections require semiprimeness.
5. Must c divide q−1? TaylorWiles 76–83, 115–117 and 502–506 use independent parameters. The auxiliary modulus ℓ^ν divides q−1. The stabilizer orders divide c. Chapter 487 and both published readings now keep them separate.
6. Which way do points move? Etale/Basic 962–978 and 990–1000 projects from the square-zero extension to the base. A tangent polynomial lift needs its own witness.

### Seven questions B put to A

1. What is finite in the lifting argument? AdicCompletion 580–598 bounds the index set of the basis. Lifting uses completeness of S and separation of M.
2. What is finite about the monoid algebra? GaloisCovers 153–164 uses finite generation as a ℤ-module, from the finite monoid.
3. What becomes trivial on inertia? Characters 637–661 controls ν on the preimage of an open subgroup. The inertia group itself need not disappear.
4. Does the chosen root have order f? Both readers independently raised this ambiguity in Characters 692–698 and agreed on the power equation above.
5. Which space is invariant? TaylorWiles 660–683 uses the ambient local group algebra and pro-p Iwahori invariants. TiedTraces 662–665 supplies the prior image condition.
6. Does the same m occur in both divisibility assumptions? Both readers caught this issue. TaylorWiles 502–506 instantiates the two structures differently. The norm in AuxiliaryPrimeTie 308–325 costs c even if division by c is unavailable.
7. What family must be finite? TraceLimit 498–510 permits a finite stage index I or common jumps across stages and summands. Finitely many terms per stage alone cannot bound a varying range.

### Checks on the explanation

The transfer of product readings in 469 chooses all precisions before varying the operator. Chapter 475 explains why finite subsets of a countable dense family suffice. Chapter 481 now places the congruence in the period tensor module N (CrystallineLimit 502–521, 680–705). In 482 the samples can be group algebra sums. In 483 injectivity gives the fixed target required by 477. TraceLimit 12–45 states the scope of the period theory. It uses Bmax and leaves its comparison to Bcris outside this development.

Trace42.lean checks a scaled Newton recurrence over integers and exhibits a failure without the scaling. Limit42.lean tests separation on diagonal matrices and a nonzero invisible upper triangular direction. Both were run with Lean 4.35.0. Finite computations separately test the trace pairing, projection counts, integral congruences and orbit sums. These checks cannot certify the full project, the imported comparisons or the interpretation of the proof.

## Checkpoint 43 · 56.84%

- A, work/CP43-A.md, 3c89635a740a958cd5b2a32ac5a8c81c576a8bbf8ff0866150f3f79e3e93c9f3
- B, work/CP43-B.md, 5eb45380adf9f5c679658a7880dba0a05b36d2d495f0327d01da2004a597c6f4

The two readers independently read the same 16 files. Both drafts were frozen before review of the other reader and the proposed chapter text. The hashes above refer to the original drafts. The published clarifications are recorded as exact replacements in work/CP43-edits.json.

Each reader challenged eight claims in the other draft and checked the replies against the source. The following are corrections to our reading.

- HeckeData 173–201 and 444–461 distinguish inert primes from inertia and impose regularity before the sign test.
- PELDataExistence 406–451 uses the padded norm power and dual group order. Safety keeps both invertible at the chosen place.
- HeckeNeighbours 579–590 and 681–705 scale the Picard class by the Frobenius power. The two kernel conditions have different directions. TowerExistence 218–242 retains the same isomorphism after a level translation.
- MarkedDefiniteSums 748–829 permutes all classes and compares the irreducible part with finite supports on both sides. WeightOccurs 159–182, 330–352, 564–583 and 684–710 distinguish the conjugate root, the negative scalar powers and the single extra mark. Nilpotence follows from universal nullity and contradicts survival.
- EichlerShimura 193–219 cancels the twisted images of the point. Eigenspace 132–215 needs equivariance of the quotient maps but only scalar equations for maps factoring through them. In 375–409 the numerator is an algebraic integer. In 535–560 pullback is injective. Lines 689–769 separate safe places above ℓ from those away from ℓ.
- The guide now distinguishes the finite label field and the geometric residue field, explains doubling in the lattice count and retains the safety condition on the jump conclusion.

Neighbours43 checks a plane over the two-element field and failures with visible directions or omitted weights. Weight43 checks the left-multiple argument on integral two by two matrices, assuming the trace implication. Neither check verifies the geometric premises.

## Checkpoint 44 · 59.12%

- A, work/CP44-A.md, 66caa612185309b8a8c34b035c97cffac212cd689e8f3ee793f197f0bd29f6f5
- B, work/CP44-B.md, 216ba19f1325c7775697dd321e868ec855bc1d7ac8a2e7e0ef80ed44f7c369a5

Both readers independently covered all 11,133 lines of the same 17 files, recording 382 and 383 ranges. After freezing their drafts each read both drafts and the proposed chapters. They exchanged 15 challenges and resolved them against the source. The published wording changes, including follow-up clarifications, are in work/CP44-edits.json. The hashes above identify the original drafts.

### A challenged B

1. AppellHumbertData 156–163 requires full symmetry for complex linearity in the first slot.
2. At 367–374 the comparison of forms also uses symmetry of both real parts.
3. ThetaGroup 419–437 gives a sum with image in the seed span. It multiplies the seed by the subgroup order. An idempotent would require normalization.
4. NormalGeneration 187–206 divides complex evaluations chosen at maximal valuation. The valuation sizes alone cannot furnish the complex scalar.
5. FlatClosure 82–85 uses the integer square root in the rank formula.
6. PELThetaTori 183–189 imposes containment at two places and a precise coprimality with a product ideal.
7. ThetaFamilyRigidity 299–305 uses a common profinite unit. Both labels in the degree m comparison must be killed by m.

### B challenged A

1. DimensionFormula 414–425 swaps the two tuples before using the displaced argument b−a.
2. GaussSums 226–241 gives a character transformation law even for the zero sum.
3. PELThetaTori 123–126 characterizes membership in the dual torsion by an equivalence.
4. At 732–739 the integral pairing initially carries the factor 2τ+1.
5. At 183–189 the precise ideal and second place conditions matter in both readings.
6. ThetaFamilyRigidity 371–375 and TangentCoordinates 120–126 allow the outer product to have zero image.
7. ThetaGroup 449–471 needs constancy on the source. The scalar can depend on the sign and the index.
8. Uniformisation/AppellHumbert 59–70 and 136–160 adjusts the local logarithm by the negative quadratic term. The degree two coefficient of the solution is set to zero.

### Cross-checks and limits

Both readers caught a missing correction in the draft doubling equation in chapter 518. Chapter 527 now starts with relations valid in both the comparison and special fibres. The cofactor contradiction comes before the use of joint detection. Chapter 535 spells out the zero-section argument in Pairings 368–387. Unrestricted descent of equality of line bundle classes would be too strong.

Lean 4.35.0 checks a two-sided recurrence for the adjoint identity and the use of injectivity when commuting a translation power. Counterexamples isolate the lost assumptions. The finite tests use mod 7 phases on nine labels, cyclic groups of orders 1 through 40 and mod 5 evaluation matrices. These checks leave the analytic, geometric and arithmetic premises open. In particular the full multiplicative norm argument is outside this batch.

## Checkpoint 45 · 60.21%

- A, work/CP45-A.md, b4ead04111cc0aea36c9670fc06418f5e5619add7580a10c5613d71b8027c101
- B, work/CP45-B.md, 3fac9e6a14ff028d982b00b5adbb0a6c11b5e50add73f069393affe73a9976d9

The requested one-point stop ends after all eight Lib/General/Geometry files. Each reader covered 5,278 physical lines in 170 contiguous ranges. They froze their drafts before reading one another’s full drafts and the chapter text, then exchanged seven challenges each way. Both checked the replies against the pinned source. Exact wording changes are recorded in work/CP45-edits.json.

### Questions from A to B

1. Why does the closed lift exist? Reducedness turns vanishing of the pulled ideal on dense points into exact vanishing (DenseComplexPoints 44–53).
2. Which points above a dense base are needed? GeometricPoints 92–105 assumes the family contains all complex points above the selected base points.
3. Where must transitions agree? LineBundles 896–899 uses the entire first chart for that refinement criterion.
4. What does equality mean? ProjectiveSpace 362–371 and 642–647 require a linear system and use equality of pulled charts and transitions.
5. Can the generic coordinate be zero? SerreTheorem 340–349 takes exponent one then. Otherwise the original field value maps to a unit.
6. What supports the minimal polynomial step? SmoothnessCriterion 33–47 uses an integrally closed domain embedded in a domain through the quotient.
7. Does one piece cover each ring-valued point? EtaleCharts 925–930 and 1007–1010 give local coverage.

### Questions from B to A

1. Which hypotheses allow coordinate matching? DenseComplexPoints 157–182 has reduced source, matching base, finite common indices, a linear system and a projective embedding.
2. What is a closed class? EtaleCharts 919–955 requires zero and the middle/last equivalence in a short exact sequence whose first term belongs. The test ranges over unit-coordinate charts of any dimension.
3. Which action fixes the components? GeometricPoints 267–285 uses translation by a multiple of a rational point and separately uses surjectivity of multiplication.
4. What is assumed for the product? GeometricPoints 462–471 needs the reduced locally Noetherian base, reduced sources, flatness, local finite type and the specified density and separation hypotheses.
5. Is subtraction enough? PointsOfProperSchemes 499–509 also assumes the given map is additive.
6. Does separation itself glue maps? ProjectiveSpace 481–496 uses it for compatibility and then applies gluing.
7. Which dimension is bounded? SmoothnessCriterion 165–174 states a finrank inequality. This does not assert a cardinal dimension bound on arbitrary infinite modules.

### Verification and limits

The guide follows the two interfaces that matter for chapters 493 and 494. SerreTheorem proves eventual spanning. IntegralModel/UniversalFamily 432–477 and 487–526 supplies the extra trace step. SmoothnessCriterion takes the tangent bound as an input, as seen in ThetaModuli/UniversalFamily 481–493. Neither the theta model extension nor the deformation bound is credited in this reading.

Standalone Lean 4.35.0 tests check reciprocal factors on overlaps, the zero convention for unused slots, and cancellation of an invertible witness for chart equality. The counterexamples show which implications can fail when assumptions are removed. The checks assume the geometric input and do not replay the complete library.

## Checkpoint 46 · 62.47%

- A, work/CP46-A.md, 8ca4acd4350e38097ccf0903731de56b2a08889e4481e650fac2c3f40c7f5373
- B, work/CP46-B.md, a12de0afd5c336209bc3b1bff6e3abb29293db495c0facfda368eb6c9f9d183b

Both readers independently covered all 10,118 physical lines of the same fourteen files, A in 325 ranges and B in 320. Both read the two frozen drafts and chapters 549–572. They exchanged seven challenges each and checked the resolutions against the source. The frozen notes retain the original wording. CP46-edits.json records the corrections for the published versions.

### B asked A

1. In MultiplicativeNorm 352–359, membership of cz in the dual still needs a step. The action of d is trivial there modulo L and d(cz) lies in L.
2. In RiemannRelation 248–254, testing r times each period gives an equality of dual lattices.
3. In BallModel 685–699, the real parts form a convex combination with weight t² along rays. This proves star convexity about zero.
4. In ModelExists 221–245, a nonzero finitely generated lattice image would force integrality of 1/2 over ℤ.
5. In ArcExtension 263–270, injectivity preserves a nonzero function. It need not be nonzero at each point.
6. In FamilyFromPoints 307–317, the surjectivity step concerns positive natural multiples.
7. In TangentBound 493–514, base change sends lifts to lifts. A functorial choice of one lift would be stronger.

### A asked B

1. In MultiplicativeNorm 200–203 the phase pairs da with d applied to the representative of a d-kernel class.
2. At 470–485 the ordinary value equals the twice-shifted value minus the discrepancy involving the phase minus one.
3. At 352–353 both drafts now include the separate implication from dual to lattice membership.
4. In RiemannRelation 306–320 the exponential at the torsion lift has 2r-th power one.
5. In TangentCount 452–455 the linear functional on multiples τⁱb reads the residue of b. No canonical splitting is needed.
6. In GrothendieckSymbol 366–389 the column replacement kills one decomposable wedge scaled by a multiple of a denominator entry. Summation covers the ideal.
7. In Kunneth 55–65 and 125–143 the construction uses a tensor product of the two base algebras.

The chapter review clarified the two factorizations in TangentBound 539–581, the excluded linear term and nonzero parameter in TangentCount 475–487, and why the ordinary matrix is the identity in FixedPointFormula 641–677 and 750–775. In Kunneth 310–341 the construction uses bases even though applying the statement needs no chosen basis. The readers agreed on the corrections. The independence used in WoodsHole 239–244 remains a separate input.

Norm46 checks the final order inference with an example at error factor one. Tangent46 checks the second application using a square-zero error and an example where only the cube vanishes. Both ran with Lean 4.35.0. These checks do not certify the prose or replay the development.

## Checkpoint 47 · 64.81%

- A, work/CP47-A.md, 0ca4378adebba5a51cf0efacba4857b603cf2983be8ef8fe811c7d507ff2dfa1
- B, work/CP47-B.md, 8e1c8972a72d0a7060e42038ec56fec1be3ba1c24e2fd0ccc72295901e8cf2be

Two independent readings covered the same 16 files including all proof bodies, 11,347 physical lines per reader. A recorded 355 ranges and B recorded 345. Both read the two frozen drafts and chapters 573–598. They challenged seven points each and checked the resolutions against the source. work/CP47-edits.json preserves the substitutions for the published notes, including the clarification about κ in both sets.

### B asked A

1. BijectiveComparisons 357–370 requires the zero objects and assumes membership of the kernel before comparing the middle and quotient objects.
2. FilteredLimits 247–259 uses both nilpotence and idempotence to get actual zero before passing to a later stage.
3. RelativeChains 253–283 uses density of permuted pairs to kill kernel differences locally and density of the image to kill cokernel generators.
4. PerfectLine 192–210 retracts a true-disc generator lifted from t to ∗−t. The false disc and unlifted generators go to ∗.
5. NoetherNormalization 291–323 gets integrality from the common-zero condition. The elimination choice needs f(a)a₀ nonzero.
6. ProjectiveNonvanishing 898–915 uses the free-chain product isomorphism together with injectivity of restriction to pairs before cancelling η.
7. LinearIndependence 55–65 and 273 embeds the coordinate ring into a field via κ. This yields the domain condition on the ring.

### A asked B

1. DepthVanishing 205–226 localizes coefficients already inverted at f. Density then gives a zero relative target.
2. RelativeChains 385–400 and 431–462 distinguishes detection through d from gluing at d. Density is needed after adjoining the excluded locus.
3. TorsionTheories 138–165 covers the source and then its kernel. Flat quotients keep the chosen sequences exact under tensoring.
4. ChernClass 654–660 and 850–857 trivializes the cocycle where the first coordinate is a unit, excluding [0:1] on nontrivial rings.
5. TiltedLineFormula 443–455 gives a lift under the stated equations. The detection and surjectivity conclusions use an exact functor and acyclicity of the transformed cokernel.
6. ProjectiveNonvanishing 753–764 handles a zero tail as the standard point before using the two polynomial families.
7. LinearIndependence 340–355 uses injectivity from the base field into any nontrivial comparison algebra. The target need not itself be a field.

The chapter review also corrected the base point called at_inf to [1:1] (ChernClass 692–695), explained the choice of a whole good fibre by a constant coefficient (LinearIndependence 182–205), and distinguished the positive torus twist from its inverse. The two-disc proof of the tilted line formula and the generic-coefficient proof of injectivity are separate applications. Detection for locally constant coefficients invokes proper base change at TiltedLineFormula 362–380. This remains a separate reading.

Line47 tests the integer factor and the inductive implication with the product and comparison hypotheses supplied. A zero multiplicity example shows why that premise matters. Points47 proves exclusion of a finite combination under the separating pullback hypotheses. Its counterexample shows that survival of the chosen term alone is insufficient. Both passed on Lean 4.35.0. The checks do not construct the geometric maps or certify the complete project.

## Checkpoint 48 · 67.02%

- A, work/CP48-A.md, c25a822065fefdd09405ddd9da6a952de768befb8512a68b665ce4c4d46e15ac
- B, work/CP48-B.md, 3635e8e832ea0d4b10ea722edf27481792308397fbab6d4da364eda7ffffd27b

Each reader covered all 10,482 physical lines of the 17 files including proof bodies. A recorded 330 ranges and B recorded 318. After freezing their drafts, both read each other’s notes and chapters 599–621. They checked the following challenges against the source. The original drafts are preserved. CP48-edits.json records the changes in the published notes.

### Questions from A to B

1. Does a test point have to preserve precisely the same coincidences? ProperFunctors 848–889 allows extra equalities. The diagonal ideals help construct the relatively affine cover.
2. Why is the quadratic correction available? LineCharts 482–506 excludes a(a−1) in the ideal because it becomes a unit on the overlap. Apply the alternative with r=cdjϖ.
3. How can an assertion for admissible elements prove locality? SubringSplitting 185–205 first applies it to ρ with ρ(ρ−1)=r in the ideal. This solves the correction equation for each r and makes all elements admissible.
4. What makes the extension to a product of fields legitimate? PlaceSpace 393–416 checks that the relevant denominators survive in L, then pulls a valuation ring back through a residue-field embedding.
5. Which maps preserve the class? AlmostDescent 797–823 uses the nonzero composite to keep it visible in the valuation ring V. The kernel contained in p♭V keeps it visible after passage to the quotient.
6. Is equality of images sufficient for excision? GoodPairs 215–231 tests equality of classes in the relative quotient within the equal-image fibre product.
7. Where does the inverse at the η index come from? ConstantLineFormula 74–97 identifies two images on the double line using the extra slice identity. Injectivity then recovers that coordinate.

### Questions from B to A

1. What decreases in polynomial reduction? MultivariatePolynomials 142–180 lowers the cost of α in the ψ term while γ increases. Only the remainder strictly lowers the combined bound.
2. Is division by a power required? Completion 90–110 adds a shifted solution to a finite weighted prefix. The terms telescope using the composite equal to multiplication by that power.
3. Does a Frobenius identity imply flatness here? PerfectAlgebras 494–516 gets flatness from étaleness. The two composites supply prime surjectivity and the computation on the tensor product respectively.
4. Which module is annihilated? AlmostDescent 7–21 assumes p♭N=0. The maximal ideal is another tensor factor.
5. Is reduction onto? EllAdicCohomology 169–186 uses the whole target for indexing but only needs the section law on the image.
6. Is the formula a retraction on H(N)? LineIntegration 684–773 gives pullback from H(N/ℓ). Surjectivity suffices for finiteness. Injectivity of comparison needs the connecting class correction. Both readers caught the stronger claim in the early draft of chapter 613. The published text and example now distinguish lifts from their common image.
7. What if two roots differ? GoodPairs 693–712 either inverts f(x) to kill both classes or derives local agreement of the roots using the displacement and association. Chapters 613–614 now also spell out the two nested opens.

Fibre48 verifies a correction of a pair under stabilization and gives an integer counterexample at the first power. Compare48 checks the nonvanishing argument and a projection counterexample to using surjectivity alone. Both passed on Lean 4.35.0. The finite tests and these standalone lemmas leave the geometry as premises. This study reads the test-ring cohomology used in the source. No full-project replay or identification with another cohomology construction is claimed.

## Checkpoint 49 · 68.08%

- A, work/CP49-A.md, c3003696ee3ba071328b77a80345c730df3fe1028d8b980dcabfb8d113a16b2b
- B, work/CP49-B.md, b20d5a7b16c429b0b3c903630f1f9437cf028fb1ebdefabd721039e26cef4ede

Two independent readings covered the same 5,361 lines in ten files including proof bodies. A recorded 170 ranges and B recorded 171. After freezing the drafts, both read both drafts and the chapters. They resolved ten challenges against the source. The published notes incorporate the changes recorded in work/CP49-edits.json.

### Questions from A to B

1. Is the second diagram chase the converse of the first? LongExactSequences 237–258 has a separate lifting premise cx=g′y and uses injectivity at the next degree.
2. Does one idempotent work at every precision? PeriodCoefficients 572–598 chooses e for each n. The required divisibility holds for every n, so separatedness kills the image of r.
3. Which scalars are fixed? GaloisWeight 79–106 and 175–181 fixes E pointwise. Describing the old displacement in the twisted coordinates uses χ(g⁻¹).
4. Must W be charted? PeriodMap 276–289 and 319–335 needs the inverse of J only on Y. W is proper. The semilinearity of Θ is stated for algebraic scalars through the section ε.
5. Can one operator identity prove the fixed point assertion? DividedPowerEnvelope 428–441 and 503–578 uses q=pηc on nonzero columns. A second identity decomposes qvx. If this is fixed, injectivity of (γ−1)S forces Gx=0.

### Questions from B to A

1. Is agreement of kernels enough to transfer reduction? Periods 61–77 first uses that q is onto to write the target as qx.
2. Which part of pair restriction produces ξ? Map 680–711 uses surjectivity in degree q+h. Injectivity later detects equality.
3. Where is the minus sign obtained? PeriodMap 319–364 uses the character law for the exponent, semilinearity to transport the scalar and injectivity of J to recover equality.
4. Is the monoid of shifts all endomorphisms? ToricTower 92–100 defines a homomorphism into the endomorphisms. Different shifts need not be distinct.
5. Why can 1−f(e) be cancelled? PeriodCoefficients 572–598 puts f(e) in the ideal generated by p, inside the Jacobson radical. Hence the complementary factor is a unit.

The chapter revisions retain the surjectivity assumption on B in the four lemma, distinguish the two signs in the product rule and spell out the scalar field of Θ. Chapter 634 separates the geometric series explanation from the formal completeness argument. Weight49 checks the inverse sign in an exponent model. Period49 checks the two cancellations, with a counterexample for each missing injection. Both passed in Lean 4.35.0. These checks assume the geometric identities and leave the full development unverified.

## Checkpoint 50 · 69.24%

- A, work/CP50-A.md, 457027e351f667d8e3852cd322f14735fb7ca4576491810e40fd0eeca5124a07
- B, work/CP50-B.md, 58b89f203bc4b35285b1cce08e9662f3a179a4d98b6dd2ecfa636e91944185ed

The two readers independently covered all 5,575 lines of the nine files including proof bodies. A recorded 174 ranges and B recorded 180. Both read both frozen drafts and the new chapters, challenged five statements each and checked the resolutions against the source. Changes to published notes are in work/CP50-edits.json.

### Questions from A to B

1. Must the coefficient map be an embedding? ComparisonMap 1044–1049 defines the map x ↦ 1 ⊗ x without asserting injectivity there.
2. Why does divisibility in S imply flatness? ComparisonMap 1203–1207 also uses regularity of p in Amax. The resulting torsion-free module is flat over this discrete valuation ring.
3. How does the chosen factor vanish? CrystallineFrobenius 273–283 gives divisibility after multiplying by the selected idempotent. The target map kills the divisor and inverts the idempotent.
4. Which hypotheses move with the place? DerivativeCocycles 539–548 needs the conditions on the powers at every place above q. The inertia and Frobenius conditions are at the specified place.
5. Which polynomial is evaluated? BaseChange/Defs 161–184 uses the twisted product in the norm condition and the supported polynomial itself for the candidate. Splitting requires an element of the level satisfying two support equations.

### Questions from B to A

1. Does the kernel itself admit divided powers? ComparisonMap 977–980 puts its image under k in the target divided power ideal.
2. Which size bound is assumed? ComparisonMap 1171–1195 distinguishes the finite rank argument over S from finite generation over Bmax in each degree.
3. Where is divisibility total? CrystallineFrobenius 97–109 takes ideals in the source ring and compares their images in each valuation domain separately.
4. Which character calculation uses complex numbers? Voronoi 287–315 gives the character-vector identity over the coefficient ring. The determinant proof excludes a complex left kernel using nonvanishing and orthogonality.
5. Is every local character value being prescribed? DerivativeCocycles 114–115 asks for a natural number prime to ℓ as the cyclotomic character value.

The revised guide explains the passage to the action using two induced copies in ComparisonMap 778–802. It separates the power used to define the coefficient map from the one fixing the residue field. Eigenspace 746 uses the empty relation to get crystallinity. Its polynomial helper at 674 uses actual maps. The input at 743–761 connects both uses.

Crystal50 checks iteration of divisibility reflection and the failure of cancellation in a target with torsion. Frobenius50 tests the ordered valuation argument and gives a two-component counterexample. These standalone Lean 4.35.0 models assume the surrounding geometry. They do not certify the chapter explanations or the complete proof.

## Checkpoint 51 · 70.65%

- A, work/CP51-A.md, 3197cb6768c83b3d585f9a5b5769eca2fb9118af198f9358309a21bfe1cbbde1
- B, work/CP51-B.md, d34516b342e2e92a17cba6d55c1efe440d92047c683853f86bcd90bf2e015982

Each reader covered 6,925 lines independently. The ten challenges below were resolved against the pinned files. The seven revisions for each reader are in work/CP51-edits.json.

### B asked A

1. Does a chosen preimage automatically give the expansion? Basic 247–249 and 332–358 allow both rank orders and require an expansion witness for reconstruction.
2. How does an annihilator turn into a kernel vector? TensorModel 307–317 uses polynomial vanishing over the infinite field and injectivity of basis combination to get Fᵀc=0.
3. Which columns can be missing? NormBound 229–243 and 273 exclude the entire unshifted group at positive heights through p.
4. What is cleared and what is charged? IntegralMap 291–307 and 493 leave t₀² in the new row and feed a shifted height function to NormBound 319–350. The trimmed target supplies the hook.
5. Is transport by inverse or transpose? Dual 494–504 uses congruence JFJᵀ. The inverse enters separately.

### A asked B

1. Where is rank compatibility used? Basic 629–642 preserves weight under substitution. SchurMatrix 418–427 identifies a witnessed expansion and 512–524 gives it under FitsRanks.
2. Can the top cofactor vanish? MinorBasis 211–228 gives sign +1. The determinant itself can be zero.
3. Is an infinite subset enough? WeylKernel 193–214 uses a domain and a free target. In ℤ×ℤ the polynomial (0,1)X vanishes on the infinite subset ℤ×{0}.
4. Why does γ change index? NormBound 174 and 305 work with the smaller heights. IntegralMap 493 substitutes h ↦ γ(h+1), matching NormBound 459 and 489–499.
5. Is the boundary always excluded? Dual 719–735 uses FitsRanks for the ultrametric bound. HasColumnsBelow further excludes the boundary when the ranks strictly increase.

Both readers caught the distinction between saturation and testing the projection on integer evaluations in LeadingRows 456–468. Chapters 654 and 658 now follow the projection. Chapter 661 uses the same finite combination for both tests. Minor51 and Branch51 isolate two implications and give counterexamples when a premise is dropped. They do not replay these files.

## Checkpoint 52 · 72.89%

- A, work/CP52-A.md, 7b6e4f968fe7e0a67101d45c094edf820f1ddf31fedc6d62940dbeeedd3742ec
- B, work/CP52-B.md, d68cdf7c0295d4155ef27ea5eda241d952a2266d4190515e0d8f0484aa97389d

The two independent drafts cover 11,199 lines each in 369 and 312 ranges. Both readers compared the drafts and the guide after freezing. Each checked the replies against the pinned source. The eight edits for A and six for B in work/CP52-edits.json include three additional clarifications from A. Two questions overlapped in the independent challenges.

### B asked A

1. Which test is constant in the scaling argument? IwasawaUnfolding 353–375 tests J f for every measurable f. A distinguishing J f is positive and finite everywhere, so β(x) can be multiplied by J f(x₀)/J f(x).
2. What exactly is complementary support? ComponentsAndBlockSums 155–160 takes the complement after closing S under conjugation. This is equivalent to being trivial on S.
3. Which matrix is unitriangular? FiniteVolume 483–491 forces u(i,j)=0 when xᵢ≤xⱼ. The matrix I+uᵀ then has determinant one.
4. Does the splitting equation alone identify the complement? Cuspidality 131–136 and 307–338 use XᴴJY=0 for one inclusion. Applying Ye+bXᴴJ=I to the kernel supplies the other.
5. Where is the index? AutomorphicAsAlgebraic 355–367 leaves the full reciprocal 1/(d·[K₀:K]) after clearing d. The pairing calculation at 407–411 restores both factors.

### A asked B

1. Does a nonconstant test f by itself allow the ratio? IwasawaUnfolding 353–375 requires variation of J f. Both drafts now distinguish the test from its transformed function.
2. Is the representation finite? AutomorphicForms/Basic 409–423 gives a subrepresentation under the finite adelic group. Finite dimension for fixed kernel and level uses the separate proof in Cuspidality 875–911.
3. What regularity does convolution give? RealConvolution 338–364 obtains continuity with bounded measurable input, an integrable kernel and an open right level. Automorphy also uses rational left invariance.
4. Is this the converse of cuspidality? Cuspidality 619–650 first supplies mean vanishing for forms. It then bounds any cuspidal function with the specified level, strict minimum and oscillation control.
5. Which constants are in the denominator? AutomorphicAsAlgebraic 355–366 divides by the product of the dimension and standard level index. The block average in BlockPeriods 145–206 has a separately chosen scalar.

Chapters 673 and 683 now state the fallback in the Cayley chart and the rank and gap assumptions. Chapters 685–686 distinguish the padded square matrices from their ranks and the scaled oscillation from the raw difference. Chapters 688–689 separate the Hecke hypotheses from the conjugated representation used to identify the block average. The period scalar precedes all the finite tests and can vanish.

Quotient52 checks a diagonal action on two bits and gives incompatible totals without invariance. Period52 checks proportionality of an averaged row and a counterexample with trivial actions. Independent finite tests also compare a direct average with the weighted class formula. These tests do not establish the general analytic or arithmetic inputs.

## Checkpoint 53 · 75.12%

- A, work/CP53-A.md, 8058eba9cdce51eb80f0e0c619509c8c0cf0ceb2010a2f16212779eeecfe5060
- B, work/CP53-B.md, 6189820975ce93e1a4d4037ee2b729e867b31a527e1bde5280982b1384cbf110

Each reader worked independently through all 22 files and froze a complete draft before reading the other draft. A recorded 316 ranges and B recorded 288. Both checked the questions below against the pinned sources. Published wording changes are in work/CP53-edits.json.

### A asked B

1. Does any skew unit give the trace construction? WittTheorem 178–190 uses a unit of the form z−star z and a self-adjoint target c. In characteristic two, the identity involution admits skew units but the difference always vanishes.
2. Does repeated halving give a strict bound? MeanValueAndTaylor 68–80 applies the rule to the absolute supremum. The conclusion allows equality, as the constant function c illustrates.
3. Is compatibility automatic for every frequency? FourierTransforms 60–63 and 215–233 impose compatibility separately. Cancelling a coefficient forces it only if that coefficient is nonzero.
4. Does increasing the floor cutoff eventually constrain every entry? FloorGroups 189–202 and 249–252 retain the row versus column level test when n<l. Only the other restriction drops out.
5. Where do the positivity and finiteness in Schur’s inequality enter? SchurBound 550–577 takes a real value d at the identity and proves nonnegativity by self-convolution. IdempotentKernel 213 excludes zero. The last input z need only be integrable. Its square integral may be infinite.

### B asked A

1. Is there division by frequency at zero? FourierTransforms 254–263, 316 and 330–341 use the total inverse in the direction vector. The shifted multiplier still has norm at least one there.
2. Which invariance and dilation are needed? CuspKernel 274–277 and 328–339 use the scale-one subgroup. The concrete small representatives need isotropic columns and a Hermitian involution. The scale has modulus different from one.
3. Which real coordinates translate under the group law? UnipotentHaarMeasure 198–232 uses imaginary entries on dual diagonals. The right factor need not preserve the prescribed subgroup.
4. Does taking inverses keep the order of the floor decomposition? FloorMeasures 399–449 gives u⁻¹=γν, hence u=ν⁻¹γ⁻¹. Appending on the right recovers the increasing order.
5. What follows from Bessel symmetry inside a weighted integral? SchurBound 643–670 proves equality of norms for arbitrary weight and measure using a common isometry. This alone cannot supply scalar equivariance for the earlier Schur estimate.

Chapter 697 now distinguishes the halving illustration from the supremum argument. Chapter 712 follows the image-length proof in PackingAndSobolev 119–153. The standalone checks model cancellation of injective iterates and cancellation of positive mass. They do not certify the analytic estimates or the full project.

## Checkpoint 54 · 76.50%

- A, work/CP54-A.md, 66273280ff9ac1ece4ab3b35636ebe6af9f2c4cb99938ba220be0a253626a5b4
- B, work/CP54-B.md, 093757836f1d9eeefa39c4b6a0e024f793979beef01faf599b12e6ae76f511a4

Both readers independently covered the same 6,513 physical lines of twelve files. A froze 217 consecutive ranges and B froze 195. The exchange began after both drafts were frozen. The published clarifications are recorded in work/CP54-edits.json.

### A asked B

1. Are the triangular pairings alone enough to bound the orbit length? Basic 550–554 requires M≥1 and a continuation of the moved frame bounded by M through index 2ϱ. The pairing with a partner survives subtraction of earlier columns.
2. Does nonnegative squared radius suffice for the target Gram identity? MeanValue 463–469 also requires invertible Z. At Z=0 the matrix product is zero regardless of the prescribed target.
3. What limits the derivative along a path? SobolevBound 187–214 uses P≥8, cell control at the current point, a speed bound P²/4 and a right factor of norm at most P²⁰. A bound on the factor alone leaves speed unrestricted.
4. Is the coefficient vector rescaled? FillingData 358–361 evaluates the coefficient at the identity to prove that the supplied vector already has norm one. Chapter 717 scales the resulting function separately.

### B asked A

1. Are both blocks diagonal Gram blocks? GramSection 492–519 uses a self-pairing block that negates the last row and a cross-pairing block that selects the earlier rows. These have distinct roles.
2. Does the length limit apply to every word hypothesis? SobolevBound 399–403 limits only the squared integral estimate to length 2n². The derivative rule, measurability and norm invariance apply throughout the family.
3. Does bounded measurability suffice to differentiate the weighted integral? SobolevBound 521–532 also requires continuity, the curve rule, positive radius and integrability of every weight in the recursion.
4. Does continuity imply absolute convergence? LargeFunction 554–559 obtains almost everywhere strong measurability from continuity. A separate finite norm estimate supplies integrability.

### Checks and boundaries

The new Lean models check the exponent budget and a finite sum version of the tail bound, and the two fixers after Witt transport. Rank 99 with f=1 fails the exponent inequality. Fixing just the first frame fails even on two points. The study checker tests 6,561 small complex matrices, all compatible three-point permutations and 2,200 exponent comparisons. The imported RealBandLimits theorem and the subsequent application in RemainingTerms/Size are outside this batch.

## Checkpoint 55 · 77.75%

- A, work/CP55-A.md, be8be82ea88798d2cdc40a02b659bda11fa599c114a417e270c86e7164055b0b
- B, work/CP55-B.md, de84263be1151a73e127720f536bbb431590b977f7865411ab1a3030341738bf

Two independent readings of all 5,611 lines were frozen before comparison. A covered 203 consecutive ranges and B covered 186. The exchange resolved four questions each way. Exact adjustments to the published notes are in work/CP55-edits.json.

### A asked B

1. Does changing the dual normalization only change a sign? Lengths 348–366 uses a dual coordinate of one. A general coordinate d would return star(d)c. For d=2 the correction overshoots. The separate star operation on a head preserves its inverse prefix bounds at 425–428.
2. Can the floor modulus always be read as a rank? Levels 261–262 truncates natural subtraction at zero. The integer part is k+1+2 max(ϱ−l−1,0). Lengths 173–182 gives the higher-floor interpretation for l<ϱ.
3. Is the compact factor assumed to have total mass at most one in the abstract setting? Levels 95–100 and Correlations 264–298 require only the mass of h for which some u puts uhc in the box. The induction uses almost sure support on the higher floor group.
4. Which part of the last chart is inverted? RealBandLimits 193–202 maps cellDensity dc by c ↦ cellChart(c)⁻¹, then convolves with the compact group measure. The density is left unchanged.

### B asked A

1. Which level restrictions preserve congruence? Lengths 269–293 needs l≤j and l≤ϱ for the partial triangular action. The lower unipotent action has its own statement on vectors orthogonal below l.
2. Which factors can be cancelled in the quotient comparison? Levels 775–813 uses measurable nonnegative left-invariant tests. The auxiliary average is positive everywhere and finite almost everywhere for each complementary measure.
3. Does depth require the same minimizing vector in both frames? RealPlaceGauge 1193–1201 and 1229–1251 takes an infimum over normalized dual classes. The lifts can differ. Strict inequalities allow approximation without an attained minimum.
4. Does equality at the prefix cutoff already force vanishing? RealShells 262–285 excludes strict excess only. Activity would give the upper bound at the original radius. A separate gauge supplies the head condition for the zero gain argument.

### Checks and limits

Gauge55 models the lost coordinate in two integer hyperbolic planes. Band55 tests why a least index and the lower threshold are needed for shell exclusion. The independent checker also tests 15,625 coordinate corrections, 87,381 qualifying shell exclusions, geometric sums and the bottom error bound. The two models leave the analytic and imported frame arguments open. The later use of the pairing bound in RemainingTerms/Size is outside this reading.

## Checkpoint 56 · 78.80%

- A, work/CP56-A.md, 13476cdb107afd2a7eeaf836b0de2ced13f089c346fc153c55f7896d9e127d58
- B, work/CP56-B.md, 0f9d28c61d19688e514d754f50bed0804d7a71251c633df5be58f37c74c3d3e3

Both readers independently covered the six complete files, 4,408 lines each. The 168 and 172 ranges were frozen before the exchange. The eight clarifications below are applied in work/CP56-edits.json. Line numbers refer to New/Spanning/Frames.

### Questions from B to A

1. Does QuadricVolumes 507–516 call the head estimate twice? A corrected the count. One application gives both the scalar bound and a column bound at size 10n. Together they give size 20n.
2. Is a deep direction part of being active? A separated Densities 137–148 into two predicates. Nonvanishing and two nearness conditions define activity. HasDeepVector adds the existential test separately for each active point.
3. What does the general descent assume about the successor? A made the support of the residual measure and the almost everywhere identity for the scaled integrand explicit at Densities 522–535. RealBandLimits 201 uses the last group measure. The earlier chart gives the character identity used at 685.
4. Are the two frequencies identified by the same condition? A narrowed Gains 476 to character agreement on the specified box and distinguished the exact unit identity at 955. Only p needs to be adapted for these pointwise estimates. OneFrame 705–725 uses q when integrating.

### Questions from A to B

1. Which head power enters the common product? B corrected Densities 130–133 to use inverse p entries inside the floor moduli. OneFrame 674–689 cancels the powers of p, leaving the inverse modulus of the q prefix product.
2. Must the level have modulus one? B corrected OneFrame 529–536. It is the product of frequency and scale that equals one. The top case uses unit point mass and a bound on the remaining near measure.
3. What exactly shifts? B distinguished the shift of the scaled vector from the transformed coefficient in QuadricPlancherel 381–405. The coefficient is −λ star(u), with modulus |λu|. Gains 685 simplifies the modulus. The section phase follows separately at 862–870 and 908–917.
4. Which version is used on shells? B confirmed that Shells 163–164 and RealShells 559–567 call Gains 370 directly. The first uses σ=τ² and the latter the square of the nonnegative conversion of the inverse threshold. The wrapper in Gains 413 is unnecessary at these sites.

### Checks and limits

Depth56 verifies the prefix and suffix implication conditionally and exhibits what fails without the gauge transfer. Gain56 tests twist and scale on units modulo five and eight. Distinct units modulo eight can have a nonunit inverse difference. This finite ring example tests a logical distinction and makes no claim that such a ring meets the analytic hypotheses. The additional enumeration in work/check-study.cjs finds 174 of 343 triples of nonempty witness sets on three floors with no common witness. It also tests a finite substitution with a parity character and the signed scale identity on 5,045 unit pairs. Neither finite tests nor the two small Lean proofs certify the analytic estimates, the guide or the full project.

## Checkpoint 57 · 80.20%

- A, work/CP57-A.md, 4ac5563a70aa9f1824fd5a985f4c17accbadfb1866a67b0b3556b5c11a58f0a8
- B, work/CP57-B.md, d00b919d7144b0e0dea18d9a8e557c1ee30381952fcbb4b49a2effb14848db50

Both readers independently covered 5,913 lines across all eight remaining files in New/Spanning/Frames. The 244 and 254 ranges were frozen before either reader examined the other draft. The replacements in work/CP57-edits.json preserve the originals and make the clarifications below in the published notes. The linked excerpts from MainTerm give context only.

### Questions from B to A

1. Is the top mass of the integral group automatically one? StandardLevel 379–445 bounds it below by the volume of the integral units. Restricting to those units for that estimate differs from using almost every ambient scalar for the orbit formula. The stabilizer normalization is separate. The existence statement at 442 supplies ordinary lattice data. The large data used later at parameter m+1 have extra hypotheses.
2. Do two heads and nearness alone suffice to force depth? FiniteDepth 483–520 also uses a nonzero pairing, the self-conjugate integral scale, j≤ϱ and control of the inverse level if j is nonzero. The enlarged scale α^(10n)C accounts for all the tail witnesses.
3. Does the intermediate group characterize the simultaneous fixers? FixedLines 831–895 only requires their projected images to belong to Z. The residual block uses the whole integral group and contributes one. Each selected conjugate block supplies its gain once.
4. Why is a piecewise choice of a unit legitimate? TopFloor 368–382 uses openness of the ambient units to construct a local section. Lines 540–591 use almost everywhere agreement to transfer the sphere integral. No continuity of unitOrOne is required.

### Questions from A to B

1. Which scalar is the last entry? In StandardLevel 62–97 and TopFloor 478–490 it is the pairing with z. The standard coefficient of z is −t/N, and the lattice coordinate can differ. The separate chart in StandardLevel 401–405 has its own coordinate convention.
2. Is the conjugation integral an average with probability mass? BesselVector 195–197, 359–380 and 562–575 use unnormalized Haar measure. There are finitely many level classes in Z. This does not make Z finite. The integral on the level subgroup contributes μ(Z)²μ(K(g)).
3. Can Q be chosen freely? FiniteShells 666–673 imposes a uniform upper bound on the moduli of integral ambient units with nonintegral inverses. FixedLines 349–355 obtains it from containment of cR in the nonunits. Q≥2 alone would not suffice.
4. How does the section act? TopFloor 379–391 uses σ(x)=ℓ⁻¹E(ℓx)ℓ, which gives ℓσ(x)x=z. Lines 426–454 only need local lifts on the compact image supporting the pairing. The argument does not require transitivity on the entire quadric.

### Checks and limits

The revised guide distinguishes the shared coordinate extracted in BesselVector 241–260 from the disjoint classes in TopFloor 220–285. A claim about cancellation in the converse direction was removed. The proof of upper positivity is independent of the fixed-vector mass estimate. FiniteSieveSystem 280–330 uses the same subgroup and mass ratio for both.

Level57 checks the visible column condition and the failure when it can be changed. Top57 assumes the quotient and translated-mass laws in a finite model, proves the separated bound and exhibits overcounting without separation. The study checker tests 37,044 triangular corrections, 16 product boxes, 2,550 invertible matrices and a scalar sphere identity. Among 2,401 choices of two real two-component integer rows with entries from −3 to 3, mixing the first and second Gram rows produces 208 negative contractions against (1,−1). This illustrates the need for a common measure in the positivity proof. It is not a counterexample to the formal theorem. The full Lean project was not rebuilt.

## Checkpoint 58 · 81.20%

- A, work/CP58-A.md, 5b802f7344aff21d84a7ea8143d744efd687fb346b947fe008e4f61c83510ecd
- B, work/CP58-B.md, 9cf944c553b02cfc3cecde5cb1bf182b5fda6663a65667049428f3422467aaa5

Both readers finished the same seven complete files before exchanging challenges. Each draft covers 4,543 lines, including the proof bodies. The frozen drafts contain 209 and 196 ranges. The published notes apply the changes in work/CP58-edits.json.

### A challenged B

1. Which hypotheses hold only at the sample points? GlobalSieve 422–424 needs integrability and nonnegativity everywhere, with lower semicontinuity at the images of V. Lines 1146–1147 require integrality **outside** T for the entries, inverses and inverse level.
2. Does conjugation negate the character value? FillingLevel 515–521 negates the scaled argument. The value becomes its reciprocal. At input zero both values are one. B corrected a sign error and A clarified the same distinction.
3. Does unfolding manufacture matching coordinates? GlobalToLocal 925–940 assumes a match. SiegelTopBound 574–578 uses membership of the projection in Z to choose one. The reduced-image count enters the measure calculation at 278–281.
4. What prevents collisions and what volume identity follows? At fixed orbit point, SiegelTopBound 681–699 uses pos(x) pos(x′)⁻¹ ∈ L to identify the pairs. Reduction labels are injective within each pair. Lines 922–928 use the cover bound B/D ≤ μ_H(L) μ(L)² #Z.Cosets. Equality would be stronger than the proof needs.

### B challenged A

1. Which restriction is open and what is bounded? GlobalSieve 361 uses the off-T integrality condition on a neighborhood. Line 833 bounds an inverse scale before including the embedded frequency.
2. What makes the character trivial on a trace? Both readers checked the skew multiplier and the product of inverse values at FillingLevel 517–521.
3. Which translations count? GlobalToLocal 643–646 treats every pair giving block membership, including zero amplitude. At 761–769 the relevant class is that of the projected conjugate by the class representative.
4. Which size and positivity assumptions are actually used? SiegelTopBound 434–446 uses degree for the ideal zeta bound and rank for the Gauss estimate. At 525–535 a finite union of compact supports suffices for the step extension. Taking the positive part works before matrix positivity, which is used later at the common last entry.

Both readers accepted these resolutions. The guide also separates the zero convention in KloostermanSum 57–63 from the summation proof in GlobalToLocal 647–652. Link58 tests how two injections compose and how a collision arises without separation. Sieve58 tests Fourier support and a one-sided inequality on a four-element group. The finite examples do not prove the analytic estimates. EnergyEstimate is a preview only.

## Checkpoint 59 · 82.39%

- A, work/CP59-A.md, 01ac8dceece60a3799bbac8a073b3f7a0b851a4ea4a8ce1196b8512bad649837
- B, work/CP59-B.md, fd99005b32f6ffa636c51af333a3763d1e7982b12136c991f01ebf25b11f301f

Each reader covered 5,320 physical lines in the same eight whole files before comparison. A recorded 262 ranges and B recorded 273. The published notes incorporate the corrections in work/CP59-edits.json. The frozen files preserve the original wording.

### A challenged B

1. Does one representative per orbit give equality with the sum of sizes? Size 385–409 and 497–551 select an eligible representative in the larger orbit when available. The weighted sum identity is exact. Including all near representatives for the smaller groups gives an upper bound. The left and right class representatives can differ.
2. Must last entries be distinct? EnergyEstimate 485–507 and 519–548 permit repeated last entries. Each tuple contributes a square on the left, with one density sum on the right per last entry. Lines 587–615 use the same subgroup and mass ratio in both inequalities. The fixed-vector gain applies directly to the finite bottom. Lines 310–332 separately bound the error. The coefficient multiplying the sieve bound is nonnegative and the cancelled square is strictly positive.
3. Is the complement empty? SquareExpansion 327–344 and 529–547 give emptiness only for the agreeing extra terms outside the subgroup under the exclusion of nonidentity integral norm-one scalars from E. The other stable sum vanishes by character disagreement. The preview in Climbing 549–591 shows why the twisting translations can depend on the term.
4. Which character occurs in the trace? Moments 275–282 and 751–774 read the inverse block, giving ψ(t). The comparison at 776–821 takes the finite datum as given. The integral at 823–884 uses surjectivity. Lines 991–1022 choose global lifts, obtain a filling datum under Weil data and cancel a positive volume.

### B challenged A

1. How does the product give a bound on Q? EnergyEstimate 208 and 230–232 bound Qᶠ from below by one. Recovering Q≥1 uses Q≥0 and f>0. The absorption at 314–331 also uses the rank, number of selected places, dimension and moment comparisons.
2. How does the orbit estimate handle the tail? Size 497–551 uses a preferred representative in the larger orbit. Each nonnegative tail summand is bounded by the full tail, and that bound fits the allowance for that representative. This does not assert equality after enlarging the indexing set.
3. Which coordinate is the input? SquareExpansion 434–456 fixes output class c and uses input class c′. A had reversed the role of c′. The adjoint in 489–510 and conjugate linearity in the first slot in Moments 305–332 determine the matrix orientation.
4. Where is positive type assumed? MomentBounds 330–339 and 385 restrict the ambient function and vectors to the subgroup. Lines 477–497 require an unused place. In the all-places case 129–144 and 207–245 give one label per place and a meeting lower bound p₀ᶠ. SquareExpansion 594–607 and 653–667 use both labels for agreement on an entire factor.

All eight challenges were resolved by both readers. Minor59 checks the character filter on binary matrices and the strict counting inequality at zero. Loss59 checks the addition of two assumed loss bounds and the distinction between an additive budget and a relative guarantee on each line. Neither verifies the analytic inputs. Chapters 800 and 804 use different consequences of the near-subgroup bound and return to SpanningTheorem 339–363.

## Checkpoint 60 · 83.50%

- A, work/CP60-A.md, 0050ce645474969240dce46c7b948706124cc6da0afdc7cecc867d0e9f10d10b
- B, work/CP60-B.md, 1df08f724e38a0f9b5f215e3067a13aff392b7ac2451188355080dfc65ba0223

A and B independently covered all 5,093 physical lines in the six files, with 263 and 266 ranges respectively. They froze these drafts before exchanging challenges. The published notes apply work/CP60-edits.json.

### A challenged B

1. Must M be prime? CutoffIntegral 27–29 and ReducedPoints 375 use a nonzero product of two level primes. Treating the product itself as prime was incorrect.
2. Does a single entry change independently? ReducedPoints 489–518 distinguishes the elementary multiplier from its effect on later diagonals. The corner term in chapter 806 illustrates the difference.
3. What is integrable for each label? AmplitudeSums 719–732 and 775–792 give the weighted kernel section for each label of the block. This alone gives no integrability of a bare cutoff on the entire space.
4. Does the span calculation already give a direct sum? TermStructure 546–559 uses containment and realization of tails with final slot zero. Disjointness needs the later argument at 631–670 and 687–704. For arbitrary matrices use the last-coordinate description of the image span.

### B challenged A

1. What is reduced uniquely? ReducedPoints 575–581, 591–598 and 617–631 put strict upper entries in the representative domain. A lift of the correcting triangle can vary by the frame fixer. Different lifts may produce distinct reduced points.
2. Which assumptions apply on the support? Packing 450–455, 475–478 and 490–496 require global injectivity of the class and term together. Length, cutoff domination and difference constraints concern the support at fixed reduction. AmplitudeSums 98–110 separates a finite total from a finite number of summands.
3. Does the witness act on the original quotient? Climbing 549–575 and 605–628 first change to stabilizer weights. UnfoldingInStages 362–395 allows a separate twist for each label without assuming normalization of its stabilizer. The zero conclusion for the original presentation concerns the sum.
4. Is zero discriminant enough? TermStructure 397–413 uses cell rank or agreement as well. One normalized occurrence gives a common vector at 869–873. Persistence from zero gives equal spans at 874–879. The converse for terms outside the stable set assumes agreement at 885–891.

Both readers resolved all eight questions. Weight60 tests normalization on each orbit and invariance. Twist60 separates a choice for each term from a single choice for every term. The measure argument and the later orbit estimates are outside these two standalone Lean models. The guide returns to SquareExpansion 519–547 in chapter 820.

## Checkpoint 61 · 84.66%

- A, work/CP61-A.md, f0417ce7701a879811284250645756dc9b2924ee2d179d9d132703afa8bb1f7b
- B, work/CP61-B.md, 9a5c0e368cdcfa4336d4e451aecc70c6b87ab7ad5562fd9b2a95a9dd7301fe12

Each reader independently covered all 5,242 physical lines in the same eight files. A and B each made 238 ranges, with different partitions. Both drafts were frozen before the exchange. The published notes incorporate work/CP61-edits.json.

### A challenged B

1. Which lift coordinates must be integral? BorderedDeterminant 203–207 allows arbitrary adelic coefficients on the rational columns orthogonal to both isotropic frames. Integrality is required of the combination in class coordinates, with the prescribed link image.
2. Which end of the motion is in the box? SchurTest 37–61 and SchurOrbit 52–84, 97–109 and 489–495 put the source class c′ cutoff at p⁻¹y and the target class c cutoff at y. The right fixer drops out of the frame image. A nonzero Schur weight alone gives the box at the source.
3. Why is the power of the row index k? SchurOrbit 317–332 and 421–455 takes the conjugate transposes of the k rows after applying the lattice left inverse Q to the change D. There is no independent residue for z.
4. Which minor has product at least one? SchurOrbit 735–741 uses the block condition for integrality and cell rank for nonvanishing. This bounds the product P before normalization. At top rank the square root of the normalized minor is P/Nᶠ.

### B challenged A

1. Does invertibility prove the index inequality? BorderedDeterminant 77–86 and 99–102 uses the nonzero determinant and invertible changes to meet the unit hypothesis of a separately assumed bound. Squaring uses nonnegativity.
2. Which matrix is normalized? OneRealPlace 428–447 distinguishes selected products from the result after multiplying by the inverse subframe block. Lines 947–956 use the Gram matrix for the entire moving block of i columns and separate off the fixed final column.
3. Does a given lattice shift identify a term? SchurOrbit 496–526 only puts frame differences in a space of isotropic combinations. Packing bounds the weight over all labels above one point. Chapter 829 uses the full column lattice, including shifts outside the realized set.
4. Does either estimate alone bound the other branch? SchurOrbit 956–977 needs the minor comparison to switch gauges. BorderedDeterminant 768–778 forces top rank when the discriminant wins. OrbitSize 368–390 requires discriminant norm at least one for the pairing product. Lines 115–134 additionally use nearness for the tail. Size 483–551 and 654–704 assemble the complementary estimate.

Both readers resolved the eight questions. Gauge61 checks the conditional maximum identity after clearing the index denominator and exhibits a failure outside the hypotheses. Trace61 checks the parity deduction once the squared modulus is known to be integral. Neither verifies the imported integral estimates. Chapters 834–835 prepare the later count. Chapter 836 returns the two orbit bounds to the ordered pairs of chapter 794.

## Checkpoint 62 · 86.93%

- A, work/CP62-A.md, 128385061dcc5ebfffd3cffba18541b401be4fed9e2125418454b3d9fc60c861
- B, work/CP62-B.md, 2a0db1ec494461fcbfa0721ed0c14d2ec858f44858c70284c6be75642b058009

Both readers independently covered the same 10,532 physical lines in 17 whole files. A recorded 411 ranges and B recorded 410. They froze both readings before exchanging the following challenges. The published versions apply three A edits and six B edits from work/CP62-edits.json.

### A challenged B

1. Is M prime? Setup 61–62, 89–107 and 161 define M=p₀p₁ and state the reduction criterion. Gain 240–243 and 352–355 use nonvanishing. B corrected three statements about primality.
2. Which indices disappear into the gauge? LinkLattice 401–424, 441–490 and 775–842 give divisibility for the product of the two row indices and torsion. The gauge absorbs the row indices. The squared torsion remains.
3. Does one residue suffice? FramesOverLattice 265–274, 335–336, 427–447 and 502–512 use Mδ for the complement coordinates, then Mδδ̄ for the moved isotropic rows. The shared vectors are fixed exactly. Both readers clarified the padded matrix with determinant δ.
4. Which π is tested? Setup 63–64 names S.piN as π. LatticesOfCorank 14 calls it π̄. Lines 84–112 and 164–165 use S.piN for the inverse row. Lines 313–362 and 381–406 count divided values modulo the row lattice, costing the index of the matrix. Lines 787–828 use the lower bound (Nᵏ/b)ᶠ in averaging.
5. What bounds the index sum? Setup 116–117, Discriminants 710–730 and LatticesOfCorank 570–583 use the degree bound at μ=2ϱ+4. At exponent r+μ the sum over finite-index submodules is at most 2ᵏ for r≤k.

### B challenged A

1. Does the argument presume a unit? Cut 160–167 requires a unit. At 255–264 and 272–300 the input to Liouville is conditional on that property. The case x≠1 forces r=2, even for zero, so an injective choice of rows is bijective.
2. How many times is the saving squared? Gain 144–158, 234–267, 422–435 and 826–832 use a factor 4 per direction per embedding and the Gram scaling M⁻². For h missing directions this gives (2/M)^(4hf) in the product comparison, (2/M)^(2hf) in the squared pair estimate and (2/M)^(hf) after taking roots.
3. Does the opposite torsion give full rank? Gain 712–748 uses the common block for divisibility. Lines 764–779 need agreement and the first cell for full rank on the first side, then the other cell for positive torsion and finite index.
4. Is the counting label injective? Count 36–48, 92 and 145–158 need a witness with the same weight for each pair. The actual lattice provides one. Extra pairs may be counted at the target weight. A label alone need not determine the reduction.
5. Are the two quotient bases symmetric? Denominators 177–184, 193–200 and 209–242 apply cell rank on the moved side and inversion with the primitive 5040th root on the identity side. Lines 8–11 cite the nonzero determinant separately.

The two readings were compared with the chapter draft. Chapters 844, 849 and 852 identify the two quotient bases, the naming conflict and the two residue moduli. Chapters 856–863 specify the level correction, top-rank formula, image of the quotient and enlarged fibre count. Chapters 864–866 return to the already reviewed RemainingTerms/Sum. The standalone Lean checks and finite examples test separate implications. They do not certify the complete argument.

## Checkpoint 63 · 88.13%

- A, work/CP63-A.md, cd102eb53a0f86291f23524f79401d1b7656cbb1c1d93581e3d97bc159dde897
- B, work/CP63-B.md, 7d14a1414a62146182511901b0b0cfc0f5d9f2afecc590048937cd03cf520fe2

Both readings cover the same 5,621 physical lines in 10 complete files. A recorded 232 ranges and B recorded 231. They froze the drafts before comparison and exchanged four challenges each. The published notes use the five corrections for each reader in work/CP63-edits.json.

### A challenged B

1. What projects to the given tuple? BesselFormula 202–214, 220–225 and Equivariant 65–84 give the residual unipotent motion Levi projection one. Reattaching the chosen positive component gives the desired projection. B corrected the subject of that sentence.
2. Why can the formula divide by the formal degrees? BesselFormula 233–249, 294–306, 330–335 and 375–423 use nonvanishing of the kernel at one. The displayed existence statements do not establish a nonzero functional or assert nonvanishing of the measure scalar there. The nonzero level factor for the later quotient is a separate result.
3. Which element lies in the principal level? SeriesPeriod 375–398 and 412–423 remove the positive component. The test applies to the conjugate of the lattice unipotent by the inclusion of η. The character on the unipotent is one by this conjugated criterion and the real component is trivial.
4. Which increments transform by the character? Equivariant 282–284 requires degree at least two for the rational-coordinate matrix minus the identity. Lines 362–368, 392–394 and 400–410 use odd length to extend the condition to all the required triangular elements. The definition itself does not require oddness.

### B challenged A

1. Does one vector per class suffice? ShortColumns 375–389 and 410–429 allow an arbitrary weight vector at each representative. The root-of-unity evaluations annihilate the composite into the quotient. The invertible matrix gives a surjection and permits cancellation.
2. What does the witness δ need? PoincareSeries 315–316, 349–382 and 389–397 require the finite test alone. The measurable sum of absolute values is uniformly bounded and the rational quotient has finite volume. These justify integrability even when a passing seed vanishes.
3. Which group enters the real quotient? SeriesPeriod 202–218 maps a member of the rational class unipotent subgroup to the real component of its image under ratEquiv. This is distinct from the finite class label.
4. Can the class sum vanish? SeriesPeriod 546–556, 630–635 and 661–676 give a period v′Σ and a series pairing vⱼΣ. The proof divides by v′, which is nonzero. It never divides by Σ. The map identity remains compatible with a zero period.

The readers checked chapters 867–875 and 876–883 respectively. The guide tracks the conjugated slot, the inverse rational motion in the second series, and the extra scale in SpanningTheorem 158–178. The standalone checks cover a cyclic example, a finite change of cutoff with a counterexample and a conditional separation argument. They do not verify the analytic identities.

## Checkpoint 64 · 90.35%

- A, work/CP64-A.md, dd58f332c16c4a8ec2c17e14075be7b1006d84a4f0d6979f763a7f00c1cdb059
- B, work/CP64-B.md, 73387455ab67d48b82fd3cba25737e8e4f8d0a700265f478c5fcc0876c7c50ba

Both readers covered all 11,027 physical lines in the same 19 files. A recorded 401 ranges and B recorded 435. After freezing their drafts they exchanged five challenges each. The published notes use six edits for A and five for B from work/CP64-edits.json.

### A challenged B

1. What is subtracted in the count? BadTypes 242–264 starts with the allowed tuples and removes those without a primitive entry. The full product of nonprimitive sets can include forbidden monics, so it only bounds the removed count from above.
2. Is the difference of the parameter entries already the change in row length? Weights 448–483 gives a doubled parameter difference 1+2K. The rank correction contributes one, leaving 2K. Removing the doubling gives the kept count K.
3. Is the weighted character trivial? AdmissibleCombinations 468–481 proves its ℓ-adic norm is one. Each determinant is a unit at the relevant place. The character value itself may differ from one.
4. Which denominator condition changes? Columns 954–964 and 996–1006 allow the weak translations additional denominators above N. In both cases the coefficients remain integral away from the twist norm.
5. Which direction does the index go? RowChain 118–123 multiplies formLift by the standard level index at the source. DefiniteThetaLift 188–205 uses β divided by the standard level index in a different comparison. That β may vanish.

### B challenged A

1. What is the odd-string mixed column? AdmissibleCombinations 73–84 replaces the last X vector y by y/π̄ + uz/(ππ̄) with z the middle string vector and scales the string by u.
2. Must the two sets of places coincide? Columns 419–442, 445–462 and 510–532 index the translations by S and use P for the function model and the resulting residue sum. Each chooses one place per conjugate pair. The marked column is scaled on P∩S and the marked row on P∖S.
3. Does invariance identify a nonzero vector? EdgePairEvaluation 559–566 first puts the output in the finite part and then uses the fixed line. Nonvanishing of the vacuum image makes its multiplier nonzero.
4. Which matrix prescribes the marked row and column? LiftLawsModuloN 154–166 and 177–194 construct the same reduced A with Ae=y and eᵀA=yᵀ when the last entry of y is a unit. No inversion is needed.
5. Does weakening preserve the same invariance test? Columns 954–964 and 996–1006 require joint invariance on the glued tensor for the strong version. The weak version uses the plain combination and drops the restriction that translation coordinates vanish away from Mq.

The readers checked chapters 884–897 and 898–911 respectively. The guide separates the conditional exchange in Seesaw 620–741 from the construction of finite data in EdgePairEvaluation 836–873. PoincareMap 36–59 and 215–259 justify representation of the period and the relative index on a changed test. Standalone Lean and finite examples check selected arithmetic and logical implications. No full development was replayed.

## Checkpoint 65 · 91.72%

- A, work/CP65-A.md, f5017f7147dc569187163b9da014249bacf21b973d130ef2b95c2325d9ea74c9
- B, work/CP65-B.md, 229c1d4817904aa065d1d172624ed8f0c5e8c4819574322db86f99030d0d5c7c

Both readers covered all 6,686 physical lines in the same 14 files. A recorded 281 ranges and B recorded 284. Both confirmed the final drafts before comparison. Each sent four challenges to the other. The published notes incorporate six clarifications for A and nine for B from work/CP65-edits.json.

### A challenged B

1. Does invertibility over the field suffice for integral inverse rows? GradedLattice 104–111 uses integral GL, which includes integrality of the inverse. Selecting its rows gives a left inverse of the chosen columns.
2. What comes from equal intersections? PointLattice 436–451 transfers the coefficient test for primitivity. The Gram identity for each frame comes separately from 99–102.
3. Which quotient is finite in measure? BesselIntegral 255–268 and Unfolding 203–224 use finite measure on the source Bessel quotient. Unfolding 518–523 and 549–578 establishes integrability of the product on the full target group modulo its rational Bessel subgroup.
4. Is multiplicity automatically positive and is the final factor nonzero? IntegralAsCosetSum 156–165 and 190–202 allows any natural q and a point-dependent exponent. Zero divides zero. Lines 367–391 require nonzero multiplicity on the support and give no nonvanishing assertion for κ.

### B challenged A

1. Which basis matrix is integral? GradedLattice 192–208 puts Z⁻¹b in integral GL. The flag conditions apply to b and b⁻¹.
2. Where does the test row stop? BesselIntegral 617–639 bounds support by the target grade of k. The source column has grade one higher. This intervening grade is unavailable on the target string by parity, and the X block has grade zero.
3. Does every property of unfoldStep require matching constants? ConstantTerm 852–905 gives rational target invariance for any W. Equivariance of W yields continuity and the additional constant identity gives equivariance on the next Bessel translates.
4. Is the finite average taken just over the reference level? IntegralAsCosetSum 382–391 and 403–405 assigns the intersection mass one and integrates over the entire finite Bessel subgroup.

A checked chapters 912–921 and B checked 922–931. The guide now specifies the two rational inputs in ConstantTerm 419, the restricted support tests in BesselIntegral 550, the representative used in Unfolding 435 and the conjugate places kept in LatticeBounds 148–165. The standalone Lean examples and finite computations test selected implications. Neither is a replay of the project.

## Checkpoint 66 · 95.15%

- A, work/CP66-A.md, 504ce1a4fb02d6aa41ebbc4ae996c252aa5798bb827f1e8a5cbd54f7c1fea015
- B, work/CP66-B.md, fee4a6c25c26061bf3b9dacef2fa8c4bd196d94f2d7587e4715aff77bef0eed6

Each reader covered 17,000 physical lines in 25 complete files. A recorded 746 ranges and B recorded 732. After freezing the drafts they exchanged five challenges each and confirmed the resolutions. The published notes incorporate seven clarifications for A and eight for B from work/CP66-edits.json.

### A challenged B

1. Where does the cancellation γx+ny=0 force x to be integral? NeighbourLattice 878–896 gives integrality at the conjugates of P. Project there and negate. This preimage is globally integral, unchanged by κ and maps to the required translation.
2. Which scalar is a unit? SeesawIdentity 624–640 and 653–660 fixes t and g and chooses c=u⁻¹ before the twist, then Ψ for each twist before any ramified φ. If c₀C vanishes, u is one and the scaled tensor is zero. AdmissibleCombinations 650–672 proves the branch directly.
3. Is character duality part of the initial field data? WeilData 69–85 requires a primitive 5040th root and a valuation identity for jαᾱ. FiniteMultiplier 176–194 derives the additive duality from that normalization.
4. Does the operator norm equal the multiplier magnitude? AdelicRepresentation 393–403 computes a vacuum overlap as the reciprocal conjugate multiplier and separately bounds the L¹ operator norm from above by the product of the vacuum norm and multiplier magnitude.
5. Can the adapted scalar vanish? ZeroTerm 531–550 allows zero for a general family. Lines 747–759 and 768–777 rule it out for actual slices because their rational sum recovers theta and translates determine the map.

### B challenged A

1. Is odd residue size the whole sign argument? FiniteCocycle 355–394 uses odd size to exclude two-torsion via t−2. The congruence r≡3 modulo four for the square root of the residue size gives −r≡1 separately.
2. What licenses transport of theta? AdelicRepresentation 892–914 uses an isometric involution on scalars, an additive homeomorphism taking rational vectors into rational vectors, a semilinear intertwiner and unit inner square of the moved vacuum. The quotient map is surjective.
3. Does a supported Weil operator fix every projected vector? VacuumProjections 657–664 only computes the action after projecting again. Lines 701–711 additionally require standard level to conclude that the unprojected action fixes the vector.
4. Which norms enter the real formulas? RealTheta 80–94 uses the vacuum inner square one. Lines 219–234 give the exponential of minus the sum of squared coordinate magnitudes. The product space supremum norm cannot replace this sum.
5. What makes the Gauss sum primitive? TameGaussSum 166–172 uses reduction and the conductor for the additive character and tameness for the multiplicative character. Continuity of the cutoff gives integrability in 197–205.

A checked chapters 932–952 and B checked chapters 953–970. The guide distinguishes covariance from exact composition, local integrality from global projection, and the nonzero scalar required for cancellation from a unit obtained by choosing a zero coefficient list. Five standalone Lean examples check selected deductions under stated premises. No full development was replayed.

## Checkpoint 67 · 97.66%

- A, work/CP67-A.md, 63dda19e100a66b77293cd7ff0012ff0248a825cc0e8bd0865dfc10db9ac2757
- B, work/CP67-B.md, 27e07a469fef14c7ee097f8fc435c583a9c53d429b83a5f750e41de9a385d752

Both readers independently covered 12,270 physical lines across the same 22 files. A recorded 523 ranges and B recorded 541. Both drafts were frozen and their partitions checked before the exchange.

The published notes apply six changes for A and ten for B from work/CP67-edits.json. The readers exchanged and confirmed the following ten points directly against the source. Neither frozen draft was altered.

### A challenged B

1. Must the nonidentity support be finite? IwasawaDecomposition 561–581 uses the conjugation-stable set of finite places where the component differs from one. The set itself can be infinite.
2. Which rank bound pays for the extra cosets? Mass 360–371 and 402–414 requires rank at least 2(μ+1) and an ideal zeta sum at μ at most two. One power of the index pays for counting characters.
3. Does vanishing at a singular matrix already need a primitive additive character? FiniteFourier 155–163 and 178–188 use multiplicative primitivity and any additive character. Additive primitivity enters inversion at 194–211.
4. Can we simply choose a matching idele? SharpData 681–692 and 713–726 takes the idele as input with determinant valuations and value one outside the conjugate closure. The tame character must be trivial on the closure.
5. Does the frame have a specified top block? Doubling 631–650 selects the identity rows by embedding the first copy of the index set. There is no ordering of the target rows.

### B challenged A

1. Is the stabilizer itself rank one? FiniteFourier 164–192 uses an invertible matrix. The update to the identity is an outer product.
2. Does the number of columns bound how often a minor can occur? Reproduction 257–258 and 268–272 set the multiplicity of oversized minors to zero. They do not bound repetitions of allowed sizes.
3. Which scalar can be cancelled? Reproduction 312–316 and 329–332 combine holomorphy, dominance and Hermitian symmetry to obtain the nonzero self-pairing, the squared norm.
4. Which volumes bound the differenced integral? Mass 301–310, 319–336 and 344–358 use a self-adjoint parameter. With integral lattice L and character kernel K, the bound is vol(Kⁿ ∩ L) times vol(L).
5. Does matching valuations suffice away from the chosen places? SharpData 683–686 and 713–723 separately require c to equal one outside the conjugate closure. Agreement of valuations alone would allow other units there.

### Guide review

A checked chapters 971–988 and B checked 989–1005. The text separates the scaled finite coordinate from the actual adelic component, specifies the two levels in strong approximation, and treats disjointness of conjugate supports as a sufficient condition for factoring the series. Chapter 1005 fixes a point in the source group before choosing coefficients. The standalone Lean proofs check isolated implications. Probe67 assumes the span rule. The separate finite check compares the kernel and span tests over the field of three elements.

## Checkpoint 68 · 100%

- A, work/CP68-A.md, 49ee82813b176b55e804270089be4ad7400f68bbffb3093c9fba700eac93d850
- B, work/CP68-B.md, 41fb6076279549e6e31050e2c09553a923e65a57f1bb14740d4bd81052407adc

Both drafts covered 10,726 physical lines across 24 files. Their 482 and 369 ranges were frozen before the exchange.

The readers directly confirmed ten resolutions. The published notes incorporate the clarifications in work/CP68-edits.json. The frozen readings remain unchanged.

### A challenged B

1. SemilocalDensityBounds 108–142. The generator w is the inverse of η and the clearing sets can overlap.
2. OneMinor 121–127 and GaussianShape 127–142. The exponential upper bounds here apply to squared moduli.
3. Positions 209–243. Orthogonality means the columns pair to zero with the initial span. The matrix can be rectangular.
4. FinitePlaceDensity 694–715. The equivariance law allows a constant offset p(0). A literal section identity is unnecessary.
5. CentreCoefficients 745–768 and 818–837. The full motion comparison needs shear invariance throughout the scaled stabilizer with both endpoints there.

### B challenged A

1. FinitePlaceDensity 312–330. The zero last coordinate is needed for isotropy. A nonunit last entry of e makes the correction zero.
2. SemilocalDensityBounds 178–224. The exact unit contribution requires integral target and normalized self-duality. The rank and ideal bound permit inversion under the disintegration assumptions.
3. CentreCoefficients 405–426. Inverse central covariance supplies the negative trace phase when the shifts exchange order.
4. SphericalChainLemma 209–234. The cofactor kills an eigenvector with eigenvalue qᵏ/d. Its evaluation there is nonzero under q>1 and d≠0, forcing the vector to vanish.
5. Colength 133–144. Use determinant one for an empty list. Choosing a pivot requires a nonempty list.
