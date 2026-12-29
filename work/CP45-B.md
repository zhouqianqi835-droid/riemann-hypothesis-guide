## Lib/General/Geometry/DenseComplexPoints.lean | 1–431

- 1–34. Introduces reduced closures, equality on dense points, projective coordinate matching and arcs. Regularity means compatibility with ring maps on the specified open.
- 35–62. Full support of the pulled ideal forces vanishing on reduced X, yielding a lift through the closed immersion. A separating family combines density with reducedness.
- 63–94. Lifts each complex point to the vanishing subscheme of the closure. Radical ideals on affines prove reducedness. The embedding transfers density.
- 95–126. The closed image of a universally closed map contains the dense family if all points lift. Represents two regular rules by sections and tests their difference.
- 127–156. A nonzero difference would be invertible at a family point. For morphisms the closed equalizer is surjective, giving equality over a separated target.
- 157–189. Matching homogeneous coordinates identify maps at the family in projective space over S. Density gives factorization through the closed embedding. Cancellation recovers prescribed points and composition recovers the pulled bundle.
- 190–218. Polynomial extension preserves primality by the quotient kernel. Faithfully flat contraction gives minimality over a principal ideal and in finitely many variables height at most one.
- 219–249. Contracts along a finite renaming supporting a nonzero witness. Height forces equality there, so every constant from p belongs to the original prime. Introduces the valuation bound.
- 250–278. A denominator ideal is nonzero. Its radical contains the maximal ideal under the prime hypothesis, so a power of the inverse clears denominators. Transfers to the canonical valuation.
- 279–306. Multiplicative archimedeanity embeds the value group in nonnegative reals without changing the ring. Total divisibility provides a common divisor in the image of the maximal ideal.
- 307–336. Adjoins finitely many quotients and takes a minimal prime over the nonunit divisor. Dominating a localization by a valuation subring realizes a prescribed centre.
- 337–365. Adjoins a transcendence basis, realizes the extended prime as centre and localizes the valuation ring at a minimal prime above its extension.
- 366–398. Total order reduces the rank argument to contraction below q. Algebraicity gives a nonzero polynomial in the contraction, forcing equality with P and then minimality gives containment of q. Obtains the real valuation.
- 399–431. Finite density supplies a specialization to s. Factors the stalk map through a local valuation ring, applies the finite subalgebra and rank argument, then checks generic restriction and closed image via maximal ideals.

## Lib/General/Geometry/EtaleCharts.lean | 1–1061

