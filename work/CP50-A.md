## Lib/PadicComparison/Crystalline/ComparisonMap.lean | 1–1278

- 1–33. The target is period cohomology of p-adic tests. The eventual spanning statement needs finiteness and a comparison of the two scalar structures on the divided-power quotient.
- 34–66. Charts become étale over monoid algebras after adding roots. Lines compute cohomology with the twist included. The introduction explicitly leaves filtration and the étale identification outside this comparison.
- 67–101. Localization supplies flatness for Bmax. Coefficients tensor the test algebra with it. The period structure controls ξ and τ before imposing the extra conditions on μ.
- 102–137. Require p³ dividing μ and invertibility after localization. Factor through θ since ξ lands in the divided-power ideal. Thus an untilt maps to the class of its Teichmüller lift.
- 138–172. Precompose by Frobenius to exponent max(N,3). Powers of (p,ξ) give the cubic bound and divisors of μ give units. Centrality gives equivariance. The constant coefficient test puts the chosen lift of y in (p,ξ) after twisting.
- 173–209. Thicken the tilt via the completed Witt tensor, using regularity for torsion-freeness. The quotient transformation respects Ainf because the two actions agree after θ.
- 210–240. Invert the θ isomorphism and extend the Witt map to the reduced thickening by adjunction. On θ(x) this cancels to the completed class of 1⊗x.
- 241–271. Comparison restricts in all degrees. A reduced Witt map factors through coefficient zero since the quotient kills p. The complete torsion-free test supplies a unique lift.
- 272–306. Uniqueness on W(O♭) gives scalar compatibility and uniqueness on W(b) identifies all competing lifts. Represent the crystalline side through the period algebra of perfect π-regular b.
- 307–343. The θ formula checks the square. Use completion, adjunction and unique lifting on one side and tilt adjunction on the other. The reduced ring is complete since p vanishes. Begin transfer from almost coefficients.
- 344–377. Flat base change promotes almost acyclicity to the period comparison. For an étale lift T over W=Ainf[G], give Witt vectors of its reduction a W-action via Teichmüller monomials.
- 378–406. Check coefficient zero on scalars and monomials. Identify the quotient by its kernel with b and use formal smoothness into the complete Witt ring to lift t↦1⊗t, respecting Ainf.
- 407–435. Lift residues for surjectivity modulo p. Cancel monoid base change and tensor the reduction sequence to reflect p-divisibility. Regularity in the Witt target permits iteration to every power, yielding comparison on completions.
- 436–466. Lift B étale along the surjection from Ainf[G]. Base change to O♭[G] gives a perfect algebra and transitive flatness gives π-regularity, so the Witt construction applies.
- 467–498. Transport along the represented functor isomorphism induced by B≃O_C⊗T and adjunction. Next the nonintegral exponents require a factor of p in addition to the twist difference.
- 499–530. For a=m/l the l-term geometric sum vanishes under θ. Coprimality makes the m-term sum a unit modulo divided powers and hence upstairs. Factor the power differences and split rational exponents by floor.
- 531–565. Form the envelope of t−v in A[ℚ≥0]. The monomial character at one reduces to t, giving the canonical root system together with the inclusion of A.
- 566–598. Lift a reduced character uniquely. The value at one ensures the combined monoid algebra map takes t−v into the divided-power ideal, so its extension realizes both components.
- 599–630. Competing extensions agree by character injectivity and equality on A. For exactness make γ an A-endomorphism using the fixed inclusion and record the Teichmüller character separately.
- 631–668. Use the fractional monomial times divided-power basis before completion. Lift invertibility of v and apply koszulExact_pd_line with q=μ. Check the two eigenvalue rules separately. A nonzero fractional index has denominator above one.
- 669–705. Represent the shifted universal point by γ. Its reduced twist lifts uniquely to the full character identity, while the second component fixes A. The preceding exact pair therefore gives the line by acyclicity.
- 706–740. Resolve the free abelian functor of Y by two induced copies with the natural number shift. Closed classes thus descend from the induced functor.
- 741–777. Require representability with the full tuple of roots and lines for both comparisons. The empty tuple gives representability directly. For the successor pull back at the first unit and check lines fibrewise.
- 778–810. Combine the first root with the tail for induction after forgetting the action. The shifted product carries that bijection back to the action category by the resolution. Compose with both lines to descend.
- 811–845. For p-adic tests the almost comparison gives a line and flat base change after forgetting the action. Restore base change via the same shifted product argument before promoting coefficients to periods.
- 846–882. Base change the chart over the polynomial ring to O_C[(ℚ≥0)ᵈ]. Characters give the universal tuple. Agreement on constants and variables glues the point and roots through the tensor pushout. Restriction to both factors forces uniqueness.
- 883–917. To descend flat base change on reduced points, cover a reduced algebra map by choices of representatives of each value. No multiplicative lift is required.
- 918–951. Quotient representatives ensure coverage. For each Čech degree use polynomial variables for all copies, enveloping the evaluation kernel. Evaluation is onto via copy zero. Its factorization through reduction respects scalars.
- 952–986. Variables give the universal lifts. On any tuple, polynomial induction identifies reduced evaluation with the common map after π. Hence the kernel admits divided powers, and the lifts themselves determine the point.
- 987–1022. Equality on variables now identifies the Čech point condition with extension to the envelope. Pass representable flat base change to the charting subfunctor by adjunction on coordinate rings and closedness. Introduce the counit on coefficients.
- 1023–1060. Compose the adjunction comparison with restriction. The crystalline comparison inserts 1 on the tensor side. On points first reduce via θ and then change the R-structure using i.
- 1061–1100. Flatness preserves regularity through the tensor and subsequent completion. Mapping into complete tests removes completion, giving the base change adjunction. Naturality in the source follows on 1⊗x.
- 1101–1135. For the completion criterion assume finiteness after extension to Bmax in every degree. Obtain adic coordinates over the complete DVR and use flat base change to express the uncompleted cohomology as a tensor.
- 1136–1167. Under the criterion’s divisible-kernel hypothesis each coordinate of the kernel vanishes by derived completeness and successive approximation. Thus a relation after completion yields S-relations in every coordinate and independence survives.
- 1168–1198. A family realizing the rank remains independent after extension to Bmax. Finiteness bounds this rank and closes the reduction criterion. The spanning theorem assumes i invertible and finite period groups in all degrees.
- 1199–1228. Regularity of p implies torsion-freeness over S since every nonzero scalar divides a power of p. Use flat base change on V and compare completed coefficients via the adjunction, i and the chart theorem.
- 1229–1253. Compose flat extension to Bmax with comparison. Transport finiteness back through this equivalence to justify completion, then combine with S to Amax base change to obtain the double tensor description.
- 1254–1278. The right triangle identifies the image of 1⊗1⊗z with crystalline pullback. Testing the quotient by the span on these generators makes it zero. This proves spanning over Bmax without asserting integral surjectivity.

