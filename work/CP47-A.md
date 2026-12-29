## Lib/Cohomology/Etale/BijectiveComparisons.lean | 1–951

- 1–35. Comparison on free chains restricts Ext and changes coefficients. Witness classes and Čech descent lead to a fibre test.
- 36–67. Partial bijectivity alternates injection and surjection. Relative witness chains remember a point plus an ordered list of lifts.
- 68–99. Relation stability transports tuples. Reindex along omitted positions and sum with alternating signs.
- 100–129. Double deletion cancels in degree zero and simplicial identities handle higher degrees. Factor the boundary through the cokernel.
- 130–161. Every witnessed point dies in the first quotient. Prepending a chosen witness contracts positive chains and proves injectivity modulo boundaries.
- 162–197. The short exact sequences splice recursively from the relative quotient since each point in U has a witness.
- 198–235. Push forward by a cocycle. Exactness lifts a compatible middle map to kernels, and monicity identifies its values before applying extension naturality.
- 236–267. Reindexing compatibility intertwines differentials under an exact functor, so the chain comparison descends to cokernels.
- 268–303. Induct through each splice using extension naturality. Composing with the coefficient map produces the transported cocycle.
- 304–338. Point and witness maps give the required chain comparison. Empty tuples agree uniquely and projection epimorphy identifies the cocycle.
- 339–370. Closure requires middle and quotient equivalence given the kernel. A zero kernel proves invariance under isomorphism.
- 371–401. Zero identity kills Ext. Dévissage combines all-degree closure with a quotient step requiring one fewer condition on the kernel.
- 402–434. Exact functors yield a ladder for the four and five lemmas. One-fold fibre power recovers E.
- 435–465. Model fibre powers by witnesses for image points. Transport the short exact sequence to replacement middle and quotient objects.
- 466–496. Induct on the number of conditions for all higher cokernels. Every image point lifts, identifying the first quotient with free image chains.
- 497–526. A surjection covers because its image inclusion is invertible. Pointwise bijections induce cohomological equivalences.
- 527–556. Evaluate pullbacks objectwise by existence and uniqueness of compatible lifts. This applies to fibre products and longer Čech tuples.
- 557–588. Prepend the new coordinate and use head-tail uniqueness. Define all-degree bijectivity along a comparison.
- 589–626. Identity comparisons detect equivalences. Yoneda gives projectivity and evaluation for a represented functor. Full faithfulness represents restricted Hom.
- 627–655. Transport a coefficient value to a section. A bijective second comparison cancels from the composite, giving composition as well.
- 656–690. Coefficient isomorphisms preserve comparison by a commuting square. For representable source chains, degree zero tests sections and higher target Ext must vanish.
- 691–729. A representing point on the target reduces the section test to its coefficient map. Pointwise bijective precomposition preserves comparison.
- 730–759. Evaluate abelian functors on both cover arrows and descend on the universal arrow. Cover equivalences transfer conditions from images.
- 760–792. Induct simultaneously over base changes. Pasting pullbacks identifies point fibres, and all points supply a representable cover.
- 793–827. Identity arrows lift points to the fibre cover. Disjoint unions give products of bijections. Repeating the same point across tuples proves the pullback for induction.
- 828–859. Universal points require unique factorization and a coefficient bijection. Apply this criterion over every base-changed point.
- 860–891. Unique factorization represents each fibre. Specialize the pullback result to the identity and to inclusions of subfunctors.
- 892–922. The restriction square transfers cohomological equivalence. For an adjunction the unit supplies lifts and the triangle identity fixes coefficients.
- 923–951. Equivalences in a commuting square transfer each partial comparison condition, hence bijectivity in every degree.

## Lib/Cohomology/Etale/DenseSubfunctors.lean | 1–612

- 1–28. Density tests inclusions on representable preimages. The overview connects finite unions, idempotent partitions and Zariski descent.
- 29–58. Partition hypotheses concern quotient cuts and coefficient products. Mayer–Vietoris uses the signed diagonal and addition.
- 59–88. Objectwise pushouts persist on free groups and one injective component suffices. A mono factors through its image by an isomorphism.
- 89–118. The fibre criterion turns density into equivalence. Composing point maps preserves density under preimage and the top inclusion is invertible.
- 119–150. Compare both preimages through their intersection and cancel to prove transitivity. Any enlargement of a dense subfunctor remains dense.
- 151–182. Pullback and transitivity give binary intersections. A pointwise bijection transfers membership in a closed class.
- 183–210. Induct on finite indexing sets. Use intersections distributed over the old union, a split direct sum, then Mayer–Vietoris.
- 211–242. Exact functors pull back closed classes. Pointwise formal cancellation will give relations on pullbacks.
- 243–274. The weighted sum vanishes on generators of the relation locus. Additivity and injective restriction force the corresponding cohomology relation.
- 275–307. A coefficient map need only be bijective on objects carrying points. The identity gives universal lifts there.
- 308–335. Unique factorization represents a subfunctor. Compare an element outside a maximal ideal with the error in its inverse to extract a divisible idempotent.
- 336–365. Pullback transports complementary killing conditions. Product compatibility makes the diagonal bijective on zero rings, forcing trivial coefficients.
- 366–398. The zero coefficient morphism then kills cohomology injectively. Complementary kernels intersect trivially and interpolation gives joint surjectivity.
- 399–429. Reduce density to each transported idempotent. Nontrivial cuts represent both pieces and their quotient rings recover the product.
- 430–463. Evaluation at the two cuts is injective by Mayer–Vietoris and recovers the coefficient product. The overlap kills one, eliminating higher cohomology.
- 464–496. Form the ideal of elements whose vanishing locus together with the desired piece is dense. Divisible idempotents exclude every maximal ideal.
- 497–527. Killing the complement inverts the local element. At maps killing one, ring injectivity and zero-ring vanishing finish descent.
- 528–559. A dense inclusion and its pullback induce equivalences. Cancel them in the restriction square to recover an unrestricted equivalence.
- 560–585. Reducedness makes the annihilator of the complementary idempotent radical. Its quotient is again a test ring.
- 586–612. Quotient universality supplies the cut. Identify the product spectrum with a disjoint union and split locally constant functions by restriction.

