## Lib/Cohomology/Etale/BijectiveComparisons.lean | 1–951

- 1–35. Introduces comparison pullbacks on Ext of free point functors. Witness cocycles supply classes, Čech descent reduces comparisons to fibres and representability gives a test.
- 36–67. Recalls alternating injectivity and surjectivity tests and relative witnesses. Points of U must have a witness, while V can include points without one.
- 68–101. Tuples of witnesses reindex contravariantly. Alternating deletion defines the boundary on free chains.
- 102–138. Double deletion cancels directly at zero and by simplicial identities later. Boundary descends through its preceding cokernel. A witnessed point vanishes modulo first boundaries.
- 139–174. Prepending a chosen witness contracts positive chains objectwise and splits the induced injection. The quotient description supplies middle exactness and surjectivity.
- 175–209. Kills U to start the universal relative class. Splicing successive extension classes raises degree, then pushing along a cocycle gives the desired additive class.
- 210–236. Exact lifting completes compatible middle and right maps on short exact sequences. Monicity identifies the left map pointwise and extension naturality computes the product.
- 237–267. Under an exact functor, compatibility with reindexing implies commutation with alternating boundaries, producing maps on all cokernels.
- 268–293. Checks degree zero on relative generators. The diagram of short exact sequences moves the cokernel map past each extension in the induction, giving the transported cocycle.
- 294–329. Restriction along the comparison sends each witness using its base point. Degree zero follows from α, and equality on generators after projection identifies the proposed pullback.
- 330–363. Defines a closed class by including zero and requiring equivalence of middle and quotient membership when the subobject belongs.
- 364–397. A zero kernel gives isomorphism invariance. The four lemma transfers r tests to a quotient from r middle and r−1 subobject tests. Dévissage adds closure.
- 398–429. Contravariant long exact sequences compare through the two exact functors. The four and five lemmas give dévissage, with zero inputs handled by trivial Ext.
- 430–461. Presents Čech fibre powers as tuples witnessing membership in the image. Transports the four lemma along isomorphisms of middle and quotient terms.
- 462–492. Induction on test count handles higher cokernels simultaneously. Every image point has a lift, identifying the first quotient with free image chains. Taking every test gives full descent.
- 493–526. A cover requires cohomological equivalence of the image inclusion. Pointwise surjectivity makes this inclusion invertible, and pointwise bijections give equivalences directly.
- 527–558. Characterizes pullbacks by unique lifts objectwise. Applies this to pairs and starts splitting a longer Čech tuple into its head and tail.
- 559–594. Prepending the compatible head supplies the unique lift. Defines all-degree comparison bijectivity, specializing the identity comparison to cohomological equivalence.
- 595–626. Isomorphic coefficients give bijective pushforward. Yoneda and representability give projectivity and evaluation bijections. Full faithfulness supplies identity-point representability.
- 627–663. Converts a coefficient value into a section by Yoneda. Bijective comparisons compose and cancel on the right. Compatible coefficient isomorphisms preserve the property.
- 664–690. Evaluates the section on generators. For representable source, comparison needs precisely a degree-zero section bijection and vanishing of higher target groups.
- 691–729. Representability of the target reduces this test to coefficients at one point. Precomposition by pointwise bijections preserves comparison bijectivity.
- 730–759. Evaluating the universal arrow on two covers compares their images by Čech descent. The cover equivalences transfer r conditions to the bases.
- 760–795. Inducts on test count uniformly over base changes. Pasting identifies fibres, and identity arrows exhibit covers by sums of representables and corresponding fibres.
- 796–827. Cohomology converts these sums into products of bijections. Inserting the same point at every coordinate uniquely lifts Čech tuples, allowing induction on the pullbacks.
- 828–859. A universal pair represents its fibre by unique factorization and induces a coefficient bijection. Requires such pairs over every point.
- 860–891. Applies the representable test on each fibre via the unique factorization. Specializes base change to identity and subfunctor inclusions.
- 892–922. The comparison square transfers equivalence of inclusions. An adjunction supplies universal points by its unit and the coefficient identity by its triangle law.
- 923–951. Commuting lifts across cohomological equivalences preserve each initial segment of tests, hence bijectivity in every degree.

## Lib/Cohomology/Etale/DenseSubfunctors.lean | 1–612

- 1–37. Defines density by testing representable preimages and previews finite unions, idempotent partitions and divisibility after cutting.
- 38–71. States Mayer–Vietoris using signed inclusion and addition. The free abelian functor preserves the pointwise union pushout.
- 72–106. Injectivity of the first component finishes short exactness. Factoring a mono through its range identifies the fibre test for dense inclusions.
- 107–139. Density pulls back and holds for the whole functor. Factoring the intersection two ways over each point gives transitivity by cancellation.
- 140–174. Transitivity gives enlargement and finite intersection stability by restricting inside a dense piece.
- 175–210. Transports closed classes by pointwise bijections. Finite union induction uses closure under intersection, a split biproduct sequence and Mayer–Vietoris.
- 211–242. Exact functors preserve the zero and short exact sequence tests for closed classes. Introduces the integral relation locus.
- 243–274. The weighted sum vanishes on free generators of the locus. Additivity in the morphism and injective restriction give the identical relation on pullbacks.
- 275–307. A coefficient map bijective wherever Y has points gives an isomorphism on cohomology by the universal pair with identity arrow.
- 308–340. Unique factorization represents a subfunctor. Comparing g outside a maximal ideal to the remainder of an inverse modulo it yields an idempotent multiple outside it.
- 341–370. Pulling back complementary killing conditions transports the idempotent. Over zero rings the coefficient diagonal is bijective, making the zero push injective and cohomology trivial.
- 371–404. Complementary kernels intersect trivially, and x+e(y−x) realizes prescribed components. Reduces partition density to equivalence after transporting e.
- 405–437. Trivial cuts cover everything. Both nontrivial quotient cuts are representable and give projective free functors. Their ring product and Mayer–Vietoris control the union.
- 438–463. Evaluation on both cuts detects sections and agrees with coefficient splitting. The intersection kills one, so its acyclicity gives positive-degree vanishing for the union.
- 464–498. Elements whose killing loci complete a fixed preimage to a dense union form an ideal. Local invertibility and idempotent comparison exclude every maximal overideal.
- 499–527. Membership of one leaves only the zero-ring case and the full preimage. Injectivity transfers zero rings to the coefficient test, finishing Zariski descent.
- 528–557. Composes pullbacks, then cancels the dense preimage inclusion to obtain global equivalence from equivalence over a dense subfunctor. Introduces locally constant coefficients.
- 558–585. Reducedness kills the nilpotent product x(1−e), proving the idempotent ideal radical. Its quotient remains a test object.
- 586–612. Quotient lifting gives the universal cut. Splitting the prime spectrum and gluing functions on the disjoint summands identifies restriction with both coefficient projections.