- 1–31. Outlines ideal tests for opens and separation, finite torus charts, square-zero lifts and the class where a cohomology comparison is bijective.
- 32–64. Records the pointwise and Zariski local cover conventions, restriction and the literature pointers. Opens the functor definitions.
- 65–98. Hodge tests use a finite ordered basis. Affine space maps tuples by composition. The unimodular locus requires the entries to span the unit ideal.
- 99–130. Field loci test every map to a field. Avoidance excludes specified base points. Openness asks for a unit ideal after extension and separation for an equality ideal killed by the map.
- 131–166. Affine coverage and covering points encode factorization after restriction. Defines the diagonal complement and étale charts with injectivity on all algebras and open range.
- 167–201. Square-zero includes surjectivity. Chart membership gives a representing map and injectivity identifies its composites. One unit coordinate implies unimodularity.
- 202–234. Detects the unit ideal by testing maps into fields, using a maximal quotient for failure. Field membership therefore detects membership in opens.
- 235–263. Extracts an ideal element nonzero at the given field point whose invertibility suffices. A field condition failing exactly on an ideal’s zero locus yields an open.
- 264–294. Comaximality with a square-zero kernel implies the ideal is top, lifting open membership. Product ideals handle intersections and naturality handles preimages.
- 295–330. Restricting scalars retains the ideal. Base points commute with maps. Prime kernels detect a finite intersection of equality ideals, proving openness of avoidance.
- 331–365. Separation gives open diagonal complement. Distinct field points have unit equality ideal and remain distinct. Residue fields and basic opens convert field coverage to local coverage.
- 366–402. Chart coverage quantifies over field points. An atlas adds finiteness and separation. Previews the extra unit test for equality in étale coordinates.
- 403–438. Sums equality ideals for products. Localization represents making an element a unit. Field testing first in the chart and then in its open detects the smaller locus.
- 439–476. To promote a relative open, localizes twice around a field point. Multiplying the first denominator by a numerator of the second gives one basic open in the ambient functor.
- 477–505. Chart smoothness follows by composing with polynomial smoothness. Prescribed coordinates determine polynomial evaluation under an algebra map.
- 506–530. Over the polynomial ring formal smoothness lifts the point with chosen coordinate lifts. Formal unramifiedness proves uniqueness without noetherianity here.
- 531–568. Conversely finite type over a noetherian base supplies finite presentation. Applying the lifting hypothesis to square-zero quotients with variable images recovers bijectivity over the polynomial ring.
- 569–596. States the étale criterion and derives uniqueness of chart maps agreeing after reduction and on every coordinate. Introduces restriction to smaller affine opens.
- 597–622. Lifts first on the old chart. Square-zero invariance retains the new open, then chart injectivity factors the lift and cancels to show uniqueness.
- 623–658. Localization extensionality proves injectivity. The principal ideal of the evaluated function describes openness inside the chart. Membership is precisely invertibility.
- 659–690. Shrinks around a field point by inverting a function selected from the open. Introduces tensor inclusions and the unique map extending a pair.
- 691–718. Restriction to both factors and tensor descent identify the product locus with an intersection of preimages. Appends the two coordinate tuples.
- 719–747. Lifts each factor independently. Uniqueness on factors followed by tensor uniqueness proves étaleness and also detects equality of maps. Openness follows from the intersection.
- 748–774. Product membership is componentwise. Atlas coverage gives chart coverage, and products add dimensions by choosing one chart around each field point.
- 775–803. For intersections, separation provides the equality ideal on the tensor product. The quotient yields a diagonal pair and product injectivity detects equality after the surjection.
- 804–833. Diagonal maps kill the ideal and descend, identifying the open intersection as a restriction of the second chart. Formally étale base change transports the differential basis.
- 834–859. Writes the unramified diagonal element over the polynomial ring as a finite sum and uses those terms over k. Chart injectivity reduces point equality to equality of the two restrictions.
- 860–890. Equal maps give product one. Equal coordinates alone give polynomial linearity, allowing the balancing identity to be evaluated. Cancelling its unit multiplier proves equality. Monicity identifies a lifted range with a preimage.
- 891–918. Pulls charts back along a monomorphism when their universal point lifts. Shrinking into an open image first proves coverage for the source.
- 919–943. Charting demands local coverage and membership of the free abelian functor in every eligible closed class. Subtracting prescribed shifts from lifts proves shifted coordinates remain étale.
- 944–970. Within each chart with unit coordinates, restriction supplies unit coordinates on subcharts. Separatedness closes these under intersections for the finite union argument.
- 971–996. Refines a finite atlas using every subset of coordinate shifts, then inverts the product. Each factor divides this unit.
- 997–1028. Shifting exactly the vanishing coordinates retains every field point. The union has both charting properties. Introduces comparisons of Ext groups in all degrees.
- 1029–1061. Exact precomposition and dévissage make comparison bijectivity a closed class. Free abelianization defines the set version. A charted scheme supplies a charting subfunctor over the specified algebra.

## Lib/General/Geometry/GeometricPoints.lean | 1–498

- 1–32. Surveys geometric point tests, translation, integral fibres and separation on stalks and products. Lists the reducedness, finiteness and flatness hypotheses.
- 33–66. Distinguishes density from separation and records the divisibility convention. Jacobson density finds a closed point in a nonempty locally closed set, yielding a section over the algebraically closed field.
- 67–105. Recasts sections in the over category. A nonempty fibre supplies a lift. Openness of smooth maps and the lift in each neighbourhood give density above dense base points.
- 106–139. Translates of one nonempty open cover the group since any missed closed complement has a field point reached by translation. Source locality spreads the ring-map property.
- 140–171. Reads dimension from a standard smooth presentation, transfers it to spectra and composes with the open immersion of dimension zero. Sets up the abelian fibre test.
- 172–199. A chart meets the dense family. Its nonempty fibre open inherits dimension by a pasted pullback, which translation spreads to the whole fibre so the prescribed dimension applies.
- 200–229. Divisibility will recover connectedness. An étale algebra over a domain embeds by flatness into its fraction field base change, reduced by formal unramifiedness.
- 230–260. Smooth field base changes have reduced stalks by localization of étale polynomial charts. Properness and finite type give finitely many irreducible components for the abelian scheme.
- 261–293. Translation permutes components. Multiples by the kernel index fix the origin component. Surjectivity would otherwise provide a field point mapping outside it. Irreducibility with reducedness yields integrality.
- 294–325. Defines specialization to a geometric point satisfying a predicate. Flatness of the stalk spectrum follows from affine localization followed by open inclusion.
- 326–354. Local flat stalk maps are faithfully flat and injective. Near s, elements of a finite subset specialize to s by combining finitely many eventual implications.
- 355–384. Lifts are indexed by points with compatible stalk maps. The embedded base change has bijective stalk maps, hence is reduced. Finitely many base images allow specialization near each projected point.
- 385–418. Dense points with specializing images lift using the stalk specialization map. Applies regular function equality on the identity pullback to test stalk vanishing at the tautological point.
- 419–448. Bundles the factorization test. Generic stalks are fields, including below by flat injectivity. Testing one forces a complex map, hence characteristic zero.
- 449–473. Formal smoothness over the perfect field follows. The product test assumes a finite dense base family, separating points of B and dense points of corresponding A fibres with both maps flat locally of finite type.
- 474–498. Takes the smooth locus of A. Flat base change preserves schematic dominance from that locus and its source is reduced over B. The open projection and images of dense fibre points give product density.

