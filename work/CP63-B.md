## Lib/General/Groups/IndexOfProduct.lean | 1–25

- 1–25. For finitely many possibly different groups, identify tuples of left cosets with cosets of the product via the product setoid. Nat.card_pi multiplies indices with infinite index counted as zero.

## New/UpperBound/Size/ShortColumns.lean | 1–1017

- 1–31. Separate the requested local divisibility of m lifts from the spanning problem. Shortness controls integral values and conjugate norms, while ramification imposes a zero sum for each scaling orbit.
- 32–60. The gauge uses the inverse adelic action and the squared norm uses the integral Gram matrix. Infinite places have classes modulo q₀ with all class-one places and selected class-minus-one places distinguished.
- 61–83. At partner exponents take the positive part of y/pᵉ minus the shifted weight, scaled by ½ at d and one elsewhere. Gain multiplies the a-place sum plus k times the weighted total by m.
- 84–107. Mark small nonsplit primes and increase the loss unit by m for p ≡ ±1 modulo m. With r the ceiling logarithm, transfer costs rf(nₘ+r) and the collision exponent rounds 2mfa/p up.
- 108–134. Exceptionality requires inertness, exclusion of ±1 and odd order of the class of −p at most r. Collisions sum a/pᵉ when both a-places survive deletion of ev.
- 135–163. IsShort requires gauge at most one for every prime and embedding, and Weyl squared norm at most B at every argument after every complex field automorphism.
- 164–185. Right multiplication by an integral element preserves the gauge, so subtraction stays in the integral module. Dropping the nonnegative sum term in the parallelogram identity gives 4B.
- 186–208. The evaluation vector has p-adic norm at most one on integral arrays by integer polynomial evaluation. Multiplying a twisted action by an untwisted one leaves a determinant factor and a Schur matrix.
- 209–234. Require integral g⁻¹Y₀ and (g^eₜ)⁻¹Yₜ at each weight index t. The target gauge combines the determinant product, untwisted action and integral evaluation after extending the embeddings.
- 235–258. Push inverse powers and determinants through the adelic extension to bound each scalar by one. Entrywise integrality of g⁻¹Y₀ and the product bound handle the remaining inputs.
- 259–280. Apply Schur contraction, regroup the scalar factors and use norm multiplicativity. The complex estimate instead budgets nf plus the boxes below full height in M.
- 281–309. Write the action on the evaluation vector as Schur of Y₀ times a square frame applied to a permutation vector. Squared entry sums bound each spectral parameter by n⁴R² ≤ R⁶.
- 310–330. The operator norm bounds squared determinants by (R⁶)ⁿ apiece. Diagram weights sum to the box count, so the unit permutation vector and determinant estimates combine to give R^(6M) ≤ B.
- 331–359. Delta forms inherit the gauge estimate for the trivial character. Freeness makes the squared stabilizer cardinality one, preserving the conjugate bound.
- 360–385. For nonzero N in the different, B ≥ (6N(fn)²)^(6M) suffices. Expand a free-level form by classes and choose short bases for each representative and its determinant powers.
- 386–409. The matrix A multiplies the untwisted action by determinants of those separate bases. Transport A and evaluations through field maps and apply both bounds, using rank divisibility for n ≤ C.
- 410–430. In the quotient by the short span the transformed delta map vanishes on evaluations at roots of unity, an infinite test set with absolute value one in every embedding. Cancel surjective A.
- 431–454. Central scalars preserve any given level character by commutation. For Tʳ = 1 and r nonzero over ℂ the zero orbit sum is to be identified with differences ψ − Tψ.
- 455–477. Factor Σ(1−Tⁱ) by 1−T and divide its value rφ by r. The opposite implication telescopes. The simultaneous version uses a representation of a commutative group.
- 478–504. In the group algebra write σw for each orbit sum. On the common kernel, induction makes the product of r−σw act by r to the number of factors. Product divisibility and nonzero scaling give range membership.
- 505–527. Isolate each difference factor and telescope to prove the reverse inclusion. For nested free levels the class sum scales by relative index and multiplies the same weight dimension.
- 528–546. Restrict an endomorphism to its range and map a spanning set. If its images satisfy a desired property, span monotonicity gives the whole range using elements with that property.
- 547–572. Norm N for a prime and its conjugate prevents either being chosen above a smaller prime. Level Xⱼ adds a last-row valuation test at every divisor of π to the chosen level.
- 573–596. Chosen-level integrality permits the entrywise span criterion and the valuation of π gives threshold exp(−1). Integral elements supported above N and conjugates pass the chosen congruence.
- 597–622. Scalings are integral norm-one ideles supported on a conjugate pair. Lift a generator of the cyclic residue units and translate order N−1 into the strict valuation test.
- 623–647. Divide the local unit idele by its conjugate. Splitting preserves the component at w, and all components remain units. Choice retains support and the exact divisibility criterion on powers.
- 648–674. Scalar diagonals of scalings lie in the supported maximal compact by integrality and identity elsewhere. For the chosen generator this implies chosen-level membership.
- 675–701. Convert valuation below one to at most exp(−1). The last diagonal entry at w detects divisibility by N−1, and all other π-places avoid both members of its support.
- 702–727. Specialize scalar translation to the source and formulate the power identity at arbitrary stage j on the level-fixed space.
- 728–751. The scalar power lies in the level, so its action is identity. Intersect the orbit-sum kernels for ramified forms and define the product of differences over a finite set of places.
- 752–778. Primality gives nonzero N−1 and the simultaneous kernel lemma identifies the ramified space with the full product image. A single-place difference criterion is stated on underlying forms.
- 779–805. Apply the cyclic identity within the level space and transport sums through subtype inclusion. At any chosen divisor w of π, intersection membership produces a source preimage ψ for that difference.
- 806–829. Below source rank k only height one contributes, giving at most a boxes per place. Compactness and openness give a positive return power bounded by relative index, hence index at least N−1.
- 830–851. If a scalar fixes a form, its right stabilizer contains both the source level and scalar powers. Their join therefore fixes the underlying function pointwise.
- 852–878. Enlarge the source level by the scaling within the chosen level. The join stays open and integral, and the fixed kernel injects into its level space by the stabilizer argument.
- 879–897. Rank ≤ 2nₘ ensures freeness at the join. Compare dimensions by relative index and divide by positive N−1 to bound the fixed fraction by 1/(N−1).
- 898–917. The composite kernel is the preimage of the first kernel under the second map, bounding nullity by their sum. The empty product is identity and adjoining a new prime prepends one difference.
- 918–941. Induct on the finite set using subadditivity of nullity and the single-scaling estimate. The resulting upper bound is #s/(N−1) times source dimension.
- 942–961. Rank-nullity and f primes yield the ramified fraction at least 1−f/(N−1). The inequalities f ≤ b and b⁹ ≤ N−1 bound the loss by b⁻⁸.
- 962–984. Each integral scalar difference costs a factor four in squared norm, giving 4^#s by induction. For the source span reserve a divisor 4^f and sum the box bound to fa.
- 985–998. Use q₁d in the different and source rank k. The logarithmic bound absorbs 4^f times the short basis constant raised to 6(kf+fa) into exp(errorUnit).
- 999–1017. Map this spanning family through the full ramifying operator. Its f differences consume exactly the reserved factor, giving a span of ramified forms short at exp(errorUnit).