## Lib/Cohomology/Etale/FilteredLimits.lean | 1–937

- 1–34. Frames continuity as passage from a cofiltered affine system to a filtered colimit on test-ring cohomology. Lists acyclicity, envelopes and descent inputs.
- 35–66. Explicitly works with presheaf Ext and leaves agreement with étale cohomology unused and unproved. Points separately to proper base change.
- 67–101. Describes filtered colimits by eventual killing and stage representatives. Builds contravariant Ext explicitly and imposes the first r tests on the canonical map.
- 102–134. Stage representatives test injectivity and surjectivity of the descended homomorphism. States the cover step with one fewer test on all fibre powers.
- 135–169. Evaluates arrow functors on the system, constructs the comparison with its vertex and uses exactness of filtered colimits on long exact sequences.
- 170–201. Naturality of connecting maps assembles the colimit sequence. Preservation of monomorphisms supplies initial injectivity, and naturality to the vertex gives the four lemma.
- 202–235. Čech descent reaches the images, then stage and vertex cover equivalences transfer the tests to targets. Introduces acyclicity on test rings.
- 236–270. A clopen zero fibre yields an idempotent which dies eventually by nilpotence. Lifts indicators by moving to a stage where e²−e dies.
- 271–304. Stage representatives finish surjectivity. Defines locally constant classes in degree zero and zero above, testing acyclicity by these maps and naturality on generators.
- 305–340. Domain spectra are connected. Constants identify degree zero for acyclic objects over domains and commute with any map between them.
- 341–376. Higher classes vanish by surjectivity of zero. Common stages lift coefficients and pairs to obtain roots and comparison idempotents, while eventual vanishing descends reducedness.
- 377–408. Full faithfulness represents a test ring on tests. Pointwise bijective precomposition yields acyclicity. States continuity for filtered systems of test rings.
- 409–438. Transports degree-zero continuity through natural classes. Positive-degree classes vanish at all stages and at the colimit.
- 439–469. Controls the size of the envelope by naming solutions to comparison, congruence and polynomial equations.
- 470–502. Recursive polynomial expressions name chosen solutions. Evaluating and dividing by the kernel produces an injective solution-closed ring using finite variable renaming.
- 503–536. Linear equations reflect divisibility. Injection reflects reducedness and closure lifts roots of positive-degree monic polynomials via their coefficient sums.
- 537–569. The comparison equation and reflected divisibility descend both divisibilities. Indexes the envelope by maps into a small family of test quotients.
- 570–602. The product of these tests is functorial by reindexing. Projection onto the kernel quotient factors the original map. Introduces relative affineness.
- 603–631. Relative representability survives base change and composition. Localizing realizes points inverting the specified submonoid.
- 632–668. Inverting N and quotienting by A represents simultaneous unit and zero conditions. Localization and quotient extensionality give uniqueness.
- 669–704. Empty inversion requirements yield relative affineness of zero loci. Begins the atlas argument with pullback composition on test cohomology.
- 705–742. Base-change points agree by their two components. The explicit pullback functor is right adjoint. Continuity requires every test for inverse affine systems over X.
- 743–777. Affine composition transfers continuity to an affine source. For decreasing subfunctors, the vertex intersection is the greatest lower bound.
- 778–812. Forgetting preserves the resulting limit, giving a filtered cohomology colimit. Defines algebra base change and states the finitely generated approximation.
- 813–846. Singletons supply representatives in finitely generated subalgebras and inclusions are injective. The finite-set-to-singleton arrow corepresents Čech powers.
- 847–882. Inducts on continuity tests. Pulling back to the dense atlas gives representing rings. Functorial test envelopes cover the preimage of the atlas image.
- 883–909. Applies Čech descent using continuity of test-ring sources. Identifies the limit pullback by the ring colimit and compares projections using envelope naturality.
- 910–937. Factoring the dense envelope map makes the limit map a cover. Corepresentability preserves fibre-power limits, and repeated affine base changes allow induction.

## Lib/Cohomology/Hodge/CupProduct.lean | 1–573

- 1–34. Introduces total Ext and diagram-order Yoneda multiplication, encoding pullback and pushforward by degree-zero factors. Previews external products.
- 35–73. Pure tensor extensionality gives the functor laws for the pointwise integral tensor bifunctor.
- 74–107. Additivity holds in each slot. Flat values persist under restriction and ensure exactness of either tensor functor objectwise.
- 108–143. Names addition for elaboration. Extends homogeneous Yoneda products biadditively to the direct sum with an explicit unfolding identity.
- 144–180. Identifies the homogeneous component in summed degree. Exact functors map each summand and compose, allowing a subsequent fixed Yoneda factor.
- 181–213. Three direct-sum inductions reduce associativity to Ext. Precomposition by a morphism class defines pullback, and exact functors preserve these classes.
- 214–245. Two-variable induction shows exact functors preserve products, hence pullbacks. They transport extension classes, and homogeneous pullback agrees with H.map.
- 246–282. Right multiplication by degree-zero classes pushes coefficients. Identity laws and naturality for transformations of exact functors follow on homogeneous terms.
- 283–321. Scalars act by composing with coefficient endomorphisms, proving second-factor linearity. Reassociates repeated pullback and mapped products.
- 322–357. States a homogeneous kernel test for total exactness. Zero composite follows by associativity, and multiplication by a fixed degree shifts components without mixing.
- 358–387. Sums homogeneous lifts over finite support. The long exact sequence gives the total exact triangle, using initial injectivity in degree zero.
- 388–421. Projectivity and Yoneda identify representable total cohomology with sections. Degreewise equivalence gives total bijectivity. Defines cup by tensoring y first, then x.
- 422–449. Coefficient push commutes in either slot by naturality. Pushing through μ recovers the homogeneous cup in degree b+a.
- 450–485. Compatible source maps move α through the tensor of y by naturality and recompose the pullback, proving cup naturality in both spaces.
- 486–522. Compatible twists turn restriction and pullback into coefficient push. Naturality moves a comparison across multiplication by a restricted Ext class.
- 523–548. States comparison compatibility with cup for multiplicative coefficient maps and flat inputs. Separates restriction and push from pullback along η.
- 549–573. Moves the second push past x to combine both coefficient maps with multiplication. Pure tensors identify η on the product, so space naturality finishes.

