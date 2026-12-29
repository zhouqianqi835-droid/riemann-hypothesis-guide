## Lib/PadicComparison/Crystalline/ComparisonMap.lean | 1–1278

- 1–32. Sets up two comparisons. Restriction from Amax thickenings targets test cohomology. Classes defined over S will span after extending coefficients and imposing finiteness.
- 33–66. Reduces charts to monoid algebras by adjoining roots. States limits of the comparison, including the absence of a filtration or identification with classical crystalline cohomology.
- 67–98. Introduces the twisted Ainf action, localization flatness of Bmax and the coefficient functor D ↦ Bmax ⊗ D on complete p-torsion-free algebras.
- 99–129. Adds p³-divisibility of μ and its invertibility after extension. The image of ξ vanishes modulo the divided-power ideal, so θ induces an OC map with explicit formula on untilts.
- 130–161. Twist by Frobenius to exponent max(N,3). Ideal power bounds on the transformed μ supply p³, while divisibility of μ by τ gives the second unit needed for periods.
- 162–190. Centrality gives equivariance. Express y as an untilt and use p ∣ yᴺ to put its twisted Teichmüller lift in (p,ξ), killing its image.
- 191–223. Completion of the tensor with Witt vectors of the tilt gives a crystalline test by regularity. The quotient is Ainf-linear via θ, allowing passage from Witt vectors to the OC test algebra.
- 224–255. Invert thetaIso to construct the test reduction. Cancellation computes the image of θ(x) as the class of 1 ⊗ x. Comparison requires bijectivity in every degree.
- 256–283. A Witt map to the reduction kills p and factors through the constant coefficient. Lift uniquely to the test, then apply uniqueness on W(OFlat) to ensure Ainf-linearity.
- 284–311. For T mapping to W(b) by a completion equivalence, compare two representable descriptions using the completed period algebra of b. The square commutes by the θ formula.
- 312–343. Use completion, base change adjunction and Witt lifting for crystalline points. On tests use the tilt equivalence and completeness. Transfer almost acyclicity to the subcategory of perfect torsion-free objects.
- 344–375. Lift the almost comparison to period coefficients using flat base change. For T étale over W = Ainf[G], take b by base change to OFlat[G] and recall Witt reduction modulo p.
- 376–405. Send G to Teichmüller representatives so the constant coefficient respects W. Formal smoothness lifts the right tensor inclusion through the complete kernel, and restriction to Ainf gives the desired algebra map.
- 406–435. Lift constant coefficients to show surjectivity modulo p. Cancel the monoid base change and tensor the reduction sequence to reflect p-divisibility. Regularity of p on W(b) upgrades this to all powers.
- 436–467. Lift the OC[G]-étale algebra along θ. Its reduction over OFlat[G] is perfect by étaleness and regular for pFlat by flatness, meeting both Witt hypotheses.
- 468–498. Transport comparison along the isomorphism of representables. For the line computation isolate the divisor p([εᵃ]−1) of μ for a fractional exponent with denominator greater than one.
- 499–530. For a = m/l write both differences using geometric sums in [ε^(1/l)]. The l-term sum dies under θ and the m-term sum is a unit by coprimality and locality. Split rational indices by floor.
- 531–565. Form the envelope along t−v with universal character a ↦ vᵃ. Since the difference lies in the divided-power ideal, the reduced character evaluates to the required image of t at one.
- 566–596. Represent a root system and a map f by lifting the reduced character to χ. Together they send the defining difference into the ideal, so the envelope supplies the map g with both restrictions.
- 597–627. Uniqueness of character lifts forces agreement on every vᵃ. Agreement on A then determines the envelope map. The Koszul calculation requires a twist fixing A and scaling the character.
- 628–655. Reindex monomials to get the pre-envelope basis vᵃyₙ with n!yₙ = (t−v)ⁿ. Lift invertibility of v from the quotient. Invoke koszulExact_pd_line with q = μ and η = [εᵃ]−1.
- 656–686. Verify both scaling formulas. A nonzero index in [0,1) has denominator greater than one, supplying pη ∣ μ. The line statement concerns cohomology including the ℕ action.
- 687–718. Represent the shift of the universal point by γ. Character lift uniqueness promotes its reduced formula to the Teichmüller action and its base map stays fixed. Koszul exactness now completes IsLine.of_acyclic.
- 719–747. The induced short exact sequence uses two copies of the shifted free object on Y × ℕ. Closure transfers a comparison from these copies to Y, enabling descent through one root system.
- 748–779. Require T to represent U with all the roots. With no units this directly represents U. Otherwise form Y adjoining the first root system and use the fibre criterion for lines on each side.
- 780–809. Combine head and tail by Fin.cons to apply induction after forgetting the action. Recover comparison with action by the shifted resolution and isLine_fst, then descend via the two line bijections.
- 810–837. On p-adic tests start with the almost coefficient line and flat base change after forgetting the shift. Recover base change with the action by the same resolution and lift to period coefficients.
- 838–863. Tensor B with OC[ℚ≥0ᵈ] over the polynomial ring. Monoid algebra maps encode tuples of characters. Use both line results and étale comparison for the tensor algebra with the universal tuple.
- 864–895. Constants and variables check the pushout compatibility. The two restrictions determine the descended map uniquely. Introduces spanning for classes defined over S with a second R-structure on reductions.
- 896–925. Cover Hom(G,B/𝔡) by adding arbitrary lifts of every element. Choosing representatives gives full image without requiring a ring section. Reduce flat base change to Čech terms.
- 926–955. For m+1 lifts use variables X(i,g) mapping onto G. The envelope on the kernel yields a common reduced S/𝔡-algebra map, with the variables themselves giving the universal lifts.
- 956–986. Evaluate the variables at prescribed lifts. Polynomial induction shows evaluation reduces to the common point composed with π, so the kernel enters the ideal. Equal lifts already determine equal reduced maps.
- 987–1016. Variablewise agreement identifies universality with unique lifting out of the envelope. Representable base change thus applies and extends to charted V by the closed class and scalar adjunction.
- 1017–1049. Package the adjunction counit as a coefficient map. Compose its comparison with restriction. The crystalline comparison views thickenings over S and embeds coefficients by x ↦ 1 ⊗ x.
- 1050–1077. Apply V to test reduction followed by i to switch R-structures. Flatness preserves p-regularity before completing Amax ⊗ D, so completed base change lands in crystalline tests.
- 1078–1108. Maps from the completion into complete targets correspond to maps from the tensor. Compose with ordinary adjunction and check naturality on 1 ⊗ x. State the conditional cohomology comparison for completion.
- 1109–1138. Assume finiteness after extension to Bmax in all degrees. Use p as uniformizer for adic coordinates on Amax, then separate the flat base change equivalence from the completion map.
- 1139–1167. Under p-divisibility of the kernel, each coordinate sends it into a p-divisible subset of derived complete cohomology, hence to zero. Applying coordinates to a relation gives independence over Amax.
- 1168–1198. Independence survives extension to Bmax, bounding the rank by finiteness and closing the reduction criterion. The spanning theorem assumes i invertible and finite test cohomology in every degree.
- 1199–1228. Every nonzero scalar of S divides a power of p, giving torsion-freeness and flatness of Amax. Use chart comparison, the isomorphism i and the completed base change adjunction to compare coefficients.
- 1229–1253. The equivalence θ transfers finiteness back to extended cohomology with completed coefficients. Apply the completion lemma and compose with flat base change to identify the target with a double tensor.
- 1254–1278. The right triangle identity identifies the image of 1 ⊗ 1 ⊗ z with crystalline pullback. The quotient by the span kills these generators, giving the full span.