## New/Spanning/Unfolding/ReducedGroups.lean | 1–631

- 1–29. The reductions take only lattice-preserving points. The goals include computing the unipotent order, identifying the middle GL factors and matching their product size with a source index.
- 30–57. Ring maps carry identity entries to identity entries. For two surjections with equal kernels, compose quotient isomorphisms and check that a representative’s first image goes to its second image.
- 58–81. Parametrize unitriangular matrices by entries where the row level is strictly lower. Fill all remaining positions from the identity, use determinant one and verify both inverses entrywise.
- 82–109. Counting functions gives q to the number of free positions. Simultaneous scalar lifting gives simultaneous matrix lifting by choosing each free position independently and mapping fixed entries unchanged.
- 110–140. Sum the three types of row counts. The reversed order on the last block gives another choose(ϱ,2), so the total is choose(2ϱ,2)+2ϱ|μ|.
- 141–162. Glue u and its inverse adjoint on orthogonal conjugate idempotents, with identity elsewhere. Hermitian symmetry gives the swapped adjoint equation and mixed products vanish.
- 163–179. Split Gram entries vanish unless levels sum to 2ϱ. Check the paired indices in the outside blocks and the constant middle level.
- 180–195. In each double-sum term the two surviving Gram positions force the conjugate-transposed strict upper entry to vanish below or on the block diagonal.
- 196–219. A right inverse of the middle form supplies the split inverse. Adding J⁻¹(u⁻¹−1)ᴴJ to identity yields the inverse adjoint, still unitriangular by the preceding vanishing.
- 220–250. Take the integral adelic indicator of a subset of chosen places. Injectivity gives the intended reductions, and exclusion of conjugates makes its star vanish there and the product zero globally.
- 251–279. Glue the integral adjoint pair with that indicator to obtain a unitary lattice stabilizer. Shared identity entries persist, while reductions equal u on the subset and identity outside.
- 280–300. Reduction preserves identity entries by comparison with the unit. Hence every reduced unipotent component is block unitriangular.
- 301–317. Prescribe the residue data at both indices above each chosen place and use the false index. Lift free entries, construct the inverse adjoint and glue on all chosen places for the converse.
- 318–337. Substitute middle size k+1 into the position count. Treat ϱ = 0 separately for truncated subtraction to obtain d = ϱ(2k+2ϱ+1).
- 338–357. The component characterization gives a product equivalence. Each of the two level primes has f chosen places with that residue size, giving |Ū| = M^(fd).
- 358–380. For subgroups defined by specified identity entries, the converse from componentwise membership reduces twice to constructing elements supported at a single coordinate.
- 381–403. Lift a component witness to integral unitary g and use g as its own inverse adjoint. Gluing on the singleton retains all required entries and the two index comparisons verify the single-coordinate reduction.
- 404–425. Apply the component test to R̄. To extend an integral X₀ action supported on chosen pairs, the lattice criterion leaves divisibility of row k₀.
- 426–450. At unit components of πₙ use integrality. Otherwise norm N excludes chosen places and their conjugates, forcing the difference row to vanish. Record distinctness and conjugate separation.
- 451–477. Restrict the integral source group to elements preserving the larger lattice after inclusion. Reduction of that inclusion surjects onto H̄ since every Bessel H element comes from X₀.
- 478–501. Direct reduction onto the product of GL groups is surjective via supported lifts. The pointwise identity criterion before and after inclusion gives equal kernels.
- 502–533. The common-kernel isomorphism identifies H̄ with the residue GL product. Evaluating on a lift proves compatibility with each ordinary source reduction, also packaged existentially.
- 534–554. Principal-level membership for a lattice stabilizer element is trivial reduction. Pull this test back through the inclusion to identify the subgroup used for relative index as a kernel.
- 555–570. Compute the range in both directions via the inclusion image. Index of the kernel gives |H̄|, and admissibility replaces the pulled-back principal level by sourceLevel.
- 571–589. Equal reductions force u⁻¹h into principal level, hence h itself by the unitary-level factor criterion. This proves disjointness and sets up the product description of R̄.
- 590–611. For integral uh extract integrality of h at level one, then cancel for u. Reduce products and lift them back for the equivalence. Conjugating integral lifts proves normalization of Ū.
- 612–631. Multiplication Ū × H̄ → R̄ is injective by disjointness and onto by factorization. Counting this bijection gives |H̄| times unipotentOrder.