## Lib/Cohomology/Hodge/Site.lean | 1–401

- 1–37. Defines Hodge tests as algebras with finite free modules. Square-zero extensions probe tangent directions and exterior algebras supply coefficients. Introduces universal chart points.
- 38–73. A semilinear map extends via the square-zero generator relation, respecting scalars through the ring map and ordered exterior products.
- 74–105. Pairs compose by algebra maps and semilinear composition. Fixing an index set gives a coordinatewise functor.
- 106–136. Builds semilinear maps from prescribed basis images. Maps square-zero extensions componentwise and begins exterior algebra functoriality.
- 137–173. Induction on algebra generators proves identity and composition. Defines Hodge coefficients, the multiplication pairing and the wedge basis.
- 174–209. Order embeddings preserve increasing enumeration and therefore wedge basis elements. Fixed-index algebra maps act on each coefficient separately.
- 210–242. The base projection commutes with pair maps, which are determined on base rings and basis vectors. Defines Hodge Ext on square-zero evaluations.
- 243–272. Defines linear pullback and module scaling on cohomology, checking naturality by semilinearity over k-algebra maps. States the localization lift.
- 273–304. Localizes the ring map and retains the specified basis images. Ring localization extensionality and preservation of basis vectors give uniqueness.
- 305–335. Restriction of scalars leaves exterior coefficients unchanged and commutes with pullback. Étaleness gives a unique lift sending coordinates to their standard tangent vectors.
- 336–368. The universal chart point splits projection. Extracting the base component and the tangent components of the coordinates constructs an inverse to its point map.
- 369–401. Basis extensionality and unique étale lifting prove both inverse identities. Characteristic-zero vector spaces give flat abelian coefficients by transitivity.

## Lib/Cohomology/Hodge/DepthVanishing.lean | 1–343

- 1–34. Previews vanishing below regular sequence length, diagonal supports and Zariski descent. States invariance under tensoring with localization at the same element.
- 35–69. Identifies the iterated tensor map with a localization base change. Defines the some-unit locus and the torsion and regularity hypotheses for vanishing.
- 70–105. Inducts on the sequence after quotienting by its head. A power of the head kills each class while acting injectively. Constructs flat localizations.
- 106–141. Localization represents flat unit loci. On the comma category of point families, intersections of unit loci correspond to products.
- 142–175. Closure under finite unions and passage to the relative quotient reduces comparison to individual loci. Places both Hodge tests and flat algebras on the comma category.
- 176–207. Reads exterior coefficients as a product via the form basis. Defines localized coefficients and relative HN. Representable loci yield flat base change through closure.
- 208–234. Localization leaves coefficients invariant, making its unit locus dense. Injective base change gives power torsion. Flat tensor exactness lifts regularity for depth induction.
- 235–269. Localization represents both comparison loci. The resulting injection into a product of trivial HN groups gives vanishing. Repeating one handles unit ideals in every degree.
- 270–305. Monomial support proves weak regularity of the first d variables. Introduces the involution taking the first block to coordinate differences.
- 306–343. The involution and étale flatness transfer regularity to the diagonal. Maximal ideals yield finitely many unit generators, whose base components give a dense locus by square-zero unit detection.

## Lib/Cohomology/LerayHirsch.lean | 1–350

- 1–34. Frames the finite Leray–Hirsch theorem as extension from representables by truncating total degrees and applying dévissage.
- 35–66. Defines the integral linear sum of mapped classes composed with θᵢ. Basis means bijectivity, and a singleton gives one Yoneda product.
- 67–102. Componentwise intertwining implies naturality on sums, including precomposition. Truncation retains degrees m satisfying m+dᵢ<n.
- 103–135. Homogeneous precomposition shifts truncation by its degree. Leray–Hirsch intertwines shifted and ordinary truncations, defining maps on their ranges.
- 136–167. Truncating a preimage proves restricted surjectivity. Conversely, testing each component just above its degree proves global injectivity.
- 168–201. Lifts homogeneous classes at cutoff n+1 and adds them to obtain surjectivity. Exactness on components supplies an untruncated family of lifts.
- 202–232. Idempotence permits truncating the lifts. The total triangle gives a long exact sequence of truncated families starting at the trivial cutoff.
- 233–266. Preserving morphisms and extension classes gives all three commuting squares. Four and five lemmas plus triviality on zero yield dévissage.
- 267–300. Basis membership is closed. Covers by sums of representables and induction on the number of tests extend bijectivity to all inputs.
- 301–325. For a finite basis family and restriction functor, reduces to sums of representables. Degreewise product bijections detect total classes and give family injectivity.
- 326–350. Glues degree-zero inputs using projectivity and finite support from finite I. Naturality identifies restriction of the result with the product of the local bijections.

## Lib/Cohomology/Etale/RelativeChains.lean | 1–487

