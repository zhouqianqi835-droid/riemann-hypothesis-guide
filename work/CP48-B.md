## Lib/General/Algebra/MultivariatePolynomials.lean | 1–440

- 1–39. Surveys weighted vanishing at points satisfying lower-cost relations, homogenization, tangent detection of a section and étale lifting.
- 40–72. Commuting derivatives follows by coefficients after separating equal indices. The union of renamed generators gives the entire algebra, hence the product span.
- 73–106. Translation takes point-ideal powers into powers of the variables ideal. Substituting vanishing polynomials sends monomials of degree at least d into the dth point-ideal power.
- 107–140. Distinct point ideals have coprime powers, so reverse-translated jets glue. Monomial membership suffices by linearity and Dickson gives well-founded cost descent.
- 141–174. Divides a monomial with excessive exponent by splitting off a power costing one. The relation term raises γ and each correction costs strictly less.
- 175–208. Induction finishes both branches. For the multiplicity bound, translated low coefficients define a surjective jet map killing simultaneous order-d vanishing.
- 209–245. Division spans modulo the kernel. Point count bounds the family by jet dimension, forcing independence. A low-cost polynomial already in this span with zero jets must vanish.
- 246–282. Multiplies each homogeneous component by the complementary power of F. The difference is divisible by F−1, giving equality wherever F maps to one.
- 283–316. A maximal quotient over a proper ideal is a finite field extension and embeds back into k. Introduces the dual-number tangent criterion.
- 317–350. Finite generation turns failure of the colon conclusion into support of ker x modulo I. Its fibre gives a nonzero functional applied to the section difference.
- 351–379. The projected product rule becomes Leibniz after residue embedding. The induced dual-number lift kills I, so tangent triviality contradicts the nonzero functional.
- 380–409. Inverting the Jacobian of X−p gives relative dimension zero and standard smoothness. Maximal-ideal coefficients make the origin kill all relations.
- 410–440. The residue Jacobian is identity. A standard étale neighbourhood reduces lifting to a monic root with invertible denominator, producing the desired fixed point.

## Lib/General/Algebra/CohomologyBaseChange.lean | 1–305

- 1–37. Defines the scope of flat base change for Ext of abelian functors and its connection with representability and comparison after tensoring.
- 38–75. A pure tensor acts by coefficient push. Pullback is S-linear since scalar push commutes with the coefficient comparison.
- 76–111. The two ways of inserting a fixed tensor agree. Tensor induction then proves the comparison square and introduces naturality of degree-zero Yoneda.
- 112–150. Composition with coefficient maps computes Yoneda push. This gives linear evaluation in degree zero, identifying both base change sides with the same tensor product.
- 151–185. Projectivity disposes of positive degrees without flatness. Linear precomposition by any Ext class commutes with base change, including extension boundaries.
- 186–218. Flat tensor preserves exactness and initial injection. The sequence comparison yields four and five lemmas, and zero is automatic. Defines restriction acyclicity.
- 219–246. Cancelling the tensor of a bijective comparison and source flat base change shows target base change equivalent to comparison for tensored coefficients.
- 247–277. Algebra maps on S ⊗ A correspond to maps out of A by restriction, naturally on pure tensors. Whiskering yields the transpose for functors.
- 278–305. The unit induces the representing bijection up to universe lifts. Ring maps preserve natural-number powers, permitting localization.

## Lib/PadicComparison/Completion.lean | 1–518

- 1–37. Introduces the shift-difference criterion and reduction strategy. The finite-rank assumption is conditional on divisibility of each comparison kernel.
- 38–74. Defines derived completeness by unique solution on sequences. Ordinary principal-adic completeness suffices.
- 75–110. Successive approximation uses shift surjectivity in the source and injectivity in the target. Products work coordinatewise. A finite telescoping correction handles retractions up to π powers.
- 111–141. Linear equivalence is the exponent-zero case. For finite rank over a DVR, picks a finite maximal independent family and plans a uniform denominator using adaptive sums.
- 142–174. A purported bad sequence sums by completeness. Maximality clears its denominator by some π power, contradicting the corresponding bad term. Subtraction and approximation put π²ᵐX in the span.
- 175–208. Injective linear combination gives a scaled section surviving base change. On cohomology the shift difference is conjugate to push by an objectwise product isomorphism.
- 209–242. Packages reduction as a short exact sequence with scalar first map. Regularity and quotient exactness suffice objectwise, and the universe lift preserves exactness.
- 243–280. Reduction-zero classes are multiples. A divisible submodule vanishes by approximation with the zero map. States lifting with conditional source completeness and compatible quotient comparisons.
- 281–313. A rotated long exact ladder uses current reduced injectivity and previous surjectivity, with an identity at degree −1, to divide each kernel. Completeness then gives injection.
- 314–347. Next-degree injection lifts reduced preimages modulo the scalar. Approximation gives surjection. Introduces p-adic completion bijectivity and scalar regularity over the base.
- 348–382. Reflection of divisibility at every power gives injection on completions and approximation mod p gives surjection. The canonical completion map meets both conditions.
- 383–414. Extends linear maps uniquely by reversing the completed equivalence. Approximation and divisibility reflection preserve reductions under restriction to the original algebra.
- 415–449. Both coefficient systems reduce to X mod p. Flat tensor preserves regularity, giving two short exact sequences with identity quotient comparison and complete target cohomology.
- 450–486. Finite-rank base change plus the flat cohomology isomorphism provides source completeness. Completing the canonical algebra map identifies underlying module and algebra completions naturally.
- 487–518. Whiskering a coefficient isomorphism on both categories identifies bijectivity of the identity coefficient comparison with restriction bijectivity.

## Lib/PadicComparison/Descent/TestCovers.lean | 1–619