## Lib/General/Geometry/LineBundles.lean | 1–1001

- 1–33. Presents line bundles by pointwise cocycles, with descent of functions, sections and frames and an additive Picard group.
- 34–65. Defines the contravariant spectrum map, landing in an open and arbitrary point functions. Landing in an intersection means landing in both.
- 66–94. Landing is stable under precomposition. Regular functions commute with ring maps on the open. Evaluates sections by pullback and sets their values to zero elsewhere.
- 95–124. A bundle consists of covering opens and regular transitions satisfying normalization and the triple cocycle identity on the relevant overlaps.
- 125–157. Pulls functions back by composition. Base scalars act through each point. Pullback takes inverse images of charts, the trivial bundle uses one chart and duality swaps transition indices.
- 158–190. Tensor products intersect covers and multiply transitions. Sections transform by gᵢⱼ and frames have unit values. Isomorphism uses a frame of the difference bundle. H0 requires zero outside each chart.
- 191–222. Verifies submodule closure with pointwise scalars and restates membership. Introduces gluing and the extension test along a quasi-compact schematically dominant map.
- 223–252. Landing is monotone. For local rings the image of the closed point decides it, so any such point lies in some trivializing chart.
- 253–282. Identifies landing in affine open immersions with factorization. Handles finite intersections and builds covers by pullback or pairwise intersections.
- 283–314. Affine refinement proves equality of morphisms tested on points landing in cover members. States gluing for compatible rules over varying rings and chart indices.
- 315–341. Converts affine maps into ring maps, tests overlap compatibility via fibre products and glues on a refinement. Pulling that cover back verifies the rule at every eligible point.
- 342–370. Stalk spectra detect inclusion of opens. Extremality forces the image immersion of a quasi-compact effective epimorphism to be an isomorphism. Records evaluation inside and outside the open.
- 371–401. Composition of section maps proves the pullback evaluation law and regularity. Restriction is pullback along identity. Stalk spectra land in opens containing the centre.
- 402–436. Reconstructs an affine point from evaluation, hence all section values detect equality. Evaluation recovers the defining ring map on an affine and the germ on a stalk.
- 437–470. A basic open pulls back to the basic open of the value, detecting units. Checks evaluation under global pullback, the affine global sections isomorphism and inclusion of an open.
- 471–498. For fpqc descent, glues maps from the preimage of U to the affine line. Regularity and same-image compatibility give naturality on its free generator.
- 499–523. Tests agreement over U on intersections of pulled covers. Descends the morphism via effective epimorphism and evaluates the pulled variable after factoring the test point through U.
- 524–549. Identity descent represents every regular point function by a section. Pullback, shrinking the domain and multiplication preserve regularity where defined.
- 550–581. On a quasi-compact schematically dominant map, equality on a cover gives equal pulled germs, hence equal sections by injectivity. Specializes to bundle covers.
- 582–610. Introduces descent and Picard operations. Applying the cocycle round a pair of indices identifies reciprocal transition factors.
- 611–641. Transitions are units and pullback respects identity and composition. States normalized descent of a section multiplied by a fibre-compatible section of the pulled difference bundle.
- 642–678. Reciprocal factors cancel in products on overlaps. Fibre agreement lets each product descend. Checks the remaining transition identity upstairs by schematic dominance and gets zero outside via ofSection.
- 679–703. Representing the descended section locally makes its unit locus a basic open. Products of units cover upstairs, then surjectivity gives the frame property downstairs.
- 704–739. Combines section descent and the frame test. Specializes by multiplying with the constant frame of the trivial bundle to descend a fibre-compatible frame.
- 740–771. Transitions themselves frame the tensor with the dual, proving reflexivity. Identity descent transports frames across isomorphism. Pullback preserves sections and frames.
- 772–803. Unit cancellation gives naturality and the dual transition identity for inverse frames. Products of frames transform using both transition factors and remain units.
- 804–831. Restricts frames along cover refinements preserving overlap transitions. Rearranging four indices makes tensor products compatible with isomorphism.
- 832–860. Multiplying a section by the inverse frame gives agreeing regular quotients. Identity descent glues these to a global function and cancellation recovers the section.
- 861–890. Inversion, tensor compatibility and transport of frames give symmetry and transitivity. Pic quotients all indexed bundles by isomorphism, which exactly detects class equality.
- 891–919. A compatible refinement preserves the class via the restricted self-isomorphism frame. Reindexing proves associativity, commutativity and neutrality up to class equality.
- 920–945. The self-isomorphism frame proves cancellation with the dual. Tensor, dual and the trivial class descend to addition, negation and zero. Quotient induction gives the commutative group laws.
- 946–972. Every class has a representative. A zero-class bundle inherits the trivial frame. Pullback preserves the equivalence via frames and is additive on representatives.
- 973–1001. Checks composition and identity by representatives. On a local spectrum the identity lands in one chart, making it the whole space and forcing the class to vanish.