## Lib/PadicComparison/CrystallineFrobenius.lean | 1–827

- 1–31. The overview separates primitive comparison with almost coefficients and finiteness from period maps, whose bijectivity requires properness and charts over Ω.
- 32–65. The desired relation composes linear Frobenius with pullback. It uses inverse residue Frobenius on the Galois side. The Hodge–Tate existence statement is surveyed separately. Cancellation counts integer weights in each fibre.
- 66–100. Linear Frobenius is specified by its effect on fixed periods when realizable. To extend field relations to tests the first input is a divisibility estimate for products of ideals in valuation rings.
- 101–128. Choosing one offending element per factor would force xⁿ⁺¹ to divide xⁿ by total divisibility, impossible for a nonzero nonunit. Pull a zero product of primes back from the noetherian quotient.
- 129–160. Apply the congruence in the fraction field of the prime quotient, where p and the specified ideal vanish. Separatedness detects agreement of the quotient points over that field.
- 161–199. Commute Frobenius with passage to the fraction field. More generally if ρβ kills the prime, factor it through the quotient and pull back cancellation, checking the composite on each ring element.
- 200–235. Obtain a common finite type presentation through which all test points factor. The extended ideal in its noetherian ring contains a product of M primes above it. This M precedes the choice of z and of test.
- 236–268. Base compatibility transfers divisibility to the generators. In each cell z divides nonzero p and a power of z is divisible by the nonunit p. Select a prime per cell and group by idempotents summing to one.
- 269–302. Choose an idempotent outside the maximal ideal. Inverting it and killing z forces the selected prime to vanish since z divides its idempotent-weighted image. Pull back the prime quotient relation.
- 303–340. Matching twists of the common scalar ring define a tensor ring map. Naturality follows on pure tensors. An infinite domain cannot satisfy the polynomial identity X^q=X with q>1 by monicity.
- 341–376. Pair the action on Amax with Witt Frobenius on the twisted tilt. Equivariance ensures balancing. Complete the resulting natural map over ℤ and record the formula on completed pure tensors.
- 377–402. Express a test element as an untilt. The θ formula identifies reduced twisting with raising to pᵃ. In O_C take an (M+1)st root of a generator of the extended ideal to meet both divisibility bounds.
- 403–431. Since s fixes the base, the residue law for its inverse forces pᶠ-power to fix R/𝔭. Define Teichmüller reduction as a ring map by factoring through coefficient zero modulo divided powers.
- 432–465. Index crystalline classes over W(k). Given agreement on Teichmüller lifts and pᵃ-power fixing k, Frobenius on reduced tests respects the two R-structures. Naturality uses preservation of powers.
- 466–498. At a=0 the map is the identity on elements, so bijective. To fix W(k) upstairs require a unique Witt lift and surjectivity from R onto k.
- 499–533. Lift coefficient zero back to R then use an untilt. Equivariance, invariance of the R-image and the power law on k show that the transformed map lifts the same residue map. Uniqueness fixes the Witt image.
- 534–564. Assume J takes C z on the charting subfunctor to the untwisted pullback. Form the twist comparison by extending τ to β on period coefficients. Fixed Witt scalars make τ into a map κ of crystalline tests.
- 565–591. Twisting points then reducing and applying κ gives Frobenius reduction. On coefficients β sends 1⊗x to 1⊗τx. Moving κ through pullback identifies the composite comparison.
- 592–622. Frobenius fixes the required prime-field Witt coordinates, enabling J-equivariance. Inclusion commutes with twisting points. Substitute the assumed restriction of C z to get the action formula.
- 623–655. For the sum on a single period require descent, density, crystallinity, fixed periods and an action formula. The local cancellation hypothesis allows arbitrary reductions killing x₀ and p and inverting a chosen local element.
- 656–687. Intersect the finitely many inverse images of V to get a dense subfunctor on W. Evaluate linear Frobenius on fixed periods and use naturality of J. Every term now pulls back the same z, reducing the claim to the relation locus.
- 688–712. Apply the local relation to the test map followed by period reduction, which kills x₀. Identify the resulting points by composition. The main theorem requires Y charted over both bases and W over Ω.
- 713–745. The conclusion joins crystallinity with a Bmax-linear operator sum, applying linear Frobenius before pullback. Choose a Kummer chart and use the place embedding to give R its map to O_C.
- 746–776. The inverse Frobenius element has positive exponent, hence the residue domain is finite. Choose x after the local bound M. Twist the period algebra to kill x, then lift the induced residue map uniquely from W(k).
- 777–802. Check Teichmüller compatibility. Zariski descent and J identify periods with cohomology on V. Choose C z over the exponent-zero pullback and state the action formula.
- 803–827. Witt fixedness proves the action formula. Apply spanning over W(k) using the exponent-zero isomorphism and finiteness transported in each degree. At zero every generator is fixed, giving crystallinity. Extend the single-period relation by linearity.