## New/Spanning/Unfolding/FrameMass.lean | 1–354

- 1–30. The frame mass multiplies sphere factors from rank k+1 to r and includes Nᵏ per infinite place. Distinguish the approximate lattice mass comparison from the identity involving open-cell and Siegel constants.
- 31–53. For prime N and positive k bound log(Nᵏ/(Nᵏ−1)) by the ratio minus one. Since Nᵏ ≥ N ≥ 2 the remainder 1/(Nᵏ−1) is at most 2/N.
- 54–72. Sum the constant errors across [k,r) and use a rational lower bound for log(1+b⁻⁹). The parameter bounds reserve 4f/N for the extra level factor.
- 73–90. Apply the adjacent mass estimate using 8f ≤ 2^ϱ and i ≥ k ≥ 4ϱ+12. Sum absolute errors and record 2 ≤ |ϖ|ᵥ ≤ b from the data.
- 91–108. Positivity and 1 ≤ √|ϖ|ᵥ ≤ b put the reciprocal square root in [b⁻¹,1]. The factor 2/|ϖ|ᵥ satisfies the same bounds by inverse monotonicity.
- 109–128. Define sphere mass as (2π)ˡ divided by |ϖ|ᵥ^(l−½)(l−1)! and multiply the indicated factors for frame mass. The nonzero different generator and prime give positivity.
- 129–146. For l ≥ 1 use √|ϖ|ᵥ ≥ 2π, l/2 ≤ l−½ and factorial ≥ 1 to bound inverse mass below by one. The formula at zero instead gives sphere mass √|ϖ|ᵥ.
- 147–165. For l ≤ r drop the denominator (2π)ˡ of the inverse, increase the real exponent to l and bound the factorial by rˡ. Then |ϖ|ᵥr ≤ x¹⁸ suffices.
- 166–189. Express r−k as 2ϱ+1 and count the interval. Each sphere factor is at least x^(−18r) by positivity and monotonicity with x ≥ 1.
- 190–217. Compare exponents using x³⁶ ≤ b and Nᵏ ≥ 1 for the lower frame bound b^(−(ϱ+1)r). Multiplying |ϖ|ᵥ over places gives rd^f and the sphere product log is the negative mass main term.
- 218–244. Compare that log with log massᵢ minus log massᵢ₊₁ within 2/2^ϱ. Establish positivity of both products and interchange places and ranks after extracting N^(kf).
- 245–265. Telescope log mass differences against log sphere factors. Their summed error is at most log(1+b⁻⁹)−4f/N, with all masses and the level ratio positive.
- 266–286. The reserved amount pays for (Nᵏ/(Nᵏ−1))^(2f) on the left. Return from logs and multiply by N^(kf). A shifted Gauss sum gives Σi = (2ϱ+1)(k+ϱ).
- 287–306. Collect the frame product logarithm using this sum and interval length. The factorial logs enter negatively while the coefficients of log(2π) and log rd involve k+ϱ+1 and k+ϱ+½.
- 307–326. Split vol U(r) at k and cancel vol U(k). The open-cell logarithm then includes the positive factorial sum, from inverting the remaining product of sphere densities.
- 327–354. Rewrite the fourth root of the discriminant as √(rd^f) and substitute volÔ in the Siegel factor. Log injectivity and polynomial cancellation give the exact comparison with N^(2kf) and volume exponent ϱ+1+2ϱ(ϱ+k).