- 1–35. States the test tilt and Fontaine kernel calculations, perfect-algebra mapping correspondence, covering point result and flat base change applications.
- 36–71. Specifies separated functors covered by one affine after restriction. Tilting here concerns nonempty products of complete absolutely integrally closed valuation rings.
- 72–107. Bundles maps to cells as one point. Product regularity is coordinatewise and rearranging compatible root sequences identifies the tilt of the product.
- 108–132. Divisibility after untilting implies tilt divisibility cellwise. Since ξ₀ sharp divides p, cancellation of p excludes pFlat torsion.
- 133–160. Naturality puts ξ in the kernel, p-regularity gives saturation and reducing θ mod p proves zeroth-coordinate divisibility. Witt division then generates the kernel.
- 161–192. For an idempotent other than one, projection onto its zero cells has kernel generated by it and gives the universal quotient. Transposes θ naturally.
- 193–226. Every tensor reduces to 1 ⊗ x. Kernel multiples of ξ vanish there and absolute integral closure gives θ surjectivity. Records the formula on generators.
- 227–262. Teichmüller values modulo p recover maps from perfect rings. Conversely reduce a Witt map modulo p and lift through perfection, checking the root powers.
- 263–295. Adjunction changes untilt points to Witt maps. Existence of a point rules out the zero domain and the ring bijection detects compatibility with structure maps.
- 296–330. Conjugating Witt base change by θ lifts tilt maps, with uniqueness by the point bijection. Faithfulness follows from the composite isomorphism.
- 331–359. The ultrafilter selects one divisibility direction. Finite backward substitution solves successively longer shift systems, yielding an exact solution in germs.
- 360–391. Factors localization through a dominating valuation ring in an algebraically closed field. Nonunits stay nonunits in its ultrapower and precompleteness makes completion surjective.
- 392–426. Regular p survives localization, ultrapower and completion. Total divisibility and separatedness exclude zero divisors. Absolute integral closure descends through the quotients.
- 427–453. Solution-closed subrings inherit divisibility, absolute integral closure and separation. Encoding the entire Cauchy limit as one solvable system supplies completeness.
- 454–486. Every cell point factors through a solution-closed polynomial quotient. The given point ensures their product is nonempty. Projection and kernel lifting factor every target tuple.
- 487–513. Algebra maps already are test arrows. Dévissage makes flat base change a closed class, while coordinate differences give affine representables their separation ideals.
- 514–552. Čech tuple agreement is cut out by pairwise ideals in a coproduct of algebras. Quotient by their sum gives a universal tuple and factors every compatible one.
- 553–585. Inducts on comparison tests uniformly over affinely covered functors. Empty points yield zero. Otherwise covering points and the affine generator produce a surjective restricted cover.
- 586–619. Full faithfulness identifies the cover as representable. Čech descent with one fewer condition on fibre powers and the zero image kernel proves dévissage, hence flat base change.

## Lib/General/Algebra/PerfectAlgebras.lean | 1–541

- 1–37. Introduces perfect quotients, tensor closure, opposing divisibility charts with exact overlap sequence and étale lifting.
- 38–72. Laurent truncation leaves only the constant of Q on the inverted side. Injectivity of inversion and polynomial inclusion then recovers Q itself.
- 73–108. Lifts tilt into the full perfect subcategory. Vanishing of p propagates from O♭ and bijectivity of the first Frobenius iterate characterizes perfection.
- 109–148. On a rational monoid algebra Frobenius rescales exponents and transforms coefficients invertibly. Perfect rings are reduced. Laurent monomials split by sign.
- 149–185. Forgetting algebras preserves the connected pushout, so objectwise invertible Frobenius stays invertible. Specifies factoring, kernel powers and root coverage for perfected quotients.
- 186–221. Handles zero quotient separately. Otherwise perfect closure supplies the lift, equality after Frobenius iteration and purely inseparable generation.
- 222–255. Reducedness upgrades surjective Frobenius to bijectivity. Tensor products are perfect pushouts over perfect bases, so testing tensor injection can use residue fields.
- 256–288. Field factorizations annihilate a tensor kernel at every prime. Inversion relates the two chart equations by −T⁻¹, making corrected polynomial representatives a common constant.
- 289–322. Perfecting a field has nilpotent kernel, hence embeds it. Factoring both polynomial evaluations through the chart quotients gives the two Laurent overlap maps.
- 323–352. A power of any overlap element has a Laurent representative. Split by exponent sign, take chart roots and negate the second root to obtain surjective difference.
- 353–386. Synchronizes powers of matching chart elements. Overlap congruence corrects their representatives to one constant whose root maps back by injectivity of Frobenius iterates.
- 387–421. Field divisibility chooses a chart after perfect embedding. States the exact sequence and universal injectivity under tensor by perfect algebras.
- 422–452. Perfects both polynomial quotients and the Laurent quotient. Relations witness divisibility, the gluing argument computes the kernel and field factorization controls tensor injection.
- 453–484. Lifts coefficients of an étale dimension-zero presentation along a surjection. The Jacobian becomes a unit after base change and adjoining its inverse preserves dimension.
- 485–514. Localization at the resulting unit recovers the algebra. A two-sided inverse up to pth powers gives surjectivity on primes and faithful flatness, and factors tensor Frobenius through multiplication.
- 515–541. The separability element is a unit, forcing tensor factors to agree, hence descent. Applying this to Frobenius and the identity proves perfection for étale extensions.

## Lib/PadicComparison/Descent/AlmostDescent.lean | 1–940