## Lib/General/NumberTheory/LargeResidueField.lean | 1–163

- 1–39. Seek cofinally large residue fields compared to ramification. The spectral norm expresses ‖x‖ to the minimal-polynomial degree as the norm of its constant coefficient. Below one, discreteness over ℚℓ bounds this by ‖ℓ‖.
- 40–70. A uniformizer to its degree is therefore divisible by ℓ, so ramification is bounded by any containing field degree. A root of order dividing ℓᵏ−1 is fixed by ℓᵏ-power and its iterates.
- 71–100. Reduce the powers parametrizing Galois conjugates modulo k. Separability bounds the degree by k via the root count. A prime-to-ℓ integer m has unit norm, preparing the reduction of a primitive root.
- 101–132. A nonzero ζʲ−1 divides the unit m, so cannot reduce to zero. The residue order gives the cardinal bound. With j=2a+1 take k=2j to beat ak+1 by ℓᵏ−1.
- 133–163. For initial degree d choose a=cd. The cyclotomic compositum is Galois of degree at most dk and its integers contain the old ring and ζ. Thus ce+1 is below the residue cardinal frequently, without an unramifiedness calculation.

## Lib/Cyclotomic/Voronoi.lean | 1–461

- 1–32. Seek a single controlled nonzero integer. Bernoulli sums supply eigenvalues after parity correction, and the floor sums will be related by congruence. The multiplier w must work simultaneously for all eligible m.
- 33–65. Congruence to one gives coprimality. Prove (i+1)! Bᵢ integral by strong induction, isolating the top Bernoulli term and absorbing lower denominators with i!/(k+1)!.
- 66–95. Subtract the constant term and scale B_{e+2}(X/N). For degree k+1 the complementary index j satisfies j+k=e+1. At k=0 the binomial coefficient supplies the missing factorial factor, and N≠0 clears powers.
- 96–132. The resulting integral polynomial has finite difference N(e+2)! t^(e+1) at step N. Telescope u steps, identify the derivative β at a, then cancel N from the quadratic remainder to obtain the congruence modulo u².
- 133–162. Separate the primewise divisibility from the character congruence. Zero symmetry and nonvanishing at 1+e identify the trivial zeros at −e by the gamma parity, including imprimitive characters.
- 163–190. Evaluate the scaled integer β at a/N through Hurwitz zeta on the closed unit interval. Sum against χ and use the Nᵉ normalization of L to leave −(e+2)!(e+1)N times L(χ,−e).
- 191–221. Opposite parity now gives nonvanishing. In the elementary congruence multiplication by c permutes residues modulo f=Nm by both coprimalities. Reindex the unscaled sum and reduce to each summand.
- 222–256. The new representative is ct−f⌊ct/f⌋ with unchanged character. Keep the linear correction to its power modulo f². Split the long interval by residue classes using induction on the number of blocks.
- 257–283. Replace factorial-scaled progression sums by mβ modulo m². Combine with the congruence modulo (Nm)² and use injectivity of nonzero natural scaling to cancel m, losing one power.
- 284–315. Translate the column by the row unit to diagonalize g(t/s) on character vectors. Nonunits contribute zero. A vanishing integer determinant would give a nonzero complex left kernel vector orthogonal to every character.
- 316–350. Sum the pairings against inverse character values to recover each coordinate times φ(N). For the magnitude estimate dominate the paired Fourier terms by six times the inverse squares and use π²<17.
- 351–382. At least one of 1+N and 1+2N is prime to the chosen prime. Include both pairs of factors and bound the product with the determinant by replacing factorials and bases by powers and using φ(N)≤N.
- 383–411. Choose the integral Bernoulli values uniformly. Double them and add the signed correction at 1 and the unit correction at −1 to define the function used for the matrix on units.
- 412–436. For matching parity the correction is ±2 and the analytic term vanishes. Otherwise only the nonzero analytic term remains. Multiply the absolute determinant by the four factors and bound individual entries using the Fourier estimate.
- 437–461. The determinant bound controls X and the two candidates give primewise divisibility. Apply the adjugate at coordinate one in the target domain. The eigenvalue divides X, so opposite parity and the Bernoulli congruence yield w independent of m.

## Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean | 1–1034

- 1–32. Take roots of Jacobi quotients and sum commutator exponents with derivatives and character weights. The unit group is written additively, so subtraction represents division. Frobenius with exponent one means inertia.
- 33–65. The goal includes normalization at a fixed γ and compatibility between adjacent prime sets. Define principal-unit membership by the valuation of the difference from one.
- 66–94. A unit mth power implies a unit, so dividing the Frobenius congruence by its power preserves the valuation bound. When m is a local unit, reduction separates mth roots and injectivity recovers the exponent.
- 95–124. Inertia fixing μₘ fixes μₘₐ for local-unit a by taking ath roots of fixed units. Restrict local inertia through a place embedding to realize a prescribed prime-adic unit character value.
- 125–159. The ℓ-part of m controls the cyclotomic scalar on m-torsion. Reducing modulo N handles ψ. Cyclicity of the prime residue units gives a homomorphism to ℤ/k hitting one when k divides q−1.
- 160–189. Conjugates act identically on roots of unity. Formulate abstract shift independence using insertion, congruence and a distribution identity up to changed shifts. Induct strongly on the prime set.
- 190–219. Change one prime r at a time. The correction is (dᵣ−fᵣ) times the difference between the full translate sum and its zero translate. Distribution followed by induction on the erased set kills this correction.
- 220–254. Define derivativeSum by a product of weighted translation operators followed by evaluation against aᵉψ(a). The empty set leaves the character sum. Inserting q acts on the input first.
- 255–293. Prove equivariance on M-torsion by substitution. Reindex the base sum by the cyclotomic unit, then each derivative by vu. Adding L(v) to the shift cancels the translation of its weight.
- 294–325. For a fresh r congruent to one at the base level use the identity Galois element and its representative r. Distinct primes make r a unit at each old prime. Taking representative one gives dependence only on the specified torsion and shifts.
- 326–361. Reduction of the cyclotomic unit modulo every q gives the required shifts. At empty level target the annihilation of the sum for s when the sum for a s(x)−s(ax) vanishes.
- 362–394. Rewrite the integral sum in the quotient as a derivative sum. Equivariance and vanishing absorb a into the character, raising e to e+1. Define commutatorLog by a chosen inverse valid on the root subgroup.
- 395–425. Apply −γ to the commutator difference to certify root membership. Local constancy follows from the orbit under conjugation. The composition law compares three exponents when gy/y′ is torsion.
- 426–459. Apply g to the first root and use identical actions of conjugates on gy/y′ to get at=s−s′. Choose inertia with cyclotomic value v⁻¹ modulo q and one modulo M to undo the translated unit.
- 460–489. Compare y and y′ after removing reference powers rˢ and rˢ′. The inertia differences then lie in principal units. Matching their combination with the root of exponent asb−t−s′b forces equality modulo m.
- 490–529. Write the lift increment as 1+mk. Inertia and Frobenius errors and k multiples of the given congruences are principal units. Reindex by multiplication by v and account for residue zero separately to telescope.
- 530–562. Apply telescoping with conjugated inertia and Frobenius at δB. Unit and congruence hypotheses at every place over q permit this move. Transport the resulting principal unit W(δ) back by δ⁻¹.
- 563–597. Finite-order distribution and the torsion errors make W(1) torsion, hence γ acts on it by a power. Subtract the transported W(γ⁻¹). Agreement of conjugates on the errors gives the derivative minus Frobenius congruence.
- 598–633. Require cocycles unramified over the cyclotomic field off ℓ,p,S, vanishing at γ, and a matching inertia value after adjoining q. Jacobi equivariance holds on chosen roots up to ℓⁿ-torsion.
- 634–668. The commutator fixes μ_M, so the exponent formula holds on M-torsion. Jacobi distribution gives a finite-order quotient of the product of translated roots by the scaled root, on which conjugates agree.
- 669–701. Injectivity turns the product identity into distribution of exponents. For r≡1 modulo cNℓⁿ separate the condition for Jacobi distribution from the one for prime substitution. Apply abstract shift independence.
- 702–733. Compare y(x) with y(ax) using the inertia exponent lemma and the floor differences as orders. The bottom consequence assumes vanishing of the empty derivative on all inertia at the chosen place.
- 734–767. A tame generator moves a root of the uniformizer by exponent one. The Jacobi order formula makes the residual factors units and the level congruence fixes the requisite roots. Apply empty-level annihilation before setting up the cocycle law.
- 768–796. Evaluate the three-exponent rule at x and ax. Equivariance translates it to derivative sums, and shift independence removes the new weights. The extra scalar a gives the character cyc^(e+1)ψ.
- 797–828. Conjugating γ by itself gives zero exponents on the only torsion points read. At the exact product level combine the cocycle rule with the remaining local constancy and inertia obligations.
- 829–855. Finitely many b/M suffice for local constancy. Away from the exceptional primes the cofactor of N is a unit, so inertia fixing μ_N fixes μ_M. With unit reference element and exponent zero all commutator exponents vanish.
- 856–890. To compare adjacent levels fix an inertia element undoing v at q. Lift L to integer weights. Translated arguments are killed by qM. The upper level gives units at every place over q and the lower level supplies congruence.
- 891–915. The weight increment reduces to one. Frobenius carries the zero translate to the scaled argument and inertia undoes v, each up to torsion. Use upper-level distribution and telescoping, then separate roots by q coprime to ℓⁿ.
- 916–947. A fresh q is coprime to M by its base congruence and distinctness. Combine the two congruences for p to obtain the upper level. Choose one inertia element valid for all arguments.
- 948–978. Insert the new derivative, replace its inner sum by the Frobenius exponent at qx and remove the shifts after prime substitution. The final statement keeps the bottom annihilation conditional on inertia vanishing.
- 979–1006. Give O/ℓⁿ its residue algebra structure. Choose a single Jacobi family from exists_isJacobiFamily, roots for all x and character weights for primes in P. Define κ with zero shifts.
- 1007–1034. Each subset level divides p−1. Apply the local cocycle, normalization and adjacent-level lemmas at these levels to assemble the system. Return the conditional floor-sum relation separately at Nℓⁿ.