## New/Spanning/Unfolding/PoincareSeries.lean | 1–1027

- 1–31. A fitting graded space identifies rational, real and finite groups. The series sums cut Bessel coordinates with class coefficients, with translated Petersson products expressed using amplitude sums.
- 32–63. Full local functions enter before the class cutoff, whose unipotent translates sum to one. The residue condition uses h_c⁻¹γh_c′. The ambient assumptions include a primitive 5040th root and a unitary sign frame.
- 64–95. Fits requires the local discrete-series types, standard indexing, idempotent kernel and central η. The finite point factors up to an idele and a congruence-one integral matrix. Define the standard open principal level.
- 96–127. Matching the grading labels identifies the rational Gram matrix entrywise. Transport the rational group to the discrete image Γ using injectivity and the adelic group through rational coordinates.
- 128–150. The coordinate conjugations cancel on embedded rational elements. Evaluate the point Gram equation at infinity, commuting evaluation with adjoint, to recover the sign matrix.
- 151–178. At each infinite place compose the inverse frame map with left translation by dᵥ⁻¹xᵥp⁻¹. Cancelling frame factors checks equivariance under left multiplication.
- 179–197. The finite isomorphism conjugates by the point, changes to lattice basis and conjugates by ι(η)⁻¹. Compatibility with projection follows from the second component of the rational coordinate matrix.
- 198–215. Substitute the finite-point factorization to leave conjugation by an integral x reducing to one. Cancelling x and its inverse identifies standard integrality with lattice preservation.
- 216–240. Apply each residue map to the integral conjugation identity. Both conjugating factors disappear, so currying or uncurrying the same residue tuple transfers the two existence conditions.
- 241–266. Identity reduction identifies principal levels. The cut function equals β_c Wᵢ on the finite coset tested using ψ⁻¹(h_c⁻¹ι(η))g_f, and vanishes off it.
- 267–281. For γg real equivariance supplies γ∞y. Finite conjugation and the principal-level equivalence give the test h_c⁻¹γ_fι(η)ψ(g_f) ∈ K(M).
- 282–310. Bound each coordinate by its local vector norm and use the cutoff scalar inequality, with zero outside the coset. Define the series as a finite linear combination of Γ sums.
- 311–342. Under admissibility the open coset gives measurability. Class unipotents preserve finite support and full Bessel values, so summing the translated cutoffs removes β_c wherever the level condition holds.
- 343–365. Obtain a uniform majorant for terms over (c,1,c) by retaining one summand of the class bound. Define the finite support test and note failure forces a zero contribution.
- 366–383. Either all terms vanish or a witness δ permits reindexing by γ⁻¹δ. Two passing tests imply γ lies over (c,1,c), enabling comparison at δ∞y.
- 384–405. Decompose the integral of the norm by the counting orbit measure. Uniform boundedness and finite quotient volume give integrability. An invariant multiplier passes into the translated sum.
- 406–431. Bounded measurability of a form makes its product with the cut function integrable. Rational invariance and the quotient integration lemmas give integrability and unfolding for one coordinate.
- 432–455. Expand multiplication by the whole series into the finite sum indexed by pairs. The individual integrability results justify termwise integration and extraction of each coefficient.
- 456–479. Package the two unfolding conclusions. For right convolution the real homeomorphism carries xz to the image of x times the inverse frame image of z.
- 480–509. Factor the integral over places and invoke each discrete-series reproducing identity. The translated class-unipotent sum is therefore convolution-fixed since the finite indicator stays constant under real translation.
- 510–532. Reindex Γ by coset and unipotent coordinates. Absolute summability permits grouping, bounds the grouped norm sum and gives convolution invariance at the inverse coset representative.
- 533–556. Right multiplication by a principal-level element preserves the support test. Countability, the uniform bound and kernel idempotence supply level forms, which define a linear map on the Euclidean basis.
- 557–585. Expand that map as the coefficient-weighted sum of the chosen forms. Linear evaluation at g and the choice equations recover the defining Poincaré series.
- 586–612. The inverse real change preserves measure placewise by frame invariance and left translation. Define x_c = ψ⁻¹(ι(η)⁻¹h_c) and write the finite support as the principal indicator at x_c⁻¹g_f.
- 613–634. Folding against a form of the same level starts by unfolding and summing coordinates within each class. Separate the proposed real factor at x_c and the finite indicator.
- 635–653. On the coset replace the finite argument by x_c using level invariance, and off it both sides vanish. Integrate the separated product to obtain the real integral times the level volume.
- 654–681. Normality inside the integral subgroup lets a principal-level factor pass through right translation by k. Set up the residue test for the inverse rational translate when h_c⁻¹x lies in principal level.
- 682–702. Write the tested element as (h_c⁻¹γ_f h_c′)⁻¹mk with m reducing to one. Multiplying by a kernel witness in either direction identifies the test exactly with termsOver c s c′.
- 703–724. The summed integrals of norms for T intersected with the residue condition are bounded by the amplitude majorant. Thus one may take a coordinate and interchange the sum and integral.
- 725–751. For k reducing to s put the translated (c′,i′) series in the first Petersson slot. Its conjugate remains of principal level by the normality calculation.
- 752–776. Evaluate at (x,x_c), transfer the reduction of k and reindex by γ⁻¹. The level test cuts the sum down to the prescribed terms with real argument γ∞⁻¹y.
- 777–800. Fold against the conjugate and collapse the single basis coordinate. Measure preservation and conjugation through the sum yield the full amplitude entry (i,i′) multiplied by level volume.
- 801–827. Reindex the κ action with identity on the string by comparing all blocks. Distributing products over finite sums shows that a Kronecker matrix acts separately on product vectors.
- 828–855. A case split computes grade as 2(ϱ−level) in integers. Comparing negative grades then gives precisely the prescribed unipotent identity entries.
- 856–878. Check columns on each block to match the nonnegative-grade string condition with the Bessel subgroup. The reindexing identity puts the embedded X₀ action on κ alone.
- 879–901. Projecting the block matrix to the finite component gives inclHFin. Centrality of η cancels the extra conjugation, including for the finite-only embedding.
- 902–927. Transport standard and principal level tests through the embedding. At infinity the diagonal rescaling equals one on κ, leaving the componentwise toBesselH action.
- 928–951. Choose mutually inverse local matrices intertwining the local Bessel representation with the transpose of Schur evaluated on the transpose. This prepares the dual action on row coordinates.
- 952–974. Reindex the global Weyl index as local indices. Kronecker multiplication assembles both inverses and the intertwining identity, and row-vector transposition gives the claimed linear equivalence.
- 975–1000. Fix this equivalence and its transformation law. Evaluate free-level forms at class representatives, change each value to Bessel coordinates and uncurry into Euclidean space.
- 1001–1027. The equivalence identifies the coordinate count with weight dimension. Freeness makes the source dimension this number times the class count, positive by nonemptiness of both index types.

