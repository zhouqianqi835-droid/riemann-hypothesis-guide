## Lib/General/Algebra/MultivariatePolynomials.lean | 1–440

- 1–39. Multiplicity forces a monomial of cost ≥ d on sufficiently many points satisfying lower-cost power relations. Local Hensel lifting will use a monic presentation.
- 40–70. Distinct derivative indices shift the same coefficient with commuting factors. Covering the variables makes the join of the renamed algebras top.
- 71–106. Translation carries vanishing powers into powers of the variable ideal. Substitution of vanishing forms carries high-degree monomials back.
- 107–140. Distinct maximal ideals have coprime powers, allowing prescribed translated coefficients. Dickson’s lemma gives well-founded strict cost comparison.
- 141–180. Replace an excessive variable power by a relation plus its remainder. Both terms lower the ordinary monomial’s cost while preserving the combined bound.
- 181–213. Collect jets into a surjective linear map. Index candidate spanning products by bounded exponents and jet degrees.
- 214–245. High relation powers die under jets. Division gives spanning, the point count gives independence, and a low-cost polynomial in the kernel must vanish.
- 246–282. Multiply each homogeneous component by the missing power of F. The resulting difference is divisible by F−1, so evaluations agree where F equals one.
- 283–316. A maximal quotient finite over the algebraically closed base gives a point killing any proper ideal. Tangent vanishing aims to isolate a section.
- 317–346. Failure of the colon criterion puts the point in the support of the finite kernel quotient. Dualize its nonzero residue fibre.
- 347–379. The section projection satisfies a product rule after evaluation. The corresponding dual-number lift kills I, forcing the chosen functional to vanish.
- 380–408. Invert the Jacobian of X−p for relative dimension zero. Maximal-ideal coefficients give a residual origin.
- 409–440. The Jacobian specializes to identity. Lift the standard étale monic root, retain the inverted unit, and evaluate the quotient relations.

## Lib/General/Algebra/CohomologyBaseChange.lean | 1–305

- 1–36. Tensoring coefficients and tensoring Ext agree on free representables. Flatness enters dévissage and transfer along comparisons.
- 37–69. A pure tensor pushes a class along insertion of its first factor. Package comparison pullback as a linear map.
- 70–103. Coefficient scalars and tensor insertion commute with comparison. Induct on tensors to obtain the base change square.
- 104–131. Naturality of degree-zero Yoneda under coefficient push gives its scalar compatibility.
- 132–164. Evaluate the square by Yoneda in degree zero. Projectivity kills higher groups, with no flatness needed. Linearize Ext precomposition.
- 165–191. Base change respects precomposition, including the extension class. Flat tensor preserves initial injectivity and exactness throughout.
- 192–218. Four and five lemmas apply to the resulting sequence map. A zero identity forces trivial groups. Restriction of representables defines acyclicity.
- 219–248. Cancel tensor of the original comparison and source base change degreewise. Target base change is equivalent to comparison with tensored coefficients.
- 249–277. Tensor extension is left adjoint to scalar restriction by the algebra lift equivalence. Pure tensors verify naturality, then whisker for functors.
- 278–305. The unit represents restricted points up to universe lifts. Ring maps carry powers of a natural number into corresponding powers.

## Lib/PadicComparison/Completion.lean | 1–518

- 1–37. Comparison via reduction requires derived completeness of the source only when the kernel is divisible. The DVR application asks for finite rank in those degrees.
- 38–74. Derived completeness means bijectivity of the weighted shift difference. Ordinary adic completeness supplies both directions.
- 75–110. Approximation uses source surjectivity and target injectivity. A telescoping finite prefix repairs a retraction whose composite multiplies by a power.
- 111–141. A maximal independent family is finite by rank. Seek uniform control of its span using partial sums whose next term depends on the prefix.
- 142–174. A bad sequence contradicts the valuation of a multiplier carrying its sum into the span. Subtract the zero case and approximate to capture π^(2m)X.
- 175–208. Base change the resulting scaled retraction. On coefficient products the shift difference acts objectwise, and product compatibility transports its inverse to Ext.
- 209–242. Regular multiplication and objectwise reduction give a short exact sequence preserved by universe lifting.
- 243–273. Exactness gives divisibility of classes killed by reduction. Approximation against zero kills any divisible submodule of a derived complete module.
- 274–309. Compare exact sequences after rotation. Reduced injectivity and previous surjectivity divide kernel elements inside the kernel, using identity at the lower boundary.
- 310–341. Source completeness kills the kernel. Next-degree injectivity lifts targets modulo the scalar, then approximation gives surjectivity.
- 342–374. Divisibility reflection for every power gives componentwise injectivity on completions. Surjectivity modulo p suffices for lifting, including for the completion map.
- 375–406. Invert the completed map to extend linear maps uniquely into complete targets. Approximation and divisibility reflection pull reductions back to the original algebra.
- 407–439. Completed base change uses the natural quotient of X by p. Its projection is onto with kernel the image of multiplication.
- 440–465. Flatness preserves regularity on tensors. The reduced comparison is identity, and finite-rank completeness passes through the flat base change equivalence.
- 466–490. Module completion is additive by map extensionality. Identify module and algebra completion through the double completion and completeness of the target.
- 491–518. Transport along the coefficient isomorphism and its restriction. Compatibility of identity maps identifies this comparison with restriction.

## Lib/PadicComparison/Descent/TestCovers.lean | 1–619