## Lib/General/Geometry/PointsOfProperSchemes.lean | 1–550

- 1–34. Separates the closed-ideal test, proper point functors, comparable-ring coverage and smooth atlases from the final descent of an additive map along a relation.
- 35–67. Records idempotent divisibility, openness, finite chart coverage and additivity. Sends an algebra map contravariantly to a morphism over the base spectrum.
- 68–105. Checks identities and composition. Full faithfulness gives bijectivity on maps. Quotient lifting and spectrum faithfulness equate annihilating an ideal with factorization.
- 106–138. Pulls the closed immersion back to a quotient spectrum. Local finite presentation makes the kernel finitely generated. The two pullback projections translate the factorization test.
- 139–168. Properness gives a finite affine open cover. Proposes its affine coproduct as universal source for comparable-ring points and seeks subordinate clopen pieces.
- 169–199. At a maximal ideal above each prime, comparability supplies a divisible idempotent refining a basic open. Disjointifies a finite subcover and glues lifts by coproduct descent.
- 200–238. The closed diagonal cuts equality out by an ideal. A base map landing in a valuation ring gives a valuative square. Properness extends the point and comparable-ring coverage factors it.
- 239–276. Returns to points on k-algebras. The zero locus of the ideal defining the complement pulls back to the empty set exactly for a unit extended ideal.
- 277–309. Applies this criterion to a natural landing condition. Records the base compatibility, underlying-map equality test and action of algebra maps on points.
- 310–338. Commutation over k upgrades a ring map to an algebra map. The equality ideal of the underlying points proves functor separation. Sets up smooth coordinates.
- 339–365. Composes a standard smooth presentation with the étale base open, preserving dimension. Images of variables give étale coordinates on an affine neighbourhood.
- 366–392. Uses a natural lift to the base change with both projections prescribed. The chosen open immersion projects to the universal chart point and is recovered by lifting.
- 393–419. Factorization through the open immersion gives a k-algebra map. Monicity and spectrum faithfulness give injectivity. The landing criterion proves openness. States the proper smooth atlas result.
- 420–446. Constructs the natural lift by pullback and verifies it on projections. Compactness gives finitely many neighbourhoods. Testing the closed point proves coverage for field values.
- 447–478. Applies comparable-ring factorization to the base change. The second projection gives algebra linearity and the first recovers the required point from a single affine.
- 479–513. Descent assumes a relation stable under pullback and subtraction, a kernel condition for f and totality on an fpqc cover. Related points define a sieve.
- 514–550. The sieve covers canonically. Subtraction forces equal f-values, hence compatibility and Yoneda gluing. Tests additivity on intersecting covers for the sum and second projection, recovering the first by subtraction.

## Lib/General/Geometry/ProjectiveSpace.lean | 1–866