## Lib/GaloisRep/Hilbert90/UnitaryGroups.lean | 1–508

- 1–31. Distinguish the profinite unitary equation with congruence control from the finite idele equation. The former assumes commutation with star and a fixed c with unit difference from its conjugate.
- 32–64. Coefficient action followed by substitution descends to O[X]/Q when the transformed Q is divisible by Q. Prepare a substitution using an inverse of 1+mX modulo Q.
- 65–97. Evaluate Bézout at B. For k=0 substitution gives B, and for k=1 right multiplication by the inverse recovers C. Iteration on coefficients and semiconjugacy transfer tameness to the quotient.
- 98–131. The substitution evaluated at Y is Yᴴ. Characteristic polynomial divisibility under polynomial evaluation, together with transpose invariance, gives the needed divisibility by Q. Coefficient action fixes the inverse by uniqueness.
- 132–164. Check commutation on constants and X. The starred substitution ρ squares to identity. For k=1 it sends 1+mX to w, so ρ(w)w=1 and the two negative signs cancel.
- 165–199. Restrict ρ to the θ-fixed subring F using commutation. Tameness at zero gives profiniteness there. Track the two congruence levels mX and m for the two cases.
- 200–234. The difference c−star c supplies tameness of the involution. At k=0 invert a norm preimage of the fixed unit. At k=1 the unit has norm one and Hilbert 90 produces a splitting congruent to one.
- 235–261. Lift the cofactor in F to a polynomial y fixed modulo Q. IsTwistedRoot separates the fixed-value condition from the inverse and norm identities requiring tameness at m and the star equation requiring the root relation.
- 262–293. To produce polynomials valid for all roots, deduce coprimality of 1+mX with the characteristic polynomial from matrix invertibility. Construct θ and ρ using invariance and transformed divisibility respectively.
- 294–325. Monicity provides a finite power basis and thus profiniteness. Solve first on the fixed ring. Under level tameness write the unit as a θ-norm and represent its preimage and inverse by polynomials congruent to one.
- 326–358. Evaluate the norm using iterates. Under the relation at B, evaluation converts ρ into star and transfers the splitting equation. For a hermitian h specialize to Y=h−1, m=1 and k=0.
- 359–389. The adjoint of the evaluated solution gives the fixed frame of shape 1+W(h−1). For unitary descent first split in GL at level m. Unitarity makes the resulting Gram matrix τ-fixed.
- 390–420. Right multiply the GL solution by the fixed frame. Expand kᴴk−1 as m times W+Wᴴk to preserve congruence. Fixedness preserves the coboundary equation. The finite idele section changes to a semilinear argument.
- 421–451. Iteration of adeleMap agrees with powers of the automorphism. Use an idempotent to choose the larger multiplicative valuation of two solutions at each place, giving a common divisor.
- 452–480. Where u vanishes both solutions vanish. Else valuation preservation and cancellation give consistent choices at pulled-back places, so the divisor solves the same equation. Form x↦uσx.
- 481–508. Norm one makes the order iterate trivial. Descent gives a nonzero scalar times every element in the span of solutions. By induction every span element has a solution divisor, so applying this to one supplies a unit.