- 1–32. Products of cells are recovered from their tilts via Fontaine’s map. A universal factoring point on tests feeds flat base change.
- 33–64. Affine coverage combines separation with a single point generating all restricted points. The tilting statements here concern products of complete valuation rings.
- 65–94. Assemble cell maps into one test point. Product test properties and regularity of p follow coordinatewise.
- 95–132. Split compatible roots by coordinates to compute the tilt. Untilting reflects divisibility and cancellation of p rules out pFlat torsion.
- 133–159. Naturality kills ξ. Regularity saturates the kernel, and divisibility of untilted zeroth coordinates lets Witt division generate it by ξ.
- 160–192. Project to cells with e zero, possible since e differs from one. Kernel elements equal their products with e, yielding the universal factorization. Transpose θ.
- 193–221. Every tensor reduces to 1⊗x. Kernel multiples of ξ vanish after scalar extension, and absolute integral closure supplies surjectivity.
- 222–249. Compare Witt maps on Teichmüller lifts modulo p. A perfect source makes the zeroth coordinate decisive.
- 250–279. Perfection lifts the reduced map and compatible roots recover its Teichmüller values. Transfer this ring correspondence by adjunction.
- 280–315. Detect algebra compatibility and uniqueness through θ after Witt extension. Conjugation by the resulting isomorphism gives fullness, and the composite detects faithfulness.
- 316–354. An ultrafilter selects one orientation of divisibility. Truncated sums solve each fixed shift equation eventually.
- 355–384. Dominate the prime localization by a valuation ring in an algebraically closed field. A germ inverse for a prime element would give a forbidden coordinate inverse.
- 385–417. Shift solvability makes completion onto. Regularity of p survives, and total divisibility plus separatedness excludes zero divisors.
- 418–453. Integral closure descends through surjections. For solution-closed subrings, reflect divisibility and express the Cauchy limit as one of the allowed equations.
- 454–486. Extend each coordinate into a solution-closed image of a fixed polynomial ring. The product over cell quotients covers every test point via projections.
- 487–515. Test maps are algebra maps. Flat base change is a closed class, and coordinate differences witness separation of representables.
- 516–552. Form a coproduct of copies of T and kill all pairwise equality ideals. Every compatible tuple descends through this quotient, giving affine coverage of Čech powers.
- 553–582. Induct on partial bijectivity. Empty restrictions give zero free groups, otherwise a covering point refines the affine generator by a representable.
- 583–619. Full faithfulness handles the cover. Čech descent uses one fewer condition on powers, then the image inclusion has zero kernel. Apply this to flat base change and transport across isomorphisms.

## Lib/General/Algebra/PerfectAlgebras.lean | 1–541

- 1–36. Perfected divisibility charts are built from polynomial quotients with Laurent overlap. Étale lifting and Frobenius bijectivity are separate results.
- 37–70. Truncate negative powers to make the first polynomial constant. Injectivity of inverted Laurent inclusion forces the same constant on the other side.
- 71–107. Lift test tilts to the full subcategory of perfect algebras. Vanishing of p passes through algebra maps and identifies the Frobenius criterion.
- 108–140. Scaling exponents by p and applying coefficient Frobenius give the invertible monoid-algebra power map. Perfect rings are reduced.
- 141–172. Split Laurent monomials by exponent sign. Naturality and preservation of connected colimits transfer Frobenius invertibility to wide pushouts.
- 173–203. Descend maps killing t through the quotient. Treat the zero quotient separately and otherwise form its characteristic-p perfect closure.
- 204–233. Maps lift from the closure, equal elements coincide at a Frobenius stage, and powers land back in the quotient. Reducedness makes surjective Frobenius invertible.
- 234–267. Perfect tensors are pushouts over a perfect base. Factor residue-field points after extension to force kernel tensors into every prime and hence zero.
- 268–300. Reversing charts multiplies the relation by −T⁻¹. Correcting both polynomials then gives one constant. A field embeds in its perfection by reducedness.
- 301–334. The chart relations vanish under opposite Laurent substitutions. Lift these substitutions to gluing maps and set up their difference.
- 335–365. Represent a power of an overlap element by a split Laurent expression. Take roots on each chart and negate the second to realize a difference.
- 366–400. Synchronize powers of matching chart elements. Split the Laurent discrepancy multiplier, correct to a constant and take its common root.
- 401–430. Total divisibility in fields lifts a point to one chart after perfect extension. Perfect the two polynomial relations and their Laurent overlap.
- 431–462. Assemble divisibility, surjectivity, exactness and injectivity after perfect tensoring. Begin lifting an étale presentation across a quotient.
- 463–491. Lift coefficients and invert the modeled Jacobian while preserving dimension zero. After base change it is already a unit, recovering the original algebra.
- 492–516. An inverse up to Frobenius gives prime surjectivity and faithful flatness. Factoring Frobenius through multiplication makes the separability element a unit.
- 517–541. Cancel that element to equalize the two tensors and descend. Base Frobenius preserves étaleness, allowing the identity as inverse up to powers upstairs.

## Lib/PadicComparison/Descent/AlmostDescent.lean | 1–940