## Lib/PadicComparison/CrystallineFrobenius.lean | 1–827

- 1–32. The overview moves from finite mod-p cohomology and flat extension to natural period maps. Bijectivity has properness and charting hypotheses.
- 33–65. Distinguishes operator relations on Bmax from weight witnesses after extension to ℂₚ. The input relation cancels integer coefficients separately on each fibre of the twisted points.
- 66–96. The chosen linear operator needs justification on fixed periods. For transferring field identities to tests, the first reduction asks for divisibility on one entire ideal.
- 97–128. Choose a bad element in every factor. Total divisibility makes their product divide xⁿ despite xⁿ⁺¹ dividing it, impossible for x nonzero and nonunit. Pull back a multiset of primes with zero product in the quotient.
- 129–160. Apply the congruence at the residue field of a prime containing the image of 𝔴. Properness supplies point detection along the injection from the prime quotient.
- 161–193. Frobenius commutes with that injection, so equality fibres persist. When a further map kills the prime, compare its composition with the quotient lift on ring elements.
- 194–224. Common precomposition preserves cancellation. The local statement chooses M before z and the test, then b outside each maximal ideal before any target killing z and inverting b.
- 225–259. Factor all test points through one noetherian affine source. Its prime product gives M. In each valuation cell z divides nonzero p and p divides a power of z, enabling the single-factor lemma there.
- 260–287. Group cells by chosen prime. Their finitely many indicator idempotents sum to one. Inverting one outside the maximal ideal makes ρ kill its prime after β, enough for quotient cancellation.
- 288–319. Introduces the strategy of testing on spanning periods. For a natural tensor twist both factors must act over the same base endomorphism τ.
- 320–348. Check naturality on pure tensors. An infinite domain fixed by q-th powering would annihilate the nonzero polynomial X^q−X identically for q > 1.
- 349–377. Combine the action on Amax with Witt functoriality for iterated Frobenius on the tilt. Complete over ℤ at p to get τ with a formula on tensor generators.
- 378–402. Lift any test element through untilting, then compute reduction on Teichmüller representatives. Take an (M+1)-st root of a generator of the extended ideal and use noninvertibility for p-divisibility of a power.
- 403–432. The inverse in the Weil condition acts by residue powering, while R is fixed. Teichmüller representatives induce a ring map after reduction via the constant coefficient quotient.
- 433–465. Define classes on complete torsion-free Witt algebras. Agreement on Teichmüller lifts and pᵃ-power fixation of k make Frobenius a natural R-algebra map between the two reductions.
- 466–498. At a = 0 the underlying function is identity. To fix the image of W(k) for general a, require a unique lift of ℓ and surjectivity from R to k.
- 499–528. Represent the constant coefficient by y in R, then lift its image through untilting. The Galois part fixes y and Frobenius fixes its residue, so uniqueness identifies the twisted lift.
- 529–559. Assume C lifts the untwisted pullback under restricted J. Combine the integral period twist τ with the action on Bmax to obtain the coefficient comparison β.
- 560–591. Witt fixation makes τ a morphism κ over W(k). Moving twisted reduced points by κ gives the a-th reduction, and on coefficients both paths give 1 ⊗ τx. Transfer κ across the pullback.
- 592–621. Frobenius fixes the required Witt coordinates, activating equivariance of J. Commute twisting with inclusion of V and substitute the given formula for J(Cz).
- 622–655. The relation on Cz requires descent, density, crystallinity, fixedness, the action formula and local cancellation after killing x₀. Each operator first applies linearFrob and then pulls back along uᵢ.
- 656–683. Intersect the inverse images of V to get dense T on W. Inject via J and restriction. Fixedness and the Weil hypotheses permit linearFrob_apply, turning each term into pullback by δᵢ followed on points by reduction.
- 684–712. Localize the relation locus in T. The map into the divided-power quotient after test change kills x₀ and p and preserves invertibility of b. Cancellation there implies the cohomology sum vanishes by descent.
- 713–741. The final theorem needs charting over R for Y and over Ω for both proper schemes. Extract a Frobenius element and identify the place with the pullback along the given embedding.
- 742–770. The prime below the maximal ideal contains p. The inverse Frobenius element gives a positive exponent proving the quotient domain finite, hence a field. Choose V, then M and x from the local lemma and divisibility.
- 771–797. Choose the period algebra killing x, factor through k and lift uniquely from W(k). Descent lets J restrict bijectively to V, so choose C by lifting pullFrob at zero.
- 798–827. Compute the action by Witt fixation. Transport the comparison span through periodEquiv using only the zero-exponent isomorphism. The same exponent proves every s fixes Cz. Their span gives crystallinity and extends the relation by linearity.