- 1–34. Defines the target cover and acyclicity conclusions for coefficients with a maximal-ideal tensor factor and N killed by p♭.
- 35–73. Situates almost acyclicity in v-descent and defines ordinary tensor coefficients and the specialization with N ⊗ 𝔪.
- 74–108. Taking a nonunit square root factors any m in 𝔪 with one factor nilpotent modulo any chosen nonzero t. Witt zeroth coefficient defines the scalar tower.
- 109–146. p♭ regularity gives torsion-freeness over the valuation ring. Flatness modulo p then preserves p-regularity when tensoring with Witt vectors. Outlines valuation descent.
- 147–181. For reduced S, writing m as s times k makes s times a t-torsion element nilpotent, hence zero, killing the tensor of the kernel inclusion.
- 182–213. Flatness of 𝔪 concludes torsion-freeness. For perfect valuation V with nonzero nonunit p♭, constructs a residue point on O_C ⊗ W(V) using θ-kernel divisibility.
- 214–246. Regularity allows a cell over the residue kernel. Tilting its point gives φ with valuation-domain quotient and torsion-free target over that quotient.
- 247–281. Teichmüller evaluation proves locality, hence faithful flatness over the quotient. Total divisibility and p♭ regularity on the tilt bound the kernel by p♭. Defines tensor push.
- 282–313. Coefficient transformations respect identities and composition. Their induced additive pushes thus compose on cohomology.
- 314–346. Objectwise tensor injection and right exactness give short exact coefficients. Lower-degree vanishing for the quotient forces injection on classes. Uses perfect wide pushouts for Čech powers.
- 347–381. Universal coprojections and tuple gluing represent the Čech powers. Begins proving flat base change on the free quotient by points factoring through φ.
- 382–418. Čech descent then five lemma transfer tensor comparison to the relative functor. Factoring insertion of one through tensor push shows a killed class has zero base extension.
- 419–452. For a chain of divisibility relations preserving a nonzero class, localizes the product at eventually-one families. Roots of such denominators are eventually one, preserving perfection.
- 453–490. Flat localization would kill a class only via a denominator, contradicted by projecting where it equals one. Eventually-one indicators witness the upper bound of divisibility relations.
- 491–525. Identity preserves the class, so Zorn supplies a maximal relation. For two successive maps with comparable images, reducedness and total divisibility force the second kernel prime.
- 526–555. The quotient is perfect. Saturating the first image by nonzero image elements preserves roots and internalizes divisibility witnessed in the ambient domain.
- 556–584. Clearing a common denominator transfers total divisibility to the saturation, giving the valuation factorization. States survival under suitable quotient maps.
- 585–612. Moving a scalar from 𝔪 to the ideal produces a p♭ multiple under either divisibility or radicality. It annihilates N, making the quotient coefficient map invertible.
- 613–642. Faithful flatness reduces vanishing to coefficient push over a. The transformation D → a ⊗ D kills relative generators because the resulting points lift through d.
- 643–673. Tensor reassociation and multiplication factor the coefficient push through that zero relative transformation. Introduces the divisibility refinement under lower-degree vanishing.
- 674–709. Maximality reflects divisibility from every surviving further map. On the two perfected charts tensoring by D then 𝔪 gives an exact sequence with flat overlap by reducedness.
- 710–741. Flat cokernel preserves injection on tensoring by N. Lower-degree vanishing prevents both chart classes dying, so maximality forces comparability. Reduces covers to relative vanishing over b.
- 742–779. Each point specifies its universal b-algebra structure. Tensoring by b over itself preserves coefficients and the two factorization conditions agree, transferring relative vanishing.
- 780–812. Strong degree induction refines twice to comparable images and factors through a perfect valuation domain while preserving the class. Radical p♭ would preserve it even in zero.
- 813–844. Nonzero nonunit p♭ gives the tilt faithfully flat over the quotient. Lifting the test point forces vanishing there by descent, contradicting quotient survival.
- 845–878. Comparison transfers by matching value-to-section maps and shared higher vanishing. To cover a perfect algebra with a point, applies test covering to its Witt untilt.
- 879–907. Full faithfulness makes the chosen tilt acyclic. Without points the zero algebra works by trivial coefficients and zero free functor. States almost descent.
- 908–940. Čech induction applies v-descent using p♭ annihilation, with perfect representing objects for fibre powers. Matching maps and coefficients transfers acyclicity to the ambient category.

## Lib/Cohomology/Etale/EllAdicCohomology.lean | 1–203

- 1–35. Introduces Witt vectors of locally constant mod-ℓ functions on test spectra, rationalized geometric Ext and lifting from finite coefficients.
- 36–65. Pullback is additive and linear after extending scalars. Tensor induction gives contravariant composition. Defines points after geometric base change.
- 66–97. Each morphism changes only the scheme component. Free test chains and rationalized Ext give the cohomology functor. Pulling along field automorphisms defines the group representation.
- 98–130. Equality of the two composites gives equivariance. Truncating Witt vectors and exchanging coordinates with evaluation supplies reduction to locally constant truncated coefficients.
- 131–163. Truncation is onto and detects multiples of ℓᵏ. Zeroth coefficient gives ordinary mod-ℓ reduction and objectwise completeness yields derived completeness in every degree.
- 164–203. A finite free module indexed by mod-ℓ classes maps onto integral cohomology by approximating with lifts in the reduction image. The adic comparison lemma lifts equivalences before rationalization.

## Lib/Cohomology/Etale/ProperFunctors.lean | 1–1005