## Lib/General/Groups/CongruenceSubgroups.lean | 1–481

- 1–33. Integral, congruence and unitary groups will use several topology and measure constructions. Strict comparison of integer weights on a finite type is well founded, giving induction even for negative weights.
- 34–67. Surjectivity reindexes quantifiers and bijectivity reindexes finite sums and products. Package all four rewrites together with a small target universe.
- 68–100. Pull compact sets back along closed subtype inclusions and take continuous images. Open and closed preimages are immediate. Continuous functions are integrable on compact sets for measures finite on compact sets.
- 101–138. Pass from compact support to global integrability, including compact domains. Obtain Polish units by the closed embedding recording inverses. Use measurable embedding of the value projection for their Borel structure.
- 139–172. Derive matrix instances under the appropriate size and topological assumptions. Use product measure in finite dimensions. Submatrices of identity select columns by right multiplication. Define sign diagonals.
- 173–201. Sign diagonals square to one. Diagonal units define a homomorphism into GL. For transposition transpose the inverse as well, and for an off-diagonal transvection negate its coefficient.
- 202–238. Define intGL as the image from the subring. Lift both a matrix and its inverse entrywise and reflect their product identity by injectivity. Read the lifted entries to map into GL over another ring.
- 239–270. The kernel condition tests whether the differences from identity die entrywise. For selected rows modulo a submodule, closure under division follows by multiplying the row differences by the integral inverse on the right.
- 271–306. Entrywise maps commuting with star transport Gram matrices. The product identity gives composition of changes of form and reversal by inverses. Define U J as the stabilizer in GL.
- 307–337. Specialize to sign matrices. The identity Jg⁻¹=gᴴJ gives the explicit inverse when J squares to one, and the adjoint for the identity form. Left action preserves paired matrices.
- 338–370. The vector pairing follows by dot product identities. For invertible J, preservation proves invertibility of the candidate. A star-compatible embedding reflects preservation as well, so entrywise descent suffices for membership in its image on U.
- 371–402. If xᴴJx=J′ then conjugation by x takes U(J′) to U(J). Cancel the unit determinant of J to obtain the norm-one determinant homomorphism. Continuous scalar maps induce continuous group maps.
- 403–429. Closedness in GL follows by equalizing the Gram map with a constant. Local compactness and Polishness descend. Prescribing identity entries gives a closed subgroup by continuity on the closure.
- 430–455. The inverse graph M↦J⁻¹MᴴJ recovers the closed embedding into matrix space for invertible J. In the complex identity case membership in the standard unitary group supplies entry bounds.
- 456–481. Take the preimage of a compact product of discs to prove compactness, including the all-positive sign case. Under σ-finiteness and measurable addition the product volume supplies additive Haar measure on finite function and matrix spaces.