## Lib/General/NumberTheory/LargeResidueField.lean | 1–163

- 1–33. The desired inequality is cofinal among coefficient rings. For an element of norm below one start by converting its norm raised to the minimal degree to the norm of the constant coefficient.
- 34–64. Discreteness over ℚℓ bounds that norm by ‖ℓ‖. Applied to a uniformizer this gives ℓ ∣ ϖᵈ, hence ramification index at most d and at most the ambient field degree.
- 65–97. Conjugates of ζ of order dividing ℓᵏ−1 arise by ℓ-power iteration. Reduce indices modulo k and count roots using separability. For a prime-to-ℓ order m the integer m is a unit.
- 98–129. Any nontrivial ζʲ−1 divides m, so cannot reduce to zero. The preserved order bounds the residue size below. Taking k = 2(2a+1) beats ak+1 by comparison with a square.
- 130–163. Starting above a field of degree d, adjoin a primitive root of order ℓᵏ−1 in a finite Galois compositum of degree at most dk. Its integers contain the original ring and satisfy ce+1 < residue size.

## Lib/Cyclotomic/Voronoi.lean | 1–461

- 1–33. Seeks a single bounded nonzero integer across characters and moduli. Parity correction avoids zero determinant, and the multiplier for the congruence may depend on the character and c.
- 34–65. Strong induction isolates (i+1)Bᵢ in the Bernoulli recurrence. Multiplying by i! clears earlier denominators since (k+1)! divides i! for k < i.
- 66–95. Remove the polynomial constant term and rescale X by 1/N. The binomial coefficient supplies the extra factorial factor for the linear term. Higher terms use ordinary factorial divisibility.
- 96–125. Evaluate the integral polynomial and use the Bernoulli translation formula to express a step of N. Induction telescopes the arithmetic progression to a difference of two evaluations.
- 126–150. The derivative at a gives the integer β. Quadratic remainder at uN and cancellation of N supply the congruence modulo u². The bound structure separates primewise divisibility from a uniform-in-m witness.
- 151–182. Zero symmetry with nonvanishing at 1+e reduces negative integer zeros to gamma parity even for imprimitive characters. Cast β to ℂ and use the Hurwitz special value at a/N.
- 183–213. Sum over residues to get −(e+2)!(e+1)N L(χ,−e), nonzero for the required parity. State the first congruence modulo f² with f = Nm.
- 214–244. Multiplication by c permutes residues and preserves χ. Expand (ct−fk)^(e+1) to first order for k = ⌊ct/f⌋. Separately partition the full range into progressions with step N.
- 245–274. Apply the progression congruence in each residue class. Since χ stays constant there, their weighted sum replaces the factorial-scaled power sum by m times the β sum modulo m².
- 275–303. Combine the two remainders and cancel m by additive injectivity. The matrix g(t/s) acts on character vectors via the full twisted sum, since nonunits have character value zero.
- 304–334. A nonzero vector in the complex left kernel would pair to zero with every character. Weighting by χ(a⁻¹) recovers each coordinate by orthogonality. Begin a Fourier norm estimate using ζ(2).
- 335–365. The exponent e+1 ≥ 2 bounds Fourier terms by inverse squares. Discard the factor (2π)^(e+1) ≥ 1 and bound π² by 17. One of 1+N and 1+2N avoids each prime.
- 366–396. Bound factorials by powers and bases by powers of two, then use φ(N) ≤ N to get the sixth-power exponent. The final construction requires e positive.
- 397–428. Choose b from the progression lemma. Add weights at ±1 to twice b. In the vanishing parity the correction is ±2 and otherwise it cancels. Thus the determinant and both auxiliary products give nonzero X.
- 429–461. Bound entries by 64M for the determinant estimate. In the target domain evaluate the adjugate identity at 1 to get eigenvalue divisibility of X. Parity removes the correction so one multiplier works for all admissible m.