- 1–33. Almost coefficients tensor with N killed by pFlat and the maximal ideal. Surjectivity on tilted points gives a cohomological cover.
- 34–67. Tensoring with the maximal ideal makes the acyclicity statement exact. Define tensor coefficients on all tilt-base algebras.
- 68–101. A nonunit square root splits each maximal-ideal element, with a power divisible by any prescribed nonzero scalar. Use Witt constant coefficient for scalars.
- 102–133. Regularity of pFlat makes b torsion-free and flat over the valuation ring. Flatness modulo p preserves p-regularity upon tensoring Witt vectors.
- 134–165. Plan to retain a least-degree relative class through extensions to a valuation ring and then contradict faithful descent.
- 166–199. Moving a factor from the maximal ideal onto a torsion element gives a nilpotent, hence zero in a reduced ring. Flat exactness then kills the tensor kernel.
- 200–230. θ’s kernel dies in the residue field. The p-regular Witt tensor admits a cell centered above the resulting prime, hence a map into its tilt.
- 231–267. The valuation quotient embeds torsion-freely. Testing units on Teichmüller elements proves locality and faithful flatness. Kernel elements must be divisible by pFlat.
- 268–303. Whisker the map of tensor factors and push Ext classes. The induced coefficient transformation preserves identities and composition.
- 304–331. Objectwise tensor injectivity and right exactness give short exact coefficients. Lower-degree vanishing on the last term makes tensor push injective.
- 332–363. Perfect wide pushouts represent Čech powers. Coprojections form the universal tuple and agreement over b glues maps uniquely. Define the relative quotient.
- 364–393. Pass flat base change from represented powers to the image and its relative quotient. Reassociate tensor products for the coefficient comparison.
- 394–421. Unit tensoring factors through tensor push. Injectivity of base change reflects its vanishing. Set up almost coefficients on perfect algebras.
- 422–451. Localize a product indexed by a chain at families eventually one. Unique roots preserve that denominator condition and the localization is perfect.
- 452–480. A killing denominator contradicts survival after projecting where it equals one. Eventual divisibility gives an invertible indicator, dominating every relation.
- 481–509. The chain bound and identity push supply Zorn’s lemma with a starting relation, yielding maximal divisibility among maps retaining the class.
- 510–543. Total divisibility and reducedness make the second kernel prime. Saturate the first image in the quotient, where clearing a denominator and taking roots preserves membership.
- 544–577. Saturation reflects divisibility. Use common denominators to compare elements via the first map, then cancel to get a perfect valuation factorization.
- 578–612. Under either ideal hypothesis, shift a maximal-ideal factor to make the ideal term divisible by pFlat. Move pFlat onto N and obtain an isomorphism after quotienting.
- 613–642. Faithful flatness reduces vanishing to extension. Inserting the tensor unit kills relative chains since all resulting points factor through d.
- 643–676. Multiplication finishes the coefficient factorization through that unit insertion. Regard a target as an algebra over the source and assume lower relative vanishing.
- 677–704. At a maximal relation, consider the two perfected charts. The reduced overlap tensor becomes torsion-free after tensoring with the maximal ideal.
- 705–733. Flatness of that last term preserves injectivity after tensoring N. Lower vanishing prevents simultaneous death on both charts, so maximality gives total divisibility.
- 734–764. Give each pointed algebra the indicated b-structure to obtain a universal point. The tensor left unit supplies coefficient bijectivity.
- 765–793. Factoring through y is equivalent to factoring over b. Relative vanishing at b thus suffices for the cover. Start strong degree induction.
- 794–824. Apply divisibility maximization twice and retain the class in a valuation ring. The zero quotient excludes radical pFlat. A tilted lift then contradicts survival by faithful descent.
- 825–860. Transfer represented comparison by checking sections through a coefficient bijection. Higher vanishing is common to both sides.
- 861–889. With a point, use the universal test via the Witt adjunction and full faithfulness of tilting. Without points use the zero ring.
- 890–914. Empty points force zero sections and higher groups. For general b induct on the number of bijectivity conditions across an acyclic cover.
- 915–940. The annihilation hypothesis enters through v-descent. Representable Čech powers give the induction step. Forget perfect structures using identical points and coefficients.

## Lib/Cohomology/Etale/EllAdicCohomology.lean | 1–203

- 1–36. Use Witt vectors of locally constant finite-field functions for integral coefficients. Geometric cohomology rationalizes Ext after changing the base.
- 37–65. Pullback is additive and contravariant after scalar extension. Tensor induction checks composition. Set up geometric points.
- 66–99. Scheme maps preserve the underlying base point. Base automorphisms act by transition pullbacks, with the representation law following from composition.
- 100–132. Commuting point maps give equivariance. Truncate Witt vectors and interchange coordinates with locally constant functions for reduction modulo ℓ^k.
- 133–166. Truncation is onto and vanishing of initial coefficients means divisibility. Zeroth coordinate gives reduction modulo ℓ and objectwise completeness passes to Ext.
- 167–203. Choose lifts on the finite reduction image and approximate to generate integral cohomology. Lift finite-field equivalence by derived completeness before extending to rational scalars.

## Lib/Cohomology/Etale/ProperFunctors.lean | 1–1005