- 1–33. Relative Ext uses free chains modulo a subfunctor. Previews local vanishing, transfer, excision, lowest-degree gluing and pair products.
- 34–66. Checks the inclusion–quotient short exact sequence objectwise. Relative acyclicity is equivalent to cohomological equivalence of the inclusion.
- 67–98. Quotient generators span, and the inclusion splits objectwise by extension by zero. Thus relative chains have flat values. Defines the product on free chains.
- 99–132. Tensor product bases make the product map invertible. A map constant modulo a subgroup on fibres extends by zero and kills the relative subfunctor modulo that subgroup.
- 133–165. This extension bounds the kernel image. Local vanishing forms a subgroup by intersection of dense loci. Begins induction with free chains modulo the zero section.
- 166–198. The quotient is acyclic and its kernel remains locally zero, giving injectivity by lower-degree vanishing. Factors a general map through its image.
- 199–231. Locally zero kernel and cokernel make both factors equivalences. Defines the fibre pairs whose finite lists agree up to permutation.
- 232–264. States transfer through an intermediate quotient Q. Quotienting by differences of permuted pairs preserves the projection and summed maps by reindexing.
- 265–296. Cancels the quotient projection to obtain the cardinality multiple. Pair and image density kill kernel differences and cokernel generators. Defines functorial relative maps.
- 297–329. A monomorphism leaves no nontrivial fibre differences. The kernel criterion and quotient generators establish the short exact sequence of a triple.
- 330–361. Density in the enlarged subfunctor gives an acyclic kernel. Density of image union U gives an acyclic cokernel, proving excision.
- 362–394. Specializes the triple to an intersection inside B. States finite gluing and detection under lower-degree vanishing on an intersection-closed family.
- 395–425. Splits the cover into first piece and old union. Induction gives detection on their intersection, and restriction compares both long exact sequences.
- 426–454. Excision identifies the relative terms. Lower-degree vanishing yields detection, while agreement on the overlap supplies a common preimage in degree d.
- 455–487. Glues on the finite union then extends by excision when adjoining U gives density. The relative product descends since either excluded coordinate gives a zero tensor factor.

## Lib/Cohomology/TorsionTheories.lean | 1–999

- 1–37. Previews tensoring degree-two classes without assuming the extra factor flat, element categories, torsion theories and the comparison from relative constants to closed-locus functions.
- 38–68. Fixes test-ring, density and comparison conventions. Limits the formalism to closed supports and tensor classes, leaving geometric duality statements elsewhere.
- 69–103. Factors a degree-two class conceptually through two extensions. Defines tensoring by a compatible point and checks naturality on the selected element.
- 104–134. Requires the extended tensor classes to commute with all total classes, agree with ordinary tensoring for flat factors and respect further restriction.
- 135–166. Two acyclic covers give flat kernels and express ξ by two extensions and a morphism. Flat quotients preserve exactness when restricting and tensoring.
- 167–201. Passing a homogeneous class through two extension classes cancels both signs. Exact functor compatibility proves flat agreement and restriction.
- 202–236. For a fully faithful functor, unique factorization through q identifies the sieve with the restricted representable of an acyclic object.
- 237–265. In degree zero the coefficient surjection gives a preimage by Yoneda. In positive degrees the target vanishes. Introduces detection of vanishing along q.
- 266–299. Testing the image along every subsequent map detects zero by degree-zero acyclicity. Combines this implication with the preceding restriction surjectivity.
- 300–333. Defines section lifts and element projection. Transports a universal point into the element category by mapping the attached element.
- 334–367. Factorization ensures the lift respects attached elements. Forgetful arrows out of a fixed element have universal lifts by transporting that element along the arrow.
- 368–401. The tautological section admits identity lifts. Compares relative cohomology over X with that of a point over the category of elements.
- 402–435. The five lemma gives the quotient comparison using both absolute bijections. On homogeneous classes the total comparison equals the direct sum of comparison maps.
- 436–475. Degreewise bijectivity therefore detects total bijectivity. For the slice equivalence dévissage reduces to free sums, where the tensor product is a product of spaces over X.
- 476–515. Defines test algebras over a local absolutely integrally closed base inverting ℓ. Torsion coefficients require annihilation by ℓ and Zariski descent.
- 516–553. Compatible ideals extend along arrows. A theory additionally requires surjective restriction to killing sieves and local vanishing near maximal ideals containing the ideal.
- 554–583. Restricts ideal families and defines their zero and unit loci. Outside the closed locus, inverting an ideal element forces the ideal to become the unit ideal.
- 584–611. Quotients coefficients by sections dying under every map to the zero locus. The quotient is bijective there by testing the identity.
- 612–644. Bijectivity on a dense locus kills kernel and cokernel locally. States the universal test quotient with kernel the radical.
- 645–677. Reduced targets force factorization through the radical quotient, uniquely by surjectivity. A basic open about each prime makes a locally constant section constant.
- 678–714. Idempotent partitions give descent for locally constant functions. Lifting along radical quotients gives restriction surjectivity, and residue-field evaluation proves local vanishing.
- 715–747. Defines the constant-one map. For element-category torsion coefficients, the corresponding sieve downstairs is locally full and its equivalence transfers by universal points.
- 748–784. Transports both theory axioms to elements. Near each maximal ideal a section in the zero-locus kernel vanishes or the ideal family becomes the unit ideal.
- 785–815. To prove density of the zero locus for quotient coefficients, tests degree-zero sections along each map into it. Higher-degree injectivity follows from projectivity.
- 816–851. Theory surjectivity and equality of coefficients on the sieve give surjectivity. Density transfers descent to the quotient. The coefficient endomorphism action kills total cohomology by ℓ.
- 852–878. Flat values give injective multiplication by nonzero ℓ. Since induced multiplication on cohomology vanishes, exactness makes pullback from the quotient surjective.
- 879–905. Constant one descends through the relative chains and mod-ℓ quotient because killing a unit ideal forces an empty spectrum. Computes integral multiples.
- 906–938. Tests the restricted comparison by local kernel and cokernel. Kernel elements are generator multiples, locally trivial where the ideal becomes the unit ideal.
- 939–968. Else evaluation at a maximal ideal gives divisibility by ℓ. Local constancy supplies integer lifts in the cokernel argument. Specializes to the zero ideal family.
- 969–999. The unit locus of the zero family has no maximal ideals, hence trivial cohomology. Composing relative equivalence, mod-ℓ surjectivity and closed-locus comparison yields constant-one surjectivity.

## Lib/Cohomology/ProjectiveLine/ChernClass.lean | 1–1080