## Lib/Cohomology/Etale/FilteredLimits.lean | 1–937

- 1–31. Continuity compares filtered cohomology colimits to limits of relatively affine systems. Test envelopes supply covering systems.
- 32–64. The literature note explicitly leaves identification with étale cohomology unused and unproved. Continuity is measured one condition at a time.
- 65–98. Filtered colimits require eventual death of zero representatives and representatives for all elements. Package contravariant Ext manually.
- 99–129. Test the canonical map on stage representatives. Joint surjectivity and eventual equality recover exactly these two conditions.
- 130–160. Evaluate Ext on arrows and compare the filtered colimit with the vertex. Exactness of filtered colimits prepares the four lemma.
- 161–192. Identity comparison ladders make connecting maps natural. Form the colimit long sequence and preserve its initial monomorphism.
- 193–226. Naturality gives the four lemma. Descend through images, then use stagewise and vertex cover equivalences to obtain continuity.
- 227–259. An idempotent defining the zero fibre becomes nilpotent when the function vanishes upstairs. It therefore dies at a later stage.
- 260–290. Lift clopen indicators by making their representatives idempotent later. Acyclicity means sections in degree zero and zero higher groups.
- 291–321. Check naturality on free generators. Connected domain spectra admit only constants, read at the generic point.
- 322–350. Every map preserves constants. For acyclic objects over domains this yields degree-zero comparison and both higher groups vanish.
- 351–380. Lift finite coefficient sets and pairs to a common stage for roots and comparability. Eventual vanishing of a power proves reducedness.
- 381–410. Full faithfulness represents a test ring on tests. Pointwise bijective precomposition then gives acyclicity.
- 411–444. Transport continuity by the natural degree-zero class. Higher degrees are trivial. A small family is needed for the envelope product.
- 445–477. Encode idempotent comparisons, simultaneous congruences and polynomial roots by numbered equations with recursively named solutions.
- 478–513. Evaluate solution variables by choice. Finite renaming gives closure of the kernel quotient, and the linear equation reflects divisibility.
- 514–546. Pull back monic roots by coefficient expansion, idempotent comparisons by reflected divisibility and reducedness by injectivity.
- 547–578. Form a product over maps to test quotients of named polynomial rings. Project to the appropriate kernel quotient to factor a given test map.
- 579–610. Relative affineness means representability after pullback to any represented point, allowing base change.
- 611–641. Composition preserves relative affineness. Localization lifts unit-locus points and offers the first step toward representing mixed conditions.
- 642–668. Localize then quotient by the vanishing equations. Both universal properties supply existence and uniqueness of the factorization.
- 669–699. Taking an empty inversion set handles zero loci. Continuity will be applied to decreasing families and finitely generated algebras.
- 700–731. Pullback is contravariant on classes. Coordinates determine base-change points, and the explicit slice pullback is a right adjoint.
- 732–763. Continuity requires every level for limits of affine systems. Reinterpret a system over the composite to inherit continuity.
- 764–795. A decreasing intersection is the greatest lower bound. Preserve its limit through the slice and compare cohomology. Define algebra transitions.
- 796–824. Each element belongs to its singleton-generated algebra. Injective inclusions give the colimit, so affine base changes satisfy continuity.
- 825–854. Corepresent fibre powers by the arrow from a finite set to one point. Begin simultaneous induction on comparison conditions.
- 855–882. Represent atlas pullbacks by a ring system. Envelopes for all stages and their colimit give affine covers by lifting test points.
- 883–910. Source continuity uses the colimit of envelopes. Naturality factors the envelope of the colimit through the limit cover, projection by projection.
- 911–937. Dense image passes through this factorization. Fibre powers preserve limits pointwise and their projections are affine by iterated pullback, enabling induction.

## Lib/Cohomology/Hodge/CupProduct.lean | 1–573

- 1–34. Total Ext packages Yoneda products in diagram order, with pullbacks and pushes represented by degree-zero factors.
- 35–67. Equality on pure tensors suffices. Tensor group morphisms over integers and assemble the pointwise bifunctor.
- 68–99. Pointwise flatness survives restriction. Pure tensors give additivity in both variables and left tensor exactness follows by evaluation.
- 100–133. Right tensor exactness is parallel. Use named addition to control elaboration and extend Yoneda composition across both direct sums.
- 134–164. Unfold the chosen product to recover homogeneous composition. Exact functors act degreewise on the direct sum.
- 165–197. Mapping twice composes exact functors. Three direct-sum inductions reduce associativity to homogeneous Ext.
- 198–230. Morphisms give degree-zero classes. Exact functors preserve them and products, hence commute with pullback.
- 231–261. Composition in degree zero recovers ordinary composition. Exact functors transport extensions and pre- and postcomposition recover pull and push.
- 262–293. Identity restriction fixes each degree. Naturality exchanges push and pull, while scalar multiplication is postcomposition and respects products.
- 294–328. Reassociate composite pullbacks, mapped products and equal products followed by a common factor.
- 329–362. Project a killed class to each shifted degree, lift each component and sum over finite support to obtain total exactness.
- 363–395. Use long-sequence exactness at three vertices, taking initial injectivity at quotient degree zero. Representables have only degree zero.
- 396–426. Yoneda identifies total sections. Degreewise equivalences add up. Tensor y by M then compose with x tensored by G.
- 427–456. Naturality slides the second coefficient push past x. Pushing the total product by a pairing gives the homogeneous cup in degree b+a.
- 457–485. Move the space map across y by exact-functor naturality. Compose both source maps to get cup naturality.
- 486–514. A compatible twist exchanges restriction and pullback for a coefficient push by moving the site transformation across the comparison.
- 515–543. Naturality of restriction intertwines composition with a restricted class. Cup comparison additionally requires compatible multiplication and flatness.
- 544–573. Slide coefficient maps into the pairing, use multiplication compatibility, then verify the tensor transformation on pure tensors for space naturality.