- 1–34. Local-to-global comparison asks for continuity and dense idempotent partitions. Valuative and geometric criteria give density, later used for transfer.
- 35–68. Relative affineness tests pullbacks along points. Density tests all represented preimages. Properness adds a closed diagonal and valuative covering.
- 69–96. Relative affineness survives preimage. Pullback against a signed biproduct gives a difference. Identify the union’s range to invoke density.
- 97–126. Factor joint restriction through the union and the biproduct splitting. Lower-degree differences on the intersection control injectivity.
- 127–160. Exactness and density give injectivity. If the intersection lives only over zero rings, partition vanishing makes joint restriction bijective.
- 161–193. Both Mayer–Vietoris tests accept an identified intersection. Downward induction needs upper bounds for nonempty chains of failures.
- 194–225. A maximal counterexample contradicts the downward step. For injectivity track a fixed kernel element along directed chains.
- 226–259. If that element dies at the colimit it already dies later in the chain. Naturality handles the downward step. Formulate the parallel lifting criterion.
- 260–292. A lift at the vertex comes from a stage. Its discrepancy dies later, contradicting absence of lifts there. Apply downward induction.
- 293–324. Zero loci turn arbitrary ideal joins into intersections. The bottom locus is everything and enlarging ideals shrinks the loci.
- 325–353. Preimages retain antitonicity. Complementary generators span the unit ideal so simultaneous vanishing forces a zero ring. Kernel containment realizes zero loci.
- 354–383. Pull density back to each zero locus. The complementary intersection is acyclic, yielding a product decomposition after any preimage.
- 384–413. Unit-ideal loci have zero cohomology. Otherwise failure of connected-piece bijectivity requires an idempotent with both halves outside the ideal.
- 414–444. Work over the bottom ideal. Pullback is natural for restrictions of the two antitone locus families, indexed covariantly on cohomology.
- 445–474. Continuity gives filtered colimits at joins. Splitting enlarges both ideals strictly, and joint restriction detects kernel elements.
- 475–504. Lift on both pieces, glue via the source product isomorphism, and compare via target injectivity. Begin valuation tests for density.
- 505–536. Restrict the represented preimage of an affine image to tests using full faithfulness. A representable pullback gives an atlas for continuity.
- 537–568. On a connected locus choose a containing maximal ideal. Outside elements divide surviving idempotents and become units, forcing factorization through a valuation localization.
- 569–600. Represent each affine preimage by a ring map. Form a finite product restricted to pieces whose test points lie in the desired subfunctor.
- 601–631. Valuation lifts make this product image dense. At each maximal ideal a coordinate idempotent survives. Inverting it factors through one affine piece, so Zariski descent applies.
- 632–668. A proper functor’s closed diagonal cuts its image out by ideals. Relative representability of that diagonal gives relative affineness of point maps.
- 669–700. For a pullback, add the two equality ideals. Represent the pullback of the two valuative atlases over the middle functor and glue the universal point.
- 701–731. Base compatibility makes both projections integral. Generic agreement implies agreement in the valuation ring. Representables are proper over themselves, giving stability under base change.
- 732–758. Lift a geometric point through a surjective map of proper functors. Integral lifting and separatedness make the composite atlas dense, hence also the original image.
- 759–789. Take the product of algebraic closures of residue fields of the atlas ring. Its prime residue fields are closed, and each place gets a valuation lift.
- 790–827. Coordinate agreement glues the product lift. Extend any geometric point through a residue-field factor and the trivial valuation to get dense place-space image.
- 828–860. The universal point gives a dense relatively affine atlas and hence continuity. Finite coincidence patterns reduce further density tests to closed loci.
- 861–892. Each pattern imposes diagonal equations. Generic coincidences hold integrally by valuation injectivity, giving the required finite affine cover.
- 893–920. For a Galois covering after geometric base change, lift the underlying scheme point retaining its Ω-map. Proper surjectivity yields density.
- 921–953. On the geometric pair fibre, characteristic zero supplies a torsor element. Right multiplication permutes the orbit indices and the equalities persist by coincidence density.
- 954–979. Factor the covering and the orbit sum through a common quotient. Image and permuted-pair density are the two inputs for the quotient comparison.
- 980–1005. Lift the quotient equivalence to rational ℓ-adic cohomology. Normalize transfer by the group order to detect pullbacks and recover invariant classes by averaging.

## Lib/Cohomology/ProperBaseChange/LineCharts.lean | 1–630

- 1–34. Compatible clopens and surjectivity of the difference of chart functions use distinct extra hypotheses. The second needs an invertible prime and chart alternatives.
- 35–65. A finite linear combination eventually lies over a finitely generated subring. Clearing a localization denominator puts sufficiently high translates in a chart.
- 66–96. Integer powers span the Laurent algebra. Integrality gives a finite module span containing the requested elements, one, and products of generators.
- 97–130. Interval bounds on products control powers. Noetherianity stabilizes the increasing chain testing scalar multiples in the chart-difference image.
- 131–163. Seek a finite middle module between two chart tails. Choose generators over the Laurent algebra and record the coefficients for their products.
- 164–196. Bound all coefficient exponents simultaneously and choose finitely many scalars. Multiplying intervals enlarges the endpoints by the middle width.
- 197–230. Large positive and negative exponents come from opposite charts. Their product stays within the chosen interval. Set up simultaneous lifting of idempotent classes.
- 231–262. All generated powers lie in the chart sum plus the finite middle. The polynomial replacement raises both cross discrepancies to the needed scalar power.
- 263–289. Remove the chart component and use one-step stabilization on the remainder. Subtract a scalar multiple to obtain exact agreement, then lift from A with unchanged residues.
- 290–321. In the local case split the finite generators into chart and middle terms. Invert −ℓ to choose a first-order correction involving the middle term.
- 322–348. The binomial remainder and chart cross product lie in one finite span. Write their difference as polynomials and solve X = ϖp(X) by multivariate Hensel.
- 349–378. Evaluate the expansion and solved equations to obtain the corrected factorization. A cyclotomic root remains primitive in domain images since ℓ is a unit.
- 379–405. In each prime quotient choose the unique bounded exponent. Excluding all other exponents by finitely many basic opens proves local constancy.
- 406–438. Encode an overlap function by powers of a primitive root. A ring map from locally constant functions realizes these values at each localization.
- 439–469. Factor a lift, take roots on both charts and absorb a single phase in the first. Read chart exponents in each overlap residue field.
- 470–500. Exact order ℓ converts equality of powers to equality of exponents modulo ℓ. For the localized chart identify the overlap by inverting a(a−1).
- 501–528. Clear the denominator and use Bézout for the two powers. The no-unit hypothesis forces the quadratic solution, whose equation supplies the product cross term.
- 529–558. Express clopens by lifted idempotents. Equality of pulled-back basic opens forces equality of those idempotents modulo the overlap ideal.
- 559–590. Both crossed products lie in the extended ideal. Applying divisibility to D×D supplies one common scalar, so the simultaneous lift gives a shared basic open.
- 591–630. Kummer reduction asks for a factored lift. A unit in the ideal trivializes the quotient. Otherwise use direct factorization on the localized chart or a congruent corrected lift locally.

## Lib/Cohomology/ProperBaseChange/SubringSplitting.lean | 1–551