## Lib/Weil/Periods/Equivariant.lean | 1–421

- 1–32. In R = U ⋊ H the shift lowers string grades by two. The proposed trace character acts on the degree-at-least-two subgroup, which equals U for odd string length.
- 33–63. Choose the existing continuous projection to H. Removing the embedded projected factor on the right leaves a unipotent element, and projection retracts the H embedding.
- 64–85. The kernel is U and rational elements project to rational points. Applying the homomorphism to u inclX(a) therefore recovers a.
- 86–105. Project prescribed identity entries to see that the finite-only component remains unipotent. Comparing rational coordinate matrices blockwise shows taking finite parts commutes with inclX.
- 106–121. For a real point the inverse residual unipotent has the finite part of the embedded Levi factor. Its finite-only element lies in both U and embedded H, forcing trivial finite projection.
- 122–149. The additive degree projection selects entries at grade difference d. Higher minimum degree kills that projection, as does the identity when d ≠ 0.
- 150–167. Expand the product of two matrices with deviations of degree at least two. Their cross term has degree at least four and the identity contributes nothing, so degree two adds.
- 168–194. Only successive string indices can give a nonzero shift entry. Expanding the diagonal sum shows that tr(𝔢A) sees only degree two of A.
- 195–214. Block multiplication proves H commutes with the shift. Conjugation by R preserves a minimum degree on u−1 since both conjugating matrices have degree at least zero.
- 215–245. Compose the trace scaled by j/2 with the standard additive character. Continuity follows from rational coordinates, and degree-two additivity gives multiplicativity for the specified pair of deviations.
- 246–271. Rational coordinate entries make the scaled trace diagonal adelic, hence the character is one on every rational point. Commute H past the shift and cycle the trace to prove conjugation invariance.
- 272–296. Equivariance requires continuity, rational left invariance and the degree-two transformation rule. sourceFn multiplies the character of the residual unipotent by the algebraic coefficient at the Levi projection.
- 297–324. Projection computes the formula on u inclX(a). For a Gram functional, invariance of the pairing moves the inverse action on the form value to the forward action on the testing vector.
- 325–356. Restriction to H gives the algebraic coefficient. Right translation by a finite H element changes the underlying form accordingly. Addition and scaling in the form and scaling in the functional pass through.
- 357–383. Odd length gives degree at least two on every residual unipotent. The residual factor of a product uses H conjugation of the second factor, so its character multiplies.
- 384–395. Continuity follows from the automorphic coefficient. Rationality of both factors gives rational invariance, and a degree-two element has trivial Levi projection, proving the transformation law.
- 396–421. Decompose any r as u inclX(a) and apply oddness to u. Equivariance and agreement on H force equality with sourceFn. Define real points as a closed subgroup by continuous preimage.

## Lib/Weil/Periods/RealAndFinitePoints.lean | 1–177