## Lib/Cyclotomic/Kolyvagin/DerivativeCocycles.lean | 1–1034

- 1–31. Constructs cocycles from chosen roots of Jacobi quotients. DiscreteUnits uses additive notation for multiplication and the logarithms record exponents modulo lⁿ.
- 32–64. The target includes vanishing at one specified γ and a local Frobenius–inertia relation. Identify principal units by valuation and translate the action on units to that on Ω.
- 65–94. If a nonzero power is a local unit then so is its base, giving the Frobenius quotient congruence. When m is a unit, reduction separates m-th roots and recovers equal exponents.
- 95–124. Inertia fixing m-th roots fixes ma-th roots when a is locally a unit. Above l, restrict a local inertia element with prescribed cyclotomic value via the embedding into the local algebraic closure.
- 125–155. Only the l-primary part of m matters in ℤₗ. On m-torsion the cyclotomic twist acts as aᵉψ(a). Start constructing homomorphisms from the cyclic residue units when k divides q−1.
- 156–187. The generator order permits sending it to additive one. Conjugates act equally on roots of unity. Set up shift independence assuming insertion, support congruence and distribution for the unweighted translates.
- 188–219. Strongly induct on S and change shifts one prime at a time. The derivative on S minus r kills the full translated sum minus F by distribution and induction. This is precisely the unit sum multiplying the shift change.
- 220–251. Multiply weighted translation operators in the monoid algebra before applying the sum over units modulo Nlⁿ. Empty product gives the character sum and insertion applies the fresh derivative first.
- 252–281. In the empty case of equivariance permute units by the cyclotomic value. Since Nlⁿ divides M all evaluated arguments are M-torsion and the scalar formula applies to the quotient.
- 282–314. For insertion substitute vu. The new shift absorbs L(v) and the translated argument remains M-torsion. For a new r congruent to one modulo Nlⁿ take g = 1 since r represents the same residue.
- 315–344. The sum depends only on shifts on S and values on M-torsion. For a general cyclotomic representative modulo M take its unit reductions at each q in S to choose shifts.
- 345–377. Reduce an integer function s to F and identify the empty derivative with its weighted sum. For G(x) = aF(x)−F(ax) with zero sum, equivariance converts a times the sum back to the original after twisting.
- 378–407. Absorb a into the exponent e+1 on lⁿ-torsion. The inverse function defining commutatorLog has a meaningful exponent formula only on the root subgroup, verified by acting on the torsion difference by −γ.
- 408–439. Local constancy descends from the conjugated orbit in Ω. Apply g to the first root identity. Conjugates act equally on gy/y′, giving at = s−s′ by injectivity.
- 440–471. Choose inertia with q-component v⁻¹, fixing M-torsion as M is locally a unit. For the exponent calculation remove powers of r from y and y′ so their m-th powers become units.
- 472–505. The two unit congruences combine to make the root of exponent asb−t−s′b principal, giving equality. Begin telescoping with integer lifts of weights that increase by one modulo m.
- 506–538. Write the error of each weight step as mk. Reindex by multiplication by v and isolate inertia, Frobenius and m-th power errors in the principal units. The conjugated version needs these hypotheses at every place above q.
- 539–569. Define W(δ) using conjugate inertia and Frobenius. It is principal at δB and transports back under δ⁻¹. Distribution up to finite order plus the two root identities give finite order of W(1).
- 570–600. Thus γ acts on W(1) by a power, preserving principality at B. Subtract the transported W(γ⁻¹) and use conjugation on torsion to obtain the desired weighted difference.
- 601–633. A system requires locally constant twisted cocycles with specified inertia vanishing, zero at γ and existence of a matching inertia value for each Frobenius. Jacobi equivariance gives torsion of the root discrepancy.
- 634–666. The commutator fixes level-M roots, justifying the exponent formula. For r dividing M and congruent to one modulo c, the distribution discrepancy has finite order and is acted on equally by conjugates.
- 667–696. All translates stay at level M, so exponent injectivity gives the sum relation. Use the two components of the prime congruence separately for distribution and reindexing, establishing shift independence.
- 697–727. Apply the inertia calculation with s and s′ equal to floorDiff at x and ax. Jacobi equivariance supplies both torsion conditions. State the bottom-level consequence conditional on inertia vanishing.
- 728–755. A tame generator moves an lⁿ-th root of a uniformizer by exponent one. Jacobi orders give the local unit condition and p ≡ 1 fixes the level. The empty derivative identity yields annihilation.
- 756–787. At M-torsion the exponent of gg′ minus that of g at ax equals a times that of g′ at x. Apply derivative equivariance, initially introducing new shifts.
- 788–816. Remove shifts separately after subtraction and combine the factor a with the e-th twist, yielding exponent e+1. At γ the quotient is trivial, so all relevant exponents and their sum vanish.
- 817–846. The exact level Nlⁿ∏I suffices. Intersect finitely many local constancy neighborhoods indexed by residues modulo M. Away from the exceptional primes, all factors of M/N are units.
- 847–876. Inertia fixing N-th roots therefore fixes M-th roots. Use r = 0 in additive notation and b = 0 to get zero exponents. Start comparing Jacobi levels M and qM at a newly inserted prime.
- 877–905. Lift L(q,u) to integers. Level qM supplies local units and finite-order distribution, level M supplies the congruences. The condition L(q,v) = 1 gives the weight increment and the two levels identify the Frobenius and inertia ratios.
- 906–936. The root map converts the weighted difference into the telescoping principal unit. As q is prime to lⁿ this gives exact equality of exponents. Choose v before forming the corresponding inertia element.
- 937–969. Coprimality combines congruences for p into the level qM condition. A single τ works for every x. Insert the q derivative, reindex at q and remove shifts to match the smaller Frobenius value.
- 970–1001. The bottom annihilation is a separate implication. Build the quotient algebra from lⁿ-torsion, use one Jacobi family at all admissible levels and choose roots pointwise.
- 1002–1034. Choose logarithm homomorphisms on P and define κ by the zero-shift derivative. Each subset level divides the full level, supplying all three system conditions. At Nlⁿ obtain the conditional Stickelberger relation.