- 1–32. Introduces projective space over the integers, finite linear systems and proper chartwise point separation. Previews closed immersions, Segre products and nonzero powers.
- 33–64. Reviews regular functions, sections and landing. Starts the homogeneous evaluation scaling identity with the graded algebra instance.
- 65–98. Monomial degree gives the scaling exponent. Defines Proj and each chart ratio as a degree-zero fraction, section and zero-extended point function.
- 99–127. Multiplication in point localizations proves the fraction identity after restriction. Evaluation on the intersection gives the ratio identity without assuming membership in the third chart.
- 128–163. Variables generate the graded ring, giving the hyperplane cover. Affineness and the numerator test at homogeneous primes prove the unit criterion for moving charts.
- 164–193. Homogeneous coordinates specify landing by unit entries and determine normalized ratios. Tensor charts require both factors. Begins the stronger linear-system conditions.
- 194–225. Requires regularity across a whole source chart, zero outside and homogeneous transition rows. The hyperplane bundle satisfies these by ratio multiplication. A mixed transition identity produces reciprocal units.
- 226–254. The units force covers to agree, and normalization or vanishing gives equality of functions. Each transition column is a section. Pullback retains a linear system.
- 255–279. Coordinate products give tensor coordinates by the product unit test and inverse formula. Outside a tensor chart at least one factor vanishes. This proves tensor stability.
- 280–308. Coordinates pull back directly and survive common unit scaling. With one unit entry, arbitrary ring maps preserve coordinates through the regular normalized row.
- 309–341. Local-ring points have a nonzero entry. For a vector with one unit, evaluation extends to localization and restricts to degree zero, prescribing the values of chart sections.
- 342–371. Constructs a point over a given base point via the affine chart and scales back by the unit. Defines embedding by properness plus separation of chart points over the base.
- 372–397. A common coordinate vector and one chart force both points into that chart with equal ratios. Base change retains separation by the pullback projections.
- 398–427. Clearing the denominator via homogeneity proves that coordinate fractions generate degree zero. Surjective evaluation then makes agreement on ratios determine section ring maps.
- 428–457. Finite coordinates give properness through the degree-zero base. Affine evaluation detects equality from ratios, then base change embeds projective space over S.
- 458–490. On a paired cover with a designated unit section in each chart, chooses local projective points. Across ring maps and overlaps the vectors differ by the transition unit.
- 491–523. Embedding uniqueness and scaling give compatibility and gluing. Builds the paired cover from basic opens, testing nonvanishing on residue fields upstairs and using surjectivity.
- 524–554. Sections giving another bundle’s homogeneous coordinates frame the difference bundle by the ratio formula. This gives class equality. States the finite section construction.
- 555–583. Glues on unit opens. Testing on that cover shows that landing in a target chart forces the corresponding section to be a unit. Hence coordinates hold throughout each source chart and give the class identity.
- 584–612. Transition columns have no common zero by self-normalization. The mixed transition identity upgrades class agreement to literal equality of the pullback. Packages finite embeddings.
- 613–647. An embedding supplies properness. Equality of pulled bundles and agreement over the base force morphism equality by chartwise testing on ring-valued points.
- 648–672. Closed immersion preserves embedding by cancellation. For a tower, diagonal indices recover the individual factors from Segre coordinates. Separating the base first allows separation upstairs.
- 673–703. For finite coordinates the associated map is monic by pullback equality and proper by its composite and separated projection, hence closed. States the affine chart presentation.
- 704–733. An affine chart pulls back through the affine projection and closed immersion. Evaluates polynomials at the tautological ratios. The generic vector normalized at i specializes to the embedded tautological point.
- 734–765. Lifts chart sections through the closed immersion, then evaluates at the generic vector to prove surjectivity. Affine factorization and regularity yield the evaluation law. Introduces products.
- 766–797. Products use the common refinement even for partial products of transitions. Powers use tuples. Induction with compatible refinements identifies the Picard class with the finite sum.
- 798–824. Full products of linear systems have regular rows, vanish outside the intersection and satisfy the coordinate identities by factorwise units and multiplication.
- 825–866. Pullback commutes with products. Updating one index isolates a factor, so joint separation on a proper source gives the Segre embedding. Power classes scale, and nonzero powers use a nonempty family of identity maps.

## Lib/General/Geometry/SerreTheorem.lean | 1–409