- 1–30. To separate the two Bessel factors, first consider right invariance of a product of nonzero σ-finite measures on groups with measurable multiplication.
- 31–58. Compare translated measurable rectangles. Set one multiplier to identity and choose a finite positive side in that factor. Cancellation of its extended measure gives right invariance of the other factor.
- 59–88. The two inclusions with one component equal to identity multiply to give a Bessel point. Conversely remove the finite part of an adelic element to exhibit its real part.
- 89–106. Pairing and projecting define mutually inverse continuous group maps. Pushing forward the product of the two Haar measures yields a Haar measure on the adelic group.
- 107–125. Unimodularity of the adelic Bessel group gives right invariance to this scalar multiple of Haar. Pull back through the measurable embedding and apply the rectangle lemma.
- 126–150. For a level K compare adelic Haar with product Haar by a positive factor. The intersection J with the finite Bessel subgroup is compact open and contains one, so multiplying by its real volume gives a nonzero constant.
- 151–177. Translate the finite coset to J and transport integrability to the product. A good slice in positive-measure J proves real integrability. Product integration then supplies the same constant for every translate.

## New/Spanning/Unfolding/BesselFormula.lean | 1–429

- 1–24. Real Bessel points should correspond to local graph pairs of a unitary element and its Levi component. The real homeomorphism includes a fixed left multiplier after the frame change.
- 25–46. The local graph measure is du dh. Collect one coordinate per place for the tensor product, and pair it with Weyl values via the chosen dual identification.
- 47–61. Evaluate the integrable local vector functions coordinatewise. Finite product integration and integrability of each product justify moving the dot product inside one integral.
- 62–83. The all-positive sign form is identity. Transport its unitary group continuously in both directions without changing any matrix entries.
- 84–108. Project real-only adelic points to rescaled coordinates. Their left action intertwines the real homeomorphism, so right multiplication by the inverse value at one recovers the coordinate homomorphism as a homeomorphism.
- 109–126. The grading identification followed by diagonal conjugation preserves block unitriangularity at infinity. The converse assumes trivial finite part.
- 127–152. Compare diagonal and off-diagonal entries to undo scale ratios, and use the finite identity in rational coordinates. Removing an embedded Levi factor therefore tests the corresponding local graph condition.
- 153–178. Map a real Bessel point to its coordinates and projected Levi components. The residual unipotent proves graph membership, and multiplicativity follows separately for both projections.
- 179–201. Continuity uses the embedding of real coordinates and the continuous Levi map. To lift arbitrary graph data, invert the real coordinate homeomorphism and the positive-sign equivalence separately.
- 202–226. The lifted residual has finite component one and passes every unipotent test. Its Levi projection recovers the chosen tuple. The first component gives an embedding, hence surjectivity yields a topological group isomorphism.
- 227–250. Both the product of local graph measures and the pushed real Haar measure are Haar. Their scalar ratio converts integrals uniformly in the integrand.
- 251–276. Define besselChar with coefficient −1/(Mϖ) on simple roots. On a real-only point the finite root sum vanishes, while rescaling gives the local sum as −2πi times the additive argument.
- 277–307. Expand the waves by subtracting conjugates to recover the inverse character. In g⁻¹y the common left multiplier cancels, so conjugating the kernel gives formal degrees times framed coefficients.
- 308–336. For a unitary matrix inverse transpose is entrywise conjugation. Thus the untwisted conjugate Weyl action corresponds to right multiplication by the inverse Levi representations. Kernel nonvanishing at one excludes zero product degree.
- 337–363. Multiply local graph integrands coordinatewise. Equivariance of real coordinates and the Kronecker identity separate framed coefficients, inverse character and the action on the product vector.
- 364–390. The target is one point g and one functional t working for every y and ζ. Choose the local scalar, point and vector giving each integrable Bessel average.
- 391–412. Lift the chosen points by the homeomorphism. Pair with the product vector and scale by the Haar ratio times local scalars divided by the product of formal degrees. Expand the full function using the local averages.
- 413–429. Combine integrals by the dot product lemma and change Haar measure. Compare integrands using the kernel and representation identities, then cancel the nonzero degree product.

## New/Spanning/Unfolding/FillingAdmissible.lean | 1–785