- 1–32. Replace a nonvaluation subring by integral closures after adjoining t and its inverse. Seek exactness for locally constant functions after reduction.
- 33–66. Require the subrings to contain the image of γ and be absolutely integrally closed. Restrict γ to each and extend J.
- 67–102. The quotient functor sends representatives along inclusions. Composition of ideal extensions and total divisibility in D yield a single divisor from the extended ideal.
- 103–135. Units persist. Inclusion towers supply the algebra structures, and the localization map into the field carries the formal inverse to the specified inverse.
- 136–169. The localization image is absolutely integrally closed, so minimality permits denominator clearing. Two complementary nonunits exclude both 1−b⁻¹ and its inverse from the subring.
- 170–207. If no admissible chart exists, a root of ρ(ρ−1)=r or its complement is a unit. Its inverse solves the quadratic, forcing locality and giving the other case.
- 208–239. The integral closure of a singly generated extension is the least integrally closed subring containing both inputs. It is absolutely integrally closed in K.
- 240–268. The inverse relation b(1−t)=1 identifies the chart with localization. Both single-generator closures lie in the integral closure over the pair.
- 269–300. The intersection identity gives a common representative. Jointly covering images and common open fibres let locally constant functions descend.
- 301–332. Record detection, gluing and difference surjectivity separately. Dominate the localization above a quotient prime by a valuation ring.
- 333–365. Its centre contracts through each intermediate quotient since J maps into the maximal ideal. A splitting requires strict enlargement, generation and valuation coverage.
- 366–399. Intersect valuation overrings to recover B. The centre construction proves joint spectral coverage. A missing generator makes enlargement strict.
- 400–427. Every valuation ring contains t or its inverse and the corresponding integral closure. The covering spectra detect vanishing of a locally constant function.
- 428–461. Apply clopen descent to each singleton fibre of a compatible pair, then glue. State exact splitting for total divisibility and invertible ℓ.
- 462–493. Choose t satisfying the line-chart alternative. The join of the two integral closures localizes either one at its distinguished parameter.
- 494–522. Localization gives absolute integral closure of the overlap. Verify the inverse chart identities and compute each extended ideal by functoriality.
- 523–551. The join is integral over the Laurent subalgebra. The intersection gives common lifts. Apply the line-chart results for differences and shared basic opens to finish exactness.

## Lib/Cohomology/ProperBaseChange/PlaceSpace.lean | 1–572

- 1–32. Place points are classes of maps from the valuation product. They remember the original point and projective ratios of all elements.
- 33–65. Properness combines a closed equality ideal and one universal valuative cover. Jointly injective maps detect the ideal’s vanishing.
- 66–98. Injection into the ambient field yields uniqueness of valuation lifts. A residue place chooses a prime and valuation subring containing the base image.
- 99–132. Use denominator one for integral values and the inverse otherwise. Either numerator or denominator is one placewise, giving a Bézout relation.
- 133–165. Encode finite values as a saturated graph. A valuative lift agrees over the residue-field product and requires absolute flatness and algebraically closed residues.
- 166–194. Clear denominators against a graph witness. Conversely divisibility plus coprimality makes the chosen denominator invertible, giving a witness directly.
- 195–224. Coprimality cancels the intermediate ratio to make the quotient relation transitive. Postcomposition preserves classes and evaluation descends to Z.
- 225–257. Factor a field map at its prime kernel. The finite-value graph is independent of the representative and values map forward.
- 258–287. Specify places killing an ideal, their finite residue subring, and the sublocus finite on B with base ideal J killed.
- 288–320. Unit cancellation gives uniqueness. Vanishing of numerators cuts out killing places, and after killing q the denominator unit test is independent of residue representatives.
- 321–352. Projection realizes integral values and kills its place prime. Finite-on-B conditions impose denominator inversions alongside base vanishing.
- 353–384. The lifted base element witnesses equality between its finite value and the structure map. Local points should come from a single place and its smaller valuation rings.
- 385–416. Localize the valuation product at the maximal-ideal preimage. Extend into the field via nonzerodivisors and factor P through a residue field.
- 417–444. Pull back the valuation along that field embedding. Its restriction is local and the base is integral. Generic agreement compares the lifted Z-points.
- 445–476. Both numerators are the same field scalar times the respective denominator. Cross multiplication identifies classes, then pushes them to the local target. Add ratio equations to the diagonal.
- 477–510. Pull the target valuation back along the local map. Unit reflection gives totality and unique graph values put the base inside it, yielding the required lift.
- 511–541. Absolute flatness forces the represented prime to contain the killed maximal ideal, since otherwise one would have value zero. Maximality gives equality.
- 542–572. Outside the valuation ring the inverse is a nonunit. Locality thus identifies the finite-value ring exactly and supplies a representation through any smaller valuation ring over the base.

## Lib/Cohomology/ProperBaseChange/Theorem.lean | 1–1199