- 1–35. Introduces Kummer, the Tate generator and action, and η for O(1). Defines the two-summand projective line formula as a property of coefficients.
- 36–71. Dividing the rational input by n gives a preimage under multiplication by n. Fixes total Ext and tensor conventions for the sequence.
- 72–107. The Tate module is the flat kernel of evaluation at one on rational characters. Compatible roots in absolutely integrally closed tests make evaluation surjective.
- 108–139. Chooses a cyclotomic root, then rescales a compatible root system to normalize the value at one and recover that root at 1/ℓ.
- 140–172. Mapping the chosen system along structure homomorphisms gives a natural Tate section. Begins the torsion coefficient action.
- 173–205. Evaluation at 1/ℓ lands in ℓ-th roots. In a domain image the generator remains primitive since ℓ stays invertible and the cyclotomic equation persists.
- 206–239. Reduces tensoring with ε to local kernel and cokernel vanishing. In a domain localization the chosen primitive root has nonzero coordinate in ℤ/ℓ.
- 240–270. Pairing a vanishing pure tensor with that coordinate kills its first factor. For surjectivity subtracts a multiple of ε and clears the localization denominator.
- 271–298. Locally the remaining character is ℓ-divisible by rescaling, so its tensor vanishes and the original cokernel class dies. Lifts the identity to define Tate action.
- 299–329. Pullback of the chosen action along ε is identity. Naturality moves the generator through any class, so the resulting action fixes that class.
- 330–363. Injective pullback tests commutation of the two Tate actions across restriction and composition. Defines multiplication by a Tate-valued class.
- 364–399. For coefficient naturality, restriction commutes definitionally with tensoring on both sides. Expands the product into mapped Yoneda factors.
- 400–434. Action commutation completes naturality. For maps agreeing on the zero locus, introduces a tensor class factoring cup with the degree-two relative class.
- 435–469. A kernel section tensored with relative chains vanishes locally since either factor dies. Lifts the product action through the resulting coefficient equivalence.
- 470–500. The kernel inclusion of a−a′ is bijective on the dense zero locus for quotient coefficients. Equalization and injectivity let either pullback compute the product.
- 501–533. Presents projective points by rows (1+uv,v), modulo vanishing determinant. Previews transition units, the O(1) cocycle and its line formula.
- 534–564. Defines the quotient functor by applying ring maps to coordinates. Introduces products of lines, test projection from points and the line over g.
- 565–590. Chooses representative rows. The determinant relation gives the unit 1+(u−u′)v and its inverse, and verifies both scaled entries.
- 591–622. Cross multiplication forces equality of projective points. Unimodularity then determines the scaling unit, defining additive row transitions.
- 623–653. The mapped row equals its transition unit times the chosen image row. Uniqueness computes changes from any scaled row. Defines the natural affine point.
- 654–685. For (x:1), invertibility of the first row entry detects invertibility of x. The affine parameter is injective and the coordinate ratio characterizes mapped points.
- 686–717. The first-unit chart and base section are functorial. Uniqueness verifies the transition-unit cocycle law. Introduces the two-row determinant.
- 718–751. The determinant transforms by the product of transition units and detects equality by its vanishing. Composes the cocycle and Kummer extensions to define η.
- 752–784. Chooses the tensor family of η on all tests once, then evaluates it for arbitrary coefficients, including nonflat ones.
- 785–814. Tensor-family compatibility gives naturality and restriction. Restriction of η itself follows from exact preservation of the two extensions.
- 815–840. Flat coefficients recover ordinary tensoring. For a coboundary, pairs the negative trivialization with the given free-chain map to lift it into the extension.
- 841–869. Factoring through the middle term kills η. The unit first coordinate trivializes it on the affine chart. States support of the sum pullback on the diagonal.
- 870–901. The determinant generates compatible ideals, vanishes exactly on equality, and trivializes the sum cocycle where invertible. Exactness supplies the relative lift.
- 902–937. Defines η at an additive combination of points using tensorPoint, the tensor family and Tate action. Tensor distributivity proves additivity.
- 938–969. Moves a class past insertion of a point and the η tensor class by naturality. States compatibility with restriction followed by coefficient composition.
- 970–1003. Tate action commutation gives η naturality. For flat S, factors inserting σ through inserting one and applying S⊗σ, moving pullback onto the Tate class.
- 1004–1030. Equal pullbacks of Tate classes therefore yield identical products with η at the section. The unit first coordinate at (1:1) kills the basepoint pullback.
- 1031–1055. The basepoint product vanishes. Evaluating at the tautological point defines the degree-two cup class. Pairs it with the identity in degree zero as a Boolean-indexed family.
- 1056–1080. Requires this pair to give Leray–Hirsch bijectivity for every S. Identity-class naturality shows η evaluation restricts to element categories.

## Lib/Cohomology/ProjectiveLine/PerfectLine.lean | 1–521

- 1–34. Models the perfect line with one point collapsed by gluing two discs. Previews the signed Laurent splitting and the hypotheses for tilt and generic coefficients.
- 35–70. Pointwise flatness survives tensor products. Introduces monoid algebras and twists multiplying each monomial by its character value.
- 71–103. Defines disc-to-torus substitutions, evaluation at zero and the two sums of tilted point functors for discs and point plus torus.
- 104–139. Gluing sends t to its inverse in the false disc minus t in the true disc, and the point to the false origin. Defines origins, projection and one minus twist.
- 140–171. Character twists commute with torus substitutions and fix evaluation at zero. Uses opposite exponents on the two discs and identity on the point.
- 172–206. Checks twist commutation on generators. Agreement on nonnegative powers determines torus maps, allowing an objectwise retraction of gluing by recovering torus points.
- 207–236. Verifies the retraction. Tensoring perfect algebras with a tilt preserves perfection, and acyclicity on perfect rings kills higher cohomology of the disjoint sum.
- 237–269. Flat base change follows from representability and finite products. Defines the linear gluing map by evaluation and signed Laurent substitution.
- 270–306. Inverts linear gluing by adding negative exponents to the first constant and subtracting nonnegative ones from the second. Checks both composites monomial by monomial.
- 307–338. Perfect monoid algebras give flat base change for both base-changed terms. States the gluing comparison for tensor coefficients acyclic on perfect rings.
- 339–373. A section from a pair of linear maps realizes degree-zero classes bijectively using finite-product preservation, representable evaluation and sum restriction.
- 374–403. Computes pullback on generators as linear gluing. The explicit inverse proves degree-zero bijectivity, and both higher groups vanish.
- 404–437. Bundles both flat base changes with the tilt result. Almost coefficient acyclicity lifts through period algebras to the generic coefficient.
- 438–471. For flat S, reduces cokernel vanishing to equivalence of S-tensored gluing. Dévissage reduces to sums of representables. Restricts tensor algebra maps to both factors.
- 472–496. The product map inverts these restrictions by full faithfulness of tilt and tensor extensionality. Converts cohomology to a product indexed by the representables.
- 497–521. Gluing leaves the test factor unchanged on generators, so the resulting square transfers the product of the assumed gluing bijections.

## Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean | 1–1056

- 1–32. Imports proper base change separately from perfect-line gluing. Previews field detection, special-fibre bases, Toda cancellation and the tilted line formula.
- 33–66. Limits the introductory field comparison to the special fibre. Recalls the Leray–Hirsch map and projective-line model.
- 67–99. Extending the base maximal ideal gives a compatible family. Detection supplies open residue-field vanishing loci, global detection and invariance under field maps.
- 100–133. Yoneda sections commute with restriction. To prove bijectivity on a test from field cases, plans to recover unique coefficients at each prime.
- 134–169. Identifies residue-field sections with constants. Naturality of sections and Leray–Hirsch shows that restricting a family evaluates its coefficients.
- 170–201. Compares with constant coefficients at each prime. Only finitely many nonzero degrees need open vanishing loci. Compactness makes the union of coefficient supports finite.
- 202–234. Detection and pointwise uniqueness identify the glued preimage. States special-fibre basis existence containing a prescribed homogeneous class if its value at one survives.
- 235–266. Extends the possible singleton to a basis using constant-one surjectivity and homogeneous induction. The residue field represents the tests killing the maximal ideal.
- 267–298. Density identifies residue-field cohomology with that of a point. Field invariance and constant functions identify both sides of the local basis map.
- 299–332. Additivity reduces each scalar summand to one. Summing gives the basis comparison. Chooses the functorial envelope for an algebra over A.
- 333–361. The envelope factorization respects A. Properness supplies separation for line powers and polynomial variables evaluated at chosen representatives give an affine cover.
- 362–394. Transfers properness from a singleton power to the line. Invokes imported proper base change with zero ideals and identity coefficients for point detection.
- 395–428. For two exact triangles meeting at I, bijectivity along d∘b forces the outgoing e to vanish and proves injectivity along c∘f by chasing a kernel element.
- 429–460. Correcting a lift by b puts it in the kernel of d, yielding surjectivity. Toda cancellation packages a lifting property, pullback equality and surjectivity under acyclicity.
- 461–494. Further pullback preserves cancellation equality. The pushout inclusion shares the original mono’s cokernel, so cancelling its equivalence proves the descent map equivalent.
- 495–528. For a commuting square with compatible extensions, forms σ from the pushout. Its kernel and coimage sequences define ω. Lifts through the first extension.
- 529–563. Builds β, j, τ, u and y with yu=ε. Naturality compares extension classes. The two-triangle lemma makes multiplication by mapped ω bijective.
- 564–593. The cokernel provides the required lift. Cancelling ω forces s to be the pullback of m along u, giving the stated equality after y.
- 594–624. Restriction preserves η multiplication. Evaluating at the tautological section converts it through the slice equivalence to composition with cupClass.
- 625–656. For x zero at the basepoint, diagonal support of the summed pullback equates x(q) and x(r) after multiplication by η(q)+η(r).
- 657–689. Substituting the basepoint kills each diagonal term, giving the swap identity. States the injectivity and image conditions for the line basis.
- 690–724. Evaluating η at the basepoint gives zero. Restricts a class in the evaluation kernel twice and transports this vanishing and cup composition to the two tautological sections.
- 725–762. The swap proves the image condition applies. Basepoint restriction splits evaluation, and the resulting pair decomposition is the Boolean Leray–Hirsch map.
- 763–795. Reduces the Toda line criterion to representable S. With s=0 cancellation recovers v from its η product via the Tate generator, proving injectivity.
- 796–825. Surjectivity through ω gives w lifting j* x. Over line points, the image condition and restricted lifting equation combine into the cancellation hypothesis.
- 826–861. Swapping tensor factors and slicing transfer cokernel acyclicity. Cancellation identifies the proposed preimage via y and the generator. Lifts the compatible roots to a tilt character.
- 862–900. For perfect-line gluing the origin is fixed. Applying the abstract square lemma to cocycle and Kummer extensions yields cancellation once three compatibility conditions and generator normalization hold.
- 901–934. Chooses the lifted character and natural frames in the cocycle extension from row-scaling units. Verifies that mapping a scaled chosen row gives the image row.
- 935–966. Row uniqueness proves frame naturality. The natural untilt respects constants, defining disc differences against the fixed frame (1,0).
- 967–1000. Sends torus points to untilted rational powers and the true disc to the Tate generator. Comparing (X,1) with (1,X⁻¹) identifies both projective point and transition unit.
- 1001–1031. The twists fix the disc coordinate but multiply rational powers by the chosen roots. This verifies the Kummer square and generator normalization, completing cancellation.
- 1032–1056. Under the assumed perfect-ring acyclicity, gluing gives vanishing after tensoring by every flat S. Combining with Toda cancellation proves the tilted line formula.

## Lib/Cohomology/PointClass/NoetherNormalization.lean | 1–813