- 1–31. For existing admissible D the aim is a fit to Y₀ and the standing filling hypotheses. Intermediate estimates control coordinate counts, Bessel degree and two products compared with the main moment.
- 32–55. The target sequence switches from the descending initial segment to halfGap minus lift weights. The specified interval for log N has width √log b and starts at logLevelTarget.
- 56–75. Choose the finite point as graded basis times a congruence-one integral matrix. To scale only the string, multiply globally by u and on X₀ by the inverse scalar.
- 76–103. Block multiplication and uū = 1 restore the X₀ rows, with the string positions distinguished arithmetically. Supply the local types, cusp kernel idempotence and inverse scalar centrality to finish Fits.
- 104–122. Pulling back standard integrality gives the integral last-row congruence modulo π. Pulling back the chosen principal level gives exactly levelX 0 via the fit.
- 123–153. Apply central translation by latticeScale 0 before the class-coordinate equivalence. The separate target map translates by s, applies e₀ into its image and scales by the finite group order.
- 154–183. Inverse intertwining matrices give matching dimensions. Below k only height one occurs, so count monomials of degree a′ ≤ a in k variables and bound choose(k+a′−1,a′) by (k+a)ᵏ.
- 184–203. Use k+a ≤ b² for b^(2k) local coordinates and take the dependent product over f places to obtain b^(2kf).
- 204–221. Keep the sharper (k+a)ᵏ estimate when including (k−1)! ≤ kᵏ. The parameter bound k(k+a) ≤ b^(5/4) controls d((k−1)!)^f by b^(5kf/4).
- 222–245. Strict integral decrease gives differences at least one and the piecewise formula bounds them by the later lift weight. Expand the degree from the Weyl dimension polynomial.
- 246–272. Reindex pairs by basisNumber. For l < k−1 the reflected differences l−i multiply to l!, cancelling the denominator. Remaining positive differences and factorials permit exp-log cancellation.
- 273–298. Add back factorial logs to log degree. At each remaining l retain the first k−1 differences, each at least weight v. All discarded logarithms are nonnegative.
- 299–319. Bound all l differences above by the indexed lift weight and use its log estimate log(weight v)+1/x. Increase l to r and sum over exactly m indices and all places.
- 320–346. Begin the moment comparison by identifying the pulled-back lattice stabilizer. The local row condition is the stabilizer of a coordinate vector under inverse transpose.
- 347–374. Subtract the identity row inside integral adeles. Membership in the π span is divisibility, equivalent to every residue being zero. Swapping the place and column quantifiers gives the prescribed product level.
- 375–394. The conjugate-separated reduction and product index give (Nᵏ−1)^f from the nonzero vector orbits. At the free source level the class count equals relative index times massₖ.
- 395–414. Split the index through the lattice preimage, adding the factor |H̄| by the principal kernel calculation. The product of local frame times dimension squared over degree equals (∏fr)d²/deg.
- 415–444. Cancel the positive sphere factors to obtain N^(kf) times that product. Substitute the class formula in source dimension squared over deg massᵣ and record Nᵏ−1 > 0.
- 445–464. For the bound with |H̄|² massₖ and the sphere factors, choose the main second moment divided by N^(kf) massₖ as multiplier of the frame inequality.
- 465–480. Positivity makes the multiplier nonnegative. Expand the main moment and powers to recover the precise correction (Nᵏ/(Nᵏ−1))^(2f), apply the frame estimate and cancel the normalization.
- 481–509. For the bound involving |H̄| times the class count, insert the count and increase (Nᵏ−1)^f to N^(kf) against positive factors. The preceding sphere-product inequality applies.
- 510–528. Package both estimates with common upper bound (1+b⁻⁹) times the main second moment. One uses the class count and the other uses the squared reduced H order and rank-k mass.
- 529–554. To control the scaled Siegel constant, multiply the class-count estimate by deg times the f-th open-cell power divided by volÔⁿ, times (cov Λ/d)². Check positivity of the factors.
- 555–574. Induction sums the ranks to ϱ(ϱ+k). Cancel Λ from cov Λ, identify the M power with |Ū| and solve the frame product identity for the Siegel constant.
- 575–598. Substitute |R̄| = |H̄||Ū| and cancel powers of N, volume and discriminant before applying the estimate. Standard residue lifts transported by finiteEquiv prove surjectivity.
- 599–622. Cancel nonzero source dimension and |H̄| in the ratio of main to identity moments. The result is d(Nᵏ−1)^f massₖ divided by deg massᵣ |Ū|.
- 623–648. Compare its logarithm with fk(log M−(15/2)log b)+log(d((k−1)!)^f). Prepare positive log arguments and express the unipotent order as a power of M.
- 649–670. Scale the interval for log N by fk, control the predecessor correction by 2f/N and clear the mean weight denominator. The degree and mass factorial ranges differ by the singleton k−1.
- 671–688. Invoke the parameter bound on the residual logarithms, telescope the mass sum and evaluate index sums. Substitute m = 2ϱ+2 and combine both signs to get error at most fk log b/4.
- 689–709. The ratio is positive and its coordinate-factorial logarithm lies between zero and (5/4)fk log b by the joint count estimate.
- 710–730. The lower bound M ≥ b¹⁹ and both signs of the log error put the ratio in [b^(11kf),(M/b⁶)^(kf)]. The separate upper estimate for log N gives N ≤ b^(60n).
- 731–756. Since b and Nᵏ are at least two, Nᵏ/b ≤ Nᵏ−1. Establish positive identity moment and rewrite the archimedean norms and |realM| in data coordinates.
- 757–785. Assemble IsAdmissible from the source pullback, surjectivity, different and scale estimates, N bound, both moment inequalities, dimension bound, powered relative index estimate and scaled Siegel comparison.

## New/Spanning/Unfolding/SeriesPeriod.lean | 1–755