- 1–34. Sets out local-to-global comparison, valuation criteria for density, properness and transfer to invariants under a finite Galois covering.
- 35–68. Distinguishes density tested after every point pullback from properness via closed diagonal and uniform valuative cover. Introduces Mayer–Vietoris on tests.
- 69–96. Preimages preserve relative affineness by pullback. The signed biproduct map gives a difference and density identifies union cohomology with that of W.
- 97–126. Factors paired restriction through the union and the split biproduct. States the lower-degree difference criterion for injection.
- 127–160. The contravariant exact sequence gives injection by lifting differences. For overlap supported on zero rings every class vanishes, giving bijective paired restriction.
- 161–193. Substitutes a named intersection into both criteria. Sets up downward induction where a nonempty chain of failures has an upper bound still failing.
- 194–222. Zorn excludes a maximal failure. For injectivity, tracks where a fixed kernel element survives and uses naturality to propagate its kernel condition.
- 223–259. Death at a filtered vertex implies death at a chain stage, closing the injection argument. States the companion lifting criterion for surjectivity.
- 260–292. A vertex lift comes from some stage, and the discrepancy dies at a later stage. Hence chains of nonliftability have upper bounds and downward induction applies.
- 293–324. Defines relatively affine zero loci carrying sums to intersections with top supported on zero rings. Empty and binary sums give full bottom and antitonicity.
- 325–354. Complementary principal ideals sum to top. Kernel containment verifies the zero-locus axioms for ordinary vanishing along ring points.
- 355–390. Density pulls back to an arbitrary locus and complementary pieces meet only on zero rings, giving a product decomposition. Sets up the unsplit ideal case.
- 391–426. Top gives vanishing on both sides. For proper ideals either the connected hypothesis applies or an idempotent splits them. Starts global comparison at bottom.
- 427–453. Restriction gives two ideal-indexed systems with natural comparison. Continuity and affine preimages identify directed suprema with filtered cohomology colimits.
- 454–486. On split ideals kernel classes die on two strictly smaller loci and lifts glue there by the product bijection. Naturality checks the glued lift, finishing downward induction.
- 487–519. Local rings of tests supply valuation rings of algebraically closed fields. Proposes checking relative affine image density over connected zero loci.
- 520–550. The pullback representable gives a dense affine atlas of the image preimage, hence continuity. Partition density supplies the complementary pieces for local-to-global.
- 551–583. Outside a maximal ideal each element divides a surviving idempotent mapping to one. Thus points killing the connected ideal factor through the valuation localization and lift.
- 584–612. Affine piece membership is factorization through a representing ring. Product over pieces contained in U lifts valuation points, hence has dense image. Invokes Zariski descent.
- 613–644. Finiteness puts a coordinate idempotent outside each maximal ideal. Inverting it kills the projection kernel and yields local factorization through that piece.
- 645–677. Closed diagonal makes the diagonal image relatively affine, hence every point map is relatively affine. States pullback stability of properness.
- 678–708. Equality of projected points uses the sum of diagonal ideals. Pulls the two valuative atlases together over the common target and checks integrality for both projections.
- 709–738. Separatedness identifies generic and integral agreement, gluing valuation lifts. A representable is proper over itself, yielding base change stability.
- 739–769. Geometric surjectivity lifts the generic point to the source atlas. Separatedness of the target recovers the valuation point, so the atlas image and therefore the map are dense.
- 770–803. Forms a product of algebraic closures of residue fields with pointwise generalized inverses and closed residue fields. The valuation lifts agree over the field product coordinatewise.
- 804–841. Extends geometric points through a residue closure and takes a trivial valuation to show place-space density. The original universal point gives continuity by affine density.
- 842–875. Finite families of maps into a proper target give finitely many coincidence patterns. Density follows if each geometric pattern forces membership and the loci are relatively affine.
- 876–907. Diagonal ideals cut out prescribed equalities and separatedness extends the generic pattern to each valuation point. Introduces transfer after characteristic-zero base change.
- 908–937. Scheme-point lifting with unchanged Ω component gives dense image. Applies the coincidence criterion to both families of translates of a fibre pair.
- 938–970. The common Ω map gives characteristic zero. A torsor element relates the components, and right multiplication permutes translates. States the transfer factorization and averaging.
- 971–1005. Both densities give mod-ℓ equivalence of the auxiliary map and hence rational bijectivity. Normalized transfer detects pullback equality and sends fixed classes to preimages by averaging.

## Lib/Cohomology/ProperBaseChange/LineCharts.lean | 1–630

- 1–34. States distinct chart requirements for gluing compatible clopens and expressing mod-ℓ overlap functions as differences.
- 35–71. Finitely supported span witnesses eventually use only the chosen generators and coefficients. Large powers of the localization unit bring each element into a chart.
- 72–109. Integer powers span the two-generator Laurent algebra. Integrality gives finite module generators spanning their products. Controlled interval multiplication bounds all powers.
- 110–148. The increasing chain of inverse images of a range under scalar powers stabilizes at a step by Noetherianity. States the finite central span and two tails bound.
- 149–187. Filters the finite algebra by Laurent exponents. Uniform tail clearance and finite middle coefficients put one, the input and generator products inside a fixed central interval.
- 188–216. Products widen exponent ranges by k. Noetherianity comes from finite ring generation, while the two chart tails multiply inside the larger interval and together with the middle cover it.
- 217–249. For lifting idempotents forms a difference map and a finite Noetherian submodule F. Its generated algebra lies inside the range plus F by the power bound.
- 250–278. The polynomial 1−(1−uⁿ)ⁿ improves agreement to order n. Stabilization removes the remaining discrepancy by a scalar multiple, allowing a lift of the agreeing pair.
- 279–311. Both corrections vanish modulo I and positive powers preserve idempotents. For local power factorization chooses generators decomposed into two chart pieces and a remainder.
- 312–346. The inverse of −ℓ gives a first-order correction. Inductive binomial expansion keeps the error in a bounded power, allowing its difference with the chart product to expand over finite generators.
- 347–378. Hensel solves the scaled polynomial fixed point system. Evaluating and combining the three identities gives the local factorization. Cyclotomic roots remain primitive in domains.
- 379–405. At each prime the root is a unique bounded power of ζ. Excluding finitely many other exponents by basic opens makes the exponent locally constant.
- 406–441. Exponentiates a mod-ℓ function using ζ and realizes the resulting locally constant function as a ring element by localization. Applies the assumed power factorization.
- 442–480. Takes chart roots, with a single ζ power accounting for ambiguity in the domain. Residue-field primitivity converts equality into an exponent sum, negating the second function for subtraction.
- 481–507. In the localization case clears powers of a(a−1). As this is a unit on the overlap, the quadratic solvability alternative supplies ε to correct the Bézout decomposition.
- 508–541. Inverse powers and Bézout give dU+cV=UV. With the ε identity this factors the power into chart terms. States the compatible clopen hypotheses.
- 542–577. Equal opens identify the overlap idempotents. Applying the extended-ideal condition in D × D gives one divisor for both cross terms, enabling the common base lift.
- 578–603. Lists the local or localization alternatives, absolute integral closure, domain assumptions, invertible prime and extended ideals for the overlap difference theorem.
- 604–630. The Kummer argument reduces to factoring lifted powers. A unit from I trivializes the quotient. Otherwise take one ideal divisor and apply either localization or corrected local factorization.

## Lib/Cohomology/ProperBaseChange/SubringSplitting.lean | 1–551