## Lib/GaloisRep/Hilbert90/UnitaryGroups.lean | 1–508

- 1–35. Separates profinite unitary descent with a congruence from finite idele descent. The former uses a trace condition at zero and a fixed c whose difference from its star is a unit.
- 36–65. Divisibility of the substituted image of Q ensures an endomorphism on the quotient. Introduce the polynomial encoding the adjoint of a matrix via a Bézout inverse.
- 66–97. Evaluate the inverse relation and split k = 0,1, keeping multiplication order in a possibly noncommutative target. Iterating the coefficient map transports tameness to the quotient.
- 98–130. At Y the polynomial gives Yᴴ. Use characteristic polynomial divisibility under composition and transpose invariance. To commute substitutions, θ fixes 1+mX and therefore its inverse class.
- 131–164. Check commutation on constants and X. For k = 1 the involution sends 1+mX to w, so ρ(w)w = 1 restores X on second application. At k = 0 only coefficients change.
- 165–195. Seek a θ-fixed unit g solving the equation with ρ and level mX^(1−k). Restrict ρ to the fixed subring using commutation and compute it on constants and the root.
- 196–226. Tameness at zero gives profiniteness of the fixed subring. The class of c supplies tame involution descent at the indicated level. For k = 0 take the inverse of a norm preimage of 1+mX.
- 227–259. For k = 1 the norm is one and Hilbert 90 supplies the unit. Lift the cofactor of g−1 to y fixed modulo Q. The inverse and twisted norm clauses for z and z′ are conditional on tameness at m.
- 260–291. For an invertible 1+mY with τ-fixed characteristic polynomial Q of Y, coprimality gives the Bézout inverse. Construct the two endomorphisms by substitution for use at every root B.
- 292–321. The monic power basis gives profiniteness of the quotient. Solve for g, and under level tameness take its θ-norm preimage and write this unit and inverse as 1 plus m times polynomial classes.
- 322–352. Evaluation transfers the inverse and norm identities. Under the relation at B it turns ρ into star. For an invertible fixed hermitian h specialize to m = 1, k = 0 and Y = h−1.
- 353–382. Taking Tᴴ gives g = 1 + W(h−1) fixed by τ with gᴴhg = 1. The unitary Hilbert 90 theorem additionally requires tameness at level m and a norm-one cocycle there.
- 383–413. First split in GL by k. Unitarity makes kᴴk fixed. Correct on the right by its fixed frame, using kᴴk−1 = m(W+Wᴴk) to preserve the level.
- 414–445. For finite adeles identify powers of the induced map by composition. Construct a common fixed divisor by an idempotent selecting the larger multiplicative valuation at each place.
- 446–476. The valuation inequalities imply both divisibilities. At zeros of u both solutions vanish. Else cancel the valuation of u to see the selection agrees under pullback of places.
- 477–508. Norm one makes the semilinear iterate identity. Descent puts 1 in the span of fixed points after rescaling by a nonzero scalar. Span induction using common fixed divisors gives a fixed divisor of 1, hence a unit.

