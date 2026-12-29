## Lib/General/Geometry/DenseComplexPoints.lean | 1–431

- 1–34. Density on a reduced scheme tests functions and maps. The overview separates coordinate reconstruction from the finite family needed for arcs.
- 35–62. A dense preimage forces full support of the pulled ideal. Reducedness kills it and the kernel inequality gives the lift. Separation of a family adds reducedness to density.
- 63–91. Take the vanishing ideal of the closure. Each field point lifts, radicality on affine charts gives reducedness and the embedding reflects density.
- 92–120. A universally closed map lifting the family has closed image containing a dense set. Function comparison allows arbitrary test rings inside an open.
- 121–150. A nonzero section difference would be invertible at some family point. For maps over S, separatedness makes the equalizer closed and its surjectivity allows dominant cancellation.
- 151–184. Common finite coordinates identify the composites into projective space over S. Lift the system through the closed embedding by density, cancel the embedding and compose bundle pulls.
- 185–216. The polynomial extension of a prime is a kernel over a domain. Faithfully flat contraction preserves minimality over a principal ideal, giving the finite variable height bound.
- 217–243. Rename a nonzero witness into finitely many variables. Coefficients give containment of the contracted prime, height forces equality and constants transfer it back.
- 244–268. A denominator ideal is nonzero. If every nonzero prime contains the maximal ideal, a power of the inverse of any element valued above one clears the denominator.
- 269–298. Transfer the power bound to the canonical valuation by equivalence and surjectivity. The rank criterion embeds its values into nonnegative reals preserving the valuation ring.
- 299–330. Total divisibility produces a common divisor from the maximal ideal. Adjoin finitely many quotients and take a minimal prime over the nonunit. Domination of a localization supplies a prescribed centre.
- 331–360. Locality computes contraction. Adjoin a transcendence basis, centre a valuation at the extended prime and localize at a minimal prime over its image.
- 361–389. Total order reduces to contraction below q. Algebraicity supplies a nonzero polynomial multiple, forcing equality downstairs and then minimality upstairs. The real valuation retains the required inclusion.
- 390–431. Finiteness turns closure into an individual specialization. Factor the stalk map through a valuation ring, principalize and choose a real valuation. Composition recovers the selected point and locality sends the closed point to s.

## Lib/General/Geometry/EtaleCharts.lean | 1–1061