- 1–35. Frames nonvaluation subring enlargement via two integral closures, with Mayer–Vietoris on spectra modulo an extended ideal.
- 36–71. Defines the ordered absolutely integrally closed subrings containing the base image, their restricted base maps and extensions of J.
- 72–108. Inclusion sends representatives to the same classes and extends ideals transitively. Total divisibility below supplies a single ideal divisor and units remain units.
- 109–140. Inclusion algebra towers and integral closedness allow localization by minimality. The localization image is absolutely integrally closed and contains the prescribed inverse.
- 141–169. Clearing denominators verifies localization. For two complementary nonunits, t=1−b⁻¹ and its inverse both escape the ring since either membership would invert a nonunit.
- 170–207. Without a first-case splitting, roots of X²−X−r or their complements are units, solving the ε equation. This forces locality and any missing inverse pair suffices.
- 208–239. Integral closure after adjoining one element is minimal among integrally closed subrings containing the base and element. Over K it is absolutely integrally closed.
- 240–268. The relation b(1−t)=1 identifies the first chart with localization at b. A join of two such closures is integral over the two-generator algebra.
- 269–300. Intersection equality lifts agreeing pairs. When chart images cover and corresponding fibres descend to open sets, these sets uniquely specify a locally constant function.
- 301–332. Defines the three exactness conditions. A valuation overring dominating the localization of a lifted prime has that prime as centre.
- 333–369. Contracting the valuation maximal ideal through every intermediate quotient lifts the original prime. Splitting requires two strict enlargements covering valuation overrings and generating the overlap.
- 370–406. Intersection over all valuation overrings recovers the base. The centre argument gives spectral coverage. Adjoining both missing inverse choices separately realizes a splitting.
- 407–446. Spectral coverage detects zero functions. Matching functions have compatible clopen fibres, so descending clopens gives middle exactness.
- 447–481. Chooses a missing inverse pair satisfying the line alternatives and forms the two absolutely integrally closed chart rings and their join.
- 482–513. The join localizes either chart and therefore remains absolutely integrally closed. Verifies reciprocal coordinates and the required localization in the nonlocal alternative.
- 514–551. Checks ideal extensions and overlap integrality. Intersection equality gives the common-lift premise. Combines spectral detection, compatible basic opens and the difference theorem into short exactness.

## Lib/Cohomology/ProperBaseChange/PlaceSpace.lean | 1–572

- 1–35. Introduces places as valuations of residue fields over the base and the quotient of product-ring points retaining both underlying point and all projective ratios.
- 36–70. Properness combines a closed diagonal and one point serving all valuative lifts. Jointly injective maps kill the equality ideal and therefore detect equality.
- 71–106. Valuation inclusion gives injectivity into the field. Defines residue places, product of valuation rings, canonical projections and inclusion into the field product.
- 107–138. Denominator is one for integral values and the inverse otherwise. Either it or the numerator is one at each coordinate, giving coprimality after every map.
- 139–168. Saturation defines the fraction graph. A valuative lift includes agreement over the field product, properness, absolute flatness and algebraically closed residue fields.
- 169–195. Cancels the invertible witness to obtain the numerator equation. Conversely divisibility and coprimality make the denominator a unit and provide graph witnesses.
- 196–225. Forms place classes by equality of underlying points and cross products. Coprimality gives transitivity and projection to the underlying point descends naturally.
- 226–257. Field maps factor through the residue at their kernel. The graph descends to place classes by cross multiplication and its values transport under ring maps.
- 258–294. Defines places killing an ideal, finite residue values and the subfunctor finite on a chosen ring with prescribed base vanishing. Unit denominators force uniqueness.
- 295–327. Killing an ideal means killing numerators. Adding a killed difference shows finiteness of a residue equivalent to a unit denominator. Projection realizes integral values.
- 328–357. Projection kills its own prime. Vanishing on J and inversion of denominators above B give the relatively affine finite locus.
- 358–392. The lifted point and agreement over residue fields identify every base value in the graph. States representation of local-ring points through one place and all smaller valuation rings.
- 393–428. Localizes the product at the pulled-back maximal ideal and extends to the field product. Factoring P through one residue field gives a valuation preimage with local map to R.
- 429–464. The original and projected points agree generically and hence integrally. Their numerators have the same field multiplier on denominators, giving equality of classes after mapping to R.
- 465–495. Adding all ratio equations to the diagonal ideal separates places. For a field point the preimage of the requested valuation ring is again a valuation ring by locality.
- 496–522. Graph uniqueness puts the base inside that smaller valuation, yielding the lift. Starts identifying the valuation behind a local point killing a specified maximal ideal.
- 523–547. Absolute flatness forces inclusion of the killed ideal in the place prime, hence equality. Locality excludes outside elements by their nonunit inverse denominators, recovering exactly the finite-value ring.
- 548–572. Thus finite values contain each element or its inverse. Projection through every smaller base-containing valuation ring represents the original local point.

## Lib/Cohomology/ProperBaseChange/Theorem.lean | 1–1199