## Lib/General/Groups/CongruenceSubgroups.lean | 1–481

- 1–33. Surveys integral and unitary groups, their matrix realizations and topology. Integer-weight induction works on a finite type by well-foundedness of the strict comparison there.
- 34–65. Reindex quantifiers by surjectivity and finite sums or products by bijectivity. Combine the four identities for simplification, restricting the target universe of the bundled sums and products.
- 66–96. Use properness of closed subtype inclusion for compact preimages and continuity for compact images and open or closed preimages. Introduce measures finite on compact sets.
- 97–127. Continuous functions integrate on compact sets or with compact support, automatically on compact spaces. Units are Polish via their closed embedding in the product with the opposite monoid.
- 128–158. Equip matrices with product measurable and measure structures. Transfer Borel structure to units via measurable embedding. The inclusion matrix selects columns of the identity.
- 159–190. Multiplying by the inclusion matrix selects columns. Diagonal signs square to one and families of units give a diagonal GL homomorphism. The transpose uses the transposed inverse.
- 191–220. Negating the off-diagonal parameter inverts a transvection. The range defining integral GL requires entries of both matrix and inverse in O. Lift both and reflect their product by injectivity.
- 221–251. Read an integral matrix over O, turn the multiplicative map into one on units and compose with entrywise change of ring. Mapping to identity is equivalent to killing the entry differences.
- 252–283. Define congruence on selected rows. Under division the difference of the deviations from identity is right multiplied by an integral inverse, keeping each selected entry in the O-submodule.
- 284–313. The Gram formula for a product gives composition and the inverse transports the form back. Define U(J) inside GL by the preservation equation, without requiring J invertible here.
- 314–345. Derive Jg⁻¹ = gᴴJ and the explicit inverse when J² = 1. Reassociate matrix products and dot products to verify both matrix and vector pairing invariance.
- 346–376. Invertible J forces any preserving matrix invertible. A star-compatible ring map transports the form equation, and injectivity reflects it for matrices with an entrywise lift. Basis change acts from U(J′) to U(J).
- 377–405. Check inverse conjugations by cancellation. Taking determinants and cancelling the unit determinant of J gives a norm-one determinant. Continuity follows from the GL map by subtype restriction.
- 406–430. The unitary equation defines a closed subgroup in GL, inheriting local compactness or Polishness. Selected entry equalities extend to closures.
- 431–455. For invertible J the graph of M ↦ J⁻¹MᴴJ recovers the closed embedding of units with inverse, giving a closed embedding into matrices. Pass to the usual complex unitary group for the identity form to use the entry bounds.
- 456–481. Pull back the compact matrix set and use the entry bounds to obtain compactness for the complex identity form. Transfer σ-finiteness and additive Haar measure to matrices through finite product measure instances under the stated measurability assumptions.