## Lib/Adelic/Unitary/Defs.lean | 1–590

- 1–38. Fix a CM field, common archimedean sign pattern and finite identity form. The overview distinguishes the integral subgroup, open levels inside it and the rational space with an adelic point used for the lattice and mass.
- 39–74. Check finite adelic matrix equality at every finite component. For full adeles combine equality of all infinite evaluations with equality of the finite parts via product extensionality.
- 75–105. Insert a local matrix as 1 plus the insertion of its difference from identity. Evaluation gives the matrix at the chosen place and identity elsewhere. Equality for GL follows from matrix extensionality.
- 106–138. Identify intGL with units over the matrix subring to transfer openness and compactness. The selected-row congruence subgroup is open by continuity of the submatrix of g−1.
- 139–172. When the level submodules shrink to zero the matrices tend to identity entrywise. Inversion preserves each principal subgroup, so inverses converge too, as required by the topology on GL.
- 173–206. Define the local double coset set by entry bounds on g and g⁻¹ and a prescribed determinant valuation. Package Gf as the identity-form unitary group with continuous vector action and simplification rules.
- 207–238. Restrict homomorphisms with unitary image and compare elements by their GL values. Define K₀ using intGL. Multiply the family of complex sign groups by Gf to obtain G.
- 239–264. Include Gf at infinite component one and record the matching standard adelic form. Having level means right invariance. The local Hecke operator acts by the indicator of the basic set relative to local integral GL.
- 265–297. Evaluation after star uses the conjugate place and local conjugation. For matrices transpose as well, so the starred single-place insertion is identity away from its conjugate place.
- 298–329. At split w multiply the insertion by the adjoint of the inserted inverse. Check unitarity at w, its conjugate and elsewhere. Componentwise multiplication gives a homomorphism and evaluation at w retracts it.
- 330–359. Reduce K₀ through maps of the integral adeles. SupportedOn requires identity outside S and its conjugate together. LocalLevel prescribes subgroups on S, while trivialOn imposes identity on S.
- 360–389. Specialize reduction to a residue field. Membership in K₀ only tests entries because integral adeles are star-stable and the inverse is the adjoint. Intersecting with the closed unitary subgroup yields compactness, and openness pulls back.
- 390–415. IsLevel requires containment in K₀ and openness. Relative index also makes sense for arbitrary subgroups with zero for infinite index. Assemble the full invertible matrix from local archimedean and finite data.
- 416–444. Verify the standard Gram equation at each infinite component and on the finite part. The inverse to the resulting group isomorphism uses U.map on the projections. Read the adelic matrix from this isomorphism.
- 445–474. The matrix respects identity and products and is continuous by the two families of entry projections. Both groups receive local compactness and Borel structures. Open levels are closed inside compact K₀, hence compact.
- 475–504. Normalize Haar measure on Gf by K₀ of mass one. With a CM type, a Space records the rational J and the adelic x realizing the prescribed Gram matrix.
- 505–534. Conjugation by x returns rational coordinates. The rational embedding therefore uses x⁻¹γx, with full and finite images Γ and Γf. Rational vectors go to x⁻¹y semilinearly.
- 535–563. Select vectors with integral finite components after this basis change to form the additive base lattice. Set both J and x to identity for the standard space and define mass by classSum of one.
- 564–590. Name the finite rational image for the standard space. Nontrivial CM conjugation moves some element, giving an invertible difference in the field. This alone supplies no integrality condition.