- 1–38. States mod-ℓ proper base change over absolutely integrally closed valuation domains with ℓ invertible and its consequences for residue detection, field extensions and coefficients on dense zero loci.
- 39–66. Recalls relative density, ideals functorially extended and vanishing or unit loci. The argument proceeds by place spaces, subring splitting and Kummer theory.
- 67–97. Defines the finite-value loci and acyclicity target. Introduces directed unions of absolutely integrally closed subrings and continuity modulo J.
- 98–134. Finite polynomial coefficients appear together at a stage, giving a root in the union. A single ideal divisor and eventual multiplier detect quotient zero at a later stage.
- 135–166. Graph uniqueness descends evaluation to the subring of finite residues. On B it kills the extended ideal because base values agree with structure maps.
- 167–204. Evaluation therefore defines a map to points of B/JB. Transport of graph pairs proves naturality and computes the map on representatives.
- 205–237. For a valuation B and prime J, take square roots of base ideal divisors. Integral closedness reflects power divisibility so JB is radical and the quotient is a test.
- 238–276. Projection to B and quotient gives the universal point. Localizing at each maximal ideal recovers a projection representative, and joint injectivity and quotient surjectivity verify both inverse laws.
- 277–315. Under subring enlargement both value maps evaluate the same graph pairs on smaller residues. Pullback of locally constant classes is consequently natural.
- 316–346. The join gives precisely the intersection of finite loci. Valuation points have a valuation ring of finite values containing one chart, so the union is dense by affine coverage.
- 347–383. Formulates the lifting step for a split ring. Requires lifts on both larger pieces, degree-zero injectivity on their join and surjectivity there below the given degree.
- 384–415. Naturality identifies both overlap classes. In degree zero injection forces function agreement and exactness glues. In higher degrees the zero function matches the local classes.
- 416–447. Mayer–Vietoris detects the candidate by restrictions since lower-degree overlap classes lift to functions and these split as differences. States acyclicity for arbitrary allowed B.
- 448–477. Selects the explicit value maps, making finite loci antitone and locally constant comparison natural as B increases.
- 478–512. Directed unions give both filtered colimits via proper continuity and affineness. Valuation or splitting settles degree-zero injection, then strong degree induction settles surjection.
- 513–546. For a maximal q use the image of A, finite at every place. Applying acyclicity at zero and the maximal ideal gives point cohomology since both quotients are domains.
- 547–577. The closed-fibre inclusion has image exactly the maximal-ideal locus and factors through the full zero-ideal locus. Graph addition and uniqueness make killed ideals a zero-locus family.
- 578–608. Proper continuity permits reduction to connected pieces of place space. Every valuative point kills a prime, hence either the idempotent or its complement, proving partition density.
- 609–638. Absolute flatness writes each t as yt². The idempotent yt makes an unsplit proper ideal maximal, so maximal-piece comparison applies. Starts Čech induction for every proper target.
- 639–670. The dense place cover stays dense on the closed fibre. Its fibre powers are proper by pullback and a common target image identifies closed-fibre tuples, allowing induction.
- 671–707. Sets up residue injectivity, field extension and openness. Pullback vanishing passes to any factorization and identity pullback is identity.
- 708–740. Proper base change makes restriction to the closed locus injective. Killing the maximal ideal factors every structure map through the residue field while retaining the W component.
- 741–777. Naturality and factorization yield injectivity of residue transition. For algebraically closed field extension chooses sections of finite-type subalgebras by the weak Nullstellensatz.
- 778–810. Filtered continuity descends death to a finite stage where the section detects zero. For surjectivity descends a class and chooses a valuation overring centred over the section kernel.
- 811–840. The two maps agree in the valuation residue field, hence yield equal classes by residue injection. Generic restriction supplies a preimage. Divisibility transfers vanishing on unit loci.
- 841–872. Splits the unit locus of b+c by a comparability idempotent. Products of complementary defining elements vanish, so the intersection has points only over zero rings.
- 873–902. Partition density and the respective divisibilities allow Mayer–Vietoris to detect vanishing on the sum locus. Thus vanishing on principal unit loci defines an ideal.
- 903–936. At a prime with zero residue restriction, valuation localization kills the class by residue injectivity. The locus inverting the prime complement factors through this base change.
- 937–968. Continuity descends vanishing to finitely many inverted elements. Their product lies outside the prime and gives a basic open. Introduces the complement description of the zero set.
- 969–1001. Residue vanishing is equivalent to avoiding containment of the vanishing ideal. Its zero locus is closed, and emptiness puts one in the ideal, forcing global vanishing.
- 1002–1035. Arbitrary powers of the projective line have diagonal cut out by coordinate determinants. Valuation comparability normalizes each pair, giving a single universal point over a free ring.
- 1036–1070. Constructs the residue field as a test under c. Point detection combines open vanishing with global detection and bijectivity for maps of field tests. Pulls ideal families to tests.
- 1071–1107. The ideal-zero locus is proper over A by quotienting a universal point by its ideal. Separatedness restricts, and valuative lifts kill the same ideal by field inclusion.
- 1108–1144. For F agreeing with locally constant mod-ℓ coefficients on its dense ideal-zero locus, compares the restricted representable over c with the base change of this proper locus.
- 1145–1170. Each point supplies its own universal test with algebra structure and unique compatible lift. Coefficient bijectivity and density combine to give an additive cohomology equivalence.
- 1171–1199. Cancelling the universal-point comparison verifies naturality. Transports openness and zero detection across residue maps, then uses the field-extension square for the second detection condition.

## Lib/PadicComparison/Duality/LineIntegration.lean | 1–978

- 1–36. Describes moving kernels in powers of the line, integrating the η coefficient, comparison by finite Leray–Hirsch and permanence under operations.
- 37–70. Recalls compatible ideal families and total Yoneda product. Projecting a compatible tuple gives a section of each line coordinate.
- 71–110. Defines unit-ideal points, relative section maps and their reductions mod ℓ. Zariski descent gives the pullback equivalence from zero-locus coefficients.
- 111–146. Extension to zeros inverts that equivalence after section pullback. Sets up naturality under restriction followed by composition with another theory class.
- 147–181. Commuting both pullbacks with restriction and composition proves extension naturality by cancellation. Introduces the local cover needed for changing sections.
- 182–214. Testing maximal ideals by quotient arrows prevents L and J both vanishing where L′ is unit and L agrees with L′ on J-zero points. Gives a local unit cover.
- 215–244. Chooses the diagonal-supported representative of η(x)+η(x′). Equality on its support identifies pulled-back ideals, so the preceding local cover applies.
- 245–272. Zariski descent lifts the diagonal pullback of the relative product to δ′. Restriction is injective for the comparison theory, reducing verification to that cover.
- 273–303. Equality on the zero locus replaces the section inside the supported product. Forgetting support gives the η sum, with pullback equality checked on generators.
- 304–343. Inducts on the tuple dimension. Empty tuples need no change. Holding the first coordinate fixed moves the tail, then one final supported move realizes the recursive fold.
- 344–374. Introduces integration via Yoneda composition and Leray–Hirsch. Successive exact restrictions agree with restriction along the composite.
- 375–410. Restriction passes through iterated η products by list induction. For the two basis members associativity reduces naturality to commuting a theory class past the basis element.
- 411–447. η naturality handles false and identity handles true. Universal points identify both vertical comparisons, transferring line bases. Representables then yield inheritance on categories of elements.
- 448–475. Defines integration by inverting the basis and evaluating at false. Surjectivity reduces naturality to componentwise action on pairs.
- 476–510. Expanding y times η plus a base term gives two single-coordinate classes. Integration retains y and discards the base term. Introduces compared theories.
- 511–538. Bundles comparison classes in degree zero with line formulas for both theories. A stage consists of a test functor, theory with formula and compatible line tuple.
- 539–568. Natural operations commute with restriction followed by any theory class. Passing to elements and prepending the tautological line point adds one parameter.
- 569–599. Pullback, operation and integration remove the first parameter naturally. Exactness between finite groups implies middle finiteness by kernel and range.
- 600–637. Finite Leray–Hirsch means comparison bijectivity plus finite constant total Ext. The exact triangle transports finiteness between middle and quotient given the subobject.
- 638–670. A rotated five lemma on degree truncations and exact triangle give the subobject direction. States invariance under equivalences tested against Zariski descent coefficients.
- 671–704. Pullbacks in both theories identify comparison and preserve finiteness. Begins a retract criterion with operations summing to pullback from N/ℓ and flat values on N.
- 705–738. Naturality and lifts from N/ℓ give comparison surjectivity by summing images through N′. Lifts a kernel family to N/ℓ and identifies its comparison as a potential boundary.
- 739–773. Exactness and surjectivity produce a matching boundary. Injection for N′ makes the operations agree on both lifts, so projection kills the kernel family. A finite product maps onto constant cohomology.
- 774–809. States the parameter integration criterion with a folded η identity after every section. At zero parameters composition with β defines the return operations.
- 810–843. Restricting to elements commutes with operations and quotient pullback. Injectivity at the tautological section converts the section identity into the retract sum.
- 844–872. For the induction step both sides are integrals using the cup-class identity and integration naturality. Passing restriction through the remaining fold matches integrands at the tautological point.
- 873–909. A surjective auxiliary Leray–Hirsch map suffices for the relative pair. Verifies that pulling the zero extension through constant coefficients and reduction recovers section evaluation.
- 910–943. Constructs operations by pairing θ with the extension. Quotient tests realize maximal kernels on pairs of points. Moves between tautological points, then lifts the result through the auxiliary surjection.
- 944–978. Restricting to finite support turns the operations sum into pairing with one Leray–Hirsch image. Specializing the move to both given sections proves the fold identity and allows parameter integration.