## Lib/Adelic/Unitary/Defs.lean | 1–590

- 1–32. Sets up the finite identity form, signed infinite forms and a rational form with adelic point. Distinguishes finite integral levels from the group over the full adeles.
- 33–65. Finite place evaluations detect matrix equality entry by entry. For infinite components compose projection of the adelic product with complex evaluation.
- 66–95. The finite part and all infinite evaluations detect full adelic matrices. Insert one local GL element as 1 plus the supported difference from identity, recovering the original matrix at its place.
- 96–127. Other components of the single insertion are identity. Identify integral GL with units of the matrix subring using integrality of both directions, giving openness for an open subring.
- 128–159. Transfer compactness and use the selected-row map for open congruence conditions. For shrinking principal levels, the bound filter gives convergence of matrices, and inversion stability gives the second coordinate required in GL.
- 160–191. Define local integral GL and specify basic double cosets by bounds on entries, inverse entries and determinant valuation. The finite adelic unitary group uses the identity form and acts continuously on vectors.
- 192–224. For an empty index type Gf is subsingleton. Record coercion rules for products, inverses, identity and restricted homomorphisms. Equality reduces to equality in GL.
- 225–257. Intersect with integral GL to define K₀. Form G as the product of signed archimedean groups and Gf, embedding the latter with trivial infinite component. Assemble the corresponding diagonal form.
- 258–288. HasLevel is right invariance. Use the basic double coset indicator in the local Hecke action. Evaluation of conjugate transpose at a place uses the conjugate place and the local conjugation map.
- 289–318. Outside the conjugate support the starred insertion is identity. For split w multiply the insertion at w by the star of the inverse insertion. Three component cases verify unitarity.
- 319–350. Multiplicativity is componentwise and projection at w recovers the local element. Define integral change of coefficients, support in S and its conjugate, and local membership conditions on S.
- 351–384. Triviality on S is a kernel intersection. Reduce K₀ at a finite place. For a unitary matrix, star stability of integral adeles makes the inverse entry condition automatic from integrality.
- 385–415. K₀ is compact open. A level is open and contained in K₀, with relative index defined even for other subgroups. Combine infinite and finite GL data by pairing entries.
- 416–446. Componentwise preservation of stdForm identifies G with the adelic unitary group. The inverse uses entrywise U.map at the infinite projections and finite part.
- 447–478. The adelic matrix map respects identity and multiplication and is continuous by coordinates. Levels are closed inside compact K₀ since they are open subgroups. Use K₀ to normalize Haar measure.
- 479–509. Record volume one for K₀. A pointed space stores J, an invertible adelic matrix x and the single Gram identity xᴴJx = stdForm after embedding J.
- 510–540. Conjugate by x to obtain rational coordinates and by x⁻¹ to embed rational automorphisms in G. The base lattice consists of vectors y whose transformed vector x⁻¹y has integral finite part.
- 541–565. In the standard definite case J = x = 1. Define mass using classSum for the finite rational image and K₀ with constant function one, weighting classes by reciprocal stabilizer sizes.
- 566–590. Name the standard rational image. Nonidentity of CM conjugation supplies z with z−star z nonzero and hence a unit in the field.