## Lib/Cohomology/Hodge/Site.lean | 1–401

- 1–32. Hodge tests pair an algebra and finite free module. Square-zero evaluation records tangents while exterior algebra supplies coefficients.
- 33–63. Extend a semilinear module map to exterior algebras using the target scalar restriction and the square-zero relation on vectors.
- 64–97. Exterior maps preserve scalar action through the ring map and ordered wedges. Pair morphisms compose both components.
- 98–128. Fixed indices give coordinatewise maps. Prescribed basis images determine a semilinear map and both components act on square-zero extensions.
- 129–159. Verify exterior functor identities by induction on scalars, generators, sums and products. Forget to obtain abelian coefficients.
- 160–188. Algebra multiplication yields a natural pairing on pure tensors. Order embeddings preserve the increasing enumeration defining basis forms.
- 189–220. Coordinatewise base change fixes basis forms, so expansion transports each coefficient. Pair equality reduces to algebra and basis data.
- 221–249. Base projection commutes with pair maps. Define Hodge Ext and its linear pullback by restricting along square-zero extension.
- 250–279. Scaling the module is natural since algebra maps fix base scalars. Localization of pairs reduces to algebra lifting and basis values.
- 280–311. Choose the localization lift with prescribed basis images. Cancel via algebra and basis extensionality. Scalar restriction leaves exterior coefficients unchanged.
- 312–342. Hodge base change commutes with pullback. Étale lifting uniquely raises the identity with coordinates paired to standard vectors.
- 343–371. Base projection recovers the ring map. The module parts of coordinate images prescribe an inverse on pair morphisms.
- 372–401. Étale uniqueness gives the other inverse, proving chart representation. In characteristic zero flatness descends from vector spaces through the base field.

## Lib/Cohomology/Hodge/DepthVanishing.lean | 1–343

- 1–32. The target is support vanishing below regular sequence length. Unit ideals give descent and diagonal differences supply a geometric application.
- 33–62. Identify the twice-tensored localization map by base change on generators. The open subfunctor requires at least one invertible image.
- 63–91. Induct on regular sequence length after quotienting by the first element. Its power kills each class while acting injectively.
- 92–119. Localization preserves flatness and uniquely represents the unit condition on flat algebras.
- 120–152. In families of test points, intersection of unit loci corresponds to multiplication. Closure handles finite unions and the ambient locus of one, hence relative chains.
- 153–184. Place Hodge pairs and flat algebras over a common comma category. Expand exterior coefficients over standard basis forms.
- 185–213. Relative flat base change follows from representable unit loci. Localized coefficients make the corresponding unit locus dense.
- 214–242. Localized injectivity and relative vanishing give elementwise torsion. Flat tensor exactness supplies regularity and the abstract depth theorem applies.
- 243–271. Both sites represent unit loci by localization. Inject Hodge support classes into a product of vanishing groups. Repeated ones handle the unit ideal.
- 272–309. Earlier-variable ideal membership is unchanged by multiplying by a new variable. An involution converts half the variables to diagonal differences.
- 310–343. Étale flatness carries weak regularity to the chart. Finite generators avoiding every maximal ideal project to a dense unit locus, giving Hodge descent.

## Lib/Cohomology/LerayHirsch.lean | 1–350

- 1–34. A finite family giving a basis over representables extends to all abelian functors via truncations and dévissage.
- 35–65. Sum the mapped family against fixed Yoneda classes. A singleton input recovers exactly one product.
- 66–97. Componentwise intertwining extends to finite sums. Associativity gives naturality for precomposition before introducing shifted degree cutoffs.
- 98–132. Precomposition raises the cutoff by its degree. Leray–Hirsch respects the weighted cutoff, so restrict commuting maps to truncation ranges.
- 133–160. Rewrite truncated bijectivity on elements. Global injectivity restricts and a preimage can be truncated to obtain surjectivity.
- 161–191. Each component survives some cutoff, detecting the kernel. Lift homogeneous targets one degree above their degree, then add.
- 192–222. Lift each component using total exactness and truncate the lift using idempotence. The connecting class raises the truncation bound by one.
- 223–253. Degree below zero is empty. Transfer all three exactness statements and use preservation of morphisms and extension classes for the ladder.
- 254–283. Four and five lemmas plus the trivial zero case give dévissage and closure of the basis property.
- 284–316. Cover every abelian functor by representable summands and induct on conditions at the kernel. Restriction detects total classes degreewise.
- 317–350. Glue degree-zero components because representables have no higher groups and finite indexing ensures finite support. Cancel injective restriction against the product bijection.

## Lib/Cohomology/Etale/RelativeChains.lean | 1–487