## Lib/PadicComparison/Duality/GoodPairs.lean | 1–727

- 1–35. A good pair requires finite total cohomology for locally constant mod-ℓ coefficients and bijective comparison on the relative free functor. The plan uses descent, excision and Alexander duality.
- 36–68. After explaining the role of line formulas in the diagonal argument, the file adjoins to the base ideal a multihomogenized polynomial times second coordinates.
- 69–105. Scaling one row by a unit multiplies the generator by the expected degree-plus-one power, preserving the ideal. Test spectra and unit loci are defined.
- 106–145. The localization universal property represents the unit locus and gives restriction. Evaluating affine points on generators proves the affine embedding is mono.
- 146–177. Evaluating the form on affine representatives, allowing unit row scalings, recovers the original polynomial up to a unit and hence preserves the unit test.
- 178–206. Each second coordinate divides the unit generator, allowing row normalization and recovery of an affine point. Ideal families are then tracked along maps.
- 207–237. Off the closed fibre the extended maximal ideal is top. The equal-class locus records equal-image pairs, with pointwise injectivity a sufficient condition.
- 238–265. Zariski-local surjectivity modulo the open handles the cokernel. Equality of relative classes above equal points kills the kernel locally on generators.
- 266–301. Pullback to a projection, multiplication by a Tate class and pullback along p give a natural operation. This prepares the Thom retraction.
- 302–337. The class η vanishes on the affine chart and lifts relatively. Multiplication, restriction to the tautological graph and integration retract via the cup slice identity and the generator square.
- 338–370. Root pairs combine an étale root and a g-inverted polynomial point agreeing on R, with f(x) associated to x−y. Taylor slopes will enforce the association locally.
- 371–405. Horner induction gives a slope congruent to the derivative when the increment belongs to the prime. The two polynomial applications concern f and g.
- 406–431. The étale relation expressing a power of g through f and its derivative excludes the slope from the prime. Localizing at the slope, both g values and ε yields the pair.
- 432–466. The map to Y times the line remembers y and the row (x−y,1). This determines x and proves injectivity.
- 467–501. An invertible first entry puts the point in the affine chart. Otherwise a second entry dividing the surviving idempotent gives x=y+t locally. Alexander duality is stated for principal opens.
- 502–530. Density and proper detection give a Leray–Hirsch basis over tests killing the maximal ideal for the multihomogeneous zero locus W. The special fibre coefficient quotient lifts classes.
- 531–563. Density transports the basis across maps bijective on the fibre. Surjectivity on sections and factorization treat field-fibre tests, then quotient by the extended base ideal handles arbitrary representables.
- 564–591. Dévissage extends the argument to affinely covered functors. A maximal ideal test identifies the union of the principal open and the complement of the closed fibre locally with W.topPoints.
- 592–624. Localization and transfer give the open formula, projective powers give the ambient one and short exactness gives the relative one. The point case yields goodness of G via the mod-ℓ quotient and constToZeros. Duality needs surjectivity here.
- 625–659. The exact sequence for the triple involving W(gf) and W(g) produces the pair on the g-open relative to the f-unit locus together with the complement of the closed fibre.
- 660–690. Root pairs map both to the g-open and to Y times the line. Absolute closure lifts residue roots, the Taylor argument supplies local coverage and association identifies the inverse images.
- 691–727. Above x with f(x) a unit both relative classes vanish. Otherwise the root difference lies in the maximal ideal and association with a zero value forces equality locally. Two excisions and the Thom retraction finish.

## Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean | 1–501