- 1–32. The atlas route leads from affine charts on field points to finite torus pieces. A separate comparison argument uses closure under short exact sequences.
- 33–64. Whiskering changes test objects and local fullness allows inverting an element outside a maximal ideal. The field tests include avoiding points and the diagonal.
- 65–98. Hodge tests include a finite ordered basis. Affine coordinates transform entrywise and extension preserves generation of the unit ideal.
- 99–130. Field loci quantify over all maps to fields. Opens require an ideal becoming the unit ideal, while separatedness expresses equality by killing an ideal.
- 131–166. A single affine can cover after restriction, and covering points factor maps in the test category. Étale charts require polynomial étaleness, pointwise injectivity and open image.
- 167–201. Square-zero includes surjectivity. Chart maps are monic and membership gives a representing map determined by its point. One unit coordinate suffices for unimodularity.
- 202–234. Maximal quotients detect proper ideals, so field tests detect open membership by applying the ideal criterion at the identity.
- 235–263. Choose a member of the ideal surviving in the field for a basic neighborhood. Conversely an ideal detecting failure on fields defines an open by composition.
- 264–294. Comaximality with a square-zero kernel forces the unit ideal. Products represent intersections and naturality transports open tests to preimages.
- 295–330. Restriction of scalars reuses the ideal. Structure points commute with base maps. Prime kernels detect a member of a finite intersection of equality ideals, proving avoidance open.
- 331–365. The diagonal equality ideal makes its complement open. Over a field inequality survives extension. A residue field cover yields Zariski local fullness after restriction.
- 366–400. Chart coverage asks for charts at field points. An atlas adds separatedness and a finite list. The coordinate comparison will require an additional unit test.
- 401–429. Sum the component ideals for separated products. Localization factors precisely maps inverting the denominator. Identity gives the chart point.
- 430–458. Test an internally open part of a chart on fields twice. To exhibit global openness span the elements forcing membership after inversion, first localizing into the chart.
- 459–489. Clear a second denominator by taking its numerator times the first denominator. Inverting this product recovers both unit conditions. Polynomial evaluation defines the coordinate algebra.
- 490–515. Smoothness follows by composition through the polynomial algebra. Evaluation respects prescribed images and the forward square-zero lifting claim drops Noetherianity.
- 516–544. Prescribed coordinates give polynomial algebra maps. Formal smoothness lifts and formal unramifiedness ensures uniqueness. The converse obtains finite presentation over the Noetherian polynomial ring.
- 545–579. Lift through each square-zero quotient with variable images prescribed. Variable agreement makes the lift polynomial linear and uniqueness survives restriction of scalars, proving the criterion.
- 580–609. Chart maps agreeing after quotient and on coordinates coincide. Restriction to a finite type open affine starts by lifting the composite in the old chart.
- 610–646. Open membership survives the thickening and chart injectivity gives unique factorization. Away charts use localization extensionality and the principal ideal of the denominator.
- 647–673. Chart injectivity identifies membership after localization with invertibility. At a field point shrink into any given open by inverting a surviving function.
- 674–710. Tensor inclusions give a unique common extension of a pair of maps. Restricting and recombining them identifies the product image with the two pulled chart conditions.
- 711–747. Append coordinates and lift each block. Tensor uniqueness proves uniqueness and injectivity, and intersecting projection preimages gives openness.
- 748–774. Product membership is componentwise. An atlas supplies chart coverage, which passes to products with summed dimensions.
- 775–803. For separated X quotient the product ring by the equality ideal. Both points coincide there, and product injectivity plus quotient surjectivity proves injectivity.
- 804–833. Diagonal pairs factor through that quotient, giving the intersection chart by restriction of the second chart. Étale base change transfers a polynomial differential basis.
- 834–863. Write the unramified element as a finite tensor sum. Chart equality means equal restrictions and then the sum evaluates to one.
- 864–890. Coordinate agreement makes both restrictions polynomial linear. Apply their product to the balancing identity and cancel the unit. A mono identifies a lifted point image with the locus preimage.
- 891–915. A lifted chart keeps coordinates and pulls back openness. Shrinking into an open mono gives field coverage upstairs.
- 916–942. Charting combines local fullness with a closed class test on free abelian functors for unit coordinate charts. Subtract the shift before lifting to preserve étaleness.
- 943–970. Restrict unit coordinates to charts inside a chosen patch, transfer by the range isomorphism and apply the finite union result using intersection closure.
- 971–995. Refine the finite atlas by every subset of coordinate shifts. Inverting each shifted product makes all its factors units.
- 996–1022. At a field point shift precisely the zeros. This proves local fullness for the union, whose free abelian functor passes the closed class test. Comparison concerns all Ext degrees.
- 1023–1061. Exact precomposition and imported dévissage provide closure for bijective comparisons. Set functors use free abelian groups. Charted schemes require existence of a charting subfunctor on algebra points.

## Lib/General/Geometry/GeometricPoints.lean | 1–498

- 1–32. The roadmap distinguishes rational witnesses on locally closed sets, translation on groups, and separating points after passing to stalks or products.
- 33–66. Over an algebraically closed field local finite type gives a Jacobson space. Choose a closed point in the set and use its associated section.
- 67–95. Recast a section in the over category. A nonempty fibre gives a section and hence a point over the prescribed map. Fibre density is posed for smooth maps.
- 96–124. Openness pulls back density and each neighborhood over a selected point supplies a complex lift. Choose a rational point of a nonempty group open for translation.
- 125–159. A point in a missed closed complement would be reached by translating by the difference. Apply source locality. Standard smooth presentations give dimensions and the target open adds zero.
- 160–195. Density hits each standard chart. The selected fibre meets it, a pasted pullback preserves its dimension and translation spreads that dimension to the fibre, triggering the uniqueness hypothesis.
- 196–229. The integrality argument uses divisibility. Flatness embeds an étale algebra over a domain into its unramified extension over the fraction field, giving reducedness.
- 230–255. After field base change, standard smooth charts are étale over polynomial domains. Reducedness localizes to stalks. This supplies reducedness for the abelian scheme.
- 256–289. Translation acts on finitely many components. Multiplication by the kernel index preserves the component through zero by translation. Surjectivity and a rational point in the preimage of any complement force irreducibility.
- 290–323. Specialization to a geometric point includes a predicate on the map. The stalk spectrum map is flat by factoring through affine localization and an open immersion.
- 324–354. Local flat stalk maps are faithfully flat and injective. Finiteness allows simultaneous exclusion near s of points failing to specialize to s.
- 355–385. Index lifts by a point and compatible stalk map. Projection embeds and its stalk maps are bijective, giving reducedness. Nearby family images specialize to s by finiteness.
- 386–418. Frequent points lift using specialization of stalks. For the identity base change compare a stalk element with zero as regular functions and evaluate on the inverse projection.
- 419–448. Bundle the factorization test. Generic stalks upstairs are fields and flat local injectivity gives field stalks downstairs. Testing one yields a map to the complex numbers.
- 449–473. Characteristic zero and essential finite type give formal smoothness at generic points. Product separation assumes flatness on both sides, a finite dense base family, separation on B and fibre density on A.
- 474–498. The smooth open is schematically dominant and stays so after flat pullback, giving reducedness. Openness over B and the maps of selected fibres transfer density to paired points.