- 1–38. Proper base change over an absolutely integrally closed valuation domain with ℓ invertible yields residue detection, open vanishing and algebraically closed field invariance.
- 39–68. Density concerns every represented preimage. Ideal families extend along maps. The reduction to place spaces uses subring induction and Kummer theory.
- 69–105. Places finite on a subring and killing J are compared with the quotient spectrum. Acyclicity means correct sections and vanishing above degree zero.
- 106–134. A directed union retains polynomial roots by finite coefficient support. A quotient class dying there dies at a later stage containing its divisibility witness.
- 135–166. Uniqueness of finite values descends the graph projection to a ring map on finite residues. Restriction to B kills JB by compatibility with the base.
- 167–202. Form the quotient value map. Graph membership persists under ring maps, giving naturality and the formula on residue representatives.
- 203–235. For valuation B, a single divisor from the prime ideal and a square root in D prove radicality of JB by reflecting divisibility of squares.
- 236–269. The quotient is a test. Projection followed by quotient defines a universal point. Check the inverse at every maximal localization via the finite-value factorization.
- 270–300. Quotient surjectivity gives the other inverse. Set up compatibility of locally constant classes under enlarging B.
- 301–330. Both value maps agree on a graph witness. Finiteness on the generated ring is intersection of the two finiteness conditions.
- 331–361. A valuation point is finite on at least one larger ring. Affine density applies. The gluing step assumes overlap injectivity in degree zero and surjectivity below n.
- 362–394. Compare locally constant functions and place cohomology by the natural value maps. Retain chart lifts of both restrictions of the given class.
- 395–431. In degree zero overlap injectivity permits gluing, while positive-degree function classes vanish. Lower-degree overlap lifts split as differences, making joint restriction injective.
- 432–464. For every absolutely integrally closed subring in the fixed residue field choose the quotient value map, aiming at acyclicity over prime coefficients.
- 465–491. Finiteness loci decrease with enlargement. The same directed union gives colimits of functions and cohomology via relative affineness and continuity.
- 492–522. Downward induction proves degree-zero injectivity using chart detection. Strong degree induction plus downward induction gives surjectivity by the splitting step.
- 523–552. For B the base image every place is finite. At J zero and maximal the quotients are domains, giving cohomology of a point on each side.
- 553–581. Identify the preimage inclusion by its range. The graph’s additive zeros respect ideal joins and uniqueness forces a zero ring when one vanishes.
- 582–610. Apply the connected-piece principle. Valuation points factor through places whose primes contain one of the complementary idempotents, giving density.
- 611–641. In an absolutely flat ring an unsplit proper ideal is maximal by the idempotent yt with yt²=t. Start Čech induction for general proper functors.
- 642–670. The place cover stays dense on the closed fibre. Its powers are proper by pullbacks, and common image identifies their closed fibres with powers of the restricted cover.
- 671–703. Record consequences for valuation bases and algebraically closed fields. Vanishing pulls back along any factorization.
- 704–735. After proper base change, restriction to the closed locus is injective. Every point there factors its ring map through the residue field.
- 736–766. The factorization is natural by residue surjectivity, so the residue transition detects equality. Start field-extension invariance via finite-type subalgebras.
- 767–798. Nullstellensatz supplies sections at every finite stage. Continuity moves a vanishing class to such a stage and the section recovers its vanishing downstairs.
- 799–831. Lift a stage class to a valuation ring centered at the section kernel. Agreement modulo its maximal ideal gives equality by residue injectivity. Restrict to the generic fibre.
- 832–861. Unit-locus vanishing passes to multiples. Split the sum’s unit locus by a comparability idempotent into two pieces with zero-ring intersection.
- 862–892. Partition density and divisibility by the respective summands give vanishing on both pieces. Mayer–Vietoris detects vanishing on the sum locus.
- 893–921. The vanishing scalars form an ideal. To spread residue vanishing, localize the test at the chosen prime, giving a valuation ring.
- 922–950. Residue injectivity and localization imply vanishing after inverting the prime complement. Continuity reduces to finitely many elements and their product.
- 951–982. The residue vanishing set is the complement of the ideal’s zero locus. A scalar outside the prime stays invertible throughout that residue fibre.
- 983–1013. Everywhere vanishing forces one into the ideal and thus the original class to vanish. Set up a universal row for arbitrary line powers.
- 1014–1043. Determinants impose the closed diagonal. Valuation comparability gives normalized integral coordinates, assembled via a free ring. Package residue fields as tests.
- 1044–1079. Detection combines open zero sets and global vanishing with field-transition bijectivity. Restrict ideal families to pointed tests and define their zero locus after base change.
- 1080–1107. Quotient the proper atlas by its ideal at the universal point. The closed diagonal restricts and each integral lift factors through the quotient.
- 1108–1138. Assume coefficient bijectivity on the dense zero locus. Compare the represented test there to the fibre of that proper locus over the test.
- 1139–1169. A fibre point supplies an algebra structure and pointed test with unique factorization. Coefficient bijectivity gives comparison and density removes the locus restriction.
- 1170–1199. Cancel comparison to prove naturality by equal composite pullbacks. Transport open zero sets and global detection, then field invariance by the resulting square.

## Lib/PadicComparison/Duality/LineIntegration.lean | 1–978