- 1–33. Relative Ext uses quotient chains. The file links local vanishing to transfer, excision and lowest-degree gluing.
- 34–66. Exactness is objectwise on the quotient by free subfunctor chains. The inclusion is an equivalence precisely when relative groups vanish.
- 67–98. Quotient generators span and subfunctor generators vanish. Extending by zero splits the inclusion objectwise, giving flat relative chains.
- 99–128. Product generators form a tensor basis. A map constant modulo a subgroup on each fibre descends by extending outside the image by zero.
- 129–158. The extension kills subfunctor chains under the second generator hypothesis. Dense vanishing loci form a subgroup by intersection.
- 159–190. Resolve by free chains modulo the zero section. Density makes this term acyclic, and lower-degree kernel vanishing gives injectivity.
- 191–221. Factor through the kernel of the cokernel projection. Local vanishing on both defects proves equivalence for each factor.
- 222–253. Permutable tuples on fibre pairs determine a quotient by differences. Both projection and transfer sum are intended to descend.
- 254–283. Reindex by a permutation to descend the sum. Projection gives cardinality multiplication, and dense pairs and image kill kernel and cokernel locally.
- 284–313. Pair maps descend functorially. Injectivity of a mono kills fibre differences in the exact sequence for a triple.
- 314–348. Analyze generators over the union for exactness. Acyclic kernel gives enlargement invariance and acyclic cokernel gives excision.
- 349–383. Restriction along inclusions is a relative chain map. Apply the triple sequence to the intersection inside one piece.
- 384–415. Induct on cover size for joint detection through degree d and gluing in degree d. Use the induction again on intersections with the new piece.
- 416–449. Match relative terms by excision. Lower intersection vanishing proves uniqueness and compatibility on intersections triggers the ladder lifting argument.
- 450–487. Restrict the lift to each piece and extend from the union by dense excision. The relative product descends since excluded pairs have a zero tensor factor.

## Lib/Cohomology/TorsionTheories.lean | 1–999

- 1–33. The program extends degree-two tensor classes, computes on categories of elements and treats torsion coefficients with closed supports.
- 34–66. Review of prerequisites distinguishes Zariski density from extensions over closed loci. The setup postpones geometric duality.
- 67–103. Two extension factors will enable arbitrary tensoring. A compatible point element defines a natural tensor insertion.
- 104–137. Tensor families commute with total classes, agree with exact tensoring for flat inputs and restrict compatibly.
- 138–170. Twice cover by representables with flat kernels. Lift through connecting surjections and tensor the still-exact sequences before splicing.
- 171–203. Crossing two extension classes cancels both degree signs. Exact-functor identities handle flat agreement and further restriction.
- 204–236. For a full faithful restriction, a uniquely factoring sieve is represented after restriction by the acyclic quotient target.
- 237–268. Lift degree-zero sections using coefficient surjectivity and check generators. Higher surjectivity follows by target vanishing.
- 269–299. Degree-zero detection at the quotient tests against all composites into the full subcategory. Sieve vanishing thus implies quotient vanishing.
- 300–332. A section lifts a functor to elements. Transport the chosen element along the universal arrow to lift comparison points.
- 333–367. Factorization already respects the transported element. Forgetting maps out of an element has universal lifts with identity coefficient map.
- 368–401. Each point represents its own tautological fibre. Apply this to the ambient space and restricted subfunctor for relative comparison.
- 402–435. A long-sequence ladder handles the relative quotient. Evaluate total comparison on homogeneous generators to identify a direct sum.
- 436–469. Degreewise bijections suffice on total groups. Dévissage reduces the slice equivalence to free products over the tautological section.
- 470–501. First coordinate supplies the unique lift. Introduce absolutely integrally closed local bases inverting ℓ and test algebras above them.
- 502–534. Torsion coefficients impose annihilation and Zariski descent. An ideal family is generated by its image under every arrow.
- 535–567. A theory additionally extends classes over killing sieves and forces local vanishing near containing maximal ideals. Restrict ideal families by precomposition.
- 568–600. Outside the closed locus invert an ideal element to make the ideal total. Divide coefficients by sections invisible wherever the ideal is zero.
- 601–631. The identity detects sections on the zero locus. Bijectivity on a dense point subfunctor kills both defects locally.
- 632–661. Quotient a test by the radical ideal. Reduced targets killing the ideal kill its radical and factor uniquely.
- 662–695. Select a basic neighborhood of constant value. Idempotent quotients and product compatibility prove descent for locally constant coefficients.
- 696–728. Lift functions along radical quotients for closed restriction. Residue-field evaluation and local constancy prove nearby vanishing. Define the constant generator.
- 729–762. On elements, project the local sieve downstairs and transfer density by universal points. The same comparison transports both theory conditions.
- 763–794. At each maximal ideal a kernel section dies nearby or the ideal becomes total. Start zero-locus density with degree-zero injectivity.
- 795–826. Evaluate a representative on maps killing the ideal. Higher source groups vanish and surjectivity transfers from the theory by coefficient comparison.
- 827–860. The quotient inherits descent over the dense zero locus. The endomorphism action shows ℓ kills total Ext with torsion coefficients.
- 861–893. Flat values make multiplication injective. Exactness gives surjective pullback from reduction modulo ℓ. The constant one descends through both quotients.
- 894–926. Integer multiples give constant residues. To prove equivalence after restriction, reduce kernel elements to multiples of the single relative generator.
- 927–959. The unit locus kills relative chains. Else evaluation at a maximal ideal forces divisibility by ℓ. Local constancy kills the cokernel.
- 960–999. For the zero ideal family the unit locus is acyclic by empty density. Combine relative equivalence, reduction surjectivity and constant comparison to lift through oneLocConst.

## Lib/Cohomology/ProjectiveLine/ChernClass.lean | 1–1080