## Lib/General/Geometry/LineBundles.lean | 1–1001

- 1–33. The line bundle model uses ring points, natural functions, cocycles and frames. The roadmap includes fpqc descent and the additive Picard group.
- 34–65. Spec reverses ring maps. Landing requires the entire inverse image to be top. Raw functions have no compatibility. Intersection landing splits into both tests.
- 66–94. Regularity asks for naturality on the open. Sections evaluate by pullback to the affine test and the associated point function extends by zero.
- 95–119. A bundle records an open cover and transition functions with regularity on overlaps, diagonal value one and multiplicative composition on triple overlaps.
- 120–151. Point functions pull back by precomposing inputs. Base scalars evaluate through the structure map. Pull back the cover and transitions together. The trivial bundle uses one patch.
- 152–182. Duality reverses indices and tensoring multiplies transitions on intersections. Sections obey sᵢ = gᵢⱼ sⱼ, frames have unit values and a frame of the quotient witnesses isomorphism.
- 183–211. Global sections in H0 also vanish off each chart. Addition, zero and scalar multiplication through the point ring preserve these conditions.
- 212–245. Begin the gluing and descent tools. Landing is monotone and over a local ring it suffices to check the closed point, giving a single patch of any cover.
- 246–277. Bundle charts cover local points. Landing in an affine open immersion image amounts to ring map factorization by the immersion lift. Finite intersections and cover preimages behave componentwise.
- 278–302. Pairwise intersections give a cover. Affine refinement shows equality of morphisms on test points in cover members suffices, including the top and bundle covers.
- 303–341. Compatibility under ring maps and chart changes yields agreement on fibre products via affine point tests. Glue on an affine refinement and compare after pulling the cover back.
- 342–370. Stalk points test open inclusion. The image immersion of a quasi-compact effective epimorphism is an isomorphism by extremality. Evaluation branches on landing.
- 371–401. Composition of section maps gives evaluation under pullback and naturality. Restriction is identity pullback. Stalk points land wherever their centres do.
- 402–436. On affine opens evaluation reconstructs a test point and recovers a presenting ring map by cancellation. Evaluation at the stalk spectrum is the germ.
- 437–470. The inverse image of a basic open is all precisely for a unit value. Global pullback, affine elements and sections on the open scheme have matching evaluations.
- 471–498. For fpqc descent turn local functions into maps to the free ring affine line on the inverse image of U. Regularity and fibre agreement verify gluing on its generator.
- 499–523. Compare on intersections over equal base images. Effective epimorphism descent gives a map from U. Pull back the variable and use a lift to the fibre product to recover values.
- 524–553. Identity descent realizes regular functions by sections. Pullback, restriction and multiplication preserve regularity on the appropriate opens. Comparison allows quasi-compact schematic dominance.
- 554–585. Compare pulled sections on stalks, choosing a patch at each stalk point. Equality of germs and injectivity on sections imply equality downstairs. Specialize to a bundle cover.
- 586–616. Begin Picard and section descent. The cocycle evaluated with repeated endpoint gives reciprocal transitions and hence units on the overlap.
- 617–646. Pullback respects composition and identity. Descend products of a fibre-compatible pulled quotient section and a section of L by fixing the M chart and varying the L chart.
- 647–678. Opposite L transitions cancel and fibre agreement identifies the products. Schematic dominance checks the remaining M transition law upstairs. Extension by zero normalizes the result.
- 679–703. For a descended section surjectivity suffices to reflect the frame condition. Compare the preimages of each chart and the basic open of its local section using the product of units.
- 704–739. Combine normalized product descent with frame reflection. For descent of a fibre-compatible frame take the second bundle trivial and multiply by one.
- 740–771. The transitions themselves frame the product with the dual by two cocycle identities. Identity descent transfers frames along isomorphism. Sections and frames pull back.
- 772–803. Cancel unit values to prove regularity and the reversed transition law for inverse frames. Multiplying frames uses componentwise regularity and rearranged products.
- 804–831. Restrict a frame by a cover refinement with matching transitions on overlaps. Permuting the middle indices transfers products of isomorphism frames.
- 832–866. The local section divided by a frame glues to a global scalar by reciprocal transitions. A dual frame and tensor compatibility yield symmetry of isomorphism.
- 867–899. Transitivity transfers a frame across tensoring. Pic is the quotient over all indexed bundles. The refinement criterion here asks for equality on the first patch.
- 900–926. Restrict the reflexivity frame on its second index. Reindexings prove associativity, commutativity and neutrality. Restrict a reflexivity frame again to prove the inverse law.
- 927–960. Tensor and dual descend to addition and negation. Quotient induction gives the commutative group laws. Each class has a representative and zero class yields a frame.
- 961–1001. Pullback of frames makes Pic pullback well defined, additive and contravariant on representatives. On a local spectrum one patch contains the identity point and the single-chart refinement is trivial.