- 1–32. Kernel movement uses sums of two coordinate η classes. Integration extracts the η coefficient. Finite Leray–Hirsch comparison descends by operations and self-duality.
- 33–65. Torsion coefficients have Zariski descent, while theories also handle closed loci. Use total Ext and the relative quotient by the unit locus.
- 66–99. Project sections coordinatewise. A section respects the relative loci and induces maps on their free quotients and reductions modulo ℓ.
- 100–128. Zariski descent makes pullback from functions on zeros invertible. Extend a section class by inverting that comparison after pulling back modulo ℓ.
- 129–162. Restriction followed by a Yoneda product commutes with pullback. Applying the zero-locus equivalence to both composites therefore proves naturality of extension.
- 163–195. Realize each maximal ideal as a kernel. If both L and J lay in it, then L′ would vanish after passage to that object despite being the unit ideal.
- 196–229. Inverting a surviving element gives local coverage. Formulate movement between sections agreeing where their line coordinates agree, uniformly under theory comparisons.
- 230–260. Take a diagonal-supported representative of the sum of η classes. Equality on its support supplies the local coverage used to lift the diagonal product.
- 261–288. Injectivity after descent permits checking the moved class on the smaller locus. Replace sections on the support, then forget support to recover the η sum.
- 289–317. For pointwise parameter maps, require the moved class to realize the right fold of all coordinate operators after every comparison.
- 318–347. The empty tuple acts identically. Hold the first coordinate fixed while moving the tail, then apply the single-coordinate result and unfold the fold.
- 348–377. Leray–Hirsch sums restricted classes followed by basis classes. Successive restrictions agree with restriction along the composite.
- 378–411. Restriction commutes with each η factor by list induction. Associativity reduces line-basis naturality to commuting the comparison class with each factor.
- 412–447. Use η naturality or the identity law. Universal points give bijections on both sides of the basis square, transferring the line formula to categories of elements.
- 448–475. Invert Leray–Hirsch and evaluate the false index. Writing any class in the basis shows that compatible maps commute with integration.
- 476–505. Expand the product of y with the cup class plus a base term. The latter integrates to zero while the former contributes y.
- 506–537. Compared theories carry degree-zero comparisons and both line formulas. A stage records a category, theory, formula and section of a line power.
- 538–568. Natural operations commute with restriction followed by any comparison class. Passing to the line’s category of elements adds the tautological point first.
- 569–599. Integrate the operation after adjoining that first parameter. Its naturality follows from the basis square. Exactness bounds a group by finite kernel and image.
- 600–630. Finite comparison requires a basis bijection and finite total constant Ext. The basis part is closed and the zero functor has trivial Ext.
- 631–659. The exact triangle transfers finiteness. A rotated five lemma on truncations obtains the kernel basis from the other two terms.
- 660–690. Pullback equivalence for all descending coefficients transfers both conditions by naturality. A finite family of operations can realize a retract after reduction.
- 691–723. Compare operations on the two empty-parameter stages. Lift a target from the reduction, express it as a sum, and lift each term by comparison on N′.
- 724–753. A lifted kernel family compares to a coboundary by exactness. Surjectivity just proved lifts its primitive, and naturality preserves the connecting map.
- 754–783. Injectivity on N′ identifies the two families after each operation. Summing yields zero after projection. A finite product surjects onto constant cohomology.
- 784–813. Reduce parameterized identities by induction. With no parameters, composition with β supplies the reverse operations and the identity can be tested tautologically.
- 814–843. Restrict the operation sum and cokernel projection to the category of points. Tautological evaluation identifies their restrictions and detects equality.
- 844–875. Integrate the first parameter and commute integration through precomposition and sums. The tautological factor integrates away while restriction preserves the remaining fold.
- 876–909. A surjective auxiliary Leray–Hirsch map will express the moved kernel. Pullback of the extension through constants recovers section evaluation after reduction.
- 910–943. Compose extension with each restricted θ. In the two-point category quotient tests realize maximal kernels. Move the tautological kernel and lift by surjectivity.
- 944–978. Restrict β to finite support. Its operation sum pairs the Leray–Hirsch image with the extension. Specializing movement to the chosen pair supplies the integration identity.

## Lib/PadicComparison/Duality/GoodPairs.lean | 1–727

- 1–32. Good pairs combine finite constant cohomology and bijective comparison. Excisions and a line-product retraction reduce standard étale charts to principal opens.
- 33–68. Multiply the multihomogenized polynomial by all second entries to exclude infinity, then adjoin the image of a base ideal.
- 69–99. Rescaling each row contributes a unit of degree one more than the individual polynomial degree. Test points of an algebra are algebra homomorphisms.
- 100–129. Unit loci are represented on tests by localization. Restriction and the localization lift are inverse by uniqueness.
- 130–160. Evaluating the polynomial generators defines an affine embedding into a line power. Seek its principal-open image as a unit-ideal condition.
- 161–195. On affine rows the generator becomes the desired evaluation. Conversely each second coordinate divides a unit, allowing affine normalization and polynomial evaluation.
- 196–228. Row compatibility defines the ideal family. The maximal-ideal unit locus gives the part off the closed fibre. Compare pairs of points in the relative quotient.
- 229–264. Injection implies equal classes. Local coverage and local equality kill cokernel generators and kernel differences under Zariski descent, giving excision.
- 265–296. Pullback, multiplication by a Tate class, then pullback again define a natural operation. Apply this to retract from the product pair.
- 297–326. The η class dies where the first coordinate is invertible, giving a relative lift. Pair multiplication with integrated restriction along the parameter graph.
- 327–362. Rewrite the integrand using the slice equivalence and check the remaining square on generators. Root pairs require associated values f(x) and x−y and agreeing constants.
- 363–392. Horner induction expands at a root with displacement in the prime. The resulting slope is congruent to the derivative.
- 393–424. Both g-values avoid the prime. The étale relation expressing a power of g through f and its derivative excludes the Taylor slope from the prime.
- 425–456. Invert the product of both g-values, ε and the slope to realize a root pair. The graph map is injective since y and x−y determine x.
- 457–486. If the first coordinate survives, use the complementary chart. Otherwise invert a surviving idempotent multiple of the second and take x as y plus the affine displacement.
- 487–517. For a principal open use its multihomogeneous ideal plus the maximal ideal, with coefficients F on the resulting zeros and G on the closed base fibre.
- 518–548. Proper detection supplies a basis over tests killing the maximal ideal. Density lifts the classes from G and makes comparison insensitive to changes preserving the fibre.
- 549–580. Factor through the surjective coefficient quotient. Pass from closed tests by reduced quotients and then to affine covers by dévissage. Compare the open union with the top locus.
- 581–611. Localize either a maximal-ideal element or the form. The principal open and line power give the relative basis by exactness. Goodness of G and kernel duality conclude.
- 612–646. The principal opens of gf and g give two good relative terms. Their triple sequence recovers the pair on the g-locus modulo the f-unit and off-fibre parts.
- 647–677. Map root pairs both to x and to (y,x−y). For the first map, outside the f-unit locus one obtains a residual root.
- 678–702. Lift the monic root and use Taylor localization for coverage. Associated elements identify both excised preimages. Two roots over x agree modulo the maximal ideal when f(x) lies there.
- 703–727. Apply the same local root-pair test to the two roots. Vanishing of f(y) forces local equality. Both excisions and the line retraction give the standard étale result.

## Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean | 1–501