- 1–36. Defines the cone through homogeneous relations of a tuple. Previews linear normalization, finite Galois hull and specialization of embedded points.
- 37–70. Sets the field and algebra conventions. A solution annihilates all homogeneous relations in every degree. Records evaluation of the proposed forms.
- 71–106. Scaling multiplies an n-form by the nth power. Kernel containment transports solutions, giving stability under algebra maps and scaling.
- 107–139. A transcendental scalar separates homogeneous components, making every relation of the scaled tuple vanish on the cone. Recalls the valuation-ring integrality test.
- 140–176. Normalization requires homogeneous independence and integrality at field-valued solutions. Lying over and extension from the domain quotient lift maps to an algebraically closed field.
- 177–207. Adjoins integral coordinates in a finite Galois extension of the fraction field and takes integral closure. Normality gives the invariant ring, and finiteness supplies a finite hull.
- 208–240. Eliminated forms force proportionality to a chosen nonroot. Homogeneity forces the scalar to vanish. Reduces integrality without common zeros to valuation rings.
- 241–275. Choose a coordinate maximal for a valuation and divide through. If outside its ring, the normalized vector reduces to a cone point with every form zero.
- 276–310. Its distinguished coordinate is one, contradicting that common zero. Starts with coordinate forms and inducts on their number, ruling out the empty family.
- 311–343. Independence survives unit scaling. Otherwise infinitude gives a nonroot with nonzero first coordinate for elimination. Finite subspace avoidance reduces conjugacy to single elements.
- 344–378. The orbit polynomial descends to the invariant ring, giving elementwise conjugacy. Transcendental scaling separates all relations and preserves them after specialized rescaling.
- 379–411. Substitution of the forms factors a finite map, proving integrality of joint evaluation. States simultaneous realization of scaled specializations.
- 412–447. Kernel containment and integral lifting realize the common scaling. Defines finite group indexed cone tuples over a finite injective polynomial algebra map.
- 448–480. Requires one group shift for all proportional specializations. Transcendental scaling makes the forms algebraically independent, yielding integral coordinates and a finite Galois hull.
- 481–513. Conjugates remain on the cone and the forms give the polynomial variables since automorphisms fix the base. Dividing by t gives integral coordinates over L.
- 514–544. Agreement on variables gives agreement on invariants. Conjugacy produces the common left shift. Exports the Galois closure properties as an existential.
- 545–578. Defines coordinates with one unit entry. Shrinks an étale chart into a line-bundle open containing the chosen field point.
- 579–612. Transition functions give chart coordinates with a unit. Ratios on the common open show two coordinate vectors of one point differ by unit scaling.
- 613–646. Mapping and rescaling preserve coordinates with a unit. A projective embedding determines the point from such coordinates. States descent under an injection.
- 647–679. Normalizing forces one coordinate to equal one. Constructs a projective point and uses injectivity to kill its closed-immersion obstruction ideal.
- 680–712. The descended point respects the base and recovers ξ after scaling. States the universal chart specializing to all cone vectors with a chosen invertible entry.
- 713–742. Homogenizes with that entry. Normalized evaluation agrees up to units and respects the original kernel, giving the specializing map from the chart quotient.
- 743–775. A global function value descends to every valuation ring by choosing maximal coordinates, hence is integral and comes from the algebraically closed base field.
- 776–813. The injective chart transfers that constant to all stated specializations. For an open containing ξ, multiplies a basic-open polynomial by the distinguished coordinate to guarantee membership.

## Lib/Cohomology/PointClass/ProjectiveSpace.lean | 1–626

- 1–38. Models projective space by unimodular vectors modulo units. Previews the dimension-raising product map, its special fibre and the normalization transfer argument.
- 39–71. The quotient functor retains points with trivial line bundle without sheafification. Applying an algebra map to the scaling unit makes coordinatewise mapping well defined.
- 72–105. A local unimodular tuple has a unit entry. Equality means unit proportionality, and vanishing minors provide a candidate scalar using a linear combination equal to one.
- 106–140. That scalar divides all entries of the second vector, hence is a unit. Inserting one defines affine points. Dividing by the chosen entry characterizes chart membership.
- 141–174. In a local algebra the tail equations force u₁=j u₀ at one unit entry. Characteristic zero kills all other v entries. Thus u₀ times their sum is a unit.
- 175–210. The fibre pair is a scalar multiple in each component of the jth coordinate point and [1:j]. Bundles this classification with first-coordinate invertibility.
- 211–248. Cross minors prove chart injectivity and cut out equality. Principal unit loci give openness, and a unit entry over every field yields the finite atlas.
- 249–276. Any field map killing the tail makes the first entry invertible. This proves unimodularity for the dimension-raising product vector.
- 277–306. Scaling either factor respects the projective class and mapping coefficients preserves the formula. Introduces normalization pullback via Galois hull transfer and two density checks.
- 307–339. Valuation localization embeds into an algebraically closed field. Localizing a finite product clears coordinate equalities simultaneously outside the prime.
- 340–369. Integrality extends evaluation to B. A finite presentation gives generators whose geometric values lift to the absolutely integrally closed test ring.
- 370–403. Clearing the finite relations lets evaluation descend through q after inversion. A universal chart turns solutions with a suitable unit coordinate into points.
- 404–437. The Galois cover records one embedded point per conjugate and a common algebra map with unimodular projected coordinates.
- 438–472. A zero conjugate vector in the residue field contradicts unimodularity. Multiply the lifting denominator by one surviving entry per conjugate.
- 473–507. Unit coordinates yield the lifted family. Geometric conjugacy gives a single left translation aligning all scaled coordinate vectors.
- 508–539. Inverting a common denominator identifies the shifted points. A transfer composite equal to a nonzero multiple of a cohomological equivalence implies injectivity.
- 540–570. For a graph subfunctor containing every specified cone point, choose the normalization’s Galois closure and evaluate each conjugate above the same projection.
- 571–600. Transfer contributes the group order. Period algebra partitions reduce two density conditions to local lifts and comparisons near maximal ideals.
- 601–626. Local lifts establish image density. Proportional representatives give a left permutation on fibre pairs, with equality checked in Y and projective space.

## Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean | 1–952