- 1–24. The strategy folds the series against a conjugate-type form, inserts the real integral and moves the class quotient. The kernel then reproduces the test form in a class sum shared with the period.
- 25–46. Set J′ to the finite Bessel intersection with principal level J. The representative includes η⁻¹ and the cutoff implements the U_c quotient. Matching the two characters requires j times genericConst equal to −1/(Mϖ).
- 47–78. Rational unipotent identity entries survive the diagonal embedding under ratEquiv. Conversely, adelic Bessel equations on a rational image descend entrywise by injectivity of toAdele.
- 79–104. Additivity of simpleRootSum on the Bessel subgroup makes besselChar multiplicative there. Checking the graded block positions identifies the adelic inclusion with toBesselH.
- 105–136. The character is one on H and unchanged when stripping a Levi factor. The shift is genericConst times the character matrix, both zero for the one-vector string and otherwise compared entrywise.
- 137–164. For u unipotent write σ for its root sum. The trace equals c(σ−σ̄). Since j is imaginary and c real, multiplying by j/2 gives the symmetrization of jcσ, which preserves the additive character.
- 165–193. Replace the character of the residual unipotent by besselChar on all of r. Centrality gives classPoint c = inclXFin(c.out η⁻¹), hence this point belongs to the finite Bessel group.
- 194–218. Transfer the finite coset condition to lattice coordinates with the factor ι(η). Define the section (s,h_c) and the homomorphism sending a class unipotent to its real component.
- 219–247. Equivariance of the real homeomorphism transports the cutoff sum of one. For u in U_c the conjugate h_c⁻¹u_f h_c is a finite Bessel element in J, giving the exact right correction to the section.
- 248–271. Split the section into a real point and an embedded finite Levi element. The real Levi has trivial finite component, and right translation cancels η⁻¹ against η, leaving the value at c.out with inverse real action.
- 272–302. Choose g₀,t from the full Bessel integral. Invert the real Bessel variable using unimodularity. The inverse character becomes the original character, and inversion of the Levi action gives the section formula.
- 303–324. Moving the quotient assumes a continuous integrable type kernel, a test form at principal level, and measurable U_c-invariant W integrable with the real cutoff. Combine the three factors on R∞ × G∞.
- 325–351. The rational move and right correction prove simultaneous invariance. Boundedness of y controls the product integral with the cutoff on R∞. Reproduction at sg₀ and the cutoff swap give the equality.
- 352–374. Finite lattice coordinates preserve the unipotent condition. For k in J′ take the finite Levi component a and residual (1,k inclXFin(a)⁻¹), unipotent by projection.
- 375–399. Conjugation by the η inclusion normalizes U, so the level factor criterion puts a in sourceLevel and the residual in the transformed kernel. Its finite character is trivial and all real waves equal one.
- 400–424. Factor a right J′ translation. The Levi element fixes the η-translated source form by centrality, and the unipotent has trivial projection and character. Thus the source function is right invariant.
- 425–446. Write r = n inclX(a), decompose a_fη = δ c.out k and approximate n by rational u with conjugated error in principal level. Use the rational Bessel multiplier inclX(δ⁻¹)u⁻¹.
- 447–477. In class coordinates the moved finite component gives ι(k) times the inverse error. Conversely two passing coset tests yield a principal translate for a rational Bessel element, forcing equal classes and a U_c witness.
- 478–509. Restrict each cutoff to its finite coset by a measurable indicator. To normalize their sum under rational Bessel translation, reindex the counting sum after moving the argument into some class d.
- 510–538. Embed U_d injectively into the rational Bessel subgroup. Uniqueness confines nonzero terms to class d and this image. The right correction leaves its finite test true and the cutoff sum is one.
- 539–562. For measurable rational-left and J′-right invariant F integrable on [R], seek a class decomposition with one nonzero scalar. Obtain that scalar from the finite-coset integral lemma at J.
- 563–588. The summed cutoff is almost everywhere finite and gives an integrable weighted product. Domination gives each class separately. Right invariance separates the section value from the finite indicator, yielding integrability on each real slice.
- 589–610. Convert the quotient integral via the cutoff, pass toReal through the almost everywhere finite sum and integrate each class. Record the coordinate evaluation of a source form at c.out.
- 611–633. The period identity is simultaneous in source ψ and conjugate-type level test y. Choose g₀,t from the pairing formula and rescale t by vol J divided by the nonzero class decomposition scalar.
- 634–653. Odd string length makes W equivariant. Cocompactness and the class formula give cutoff integrability, and combining rational and level invariance removes the right correction under U_c.
- 654–676. Apply the class formula to W(r)y(rg₀). Fold the series, insert the integral pairing and move the quotient using the conjugate kernel. Absorb the ratio of the two volume factors into the functional.
- 677–705. For the given data verify the generic constant identity by expanding the grading and using j ≠ 0. Obtain one point and functional and reduce equality of linear maps to testing all inner products.
- 706–729. Take ψ to be the central translate by latticeScale 0, undone by η. The conjugate of each test form has principal level. The period identity and function formula for poincareMap then give matching Petersson products.
- 730–755. Choose besselPoint and besselForm from the simultaneous existence result. Define poincare by poincareAt for that choice and recover its exact factorization through the centrally translated source coordinates.