- 1–39. Introduces absolute Frobenius, eventual surjectivity for sections after noetherian base change, proper products and finite embeddings. Recalls coordinate sections and form spans.
- 40–80. A map to a characteristic-l field spectrum forces l to vanish in the test ring. Frobenius powers commute with ring maps, so pointwise twists glue to an endomorphism.
- 81–107. Chooses the underlying scheme endomorphism. Point testing proves naturality and residue fields show it fixes every topological point. States its class action.
- 108–140. Compares constant tuples in the tensor power with Frobenius pullback. Unmoved opens and regular transition rows give the scaled class. Multiplying by a coordinate raises form degree.
- 141–175. Encodes homogeneous evaluations as coefficients after scaling by a variable. Defines ideals controlling coordinate multiples and lower degree membership. A coefficient shift verifies ideal closure.
- 176–204. Noetherian stabilization of the increasing ideals lowers the degree of a representative obtained from the coordinate one. Uses the resulting uniform threshold to start saturation by powers.
- 205–238. Well-founded induction lowers one exponent while multiplying by that coordinate, retaining all other conditions. Power transitions are products. States the overlap estimate for a section.
- 239–263. Expresses the section in chart j by a polynomial. Transition to chart i contributes the mth power. Homogenizing to m plus total degree clears the extra factor.
- 264–293. Quasi-compact schematic dominance detects section vanishing in one chart by regularity and gluing. States eventual spanning for finite embeddings of integral schemes over fields after noetherian base change.
- 294–319. Flat base change of the generic point retains schematic dominance. Its affine test ring carries the induced base algebra. A chart survives and each coordinate is the image of a field value.
- 320–349. Evaluation is injective and tuple sections evaluate to monomials. Saturation applies since each original generic coordinate is zero or becomes a unit, allowing the overlap estimate.
- 350–379. Finite products of proper schemes are proper via the product preserved by the forgetful functor. Introduces composition of projective embeddings.
- 380–409. Segre products embed composites. For a closed immersion into a finite fibre product, choose each embedding, use joint separation by projections and restrict the resulting embedding.

## Lib/General/Geometry/SmoothnessCriterion.lean | 1–462

- 1–32. Previews the arc criterion. A tangent bound selects d functions, an immersive family will supply dominance and normality will allow étaleness. Begins with standard étale quotients.
- 33–62. Over an integrally closed domain the minimal polynomial divides the defining polynomial. The derivative makes the cofactor a unit in V. Clearing denominators shows it annihilates the kernel, so localization restores étaleness.
- 63–92. Differentials span after base change. Selects an independent subfamily and pads it to d using the finite rank bound. Introduces unramifiedness from spanning.
- 93–117. At a support prime the relative differential fibre would remain nonzero over k. Its surjective projection is zero on spanning differentials from A. Induction proves normality for finite polynomial rings.
- 118–149. The polynomial differential basis gives dimension d. Composing with standard smoothness of dimension zero adds dimensions. Applies the normal quotient localization when polynomial evaluation into V is injective.
- 150–175. Monicity reduces test point equality to ring maps. States the deformation condition using all modules and constant base, then tests it on the dual of the cotangent space.
- 176–209. Constructs the first-order map from the Leibniz identity. A constant tested direction annihilates all spanning differentials. Formal unramifiedness separately identifies a square-zero lift with its constant reduction when constant on the base.
- 210–244. The directional jet lands in the localization. Vanishing derivatives kill its infinitesimal part on A, so formal unramifiedness makes it constant everywhere and immersion forces zero direction.
- 245–272. Strict differentiability with surjective derivative transfers local polynomial vanishing to global vanishing. Polynomial extensionality and injectivity on coefficients conclude. Introduces analytic coordinates on the chart.
- 273–298. Chain rule and the jet lemma prove derivative injectivity, hence surjectivity in equal dimension. Vanishing passes to specializations within an open by the basic open unit criterion.
- 299–328. Evaluating polynomial sections near the parameter uses one coefficient map because every point lies over the same base map. Sets up the specialization hypothesis to propagate a single vanishing.
- 329–357. Holomorphy retains the chart nearby and gives analytic coordinate functions. Specialization spreads vanishing and the submersion result detects the zero polynomial. States the smooth-open lifting step.
- 358–389. Localization at a unit factors the arc through an open immersion. Transfers smoothness to its image. Specifies the main criterion with a normal domain, local residue map, common embedding, immersion and nearby specializations.
- 390–425. Applies the tangent bound to the closed point in an affine chart containing the arc. Finite type and the cotangent estimate supply d spanning differentials and the polynomial algebra.
- 426–462. Unramifiedness gives a localized quotient of a standard étale algebra. Locality makes f a unit along the arc. Specialization and immersion force polynomial injectivity into V. Normality allows another localization giving a smooth open of dimension d.