## Lib/General/Geometry/PointsOfProperSchemes.lean | 1–550

- 1–33. Proper schemes supply equality ideals and one affine for comparable test rings. Smooth base change yields an atlas. A separate construction descends a relation to a homomorphism.
- 34–62. Comparability permits splitting divisibility by idempotents. The preliminary vocabulary includes ideals for open conditions, uniform dimension charts and additivity on all points.
- 63–90. Relative Spec reverses composition and preserves identities. Full faithfulness on opposite algebras gives the bijection of maps.
- 91–117. Killing an ideal is equivalent to factoring the spectrum map through the quotient, by the quotient lift and faithfulness. A closed immersion poses the corresponding universal test.
- 118–146. Pull back the immersion to an affine quotient. Local finite presentation gives finite generation of its kernel. The pullback projections and lift transfer the equivalence.
- 147–178. Use the affine coproduct of a finite affine open cover. At a maximal ideal over each prime, comparability produces an idempotent divisible by a suitable basic open generator.
- 179–205. Disjoint a finite clopen refinement, lift its pieces into the affine cover and glue by the coproduct property. The resulting factorization is used for valuation tests.
- 206–238. The closed diagonal supplies equality ideals. Restrict the base ring map into the valuation ring and use valuative existence, then factor the extension by comparability.
- 239–268. Pass to k-algebra points. For an open in an affine spectrum choose an ideal defining its closed complement.
- 269–295. Emptiness of the pulled zero locus means the extended ideal is top. Naturality gives the same ideal test for a point condition expressed by landing in an open.
- 296–328. The structure composite gives points on the base change and underlying maps detect equality. Recover algebra maps from commuting spectra. Apply the proper diagonal condition to obtain separatedness.
- 329–357. Compose a standard smooth chart with the étale base open of dimension zero. Images of polynomial variables give the required d étale coordinates.
- 358–385. Assume a natural lift to the base change compatible with both projections. Choose an affine open immersion with étale coordinates through the chosen point.
- 386–412. Project the immersion to obtain the chart point. Factorization through it recovers algebra maps, monicity gives injectivity and landing identifies its open image.
- 413–444. Build the natural lift by the pullback property. Properness provides compactness for a finite subcover. Membership of the closed point suffices over each field.
- 445–478. Apply affine factorization to the base change for comparable test rings. The second projection makes the factor map k-linear and the first recovers the original point.
- 479–510. The relation descent problem assumes pullback and subtraction stability, annihilation over zero and related lifts on an fpqc cover. Seek an additive map realizing every related value.
- 511–550. Related points define a covering sieve. Subtracting witnesses gives independence, so Yoneda sheaf gluing gives F. Test additivity on the common refinement for the sum and second projection and subtract to recover the first.

## Lib/General/Geometry/ProjectiveSpace.lean | 1–866