- 1–34. The proposed route computes the weight-one symbol by the thickening’s unit extension, extracts an injective external factor and passes to projective space.
- 35–69. A point class starts with multiplicity one and forgets support. A unimodular singleton generates the unit ideal precisely through a unit.
- 70–99. The coordinate gives a map to units. Square-zero products of μ multiples make t ↦ 1 − μt multiplicative and natural.
- 100–128. Exactness on 1 − u identifies the kernel on units. Nilpotence ensures every lift of a projected unit remains invertible.
- 129–160. For the logarithmic form with aw = m, precomposition by its restriction defines a contraction cocycle on pairs.
- 161–196. First projection lifts the generic unit. Its naturality defect matches contraction because the projected lift is a and m equals aw.
- 197–228. Restriction commutes with the boundary extension. Composing the degree-one comparison with that boundary identifies the Hodge–Tate symbol as the restricted Yoneda product.
- 229–264. The line calculation starts by transporting the Teichmüller representative through Witt functoriality, giving [ε] = 1 + μ in the thickening.
- 265–293. Chart coverage descends to opens, so relative pair restriction follows by exactness. Cross multiplication identifies X = 0 on chart zero.
- 294–325. Chart one avoids the point over every field, hence vanishes in the relative quotient. The desired test class must match the chart-zero extension product.
- 326–358. Lift the multiplicity-one local symbol using bijective pair restriction. Forgetting support recovers the point class and injectivity on the chart proves comparison.
- 359–387. Localization carries Witt lifts naturally. The Teichmüller coordinate on the perfect disc evaluates opposite torus exponents to mutually inverse elements.
- 388–425. Both signed exponents lie in the kernel after lifting and projection, so twisting leaves the projected coordinate fixed without cancelling a potentially zero factor.
- 426–456. Naturality moves tensoring with the chosen unit past a cohomology class, recovering it after multiplication. The affine boundary product is named unitsExtClass.
- 457–490. Pulling the chart comparison through the coordinate section collapses its composite to the identity on the affine pair.
- 491–525. Replacing the affine pullback by a compatible projective lift reduces the Toda application to constructing that lift over the discs.
- 526–557. Projected disc coordinates map into opposite standard charts. Polynomial evaluation sends a unit into the punctured chart and induces the relative section.
- 558–586. Subtract infinity from the disc images. Inverse coordinates glue, twists act trivially, and chart one vanishes relatively, yielding the Toda lift.
- 587–616. For a flat-valued source N, tensor the Toda diagram by N and follow the tensor of x with coefficient multiplication.
- 617–646. Pullback equality transports the zero cup product. Gluing cokernel acyclicity enables Toda cancellation, and evaluation at the unit recovers x.
- 647–678. Forget support on the line’s relative test class to define η. The Teichmüller torus coordinate yields a unit-valued generator, killing the extra point.
- 679–716. Set up cancellation with the true disc origin and negative torus lift. The identity (1 − μ)(1 + μ) = 1 cancels the twist upstairs.
- 717–746. The origin evaluates to one, completing cup regularity for η. Equality of projective point classes reduces to testing global functions.
- 747–782. Two polynomial parametrizations glue by Laurent inversion, forcing the function values to be one constant. Evaluating at u₀ and zero compares the points.
- 783–815. The identity and constant map coincide at z. Their scaled Jacobian is scalar with determinant tᵈ, yielding the fixed point scaling law.
- 816–849. Comparing scales one and two forces off-weight vanishing in characteristic zero. Cross products classify local points in the line-product fibre.
- 850–882. The finite nonempty fibre gives a positive multiple of one cup class by equality of point classes. The induction compares vanishing under pullback.
- 883–915. Only weight d survives with coefficient ±n(d+1). Injective comparison and the free product isomorphism detect zero before restriction, then η regularity cancels the cup.
- 916–952. Pullback reduces successors to the preceding dimension. At zero a section forces η to vanish, contradicting regularity on the coefficient identity evaluated at one.

## Lib/Cohomology/PointClass/LinearIndependence.lean | 1–646

- 1–33. The goal concerns distinct point classes. An open projection graph should separate one class from finitely many others while retaining a nonzero projective pullback.
- 34–67. Transfer supplies the comparison without a trace calculation. A generic chart requires a field embedding and coordinates normalized by Λ₀.
- 68–100. The chosen point must satisfy the generic cone equations. In its reduced Noetherian chart a minimal prime below its evaluation kernel is an annihilator.
- 101–131. Localizing at γΛ₀ kills the minimal prime while preserving the residue map. Dividing coordinates by the now invertible Λ₀ normalizes them.
- 132–161. Scaling preserves normalization and kernel containment specializes the cone. Homogenizing a polynomial relation then setting X₀ = 1 proves affine algebraic independence.
- 162–190. Choose a polynomial controlling membership in the prescribed open and a relation for its value. Select q avoiding the relation’s constant term zero locus.
- 191–223. Homogenizing the relation by Λ₀ excludes vanishing of the controlling polynomial across the selected fibre. The next descent argument reads coordinates in an intermediate field.
- 224–255. Chart injectivity identifies the descended evaluation with κ. An étale projection chart must realize the normalized forms as coordinates and cover the chosen field fibre.
- 256–287. The chart embeds into a field, hence is a domain. Algebraic independence of the projected affine coordinates gives faithful polynomial scalar action.
- 288–319. Integral coordinates put the chart in the algebraic closure over S. Separability gives étaleness after localization, and comparing differential bases forces n = d.
- 320–355. Algebraicity selects the fibre inside the new chart. Constancy of global functions on the cone and injectivity after field extension identify point classes.
- 356–385. The coincidence formula expresses a reduced finite fibre pullback as a sum. A monic first projection permits chart lifting to its graph.
- 386–415. Invert a projected form nonzero at the specified field point to lift a chart. Separatedness represents coincidence of two maps by a kernel condition.
- 416–445. The sum of the open and coincidence ideals represents the required implication over fields. Cone specialization excludes points with another class.
- 446–475. Objectwise injectivity controls dual-number fibres, enabling the coincidence sum. Over an image point the unique lift reduces this to one class.
- 476–511. Empty fibres kill classes. If the common class of a reduced fibre vanished after comparison, pullback injectivity would contradict projective nonvanishing.
- 512–544. Separatedness descends along pointwise injections. To separate a selected class choose its component’s generic chart, an étale projection chart and Q.
- 545–577. Unit scaling makes graph projection monic. Remove the unwanted finite classes and the bad part over Q to obtain an open admitting the lifted chart.
- 578–611. Étale uniqueness fixes dual-number lifts in the fibre. Cone avoidance and rescaling verify the containment needed for injective normalization pullback.
- 612–646. Each fibre point pulls back the selected class, while excluded points have empty fibres. Applying the separating map to a proposed finite dependence contradicts nonvanishing.