- 1–32. The Kummer extension and O(1) cocycle define η. Its induced action is used to formulate the two-class line basis.
- 33–66. Rational rescaling of an additive character divides it by any nonzero natural number.
- 67–97. Evaluation at one defines the Kummer kernel of compatible roots at all primes. The rational character group gives flat kernel values.
- 98–130. Absolute integral closure supplies compatible roots of units. Rescale roots of a cyclotomic root to obtain a normalized character.
- 131–162. Push this character along each structure map to define a natural Tate section ε.
- 163–192. Tate characters evaluated at 1/ℓ give ℓ-th roots. Transport these roots through arbitrary ring maps.
- 193–224. Cyclotomic evaluation and invertibility ensure primitivity over domains. Test-ring localizations supply such targets for local comparison.
- 225–255. Pair the tensor with the cyclic root coordinate modulo ℓ. The generator acts by a nonzero scalar, detecting the kernel.
- 256–285. Subtract a multiple of ε and clear a denominator locally. The remaining character divides by ℓ and tensors to zero against ℓ-torsion.
- 286–318. Lift the identity class through generator insertion to define the Tate action. Naturality slides insertion past a class.
- 319–349. The generator acts identically. Pull back both ways of applying the action across a restricted class and use injectivity.
- 350–380. Restriction preserves the identity action. Define multiplication by a Tate class via two tensor operations and the action.
- 381–410. Restriction commutes with tensoring. Reassociate and commute the coefficient class past the action to prove product naturality.
- 411–440. For supported degree-two products, tensor the class with arbitrary coefficients and move the input past it using the tensor family.
- 441–470. Tensoring the quotient kernel with relative chains gives locally zero sections. Lift the product through the resulting equivalence on support coefficients.
- 471–500. The equalizer inclusion is bijective where the ideal vanishes. Dense detection identifies pullbacks there, hence their supported products.
- 501–533. Projective line points use rows (1+uv,v), identifying pairs by vanishing determinant.
- 534–565. Ring maps preserve the determinant relation. Define indexed products of lines, projections from points over tests and the restricted line.
- 566–596. For each representative the determinant identity gives an explicit unit and its inverse relating the chosen rows.
- 597–627. Cross multiplication recovers equality of points and unimodularity fixes the scalar. Extend the row transition unit additively.
- 628–659. Row uniqueness gives the transition law for scaled rows. The first coordinate at (x,1) is a unit precisely when x is.
- 660–690. The affine inclusion is injective and proportionality identifies its image. Unit first coordinate is stable under maps.
- 691–721. Choose (1,1) as base point. Composition of row rescalings proves the O(1) cocycle law. Begin tracking the determinant.
- 722–751. The two row factors multiply on determinants and determinant zero detects equality. Splice the cocycle and Kummer extensions to define η.
- 752–781. Choose a compatible tensor family for η over all tests. Its specialization applies even to coefficients lacking flatness.
- 782–813. The tensor family commutes with arbitrary classes and restriction. Restriction preserves η itself by transporting both extension classes.
- 814–846. For flat values ordinary tensoring computes the family. A coboundary lifts a map to the middle term and kills the first extension.
- 847–877. A unit first coordinate trivializes the cocycle. For two sections use the determinant as the prospective trivializing unit off their diagonal.
- 878–909. The determinant ideal is compatible up to units and forces equality where zero. Exactness lifts the sum pullback to relative cohomology.
- 910–940. Define additive etaAt by tensor insertion, tensor η and Tate action. Its total image is the same composite.
- 941–972. Slide an input past insertion and the tensor class. This expresses composition with etaAt using the source tensor class.
- 973–1005. Restriction and action commutation give etaAt naturality. Split insertion as unit insertion followed by the tensor of the point map.
- 1006–1040. For flat input, equality of pulled-back Tate classes suffices to identify products. Base-point pullback vanishes by its unit coordinate.
- 1041–1080. Index identity and tautological η by degrees zero and two. HasLineFormula requires the basis for every S. Restriction to elements preserves etaAt.

## Lib/Cohomology/ProjectiveLine/PerfectLine.lean | 1–521

- 1–33. Gluing two perfect discs with one point killed reduces to a Laurent splitting for coefficients acyclic on perfect rings.
- 34–65. Tensoring flat values preserves flatness. Use monoid algebras over the tilted integer ring.
- 66–97. Character twists scale monomials. Disc restriction changes exponents, origin evaluation kills positive powers and the two source pieces are torus and point.
- 98–129. Gluing sends a torus point to inverse minus direct coordinates on opposite discs, and sends the point to the false origin.
- 130–160. Project to one summand and subtract the twist. Character scaling fixes evaluations at zero and commutes with disc restriction.
- 161–193. Opposite exponent signs on the discs make gluing equivariant. Agreement on nonnegative powers extends through the exponent subgroup.
- 194–225. Retract gluing objectwise by recovering torus points uniquely on the true disc. Tensoring perfect rings with test tilts preserves perfection.
- 226–257. Acyclicity passes through the product decomposition. Flat base change commutes with the finite product of the two represented factors.
- 258–289. Invert the linear gluing map by splitting Laurent coefficients at zero and adding the prescribed origin value to both components.
- 290–321. Check both inverse identities on monomials, treating exponent zero separately. Perfect disc algebras furnish flat base change.
- 322–353. Perfect point and torus algebras give the source property. Parameterize sections by tensoring a common module of pairs.
- 354–384. Tensoring preserves the finite pair decomposition. Acyclicity identifies those values with degree-zero sections on each piece.
- 385–415. Check gluing of sections on generators and use Laurent bijectivity. Both higher groups vanish by perfection and acyclicity.
- 416–447. Almost-coefficient comparison lifts through period algebras using flat base change on both sides, then identifies generic coefficients.
- 448–481. Exact tensoring reduces cokernel vanishing to gluing equivalence. Dévissage and full faithfulness of tilt decompose represented products into two maps.
- 482–521. Tensor universality recovers each point. The gluing square commutes on generators and products of the assumed comparisons finish the proof.

## Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean | 1–1056

- 1–32. ProperBaseChange.Theorem is imported separately from PerfectLine. The overview distinguishes special-fibre basis detection from tilted line cancellation.
- 33–64. The Künneth claim is restricted to the special fibre and asks to retain a distinguished nonzero homogeneous class.
- 65–99. Extend the maximal ideal to each test. Detection supplies open zero sets, joint vanishing tests and invariance under field extension.
- 100–132. Yoneda sections are natural by evaluation at the identity. Seek unique coefficients by solving first at residue fields.
- 133–165. Over each residue field constants identify coefficient families. Pulling a locally constant section there evaluates it at the prime.
- 166–199. Differences from a constant candidate vanish on an open neighborhood in every relevant degree. Compactness bounds the combined coefficient support.
- 200–232. Assemble locally constant coefficients and test equality and uniqueness primewise. The special-fibre basis can retain a prescribed class nonzero at one.
- 233–265. Extend its supported singleton to an independent family. Surjectivity along oneLocConst gives spanning and the residue field represents tests killing the maximal ideal.
- 266–298. Density identifies the point with the residue representable in cohomology. Field invariance and constant functions transfer this identification.
- 299–331. Reduce each scalar summand to one by additivity. The Leray–Hirsch map now matches basis expansion. Test envelopes begin the cover construction.
- 332–362. Give the envelope an algebra structure by composition. A polynomial algebra parameterizes line powers and properness supplies the closed diagonal.
- 363–394. Transport properness from the singleton power. Imported proper base change applied to the zero ideal family and identity coefficients gives point detection.
- 395–427. Two exact triangles sharing a vertex transfer bijectivity to the other composite. For injectivity lift to the common vertex and use the first composite.
- 428–459. Correct a lift by a first-path image to prove surjectivity. Toda cancellation records lifting, pullback detection and surjectivity after acyclic comparison.
- 460–493. Further pullback preserves detection. The pushout inclusion shares the mono’s cokernel, so cancel their equivalences after applying the exact functor.
- 494–525. Split the pushout comparison at its coimage. The two extension classes multiply to ω between cokernel and kernel.
- 526–557. Lift compatible maps through the two sequences. Their extension naturalities compare ω and η while the pushout map induces bijections.
- 558–589. Two exact triangles make multiplication by ω bijective. Descend the auxiliary lift through the cokernel and cancel ω for detection.
- 590–622. Restrict products to line points, using naturality and restriction of η. Evaluation at the tautological point recovers the cup class.
- 623–655. The supported lift of the sum of two η evaluations ignores the difference between sections where their determinant vanishes.
- 656–687. Evaluate against the base point to kill both diagonal terms, obtaining the swap identity. State the injectivity and image criteria for splitting.
- 688–720. Base evaluation kills η products. On twice restricted classes, vanishing at the base point persists and the two tautological sections are available.
- 721–753. Swap these sections to obtain the image condition. Restriction along the base section splits evaluation and gives a pair decomposition.
- 754–786. The pair splitting equals Leray–Hirsch under the slice equivalence. Reduce cancellation to representables for the two required properties.
- 787–819. Pullback at the Tate generator detects injectivity. Choose a preimage under ω for the restricted class and set up cancellation over points.
- 820–851. Swap tensor factors and use the slice equivalence to transfer acyclicity. The generator identifies the recovered class with the requested preimage.
- 852–885. Lift the root character to the tilt. Specify the frame, Kummer and generator commutativity conditions for applying abstract cancellation.
- 886–918. Twists fix the origin. Apply cancellation to the cocycle and Kummer extensions and identify their product with η.
- 919–951. Choose normalized frames and verify their naturality by row-unit uniqueness. Untilting respects maps and carries constants to generic structure values.
- 952–984. Use differences of frames on the discs, untilted powers on the torus and the Tate generator on the first disc.
- 985–1019. Inverse torus coordinates identify the two frames up to a unit. Twists fix disc coordinates and multiply rational powers by the chosen roots.
- 1020–1056. The Kummer and origin checks complete cancellation. Perfect-algebra acyclicity supplies gluing cokernel vanishing after flat tensor, proving the tilted line formula.

## Lib/Cohomology/PointClass/NoetherNormalization.lean | 1–813