- 1–32. The roadmap derives maps and closed immersions from finite systems and gives product and positive power constructions. Point separation is within one chart over a common base image.
- 33–71. After recalling ring point conventions, extract the scaling factor of a homogeneous evaluation from the common total degree of its supported monomials.
- 72–98. Proj uses the graded integer polynomial ring. A degree-zero localized fraction becomes a chart section and then a point function extended by zero.
- 99–127. Compute restricted section products as fractions in each localization. Evaluating those restrictions gives the ratio identity when the two denominator charts contain the point.
- 128–163. The variables generate the cover for O(1) with affine charts. A unit ratio excludes the numerator from each homogeneous prime in the image, giving the other chart.
- 164–188. Homogeneous coordinates require landing exactly at unit entries and matching ratios from any such entry. Tensor chart membership splits into two tests.
- 189–213. Linear systems require regularity across each whole first chart, zero outside and coordinate rows on it. The standard ratios satisfy this by the unit test and multiplication.
- 214–248. A mixed transition formula exhibits reciprocal units, giving equality of covers and then functions including outside. Each column is a section by the row ratio identity.
- 249–279. Systems pull back. Tensor coordinates multiply because product units split and inverse factors rearrange. Failure of either chart makes the product transition vanish.
- 280–308. Coordinate pullback is definitional and unit rescaling preserves ratios. Given one unit entry in a linear system, ring maps transport the coordinates via that regular row.
- 309–341. A local point has a nonzero entry. Evaluation at a vector with unit entry extends to localization and restricts to a chart ring map computing its ratios.
- 342–370. Scale the resulting affine point coordinates back and pair with any requested base point. Embeddings combine a linear system, properness and chartwise separation of ring points.
- 371–395. A common coordinate vector transfers a chosen chart and identifies its ratios. Base change preserves properness and separation follows by the two projections.
- 396–427. Homogeneous scaling clears the common denominator to generate the degree-zero chart ring by ratios. Agreement on them identifies ring maps by surjectivity.
- 428–457. Finite coordinates make Proj proper over the degree-zero spectrum with finite map to the integers. Chart evaluation determines points, giving the projective embedding by base change.
- 458–488. For finite sections and a cover specifying unit entries choose local projective points over X. On changed test rings regularity and the section laws express new coordinates by unit scaling.
- 489–523. Separation glues those points. Represent each local function by a section and take its basic open. Nonvanishing on residue fields upstairs plus surjectivity gives a cover downstairs.
- 524–548. Sections serving as coordinates of N frame L tensored with the dual of N. The ratio formula supplies precisely the reversed transition and identifies Pic classes.
- 549–574. For a finite family without common field zero upstairs, glue over the unit cover. Comparing charts on that cover gives inclusion of each original and pulled chart intersection in the corresponding unit open.
- 575–600. The unit criterion now recovers coordinates across each original chart. For a finite system the diagonal entry one prevents common zeros and mixed transition equality recovers the bundle exactly over any base.
- 601–636. HasProjEmbedding packages finite coordinate data. The properness instance projects the properness field. The next target is an affine presentation of each chart.
- 637–671. Equality of full pulled systems over the base determines morphisms. Closed immersions preserve embeddings by cancellation. For towers freeze one Segre index at a diagonal to recover each factor in turn.
- 672–702. The finite system map is monic by pullback comparison and proper by the separated projection. Thus it is a closed immersion. Over an affine base seek a polynomial quotient with specified evaluation.
- 703–731. Pulling standard charts along affine maps gives affineness. Map variables to tautological ratios and compare with the polynomial point setting the distinguished variable to one.
- 732–759. Coordinate separation identifies the image. Lift chart sections along the closed immersion and evaluate on that polynomial point to prove surjectivity. Naturality supplies arbitrary point evaluation.
- 760–797. Finite tensor products use every chart in the refinement even for a partial product of transitions. Powers use tuples. Refinement invariance and induction identify Pic classes with sums.
- 798–826. Full Segre products preserve regularity, vanish when a factor misses its chart and satisfy coordinate ratios by splitting unit products. Pullback commutes with the construction.
- 827–866. For a proper source and jointly separating maps, change one tuple entry so all other factors are one. Factorwise equality gives joint equality. Powers multiply Pic classes and positive powers use a nonempty family of identities.

## Lib/General/Geometry/SerreTheorem.lean | 1–409