## Lib/GaloisRep/BaseChange/Defs.lean | 1–233

- 1–32. Describes twisted norms, matching functions, splitting on a selected support and entrywise base change. The polynomial root condition concerns a candidate quotient associated to a characteristic polynomial.
- 33–65. Define the norm by an ordered list of iterates, appending the last factor on the right. Tameness requires a fixed level, trace one modulo it, positive period and a condition excluding inertia away from the level.
- 66–95. Profiniteness here asks for unique hyperfilter limits modulo all positive integers. Star compatibility defines the unitary action. In twisted conjugation the partial product ends with τᵏ(y), becoming ordinary conjugation when τᵖ(y) = y.
- 96–132. Stable subgroups contain the ordered product. Intertwining all iterates transports the norm and permits peeling off the first factor for endomorphisms. The support language uses a scalar u without an idempotence hypothesis.
- 133–161. IsRootQuotient is a multiplication equation. IsNormRoot imposes the off-support polynomial identity, then for a realized P controls determinant units at roots of every finite size and the quotient for the polynomial norm.
- 162–193. Matching requires twisted K-invariance and one polynomial for each relevant fixed P. Value equality needs both jg = γ and norm a = γ. The coset clause concerns nonzero φ on the norm fibre. Splitting requires a witness in K.
- 194–233. Pulling a place back by σ preserves its restriction because σ fixes E. In prime Galois degree a nonidentity element has full order, so its bounded powers enumerate the group. Use star-compatible adelic maps for base change and Galois action.