- 1–31. Normalize a finite cone by linear forms, construct a finite conjugate family and specialize embedded points through normalized coordinate charts.
- 32–65. Homogeneous relations encode the cone across algebras. Unit coordinates record chart membership and transition ratios.
- 66–98. Homogeneous evaluation scales by degree. Kernel containment transfers relations, hence solutions survive maps and scaling.
- 99–129. At a transcendental multiple arbitrary vanishing decomposes coefficientwise into homogeneous relations, each valid on the cone.
- 130–160. Intersect valuation rings for integrality. Normalization requires independent homogeneous values and integrality over any image containing them.
- 161–192. Lift maps over integral extensions by a prime over the kernel and algebraic extension into a closed field. Begin the finite Galois hull.
- 193–226. Integral closure in a finite Galois extension supplies a finite invariant algebra. Eliminated forms force proportionality and a nonvanishing relation forces scalar zero.
- 227–258. Choose a coordinate of largest valuation. Dividing by it puts all coordinates in the valuation ring and normalizes one entry.
- 259–290. If the chosen value exceeds one, every normalized form reduces to zero while one coordinate remains one, contradicting the common-zero condition.
- 291–323. Induct from coordinate forms. Independence survives unit scaling and gives integrality. Otherwise infinitude finds a value avoiding the relation and first coordinate zero.
- 324–357. Eliminate one form. Invariant characteristic polynomials give elementwise conjugacy and finite subspace avoidance makes the conjugator common.
- 358–390. Injectivity and transcendental rescaling preserve all polynomial relations under specialized dilation. Substitute normalizing forms into a tuple of variables.
- 391–421. The substitution factors the finite map, proving integral evaluation. Extend simultaneous scaling of conjugate tuples to a map into an algebraically closed field.
- 422–452. The closure records a finite injective algebra map and group-indexed tuples with common form values. Proportional maps induce a single group shift.
- 453–484. A transcendental multiple embeds the polynomial algebra via independent forms. Integral scaled coordinates lie in its finite Galois hull.
- 485–516. Conjugates satisfy the cone equations and fixed form values. Divide by the transcendental parameter to obtain integrality, extend scaling and compare on invariants.
- 517–548. One automorphism translates the whole tuple family. Unpack the closure into finite algebra, cone values and proportionality data.
- 549–580. Require a unit among homogeneous coordinates. Shrink an étale chart around a field point to a trivializing open.
- 581–611. Transition functions supply chart coordinates. Two systems for one point differ by the unit ratio at a shared invertible coordinate.
- 612–644. Base change and unit multiplication preserve coordinates. The projective embedding separates points with identical coordinates over the base.
- 645–677. Normalize the selected entry to one by injectivity. The projective lift agrees after field extension, killing its closed factorization ideal.
- 678–709. Zero ideal yields descent into the embedded scheme and coordinates identify the original image. Seek one chart for specializations.
- 710–742. Homogenize on the chart with chosen coordinate one. Evaluation modulo its kernel embeds into the field and factors every normalized specialization.
- 743–777. Descent over valuation rings proves a global function integral at the field point. Algebraic closure makes its value a base scalar.
- 778–813. Injectivity propagates this scalar through the universal chart. Multiply a homogenized basic-open equation by the chosen coordinate to force specialization into the open.

## Lib/Cohomology/PointClass/ProjectiveSpace.lean | 1–626

- 1–32. Projective space supplies standard charts and a product map for dimension induction. The normalization result concerns injective pullback over p-adic tests.
- 33–65. Quotient unimodular vectors by unit scaling without sheafification. Ring maps preserve these orbits.
- 66–96. A local ring has a unit among unimodular entries by maximality. Two representatives agree precisely up to a unit.
- 97–126. Vanishing minors give proportionality by a linear combination of the first row equal to one. Unimodularity of the other row makes the factor invertible.
- 127–158. Divide by the chosen unit coordinate to enter its affine chart. If all product tails vanish, a unit entry fixes the slope and forces the denominator invertible.
- 159–190. Characteristic zero separates the slopes, killing other entries. The sum reduces to one unit and the first point becomes a coordinate point.
- 191–221. The second point equals [1,j]. Package the local fibre result and introduce the standard polynomial chart.
- 222–252. Minors against the normalized coordinate prove chart injectivity. Unit loci give openness, field points are covered and all minors define separation.
- 253–284. Testing over fields proves product-vector unimodularity since vanishing tails force the first entry invertible. Descend the product to unit orbits.
- 285–316. Both scalings respect minors and the map is natural. Transfer will require local lifts and local permutations.
- 317–347. Embed a prime localization into an algebraically closed field. Clear one denominator across finitely many equations and lift through a finite injection there.
- 348–378. Choose a finite presentation. Absolute integral closure supplies representatives for generator images and one multiplier clears all defining relations.
- 379–410. Invert the multiplier to factor evaluation through the presented algebra. A universal chart realizes unit-coordinate cone solutions as scheme points.
- 411–441. The Galois cover packages a map from the hull and a point for each conjugate tuple, with common unimodular normalization values.
- 442–473. No conjugate tuple vanishes in the residue field since the normalized coordinates span one. Invert a product to secure one unit entry per tuple.
- 474–505. Universal charts realize the lifted family. Over a common projective point, geometric conjugacy gives one group translation for all coordinates.
- 506–536. Clear the finite coordinate relations locally, cancel the inverted multiplier and apply point uniqueness. The transfer composite acts by a natural multiple.
- 537–567. Nonzero integer multiplication is injective in characteristic zero. For a subfunctor containing the prescribed graph points obtain the finite Galois cover.
- 568–598. Conjugate projections land in the subfunctor over one projective point. Transfer reduces injectivity to two densities checked by generic Zariski descent.
- 599–626. Local lifts prove density of the image. Local group translation gives a permutation over each fibre, establishing the second density.

## Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean | 1–952