- 1–32. A basis containing η over both S and its line product gives the line formula. Propagate field vanishing to the generic point and test with tilted coefficients.
- 33–64. Recall the Kummer interpretation and describe the flatness and two basis assumptions in the reduction to the pair (1, η).
- 65–97. Injectivity follows by comparing singletons at the η index. Expand x on the base and commute η across every term. Injectivity on the product recovers x from that index.
- 98–130. Pull back η along the constant one and then the map forgetting the point of the representable. This commutes with test changes and restriction of Ext classes.
- 131–162. The restriction comparison uses the identity on coefficients. Reassociate the total product with T to absorb both maps into one pullback.
- 163–194. On the generator the composite equals oneLocConst. Naturality takes the product with η through T to the new coefficient.
- 195–227. Use the identity for T. Universal points make the degree-two pullback injective, so restricted vanishing detects etaOneClass.
- 228–253. Restrict scalars from k and select the natural structure point. A map from k to a test equips that test with the required k-algebra structure.
- 254–281. Its identity gives the universal arrow, since compatible maps are automatically k-linear. The identity also induces a bijection on coefficients.
- 282–314. A valuation test over itself represents the one-point functor. For tests over the generic point, aim to kill every η product from vanishing there.
- 315–344. Uniqueness gives natural residue maps. Lift y along oneLocConst and rewrite the product with η using that family. For a field test take the prime below zero.
- 345–377. Field comparison detects vanishing at the prime. The open vanishing set then contains the generic point. A single nonzero generic product precludes this.
- 378–410. Reduce by representables and point detection to algebraically closed field tests. Universal structure points transfer to k. Its maximal ideal vanishes so the basis works everywhere.
- 411–446. Transfer to the point by initiality and to the line by affine dévissage and the tensor unitor. Generic nonvanishing forces η into the basis.
- 447–476. Choose the almost coefficient of O♭ modulo pFlat. The faithful map makes nonzero elements units generically. If all η products vanish, tilted line injectivity identifies every two point classes.
- 477–501. Initiality and acyclicity then force 1 tensor π to vanish. The tensor kernel gives π = πa with a in the maximal ideal, contradicting cancellation.

## Lib/Cohomology/SmoothBaseChange.lean | 1–323

- 1–31. A charting propagates finite comparison from a point to the target. The relative group quotients out points where the maximal ideal generates the unit ideal.
- 32–67. State the smooth result without properness. Pair each algebra point with its structure map to form the base change point. Algebra linearity supplies naturality.
- 68–99. Conversely the second component supplies the test algebra and the first its point. Compatibility uniquely upgrades a ring map to the universal factorization with unchanged coefficients.
- 100–132. For a closed class characterized by finite relative comparison, reduce a local cover to excision. Local membership puts every point locally in the image.
- 133–165. Injectivity gives the equality condition. Use the charting to pass to a smooth base change and compactness to obtain finitely many standard étale opens stable under further localization.
- 166–194. Transport the standard result through the localization isomorphisms. Primes under maximal ideals give local coverage. Products realize intersections for finite Mayer–Vietoris.
- 195–226. Rank one follows from the p-adic embedding as each nonzero element divides a sufficiently high power of any nonunit. Over Ω the element p is invertible, giving off-fibre points.
- 227–259. Conversely rank one makes every nonzero element invertible off the fibre. Uniquely extend to Ω and apply universal points. Restriction is bijective exactly when relative cohomology vanishes.
- 260–291. Embed Ω into ℂℓ for the line formula. Use a compared theory indexed by the empty type, whose basis map has zero source and is bijective for an acyclic target.
- 292–323. Surjectivity from zero forces every degree trivial. The point compares by constancy on domains. Closed-class chart propagation and the two base change bijections prove the transition.

## Lib/PadicComparison/Primitive/ComparisonTheorem.lean | 1–430

- 1–34. Primitive comparison relates proper charted points to tilted coefficients on p-adic tests. Mod p finiteness lifts integrally, and descent of reductions to finitely generated subalgebras give continuity.
- 35–66. The cohomology here is computed on tests. Formulate the valuative restriction on a product of cells with compatible base maps before and after inverting p.
- 67–98. Separatedness and injectivity of localization give uniqueness. Extend projections to the fraction fields because p survives in every cell.
- 99–133. Apply the valuative criterion per cell. Quasi-compactness assembles the product point. Clearing a unit proves joint injectivity on the generic ring and hence agreement with z.
- 134–164. Compatibility of the two R-structures defines natural restriction to generic points. Over a field the relative quotient differs only over zero rings.
- 165–198. The empty subfunctor locally covers the discarded part. Descent and short exactness give the equivalence. Affine coverage and the restriction square transfer flat base change.
- 199–229. Initiality identifies the two represented points. Locally constant functions on the field are constant. The primitive coefficient comparison also requires a compatible map into O_C.
- 230–261. Acyclicity on perfect algebras is assumed for the chosen M. Restrict its scalars to the prime field, reassociate tensors and choose a basis for the comparison.
- 262–292. Use the basis vectors to define degree-zero comparison classes between theories satisfying both line formulas. Flat base change and tensor cancellation compute the equivalence on each summand.
- 293–324. On generators Leray–Hirsch equals restriction followed by primitive comparison after that equivalence. Initiality, acyclicity and finiteness of the constants give both properties at the point.
- 325–354. Apply chart propagation over Ω, embed each degree into finite total cohomology and transport back to geometric points. Proper valuative bijectivity identifies the generic map.
- 355–379. Apply the zero-module case after embedding Ω. Lift finite mod p cohomology to finite generation over ℤp and extend scalars. State continuity after applying a linear map.
- 380–404. Reduce to pure tensors and translate to the identity. The finitely generated integral image under L is compact and bounded. Choose k making its scaled image small and descend the reduction to a finite stage.
- 405–430. Intersect the open stabilizers of the generators. Pullback commutes with reduction so gt−t reduces to zero. Exactness gives a pᵏ multiple whose image is in the prescribed neighborhood.