- 1–39. The stated Serre result concerns eventual surjectivity for powers after Noetherian base change. The file also treats Frobenius on classes and finite products.
- 40–70. The characteristic vanishes in every test ring mapping to the base spectrum. Twist test points by the prime power ring endomorphism and check commutation with ring maps.
- 71–103. Glue over the top open to define absolute Frobenius of the underlying scheme. Point tests give naturality and residue fields show the underlying space is fixed.
- 104–133. Compare constant tuples in the tensor power with the unchanged charts. Whole-chart regularity raises transitions to the Frobenius power, proving the Pic identity.
- 134–160. Multiplication by a coordinate raises form degree. Scaling all coordinates by a polynomial variable records homogeneous values as coefficients. Ideals impose degree bounds above a cutoff.
- 161–188. Polynomial induction handles variable shifts. The growing ideals stabilize by Noetherianity. A coordinate equal to one yields a homogeneous representative whose lone coefficient then satisfies the lower degree bound.
- 189–216. Saturation permits a different exponent per coordinate. Use the uniform cancellation threshold and well-founded induction lowering one positive exponent while increasing the tested degree.
- 217–247. Tensor transitions multiply. For a section on two charts, affine chart surjectivity and regularity express the second value by a polynomial in its coordinate row.
- 248–279. The first value acquires the mth transition power. Homogenizing to m plus total degree clears denominators. At a quasi-compact schematically dominant point, one vanishing chart value forces the whole section zero.
- 280–309. For an integral scheme over a field take the generic residue point. Affine flat base change gives a quasi-compact schematically dominant affine test point for the new scheme.
- 310–339. Its coordinates are images of the original row with diagonal one. Saturation applies eventually. Evaluation is injective and tuple coordinates realize the monomials spanning the forms.
- 340–371. Split at the original field value. Zero allows exponent one, while a nonzero value maps to a unit giving a second chart for homogenization. Proper products follow by preservation under forgetting.
- 372–409. Segre multiplication gives embeddings of composites. Choose finite systems on all factors, use joint separation by projections, then restrict the resulting system to the closed subscheme.

## Lib/General/Geometry/SmoothnessCriterion.lean | 1–462

- 1–29. The criterion seeks smoothness along a valuation arc using an immersive family for dominance and tangent control for unramifiedness. The preliminaries identify landing and reduction.
- 30–62. For a standard étale quotient mapping into a domain faithful over the normal base, split off the minimal polynomial. The derivative makes the cofactor a unit there. It kills the kernel after clearing denominators, giving an étale localization.
- 63–87. Base change the spanning set of differentials, choose an independent spanning subset and pad to d elements using the finite type rank bound.
- 88–116. If differentials from A span, projection to relative differentials over A is zero and surjective. Residue extension rules out support there. Induction transfers normality to finite polynomial rings.
- 117–149. Polynomial differentials give dimension d. Compose with standard smooth dimension zero. Polynomial injectivity into V supplies faithfulness for the localized étale quotient argument.
- 150–174. Cancel an affine mono to compare ring points. The tangent test bounds module rank for base-constant deformations over dual square-zero extensions with no nonzero constant direction.
- 175–209. Use the cotangent dual and double dual evaluation of differentials. The Leibniz rule gives a deformation whose constant directions kill all generators. Formal unramifiedness identifies a first-order map with its constant part when they agree on the base.
- 210–244. A directional jet lands in the localized affine open. Vanishing derivatives of base functions kill its infinitesimal base component. Formal unramifiedness forces a constant jet and immersion kills the direction.
- 245–278. A strict submersion and local vanishing imply polynomial vanishing everywhere. Polynomial extensionality and coefficient injectivity recover zero. The section version assumes analytic coordinates with compatible evaluations.
- 279–317. The chain rule makes the coordinate derivative injective and equal dimension makes it surjective. Basic opens propagate zeros along specialization. On nearby chart points the fixed base map determines coefficient evaluation.
- 318–346. Holomorphicity gives nearby chart membership and analytic coordinates. If the central image specializes to nearby images, a single zero propagates and the polynomial submersion argument applies.
- 347–380. A localized smooth chart defines an open of the same dimension and the unit test factors the point. The final criterion lists the normal base, valuation extension, fixed embedding, specialization, immersion and closed tangent assumptions.
- 381–412. The precise quantifiers test constant directions after evaluation in the dual numbers. Choose an affine containing the arc and express the structure and arc by ring maps, obtaining finite type.
- 413–437. Bound the closed cotangent rank, choose d functions and deduce unramifiedness over their polynomial ring. A local standard étale surjection exists and locality of the residue map allows the arc to factor.
- 438–462. The quotient is formally unramified. Any polynomial killed in V vanishes at the central point, hence is zero by specialization and immersion. Normality gives a further localization smooth of dimension d containing the arc.