- 1–34. The weight-one symbol calculation passes through a units extension of the generic fibre by its additive group. A regular cup factor will propagate nonvanishing.
- 35–69. Distinguish the relative symbol from the absolute point class of multiplicity one. A unimodular singleton has invertible coordinate.
- 70–101. The coordinate defines a morphism into units. Square-zero products make t ↦ 1 − μt multiplicative on sums and functorial.
- 102–134. Apply additive exactness to 1 − u for the kernel. Lift units through the nilpotent ideal for surjectivity.
- 135–165. Write the pulled-back form followed by contraction as a cocycle D. Naturality identifies the composite class before degree-zero projection.
- 166–196. The first projection lifts each unit. For a form w with aw = m, linearity of μ identifies the defect of naturality with the contracted cocycle, including its sign.
- 197–228. Compose both degree-one classes with the relative boundary. Restriction respects Yoneda composition, yielding the weight-one symbol formula.
- 229–264. Teichmüller naturality over the base tilt identifies the lift of ε with 1 + μ in the thickening.
- 265–293. Open subfunctors inherit charts, so two-out-of-three gives bijective restriction for their relative quotients. Cross products identify the first chart’s zero locus.
- 294–324. The other chart avoids the point over every field and vanishes in the relative quotient. Seek a supported test class with the units calculation on chart zero.
- 325–358. Lift the local symbol by surjectivity of pair restriction. Multiplicity one gives its absolute image and injectivity on the chart verifies its prescribed restriction.
- 359–386. Witt naturality through localization defines a natural disc coordinate. Multiplicativity makes coordinates at reciprocal torus points inverse.
- 387–417. Projecting the lifts of ε and its inverse gives one, proving invariance for both signs of the disc twist.
- 418–450. Tensoring with a unit then multiplying recovers a cohomology class by naturality. Name the relative degree-two boundary product unitsExtClass.
- 451–477. A section of the chart coordinate and a lift through the absolute projective line suffice to compare two pullbacks.
- 478–506. Pull the chart comparison back by the section, cancel the identity composite and substitute the lift. The gluing problem now asks for this lift.
- 507–538. Specify inverse torus coordinates, projected twist invariance, Toda cancellation and the relative comparison as inputs for the absolute lift.
- 539–570. Map the two discs to opposite charts. Subtract the image of the second origin and verify the gluing relation by cross multiplication.
- 571–600. Twist invariance and vanishing of the second chart modulo the complement give the remaining lift conditions. Polynomial evaluation supplies the section.
- 601–630. Tensor by the flat source and multiply after x. The pullback equality transports the resulting composite to a pullback of the zero cup product.
- 631–660. Gluing cokernel acyclicity allows Toda cancellation. Pullback along the unit recovers x, so the relative point class gives a candidate regular η.
- 661–693. Lift torus generators as thickened units, kill the extra point and choose the constant coefficient one. These data enter the gluing cancellation.
- 694–726. Check the negative sign on torus generators and use (1 − μ)(1 + μ) = 1 to undo the twist. The projective lift and unit identity give cup injectivity.
- 727–758. Equality of global function values suffices to identify point classes. Without a nonzero tail coordinate the two points already coincide.
- 759–788. Otherwise two polynomial families agree after Laurent inversion, forcing one constant value. Specializing both families identifies the classes.
- 789–820. Apply the scaled diagonal formula to identity and a constant map. The Jacobian gives tᵈ while Hodge–Tate scaling gives tˡ, compared at one and two.
- 821–849. Injectivity of powers of two excludes a nonzero image in another weight. Local fibre classification labels the product map’s special fibre by coordinate points.
- 850–880. The coincidence formula sums identical external products over a nonempty finite image. Its cardinality gives a nonzero multiplier for dimension induction.
- 881–915. Only weight d survives in the cup expansion with coefficient ±n(d+1). Injective pair restriction and regularity of η detect vanishing in dimension d.
- 916–952. Pullback proves the successor case. In dimension zero a section would force η = 0, killing the identity class and contradicting nonzero one at a singleton test.

## Lib/Cohomology/PointClass/LinearIndependence.lean | 1–646

- 1–33. Separate one class from finitely many others by an open graph. Transfer carries projective-space nonvanishing to the chosen component.
- 34–65. The statement indexes distinct classes and avoids a duality argument. Generic chart data include an injective field map and coordinates with a unit entry.
- 66–97. Normalize the first form to one and require the chosen point on the generic cone. Begin with a reduced noetherian chart and a minimal prime under the point.
- 98–128. Write that prime as an annihilator. Invert its witness times the first form to embed the localized ring into the residue field and rescale the coordinates.
- 129–161. Unit scaling preserves normalization and kernel inclusion specializes the cone. Homogenize a tail relation and set the first variable to one to recover algebraic independence.
- 162–193. Choose a basic open in the cone and a polynomial relation for its defining value. Pick q away from the zero set of the constant coefficient.
- 194–226. The homogenized relation excludes vanishing on the normalized fibre. Reading coordinates in an intermediate field makes the basic open’s polynomial invertible there.
- 227–256. Chart injectivity identifies the resulting factorization of κ, placing all chart values in the field. An étale projection must contain the full specified field fibre on the cone.
- 257–287. Evaluation of the tail forms makes the chart a faithful polynomial algebra module. Set up the intermediate field of elements algebraic over that polynomial ring.
- 288–317. Coordinate integrality gives algebraicity throughout the chart. Characteristic zero gives generic étaleness. After localization two bases of differentials force equal dimensions.
- 318–349. Algebraic relations with nonzero constant coefficient place a whole fibre in the chart. Constancy of global functions on the cone gives one candidate value per function.
- 350–380. Injectivity of the structure map into a nontrivial algebra descends equality of values. Recall the reduced-fibre sum formula and formulate chart coverage for the graph.
- 381–410. Localize a chart where one projection form is invertible. The monic first projection lifts this chart to the graph and the chosen point lies in it.
- 411–445. Over fields the join of coincidence and open-locus ideals encodes the implication. Any specialization on the cone avoids points of different class.
- 446–475. Injectivity over dual numbers supplies reducedness. Injectivity over fields reduces the fibre over an image point to a singleton and recovers its class.
- 476–505. Empty field fibres yield zero pullback. For a projective fibre with a common class, lift the projective point image to tests and suppose the common image vanishes.
- 506–536. Restriction and projection injectivity would annihilate that lift, contradicting nonvanishing. Separation passes through injections. State the two required properties of j.
- 537–567. Unit proportionality makes the graph’s first projection monic. Remove finitely many competing points and restrict the fibre over Q to the étale chart by an open condition.
- 568–596. Lift the chart to the open graph. Fibre membership fixes all étale coordinates, so uniqueness of dual-number lifts gives the reduced finite coincidence set.
- 597–621. Normalization supplies injectivity by cone containment after rescaling. Every fibre point projects to the selected class, whose pullback therefore survives.
- 622–646. The removed classes have empty fibres. A putative finite span relation pulls back to zero on every competing term, contradicting survival of the selected image.