## Lib/GaloisRep/BaseChange/Defs.lean | 1–233

- 1–32. The setup distinguishes polynomial roots, matching of test functions and splitting of cocycles. It uses the identity-form unitary group, with entrywise base change along the star-compatible map of finite adeles.
- 33–65. Define the twisted norm by an ordered list product and append the last iterate in the successor case. Tameness includes trace congruent to one, fixed level, positive period and a restriction on primes where intermediate iterates act trivially.
- 66–95. Profiniteness here means unique hyperfilter limits modulo all positive integers. Entrywise σ gives U.mapEnd. For the twisted conjugate telescope partial products, retaining τᵏy at the right until periodicity applies.
- 96–121. Iterate stability to keep each factor in the subgroup. A semiconjugating monoid map intertwines every iterate, hence the ordered product. For endomorphisms split off the first factor to obtain δ times the transformed shorter norm.
- 122–148. The scalar u selects support through equations with u and 1−u. Idempotence is not assumed. Express a root quotient by a multiplication identity so it makes sense before proving invertibility.
- 149–176. For a realized characteristic polynomial require the determinant condition at every annihilated square matrix and a norm quotient on the designated part. Matching tests σ-fixed polynomials from the two supports. It imposes twisted invariance, equality at matching norms and K-membership of the discrepancy.
- 177–205. CocyclesSplit asks for a K-valued witness trivial off the chosen part, making the twisted conjugate equal to one wherever u=1. Pullback by σ preserves the prime below because the scalar embedding from E is fixed.
- 206–233. In a prime-degree Galois extension any nonidentity automorphism has full order. Distinct powers and cardinality prove bijectivity. Use U.map and U.mapEnd with the induced adelic maps to define base change and Galois action.