- 1–35. The line formula for locally constant mod-ℓ functions over valuation tests is reduced to a field basis containing η. Tilted coefficients are used to rule out vanishing on the generic point.
- 36–73. In the Leray–Hirsch formulation of the Kummer class formula, the auxiliary family must contain η and be a basis both over flat S and after tensoring S with the free line.
- 74–106. Single-coordinate injectivity gives injectivity of multiplication. Expanding a slice, commuting η through the family and comparing the same coordinate over the double line produces a preimage. The pullback η·1 is defined.
- 107–136. The η·1 class is natural in tests. Restriction of Ext commutes with precomposition by f, so pullback along α then uses the composite with restricted f.
- 137–170. Passing to total Ext and using associativity moves composition past pullback. A natural family of maps from a test will allow the identity to be applied to η·1.
- 171–201. The composite free map sends the generator to one, and η commutes with T by naturality. Thus the restricted class composed with T is the pullback of T composed with the target cup class.
- 202–227. Taking T to be the identity transfers vanishing to the image of η·1. The degree-two inclusion is injective and universal points make the comparison injective, so the original class vanishes.
- 228–253. Restriction of scalars gives tests over A from tests over a closed field k. The k-structure map selects the section whose universal point property is required.
- 254–284. Giving B the k-algebra structure specified by y makes the identity universal. Compatibility forces k-linearity of the unique underlying factorization and the coefficient map is the identity.
- 285–314. A represents the point as the initial A-algebra. For tests inverting nonzero elements of A the desired consequence of generic vanishing is zero image on every single false coordinate.
- 315–340. Residue field lifts are natural by uniqueness. Every point class is pulled back from T along oneLocConst, so the composition identity makes generic η·1 vanishing annihilate the indicated summand.
- 341–370. Pullback to a field test from the residue field of its kernel is injective. Openness of the vanishing locus brings vanishing back to the generic point, allowing one nonzero product to obstruct it.
- 371–398. Point detection reduces the formula to field representables. Universal points replace each by the point over an algebraically closed field where the maximal ideal vanishes.
- 399–426. Density supplies a basis on every representable, containing η conditionally. Initiality gives the point case, affine dévissage gives the one-factor projective power and evaluation maps it to the line.
- 427–451. Bijectivity of evaluation and the tensor unitor transfer the second basis condition. Vanishing would descend via universal points, pass to the generic point and kill every indicated product. The contradiction puts η in the basis and the initial lemma applies.
- 452–476. The quotient by pFlat gives acyclic almost coefficients. Faithfulness gives generic tests. If all products vanished, injectivity for the tilted line and the single-coordinate inclusion would identify every point class.
- 477–501. On the initial tilt representable, acyclicity and the section equivalence then force 1⊗π to vanish. Tensor kernel membership gives π=πa with a in the maximal ideal. Cancelling nonzero π makes a equal to one, an impossibility.

## Lib/Cohomology/SmoothBaseChange.lean | 1–323

- 1–31. Smooth base change for charted Y is organized around a closed class whose membership is tested on the quotient by points off the closed fibre. The base-change comparison first changes the test category.
- 32–67. Properness is not assumed. Pairing an R-point of Y with the A-structure map gives a point of the base change, natural by compatibility of algebra maps.
- 68–99. The second component of a base-change point gives the same test its A-algebra structure. The two components force the unique algebraic factorization carrying the chosen point, with identity on coefficients.
- 100–132. A closed class containing the point and matching relative finite Leray–Hirsch membership is to contain all charted objects. A locally full inclusion covers even after adjoining off-fibre points.
- 133–164. Subtype injectivity gives the second excision condition. A chart becomes a smooth tensor product with finitely many standard étale localizations covering its spectrum, still standard étale after further inversion.
- 165–190. Localization isomorphisms transfer membership from the standard pair. Contracting each maximal ideal verifies local coverage. Products encode intersections and Mayer–Vietoris passes to the finite union.
- 191–220. Pullback from a p-adic valuation gives rank one. Every nonunit has a power divisible by any chosen nonzero element. The resulting radical containment will characterize the relative acyclicity test.
- 221–250. The element p is invertible over Ω. Conversely the extended maximal ideal being top forces every nonzero base element to become invertible. The resulting Ω-structure is unique and supplies universal points compatible with X.
- 251–285. The composite with inclusion is identity, turning comparison into the cohomological equivalence of the inclusion, hence acyclicity of the quotient. An embedding through Ω into ℂ_ℓ supplies the line formula.
- 286–323. Using an empty comparison family equates finite Leray–Hirsch membership with degreewise trivial cohomology via the empty sum and degree injections. At the point both domains have only constant sections. The comparison class is closed, so the chart argument applies to Y. Cancelling the Ω-side bijection in the commuting base-change comparison gives the desired transition.

## Lib/PadicComparison/Primitive/ComparisonTheorem.lean | 1–430

- 1–34. Primitive comparison relates mod-p test cohomology after coefficient extension to points on p-adic tests with tilted coefficients. The other aims are finite generation and continuity tested on vectors and linear maps.
- 35–66. The introduction explicitly leaves identification with étale cohomology separate. Properness is used to compare points over a product of valuation cells and its localization at p.
- 67–97. Separatedness detects equal points along jointly injective families, giving injectivity for localization. Each cell projection extends to the fraction field after inverting p and gives a commuting square.
- 98–133. The valuative criterion lifts each field point. Quasi-compactness assembles the lifts into a product point. Joint injectivity follows by clearing a unit from a localized element, so restriction recovers the original point.
- 134–164. Compatibility of the R-algebra maps gives the natural generic-point transformation. Over a field the finite Leray–Hirsch property is compared for the absolute and relative free groups using closedness.
- 165–198. Off-fibre points require the zero ring, so the empty subfunctor is locally full. Short exactness gives the equivalence. Affine coverage gives flat base change over Ω and a commuting comparison square transfers it to all tests.
- 199–229. Both initial algebras represent singleton functors and constants compute sections on Spec Ω. Only the comparison clause needs a compatible map to O_C, while acyclicity on perfect algebras is assumed.
- 230–261. The three conclusions are flat base change, degreewise mod-p finiteness and primitive comparison. Tensor cancellation and symmetry identify coefficients before choosing an F_p-basis of M and defining the comparison.
- 262–290. The basis gives degree-zero comparison classes and both theories have line formulas. Flat base change and the coefficient isomorphism identify the sum over basis vectors with total cohomology, explicitly on single homogeneous terms.
- 291–320. Checking generators identifies Leray–Hirsch with restriction and composition after that equivalence. Cancelling two bijections reduces to comparison. At the point acyclicity and initiality identify the coefficient maps.
- 321–350. Constants give finiteness at the point. Chart propagation gives the basis and finiteness for Y. Degree inclusions transfer finiteness and the valuative bijection supplies the required isomorphism for primitive comparison.
- 351–380. The zero module supplies acyclicity for extracting mod-p finiteness. Lifting gives finite generation over ℤ_p and scalar extension gives finite dimension. Continuity is tested after applying a linear map to a vector orbit.
- 381–405. Reduce to pure tensors and translate by a fixed group element. The image of the integral module is compact, so a power of p scales it into the chosen neighbourhood. Reduction modulo that power permits descent to a finite stage.
- 406–430. An open intersection of stabilizers fixes the finite stage. Pullback commutes with reduction, making the difference divisible by the chosen power via exactness. Linearity and the uniform bound give continuity.
